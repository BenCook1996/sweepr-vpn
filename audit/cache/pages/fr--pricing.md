# Page Audit: `/fr/pricing` (`fr--pricing`)

## 1. Header Metadata
- **Slug:** `fr--pricing`
- **URL Route:** `/fr/pricing` (`https://sweeprvpn.com/fr/pricing`)
- **File Path:** `website/fr-pricing.html` (892 lines; static HTML + `website/pricing-config.js`, `website/nav.js`, `website/style.css`)
- **Category:** `pricing-checkout`
- **Overall Grade:** **C-**
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C**
  - **Pillar B (Content Quality & UX Writing B1–B10):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **B-**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **C-**
- **Viewport Status (`1440 / 768 / 390`):**
  - `1440x900`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 1425`), `headerOverlap: 0` (`navHeight: 73`, `mainPaddingTop: 112`), `maxCharsPerLine: 106` (`1` block `>75ch`, median `51ch`), `headingSkips: ["h1->h3"]`, real contrast failure `span.text-gray-300` `"|"` = `1.46:1` (`238,240`), `25` tap targets `<44px`, `15` `<24px`.
  - `768x1024`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 753`), `headerOverlap: 0` (`navHeight: 77`, `mainPaddingTop: 112`), `maxCharsPerLine: 86` (`2` blocks `>75ch`), `headingSkips: ["h1->h3"]`, `span.text-gray-300` `"|"` = `1.46:1`, `18` `<44px`, `16` `<24px` (`Vous cherchez une autre durée ?...` `418.2x16px` at `384`), **`768px` Table Overflow:** comparison table overflows `728px` inside `703px` parent (masked via `.edge-scroll-mask` `554`).
  - `390x844`: `HTTP 200`, `overflowPx: 0` (`scrollWidth: 390`), `headerOverlap: 0` (`navHeight: 77`, `mainPaddingTop: 96`), `maxCharsPerLine: 46`, `headingSkips: ["h1->h3"]`, `span.text-gray-300` `"|"` = `1.46:1`, **`15` non-prose interactive targets `<24px`**, `18` `<44px` (`input#pricingWifiAddonToggle` `16x16px` at `418`, `← Retour à la page d'accueil...` `262.9x16px` at `658`, English footer links `16px`), `1` table (`491px` in `340px`, masked via `.edge-scroll-mask`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Mixed:** French H1 (`"Forfaits VPN WireGuard SWEEPR Pro — Confidentialité & Wi-Fi Tout-en-Un"`, `272–273`), live IP check (`#pricingLiveIp` `243–270`), and `Tarif Année 1` / `Renouvellement An 2+ (0% hausse)` (`444–453`) carry SWEEPR's positioning, **but** removing all 4 product UI captures and the 8-POP probe table strips out the primary technical proof that distinguishes SWEEPR from generic French VPN landing pages.

### Proof of Work Gaps (Parity Loss vs `/pricing`)
1. **Missing 3 Proof/Visual Sections (`113` lines stripped):** Omits `#pricing-ui-preview` (`pricing.html:404–430`), `#pricing-mobile-dark-preview` (`556–580`), `#pricing-telemetry-proof` (`685–730`, dated `2026-11-25` RTT table + `Honest Limitations`), the telemetry bar binary spec (`Client v2.6.0 / 740,112 B / ~723 Ko`, `pricing.html:243`), the 2 renewal checker links (`343–346`), and the 3-card `<dl>` summary (`769–773`).
2. **Missing Verification & Warrant Canary:** Zero SHA-256 checksum, zero Authenticode status, zero `/warrant-canary` link in `<footer>` (`667–681`) or FAQ (`653`), and zero mention of volatile `tmpfs` `/run/sweepr/peers.json` (8h TTL).

### Mechanism Over Adjectives & AI Clichés
- Hero (`285`) claims `"Navigation rapide et protégée... sans aucun journal d'activité"` without citing WireGuard `ChaCha20-Poly1305` or `tmpfs` peer eviction; `653` falls back to `"chiffrement SSL 256 bits de niveau bancaire"` cliché.

### Cross-Page & Truth Inconsistencies (`protected-registry.json`)
1. **GBP-First SSR Flash & Fallback Leaks (`334–338, 421, 438–507, 612, 632, 716, 722, 779`):**
   - Static HTML renders **`£74.99`**, **`£6.25`**, **`£48.99`**, **`£8.17`**, **`£12.49`**, **`+ £14.99/an`** and highlights `GBP £` (`407`) as active until `pricing-config.js:175` swaps `[data-price]` nodes to `EUR` (`€89.99` / `€7.50`) on `DOMContentLoaded`. Meanwhile `<meta description>` (`8`) promises **`89,99 €/an` (`7,50 €/mois`)** and JSON-LD (`34`) declares `89.99 EUR`!
   - Inline JS fallbacks (`716, 722, 779`) still default to `'£'` / `GBP`.
2. **Permanent Hardcoded GBP in Suite de Sécurité Complète (`520–550`):**
   - Lines `524, 531–533, 540–544` permanently hardcode **`£164.97/an`**, **`£74.99/an`**, **`£29.99/an`**, **`£59.99/an`**, **`£89.99`**, **`£7.50/mois`**, and **`£74.98/an`** with zero `data-price` reactivity, contradicting JSON-LD (`34`: `"104.99"` EUR vs `"194.97"` EUR).
3. **English Chrome & Metadata Bleed:**
   - Desktop left `<nav>` (`67–146`: `Features`, `Pricing`, `Compare & Guides`, 4 English dropdown tiles; `67` links to `/#features` instead of `/fr#features`), `<footer>` (`668–685`: `ISP Solutions`...`All rights reserved.`), `og:image:alt` (`28`: `"SWEEPR VPN Pro Plans — Price-Lock Annual £74.99/yr & 0% Year-2 Hike"`), `aria-label="Select Language"` (`151`), and JSON-LD offer names (`34`) remain in English, while right-side nav (`179–184`) and `#mobileNavDrawer` (`191–227`) are French.
4. **Feature Naming & Tier Boundary Drift:**
   - Lines `358` and `580` cite **`WiFiGuard Home™`**, whereas `#pricingWifiAddonToggle` (`419`) calls it **`Radar Wi-Fi & Bouclier Smart TV`**.
   - Lines `362` and `580–592` list `bouclier Smart TV`, `Pause Wi-Fi enfants`, and `journal de preuves FAI` inside Pro (`£74.99`/`€89.99`), conflicting with the paid `+€17.99/an` add-on (`419`).
   - JSON-LD `operatingSystem` (`34`) omits the iOS pre-launch qualifier even though line `302` correctly states `App Store pré-lancement`.
5. **Stale `?v=` Cache-Busters (`37, 45–47`):** Same `a5eea768`, `d45fc2a8`, `e9ff01fc` drift against disk hashes.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence & Line References |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Fail** | Initial HTML renders `£74.99` (`334`) before JS switches to `€89.99`; `#billingControlBar` (`404`) sits below hero fold; `89,99 €/an` in `<meta description>` (`8`) clashes with `£74.99` initial paint. |
| **B2. Scannability** | **Needs Work** | `1440px` prose reaches `106ch` (`528` Suite block packs 3 product descriptions and device caps into one paragraph); missing visual screenshot breaks. |
| **B3. Plain Language for Jargon** | **Needs Work** | `366` (`fichier .conf`), `528` (`Bloqueur YouTube MV3`), `590` (`10.64.0.1`), and `277` (`bridage`) lack plain French consumer context. |
| **B4. Action-Oriented Labels** | **Needs Work** | `373` `"Choisir ce forfait"` is generic and lacks price/billing interval; `67–68` `"Features"` / `"Pricing"` are untranslated English labels. |
| **B5. User Outcomes Over Features** | **Pass** | Subhead (`277`) and bullets (`297`) focus on `"stopper le bridage le soir"` and `"supprime les ralentissements du soir"`. |
| **B6. Progressive Disclosure** | **Needs Work** | Suite block (`528`) puts all 3 apps inline before the checklist (`531–534`); meanwhile no probe latency table is available for skeptical technical buyers. |
| **B7. Helpful Microcopy at Friction** | **Fail** | FAQ `646` omits router `.conf` / QR pairing, omits SHA-256 verification, and omits iOS `pré-lancement` fallback instructions (`302` mentions it without explaining how to pair). |
| **B8. Consistent Voice & Tone** | **Fail** | Mixed French body + English desktop nav (`67–146`), English footer (`668–685`), English `og:image:alt` (`28`), `"WiFiGuard Home™"` (`358, 580`), GBP `£89.99` Suite card (`541`), and Anglo-style `€89.99` formatting vs French `89,99 €` (`8`). |
| **B9. Conversational "You/Your"** | **Pass** | Consistent formal `"vous/votre"` across copy (`244, 291, 400, 639`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Hero Annual card (`321–392`) duplicates Annual selector card (`429–463`), and `528` repeats the 3 apps listed in `531–533`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Visual Craft & Tablet Defect:** Mineral Paper surface and tabular ledger (`444–453`) look structured, **but** unlike `de--pricing` (`703px`) and `es--pricing` (`703px`), **`fr--pricing` overflows the comparison table at `768px` (`728px` inside `703px` parent)** due to longer French cell strings (`582, 597, 612`)! Plus `span.text-gray-300` `"|"` (`238, 240`) fails contrast (`1.46:1`), `h1->h3` skips `h2` (`272->327`), and dark `#111315` Suite banner (`520`) interrupts the light Mineral Paper layout.

### What to Delete / Cut
1. **Delete GBP Hardcodes (`334–338, 421, 438–507, 524–544, 612, 632, 716–779`):** Pre-render EUR (`89,99 €` / `104,99 €` / `194,97 €`) in SSR HTML and JS fallbacks.
2. **Delete English Nav, Flyout, Footer & `og:image:alt` (`28, 67–146, 668–685`):** Localize to French and update `67` to `/fr#features`.
3. **Delete `WiFiGuard Home™` (`358, 580`) & Suite Prose Redundancy (`528`):** Unify to `Radar Wi-Fi & Bouclier Smart TV` and trim `528` to `<=65ch`.
4. **Delete `sr-only` `h2` (`326`) & Low-Contrast Pipes (`238, 240`):** Fix heading hierarchy and separator contrast.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Verdict | Evidence & Line References |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Clean `.rack-card` UI, degraded by missing screenshots, `768px` table scroll overflow (`728px` in `703px`), and dark `#111315` Suite card (`520`). |
| 2 | Perception | **Common Region** | **Pass** | Cards cleanly segment Hero (`322`), Billing Bar (`404`), Plans (`429–515`), and Table (`553`). |
| 3 | Perception | **Law of Proximity** | **Needs Work** | Currency bar (`404`) sits below hero fold while GBP `£74.99` displays at `334`. |
| 4 | Perception | **Law of Prägnanz** | **Needs Work** | `4` separate CTA blocks plus bilingual nav/footer increase visual clutter. |
| 5 | Perception | **Law of Similarity** | **Fail** | English nav (`67–146`), English footer (`668–685`), and GBP Suite card (`520`) clash with French content. |
| 6 | Perception | **Law of Uniform Connectedness** | **Pass** | `Tarif Année 1` / `Renouvellement An 2+` grid (`444–453`) visually locks renewal terms together. |
| 7 | Perception | **Von Restorff Effect** | **Pass** | Annual card (`429`) stands out with `MEILLEURE OFFRE` (`431`) and `border-2 border-emerald-700`. |
| 8 | Memory/Decision | **Choice Overload** | **Needs Work** | Hero CTA, Google Play, 3 plan cards, Suite banner, and Table footer create competing targets. |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Suite prose (`528`, `106ch`) is dense and unchunked. |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Meta snippet quotes `89,99 €/an` (`8`) while SSR paints `£74.99` (`334`) and Suite stays `£89.99` (`541`), creating price-trust friction. |
| 11 | Memory/Decision | **Cognitive Load** | **Fail** | Buyers must convert `£89.99` / `£164.97` manually (`540–544`), parse English dropdown tiles (`82–143`), and decode `WiFiGuard Home™` vs `Radar Wi-Fi`. |
| 12 | Memory/Decision | **Flow** | **Needs Work** | `GBP £` (`407`) flashes active before JS switches to `EUR €` (`409`); `speculationrules` (`881`) prerenders English `/pricing`. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Plan & add-on selection updates `/order?plan=...&addon=...` and `#tableProCtaBtn` (`775–797`). |
| 14 | Memory/Decision | **Hick's Law** | **Needs Work** | Redundant CTAs and unlocalized menu links add friction. |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | French searchers expecting `€` pricing encounter `£` in hero (`334`) and Suite (`541`) plus `£` in `og:image:alt` (`28`). |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | `3` plans (`429–515`) and `4` FAQ cards (`629–656`). |
| 17 | Memory/Decision | **Peak-End Rule** | **Needs Work** | Ends with an English footer (`666–685`) lacking `/warrant-canary`. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | `0% HAUSSE AU RENOUVELLEMENT` (`239`) and amber `#pricingLiveIp` (`243`) anchor attention. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Annual (`-50%`) appears first on left/top (`429`). |
| 20 | Memory/Decision | **Working Memory** | **Fail** | Switching currencies does not update Suite banner (`524–544`). |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Exposed IP indicator (`243`) prompts protection action. |
| 22 | System/Design | **Doherty Threshold** | **Pass** | Fast static load and instant client-side currency recalculation. |
| 23 | System/Design | **Fitts's Law** | **Fail** | `15` targets `<24px` at `390px` (`418` `16x16px` checkbox, `658` `262.9x16px` link, `668–680` `16px` footer links) + `384` `418.2x16px` at `768px`. |
| 24 | System/Design | **Jakob's Law** | **Needs Work** | Standard 3-column layout, **but** breaks French e-commerce conventions via GBP SSR prices and English navigation. |
| 25 | System/Design | **Occam's Razor** | **Needs Work** | Duplicate Hero + Annual cards and redundant Suite prose (`528`). |
| 26 | System/Design | **Paradox of the Active User** | **Pass** | Fast checkout CTAs (`372, 459, 612`) and `/fr/tools/leak-test` (`659`). |
| 27 | System/Design | **Pareto Principle** | **Pass** | Focuses visual hierarchy on the Annual plan. |
| 28 | System/Design | **Parkinson's Law** | **Pass** | Annual plan pre-selected (`845`). |
| 29 | System/Design | **Postel's Law** | **Pass** | Supports `?plan=` aliases and `?addon=wifi_radar` (`838–853`). |
| 30 | System/Design | **Tesler's Law** | **Needs Work** | Leaves GBP-to-EUR conversion on Suite banner (`540–544`) to the user. |
| 31 | Interaction | **Information Scent** | **Fail** | English nav links (`Features` -> `/#features`, `VPN Comparisons` -> `/vs`, `ISP Speed Test`) misdirect French visitors to English routes. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Initial paint shows `GBP £` active (`407`) before JS changes it to `EUR €`. |
| 33 | Interaction | **Error Prevention** | **Pass** | Add-on checkbox (`418`) defaults unchecked (`#212`). |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Missing visual UI/RTT proof and mixed `£`/`€` prices weaken conversion motivation. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:** Stage 1–2 acquisition page for FR/BE/CA-FR markets.
  - **Time to Value (TTV):** Slowed by SSR `£` -> `€` flash, omitted screenshot/probe proof, and FAQ `646` omitting QR/`.conf` steps.
  - **Self-Serve to Support Handoffs:** Footer (`668–680`) omits `/support` (only mobile drawer `224` links `/support`).
  - **Lifecycle Messaging Alignment:** Clicking `/order?plan=annual` drops French visitors onto English-only `order.html`.
  - **Involuntary Churn Prevention:** Clear `0% hausse` (`451`) and `Résiliation 1 clic` (`381`).
- **Responsiveness (`1440 / 768 / 390`):** Zero page horizontal overflow, **but** comparison table overflows at **both** `768px` (`728px` in `703px`, masked) and `390px` (`491px` in `340px`, masked) due to verbose French column strings; `106ch` prose at `1440px` (`528`); `15` targets `<24px` at `390px`.
- **Privacy / Legal Irony Check:** English `<footer>` (`685`: `© 2026 SWEEPR VPN (UK Sole Trader). All rights reserved.`) and missing `/warrant-canary` weaken trust.
- **OS & Edge States:** Line `302` marks `App Store pré-lancement` (`#220/#240` compliant); JSON-LD (`34`) lists `"iOS"` unqualified.
- **CWV / SEO / OG / WCAG 2.2 AA:**
  - SEO: `title` (`57ch`), `meta desc` (`157ch`), canonical `/fr/pricing`, `hreflang` (`11–15`); `og:image:alt` (`28`) is English (`£74.99/yr`), `speculationrules` (`881–883`) prerenders English `/pricing` & `/tools/leak-test`.
  - WCAG 2.2 AA: `1.46:1` `span.text-gray-300` (`238, 240`), `h1->h3` skip (`272->327`), `15` tap targets `<24px` (`418, 658, 668–680`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Initial SSR Currency & Hero Card (`website/fr-pricing.html:334–339, 373`)
- **Before (`334–339, 373`):**
  > `334–335`: `<span id="heroPriceValue">£74.99</span> par an (<span id="heroPerMonthValue">£6.25</span>/mois)`
  > `338`: `Soit seulement £6.25/mois en facturation annuelle à £74.99. Économisez 50% face au mensuel. Prix garanti sans hausse, remboursement sous 14 jours et résiliation en 1 clic.`
  > `373`: `Choisir ce forfait`
- **Rounds (1–3):**
  - *Round 1 Draft:* Pre-render EUR (`89,99 €` / `7,50 €`) in static HTML to match `<meta description>` (`8`), and change button to `Activer l'offre annuelle — 89,99 €/an`.
  - *Round 2 Critique (Pillar A + B1/B4/B8):* Static GBP `£74.99` creates immediate price dissonance with French SERP copy (`89,99 €/an`). `"Choisir ce forfait"` lacks price & duration confirmation.
  - *Round 3 Refine:* Native French formatting (`89,99 €`, `7,50 €`), concise renewal guarantee, and explicit price-locked CTA.
- **Final Iterated Rewrite (Grade A):**
  > `334–335`: `<span id="heroPriceValue" data-price="annualStr">89,99 €</span> par an (<span id="heroPerMonthValue" data-price="annualPerMonthStr">7,50 €</span>/mois)`
  > `338`: `Soit <span data-price="annualPerMonthStr">7,50 €</span>/mois en facturation annuelle à <span id="heroBilledRateValue" data-price="annualStr">89,99 €</span> (-50 % par rapport au mensuel). Tarif bloqué sans hausse au renouvellement, garantie 14 jours et résiliation en 1 clic.`
  > `373`: `Passer à l'offre annuelle — 89,99 €/an`

### Item 2: Suite de Sécurité Complète Banner (`website/fr-pricing.html:524–546`)
- **Before (`524, 528, 540–544`):**
  > `524`: `Pack Écosystème Complet • -45% (au lieu de £164.97/an séparément)`
  > `528`: `Réunissez nos trois moteurs phares de confidentialité et de performance sous une seule licence unifiée jusqu'à 5 appareils Suite pour Cleaner/DeepBlock (3 appareils VPN simultanés + routeur .conf) : SWEEPR VPN Pro (WireGuard 10 Gbit/s + Scanner Wi-Fi) + SWEEPR DeepBlock Pro (Bloqueur YouTube MV3 & cookies + Détecteur de boutiques frauduleuses + Gestionnaire RAM/onglets) + Sweepr Desktop Cleaner Pro (Nettoyeur PC & Mac).`
  > `540–544`: `£164.97` / `£89.99` / `Soit £7.50/mois • Économisez £74.98/an`
- **Rounds (1–3):**
  - *Round 1 Draft:* Replace GBP with JSON-LD canonical EUR (`104,99 €` vs `194,97 €`, `8,75 €/mois`, `89,98 €/an` saved) and remove redundant app list in `528`.
  - *Round 2 Critique (Pillar A + B2/B8):* JSON-LD (`34`) publishes `104.99 EUR` vs `194.97 EUR`; leaving `£89.99`/`£164.97` in the French card contradicts schema and breaks currency trust. Trimming `528` cuts line length from `106ch` to `<=65ch`.
  - *Round 3 Refine:* Natural French copy + canonical EUR pricing.
- **Final Iterated Rewrite (Grade A):**
  > `524`: `Pack Complet • -46 % (au lieu de 194,97 €/an séparément)`
  > `528`: `Regroupez les trois logiciels Sweepr sous une licence unique : 3 appareils VPN simultanés (plus appareils illimités via routeur .conf) et jusqu'à 5 postes pour DeepBlock et Desktop Cleaner.`
  > `540–544`: `<span class="line-through">194,97 €</span> <span class="text-4xl font-bold text-white">104,99 €</span> /an` — `Soit 8,75 €/mois • Économisez 89,98 €/an`

### Item 3: Activation FAQ & `og:image:alt` (`website/fr-pricing.html:28, 646`)
- **Before (`28, 646`):**
  > `28`: `SWEEPR VPN Pro Plans — Price-Lock Annual £74.99/yr & 0% Year-2 Hike`
  > `646`: `Juste après votre commande, téléchargez et ouvrez SWEEPR VPN. Saisissez votre clé de licence SWEEPR-VPN-XXXX-XXXX-XXXX pour débloquer instantanément toutes les fonctions Pro sur jusqu'à 3 appareils.`
- **Rounds (1–3):**
  - *Round 1 Draft:* Translate `og:image:alt` to French EUR (`89,99 €/an`) and add QR/`.conf`/SHA-256/iOS pre-launch info to `646`.
  - *Round 2 Critique (Pillar A + B7/B8):* French users on iOS/Linux/routers need explicit `.conf`/QR guidance and SHA-256 verification without claiming App Store iOS is live.
  - *Round 3 Refine:* Crisp French technical instructions.
- **Final Iterated Rewrite (Grade A):**
  > `28`: `Tarifs SWEEPR VPN Pro — Forfait annuel à prix bloqué 89,99 €/an sans hausse au renouvellement`
  > `646`: `Dès la validation du paiement, votre clé (SWEEPR-VPN-XXXX-XXXX-XXXX) s'affiche à l'écran et arrive par e-mail. Saisissez-la dans l'application Windows signée (~723 Ko, empreinte SHA-256 vérifiable), macOS ou Android (Google Play), ou récupérez un QR code / fichier WireGuard .conf depuis l'Espace Client pour routeurs, Linux et iOS (application App Store en pré-lancement).`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #212-eur-default-ssr]` — `#212` requires `/fr` default currency `EUR`; `fr-pricing.html` SSR HTML (`334–507`) & Suite banner (`524–544`) render `£` before/without JS.
- `[TRIBUNAL_CANDIDATE: #220/#240-ios-prelaunch-jsonld]` — `fr-pricing.html:34` JSON-LD `operatingSystem` lists `"iOS"` unqualified.
- `[TRIBUNAL_CANDIDATE: #250-wcag-tap-targets]` — `15` targets `<24px` at `390px` (`418, 658, 668–680`) and `418.2x16px` link (`384`) at `768px`.
- `[TRIBUNAL_CANDIDATE: #250-cache-busters]` — Stale `?v=` hashes (`37, 45–47`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Pre-render all static SSR prices (`website/fr-pricing.html:334–338, 421, 438–507, 612, 632`) and active pill (`407` -> `409`) in **`EUR` (`89,99 €` / `58,99 €` / `14,99 €` / `+ 17,99 €/an`)**, and update JS fallbacks (`716, 722, 779`) to `EUR`.
2. **[P1 | Effort: Low | Impact: High]** Update Suite de Sécurité Complète (`website/fr-pricing.html:524–544`) from GBP `£89.99`/`£164.97` to canonical EUR (`104,99 €` / `194,97 €`) matching JSON-LD (`34`), or bind `[data-price]` attributes.
3. **[P1 | Effort: Med | Impact: High]** Translate desktop left `<nav>` (`website/fr-pricing.html:67–146`), `<footer>` (`668–685`), `og:image:alt` (`28`), and `aria-label="Choisir la langue"` (`151`) to French; update `67` `href="/fr#features"` and `speculationrules` (`881–883`) to `/fr/pricing` and `/fr/tools/leak-test`.
4. **[P1 | Effort: Med | Impact: High]** Restore parity with `pricing.html` by adding French `#pricing-ui-preview`, `#pricing-mobile-dark-preview`, `#pricing-telemetry-proof`, and `/warrant-canary` + `/support` links.
5. **[P1 | Effort: Low | Impact: Medium]** Fix `768px` table overflow (`728px` in `703px`, `554–616`) by tightening French cell padding (`px-3 py-3.5`) and `w-44`/`w-56` widths (`559–560`); fix `15` `<24px` tap targets (`418, 658, 668–680`), `text-gray-300` (`238, 240`), `h1->h3` (`326–327`), and `WiFiGuard Home™` (`358, 580`).
6. **[P2 | Effort: Low | Impact: Low]** Update `?v=` cache-busters (`37, 45–47`) to `style.css=a9a7265c`, `pricing-config.js=aa3a77f1`, `nav.js=91af9eb5`, and add `max-w-[65ch]` on `528`.
