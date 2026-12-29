"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

function getOrCreateVisitorId(): string {
  try {
    let vid = window.localStorage.getItem("miukelele_visitor_id");
    if (!vid) {
      vid = `mu-${Math.random().toString(36).slice(2, 10)}`;
      window.localStorage.setItem("miukelele_visitor_id", vid);
    }
    return vid;
  } catch {
    return "miukelele-visitor";
  }
}

function getSlugFromPath(pathname: string): string {
  const clean = pathname.replace(/^\/+|\/+$/g, "");
  return clean || "home";
}

function isAmazonHref(href: string): boolean {
  return /(^https?:\/\/)?(www\.)?(amazon\.(es|com|com\.mx)|amzn\.to)(\/|\?|$)/i.test(href);
}

export default function ClientEffects() {
  const pathname = usePathname();

  // 1. 60fps GPU-accelerated scroll reveal observer
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (els.length === 0) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // 2. Global 0ms-blocking Amazon affiliate click tracker (capture phase)
  // Keeps all direct Amazon URLs 100% intact with charlielingan-21 / charlielingan-20 tags
  useEffect(() => {
    const onGlobalClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.href || anchor.getAttribute("href") || "";
      if (!href || !isAmazonHref(href)) return;

      let sessionId: string | null = null;
      try {
        sessionId = window.localStorage.getItem("miukelele_chat_session_id");
      } catch {
        sessionId = null;
      }

      const payload = JSON.stringify({
        action: "track_click",
        category: "amazon",
        target_url: href,
        page_url: window.location.href,
        article_slug: getSlugFromPath(window.location.pathname),
        article_title: document.title || "MiUkelele.top",
        visitor_id: getOrCreateVisitorId(),
        session_id: sessionId,
      });

      try {
        if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
          const sent = navigator.sendBeacon(
            CHAT_ENDPOINT,
            new Blob([payload], { type: "text/plain;charset=UTF-8" })
          );
          if (sent) return;
        }
      } catch {
        // fall through to keepalive fetch
      }

      try {
        fetch(CHAT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      } catch {
        // never block click
      }
    };

    document.addEventListener("click", onGlobalClick, true);
    return () => document.removeEventListener("click", onGlobalClick, true);
  }, []);

  return null;
}
