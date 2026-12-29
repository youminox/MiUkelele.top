export const SITE_DOMAIN = "MiUkelele.top";
export const SITE_NAME = "MiUkelele.top";
export const SITE_URL = "https://miukelele.top";
export const SITE_TAGLINE =
  "Guía de Ukeleles, Afinador Online, Acordes y Comparativas en Español";
export const LAUNCH_DATE_ISO = "2026-12-29";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialSite: "https://charlielingan.com",
} as const;

export interface ClusterDefinition {
  id: string;
  name: string;
  shortName: string;
  description: string;
  accent: string;
  icon: string;
}

export const CLUSTERS: ClusterDefinition[] = [
  {
    id: "ukeleles-soprano",
    name: "Ukeleles Soprano e Iniciación",
    shortName: "Soprano & Kits",
    description:
      "Análisis y rankings de ukeleles soprano tradicionales de escala 13 pulgadas, packs de iniciación y modelos resistentes para niños y viajes: Kala KA-15S, Makala MK-S, Flight NUS310, TUS35, Enya Nova U Mini y Cordoba 15SM.",
    accent: "#c8101a",
    icon: "🏝️",
  },
  {
    id: "ukeleles-concierto",
    name: "Ukeleles de Concierto (23 Pulgadas)",
    shortName: "Concierto",
    description:
      "El tamaño más versátil y equilibrado en Amazon: comparativas técnicas de Cordoba 15CM, Kala KA-15C, Enya Nova U 23\" de fibra de carbono, Enya EUC-25D, Donner DUC-1, Lohanu LU-C, Ortega RU5 y modelos para zurdos.",
    accent: "#0a2a9c",
    icon: "🎸",
  },
  {
    id: "ukeleles-tenor",
    name: "Ukeleles Tenor y Maderas Macizas",
    shortName: "Tenor & Macizos",
    description:
      "Mayor proyección, sustain y espacio en el diapasón para fingerpicking y afinación Low G: Kala KA-15T, Cordoba 20TM, Enya Nova U Pro 26\", Flight NUT310, Fender Montecito y maderas nobles de koa, caoba y acacia.",
    accent: "#7a4a00",
    icon: "🪵",
  },
  {
    id: "baritono-electroacusticos-hibridos",
    name: "Ukeleles Barítono, Electroacústicos e Híbridos",
    shortName: "Barítono & Híbridos",
    description:
      "Ukeleles barítono DGBE para guitarristas (Makala MK-B, Kala KA-B, Cordoba 20BM), modelos electroacústicos y eléctricos (Cordoba 20TM-CE, Fender Fullerton, Flight Pathfinder), guitaleles Yamaha GL1, banjoleles y bajos U-Bass.",
    accent: "#c8101a",
    icon: "⚡",
  },
  {
    id: "cuerdas-ukelele",
    name: "Cuerdas, Calibres y Afinación Low-G",
    shortName: "Cuerdas",
    description:
      "Comparativas de cuerdas Aquila New Nylgut, Red Series, Lava y Sugar, D'Addario Titanium EJ87, Pro-Arté Fluorocarbono EJ99, Martin M600, Worth Strings y Ernie Ball Ball-End, más guías para cambiarlas y anudarlas.",
    accent: "#0a2a9c",
    icon: "🧵",
  },
  {
    id: "afinadores-cejillas",
    name: "Afinadores de Pinza, Cejillas y Ritmo",
    shortName: "Afinadores & Capos",
    description:
      "Afinadores cromáticos precisos (Snark ST-8, D'Addario Micro PW-CT-12, Korg Pitchclip 2, Peterson StroboClip), cejillas sin desafinación (Shubb L9, Kyser KUKB, D'Addario NS), metrónomos, acordes y rasgueos.",
    accent: "#7a4a00",
    icon: "🎛️",
  },
  {
    id: "fundas-soportes-correas",
    name: "Fundas Acolchadas, Estuches, Soportes y Correas",
    shortName: "Fundas & Soportes",
    description:
      "Protección y transporte seguro para tu ukelele: estuches rígidos y fundas Gator, Kala Sonoma Coast y Ortega, soportes con bloqueo AGS Hercules UKS100B/USP10WB, String Swing CC01UK y correas sin taladro.",
    accent: "#100d0c",
    icon: "🎒",
  },
  {
    id: "mantenimiento-sonorizacion",
    name: "Humidificadores, Luthier y Sonorización",
    shortName: "Cuidado & Audio",
    description:
      "Control de humedad 45–55% HR con Oasis OH-18 y MusicNomad Humilele MN302, aceites de diapasón F-One Oil y Dunlop 65, pastillas piezoeléctricas KNA UK-1, mini amplificadores acústicos y grabación en casa.",
    accent: "#c8101a",
    icon: "🛠️",
  },
];

export function getClusterById(id: string): ClusterDefinition | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
