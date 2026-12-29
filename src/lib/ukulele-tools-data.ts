export type UkuleleSize = "soprano" | "concierto" | "tenor" | "baritono" | "hibrido";
export type UkuleleLevel = "principiante" | "intermedio" | "avanzado";
export type UkuleleUse = "casa" | "viaje" | "fingerpicking" | "escenario";
export type UkuleleBudget = "economico" | "medio" | "pro";

export interface TunerStringSpec {
  index: number;
  note: string;
  latin: string;
  octave: number;
  freq: number;
  stringNum: number;
}

export interface TuningPreset {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  strings: TunerStringSpec[];
}

export const TUNING_PRESETS: TuningPreset[] = [
  {
    id: "gcea-high",
    name: "Estándar Reentrante (High-G)",
    shortLabel: "Estándar G-C-E-A",
    description:
      "La afinación clásica de soprano, concierto y tenor: 4ª cuerda Sol aguda (G4) para el timbre brillante tradicional hawaiano.",
    strings: [
      { index: 0, note: "G", latin: "Sol", octave: 4, freq: 392.0, stringNum: 4 },
      { index: 1, note: "C", latin: "Do", octave: 4, freq: 261.63, stringNum: 3 },
      { index: 2, note: "E", latin: "Mi", octave: 4, freq: 329.63, stringNum: 2 },
      { index: 3, note: "A", latin: "La", octave: 4, freq: 440.0, stringNum: 1 },
    ],
  },
  {
    id: "gcea-low",
    name: "Afinación Lineal (Low-G)",
    shortLabel: "Low-G (Sol grave)",
    description:
      "4ª cuerda Sol una octava más grave (G3, 196 Hz). Ideal para fingerpicking, jazz, arreglos solistas y ukeleles tenor o concierto.",
    strings: [
      { index: 0, note: "G", latin: "Sol", octave: 3, freq: 196.0, stringNum: 4 },
      { index: 1, note: "C", latin: "Do", octave: 4, freq: 261.63, stringNum: 3 },
      { index: 2, note: "E", latin: "Mi", octave: 4, freq: 329.63, stringNum: 2 },
      { index: 3, note: "A", latin: "La", octave: 4, freq: 440.0, stringNum: 1 },
    ],
  },
  {
    id: "dgbe-baritone",
    name: "Barítono (D-G-B-E)",
    shortLabel: "Barítono D-G-B-E",
    description:
      "Idéntica a las 4 cuerdas agudas de una guitarra clásica o acústica. Perfecta para guitarristas y voces graves.",
    strings: [
      { index: 0, note: "D", latin: "Re", octave: 3, freq: 146.83, stringNum: 4 },
      { index: 1, note: "G", latin: "Sol", octave: 3, freq: 196.0, stringNum: 3 },
      { index: 2, note: "B", latin: "Si", octave: 3, freq: 246.94, stringNum: 2 },
      { index: 3, note: "E", latin: "Mi", octave: 4, freq: 329.63, stringNum: 1 },
    ],
  },
  {
    id: "guitalele",
    name: "Guitalele 6 Cuerdas (A-D-G-C-E-A)",
    shortLabel: "Guitalele A-D-G-C-E-A",
    description:
      "Equivale a una guitarra afinada con cejilla en el 5º traste (Yamaha GL1, Cordoba Guilele).",
    strings: [
      { index: 0, note: "A", latin: "La", octave: 2, freq: 110.0, stringNum: 6 },
      { index: 1, note: "D", latin: "Re", octave: 3, freq: 146.83, stringNum: 5 },
      { index: 2, note: "G", latin: "Sol", octave: 3, freq: 196.0, stringNum: 4 },
      { index: 3, note: "C", latin: "Do", octave: 4, freq: 261.63, stringNum: 3 },
      { index: 4, note: "E", latin: "Mi", octave: 4, freq: 329.63, stringNum: 2 },
      { index: 5, note: "A", latin: "La", octave: 4, freq: 440.0, stringNum: 1 },
    ],
  },
];

export interface ChordRootInfo {
  id: string;
  american: string;
  latin: string;
  semitone: number;
}

export const CHORD_ROOTS: ChordRootInfo[] = [
  { id: "C", american: "C", latin: "Do", semitone: 0 },
  { id: "C#", american: "C#", latin: "Do#", semitone: 1 },
  { id: "D", american: "D", latin: "Re", semitone: 2 },
  { id: "Eb", american: "Eb", latin: "Mib", semitone: 3 },
  { id: "E", american: "E", latin: "Mi", semitone: 4 },
  { id: "F", american: "F", latin: "Fa", semitone: 5 },
  { id: "F#", american: "F#", latin: "Fa#", semitone: 6 },
  { id: "G", american: "G", latin: "Sol", semitone: 7 },
  { id: "Ab", american: "Ab", latin: "Lab", semitone: 8 },
  { id: "A", american: "A", latin: "La", semitone: 9 },
  { id: "Bb", american: "Bb", latin: "Sib", semitone: 10 },
  { id: "B", american: "B", latin: "Si", semitone: 11 },
];

