# Page Audit: `/de/pricing` (`de--pricing`)

## 1. Header Metadata
- **Slug:** `de--pricing`
- **URL Route:** `/de/pricing` (`https://sweeprvpn.com/de/pricing`)
- **File Path:** `website/de-pricing.html` (892 lines; static HTML + `website/pricing-config.js`, `website/nav.js`, `website/style.css`)
- **Category:** `pricing-checkout`
- **Overall Grade:** **C-**
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C**
  - **Pillar B (Content Quality & UX Writing B1–B10):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **B-**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **C-**
- **Viewport Status (`1440 / 768 / 390`):**
  - `1440x900`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 1425`), `headerOverlap: 0` (`navHeight: 73`, `mainPaddingTop: 112`), `maxCharsPerLine: 107` (`1` block `>75ch`, median `50ch`), `headingSkips: ["h1->h3"]`, real contrast failure `span.text-gray-300` `"|"` = `1.46:1` (`238,240`), `25` tap targets `<44px`, `16` `<24px`, `0` collisions.
  - `768x1024`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 753`), `headerOverlap: 0` (`navHeight: 77`, `mainPaddingTop: 112`), `maxCharsPerLine: 89` (`2` blocks `>75ch`), `headingSkips: ["h1->h3"]`, `span.text-gray-300` `"|"` = `1.46:1`, `18` `<44px`, `16` `<24px`.
  - `390x844`: `HTTP 200`, `overflowPx: 0` (`scrollWidth: 390`), `headerOverlap: 0` (`navHeight: 77`, `mainPaddingTop: 96`), `maxCharsPerLine: 52`, `headingSkips: ["h1->h3"]`, `span.text-gray-300` `"|"` = `1.46:1`, **`15` non-prose interactive targets `<24px`**, `18` `<44px` (`input#pricingWifiAddonToggle` `16x16px` at `418`, back link `270.3x16px` at `658`, English footer links `16px`), `1` table (`465px` in `340px`, masked via `.edge-scroll-mask` `554`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Mixed:** The German H1 (`"Ohne Abo-Preisfallen"`, `273`), live `#pricingLiveIp` (`243–270`), and `Jahr-1-Preis` vs `Ab Jahr 2 (0% Aufschlag)` ledger (`444–453`) are specific to SWEEPR VPN, **but** `/de/pricing` omits every visual and empirical Proof-of-Work artifact present on English `/pricing`, making it read far more generic to DACH privacy buyers.

### Proof of Work Gaps (Severe Parity Loss vs `/pricing`)
1. **Missing 3 Entire Visual & Telemetry Proof Sections (`113` lines shorter than `pricing.html`):**
   - Completely omits `#pricing-ui-preview` (`pricing.html:404–430` — Windows `v2.6.0` light UI + Wi-Fi Radar screenshots + `740,112 B / ~723 KB` telemetry).
   - Completely omits `#pricing-mobile-dark-preview` (`pricing.html:556–580` — desktop dark mode + mobile UI screenshots).
   - Completely omits `#pricing-telemetry-proof` (`pricing.html:685–730` — dated `2026-11-25` 8-POP RTT/p99 probe table + `Honest Limitations & Trade-Offs` + `/tools/isp-throttling-test` capture).
   - Completely omits the `Client v2.6.0 (740,112 B / ~723 KB Win) • Probe Verified: 2026-11-25` item in the top telemetry bar (`232–246`).
   - Completely omits the 2 renewal comparison links (`pricing.html:343–346`) and the 3-card `<dl>` summary (`pricing.html:769–773`).
2. **Missing Verification & Warrant Canary:** Zero SHA-256 checksum, zero Authenticode verification badge, zero `/warrant-canary` link (`<footer>` `667–681` and FAQ `653` omit it), and zero explanation of volatile `tmpfs` `/run/sweepr` RAM-only peer storage.

### Mechanism Over Adjectives & AI Clichés
- Hero (`285`) uses `"Sofortige 1-Klick-Privatsphäre... ohne jegliche Aktivitätsprotokolle"` without mentioning `ChaCha20-Poly1305`, `fq_codel`, or `/run/sweepr` RAM-only nodes; `653` uses the generic `"256-Bit-SSL-Verschlüsselung nach Bankenstandard"` cliché.

### Cross-Page & Truth Inconsistencies (`protected-registry.json`)
1. **GBP-First SSR Flash & Fallback Leaks (`334–338, 421, 438–507, 612, 632, 716, 722, 779`):**
   - Static HTML renders **British Pounds (`£74.99`, `£6.25`, `£48.99`, `£8.17`, `£12.49`, `+ £14.99/Jahr`)** in every SSR price node and even initializes the `GBP £` currency button (`407`) as active (`bg-emerald-700 text-white`)! Meanwhile `<meta description>` (`8`) and JSON-LD (`34`) state **`89,99 €/Jahr` (`7,50 €/Monat`)**. Visitors without JS, crawlers, or slow connections see `£` prices first (`first-paint` flash before `pricing-config.js:175` flips to `EUR`).
   - Even worse, inline JS fallbacks (`716, 722, 779`) still hardcode `GBP` / `'£'` if `SWEEPR_ACTIVE_PRICING` isn't loaded yet.
2. **Permanent Hardcoded GBP in Complete Security Suite Banner (`520–550`):**
   - Lines `524, 531–533, 540–544` hardcode **`£164.97/Jahr`**, **`£74.99/Jahr`**, **`£29.99/Jahr`**, **`£59.99/Jahr`**, **`£89.99`**, **`£7.50/Monat`**, and **`£74.98/Jahr gespart`** with **no `data-price` attributes**—contradicting JSON-LD line `34` (`"price":"104.99","priceCurrency":"EUR"`, strikethrough `"194.97"`)!
3. **English Chrome & Metadata Bleed:**
   - Desktop left `<nav>` (`67–146`): `Features`, `Pricing`, `Compare & Guides`, plus all 4 dropdown tiles (`SWEEPR VPN vs Total VPN`, `Total VPN Alternatives`, `IP, DNS & WebRTC Leak Test`, `ISP Speed & Throttling Test`) are **100% English**, and `67` links to English `/#features` instead of `/de#features`! (Contrast with right-side nav `179–184` and mobile drawer `191–227`, which ARE German.)
   - `<footer>` (`666–685`): **100% English** (`ISP Solutions`, `Router Setup`, ..., `All rights reserved.`).
   - `og:image:alt` (`28`): `"SWEEPR VPN Pro Plans — Price-Lock Annual £74.99/yr & 0% Year-2 Hike"`.
   - `aria-label="Select Language"` (`151`), JSON-LD offer names (`34`: `"Annual Price-Lock Plan (Save 50%)"`), and JSON-LD `operatingSystem` (`"iOS"` without pre-launch qualifier).
4. **Feature Naming & Base/Add-On Drift:**
   - Lines `358` and `580` use **`WiFiGuard Home™`**, whereas `#pricingWifiAddonToggle` (`419`) uses **`WLAN-Radar & Smart-TV-Schutz`**.
   - Lines `362` and `585–592` list `Smart-TV-Schutz` / `Schlafenszeit-Pause` / `Tempo-Nachweis` as included in Pro (`£74.99`/`€89.99`), contradicting the paid `+€17.99/Jahr` add-on (`419`).
5. **Stale `?v=` Cache-Busters (`37, 45–47`):** Same `a5eea768`, `d45fc2a8`, `e9ff01fc` mismatch against disk hashes.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence & Line References |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Fail** | Static SSR renders `£74.99` (`334`) instead of `89,99 €`; `#billingControlBar` (`404`) sits below the hero fold; British `#` formatting (`£74.99`) contradicts German `<meta description>` (`89,99 €`). |
| **B2. Scannability** | **Needs Work** | `1440px` prose reaches `107ch` (`528` Suite paragraph packs 4 apps and parenthetical device rules into one dense block); missing visual screenshot breaks (`#pricing-ui-preview`) create a wall of text. |
| **B3. Plain Language for Jargon** | **Needs Work** | `366` (`.conf`), `528` (`YouTube MV3-Werbeblocker`, `WireGuard`), and `590` (`10.64.0.1`) appear without brief consumer explanations. |
| **B4. Action-Oriented Labels** | **Needs Work** | `373` `"Jetzt Tarif wählen"` is vague (user is already on the pricing page); `67` `"Features"` / `68` `"Pricing"` are untranslated English nav labels. |
| **B5. User Outcomes Over Features** | **Pass** | German hero copy (`277, 297`) frames WireGuard around stopping `"abendlicher Anbieter-Drosselung"` and `"Smart-TV-Werbeschutz"`. |
| **B6. Progressive Disclosure** | **Needs Work** | Suite bundle (`528`) dumps everything inline; meanwhile missing `#pricing-telemetry-proof` leaves technical buyers with zero probe numbers. |
| **B7. Helpful Microcopy at Friction** | **Fail** | FAQ `646` omits router `.conf` / QR setup, omits SHA-256 verification, and omits iOS pre-launch fallback instructions; Suite banner quotes `£` to German buyers. |
| **B8. Consistent Voice & Tone** | **Fail** | Severe bilingual split: German body + mobile drawer (`194–225`) vs English desktop nav (`67–146`), English footer (`668–685`), English `og:image:alt` (`28`), `"WiFiGuard Home™"` (`358, 580`), and `£` vs `€` clash. Also uses English decimal dots (`€89.99` from `pricing-config.js:128`) rather than German `89,99 €` (`8`). |
| **B9. Conversational "You/Your"** | **Pass** | Consistently uses formal German `"Sie/Ihr"` (`244, 291, 338, 639, 653`), matching German B2C SaaS norms (note `659` links to `/es/pricing` etc.). |
| **B10. Eliminate Redundancy** | **Needs Work** | Hero card (`321–392`) and Annual selector card (`429–463`) duplicate the same annual plan above and below the fold without currency pills in the hero. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Visual Craft & Parity:** Retains the Mineral Paper surface and `.rack-telemetry-bar`, **but** feels noticeably less credible than English `/pricing` because **all 4 real product screenshots and the 8-POP RTT table were stripped**, leaving two back-to-back text-only pricing sections above the `#111315` dark Suite banner (`520`).
- **Live M2 Visual Defects:** `span.text-gray-300` `"|"` (`238, 240`) fails contrast at `1.46:1`; `h1->h3` heading skip (`272 -> 327`); `16x16px` `#pricingWifiAddonToggle` (`418`); `16px`-high links (`658, 668–680`).

### What to Delete / Cut
1. **Delete All GBP Hardcodes in Static HTML & Suite Banner (`334–338, 421, 438–507, 524–544, 612, 632, 716–779`):** Replace static `£74.99` / `£89.99` / `£164.97` with `EUR` defaults (`89,99 €` / `104,99 €` / `194,97 €`) and `data-price` bindings.
2. **Delete Untranslated English Nav, Dropdown Tiles, Footer & `og:image:alt` (`28, 67–146, 668–685`):** Translate 100% of chrome into German and point `Features` (`67`) to `/de#features`.
3. **Delete `WiFiGuard Home™` (`358, 580`) & Suite Prose Bloat (`528`):** Unify naming to `WLAN-Radar & Smart-TV-Schutz` and trim `528` to `<=65ch`.
4. **Delete `sr-only` `h2` (`326`) & `text-gray-300` Pipes (`238, 240`):** Fix heading order and separator contrast.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Verdict | Evidence & Line References |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Mineral Paper cards are clean, but omitting all 4 UI screenshots + abrupt `#111315` Suite banner (`520`) lowers visual proof. |
| 2 | Perception | **Common Region** | **Pass** | `.rack-card` borders (`322, 404, 429, 553`) cleanly isolate Hero, Billing Bar, Plan Grid, and Table. |
| 3 | Perception | **Law of Proximity** | **Needs Work** | Currency selector (`404`) sits below the fold while `£74.99` displays in Hero (`334`). |
| 4 | Perception | **Law of Prägnanz** | **Needs Work** | `4` separate CTA zones plus bilingual nav/footer clutter increase visual noise. |
| 5 | Perception | **Law of Similarity** | **Fail** | German hero & mobile drawer clash with English desktop nav (`67–146`), English footer (`668–685`), and GBP `£89.99` Suite card (`520`). |
| 6 | Perception | **Law of Uniform Connectedness** | **Pass** | `Jahr-1-Preis` / `Ab Jahr 2` `.rack-bento-grid` (`444–453`) connects renewal comparison cleanly. |
| 7 | Perception | **Von Restorff Effect** | **Pass** | Annual card (`429`) stands out with `border-2 border-emerald-700` and `BESTER WERT` badge (`431`). |
| 8 | Memory/Decision | **Choice Overload** | **Needs Work** | Hero CTA (`373`), Google Play (`303`), 3 plan cards (`429–515`), Suite bundle (`520`), and Table (`609–612`) compete for attention. |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Suite banner (`528`, `107ch`) is an unchunked paragraph. |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Showing `£` in static HTML and Suite banner (`540–544`) after quoting `€` in Google snippet (`8`) triggers skepticism/distrust bias. |
| 11 | Memory/Decision | **Cognitive Load** | **Fail** | German buyers must mentally convert `£89.99` / `£164.97` (`540–544`), decode English nav (`67–146`), and reconcile `WiFiGuard Home™` vs `WLAN-Radar`. |
| 12 | Memory/Decision | **Flow** | **Needs Work** | `GBP £` pill (`407`) is marked active in static HTML until JS swaps it (`724`), causing a visible currency flash; `speculationrules` (`881`) still prerenders English `/pricing`. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Plan card clicks (`799`) & add-on toggle (`710`) dynamically wire `/order?plan=...&addon=...`. |
| 14 | Memory/Decision | **Hick's Law** | **Needs Work** | Too many redundant CTAs across Hero, 3-way cards, Suite, and Table. |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | Users coming from Google snippet (`89,99 €/Jahr`) see `£74.99` on initial paint (`334`) and `£89.99` in the Suite bundle (`541`). |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | `3` plans (`429–515`) and `4` FAQs (`629–656`). |
| 17 | Memory/Decision | **Peak-End Rule** | **Needs Work** | Page ends on an untranslated English footer (`666–685`) missing `/warrant-canary`. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | `0% VERLÄNGERUNGS-AUFSCHLAG` (`239`) and `#pricingLiveIp` (`243`) focus attention immediately. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Annual (`50% sparen`) leads first (`429`). |
| 20 | Memory/Decision | **Working Memory** | **Fail** | Currency switching does not update the Suite banner (`524–544`), leaving `£` on screen alongside `€` cards. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Live exposed IP banner (`243`) motivates completion. |
| 22 | System/Design | **Doherty Threshold** | **Pass** | Fast static load and instant client-side currency switching. |
| 23 | System/Design | **Fitts's Law** | **Fail** | `15` targets `<24px` at `390px` (`#pricingWifiAddonToggle` `16x16px` `418`, `← Zurück...` link `270.3x16px` `658`, footer links `16px` `668–680`). |
| 24 | System/Design | **Jakob's Law** | **Needs Work** | Standard 3-tier layout, **but** German buyers expect German nav/footer and EUR (`89,99 €`) formatting, not `£` or English menu items. |
| 25 | System/Design | **Occam's Razor** | **Needs Work** | Duplicated Hero Annual card + Annual selector card without shared currency controls. |
| 26 | System/Design | **Paradox of the Active User** | **Pass** | Direct `/order` CTAs (`372, 459, 485, 511, 612`) and `/de/tools/leak-test` (`659`) allow immediate action. |
| 27 | System/Design | **Pareto Principle** | **Pass** | Annual plan (`Save 50%`) receives primary visual weight. |
| 28 | System/Design | **Parkinson's Law** | **Pass** | Default Annual selection (`845`) reduces selection steps. |
| 29 | System/Design | **Postel's Law** | **Pass** | Accepts `?plan=` aliases and `?addon=wifi_radar` (`838–853`). |
| 30 | System/Design | **Tesler's Law** | **Needs Work** | Forces German buyers to convert GBP `£164.97` / `£89.99` in their head on the Suite card (`540–544`). |
| 31 | Interaction | **Information Scent** | **Fail** | English nav links (`Features` -> `/#features`, `Compare & Guides` -> `/vs/totalvpn`, `ISP Speed Test` -> `/tools/isp-throttling-test`) route German users to English pages without language warning. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Static HTML highlights `GBP £` (`407`) before JS flips to `EUR €` (`409`); no visual feedback when `selectOrder` isn't yet triggered. |
| 33 | Interaction | **Error Prevention** | **Pass** | `#pricingWifiAddonToggle` (`418`) starts unchecked (`#212`). |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Motivation is undermined by missing Proof-of-Work screenshots/RTT table and mixed `£`/`€` currencies. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:** Stage 1–2 acquisition page for DACH/DE market.
  - **Time to Value (TTV):** Hindered by SSR GBP flash (`£74.99` -> `€89.99`), omitted UI/probe proof, and FAQ `646` omitting QR/`.conf` router steps.
  - **Self-Serve to Support Handoffs:** Footer (`668–680`) and FAQ (`639`) omit `/support` (only mobile drawer `224` links to `/support`).
  - **Lifecycle Messaging Alignment:** Checkout link (`/order?plan=annual`) drops the `de` language context (`order.html` is English-only with no German localization!).
  - **Involuntary Churn Prevention:** Clear `0% Aufschlag` (`451`) and `1-Klick-Kündigung` (`381`).
- **Responsiveness (`1440 / 768 / 390`):** `0` horizontal page overflow; `107ch` prose at `1440px` (`528`); `15` targets `<24px` at `390px`; comparison table (`554`) uses `.edge-scroll-mask` (`465px` in `340px`).
- **Privacy / Legal Irony Check:**
  - `<footer>` (`685`) states `© 2026 SWEEPR VPN (UK Sole Trader). All rights reserved.` in English on a German page, and omits `/warrant-canary`.
  - **DACH Legal/Trust Note:** German buyers are particularly sensitive to `Impressum`/entity transparency and `G-7D28EEMNXX` GA4 disclosure; linking `/privacy` in English without a German summary or `/warrant-canary` increases friction.
- **OS & Edge States:** Line `302` marks `App Store Vorab` (good `#220/#240` compliance); JSON-LD (`34`) lists `"iOS"` unqualified.
- **CWV / SEO / OG / WCAG 2.2 AA:**
  - SEO: `title` (`57ch`), `meta desc` (`152ch`), canonical `/de/pricing`, reciprocal `hreflang` (`11–15`), **but** `og:image:alt` (`28`) is English with `£74.99/yr`, `speculationrules` (`881–883`) prerenders English `/pricing` & `/tools/leak-test`, and `nav.js:141` `view_pricing` check only checks `/pricing` (check if `/de/pricing` fires `view_pricing` properly!).
  - WCAG 2.2 AA: `1.46:1` `span.text-gray-300` (`238, 240`), `h1->h3` skip (`272->327`), `15` tap targets `<24px` (`418, 658, 668–680`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Initial SSR Currency & Hero Card Headline/Subcopy (`website/de-pricing.html:334–339, 373`)
- **Before (`334–339, 373`):**
  > `334–335`: `<span id="heroPriceValue">£74.99</span> ... pro Jahr (<span id="heroPerMonthValue">£6.25</span>/Monat)`
  > `338`: `Nur £6.25/Monat bei jährlicher Abrechnung von £74.99. Sie sparen 50% gegenüber dem Monatstarif. Inklusive 0% Verlängerungsaufschlag, 14 Tagen Rückgaberecht und 1-Klick-Kündigung.`
  > `373`: `Jetzt Tarif wählen`
- **Rounds (1–3):**
  - *Round 1 Draft:* Pre-render EUR (`89,99 €` / `7,50 €`) in static HTML to match `<meta description>` (`8`), highlight `EUR €` pill (`409`) as default, and change CTA to `Jahrestarif starten — 89,99 €/Jahr`.
  - *Round 2 Critique (Pillar A + B1/B4/B8):* Static HTML showed GBP `£` to crawlers and pre-JS visitors while `<meta description>` promised `89,99 €/Jahr`. `"Jetzt Tarif wählen"` is passive; CTA should state the chosen plan and locked price.
  - *Round 3 Refine:* Natural German decimal comma (`89,99 €`, `7,50 €`), concise renewal lock copy, and action-oriented CTA.
- **Final Iterated Rewrite (Grade A):**
  > `334–335`: `<span id="heroPriceValue" data-price="annualStr">89,99 €</span> pro Jahr (<span id="heroPerMonthValue" data-price="annualPerMonthStr">7,50 €</span>/Monat)`
  > `338`: `Nur <span data-price="annualPerMonthStr">7,50 €</span>/Monat bei jährlicher Zahlung von <span id="heroBilledRateValue" data-price="annualStr">89,99 €</span> (50 % Ersparnis gegenüber dem Monatstarif). Dauerhafte Preisgarantie ohne Verlängerungsaufschlag, 14 Tage Geld-zurück-Garantie, per 1 Klick kündbar.`
  > `373`: `Jahrestarif wählen — 89,99 €/Jahr`

### Item 2: Complete Security Suite Banner (`website/de-pricing.html:524–546`)
- **Before (`524, 528, 540–544`):**
  > `524`: `Komplettes Ökosystem-Paket • 45% sparen (statt £164.97/Jahr einzeln)`
  > `528`: `Vereinen Sie alle drei Sweepr-Flaggschiffe für Datenschutz und Systemtempo unter einem gemeinsamen Lizenzschlüssel für bis zu 5 Suite-Geräte bei Cleaner/DeepBlock (3 gleichzeitige VPN-Geräte + Router-.conf): SWEEPR VPN Pro (10-Gbit/s WireGuard + Heim-WLAN-Scanner) + SWEEPR DeepBlock Pro (YouTube MV3-Werbeblocker & Cookie-Schutz + Fakeshop-Warner + Tab- & RAM-Optimierer) + Sweepr Desktop Cleaner Pro (PC- & Mac-Bereinigung).`
  > `540–544`: `£164.97` / `£89.99` / `Nur £7.50/Monat • £74.98/Jahr gespart`
- **Rounds (1–3):**
  - *Round 1 Draft:* Replace hardcoded GBP with JSON-LD canonical EUR (`104,99 €` instead of `194,97 €`, `8,75 €/Monat`, `89,98 € gespart`) and cut redundant app list in `528`.
  - *Round 2 Critique (Pillar A + B2/B8):* JSON-LD (`34`) explicitly sets Suite Bundle EUR price at `104.99 EUR` (vs `194.97 EUR`), whereas `540–544` hardcoded GBP `£89.99` / `£164.97`. Cutting the parenthetical list in `528` drops measure from `107ch` below `65ch`.
  - *Round 3 Refine:* Match canonical EUR (`104,99 €` / `194,97 €`) and keep German bullet items crisp.
- **Final Iterated Rewrite (Grade A):**
  > `524`: `Komplett-Paket • 46 % sparen (statt 194,97 €/Jahr einzeln)`
  > `528`: `Bündeln Sie alle drei Sweepr-Tools unter einer gemeinsamen Lizenz: 3 gleichzeitige VPN-Geräte (plus unbegrenzt viele Geräte per Router-.conf) sowie bis zu 5 Geräte für DeepBlock und Desktop Cleaner.`
  > `540–544`: `<span class="line-through">194,97 €</span> <span class="text-4xl font-bold text-white">104,99 €</span> /Jahr` — `Nur 8,75 €/Monat • 89,98 €/Jahr gespart`

### Item 3: Activation FAQ & English `og:image:alt` (`website/de-pricing.html:28, 646`)
- **Before (`28, 646`):**
  > `28`: `SWEEPR VPN Pro Plans — Price-Lock Annual £74.99/yr & 0% Year-2 Hike`
  > `646`: `Laden Sie SWEEPR VPN direkt nach dem Kauf herunter und starten Sie das Programm. Geben Sie Ihren Lizenzschlüssel im Format SWEEPR-VPN-XXXX-XXXX-XXXX ein, um sofort alle Pro-Funktionen auf bis zu 3 Geräten freizuschalten.`
- **Rounds (1–3):**
  - *Round 1 Draft:* Localize `og:image:alt` to German EUR (`89,99 €/Jahr`) and expand `646` with QR/`.conf`/SHA-256/iOS pre-launch info.
  - *Round 2 Critique (Pillar A + B7/B8):* Must avoid English leak in OG metadata and guide non-Windows users (Router `.conf`, Android Play Store, iOS pre-launch fallback).
  - *Round 3 Refine:* Tight, idiomatic German UX copy.
- **Final Iterated Rewrite (Grade A):**
  > `28`: `SWEEPR VPN Pro Tarife — Dauerhafter Jahrestarif für 89,99 €/Jahr ohne Preiserhöhung`
  > `646`: `Nach dem Kauf erhalten Sie Ihren Lizenzschlüssel (SWEEPR-VPN-XXXX-XXXX-XXXX) sofort im Browser und per E-Mail. Tragen Sie ihn in die signierte Windows-App (~723 KB, SHA-256-geprüft), unter macOS oder in die Google-Play-Android-App ein – oder laden Sie im Kundenportal direkt Ihren QR-Code bzw. eine WireGuard-.conf-Datei für Router, Linux und iOS (App Store aktuell im Vorab-Status).`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #212-eur-default-ssr]` — `#212` mandates `/de` default currency `EUR`; `de-pricing.html` static HTML (`334–507`) & Suite banner (`524–544`) violate `#212` by rendering GBP `£` before/without JS.
- `[TRIBUNAL_CANDIDATE: #220/#240-ios-prelaunch-jsonld]` — `de-pricing.html:34` JSON-LD `operatingSystem` lists `"iOS"` unqualified.
- `[TRIBUNAL_CANDIDATE: #250-wcag-tap-targets]` — `15` targets `<24px` at `390px` (`418, 658, 668–680`).
- `[TRIBUNAL_CANDIDATE: #250-cache-busters]` — Stale `?v=` hashes (`37, 45–47`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Initialize all static SSR prices (`website/de-pricing.html:334–338, 421, 438–507, 612, 632`) and active pill (`407` -> `409`) to **`EUR` (`89,99 €` / `58,99 €` / `14,99 €` / `+ 17,99 €/Jahr`)**, and update JS fallbacks (`716, 722, 779`) to default to `EUR`.
2. **[P1 | Effort: Low | Impact: High]** Fix Complete Security Suite banner (`website/de-pricing.html:524–544`) from hardcoded GBP `£89.99`/`£164.97` to canonical EUR (`104,99 €` / `194,97 €`) matching JSON-LD (`34`), or bind `[data-price]` attributes.
3. **[P1 | Effort: Med | Impact: High]** Translate desktop left `<nav>` (`website/de-pricing.html:67–146`), `<footer>` (`668–685`), `og:image:alt` (`28`), and `aria-label="Sprache wählen"` (`151`) into German; update `67` `href="/de#features"` and `speculationrules` (`881–883`) to `/de/pricing` and `/de/tools/leak-test`.
4. **[P1 | Effort: Med | Impact: High]** Restore parity with `pricing.html` by porting `#pricing-ui-preview`, `#pricing-mobile-dark-preview`, `#pricing-telemetry-proof` (with `Honest Limitations`), and `/warrant-canary` + `/support` links in German.
5. **[P1 | Effort: Low | Impact: Medium]** Fix `15` `<24px` tap targets at `390px` (`418` `16x16px` checkbox -> `24x24px` in `min-h-[48px]` row; `658` back link & `668–680` footer links -> `min-h-[44px]`/`py-2.5`), fix `span.text-gray-300` (`238, 240` -> `text-gray-500`), fix `h1->h3` (`326–327`), and unify `WiFiGuard Home™` (`358, 580`) to `WLAN-Radar & Smart-TV-Schutz`.
6. **[P2 | Effort: Low | Impact: Low]** Update stale `?v=` cache-busters (`37, 45–47`) to `style.css=a9a7265c`, `pricing-config.js=aa3a77f1`, `nav.js=91af9eb5`, and add `max-w-[65ch]` on `528`.
