# Audit Report: `es` (`/es`)

## 1. Header Metadata
- **Slug:** `es`
- **URL Route:** `/es` (canonical `https://sweeprvpn.com/es`)
- **File Path:** `website/es-index.html` (915 lines) + shared `website/style.css`, `website/nav.js`, `website/pricing-config.js`
- **Category:** `core-marketing` (localized Spanish homepage)
- **Overall Grade:** **D+** (Natural Spanish hero/bento copy with EUR ISP examples `439, 455` and accurate `App Store prelanzamiento` note `276`, **but** omits all 3 proof/architecture sections, ships an English desktop nav & English footer, hardcodes GBP `£89.99/año` & `£164.97/año` in the Suite Banner, overwrites Spanish `"Hasta 940 Mbps ✓"` with English `'Up to ... Mbps ✓'` in JS, and fails WCAG target-size & contrast checks)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D+**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C-**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **D+**
- **Viewport Status (`1440 / 768 / 390`):**
  - HTTP `200 OK`, Mineral Paper surface `rgb(251,250,247)`, `0px` horizontal overflow (`390`: `scrollWidth=390`, `768`: `753`, `1440`: `1425`), `0px` fixed-nav overlap (`navHeight=77/77/73`, `mainPaddingTop=96/112/112`).
  - **Live M2 Failures:** `headingSkips: ["h1->h3"]` (`383` `sr-only` `h2` before `393, 437` `h3`), `span.text-gray-300` `"|"` contrast **`1.46:1`** (`244, 246, 248`) at `390/768/1440`, `390px` tap targets (`14` `<24px`, `17` `<44px`: `288` `"Ver planes y precio fijo garantizado →"` `212.9x16px`, `463` `"Medir mi velocidad ahora →"` `98.4x33px`, and all 13 English footer links `662-674` at `16px` height — `DE`/`FR` at `290` have `min-h-[48px] min-w-[48px]`), `1` overflowing table at `390px` (`543px` in `300px` parent, masked via `.edge-scroll-mask`), and `#navDropdownMenu` width `420px` at `768px`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Pass (Product-Rooted Hero & Bento):** `website/es-index.html:263-267` (`VPN WireGuard rápida. Tu Wi‑Fi en español claro.`) + `#heroInteractiveCard` (`294-375`, `CHACHA20-POLY1305`) + `#livePopTelemetrySection` (`536-641`) + explicit `App Store prelanzamiento` honesty (`276`) reflect SWEEPR's real capabilities.
- **Fail (Commodity / Broken Locale Proof):**
  - `website/es-index.html:367, 714`: `"Conexión al instante • Streaming 4K fluido • Escudo Wi-Fi y TV activo"` and bento badges `"Listo 4K"` / `"Listo HD"` (`404, 411, 418, 425`) are generic commodity VPN labels.
  - `website/es-index.html:71-149, 660-680`: Entire desktop navigation and footer remain in English, breaking trust for Spanish-speaking visitors.

### Proof of Work Audit (Severe Parity Gap vs `/`)
- **Missing Entire 3 Proof/GEO Sections:** `website/es-index.html` ends `<section id="features">` at line `656` (Suite Banner) straight into `<footer>` (`660`). It **completely omits**:
  1. `#verified-ui-proof` (`index.html:697-757`: real client screenshots, `2026-11-25` RTT probe telemetry, `Honest Limitations`).
  2. `#core-architecture-specs` (`index.html:760-767`: `740,112 B / ~723 KB` Windows Authenticode `.exe`, `~7.6 MB` macOS `.dmg`, `tmpfs` RAM-only nodes, `10.64.0.1` ACR DNS).
  3. `#homeToolsAndHubsStrip` (`index.html:770-814`: 5 free diagnostic tools & 4 engineering hubs).
- **Missing Download Trust & Canary Proof:** Zero visible `~723 KB` / `740,112 B` build metrics in Spanish body copy (present only in `<meta description>` `9` and JSON-LD `39`), zero SHA-256 hash, zero `~18 MB` idle RAM proof, and zero visible `/warrant-canary` link in body or `<footer>` (`660-680`).