export type ChordQualityId =
  | "maj"
  | "m"
  | "7"
  | "m7"
  | "maj7"
  | "sus4"
  | "sus2"
  | "dim"
  | "aug";

export interface ChordQualityInfo {
  id: ChordQualityId;
  suffix: string;
  label: string;
  intervals: number[];
  mood: string;
}

export const CHORD_QUALITIES: ChordQualityInfo[] = [
  { id: "maj", suffix: "", label: "Mayor", intervals: [0, 4, 7], mood: "Alegre, abierto y brillante" },
  { id: "m", suffix: "m", label: "Menor", intervals: [0, 3, 7], mood: "Melancólico, emotivo y cálido" },
  { id: "7", suffix: "7", label: "Séptima (7)", intervals: [0, 4, 7, 10], mood: "Blues, hawaiano y tensión dominante" },
  { id: "m7", suffix: "m7", label: "Menor 7", intervals: [0, 3, 7, 10], mood: "Suave, soul, jazz y pop acústico" },
  { id: "maj7", suffix: "maj7", label: "Mayor 7", intervals: [0, 4, 7, 11], mood: "Soñador, bossa nova y lo-fi" },
  { id: "sus4", suffix: "sus4", label: "Sus4", intervals: [0, 5, 7], mood: "Tensión flotante que resuelve al mayor" },
  { id: "sus2", suffix: "sus2", label: "Sus2", intervals: [0, 2, 7], mood: "Moderno, aéreo y abierto" },
  { id: "dim", suffix: "dim", label: "Disminuido", intervals: [0, 3, 6], mood: "Acorde de paso tenso y cinematográfico" },
  { id: "aug", suffix: "aug", label: "Aumentado", intervals: [0, 4, 8], mood: "Misterioso, exótico y de transición" },
];

export interface ChordVoicing {
  frets: [number, number, number, number]; // [G, C, E, A]
  fingers: [number, number, number, number]; // 0 = open, 1-4 = finger
  barreFret?: number;
  label: string;
  difficulty: "Fácil" | "Media" | "Avanzada";
}

// Curated ergonomic voicings for the most searched open chords (with alternate shapes)
const CURATED_VOICINGS: Record<string, ChordVoicing[]> = {
  "C:maj": [
    { frets: [0, 0, 0, 3], fingers: [0, 0, 0, 3], label: "Abierta clásica", difficulty: "Fácil" },
    { frets: [5, 4, 3, 3], fingers: [3, 2, 1, 1], barreFret: 3, label: "Forma Bb en traste 3", difficulty: "Media" },
  ],
  "C:m": [
    { frets: [0, 3, 3, 3], fingers: [0, 1, 2, 3], label: "Media cejilla / 3 dedos", difficulty: "Fácil" },
    { frets: [5, 3, 3, 3], fingers: [3, 1, 1, 1], barreFret: 3, label: "Cejilla completa traste 3", difficulty: "Media" },
  ],
  "C:7": [
    { frets: [0, 0, 0, 1], fingers: [0, 0, 0, 1], label: "1 dedo (la más fácil)", difficulty: "Fácil" },
    { frets: [3, 4, 3, 3], fingers: [1, 2, 1, 1], barreFret: 3, label: "Cejilla traste 3", difficulty: "Media" },
  ],
  "C:maj7": [
    { frets: [0, 0, 0, 2], fingers: [0, 0, 0, 2], label: "1 dedo (suave)", difficulty: "Fácil" },
  ],
  "G:maj": [
    { frets: [0, 2, 3, 2], fingers: [0, 1, 3, 2], label: "Triángulo estándar", difficulty: "Fácil" },
    { frets: [4, 2, 3, 2], fingers: [3, 1, 2, 1], barreFret: 2, label: "Completa con 4ª pisada", difficulty: "Media" },
  ],
  "G:m": [
    { frets: [0, 2, 3, 1], fingers: [0, 2, 3, 1], label: "Abierta estándar", difficulty: "Fácil" },
  ],
  "G:7": [
    { frets: [0, 2, 1, 2], fingers: [0, 2, 1, 3], label: "Triángulo invertido", difficulty: "Fácil" },
  ],
  "A:maj": [
    { frets: [2, 1, 0, 0], fingers: [2, 1, 0, 0], label: "Abierta 2 dedos", difficulty: "Fácil" },
  ],
  "A:m": [
    { frets: [2, 0, 0, 0], fingers: [2, 0, 0, 0], label: "1 dedo (esencial)", difficulty: "Fácil" },
    { frets: [2, 4, 5, 3], fingers: [1, 3, 4, 2], label: "Registro agudo", difficulty: "Media" },
  ],
  "A:m7": [
    { frets: [0, 0, 0, 0], fingers: [0, 0, 0, 0], label: "Todas al aire", difficulty: "Fácil" },
  ],
  "F:maj": [
    { frets: [2, 0, 1, 0], fingers: [2, 0, 1, 0], label: "Abierta 2 dedos", difficulty: "Fácil" },
    { frets: [5, 5, 5, 8], fingers: [1, 1, 1, 4], barreFret: 5, label: "Traste 5 aguda", difficulty: "Media" },
  ],
  "F:m": [
    { frets: [1, 0, 1, 3], fingers: [1, 0, 2, 4], label: "Estándar abierta", difficulty: "Media" },
  ],
  "D:maj": [
    { frets: [2, 2, 2, 0], fingers: [1, 2, 3, 0], label: "3 dedos en traste 2", difficulty: "Fácil" },
    { frets: [2, 2, 2, 5], fingers: [1, 1, 1, 4], barreFret: 2, label: "Con meñique en traste 5", difficulty: "Media" },
  ],
  "D:m": [
    { frets: [2, 2, 1, 0], fingers: [2, 3, 1, 0], label: "Abierta estándar", difficulty: "Fácil" },
  ],
  "D:7": [
    { frets: [2, 2, 2, 3], fingers: [1, 1, 1, 2], barreFret: 2, label: "Cejilla traste 2", difficulty: "Media" },
    { frets: [2, 0, 2, 0], fingers: [1, 0, 2, 0], label: "Hawaiana fácil (2 dedos)", difficulty: "Fácil" },
  ],
  "E:maj": [
    { frets: [4, 4, 4, 2], fingers: [2, 3, 4, 1], label: "Clásica en traste 4", difficulty: "Avanzada" },
    { frets: [1, 4, 0, 2], fingers: [1, 4, 0, 2], label: "Alternativa sin cejilla", difficulty: "Media" },
    { frets: [4, 4, 4, 7], fingers: [1, 1, 1, 4], barreFret: 4, label: "Cejilla traste 4 (limpia)", difficulty: "Media" },
  ],
  "E:m": [
    { frets: [0, 4, 3, 2], fingers: [0, 3, 2, 1], label: "Escalera clásica", difficulty: "Fácil" },
  ],
  "E:7": [
    { frets: [1, 2, 0, 2], fingers: [1, 2, 0, 3], label: "Abierta fácil", difficulty: "Fácil" },
  ],
  "Bb:maj": [
    { frets: [3, 2, 1, 1], fingers: [3, 2, 1, 1], barreFret: 1, label: "Media cejilla traste 1", difficulty: "Media" },
    { frets: [3, 2, 1, 1], fingers: [4, 3, 1, 2], label: "Sin cejilla (4 dedos)", difficulty: "Media" },
  ],
  "B:maj": [
    { frets: [4, 3, 2, 2], fingers: [3, 2, 1, 1], barreFret: 2, label: "Forma Bb en traste 2", difficulty: "Media" },
  ],
  "B:m": [
    { frets: [4, 2, 2, 2], fingers: [3, 1, 1, 1], barreFret: 2, label: "Cejilla traste 2", difficulty: "Media" },
  ],
};

