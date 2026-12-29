"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TUNING_PRESETS, type TunerStringSpec } from "@/lib/ukulele-tools-data";
import AmazonButton from "@/components/AmazonButton";

function autoCorrelate(buf: Float32Array, sampleRate: number): number {
  const size = buf.length;
  let rms = 0;
  for (let i = 0; i < size; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / size);
  if (rms < 0.012) return -1;

  let r1 = 0;
  let r2 = size - 1;
  const threshold = 0.2;
  for (let i = 0; i < size / 2; i++) {
    if (Math.abs(buf[i]) < threshold) {
      r1 = i;
      break;
    }
  }
  for (let i = 1; i < size / 2; i++) {
    if (Math.abs(buf[size - i]) < threshold) {
      r2 = size - i;
      break;
    }
  }

  const trimmed = buf.slice(r1, r2);
  const n = trimmed.length;
  const c = new Float32Array(n);
  for (let lag = 0; lag < n; lag++) {
    let sum = 0;
    for (let i = 0; i < n - lag; i++) {
      sum += trimmed[i] * trimmed[i + lag];
    }
    c[lag] = sum;
  }

  let d = 0;
  while (d < n - 1 && c[d] > c[d + 1]) d++;
  let maxVal = -1;
  let maxPos = -1;
  for (let i = d; i < n; i++) {
    if (c[i] > maxVal) {
      maxVal = c[i];
      maxPos = i;
    }
  }
  if (maxPos <= 0) return -1;

  const t0 = maxPos;
  const x1 = c[t0 - 1] || 0;
  const x2 = c[t0] || 0;
  const x3 = c[t0 + 1] || 0;
  const a = (x1 + x3 - 2 * x2) / 2;
  const b = (x3 - x1) / 2;
  const refined = a ? t0 - b / (2 * a) : t0;
  const freq = sampleRate / refined;
  if (freq < 80 || freq > 900) return -1;
  return freq;
}

