"use client";

import { AMAZON_TAG_ES, type AmazonRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_ASINS_PER_CALL = 10;
const MAX_SEARCHES_PER_CALL = 6;
const CLIENT_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string | null;
  partnerTag?: string;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  fetchedAt: string | null;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemsCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchesCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

function dedupeFetch<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const existing = inFlightRequests.get(key);
  if (existing) return existing as Promise<T>;
  const promise = fn().finally(() => {
    inFlightRequests.delete(key);
  });
  inFlightRequests.set(key, promise);
  return promise;
}

async function postAmazonBundle(payload: {
  asins?: string[];
  search_queries?: string[];
  variation_asin?: string;
  partner_tag: string;
}): Promise<{
  ok: boolean;
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}> {
  const key = `bundle:${JSON.stringify(payload)}`;
  return dedupeFetch(key, async () => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 7500);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          ...payload,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) {
        return { ok: false, live: false, items: {}, searches: {}, dimensions: [], variations: [] };
      }
      const data = await res.json();
      return {
        ok: Boolean(data?.ok),
        live: Boolean(data?.live),
        items: (data?.items && typeof data.items === "object" ? data.items : {}) as Record<
          string,
          AmazonLiveItem
        >,
        searches: (data?.searches && typeof data.searches === "object" ? data.searches : {}) as Record<
          string,
          AmazonLiveItem[]
        >,
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
      };
    } catch {
      return { ok: false, live: false, items: {}, searches: {}, dimensions: [], variations: [] };
    }
  });
}

/**
 * Fetches live Amazon Spain (ES) items, searches (chunked up to 6 queries/call) and variations
 * through the centralized Supabase Creators API proxy with in-memory deduplication.
 */
export async function fetchAmazonBundleES(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;

  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set((req.searchQueries || []).map((q) => String(q || "").trim()).filter(Boolean))
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : null;

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const a of cleanAsins) {
    const cached = getCached(itemsCache, `${partnerTag}:${a}`);
    if (cached !== undefined) {
      if (cached) items[a] = cached;
    } else {
      missingAsins.push(a);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchesCache, `${partnerTag}:${q.toLowerCase()}`);
    if (cached !== undefined) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariations = false;
  if (cleanVarAsin) {
    const cachedVar = getCached(variationsCache, `${partnerTag}:${cleanVarAsin}`);
    if (cachedVar !== undefined) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needVariations = true;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(missingQueries, MAX_SEARCHES_PER_CALL);
  const batchCount = Math.max(asinChunks.length, queryChunks.length, needVariations ? 1 : 0);

  if (batchCount > 0) {
    const tasks: Promise<void>[] = [];
    for (let i = 0; i < batchCount; i++) {
      const batchAsins = asinChunks[i] || [];
      const batchQueries = queryChunks[i] || [];
      const batchVarAsin = i === 0 && needVariations && cleanVarAsin ? cleanVarAsin : undefined;

      tasks.push(
        postAmazonBundle({
          asins: batchAsins.length > 0 ? batchAsins : undefined,
          search_queries: batchQueries.length > 0 ? batchQueries : undefined,
          variation_asin: batchVarAsin,
          partner_tag: partnerTag,
        }).then((res) => {
          for (const a of batchAsins) {
            const hit = res.items[a] || null;
            setCached(itemsCache, `${partnerTag}:${a}`, hit);
            if (hit) items[a] = hit;
          }
          for (const q of batchQueries) {
            const list = Array.isArray(res.searches[q]) ? res.searches[q] : [];
            setCached(searchesCache, `${partnerTag}:${q.toLowerCase()}`, list);
            searches[q] = list;
            for (const item of list) {
              if (item?.asin) {
                setCached(itemsCache, `${partnerTag}:${item.asin}`, item);
              }
            }
          }
          if (batchVarAsin) {
            setCached(variationsCache, `${partnerTag}:${batchVarAsin}`, {
              dimensions: res.dimensions,
              variations: res.variations,
            });
            dimensions = res.dimensions;
            variations = res.variations;
          }
        })
      );
    }
    await Promise.all(tasks);
  }

  let fetchedAt: string | null = null;
  for (const item of Object.values(items)) {
    if (item?.fetched_at && (!fetchedAt || item.fetched_at > fetchedAt)) {
      fetchedAt = item.fetched_at;
    }
  }
  for (const list of Object.values(searches)) {
    for (const item of list) {
      if (item?.fetched_at && (!fetchedAt || item.fetched_at > fetchedAt)) {
        fetchedAt = item.fetched_at;
      }
    }
  }

  const live =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return { live, items, searches, dimensions, variations, fetchedAt };
}

export async function fetchAmazonVariationsES(
  asin: string,
  partnerTag: string = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const clean = String(asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };

  const cached = getCached(variationsCache, `${partnerTag}:${clean}`);
  if (cached !== undefined) return cached;

  const res = await fetchAmazonBundleES({ variationAsin: clean, partnerTag });
  return { dimensions: res.dimensions, variations: res.variations };
}

export function hasLiveEsPrice(
  region: AmazonRegion,
  item?: { price_display?: string | null } | null
): boolean {
  return region === "ES" && Boolean(item?.price_display);
}

export function formatFetchedAtES(iso?: string | null): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      dateStyle: "short",
      timeStyle: "short",
      timeZone: "Europe/Madrid",
    }).format(d);
  } catch {
    return "";
  }
}