// Open string pitch classes for standard G-C-E-A: G=7, C=0, E=4, A=9
const OPEN_PCS = [7, 0, 4, 9];
const OPEN_FREQS = [392.0, 261.63, 329.63, 440.0];

export function getChordVoicings(rootId: string, qualityId: ChordQualityId): ChordVoicing[] {
  const key = `${rootId}:${qualityId}`;
  if (CURATED_VOICINGS[key]) return CURATED_VOICINGS[key];

  const root = CHORD_ROOTS.find((r) => r.id === rootId) || CHORD_ROOTS[0];
  const qual = CHORD_QUALITIES.find((q) => q.id === qualityId) || CHORD_QUALITIES[0];
  const targetNotes = new Set(qual.intervals.map((i) => (root.semitone + i) % 12));

  // Algorithmic voicing finder within practical 0..7 fret window
  const candidates: { frets: [number, number, number, number]; score: number; span: number; minNonZero: number }[] = [];
  for (let g = 0; g <= 7; g++) {
    if (!targetNotes.has((OPEN_PCS[0] + g) % 12)) continue;
    for (let c = 0; c <= 7; c++) {
      if (!targetNotes.has((OPEN_PCS[1] + c) % 12)) continue;
      for (let e = 0; e <= 7; e++) {
        if (!targetNotes.has((OPEN_PCS[2] + e) % 12)) continue;
        for (let a = 0; a <= 7; a++) {
          if (!targetNotes.has((OPEN_PCS[3] + a) % 12)) continue;
          const frets: [number, number, number, number] = [g, c, e, a];
          const nonZero = frets.filter((f) => f > 0);
          const minNz = nonZero.length ? Math.min(...nonZero) : 0;
          const maxNz = nonZero.length ? Math.max(...nonZero) : 0;
          const span = maxNz - minNz;
          if (span > 3) continue;

          const present = new Set(frets.map((f, idx) => (OPEN_PCS[idx] + f) % 12));
          if (!present.has(root.semitone)) continue;
          // Require all core notes (for 4-note chords require all 4, for triads require all 3)
          if (present.size < Math.min(4, targetNotes.size)) continue;

          const openBonus = frets.filter((f) => f === 0).length * -1.4;
          const score = maxNz * 1.2 + span * 1.8 + minNz * 0.6 + openBonus;
          candidates.push({ frets, score, span, minNonZero: minNz });
        }
      }
    }
  }

  candidates.sort((a, b) => a.score - b.score);
  const picked = candidates.slice(0, 2);
  if (picked.length === 0) {
    return [{ frets: [0, 0, 0, 0], fingers: [0, 0, 0, 0], label: "Posición base", difficulty: "Fácil" }];
  }

  return picked.map((cand, idx) => {
    const nonZero = cand.frets.filter((f) => f > 0);
    const minNz = nonZero.length ? Math.min(...nonZero) : 0;
    const minCount = nonZero.filter((f) => f === minNz).length;
    const barreFret = minNz > 0 && minCount >= 2 && nonZero.length >= 3 ? minNz : undefined;

    let nextFinger = barreFret ? 2 : 1;
    const fingers = cand.frets.map((f) => {
      if (f === 0) return 0;
      if (barreFret && f === barreFret) return 1;
      return Math.min(4, nextFinger++);
    }) as [number, number, number, number];

    const diff: "Fácil" | "Media" | "Avanzada" =
      nonZero.length <= 2 && !barreFret ? "Fácil" : cand.span <= 2 ? "Media" : "Avanzada";

    return {
      frets: cand.frets,
      fingers,
      barreFret,
      label: idx === 0 ? "Posición recomendada" : `Alternativa traste ${minNz || 1}`,
      difficulty: diff,
    };
  });
}