export default function UkuleleInteractiveTuner({ embedded = false }: { embedded?: boolean }) {
  const [presetId, setPresetId] = useState(TUNING_PRESETS[0].id);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [detectedFreq, setDetectedFreq] = useState<number | null>(null);
  const [closestString, setClosestString] = useState<TunerStringSpec | null>(null);
  const [cents, setCents] = useState<number>(0);
  const [activeToneIdx, setActiveToneIdx] = useState<number | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);

  const preset = TUNING_PRESETS.find((p) => p.id === presetId) || TUNING_PRESETS[0];

  const stopMic = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setMicActive(false);
    setDetectedFreq(null);
  }, []);

  useEffect(() => {
    return () => {
      stopMic();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, [stopMic]);

  function getAudioContext(): AudioContext {
    if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AC();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }

  function playReferenceTone(str: TunerStringSpec) {
    try {
      const ctx = getAudioContext();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      const hGain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(str.freq, now);
      harmonic.type = "sine";
      harmonic.frequency.setValueAtTime(str.freq * 2, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.32, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.9);

      hGain.gain.setValueAtTime(0.001, now);
      hGain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
      hGain.gain.exponentialRampToValueAtTime(0.0005, now + 1.1);

      osc.connect(gain);
      harmonic.connect(hGain);
      gain.connect(ctx.destination);
      hGain.connect(ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 2.0);
      harmonic.stop(now + 1.2);

      setActiveToneIdx(str.index);
      window.setTimeout(() => {
        setActiveToneIdx((cur) => (cur === str.index ? null : cur));
      }, 1400);
    } catch {
      // ignore audio autoplay issues
    }
  }

  async function startMic() {
    setMicError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError("Tu navegador no soporta micrófono directo. Usa los tonos de referencia de cada cuerda.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      streamRef.current = stream;
      const ctx = getAudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      src.connect(analyser);

      const buf = new Float32Array(analyser.fftSize);
      setMicActive(true);

      const loop = () => {
        analyser.getFloatTimeDomainData(buf);
        const freq = autoCorrelate(buf, ctx.sampleRate);
        if (freq > 0) {
          let best = preset.strings[0];
          let minDiff = Infinity;
          for (const st of preset.strings) {
            const diff = Math.abs(1200 * Math.log2(freq / st.freq));
            if (diff < minDiff) {
              minDiff = diff;
              best = st;
            }
          }
          const c = Math.max(-50, Math.min(50, Math.round(1200 * Math.log2(freq / best.freq))));
          setDetectedFreq(freq);
          setClosestString(best);
          setCents(c);
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
    } catch {
      setMicError(
        "No se concedió permiso al micrófono. Actívalo en tu navegador o pulsa cada cuerda abajo para afinar de oído."
      );
    }
  }

  const inTune = detectedFreq !== null && Math.abs(cents) <= 5;
  const statusText = !micActive
    ? "Pulsa una cuerda para escuchar su tono o activa el micrófono"
    : detectedFreq === null
      ? "Toca una cuerda al aire cerca del micrófono..."
      : inTune
        ? "¡Afinación clavada!"
        : cents < 0
          ? "Baja (aprieta suavemente la clavija ↑)"
          : "Alta (afloja suavemente la clavija ↓)";

  const needlePct = 50 + cents;

  return (
    <div className={embedded ? "" : "rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-sm sm:p-8"}>
      {/* Preset Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {TUNING_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetId(p.id);
                setClosestString(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-black transition-colors ${
                presetId === p.id
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "border border-[#100d0c]/15 bg-[#f7efe9] text-[#100d0c] hover:border-[#c8101a]"
              }`}
            >
              {p.shortLabel}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={micActive ? stopMic : startMic}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-black transition-all ${
            micActive
              ? "bg-[#0a2a9c] text-white"
              : "bg-[#c8101a] text-white hover:bg-[#a90c15]"
          }`}
        >
          <span>{micActive ? "⏹ Detener micrófono" : "🎙️ Activar afinador con micrófono"}</span>
        </button>
      </div>

      <p className="mt-3 text-sm text-[#100d0c]/75">{preset.description}</p>

      {micError && (
        <div className="mt-4 rounded-2xl border border-[#c8101a]/35 bg-[#c8101a]/10 px-4 py-3 text-xs font-semibold text-[#c8101a]">
          {micError}
        </div>
      )}

      {/* Visual Needle Meter */}
      <div className="mt-6 rounded-3xl bg-[#100d0c] p-6 text-[#ece0d8] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#ff878e]">
              {preset.name} · A4 = 440 Hz
            </p>
            <p className="mt-1 text-sm font-semibold text-[#ece0d8]/85">{statusText}</p>
          </div>
          <div className="text-right">
            <p className="font-mono text-4xl font-black text-white">
              {closestString ? `${closestString.note}${closestString.octave}` : "--"}
              {closestString && (
                <span className="ml-2 text-lg font-bold text-[#ff878e]">({closestString.latin})</span>
              )}
            </p>
            <p className="font-mono text-xs text-[#ece0d8]/65">
              {detectedFreq ? `${detectedFreq.toFixed(1)} Hz · ${cents > 0 ? `+${cents}` : cents} cents` : "Esperando señal"}
            </p>
          </div>
        </div>

        {/* Cent gauge bar */}
        <div className="relative mt-6 h-5 overflow-hidden rounded-full bg-white/10">
          <div className="absolute left-1/2 top-0 h-full w-10 -translate-x-1/2 bg-emerald-500/35" />
          <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-white/75" />
          <div
            className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-100 ${
              inTune ? "bg-emerald-400 shadow-[0_0_14px_#34d399]" : "bg-[#c8101a]"
            }`}
            style={{ left: `${Math.max(4, Math.min(96, needlePct))}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[11px] text-[#ece0d8]/55">
          <span>-50 cents (Grave ♭)</span>
          <span>0 (Afinado)</span>
          <span>+50 cents (Agudo ♯)</span>
        </div>

        {/* String Reference Tone Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {preset.strings.map((st) => {
            const isTarget = closestString?.index === st.index && detectedFreq !== null;
            const isPlaying = activeToneIdx === st.index;
            return (
              <button
                key={`${preset.id}-${st.index}`}
                type="button"
                onClick={() => playReferenceTone(st)}
                className={`flex flex-col items-center rounded-2xl border p-4 text-center transition-all ${
                  isTarget && inTune
                    ? "border-emerald-400 bg-emerald-500/20 text-white"
                    : isPlaying
                      ? "border-[#c8101a] bg-[#c8101a] text-white"
                      : "border-white/15 bg-white/5 text-[#ece0d8] hover:border-[#c8101a] hover:bg-white/10"
                }`}
              >
                <span className="font-mono text-[10px] uppercase text-[#ece0d8]/65">
                  Cuerda {st.stringNum}ª
                </span>
                <span className="mt-1 text-2xl font-black">
                  {st.note}
                  <sub className="text-xs font-semibold">{st.octave}</sub>
                </span>
                <span className="text-xs font-bold text-[#ff9da2]">{st.latin}</span>
                <span className="mt-1 font-mono text-[10px] opacity-75">
                  {st.freq.toFixed(1)} Hz · 🔊
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contextual Amazon Clip-On Tuner Card */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#100d0c]/12 bg-[#f7efe9] p-4 sm:p-5">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
            ¿Ambiente con ruido o ensayo en grupo?
          </p>
          <p className="mt-1 text-sm font-black text-[#100d0c]">
            Un afinador de pinza por vibración (Snark ST-8 o D&apos;Addario Micro PW-CT-12) afina con
            precisión incluso en la playa o en un bar sin interferencias de micrófono.
          </p>
        </div>
        <AmazonButton
          queryES="Snark ST-8 afinador pinza ukelele"
          queryUS="Snark ST-8 clip on ukulele tuner"
          label="Ver afinadores de pinza"
        />
      </div>
    </div>
  );
}