### Mechanism Over Adjectives
- `CHACHA20-POLY1305` (`297`) and `DNS 10.64.0.1 BLOQUEO ACR (65 DOMINIOS)` (`252`) are localized cleanly, and line `544` even explains `estado tmpfs en RAM` nicely — **yet** without `#verified-ui-proof` and `#core-architecture-specs`, visitors get zero screenshots, probe baselines, or `fq_codel`/`TCPMSS 1340` verification.

### AI Clichés & Locale Bleed
- **JS Runtime English Overwrite (`837`):** `replayVpnSpeedBars()` overwrites `"Hasta 940 Mbps ✓"` (`446`) with `'Up to ' + val + ' Mbps ✓'` after 120ms.
- **Hardcoded English City Arguments (`304-328, 399-420, 566-629`):** Clicking any POP pill or table row triggers `selectHeroServer('United Kingdom · London', ...)` / `'Germany · Frankfurt'` / `'Japan · Tokyo'`, replacing initial Spanish `"Reino Unido · Londres"` (`350`) with English!
- **English Metadata & Mixed Bar Label (`29, 39, 249`):** `<meta property="og:image:alt">` (`29`) is English; JSON-LD `Offer.name` strings (`39`) are English; line `249` mixes English `"PROBE LATENCIA En vivo"`.