export function fretsToFrequencies(frets: [number, number, number, number]): number[] {
  return frets.map((f, idx) => OPEN_FREQS[idx] * Math.pow(2, f / 12));
}

export interface UkuleleModelEntry {
  id: string;
  name: string;
  brand: string;
  size: UkuleleSize;
  sizeLabel: string;
  scaleInches: string;
  wood: string;
  tuning: string;
  levels: UkuleleLevel[];
  uses: UkuleleUse[];
  budget: UkuleleBudget;
  priceRangeES: string;
  priceRangeUS: string;
  electroacoustic: boolean;
  includesKit: boolean;
  highlight: string;
  pros: string[];
  reviewSlug: string;
  queryES: string;
  queryUS: string;
}

export const UKULELE_CATALOG: UkuleleModelEntry[] = [
  {
    id: "kala-ka-15s",
    name: "Kala KA-15S Satin Mahogany",
    brand: "Kala",
    size: "soprano",
    sizeLabel: "Soprano (21\")",
    scaleInches: "13.6\"",
    wood: "Caoba satinada + NuBone",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante", "intermedio"],
    uses: ["casa", "viaje"],
    budget: "economico",
    priceRangeES: "60–75 €",
    priceRangeUS: "$59–$69",
    electroacoustic: false,
    includesKit: false,
    highlight: "El estándar escolar y de iniciación más recomendado por profesores en todo el mundo.",
    pros: ["Cuerdas Aquila Super Nylgut de serie", "Cejuela y selleta GraphTech NuBone", "Afinación muy estable"],
    reviewSlug: "kala-ka-15s-ukelele-soprano-analisis-opiniones",
    queryES: "Kala KA-15S ukelele soprano",
    queryUS: "Kala KA-15S soprano ukulele",
  },
  {
    id: "makala-mk-s",
    name: "Makala MK-S Classic Soprano",
    brand: "Makala (Kala)",
    size: "soprano",
    sizeLabel: "Soprano (21\")",
    scaleInches: "13.6\"",
    wood: "Caoba laminada satinada",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante"],
    uses: ["casa", "viaje"],
    budget: "economico",
    priceRangeES: "48–60 €",
    priceRangeUS: "$49–$59",
    electroacoustic: false,
    includesKit: false,
    highlight: "La opción más económica con control de calidad de Kala para empezar sin gastar de más.",
    pros: ["Precio muy accesible", "Mástil cómodo para niños y adultos", "Sonido cálido tradicional"],
    reviewSlug: "makala-mk-s-ukelele-soprano-analisis",
    queryES: "Makala MK-S ukelele soprano",
    queryUS: "Makala MK-S soprano ukulele",
  },
  {
    id: "flight-tus35",
    name: "Flight TUS35 Travel Soprano",
    brand: "Flight",
    size: "soprano",
    sizeLabel: "Soprano (21\")",
    scaleInches: "13.7\"",
    wood: "Tapa tilo + fondo ABS arqueado",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante", "intermedio"],
    uses: ["viaje", "casa"],
    budget: "economico",
    priceRangeES: "49–65 €",
    priceRangeUS: "$49–$65",
    electroacoustic: false,
    includesKit: true,
    highlight: "Indestructible para mochilas, niños y escapadas gracias a su fondo arqueado de ABS.",
    pros: ["Traste cero para acción comodísima", "Volumen sorprendentemente alto", "Incluye funda denim"],
    reviewSlug: "flight-tus35-travel-ukelele-soprano-analisis",
    queryES: "Flight TUS35 ukelele soprano travel",
    queryUS: "Flight TUS35 travel soprano ukulele",
  },
  {
    id: "enya-nova-u-mini",
    name: "Enya Nova U Mini (Soprano Carbono)",
    brand: "Enya",
    size: "soprano",
    sizeLabel: "Soprano (21\")",
    scaleInches: "13.5\"",
    wood: "Compuesto fibra de carbono 30%",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante", "intermedio"],
    uses: ["viaje", "casa"],
    budget: "economico",
    priceRangeES: "65–79 €",
    priceRangeUS: "$65–$79",
    electroacoustic: false,
    includesKit: true,
    highlight: "Resistente al agua y al calor extremo con cuerpo ultradelgado y funda rígida EVA.",
    pros: ["Inmune a humedad y playa", "Boca lateral orientada al músico", "Pack completo incluido"],
    reviewSlug: "enya-nova-u-mini-soprano-carbono-analisis",
    queryES: "Enya Nova U Mini ukelele soprano fibra carbono",
    queryUS: "Enya Nova U Mini carbon fiber soprano ukulele",
  },
  {
    id: "cordoba-15cm",
    name: "Cordoba 15CM Concierto Caoba",
    brand: "Cordoba",
    size: "concierto",
    sizeLabel: "Concierto (23\")",
    scaleInches: "14.8\"",
    wood: "Caoba con roseta de abulón",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante", "intermedio"],
    uses: ["casa", "fingerpicking"],
    budget: "medio",
    priceRangeES: "95–125 €",
    priceRangeUS: "$99–$119",
    electroacoustic: false,
    includesKit: false,
    highlight: "Referente histórico en Amazon por acabado de luthier, clavijas plateadas y proyección dulce.",
    pros: ["Binding crema y roseta de abulón real", "Mástil muy cómodo para acordes con cejilla", "Sonido redondo equilibrado"],
    reviewSlug: "cordoba-15cm-ukelele-concierto-analisis-opiniones",
    queryES: "Cordoba 15CM ukelele concierto",
    queryUS: "Cordoba 15CM concert ukulele",
  },
  {
    id: "kala-ka-15c",
    name: "Kala KA-15C Satin Mahogany Concert",
    brand: "Kala",
    size: "concierto",
    sizeLabel: "Concierto (23\")",
    scaleInches: "14.8\"",
    wood: "Caoba satinada + NuBone",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante", "intermedio"],
    uses: ["casa", "fingerpicking"],
    budget: "medio",
    priceRangeES: "75–95 €",
    priceRangeUS: "$75–$89",
    electroacoustic: false,
    includesKit: false,
    highlight: "Equilibrio perfecto entre tamaño manejable, trastes más amplios y precio ajustado.",
    pros: ["18 trastes con espacio cómodo", "Fiabilidad total en afinación", "Ideal para adultos principiantes"],
    reviewSlug: "kala-ka-15c-ukelele-concierto-analisis",
    queryES: "Kala KA-15C ukelele concierto",
    queryUS: "Kala KA-15C concert ukulele",
  },
  {
    id: "enya-nova-u-23",
    name: "Enya Nova U 23\" Fibra de Carbono",
    brand: "Enya",
    size: "concierto",
    sizeLabel: "Concierto (23\")",
    scaleInches: "15.0\"",
    wood: "Fibra de carbono + policarbonato",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante", "intermedio"],
    uses: ["viaje", "casa", "fingerpicking"],
    budget: "medio",
    priceRangeES: "79–99 €",
    priceRangeUS: "$79–$99",
    electroacoustic: false,
    includesKit: true,
    highlight: "El ukelele de viaje más vendido en Amazon: ligero, lavable, con cejilla, correa y funda EVA.",
    pros: ["Nunca se agrieta por sequedad o calor", "Cuerpo thinline con cutaway", "Acción baja lista para tocar"],
    reviewSlug: "enya-nova-u-ukelele-fibra-carbono-analisis",
    queryES: "Enya Nova U 23 ukelele concierto fibra carbono",
    queryUS: "Enya Nova U 23 carbon fiber concert ukulele",
  },
  {
    id: "donner-duc-1",
    name: "Donner DUC-1 Concierto Pack Completo",
    brand: "Donner",
    size: "concierto",
    sizeLabel: "Concierto (23\")",
    scaleInches: "15.0\"",
    wood: "Caoba africana laminada",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante"],
    uses: ["casa"],
    budget: "economico",
    priceRangeES: "55–69 €",
    priceRangeUS: "$59–$69",
    electroacoustic: false,
    includesKit: true,
    highlight: "El kit todo-en-uno más popular para empezar hoy mismo con afinador, funda, correa y cuerdas.",
    pros: ["Incluye 6 accesorios útiles", "Clavijeros sellados 18:1", "Excelente relación calidad-precio"],
    reviewSlug: "donner-duc-1-ukelele-concierto-kit-analisis",
    queryES: "Donner DUC-1 ukelele concierto kit",
    queryUS: "Donner DUC-1 concert ukulele beginner kit",
  },
  {
    id: "lohanu-lu-c",
    name: "Lohanu LU-C Concierto Fondo Arqueado",
    brand: "Lohanu",
    size: "concierto",
    sizeLabel: "Concierto (23\")",
    scaleInches: "15.0\"",
    wood: "Sapele con fondo arqueado",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante", "intermedio"],
    uses: ["casa"],
    budget: "economico",
    priceRangeES: "65–79 €",
    priceRangeUS: "$65–$75",
    electroacoustic: false,
    includesKit: true,
    highlight: "Botones de correa preinstalados de fábrica, fondo curvo de gran volumen y cuerdas Aquila.",
    pros: ["Botones de correa ya instalados", "Disponible versión zurda", "Kit muy completo"],
    reviewSlug: "lohanu-lu-c-ukelele-concierto-analisis",
    queryES: "Lohanu LU-C ukelele concierto",
    queryUS: "Lohanu LU-C concert ukulele bundle",
  },
  {
    id: "enya-euc-25d",
    name: "Enya EUC-25D Tapa Maciza Caoba",
    brand: "Enya",
    size: "concierto",
    sizeLabel: "Concierto (23\")",
    scaleInches: "15.0\"",
    wood: "Tapa maciza de caoba",
    tuning: "G-C-E-A (High-G)",
    levels: ["intermedio", "principiante"],
    uses: ["casa", "fingerpicking"],
    budget: "medio",
    priceRangeES: "105–135 €",
    priceRangeUS: "$99–$129",
    electroacoustic: false,
    includesKit: true,
    highlight: "Puerta de entrada a la tapa maciza real con volumen rico, bordes redondeados y funda gruesa.",
    pros: ["Tapa sólida de caoba auténtica", "Sustain notablemente superior", "Incluye funda 15 mm y accesorios"],
    reviewSlug: "enya-euc-25d-tapa-maciza-concierto-analisis",
    queryES: "Enya EUC-25D ukelele concierto tapa maciza",
    queryUS: "Enya EUC-25D solid mahogany top concert ukulele",
  },
  {
    id: "ortega-ru5",
    name: "Ortega RU5 Bonfire Series Concierto",
    brand: "Ortega",
    size: "concierto",
    sizeLabel: "Concierto (23\")",
    scaleInches: "15.0\"",
    wood: "Tapa abeto + aros sapele",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante", "intermedio"],
    uses: ["casa", "fingerpicking"],
    budget: "medio",
    priceRangeES: "75–95 €",
    priceRangeUS: "$79–$99",
    electroacoustic: false,
    includesKit: false,
    highlight: "Sonido brillante y definido gracias a su tapa de abeto con roseta grabada a láser.",
    pros: ["Claridad sobresaliente en arpegios", "Mástil satinado muy suave", "Estética europea cuidada"],
    reviewSlug: "ortega-ru5-bonfire-ukelele-concierto-analisis",
    queryES: "Ortega RU5 ukelele concierto",
    queryUS: "Ortega RU5 concert ukulele",
  },
  {
    id: "kala-ka-15t",
    name: "Kala KA-15T Satin Mahogany Tenor",
    brand: "Kala",
    size: "tenor",
    sizeLabel: "Tenor (26\")",
    scaleInches: "17.0\"",
    wood: "Caoba satinada + NuBone",
    tuning: "G-C-E-A / Low-G",
    levels: ["principiante", "intermedio"],
    uses: ["casa", "fingerpicking"],
    budget: "medio",
    priceRangeES: "95–119 €",
    priceRangeUS: "$95–$109",
    electroacoustic: false,
    includesKit: false,
    highlight: "El tenor más equilibrado para manos grandes y para dar el salto a punteos o Low-G.",
    pros: ["Escala de 17 pulgadas espaciosa", "Graves más llenos que el concierto", "Admite Low-G sin esfuerzo"],
    reviewSlug: "kala-ka-15t-ukelele-tenor-analisis-opiniones",
    queryES: "Kala KA-15T ukelele tenor",
    queryUS: "Kala KA-15T tenor ukulele",
  },
  {
    id: "cordoba-20tm",
    name: "Cordoba 20TM Tenor Tapa Maciza",
    brand: "Cordoba",
    size: "tenor",
    sizeLabel: "Tenor (26\")",
    scaleInches: "17.0\"",
    wood: "Tapa maciza de caoba",
    tuning: "G-C-E-A / Low-G",
    levels: ["intermedio", "avanzado"],
    uses: ["casa", "fingerpicking"],
    budget: "pro",
    priceRangeES: "165–205 €",
    priceRangeUS: "$169–$199",
    electroacoustic: false,
    includesKit: false,
    highlight: "Tapa sólida de caoba con gran rango dinámico y proyección de sala para solistas exigentes.",
    pros: ["Tapa maciza que mejora con los años", "Roseta espiga de madera", "Mástil veloz para chord melody"],
    reviewSlug: "cordoba-20tm-tenor-tapa-solida-analisis",
    queryES: "Cordoba 20TM ukelele tenor tapa maciza",
    queryUS: "Cordoba 20TM solid top tenor ukulele",
  },
  {
    id: "enya-nova-u-pro",
    name: "Enya Nova U Pro 26\" Tenor Carbono",
    brand: "Enya",
    size: "tenor",
    sizeLabel: "Tenor (26\")",
    scaleInches: "17.0\"",
    wood: "Fibra de carbono + trastes metálicos",
    tuning: "G-C-E-A / Low-G",
    levels: ["intermedio", "avanzado"],
    uses: ["viaje", "fingerpicking", "escenario"],
    budget: "pro",
    priceRangeES: "145–179 €",
    priceRangeUS: "$139–$169",
    electroacoustic: false,
    includesKit: true,
    highlight: "Versión tenor profesional de la serie Nova U con trastes metálicos redondeados y cuerdas D'Addario.",
    pros: ["Trastes metálicos con gran sustain", "Cero deformaciones climáticas", "Estuche rígido incluido"],
    reviewSlug: "enya-nova-u-pro-tenor-carbono-analisis",
    queryES: "Enya Nova U Pro 26 ukelele tenor fibra carbono",
    queryUS: "Enya Nova U Pro tenor carbon fiber ukulele",
  },
  {
    id: "cordoba-20tm-ce",
    name: "Cordoba 20TM-CE Electroacústico Tenor",
    brand: "Cordoba",
    size: "tenor",
    sizeLabel: "Tenor Cutaway (26\")",
    scaleInches: "17.0\"",
    wood: "Tapa maciza caoba + previo Cordoba",
    tuning: "G-C-E-A / Low-G",
    levels: ["intermedio", "avanzado"],
    uses: ["escenario", "fingerpicking"],
    budget: "pro",
    priceRangeES: "225–279 €",
    priceRangeUS: "$229–$269",
    electroacoustic: true,
    includesKit: false,
    highlight: "Listo para enchufar a amplificador o interfaz de audio con cutaway suave y tapa sólida.",
    pros: ["Previo activo limpio con control de volumen", "Acceso cómodo hasta traste 18", "Sonido acústico natural sin enchufar"],
    reviewSlug: "cordoba-20tm-ce-electroacustico-tenor-analisis",
    queryES: "Cordoba 20TM-CE ukelele tenor electroacustico",
    queryUS: "Cordoba 20TM-CE cutaway electric tenor ukulele",
  },
  {
    id: "enya-nova-u-acousticplus",
    name: "Enya Nova U AcousticPlus (Reverb/Chorus)",
    brand: "Enya",
    size: "concierto",
    sizeLabel: "Concierto Smart (23\")",
    scaleInches: "15.0\"",
    wood: "Fibra de carbono + actuador DSP",
    tuning: "G-C-E-A (High-G)",
    levels: ["intermedio", "avanzado"],
    uses: ["escenario", "viaje", "casa"],
    budget: "pro",
    priceRangeES: "145–175 €",
    priceRangeUS: "$139–$169",
    electroacoustic: true,
    includesKit: true,
    highlight: "Genera reverb, chorus y delay acústicos directamente desde la caja sin conectar amplificador.",
    pros: ["Efectos integrados recargables USB", "Salida jack 6,35 mm para directo", "Inmune al clima"],
    reviewSlug: "enya-nova-u-acousticplus-analisis-efectos",
    queryES: "Enya Nova U AcousticPlus ukelele",
    queryUS: "Enya Nova U AcousticPlus ukulele",
  },
  {
    id: "fender-fullerton-tele",
    name: "Fender Fullerton Telecaster Ukulele",
    brand: "Fender",
    size: "concierto",
    sizeLabel: "Concierto Eléctrico (23\")",
    scaleInches: "15.0\"",
    wood: "Tapa abeto + pala Telecaster",
    tuning: "G-C-E-A (High-G)",
    levels: ["intermedio", "avanzado"],
    uses: ["escenario", "casa"],
    budget: "pro",
    priceRangeES: "185–225 €",
    priceRangeUS: "$199–$229",
    electroacoustic: true,
    includesKit: false,
    highlight: "Estética icónica de guitarra Fender con afinador integrado y previo FE-U01 para escenario.",
    pros: ["Afinador incorporado en el previo", "Puente sin nudos facilísimo de encordar", "Presencia escénica única"],
    reviewSlug: "fender-fullerton-telecaster-ukelele-analisis",
    queryES: "Fender Fullerton Telecaster ukelele",
    queryUS: "Fender Fullerton Telecaster ukulele",
  },
  {
    id: "makala-mk-b",
    name: "Makala MK-B Classic Barítono",
    brand: "Makala (Kala)",
    size: "baritono",
    sizeLabel: "Barítono (30\")",
    scaleInches: "20.0\"",
    wood: "Caoba satinada",
    tuning: "D-G-B-E (Barítono)",
    levels: ["principiante", "intermedio"],
    uses: ["casa", "fingerpicking"],
    budget: "medio",
    priceRangeES: "95–125 €",
    priceRangeUS: "$99–$119",
    electroacoustic: false,
    includesKit: false,
    highlight: "El barítono D-G-B-E más asequible y fiable para guitarristas que quieren transición inmediata.",
    pros: ["Mismos acordes que las 4 primeras cuerdas de guitarra", "Voz grave cálida para acompañar canto", "Excelente precio de entrada"],
    reviewSlug: "makala-mk-b-ukelele-baritono-analisis",
    queryES: "Makala MK-B ukelele baritono",
    queryUS: "Makala MK-B baritone ukulele",
  },
  {
    id: "cordoba-20bm",
    name: "Cordoba 20BM Barítono Tapa Maciza",
    brand: "Cordoba",
    size: "baritono",
    sizeLabel: "Barítono (30\")",
    scaleInches: "20.1\"",
    wood: "Tapa maciza de caoba",
    tuning: "D-G-B-E (Barítono)",
    levels: ["intermedio", "avanzado"],
    uses: ["casa", "fingerpicking"],
    budget: "pro",
    priceRangeES: "185–230 €",
    priceRangeUS: "$189–$219",
    electroacoustic: false,
    includesKit: false,
    highlight: "Calidez cercana a una guitarra parlor en formato barítono ligero con tapa sólida de caoba.",
    pros: ["Graves profundos y gran resonancia", "Acabado satinado artesanal", "Diapasón amplio sin estrechez"],
    reviewSlug: "cordoba-20bm-baritono-tapa-maciza-analisis",
    queryES: "Cordoba 20BM ukelele baritono",
    queryUS: "Cordoba 20BM baritone ukulele",
  },
  {
    id: "yamaha-gl1",
    name: "Yamaha GL1 Guitalele 6 Cuerdas",
    brand: "Yamaha",
    size: "hibrido",
    sizeLabel: "Guitalele (6 cuerdas)",
    scaleInches: "17.0\"",
    wood: "Tapa abeto + aros meranti",
    tuning: "A-D-G-C-E-A",
    levels: ["principiante", "intermedio", "avanzado"],
    uses: ["viaje", "casa", "fingerpicking"],
    budget: "medio",
    priceRangeES: "85–105 €",
    priceRangeUS: "$99–$119",
    electroacoustic: false,
    includesKit: true,
    highlight: "Híbrido legendario entre guitarra clásica y ukelele tenor: 6 cuerdas de nylon listas para viajar.",
    pros: ["Cualquier guitarrista toca al instante", "Construcción Yamaha duradera", "Incluye funda blanda"],
    reviewSlug: "yamaha-gl1-guitalele-analisis-opiniones",
    queryES: "Yamaha GL1 guitalele",
    queryUS: "Yamaha GL1 guitalele",
  },
  {
    id: "kmise-banjolele",
    name: "Kmise Banjolele 23\" Concierto",
    brand: "Kmise",
    size: "hibrido",
    sizeLabel: "Banjolele (23\")",
    scaleInches: "15.0\"",
    wood: "Aro arce + parche Remo Weatherking",
    tuning: "G-C-E-A (High-G)",
    levels: ["principiante", "intermedio"],
    uses: ["casa", "escenario"],
    budget: "medio",
    priceRangeES: "89–119 €",
    priceRangeUS: "$89–$115",
    electroacoustic: false,
    includesKit: true,
    highlight: "Combina la facilidad de los acordes de ukelele con el timbre percusivo y volumen de un banjo.",
    pros: ["Parche Remo original", "Resonador trasero extraíble (open/closed back)", "Incluye afinador y llave de tensión"],
    reviewSlug: "kmise-banjolele-23-concierto-analisis",
    queryES: "Kmise banjolele 23 concierto",
    queryUS: "Kmise concert banjo ukulele 23 inch",
  },
  {
    id: "kala-ubass-nomad",
    name: "Kala U-Bass Nomad Electroacústico",
    brand: "Kala",
    size: "hibrido",
    sizeLabel: "U-Bass Bajo (30\")",
    scaleInches: "20.8\"",
    wood: "Caoba + cuerdas Aquila Thundergut",
    tuning: "E-A-D-G (Bajo)",
    levels: ["intermedio", "avanzado"],
    uses: ["escenario", "viaje", "casa"],
    budget: "pro",
    priceRangeES: "220–265 €",
    priceRangeUS: "$219–$249",
    electroacoustic: true,
    includesKit: true,
    highlight: "Sonido de contrabajo profundo en un instrumento portátil con afinador integrado y funda acolchada.",
    pros: ["Graves sorprendentes enchufado", "Escala ultracorta comodísima", "Funda Kala incluida"],
    reviewSlug: "kala-u-bass-nomad-bajo-ukelele-analisis",
    queryES: "Kala U-Bass Nomad bajo ukelele",
    queryUS: "Kala Nomad U-Bass acoustic electric",
  },
  {
    id: "martin-t1k-koa",
    name: "Martin T1K Koa Maciza Tenor",
    brand: "Martin",
    size: "tenor",
    sizeLabel: "Tenor Pro (26\")",
    scaleInches: "17.0\"",
    wood: "100% Koa hawaiana maciza",
    tuning: "G-C-E-A / Low-G",
    levels: ["avanzado"],
    uses: ["casa", "fingerpicking", "escenario"],
    budget: "pro",
    priceRangeES: "590–690 €",
    priceRangeUS: "$549–$649",
    electroacoustic: false,
    includesKit: true,
    highlight: "Herencia centenaria de C.F. Martin & Co. en koa hawaiana maciza con armónicos cristalinos.",
    pros: ["Madera maciza de koa hawaiana", "Sustain e intonación de estudio", "Incluye funda Martin acolchada"],
    reviewSlug: "martin-t1k-koa-tenor-analisis-opiniones",
    queryES: "Martin T1K ukelele tenor koa",
    queryUS: "Martin T1K StreetMaster tenor koa ukulele",
  },
];
