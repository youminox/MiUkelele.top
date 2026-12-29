"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { scrollToTool } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelUkuleleShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(
          1
        )}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="ukeleles" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Acoustic String */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="showcase-inner">
        <h2 className="ravel-h" style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}>
          Dos mundos.
          <br />
          Cuatro cuerdas.
        </h2>

        {/* Row 1: Madera Tradicional Caoba & Koa */}
        <article id="tradicion-madera" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de ukelele acústico de caoba y koa tradicional con boca redonda, roseta y cuatro cuerdas G-C-E-A"
            >
              <rect
                x="44"
                y="64"
                width="512"
                height="472"
                rx="38"
                fill="#f7efe8"
                stroke="#100d0c"
                strokeWidth="5"
              />
              <circle cx="300" cy="360" r="145" fill="#7a4a00" fillOpacity="0.14" />
              {/* Ukulele wooden body */}
              <ellipse cx="300" cy="396" rx="126" ry="104" fill="#9d6718" stroke="#100d0c" strokeWidth="5" />
              <ellipse cx="300" cy="276" rx="94" ry="74" fill="#9d6718" stroke="#100d0c" strokeWidth="5" />
              <rect x="210" y="295" width="180" height="90" fill="#9d6718" />
              {/* Neck & Headstock */}
              <rect x="278" y="88" width="44" height="170" rx="8" fill="#100d0c" />
              <rect x="268" y="76" width="64" height="46" rx="12" fill="#7a4a00" stroke="#100d0c" strokeWidth="4" />
              {/* Tuning pegs */}
              {[86, 108].map((py) => (
                <g key={py}>
                  <circle cx="256" cy={py} r="7" fill="#ece0d8" stroke="#100d0c" strokeWidth="3" />
                  <circle cx="344" cy={py} r="7" fill="#ece0d8" stroke="#100d0c" strokeWidth="3" />
                </g>
              ))}
              {/* Soundhole & Rosette */}
              <circle cx="300" cy="328" r="46" fill="#100d0c" />
              <circle cx="300" cy="328" r="56" fill="none" stroke="#ece0d8" strokeWidth="4" />
              <circle cx="300" cy="328" r="64" fill="none" stroke="#c8101a" strokeWidth="3" strokeDasharray="7 6" />
              {/* Bridge */}
              <rect x="244" y="424" width="112" height="20" rx="6" fill="#100d0c" />
              {/* 4 Strings */}
              {[-12, -4, 4, 12].map((dx, i) => (
                <line
                  key={dx}
                  x1={300 + dx}
                  y1="115"
                  x2={300 + dx}
                  y2="432"
                  stroke={i === 0 ? "#c8101a" : "#ece0d8"}
                  strokeWidth={i === 0 ? "3" : "2"}
                />
              ))}
            </svg>
          </div>

          <div className="row-copy">
            <h3>Madera viva.</h3>
            <p>
              Caoba satinada, abeto y koa hawaiana maciza en escala concierto y tenor: armónicos
              orgánicos, sustain largo y comodidad en cada acorde de Cordoba, Kala, Ortega y Martin.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToTool("recomendador")}
                className="btn"
              >
                Filtrar por tamaño
              </button>
              <Link href="/categoria/ukeleles-concierto/" className="more">
                Ver ukeleles de concierto
              </Link>
            </div>
          </div>
        </article>

        {/* Row 2: Fibra de Carbono & Viaje */}
        <article id="viaje-carbono" className="row">
          <div
            className="row-copy row-second-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>Viaje cobalto.</h3>
            <p>
              Compuestos de fibra de carbono y policarbonato ABS con fondo arqueado: inmunes a la
              playa, a la calefacción seca y a los vuelos en cabina con Enya Nova U y Flight Travel.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToTool("afinador")}
                className="btn"
              >
                Abrir afinador G-C-E-A
              </button>
              <Link href="/enya-nova-u-ukelele-fibra-carbono-analisis/" className="more">
                Leer análisis Enya Nova U
              </Link>
            </div>
          </div>

          <div
            ref={visual2Ref}
            className="row-visual row-second-visual"
            style={{ order: 2 }}
          >
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(10,42,156,0.22)]"
              role="img"
              aria-label="Ilustración técnica de ukelele moderno de fibra de carbono con cutaway ergonómico y boca lateral orientada al músico"
            >
              <rect
                x="44"
                y="64"
                width="512"
                height="472"
                rx="38"
                fill="#0a2a9c"
                stroke="#100d0c"
                strokeWidth="5"
              />
              {/* Modern carbon-weave diagonal lines */}
              <path d="M90 120 L510 480 M90 220 L410 490 M190 110 L510 380" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="3" />
              {/* Thinline cutaway ukulele silhouette */}
              <path
                d="M300 220 C245 220 205 260 218 315 C185 355 186 445 235 480 C275 508 325 508 365 480 C414 445 412 360 382 320 C395 280 375 245 350 250 C338 252 332 230 322 220 Z"
                fill="#100d0c"
                stroke="#ece0d8"
                strokeWidth="5"
              />
              {/* Neck */}
              <rect x="280" y="92" width="40" height="162" rx="8" fill="#100d0c" stroke="#ece0d8" strokeWidth="3" />
              {/* Offset modern soundhole */}
              <ellipse cx="272" cy="316" rx="28" ry="18" transform="rotate(-18 272 316)" fill="#0a2a9c" stroke="#c8101a" strokeWidth="4" />
              {/* Bridge */}
              <rect x="248" y="422" width="104" height="18" rx="6" fill="#ece0d8" />
              {/* 4 Fluorocarbon strings */}
              {[-11, -3.5, 3.5, 11].map((dx, i) => (
                <line
                  key={dx}
                  x1={300 + dx}
                  y1="108"
                  x2={300 + dx}
                  y2="430"
                  stroke={i === 0 ? "#c8101a" : "#ffffff"}
                  strokeWidth={i === 0 ? "3" : "2"}
                />
              ))}
            </svg>
          </div>
        </article>
      </div>
    </section>
  );
}