### Cross-Page / Canonical Truth Inconsistencies (`protected-registry.json`)
1. **GBP Currency Bleed in Suite Banner (`647, 653`):** ISP card lines `439` (`20 y 40 €`) and `455` (`Reclama 35 €`) use EUR, **but** Suite Banner lines `647, 653` hardcode **`£89.99/año`** and **`£164.97/año`** against `/es`'s own JSON-LD (`39`: `104.99 EUR` / `194.97 EUR`) and `#212` EUR default!
2. **Hero Price Missing Annual Lock (`273` vs `9`):** `<meta description>` (`9`) states `"precio fijo de 89,99 €/año"`, yet the hero (`262-291`) only shows `"desde 2,99 €"` (`273`) without stating `89,99 €/año` or `14,99 €/mes` renewal.
3. **JSON-LD iOS Qualification (`39` vs `276`):** Line `276` accurately marks `App Store prelanzamiento`, whereas JSON-LD (`39`) lists `"iOS"` unqualified.
4. **Stale Asset Cache-Busters (`41, 49-51`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| ID | Principle | Verdict | Exact Evidence & Line References |
|---|---|---|---|
| **B1** | Front-load information / Inverted Pyramid & F-pattern | **Needs Work** | H1 (`263`) and CTAs (`269-273`) are above the fold, **but** the `89,99 €/año` flat rate (`9`) is absent from hero copy (`265-274`), and all 3 proof sections are missing below. |
| **B2** | Scannability | **Needs Work** | Bento cards (`387-532`) scan cleanly, **but** `288` (`212.9x16px`) and 13 footer links (`662-674`, `16px`) are undersized; `249` mixes `"PROBE LATENCIA"`. |
| **B3** | Plain everyday language for networking jargon | **Pass** | Warm, natural Spanish (`"En vez de códigos incomprensibles"` `479`, `"En palabras sencillas"` `544`), though `"PROBE"` (`249`) and `"Pares"` (`561`) feel machine-translated. |
| **B4** | Action-oriented labels | **Needs Work** | `"Descarga Gratuita"` (`270`) is passive noun-phrasing; `"Activar ahora"` (`372`) inside `#heroInteractiveCard` implies toggling a VPN switch rather than routing to `/order` checkout. |
| **B5** | User outcomes over features | **Pass** | Hero (`266`) and Bento 2–4 (`437-531`) connect features directly to Spanish consumer problems (recorte nocturno de operadora, intrusos Wi-Fi, cámaras en alquileres, pausa nocturna de consolas). |
| **B6** | Progressive disclosure | **Needs Work** | Omitting `#verified-ui-proof` and `#core-architecture-specs` removes technical validation layers below the POP table. |
| **B7** | Helpful microcopy at friction points | **Fail** | Zero renewal rate (`14,99 €/mes` after Month 1) near `desde 2,99 €` (`273`) or `"Activar ahora"` (`372`); zero Authenticode / SHA-256 verification near `"Descarga Gratuita"` (`270`). |
| **B8** | Consistent voice / locale tone | **Fail** | Informal `"tú/tu"` Spanish body (`263-544`) collides with **English** desktop nav (`71-149`), **English** footer (`660-680`), **English** JS `'Up to 940 Mbps ✓'` (`837`), **English** `selectHeroServer` city strings (`304-328`), and **GBP** `£89.99/año` (`647, 653`). |
| **B9** | Conversational "you/your" framing | **Pass** | Consistent natural `"tú/tu"` (`263, 266, 395, 439, 479, 515`) matching Spanish B2C SaaS conventions. |
| **B10** | Eliminate redundancy | **Fail** | 4 POPs repeated 3 times (`301-334`, `398-427`, `566-637`); `273` and `371` both point to `/order?plan=monthly&offer=intro`; `647` & `653` repeat `£89.99/año`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

### Visual Craft, Tufte Data-Ink & AI Tells
- Same Mineral Paper rack system as `/`, with these visual/polish defects:
  1. `span.text-gray-300` `"|"` dividers (`244, 246, 248`) fail WCAG AA at **`1.46:1`**.
  2. Dark `#111315` Suite Banner (`644`) clashes with Mineral Paper and displays wrong GBP (`£89.99/año`).
  3. Line `837` JS flashes `'Up to 940 Mbps ✓'` over `"Hasta 940 Mbps ✓"` (`446`) 120ms after load.
  4. Line `263` uses `<span class="sm:whitespace-nowrap">` (`60px` H1 at `768/1440px`), larger than `index.html:318` (`48px`).

### Mandatory "What to Delete / Cut" List
1. **Cut the duplicate 4-city Bento POP selector (`website/es-index.html:398-427`):** Redundant with Hero (`301-334`) and POP Table (`566-637`).
2. **Delete English UI/JS strings (`29, 71-149, 249, 304-328, 399-420, 566-629, 660-680, 837`):** Replace `'Up to ' + val + ' Mbps ✓'` (`837`) with `'Hasta ' + val + ' Mbps ✓'`, localize nav/footer/`og:image:alt`/`selectHeroServer` cities, and change `"PROBE LATENCIA"` (`249`) to `"LATENCIA MEDIDA"`.
3. **Delete GBP `£89.99/año` & `£164.97/año` (`647, 653`):** Replace with `104,99 €/año` and `194,97 €/año` (matching JSON-LD `39`).
4. **Cut `"Streaming 4K fluido"` / `"Listo 4K"` / `"Listo HD"` filler (`367, 404, 411, 418, 425, 714`):** Replace with real WireGuard/DNS mechanism labels.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UX Law / Principle | Verdict | Line-Referenced Evidence |
|---|---|---|---|---|
| 1 | Perception & Grouping | Aesthetic-Usability Effect | **Needs Work** | Crisp rack UI undercut by English nav/footer (`71-149, 660-680`) and JS English flash (`837`). |
| 2 | Perception & Grouping | Common Region | **Pass** | `.rack-card` & `.rack-bento-grid` (`294, 355, 387, 536`) group modules clearly. |
| 3 | Perception & Grouping | Proximity | **Needs Work** | `288` (`16px`) and footer links (`662-674`, `16px`) sit tightly without mobile tap clearance. |
| 4 | Perception & Grouping | Prägnanz (Simplicity) | **Needs Work** | 3 POP selectors (`301, 398, 566`) repeat identical city controls. |
| 5 | Perception & Grouping | Similarity | **Fail** | English nav/footer (`71-149, 660-680`) + dark `#111315` Suite Banner (`644`) clash with Spanish Mineral Paper UI. |
| 6 | Perception & Grouping | Uniform Connectedness | **Pass** | Clicking POP table rows highlights active state and updates telemetry bar (`245-249`). |
| 7 | Perception & Grouping | Von Restorff Effect | **Pass** | Primary `.btn-go` emerald CTAs (`186, 269, 371`) isolate primary actions. |
| 8 | Memory & Decisions | Choice Overload | **Needs Work** | 3 hero CTAs (`269, 273, 371`) + Google Play (`277`) + 4 hero pills + 4 bento POP buttons. |
| 9 | Memory & Decisions | Chunking | **Pass** | 4 bento cards + 8-row POP matrix chunk features cleanly. |
| 10 | Memory & Decisions | Cognitive Bias (Anchoring / Trust) | **Fail** | `£89.99/año` GBP (`647, 653`) on a Spanish EUR page + `'Up to 940 Mbps ✓'` English flip (`837`) erode trust; hero omits `89,99 €/año`. |
| 11 | Memory & Decisions | Cognitive Load | **Needs Work** | Switching between Spanish body (`266`), English nav/footer (`71-149, 660-680`), and GBP (`647`) adds cognitive friction. |
| 12 | Memory & Decisions | Flow | **Needs Work** | `"Activar ahora"` (`372`) routes to `/order` rather than app preview; English nav items jump to English routes without language indicator. |
| 13 | Memory & Decisions | Goal-Gradient Effect | **Needs Work** | Lacks step indicator or onboarding preview (`Clave de licencia -> QR / .conf`). |
| 14 | Memory & Decisions | Hick's Law | **Needs Work** | Redundant POP controls (`301, 398, 566`) and competing hero CTAs slow choice. |
| 15 | Memory & Decisions | Mental Model | **Fail** | `#heroInteractiveCard` (`294-375`) resembles a live VPN switch (`"Activar ahora"` `372`) but routes to `/order`; clicking a server switches `"Reino Unido"` (`350`) to `"United Kingdom · London"` (`304`). |
| 16 | Memory & Decisions | Miller's Law | **Pass** | `4` hero POPs, `4` bento cards, `8` table rows remain digestible. |
| 17 | Memory & Decisions | Peak-End Rule | **Fail** | Page ends on GBP `£89.99/año` (`647, 653`) and an all-English footer (`660-680`) omitting `/warrant-canary` and `#verified-ui-proof`. |
| 18 | Memory & Decisions | Selective Attention | **Pass** | Emerald `.btn-go` and `NÚCLEO WG ACTIVO` (`242`) focus attention effectively. |
| 19 | Memory & Decisions | Serial Position Effect | **Needs Work** | Omits all proof screenshots, `~723 KB` Windows build specs, and Warrant Canary in visible copy. |
| 20 | Memory & Decisions | Working Memory | **Needs Work** | `desde 2,99 €` (`273`) omits `14,99 €/mes` renewal; hero omits `89,99 €/año` (`9`). |
| 21 | Memory & Decisions | Zeigarnik Effect | **Needs Work** | `"En vivo"` (`249, 362`) remains static if `/api/proof/live-stats` fails or isn't hydrated. |
| 22 | System & Design | Doherty Threshold | **Pass** | Fast static HTML render + `180ms` bar animation (`832`). |
| 23 | System & Design | Fitts's Law | **Fail** | M2 `390px`: **`14` targets `<24px` and `17` `<44px`** (`288` `212.9x16px`, `463` `98.4x33px`, 13 footer links `16px` tall). |
| 24 | System & Design | Jakob's Law | **Needs Work** | Desktop nav (`71-149`) is English while mobile drawer (`197-234`) is Spanish, violating responsive consistency. |
| 25 | System & Design | Occam's Razor | **Needs Work** | 3 POP zones (`301, 398, 566`) + dual `/order?plan=monthly&offer=intro` links (`273, 371`). |
| 26 | System & Design | Paradox of the Active User | **Needs Work** | Skeptical Spanish visitors cannot verify app screenshots or `~723 KB` / SHA-256 specs because `#verified-ui-proof` and `#core-architecture-specs` are absent. |
| 27 | System & Design | Pareto Principle (80/20) | **Pass** | Main consumer problems (throttling, home Wi-Fi, Smart TV, kids pause) sit upfront. |
| 28 | System & Design | Parkinson's Law | **Pass** | Direct `/download` and `/order` routes avoid bloated steps. |
| 29 | System & Design | Postel's Law | **Needs Work** | `857` localizes iOS/Android labels, **but** `nav.js:739` overwrites iOS `#osDownloadText` back to English `'Install Now'`, and `870-875` leaves desktop Mac/Linux text static. |
| 30 | System & Design | Tesler's Law | **Pass** | Automates WireGuard crypto & `10.64.0.1` DNS sinkhole under 1-click presets. |
| 31 | Interaction / Conversion | Information Scent | **Fail** | English nav links (`71-149`), `"Activar ahora"` (`372` -> `/order`), and `£89.99/año` (`647`) disrupt scent. |
| 32 | Interaction / Conversion | Visibility of System Status | **Fail** | `837` JS overwrites `"Hasta 940 Mbps ✓"` with `'Up to 940 Mbps ✓'` and `709-716` overwrites Spanish city names with English arguments. |
| 33 | Interaction / Conversion | Error Prevention | **Needs Work** | `16px` mobile tap targets (`288, 662-674`) risk mis-taps; `nav.js` drawer scroll-lock leaks on resize to `1440px`. |
| 34 | Interaction / Conversion | Fogg Behavior Model | **Needs Work** | Ability/Trust reduced by GBP leaks (`647, 653`), English chrome, and missing proof/canary sections. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **Lifecycle Alignment (Stages 1–6):** Covers Discovery & Trial (`273, 371`), omits Stage 1 proof screenshots/architecture (`#verified-ui-proof`, `#core-architecture-specs`) and Stage 5 Warrant Canary / Spanish legal footer links.
- **Time to Value & Support Handoffs:** Desktop `<footer>` (`660-680`) omits `/support` and `/warrant-canary`; mobile drawer (`230`) has `Soporte`.
- **Lifecycle Messaging Alignment:** `<meta description>` (`9`) specifies `89,99 €/año`, hero mentions `desde 2,99 €` (`273`), and Suite Banner (`647, 653`) hardcodes **`£89.99/año`** against JSON-LD `104.99 EUR` (`39`).
- **OS Edge States (`847-877` + `nav.js:739`):** Line `276` accurately marks `App Store prelanzamiento`, **but** `nav.js:739` overwrites `#osDownloadText` (`857` `'Perfil DNS iOS (.mobileconfig)'`) back to English `'Install Now'`!
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow; `#livePopTelemetryTable` (`553`) overflows `543px` inside `300px` at `390px` (masked with `.edge-scroll-mask`). `14` `<24px` tap targets (`288, 662-674`).
- **Privacy / Legal Irony:** Entity is canonical `SWEEPR VPN (UK Sole Trader)` (`39, 679`), GA4 disclosed in `/privacy`, **but** `/es` omits `/warrant-canary` and leaves all legal footer links in English (`Privacy Policy`, `Refund Policy`, `Terms of Service`).
- **SEO / WCAG 2.2 AA:** `h1->h3` skip (`383->393`), `span.text-gray-300` `1.46:1` (`244-248`), `14` `<24px` tap targets (`390px`), stale `?v=` cache-busters (`41, 49-51`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Desktop Nav, Footer & Telemetry Labels (`website/es-index.html:29, 71-149, 249, 660-680`)
- **Before (`website/es-index.html:29, 71-77, 249, 662-679`):**
  > `og:image:alt` (`29`): `SWEEPR VPN 30-second Home Wi-Fi and Speed Scanner`
  > Nav (`71-77`): `Features` | `Pricing` | `Compare & Guides`
  > Bar (`249`): `PROBE LATENCIA En vivo`
  > Footer (`662-679`): `ISP Solutions` ... `Privacy Policy` | `Refund Policy` | `Terms of Service` | `All rights reserved.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Localize desktop nav, dropdown cards, footer links, and `og:image:alt` into natural Spanish matching `#mobileNavDrawer` (`200-231`).
  - *Round 2 (Critique — Pillar B3, B8, E):* Replace mixed `"PROBE LATENCIA"` (`249`) with `"LATENCIA MEDIDA"` and `"Pares"` (`561`) with `"Dispositivos"`; add `/warrant-canary` (`Transparencia / Warrant Canary`) and `/support` (`Soporte`) to footer.
  - *Round 3 (Refine):* Crisp Spanish UI labels (`Funciones`, `Precios`, `Guías y Comparativas`, `Privacidad`, `Reembolsos`, `Términos de Uso`).
- **Final Iterated Rewrite:**
  > `og:image:alt` (`29`): `SWEEPR VPN: escáner Wi-Fi doméstico en 30 segundos y test de velocidad`
  > Nav: `Funciones` | `Precios` | `Guías y Comparativas` (`SWEEPR vs Total VPN`, `Alternativas a Total VPN`, `Test de fugas IP, DNS y WebRTC`, `Test de limitación ISP`) | `Iniciar sesión` | `Descargar VPN`
  > Bar (`249`): `LATENCIA MEDIDA En vivo`
  > Footer: `Soluciones ISP` | `Configuración de Routers` | `Guías de Privacidad` | `Comparativas VPN` | `Precios` | `Descargas` | `Test de Fugas` | `Test de Velocidad ISP` | `FAQ Técnica` | `Warrant Canary` | `Soporte` | `Privacidad` | `Reembolsos` | `Términos de Uso` · `© 2026 SWEEPR VPN (UK Sole Trader). Todos los derechos reservados.`

### Item 2: Hero Price Transparency & Widget CTA (`website/es-index.html:270, 273, 367, 372, 714`)
- **Before (`website/es-index.html:270, 273, 367, 372`):**
  > `Descarga Gratuita` / `O desbloquea Pro para 3 equipos desde 2,99 € →`
  > `Conexión al instante • Streaming 4K fluido • Escudo Wi-Fi y TV activo` / `Activar ahora`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add `89,99 €/año` flat rate and `14,99 €/mes` renewal next to `2,99 €` (`B7`), replace `"Activar ahora"` (`372`) with unambiguous checkout wording (`"Elegir este servidor — 2,99 € 1.er mes"`), and swap `"Streaming 4K fluido"` for protocol facts.
  - *Round 2 (Critique — Pillar A, B4, B7):* Keep Spanish phrasing concise inside `max-w-sm` (`371`) while removing the `"live app toggle"` illusion.
  - *Round 3 (Refine):* Verb-first Spanish CTAs + clear EUR pricing.
- **Final Iterated Rewrite:**
  > Primary CTA (`270`): `Descargar app gratis (~723 KB)`
  > Secondary CTA (`273`): `Prueba Pro (3 equipos) por 2,99 € el 1.er mes (luego 14,99 €/mes o 89,99 €/año fijo) →`
  > Widget Meta (`367, 714`): `UDP 51820 / Alt 443 • DNS ACR 10.64.0.1 • Nodos RAM (tmpfs)`
  > Widget CTA (`372`): `Contratar con este nodo (desde 2,99 €) →`

### Item 3: Suite Bundle GBP Bleed (`website/es-index.html:647, 653`) & JS Speed Label (`837`)
- **Before (`website/es-index.html:647, 653, 837`):**
  > `Suite Completa de Seguridad Sweepr — £89.99/año £164.97/año`
  > `Pack con las 3 Apps (£89.99/año) →`
  > JS (`837`): `'Up to ' + val + ' Mbps ✓'`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace `£89.99/año` / `£164.97/año` with `104,99 €/año` / `194,97 €/año` (matching JSON-LD `39`), and fix `837` JS label to Spanish.
  - *Round 2 (Critique — Pillar B8, Protected Registry #212):* Pass Spanish city strings in `selectHeroServer` (`304-328, 399-420, 566-629`) so clicking a node keeps Spanish UI intact.
  - *Round 3 (Refine):* Clean Spanish EUR formatting (`104,99 €/año`).
- **Final Iterated Rewrite:**
  > Suite Heading (`647`): `Suite Completa de Seguridad Sweepr — 104,99 €/año (antes 194,97 €/año)`
  > Suite CTA (`653`): `Llévate las 3 Apps (104,99 €/año) →`
  > JS (`837`): `'Hasta ' + val + ' Mbps \u2713'`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #212]` — Replacing `£89.99/año` and `£164.97/año` (`647, 653`) with `104,99 €/año` and `194,97 €/año` enforces `#212` (`/es defaults to EUR`) and reconciles visible copy with JSON-LD (`39`).
- `[TRIBUNAL_CANDIDATE: #238/#250]` — Porting `#verified-ui-proof` and `#core-architecture-specs` in Spanish to `es-index.html` must preserve `<30%` 5-gram Dice uniqueness (`#207`), `>=4.5:1` WCAG contrast (`#250`), `>=48x48px` tap targets (`#250`), and zero fabricated `iperf3` numbers (`#212`).

---

## 9. Actionable Fixes

1. **[P0] Fix GBP Suite Banner Leak (`£89.99/año`) & JS English Speed Label (`837`) (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/es-index.html:647, 653, 837`
   - **Fix:** Replace `£89.99/año` / `£164.97/año` (`647, 653`) with `104,99 €/año` / `194,97 €/año`; change `837` `'Up to ' + val + ' Mbps ✓'` to `'Hasta ' + val + ' Mbps \u2713'`.
2. **[P1] Localize Desktop Nav, Footer, `og:image:alt`, `249`, and `selectHeroServer` Cities (`Effort: Medium`, `Impact: High`)**
   - **Location:** `website/es-index.html:29, 71-149, 249, 304-328, 399-420, 566-629, 660-680` + `website/nav.js:739`
   - **Fix:** Translate all desktop nav/dropdown/footer links into Spanish, add `/warrant-canary` and `/support` to footer, localize `selectHeroServer` city arguments, change `"PROBE LATENCIA"` (`249`) to `"LATENCIA MEDIDA"`, and fix `nav.js:739` so iOS `#osDownloadText` preserves `'Perfil DNS iOS (.mobileconfig)'`.
3. **[P1] Port `#verified-ui-proof` & `#core-architecture-specs` in Spanish (`Effort: Medium`, `Impact: High`)**
   - **Location:** `website/es-index.html:643` (insert before Suite Banner)
   - **Fix:** Add localized Spanish `#verified-ui-proof` (4 captures, `2026-11-25` probe baselines, `Limitaciones honestas`) and `#core-architecture-specs` (`740.112 B / ~723 KB` Windows `.exe`, SHA-256 `B2D1A295...`, `tmpfs`, `10.64.0.1`) for full parity with `/`.
4. **[P1] Fix `1.46:1` Contrast, `h1->h3` Skip, `16px` Tap Targets & Stale Cache-Busters (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/es-index.html:41, 49-51, 244-248, 288, 383, 393, 437, 463, 662-674`
   - **Fix:** Change `span.text-gray-300` (`244-248`) to `text-gray-500`; add `min-h-[44px] inline-flex items-center` to `288`, `463`, and footer links (`662-674`); fix `h1 -> h2 -> h3` heading order; update `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
5. **[P2] Cut Redundant 4-City Bento POP Selector & Fix `"Activar ahora"` Mental Model (`Effort: Low`, `Impact: Medium`)**
   - **Location:** `website/es-index.html:273, 367, 372, 398-427, 714`
   - **Fix:** Replace Bento 1's 4 duplicate POP buttons (`398-427`) with a jump anchor to `#livePopTelemetrySection`; rewrite `"Activar ahora"` (`372`) to `"Contratar con este nodo (desde 2,99 €) →"` and disclose `14,99 €/mes` renewal on `273`.
