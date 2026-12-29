"use client";

import { useRef, useState } from "react";
import {
  CHORD_QUALITIES,
  CHORD_ROOTS,
  fretsToFrequencies,
  getChordVoicings,
  type ChordQualityId,
} from "@/lib/ukulele-tools-data";
import AmazonButton from "@/components/AmazonButton";

const POPULAR_CHORDS: { root: string; quality: ChordQualityId; label: string }[] = [
  { root: "C", quality: "maj", label: "C (Do)" },
  { root: "G", quality: "maj", label: "G (Sol)" },
  { root: "A", quality: "m", label: "Am (Lam)" },
  { root: "F", quality: "maj", label: "F (Fa)" },
  { root: "D", quality: "maj", label: "D (Re)" },
  { root: "E", quality: "maj", label: "E (Mi)" },
  { root: "Bb", quality: "maj", label: "Bb (Sib)" },
  { root: "E", quality: "m", label: "Em (Mim)" },
];

export default function UkuleleChordFinder({ embedded = false }: { embedded?: boolean }) {
  const [rootId, setRootId] = useState("C");
  const [qualityId, setQualityId] = useState<ChordQualityId>("maj");
  const [voicingIdx, setVoicingIdx] = useState(0);
  const [leftHanded, setLeftHanded] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const root = CHORD_ROOTS.find((r) => r.id === rootId) || CHORD_ROOTS[0];
  const quality = CHORD_QUALITIES.find((q) => q.id === qualityId) || CHORD_QUALITIES[0];
  const voicings = getChordVoicings(rootId, qualityId);
  const voicing = voicings[Math.min(voicingIdx, voicings.length - 1)] || voicings[0];

  const nonZero = voicing.frets.filter((f) => f > 0);
  const maxFret = nonZero.length ? Math.max(...nonZero) : 0;
  const minFret = nonZero.length ? Math.min(...nonZero) : 1;
  const baseFret = maxFret <= 4 ? 1 : minFret;

  function playChordStrum() {
    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AC();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const freqs = fretsToFrequencies(voicing.frets);
      const now = ctx.currentTime;

      freqs.forEach((freq, idx) => {
        const start = now + idx * 0.055;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();
        const oGain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);
        overtone.type = "sine";
        overtone.frequency.setValueAtTime(freq * 2, start);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.22, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 1.55);

        oGain.gain.setValueAtTime(0.001, start);
        oGain.gain.exponentialRampToValueAtTime(0.06, start + 0.015);
        oGain.gain.exponentialRampToValueAtTime(0.0005, start + 0.85);

        osc.connect(gain);
        overtone.connect(oGain);
        gain.connect(ctx.destination);
        oGain.connect(ctx.destination);

        osc.start(start);
        overtone.start(start);
        osc.stop(start + 1.65);
        overtone.stop(start + 0.9);
      });
    } catch {
      // ignore audio error
    }
  }

  const displayFrets = leftHanded ? [...voicing.frets].reverse() : voicing.frets;
  const displayFingers = leftHanded ? [...voicing.fingers].reverse() : voicing.fingers;
  const stringLabels = leftHanded ? ["A", "E", "C", "G"] : ["G", "C", "E", "A"];

  return (
    <div className={embedded ? "" : "rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-sm sm:p-8"}>
      {/* Quick Popular Chords Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/60">
          Más buscados:
        </span>
        {POPULAR_CHORDS.map((pc) => (
          <button
            key={pc.label}
            type="button"
            onClick={() => {
              setRootId(pc.root);
              setQualityId(pc.quality);
              setVoicingIdx(0);
            }}
            className={`rounded-full px-3 py-1 text-xs font-black transition-colors ${
              rootId === pc.root && qualityId === pc.quality
                ? "bg-[#c8101a] text-white"
                : "border border-[#100d0c]/15 bg-[#f7efe9] text-[#100d0c] hover:border-[#c8101a]"
            }`}
          >
            {pc.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
              1. Nota raíz (Cifrado Americano / Latino)
            </p>
            <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {CHORD_ROOTS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setRootId(r.id);
                    setVoicingIdx(0);
                  }}
                  className={`rounded-2xl border px-2 py-2.5 text-center transition-all ${
                    rootId === r.id
                      ? "border-[#100d0c] bg-[#100d0c] text-[#ece0d8]"
                      : "border-[#100d0c]/15 bg-[#faf6f3] text-[#100d0c] hover:border-[#c8101a]"
                  }`}
                >
                  <span className="block text-base font-black">{r.american}</span>
                  <span className="block font-mono text-[10px] opacity-75">{r.latin}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/65">
              2. Tipo de acorde
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {CHORD_QUALITIES.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setQualityId(q.id);
                    setVoicingIdx(0);
                  }}
                  className={`rounded-full px-3.5 py-2 text-xs font-black transition-colors ${
                    qualityId === q.id
                      ? "bg-[#0a2a9c] text-white"
                      : "border border-[#100d0c]/15 bg-[#faf6f3] text-[#100d0c] hover:border-[#0a2a9c]"
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f7efe9] p-4">
            <div>
              <p className="text-xs font-bold text-[#100d0c]/70">Carácter armónico</p>
              <p className="text-sm font-black text-[#100d0c]">{quality.mood}</p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-black text-[#100d0c]">
              <input
                type="checkbox"
                checked={leftHanded}
                onChange={(e) => setLeftHanded(e.target.checked)}
                className="h-4 w-4 accent-[#c8101a]"
              />
              Modo Zurdo (espejo)
            </label>
          </div>
        </div>

        {/* Diagram Column */}
        <div className="flex flex-col items-center justify-between rounded-3xl bg-[#100d0c] p-6 text-[#ece0d8] lg:col-span-5">
          <div className="w-full text-center">
            <span className="inline-flex rounded-full bg-[#c8101a] px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
              Dificultad: {voicing.difficulty}
            </span>
            <h3 className="mt-2 text-3xl font-black text-white">
              {root.american}
              {quality.suffix}{" "}
              <span className="text-lg font-bold text-[#ff9da2]">
                ({root.latin} {quality.label})
              </span>
            </h3>
            <p className="mt-1 font-mono text-xs text-[#ece0d8]/70">
              Trastes G-C-E-A: {voicing.frets.join(" - ")} · {voicing.label}
            </p>
          </div>

          {/* Crisp SVG Fretboard */}
          <svg
            viewBox="0 0 220 245"
            width="220"
            height="245"
            className="my-4"
            role="img"
            aria-label={`Diagrama del acorde ${root.american}${quality.suffix} para ukelele en afinación G-C-E-A`}
          >
            {/* Base fret indicator */}
            {baseFret > 1 && (
              <text x="14" y="64" fill="#ff9da2" fontSize="14" fontWeight="900">
                {baseFret}fr
              </text>
            )}
            {/* Nut or top fret line */}
            <line
              x1="46"
              y1="42"
              x2="174"
              y2="42"
              stroke="#ece0d8"
              strokeWidth={baseFret === 1 ? "7" : "2.5"}
              strokeLinecap="round"
            />
            {/* 4 horizontal frets */}
            {[1, 2, 3, 4].map((f) => (
              <line
                key={f}
                x1="46"
                y1={42 + f * 42}
                x2="174"
                y2={42 + f * 42}
                stroke="#ece0d8"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
            ))}
            {/* 4 vertical strings */}
            {[0, 1, 2, 3].map((sIdx) => {
              const x = 46 + sIdx * 42.66;
              return (
                <g key={sIdx}>
                  <line x1={x} y1="42" x2={x} y2="210" stroke="#ece0d8" strokeWidth="2.2" />
                  <text
                    x={x}
                    y="232"
                    textAnchor="middle"
                    fill="#ece0d8"
                    fontSize="13"
                    fontWeight="800"
                  >
                    {stringLabels[sIdx]}
                  </text>
                </g>
              );
            })}

            {/* Optional barre bar */}
            {voicing.barreFret && voicing.barreFret >= baseFret && voicing.barreFret <= baseFret + 3 && (
              <rect
                x="38"
                y={42 + (voicing.barreFret - baseFret + 0.5) * 42 - 11}
                width="144"
                height="22"
                rx="11"
                fill="#c8101a"
                fillOpacity="0.38"
              />
            )}

            {/* Open circles & finger dots */}
            {displayFrets.map((fret, sIdx) => {
              const x = 46 + sIdx * 42.66;
              if (fret === 0) {
                return (
                  <circle
                    key={sIdx}
                    cx={x}
                    cy="22"
                    r="8"
                    fill="none"
                    stroke="#ece0d8"
                    strokeWidth="2.4"
                  />
                );
              }
              const relFret = fret - baseFret + 1;
              if (relFret < 1 || relFret > 4) return null;
              const cy = 42 + (relFret - 0.5) * 42;
              return (
                <g key={sIdx}>
                  <circle cx={x} cy={cy} r="13" fill="#c8101a" />
                  <text
                    x={x}
                    y={cy + 5}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="13"
                    fontWeight="900"
                  >
                    {displayFingers[sIdx] || "•"}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="flex w-full flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={playChordStrum}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#c8101a] px-5 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
            >
              🔊 Escuchar acorde
            </button>
            {voicings.length > 1 && (
              <button
                type="button"
                onClick={() => setVoicingIdx((v) => (v + 1) % voicings.length)}
                className="inline-flex min-h-[42px] items-center rounded-full border border-white/25 px-4 text-xs font-black text-white hover:bg-white/10"
              >
                Posición {voicingIdx + 1}/{voicings.length} ↻
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Contextual Amazon Capo/Strings Card */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#100d0c]/12 bg-[#f7efe9] p-4 sm:p-5">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0a2a9c]">
            Truco para evitar cejillas difíciles (Bb, E, Bm)
          </p>
          <p className="mt-1 text-sm font-black text-[#100d0c]">
            Una cejilla ligera específica para ukelele (Shubb L9 o Kyser KUKB) te permite transportar
            cualquier canción a acordes abiertos sin desafinar el mástil.
          </p>
        </div>
        <AmazonButton
          queryES="Shubb L9 cejilla ukelele"
          queryUS="Shubb L9 lite ukulele capo"
          label="Ver cejillas en Amazon"
        />
      </div>
    </div>
  );
}
