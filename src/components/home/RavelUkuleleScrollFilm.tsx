"use client";

import { useEffect, useRef } from "react";
import { scrollToTool } from "@/lib/chat-constants";

const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Draws a 16:9 ukulele acoustic scroll-film frame (1600x900 virtual coordinates)
 * faithful to Ravel's 5-act tactile rhythm adapted to MiUkelele.top:
 * 0-3.5s: Cream acoustic hills & vibrating crimson G-C-E-A string leading to a rosette
 * 3.5-6.2s: Deep cobalt coastal waves (#0a2a9c) with weatherproof carbon-fiber travel silhouette ("Cobalto.")
 * 6.2-9.2s: Warm mahogany & Hawaiian koa dunes (#7a4a00) resonating with harmonic rings ("Caoba.")
 * 9.2-12.2s: Rapid pullback revealing the rosette, soundhole & four taut strings ("Escucha.")
 * 12.2-15.0s: Warm acoustic reveal of three musicians sharing soprano, concert & tenor ukuleles ("Un / acorde.")
 */
function renderUkuleleSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const pCobalt = seg(t, 2.2, 4.9) * (1 - seg(t, 5.8, 7.6));
  const pOchre = seg(t, 5.4, 7.2) * (1 - seg(t, 8.6, 10.6));
  const pPullback = seg(t, 8.2, 11.4);
  const pReveal = seg(t, 11.1, 14.3);

  // Subtle 4-string acoustic staff lines across the warm sky
  ctx.save();
  ctx.strokeStyle = "rgba(16, 13, 12, 0.06)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    const cy = 225 + i * 72;
    for (let x = 0; x <= W; x += 36) {
      const y = cy + Math.sin(x * 0.004 + t * 1.1 + i * 0.8) * (12 + i * 4);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // 1. Cream acoustic hills (0..5s)
  const hillsAlpha = 1 - seg(t, 4.6, 7.0) * 0.85;
  if (hillsAlpha > 0.02 && pReveal < 0.95) {
    ctx.save();
    ctx.globalAlpha = hillsAlpha * (1 - pReveal * 0.85);
    const shiftX = -t * 145;

    ctx.fillStyle = "#dfd2c9";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const y = 515 + Math.sin((x - shiftX * 0.35) * 0.0044) * 66 + Math.cos(x * 0.007) * 20;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f4eae2";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 625 + Math.sin((x - shiftX * 0.68) * 0.0052 + 1.0) * 74;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Subtle acoustic soundhole rosette silhouette in foreground valley
    const roseX = 1100 - t * 88;
    const roseY = 675 + Math.sin(t * 0.7) * 14;
    if (roseX > -140 && roseX < W + 140) {
      ctx.save();
      ctx.translate(roseX, roseY);
      ctx.scale(1, 0.38);
      ctx.strokeStyle = "#c8101a";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(16, 13, 12, 0.32)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // 2. Cobalt coastal waves (Act 2: "Cobalto.")
  if (pCobalt > 0.01) {
    ctx.save();
    ctx.globalAlpha = pCobalt;
    const waveColors = ["#08217d", "#0a2a9c", "#143cc2", "#1e4de0"];
    waveColors.forEach((col, idx) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 18) {
        const y =
          455 +
          idx * 85 +
          Math.sin(x * 0.0065 - t * 1.4 + idx * 1.1) * (46 - idx * 6) +
          Math.cos(x * 0.012 + idx) * 14;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    });

    // Stylised travel carbon-fiber ukulele surfing the cobalt crest
    const ux = 420 + (t - 4.0) * 65;
    const uy = 505 + Math.sin(t * 2.1) * 18;
    ctx.save();
    ctx.translate(ux, uy);
    ctx.rotate(-0.34);
    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.ellipse(-28, 0, 62, 48, 0, 0, Math.PI * 2);
    ctx.ellipse(26, 0, 44, 36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(54, -10, 125, 20);
    ctx.fillStyle = "#ece0d8";
    ctx.beginPath();
    ctx.arc(8, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(8, 0, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  // 3. Warm Mahogany & Koa Wood-Grain Dunes (Act 3: "Caoba.")
  if (pOchre > 0.01) {
    ctx.save();
    ctx.globalAlpha = pOchre;
    const duneColors = ["#9d6718", "#b98026", "#d9a246", "#ecc073"];
    duneColors.forEach((col, idx) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 22) {
        const y =
          445 +
          idx * 84 +
          Math.sin(x * 0.0048 + t * 0.9 + idx * 1.4) * (54 - idx * 6);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    });

    // Organic wood grain concentric arcs
    ctx.strokeStyle = "rgba(122, 74, 0, 0.25)";
    ctx.lineWidth = 3;
    for (let g = 0; g < 6; g++) {
      ctx.beginPath();
      ctx.arc(1120, 620, 90 + g * 38, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. Vibrating Crimson Ukulele String + Traveling Acoustic Pick/Rosette Marker (Acts 1–3)
  if (pReveal < 0.72) {
    const ballP = clamp(t / 10.6, 0, 1);
    const bx = 260 + ballP * 980;
    const by =
      510 -
      Math.sin(ballP * Math.PI * 2.5) * 145 +
      Math.cos(ballP * Math.PI * 1.4) * 58;

    ctx.save();
    ctx.globalAlpha = 1 - pReveal * 1.25;
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const k = (i / 48) * ballP;
      const x = 160 + k * 1080;
      const y =
        535 -
        Math.sin(k * Math.PI * 2.5) * 145 +
        Math.cos(k * Math.PI * 1.4) * 58 +
        Math.sin(i * 0.9 + t * 5) * 4;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Rolling acoustic tuning peg / rosette sphere
    ctx.translate(bx, by);
    ctx.rotate(t * 2.6);
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(0, 0, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 3;
    for (let a = -18; a <= 18; a += 9) {
      ctx.beginPath();
      ctx.arc(a * 0.5, 0, 26, -1.1, 1.1);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 5. Act 4 Close-up Pullback: Soundhole, Rosette & 4 Strings ("Escucha.")
  if (pPullback > 0.05 && pReveal < 0.92) {
    const k = clamp(pPullback * (1 - pReveal * 0.9), 0, 1);
    ctx.save();
    ctx.globalAlpha = k;
    ctx.fillStyle = "#7a4a00";
    ctx.fillRect(0, 0, W, H);

    // Subtle mahogany grain lines
    ctx.strokeStyle = "rgba(16, 13, 12, 0.14)";
    ctx.lineWidth = 3;
    for (let y = 20; y < H; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(W * 0.33, y + 10, W * 0.66, y - 10, W, y);
      ctx.stroke();
    }

    // Center soundhole & crimson rosette
    const rScale = 1.45 - pPullback * 0.45;
    ctx.save();
    ctx.translate(W * 0.5, H * 0.52);
    ctx.scale(rScale, rScale);

    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.arc(0, 0, 210, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#ece0d8";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(0, 0, 245, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 6;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.arc(0, 0, 266, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4 vertical strings G - C - E - A crossing the soundhole
    const stringXs = [-54, -18, 18, 54];
    stringXs.forEach((sx, idx) => {
      ctx.strokeStyle = idx === 0 ? "#c8101a" : "#ece0d8";
      ctx.lineWidth = idx === 0 ? 5 : 3.5;
      ctx.beginPath();
      ctx.moveTo(sx, -500);
      ctx.lineTo(sx, 500);
      ctx.stroke();
    });
    ctx.restore();
    ctx.restore();
  }

  // 6. Act 5 Final Reveal: Three Ukulele Players framed below "Un / acorde."
  if (pReveal > 0.02) {
    ctx.save();
    ctx.globalAlpha = pReveal;
    const scale = 0.86 + pReveal * 0.14;
    ctx.translate(W / 2, H * 0.58);
    ctx.scale(scale, scale);

    const figures = [
      { x: -290, coat: "#0a2a9c", uke: "#ece0d8", size: 0.85, angle: -0.25 },
      { x: 0, coat: "#100d0c", uke: "#c8101a", size: 1.0, angle: -0.18 },
      { x: 290, coat: "#7a4a00", uke: "#ecc073", size: 1.12, angle: -0.22 },
    ];

    figures.forEach((fig) => {
      ctx.save();
      ctx.translate(fig.x, 0);

      // Shoulders & torso silhouette
      ctx.fillStyle = fig.coat;
      ctx.beginPath();
      ctx.roundRect(-105, -20, 210, 320, [90, 90, 12, 12]);
      ctx.fill();

      // Head
      ctx.fillStyle = "#d9b59d";
      ctx.beginPath();
      ctx.arc(0, -82, 54, 0, Math.PI * 2);
      ctx.fill();

      // Held Ukulele across torso
      ctx.save();
      ctx.translate(10, 95);
      ctx.rotate(fig.angle);
      ctx.scale(fig.size, fig.size);
      ctx.fillStyle = fig.uke;
      ctx.beginPath();
      ctx.ellipse(-34, 0, 48, 36, 0, 0, Math.PI * 2);
      ctx.ellipse(12, 0, 34, 27, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#100d0c";
      ctx.fillRect(36, -7, 94, 14);
      ctx.beginPath();
      ctx.arc(-4, 0, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    });

    // Continuous crimson musical thread tying all three instruments together
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-420, 120);
    ctx.bezierCurveTo(-180, 40, 180, 180, 420, 95);
    ctx.stroke();

    ctx.restore();
  }
}

interface OverlaySpec {
  id: string;
  timings: [number, number, number, number];
}

const OVERLAYS: OverlaySpec[] = [
  { id: "s0", timings: [-1, -0.5, 0.3, 0.55] },
  { id: "s1", timings: [1.4, 1.65, 2.05, 2.25] },
  { id: "s2", timings: [2.85, 3.1, 3.55, 3.75] },
  { id: "s3", timings: [4.2, 4.32, 4.55, 4.68] },
  { id: "s4", timings: [5.15, 5.5, 9, 10] },
];

export default function RavelUkuleleScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !stage || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vCtx = virtualCanvas.getContext("2d");
    if (!vCtx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stageHeight = window.innerHeight || 800;
    let canvasW = window.innerWidth || 1280;
    let canvasH = window.innerHeight || 800;
    let isMobile = canvasW <= 760 || canvasH > canvasW;
    let s = window.scrollY / Math.max(1, stageHeight);
    let lastRenderedS = -1;
    let lastNavSolid = s > 6.5;
    let lastTime = performance.now();
    let rafId = 0;

    function layout() {
      if (!canvas || !stage) return;
      stageHeight = Math.max(1, stage.clientHeight || window.innerHeight);
      canvasW = Math.max(1, stage.clientWidth || window.innerWidth);
      canvasH = stageHeight;
      isMobile = canvasW <= 760 || canvasH > canvasW;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 2 : 1.5);
      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastRenderedS = -1;
    }

    function drawFrame(currentS: number) {
      if (!ctx || !vCtx) return;
      const t = reducedMotion
        ? currentS < 0.9
          ? 0
          : currentS < 2.5
            ? 5.04
            : currentS < 4
              ? 7.62
              : currentS < 5
                ? 11.0
                : 15.0
        : evalFilmTime(clamp(currentS, 0, 6));

      renderUkuleleSceneToVirtual(vCtx, t);

      if (!isMobile) {
        const vw = 1600;
        const vh = 900;
        const scale = Math.max(canvasW / vw, canvasH / vh);
        const dw = vw * scale;
        const dh = vh * scale;
        const dx = (canvasW - dw) / 2;
        const dy = (canvasH - dh) / 2;
        ctx.clearRect(0, 0, canvasW, canvasH);
        ctx.drawImage(virtualCanvas, dx, dy, dw, dh);
      } else {
        const frameIdx = clamp(Math.round(t * 24), 0, 360);
        const sky = getSkyColor(frameIdx);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, canvasW, canvasH);

        const zoom = evalZoom(t);
        const pan = evalPan(t);
        const a = canvasW / zoom;
        const drawH = (a * 900) / 1600;
        const x = clamp(canvasW / 2 - pan * a, canvasW - a, 0);
        const y = canvasH - drawH;
        ctx.drawImage(virtualCanvas, x, y, a, drawH);

        const gradH = drawH * 0.13;
        const grad = ctx.createLinearGradient(0, y, 0, y + gradH);
        grad.addColorStop(0, sky);
        grad.addColorStop(1, `${sky}00`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, y, canvasW, gradH);
      }
    }

    function updateOverlays(currentS: number) {
      for (const ov of OVERLAYS) {
        const el = document.getElementById(ov.id);
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = ov.timings;
        const visible = currentS >= inFrom && currentS <= outTo;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = easeOutCubic(seg(currentS, inFrom + gap, inTo + gap));
          const b = seg(currentS, outFrom, outTo);
          const ty = (1 - a - b * b) * 112;
          span.style.transform = `translate3d(0, ${ty.toFixed(2)}%, 0)`;
        });

        const fadeEls = el.querySelectorAll<HTMLElement>("[data-fade]");
        fadeEls.forEach((fe) => {
          const a = easeOutCubic(seg(currentS, inFrom, inTo));
          const b = seg(currentS, outFrom, outTo);
          fe.style.opacity = `${(a * (1 - b)).toFixed(3)}`;
        });
      }
    }

    function updateRailAndNav(currentS: number) {
      const p = clamp(currentS / 6, 0, 1);
      if (railRef.current && ballRef.current) {
        const railH = Math.max(1, railRef.current.clientHeight - 22);
        ballRef.current.style.transform = `translate3d(0, ${(p * railH).toFixed(1)}px, 0) rotate(${(
          p * 900
        ).toFixed(1)}deg)`;
        railRef.current.style.opacity = currentS > 6.3 ? "0" : "1";
      }

      const solid = currentS > 6.5;
      if (solid !== lastNavSolid) {
        lastNavSolid = solid;
        window.dispatchEvent(new CustomEvent("miukelele-film-scroll", { detail: { s: currentS } }));
      }
    }

    function tick(now: number) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = window.scrollY / Math.max(1, stageHeight);
      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) s = goal;
        else s += diff * (1 - Math.exp(-dt / 0.1));
      }

      if (Math.abs(s - lastRenderedS) > 0.0001 || lastRenderedS < 0) {
        if (s <= 7.1 || lastRenderedS < 0) {
          drawFrame(s);
          updateOverlays(s);
        }
        updateRailAndNav(s);
        lastRenderedS = s;
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    document.fonts?.ready.then(layout).catch(() => {});
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Progress Rail with Rotating Acoustic Rosette Marker */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={ballRef} className="ravel-rail-ball">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M5 8.5c4-2 10-2 14 0" stroke="#7d070d" strokeWidth="1.4" fill="none" />
            <path d="M4 12c5-2.5 11-2.5 16 0" stroke="#7d070d" strokeWidth="1.4" fill="none" />
            <path d="M5 15.5c4-2 10-2 14 0" stroke="#7d070d" strokeWidth="1.4" fill="none" />
            <path d="M8.5 4.5c2 5 2 10 0 15" stroke="#7d070d" strokeWidth="1.3" fill="none" />
            <path d="M15.5 4.5c-2 5-2 10 0 15" stroke="#7d070d" strokeWidth="1.3" fill="none" />
          </svg>
        </div>
      </div>

      {/* Pinned 700svh Scroll-Scrubbed Ukulele Acoustic Film */}
      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div ref={stageRef} className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Una cuerda carmesí recorre paisajes acústicos de colinas crema, olas cobalto y dunas de caoba hasta revelar la roseta y tres músicos tocando ukelele"
          />

          {/* s0: Opening headline */}
          <div id="s0" className="ravel-say">
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%", maxWidth: "min(92vw, 960px)" }}
            >
              <h1 className="ravel-h" style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}>
                <span className="ln">
                  <span>Empieza con</span>
                </span>
                <span className="ln">
                  <span>cuatro cuerdas.</span>
                </span>
              </h1>
              <p className="sub mt-[0.9em] text-[#100d0c]">
                <span className="ln">
                  <span>Afinador, acordes y el ukelele exacto para tus manos.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s1: Cobalt travel beat */}
          <div id="s1" className="ravel-say">
            <div className="ravel-say-s1 absolute" style={{ left: "45%", top: "34%" }}>
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Cobalto.</span>
                </span>
              </h2>
              <p className="sub text-[#100d0c]">
                <span className="ln">
                  <span>Afinación firme frente al mar y al viaje.</span>
                </span>
              </p>
              <div data-fade="">
                <a href="#viaje-carbono" className="more">
                  Ver ukeleles de fibra de carbono
                </a>
              </div>
            </div>
          </div>

          {/* s2: Warm mahogany/koa beat */}
          <div id="s2" className="ravel-say">
            <div className="ravel-say-s2 absolute" style={{ left: "var(--pad)", top: "13%" }}>
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Caoba.</span>
                </span>
              </h2>
              <p className="sub text-[#100d0c]">
                <span className="ln">
                  <span>Calidez orgánica en cada rasgueo.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s3: Soundhole reveal beat */}
          <div id="s3" className="ravel-say">
            <p
              className="ravel-say-s3 absolute font-black tracking-[-0.055em] text-white"
              style={{ left: "62%", top: "60%", fontSize: "clamp(34px, 4.6vw, 84px)", lineHeight: 0.9 }}
            >
              <span className="ln">
                <span>Escucha.</span>
              </span>
            </p>
          </div>

          {/* s4: Final ensemble reveal */}
          <div id="s4" className="ravel-say">
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex items-center justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Un</span>
              </span>
              <span className="ln">
                <span>acorde.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute text-[#100d0c]"
              style={{ left: "var(--pad)", bottom: "36px", maxWidth: "13em" }}
            >
              <span className="ln">
                <span>Del primer rasgueo en Do al escenario.</span>
              </span>
            </p>

            <div
              data-fade=""
              className="ravel-say-s4-btn absolute"
              style={{ right: "calc(var(--pad) + 36px)", bottom: "32px" }}
            >
              <button
                type="button"
                onClick={() => scrollToTool("recomendador")}
                className="btn"
              >
                Elegir mi ukelele
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
