# MiUkelele.top

Plataforma especializada en español para principiantes y aficionados al ukelele. Combina una portada interactiva inspirada en **Ravel Scroll Film** adaptada al universo acústico del ukelele (escenario fijado por scroll a 60fps con interpolación cúbica monótona de Hermite, riel rotatorio acústico y cuerda carmesí continua SVG auto-dibujable), **tres herramientas interactivas gratuitas** (**Afinador Online G-C-E-A / Low-G / Barítono / Guitalele**, **Buscador de Acordes con Audio y Modo Zurdo** y **Recomendador de Ukeleles por Tamaño, Experiencia y Presupuesto**) y **300 artículos SEO verificados** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa `server-only`).
- **Suite Interactiva (`/afinador/`, `/acordes/`, `/recomendador/` y portada `#herramientas`):**
  - **Afinador Online con Micrófono:** detección de pitch en tiempo real (Web Audio API autocorrelación ±50 cents) + tonos puros de referencia a 440 Hz para Estándar High-G, Low-G, Barítono D-G-B-E y Guitalele A-D-G-C-E-A.
  - **Buscador de Acordes con Audio:** 108 combinaciones (12 raíces en doble cifrado americano/latino × 9 cualidades), posiciones alternativas, síntesis acústica de rasgueo y modo zurdo espejo.
  - **Recomendador de Ukeleles:** filtra 24 modelos reales de Amazon (Kala, Makala, Cordoba, Enya, Flight, Donner, Lohanu, Ortega, Fender, Martin, Yamaha GL1 y Kmise) según tamaño/manos, nivel, entorno de uso y presupuesto.
- **300 Artículos Únicos (`0%` Canibalización · 8 Clusters):**
  - **160 artículos transaccionales** (`17 top-ranking`, `81 single-product`, `28 product-type`, `14 brand`, `20 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas comparativas reales, pros/contras y enlaces directos a Amazon (`rel="nofollow sponsored"`).
  - **140 artículos informativos** basados en tendencias reales de búsqueda en español (afinación, acordes difíciles como Mi y Si bemol, rasgueo isla/calipso, fingerpicking, tablaturas, cambio de cuerdas, ajuste de selleta y control de humedad 45–55% HR) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** exactamente **20 fotografías realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para la galería visual de la portada.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0 USD`):** **60 artículos activos el Día 1 (20%)** + **240 artículos en bóveda (80%)** liberándose automáticamente a **2 artículos diarios (60/mes = 20% mensual)** durante 120 días en orden Round-Robin entre los 8 clusters.
- **Chat IA en Español (`gpt-4o-mini`) + Rastreo Global de Clics Amazon (`0 ms` bloqueo):** conectado a Supabase (`miukelele-chat`, `miukelele_chat_clicks`) y gestionable desde `charlielingan.com/es/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página de propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario de goteo de `data/seo-plan.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon y 0 clichés en los 300 artículos
- `node scripts/audit-site.mjs` — Auditoría técnica completa (300 artículos, 20 WebP `< 100 KB`, Amazon, click tracker, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope estricto de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
