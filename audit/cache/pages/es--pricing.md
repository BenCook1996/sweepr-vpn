# Page Audit: `/es/pricing` (`es--pricing`)

## 1. Header Metadata
- **Slug:** `es--pricing`
- **URL Route:** `/es/pricing` (`https://sweeprvpn.com/es/pricing`)
- **File Path:** `website/es-pricing.html` (892 lines; static HTML + `website/pricing-config.js`, `website/nav.js`, `website/style.css`)
- **Category:** `pricing-checkout`
- **Overall Grade:** **C-**
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C**
  - **Pillar B (Content Quality & UX Writing B1–B10):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **B-**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **C-**
- **Viewport Status (`1440 / 768 / 390`):**
  - `1440x900`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 1425`), `headerOverlap: 0` (`navHeight: 73`, `mainPaddingTop: 112`), `maxCharsPerLine: 100` (`1` block `>75ch`, median `52ch`), `headingSkips: ["h1->h3"]`, real contrast failure `span.text-gray-300` `"|"` = `1.46:1` (`238,240`), `25` tap targets `<44px`, `16` `<24px`.
  - `768x1024`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 753`), `headerOverlap: 0` (`navHeight: 77`, `mainPaddingTop: 112`), `maxCharsPerLine: 80` (`2` blocks `>75ch`), `headingSkips: ["h1->h3"]`, `span.text-gray-300` `"|"` = `1.46:1`, `18` `<44px`, `16` `<24px` (`¿Buscas otra duración?...` `356.5x16px` at `384`).
  - `390x844`: `HTTP 200`, `overflowPx: 0` (`scrollWidth: 390`), `headerOverlap: 0` (`navHeight: 77`, `mainPaddingTop: 96`), `maxCharsPerLine: 51`, `headingSkips: ["h1->h3"]`, `span.text-gray-300` `"|"` = `1.46:1`, **`15` non-prose interactive targets `<24px`**, `18` `<44px` (`input#pricingWifiAddonToggle` `16x16px` at `418`, `← Volver al resumen...` `273.6x16px` at `658`, English footer links `16px`), `1` table (`438px` in `340px`, masked via `.edge-scroll-mask` `554`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Mixed:** Spanish H1 (`"Planes VPN WireGuard SWEEPR Pro — Wi-Fi Seguro y Sin Trampas"`, `272–273`), live IP widget (`#pricingLiveIp` `243–270`), and `Precio Año 1` / `Renovación Año 2+ (0% subida)` ledger (`444–453`) reflect SWEEPR's brand stance, **but** removing all 4 app UI captures and the 8-POP probe snapshot leaves Spanish visitors without verifiable engineering proof.

### Proof of Work Gaps (Parity Loss vs `/pricing`)
1. **Missing 3 Proof/Visual Sections (`113` lines omitted):** Strips `#pricing-ui-preview` (`pricing.html:404–430`), `#pricing-mobile-dark-preview` (`556–580`), `#pricing-telemetry-proof` (`685–730`, dated `2026-11-25` probe latencies + `Honest Limitations`), the telemetry bar binary spec (`Client v2.6.0`, `pricing.html:243`), the 2 renewal comparison links (`343–346`), and the 3-card `<dl>` summary (`769–773`).
2. **Missing Verification & Warrant Canary:** Zero SHA-256 checksum, zero Authenticode verification note, zero `/warrant-canary` link in `<footer>` (`667–681`) or FAQ (`653`), and zero mention of volatile `/run/sweepr/peers.json` `tmpfs` (8h TTL).

### Mechanism Over Adjectives & AI Clichés
- Hero (`285`) reads `"Navegación veloz y cifrada en 8 ubicaciones globales de alta velocidad sin registros de actividad"` without naming `ChaCha20-Poly1305` / `fq_codel`; `653` falls back to `"cifrado SSL de 256 bits"`. Notice also `"en 8 países"` (`570`) vs `"8 ubicaciones globales"` (`285`)—technically SWEEPR has 8 POPs across 7 countries (UK, NL, DE, SE, US x2, SG, JP), so `"8 ubicaciones"` is accurate while `"8 países"` (`570`) is slightly inaccurate!

### Cross-Page & Truth Inconsistencies (`protected-registry.json`)
1. **GBP-First SSR Flash & Fallback Leaks (`334–338, 421, 438–507, 612, 632, 716, 722, 779`):**
   - Static HTML renders **`£74.99`**, **`£6.25`**, **`£48.99`**, **`£8.17`**, **`£12.49`**, **`+ £14.99/año`** and marks `GBP £` (`407`) active before `pricing-config.js:175` flips `[data-price]` spans to `EUR` (`€89.99`). Meanwhile `<meta description>` (`8`) promises **`89,99 €/año` (`7,50 €/mes`)** and JSON-LD (`34`) declares `89.99 EUR`.
   - JS fallbacks (`716, 722, 779`) still default to `'£'` / `GBP`.
2. **Permanent Hardcoded GBP in Suite Completa Banner (`520–550`):**
   - Lines `524, 531–533, 540–544` hardcode **`£164.97/año`**, **`£74.99/año`**, **`£29.99/año`**, **`£59.99/año`**, **`£89.99`**, **`£7.50/mes`**, and **`£74.98/año`** with zero `data-price` reactivity, directly contradicting JSON-LD (`34`: `"104.99"` EUR vs `"194.97"` EUR).
3. **English Chrome & Metadata Bleed:**
   - Desktop left `<nav>` (`67–146`: `Features`, `Pricing`, `Compare & Guides`, 4 English dropdown cards; `67` points to `/#features` instead of `/es#features`), `<footer>` (`668–685`: `ISP Solutions`...`All rights reserved.`), `og:image:alt` (`28`: `"SWEEPR VPN Pro Plans — Price-Lock Annual £74.99/yr & 0% Year-2 Hike"`), `aria-label="Select Language"` (`151`), and JSON-LD offer names (`34`) remain English, contrasting with Spanish right-side nav (`179–184`) and mobile drawer (`191–227`).
4. **Feature Naming, POP Count & Tier Drift:**
   - Lines `358` and `580` use **`WiFiGuard Home™`**, whereas `#pricingWifiAddonToggle` (`419`) uses **`Radar Wi-Fi y Escudo Smart TV`**.
   - Line `570` writes `"en 8 países"` (7 countries, 8 POPs: US has NYC + LAX).
   - Lines `362` and `580–592` list `Escudo Smart TV` / `Pausa nocturna` / `registro de caudal` as included in Pro (`£74.99`/`€89.99`), conflicting with the paid `+€17.99/año` add-on (`419`).
   - JSON-LD `operatingSystem` (`34`) omits iOS pre-launch qualifier even though line `302` says `App Store prelanzamiento`.
5. **Stale `?v=` Cache-Busters (`37, 45–47`):** Same `a5eea768`, `d45fc2a8`, `e9ff01fc` drift against disk hashes.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence & Line References |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Fail** | Initial HTML shows `£74.99` (`334`) instead of `89,99 €`; `#billingControlBar` (`404`) sits below hero fold; `<meta description>` (`8`) quotes `89,99 €/año`. |
| **B2. Scannability** | **Needs Work** | `1440px` prose hits `100ch` (`528` Suite paragraph packs 3 products + caps into one block); missing screenshot breaks make page text-heavy. |
| **B3. Plain Language for Jargon** | **Needs Work** | `366` (`.conf`), `528` (`Bloqueador MV3`), and `590` (`10.64.0.1`) lack plain Spanish consumer context. |
| **B4. Action-Oriented Labels** | **Needs Work** | `373` `"Activar Protección Ahora"` doesn't mention the plan or price (`89,99 €/año`); `67–68` `"Features"` / `"Pricing"` are English. |
| **B5. User Outcomes Over Features** | **Pass** | Subhead (`277`) and bullets (`297`) emphasize `"evitar limitaciones de velocidad"` and `"elimina los cortes nocturnos de streaming"`. |
| **B6. Progressive Disclosure** | **Needs Work** | `528` dumps all 3 apps inline; meanwhile technical buyers get zero RTT probe table or node specs. |
| **B7. Helpful Microcopy at Friction** | **Fail** | FAQ `646` omits router `.conf` / QR setup, SHA-256 verification, and iOS `prelanzamiento` fallback steps. |
| **B8. Consistent Voice & Tone** | **Fail** | Spanish informal `"tú"` body + mobile drawer (`194–225`) vs English desktop nav (`67–146`), English footer (`668–685`), English `og:image:alt` (`28`), `"WiFiGuard Home™"` (`358, 580`), GBP `£89.99` Suite (`541`), and `"8 países"` (`570`) vs `"8 ubicaciones"` (`285`). |
| **B9. Conversational "You/Your"** | **Pass** | Warm, natural Spanish `"tú"` (`244, 297, 338, 639`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Hero Annual card (`321–392`) duplicates Annual selector card (`429–463`); `528` repeats the 3 apps listed in `531–533`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Visual Craft & Parity:** Mineral Paper `.rack-card` aesthetic and Year-1/Year-2 ledger (`444–453`) are clean, **but** missing all 4 UI screenshots and the 8-POP RTT table weakens visual proof; `#111315` Suite banner (`520`) creates a stark dark contrast block; `span.text-gray-300` `"|"` (`238, 240`) fails contrast (`1.46:1`); `h1->h3` skips `h2` (`272->327`).

### What to Delete / Cut
1. **Delete GBP Hardcodes (`334–338, 421, 438–507, 524–544, 612, 632, 716–779`):** Pre-render EUR (`89,99 €` / `104,99 €` / `194,97 €`) in SSR HTML and JS fallbacks.
2. **Delete English Nav, Dropdown Tiles, Footer & `og:image:alt` (`28, 67–146, 668–685`):** Translate to Spanish and point `67` to `/es#features`.
3. **Delete `WiFiGuard Home™` (`358, 580`), `"8 países"` inaccuracy (`570`), & Suite Prose Bloat (`528`):** Unify to `Radar Wi-Fi y Escudo Smart TV`, `"8 ubicaciones"`, and trim `528` to `<=65ch`.
4. **Delete `sr-only` `h2` (`326`) & `text-gray-300` Pipes (`238, 240`):** Fix heading hierarchy and separator contrast.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Verdict | Evidence & Line References |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Mineral Paper cards are clean, but omitting all 4 app screenshots + jarring `#111315` Suite banner (`520`) diminishes visual craft. |
| 2 | Perception | **Common Region** | **Pass** | `.rack-card` surfaces cleanly group Hero (`322`), Billing Bar (`404`), Plans (`429–515`), and Table (`553`). |
| 3 | Perception | **Law of Proximity** | **Needs Work** | Currency bar (`404`) sits below hero fold while `£74.99` appears in Hero (`334`). |
| 4 | Perception | **Law of Prägnanz** | **Needs Work** | `4` separate CTA zones plus bilingual nav/footer add visual noise. |
| 5 | Perception | **Law of Similarity** | **Fail** | Spanish body clashes with English nav (`67–146`), English footer (`668–685`), and GBP Suite banner (`520`). |
| 6 | Perception | **Law of Uniform Connectedness** | **Pass** | `Precio Año 1` / `Renovación Año 2+` grid (`444–453`) connects renewal terms visually. |
| 7 | Perception | **Von Restorff Effect** | **Pass** | Annual card (`429`) stands out with `MEJOR VALOR` (`431`) and `border-2 border-emerald-700`. |
| 8 | Memory/Decision | **Choice Overload** | **Needs Work** | Hero CTA, Google Play, 3 plan cards, Suite banner, and Table footer create too many simultaneous actions. |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Suite prose (`528`, `100ch`) is an unchunked paragraph. |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Meta snippet quotes `89,99 €/año` (`8`) while SSR paints `£74.99` (`334`) and Suite remains `£89.99` (`541`). |
| 11 | Memory/Decision | **Cognitive Load** | **Fail** | Buyers must convert `£89.99` / `£164.97` (`540–544`), parse English nav (`67–146`), and reconcile `WiFiGuard Home™` vs `Radar Wi-Fi`. |
| 12 | Memory/Decision | **Flow** | **Needs Work** | `GBP £` (`407`) renders active before JS switches to `EUR €` (`409`); `speculationrules` (`881`) prerenders English `/pricing`. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Plan & add-on selection updates `/order?plan=...&addon=...` and `#tableProCtaBtn` (`775–797`). |
| 14 | Memory/Decision | **Hick's Law** | **Needs Work** | Redundant CTAs and unlocalized menu links slow scanning. |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | Spanish searchers expecting `€` pricing encounter `£` in hero (`334`) and Suite (`541`). |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | `3` plans (`429–515`) and `4` FAQ cards (`629–656`). |
| 17 | Memory/Decision | **Peak-End Rule** | **Needs Work** | Ends with an English footer (`666–685`) lacking `/warrant-canary`. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | `0% SUBIDA AL RENOVAR` (`239`) and amber `#pricingLiveIp` (`243`) grab focus. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Annual (`Ahorra 50%`) sits first on left/top (`429`). |
| 20 | Memory/Decision | **Working Memory** | **Fail** | Currency switching leaves Suite banner (`524–544`) stuck in GBP `£`. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Exposed IP indicator (`243`) nudges action. |
| 22 | System/Design | **Doherty Threshold** | **Pass** | Fast static load and instant client-side currency swap. |
| 23 | System/Design | **Fitts's Law** | **Fail** | `15` targets `<24px` at `390px` (`418` `16x16px` checkbox, `658` `273.6x16px` link, `668–680` `16px` footer links) + `384` `356.5x16px` at `768px`. |
| 24 | System/Design | **Jakob's Law** | **Needs Work** | Standard 3-tier layout, **but** breaks Spanish localization expectations via GBP SSR prices and English chrome. |
| 25 | System/Design | **Occam's Razor** | **Needs Work** | Duplicate Hero + Annual cards and redundant Suite prose (`528`). |
| 26 | System/Design | **Paradox of the Active User** | **Pass** | Fast checkout links (`372, 459, 612`) and `/es/tools/leak-test` (`659`). |
| 27 | System/Design | **Pareto Principle** | **Pass** | Prioritizes Annual plan in visual hierarchy. |
| 28 | System/Design | **Parkinson's Law** | **Pass** | Annual plan pre-selected (`845`). |
| 29 | System/Design | **Postel's Law** | **Pass** | Accepts `?plan=` aliases and `?addon=wifi_radar` (`838–853`). |
| 30 | System/Design | **Tesler's Law** | **Needs Work** | Leaves GBP-to-EUR conversion on Suite banner (`540–544`) to the buyer. |
| 31 | Interaction | **Information Scent** | **Fail** | English nav links (`Features` -> `/#features`, `Compare & Guides` -> `/vs/totalvpn`, `ISP Speed Test`) send Spanish users to English pages unannounced. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Initial paint highlights `GBP £` (`407`) before JS changes it to `EUR €`. |
| 33 | Interaction | **Error Prevention** | **Pass** | Add-on checkbox (`418`) defaults unchecked (`#212`). |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Missing visual UI/RTT proof and mixed `£`/`€` prices reduce buyer confidence. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:** Stage 1–2 acquisition page for ES/LATAM/EU Spanish buyers.
  - **Time to Value (TTV):** Slowed by SSR `£` -> `€` flash, missing UI/probe proof, and FAQ `646` omitting QR/`.conf` steps.
  - **Self-Serve to Support Handoffs:** Footer (`668–680`) omits `/support` (only mobile drawer `224` links `/support`).
  - **Lifecycle Messaging Alignment:** Checkout link (`/order?plan=annual`) transitions to English-only `order.html`.
  - **Involuntary Churn Prevention:** Clear `0% subida` (`451`) and `Baja en 1 clic` (`381`).
- **Responsiveness (`1440 / 768 / 390`):** Zero page horizontal overflow; `100ch` prose at `1440px` (`528`); `15` targets `<24px` at `390px`; comparison table (`554`) overflows `438px` in `340px` at `390px` (masked via `.edge-scroll-mask`).
- **Privacy / Legal Irony Check:** English `<footer>` (`685`: `© 2026 SWEEPR VPN (UK Sole Trader). All rights reserved.`) and missing `/warrant-canary` reduce local trust.
- **OS & Edge States:** Line `302` marks `App Store prelanzamiento` (`#220/#240` compliant); JSON-LD (`34`) lists `"iOS"` unqualified.
- **CWV / SEO / OG / WCAG 2.2 AA:**
  - SEO: `title` (`58ch`), `meta desc` (`157ch`), canonical `/es/pricing`, `hreflang` (`11–15`); `og:image:alt` (`28`) is English (`£74.99/yr`), `speculationrules` (`881–883`) prerenders English `/pricing` & `/tools/leak-test`.
  - WCAG 2.2 AA: `1.46:1` `span.text-gray-300` (`238, 240`), `h1->h3` skip (`272->327`), `15` tap targets `<24px` (`418, 658, 668–680`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Initial SSR Currency & Hero Card (`website/es-pricing.html:334–339, 373`)
- **Before (`334–339, 373`):**
  > `334–335`: `<span id="heroPriceValue">£74.99</span> al año (<span id="heroPerMonthValue">£6.25</span>/mes)`
  > `338`: `Solo £6.25/mes en pago anual de £74.99. Ahorras un 50% frente a la tarifa mensual. Incluye 0% de subida al renovar, 14 días de garantía y baja en 1 clic.`
  > `373`: `Activar Protección Ahora`
- **Rounds (1–3):**
  - *Round 1 Draft:* Pre-render EUR (`89,99 €` / `7,50 €`) in static HTML to match `<meta description>` (`8`), and change button to `Elegir Plan Anual — 89,99 €/año`.
  - *Round 2 Critique (Pillar A + B1/B4/B8):* Static `£74.99` contradicts Spanish `<meta description>` (`89,99 €/año`). `"Activar Protección Ahora"` sounds like an already-purchased app toggle instead of starting an annual subscription.
  - *Round 3 Refine:* Natural Spanish decimal comma (`89,99 €`, `7,50 €`), clear outcome + price-locked CTA.
- **Final Iterated Rewrite (Grade A):**
  > `334–335`: `<span id="heroPriceValue" data-price="annualStr">89,99 €</span> al año (<span id="heroPerMonthValue" data-price="annualPerMonthStr">7,50 €</span>/mes)`
  > `338`: `Solo <span data-price="annualPerMonthStr">7,50 €</span>/mes en pago anual de <span id="heroBilledRateValue" data-price="annualStr">89,99 €</span> (50 % de ahorro frente al plan mensual). Precio bloqueado sin subidas al renovar, 14 días de garantía y baja en 1 clic.`
  > `373`: `Empezar Plan Anual — 89,99 €/año`

### Item 2: Suite Completa de Seguridad Banner (`website/es-pricing.html:524–546`)
- **Before (`524, 528, 540–544`):**
  > `524`: `Pack Ecosistema Completo • Ahorra 45% (frente a £164.97/año por separado)`
  > `528`: `Combina nuestros tres motores estrella de privacidad y rendimiento bajo una única licencia para hasta 5 equipos Suite en Cleaner/DeepBlock (3 equipos VPN simultáneos + router .conf): SWEEPR VPN Pro (WireGuard 10 Gbps + Escáner Wi-Fi) + SWEEPR DeepBlock Pro (Bloqueador MV3 de YouTube y cookies + Escudo antiestafas + Controlador de pestañas y RAM) + Sweepr Desktop Cleaner Pro (Optimizador PC y Mac).`
  > `540–544`: `£164.97` / `£89.99` / `Equivale a £7.50/mes • Ahorra £74.98/año`
- **Rounds (1–3):**
  - *Round 1 Draft:* Replace GBP with JSON-LD canonical EUR (`104,99 €` vs `194,97 €`, `8,75 €/mes`, `89,98 €/año`) and trim `528`.
  - *Round 2 Critique (Pillar A + B2/B8):* JSON-LD (`34`) declares `104.99 EUR` vs `194.97 EUR`, while the visible card stays stuck in GBP `£89.99`/`£164.97`. Cutting the redundant app summary drops `528` from `100ch` to `<=65ch`.
  - *Round 3 Refine:* Concise Spanish summary + matching EUR pricing.
- **Final Iterated Rewrite (Grade A):**
  > `524`: `Pack Completo • Ahorra 46 % (frente a 194,97 €/año por separado)`
  > `528`: `Reúne las tres herramientas Sweepr bajo una sola licencia: 3 dispositivos VPN simultáneos (más equipos ilimitados con router .conf) y hasta 5 dispositivos para DeepBlock y Desktop Cleaner.`
  > `540–544`: `<span class="line-through">194,97 €</span> <span class="text-4xl font-bold text-white">104,99 €</span> /año` — `Equivale a 8,75 €/mes • Ahorra 89,98 €/año`

### Item 3: Activation FAQ, POP Accuracy & `og:image:alt` (`website/es-pricing.html:28, 570, 646`)
- **Before (`28, 570, 646`):**
  > `28`: `SWEEPR VPN Pro Plans — Price-Lock Annual £74.99/yr & 0% Year-2 Hike`
  > `570`: `Navegación privada en 1 clic en 8 países (cero registros)`
  > `646`: `Nada más completar el pago, descarga y abre SWEEPR VPN. Introduce tu clave de licencia SWEEPR-VPN-XXXX-XXXX-XXXX para desbloquear al instante todas las prestaciones Pro en hasta 3 dispositivos.`
- **Rounds (1–3):**
  - *Round 1 Draft:* Translate `og:image:alt` to Spanish EUR (`89,99 €/año`), correct `"8 países"` -> `"8 ubicaciones globales"`, and add QR/`.conf`/SHA-256/iOS `prelanzamiento` steps to `646`.
  - *Round 2 Critique (Pillar A + B7/B8):* `8 países` is factually inaccurate (US has 2 POPs across 7 countries); Spanish buyers need explicit router/iOS fallback instructions without claiming App Store iOS is live.
  - *Round 3 Refine:* Accurate, direct Spanish UX guidance.
- **Final Iterated Rewrite (Grade A):**
  > `28`: `Planes SWEEPR VPN Pro — Tarifa anual fija de 89,99 €/año sin subidas al renovar`
  > `570`: `Navegación privada en 1 clic en 8 ubicaciones globales (cero registros)`
  > `646`: `Justo tras el pago verás tu clave (SWEEPR-VPN-XXXX-XXXX-XXXX) en pantalla y en tu correo. Introdúcela en la app firmada para Windows (~723 KB, verificable por SHA-256), macOS o Android (Google Play), o descarga un código QR o archivo WireGuard .conf desde tu Portal de Cliente para routers, Linux e iOS (app en App Store en prelanzamiento).`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #212-eur-default-ssr]` — `#212` requires `/es` default currency `EUR`; `es-pricing.html` SSR HTML (`334–507`) & Suite banner (`524–544`) render `£` before/without JS.
- `[TRIBUNAL_CANDIDATE: #220/#240-ios-prelaunch-jsonld]` — `es-pricing.html:34` JSON-LD `operatingSystem` lists `"iOS"` unqualified.
- `[TRIBUNAL_CANDIDATE: #250-wcag-tap-targets]` — `15` targets `<24px` at `390px` (`418, 658, 668–680`) and `356.5x16px` link (`384`) at `768px`.
- `[TRIBUNAL_CANDIDATE: #250-cache-busters]` — Stale `?v=` hashes (`37, 45–47`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Pre-render all static SSR prices (`website/es-pricing.html:334–338, 421, 438–507, 612, 632`) and active pill (`407` -> `409`) in **`EUR` (`89,99 €` / `58,99 €` / `14,99 €` / `+ 17,99 €/año`)**, and update JS fallbacks (`716, 722, 779`) to `EUR`.
2. **[P1 | Effort: Low | Impact: High]** Update Suite Completa banner (`website/es-pricing.html:524–544`) from GBP `£89.99`/`£164.97` to canonical EUR (`104,99 €` / `194,97 €`) matching JSON-LD (`34`), or bind `[data-price]` attributes.
3. **[P1 | Effort: Med | Impact: High]** Translate desktop left `<nav>` (`website/es-pricing.html:67–146`), `<footer>` (`668–685`), `og:image:alt` (`28`), and `aria-label="Seleccionar idioma"` (`151`) to Spanish; update `67` `href="/es#features"` and `speculationrules` (`881–883`) to `/es/pricing` and `/es/tools/leak-test`.
4. **[P1 | Effort: Med | Impact: High]** Restore parity with `pricing.html` by adding Spanish `#pricing-ui-preview`, `#pricing-mobile-dark-preview`, `#pricing-telemetry-proof`, and `/warrant-canary` + `/support` links.
5. **[P1 | Effort: Low | Impact: Medium]** Fix `15` `<24px` tap targets at `390px` (`418, 658, 668–680`), fix `text-gray-300` (`238, 240` -> `text-gray-500`), fix `h1->h3` (`326–327`), fix `"8 países"` (`570` -> `"8 ubicaciones"`), and unify `WiFiGuard Home™` (`358, 580`) to `Radar Wi-Fi y Escudo Smart TV`.
6. **[P2 | Effort: Low | Impact: Low]** Update `?v=` cache-busters (`37, 45–47`) to `style.css=a9a7265c`, `pricing-config.js=aa3a77f1`, `nav.js=91af9eb5`, and add `max-w-[65ch]` on `528`.
