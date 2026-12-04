# Audit Report: `fr` (`/fr`)

## 1. Header Metadata
- **Slug:** `fr`
- **URL Route:** `/fr` (canonical `https://sweeprvpn.com/fr`)
- **File Path:** `website/fr-index.html` (919 lines) + shared `website/style.css`, `website/nav.js`, `website/pricing-config.js`
- **Category:** `core-marketing` (localized French homepage)
- **Overall Grade:** **D+** (Natural French hero/bento copy and better EUR handling in the ISP card `443, 459`, **but** omits all 3 proof/architecture sections, ships an English desktop nav & English footer, hardcodes GBP `£89.99/an` & `£164.97/an` in the Suite Banner, overwrites French `"Jusqu'à 940 Mbit/s ✓"` with English `'Up to ... Mbps ✓'` in JS, and fails WCAG target-size & contrast checks)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D+**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C-**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **D+**
- **Viewport Status (`1440 / 768 / 390`):**
  - HTTP `200 OK`, Mineral Paper surface `rgb(251,250,247)`, `0px` horizontal overflow (`390`: `scrollWidth=390`, `768`: `753`, `1440`: `1425`), `0px` fixed-nav overlap (`navHeight=77/77/73`, `mainPaddingTop=96/112/112`).
  - **Live M2 Failures:** `headingSkips: ["h1->h3"]` (`387` `sr-only` `h2` before `397, 441` `h3`), `span.text-gray-300` `"|"` contrast **`1.46:1`** (`248, 250, 252`) at `390/768/1440`, `390px` tap targets (`14` `<24px`, `17` `<44px`: `292` `"Voir les tarifs à prix bloqué →"` `165.5x16px`, `467` `"Tester mon débit internet →"` `95x33px`, and all 13 English footer links `666-678` at `16px` height — note `DE`/`ES` at `294` have `min-h-[48px] min-w-[48px]`), `1` overflowing table at `390px` (`524px` in `300px` parent, masked via `.edge-scroll-mask`), and `#navDropdownMenu` width `420px` at `768px`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Pass (Product-Rooted Hero & Bento):** `website/fr-index.html:267-271` (`VPN WireGuard rapide. Wi‑Fi protégé en clair.`) + `#heroInteractiveCard` (`298-379`, `CHACHA20-POLY1305`) + `#livePopTelemetrySection` (`540-645`) + explicit `App Store pré-lancement` honesty (`280`) ground the page in SWEEPR's actual architecture.
- **Fail (Commodity / Broken Locale Proof):**
  - `website/fr-index.html:371, 718`: `"Connexion instantanée • Prêt pour la 4K • Bouclier Wi-Fi & TV actif"` and bento badges `"Prêt 4K"` / `"Prêt HD"` (`408, 415, 422, 429`) are generic marketing labels.
  - `website/fr-index.html:71-149, 664-684`: Entire desktop navigation and footer remain in English, undercutting brand authenticity for French-speaking privacy buyers (CNIL / RGPD-sensitive audience).

### Proof of Work Audit (Severe Parity Gap vs `/`)
- **Missing Entire 3 Proof/GEO Sections:** `website/fr-index.html` jumps straight from the Suite Banner (`648-659`) to `<footer>` (`664`). It **completely omits**:
  1. `#verified-ui-proof` (`index.html:697-757`: real client screenshots, `2026-11-25` RTT probe telemetry, `Honest Limitations`).
  2. `#core-architecture-specs` (`index.html:760-767`: `740,112 B / ~723 KB` Windows Authenticode `.exe`, `~7.6 MB` macOS `.dmg`, `tmpfs` RAM-only nodes, `10.64.0.1` ACR DNS).
  3. `#homeToolsAndHubsStrip` (`index.html:770-814`: 5 free diagnostic tools & 4 engineering hubs).
- **Missing Download Trust & Canary Proof:** Zero visible `~723 KB` / `740,112 B` build info in French body copy (appears only in `<meta description>` `9` as `~723 Ko` and JSON-LD `39` as `723KB`), zero SHA-256 hash, zero `~18 MB` idle RAM evidence, and zero visible `/warrant-canary` link in body or `<footer>` (`664-684`).

### Mechanism Over Adjectives
- `CHACHA20-POLY1305` (`301`) and `DNS 10.64.0.1 FILTRE ACR (65 DOMAINES)` (`256`) appear cleanly in French, **but** without `#core-architecture-specs` and `#verified-ui-proof`, French visitors see zero explanation of `UDP 51820/443`, `fq_codel`, `TCPMSS 1340`, or `tmpfs` zero-logs architecture.

### AI Clichés & Locale Bleed
- **JS Runtime English Overwrite (`841`):** `replayVpnSpeedBars()` overwrites `"Jusqu'à 940 Mbit/s ✓"` (`450`) with `'Up to ' + val + ' Mbps ✓'` after 120ms.
- **Hardcoded English City Arguments (`308-332, 403-424, 570-633`):** `selectHeroServer('United Kingdom · London', ...)` / `'Germany · Frankfurt'` / `'Japan · Tokyo'` replaces French `"Royaume-Uni · Londres"` (`354`) with English upon click.
- **English Metadata (`29, 39`):** `<meta property="og:image:alt">` (`29`) is English; JSON-LD `Offer.name` strings (`39`) are English.
- **Untranslated `"PROBE LATENCE"` (`253`):** Mixes English `"PROBE"` with French `"LATENCE"` (compare `"Test en direct"` right beside it).

### Cross-Page / Canonical Truth Inconsistencies (`protected-registry.json`)
1. **GBP Currency Bleed in Suite Banner (`651, 657`):** While ISP card lines `443` (`20 à 40 €`) and `459` (`Avoir 35 €`) properly localize to EUR, Suite Banner lines `651, 657` hardcode **`£89.99/an`** and **`£164.97/an`** against `/fr`'s own JSON-LD (`39`: `104.99 EUR` / `194.97 EUR`) and `#212` EUR default!
2. **Hero Price Missing Annual Lock (`277` vs `9`):** `<meta description>` (`9`) promises `"tarif bloqué 89,99 €/an"`, yet the hero (`266-295`) only shows `"dès 2,99 €"` (`277`) without stating `89,99 €/an` or `14,99 €/mois` renewal.
3. **JSON-LD iOS Qualification (`39` vs `280`):** Line `280` accurately states `App Store pré-lancement`, whereas JSON-LD (`39`) lists `"iOS"` unqualified.
4. **Stale Asset Cache-Busters (`41, 49-51`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| ID | Principle | Verdict | Exact Evidence & Line References |
|---|---|---|---|
| **B1** | Front-load information / Inverted Pyramid & F-pattern | **Needs Work** | H1 (`267`) and CTAs (`273-277`) sit above the fold, **but** the `89,99 €/an` price lock (`9`) is omitted from hero text (`269-278`), and all 3 technical proof sections below the fold are missing. |
| **B2** | Scannability | **Needs Work** | Bento cards (`391-536`) scan well, **but** `292` (`165.5x16px`) and 13 footer links (`666-678`, `16px`) lack tap spacing; `253` mixes `"PROBE LATENCE"`. |
| **B3** | Plain everyday language for networking jargon | **Pass** | Good plain-French framing (`"Au lieu de codes réseau obscurs"` `483`, `"En clair"` `548`), though `"Pairs"` (`565`) and `"PROBE"` (`253`) could be friendlier. |
| **B4** | Action-oriented labels | **Needs Work** | `"Téléchargement Gratuit"` (`274`) is nominal; `"Activer maintenant"` (`376`) inside `#heroInteractiveCard` implies toggling a VPN switch rather than opening `/order` checkout. |
| **B5** | User outcomes over features | **Pass** | Hero (`270`) and Bento 2–4 (`441-535`) address real French household concerns (bridage FAI le soir, appareils inconnus, contrôle caméras, coupure consoles le soir). |
| **B6** | Progressive disclosure | **Needs Work** | Dropping `#verified-ui-proof` and `#core-architecture-specs` removes technical proof layers for French users who want verification before downloading. |
| **B7** | Helpful microcopy at friction points | **Fail** | Zero renewal rate (`14,99 €/mois` after Month 1) near `dès 2,99 €` (`277`) or `"Activer maintenant"` (`376`); zero Authenticode / SHA-256 trust note near `"Téléchargement Gratuit"` (`274`). |
| **B8** | Consistent voice / locale tone | **Fail** | French `"vous"` copy (`270, 399, 443, 483`) breaks abruptly into **English** desktop nav (`71-149`), **English** footer (`664-684`), **English** JS `'Up to 940 Mbps ✓'` (`841`), **English** `selectHeroServer` city strings (`308-332`), and **GBP** `£89.99/an` (`651, 657`). |
| **B9** | Conversational "you/your" framing | **Pass** | Consistent polite French `"vous/votre"` (`270, 399, 443, 483, 519`). |
| **B10** | Eliminate redundancy | **Fail** | 4 POPs repeated 3 times (`305-338`, `402-431`, `570-641`); `277` and `375` duplicate `/order?plan=monthly&offer=intro`; `651` & `657` repeat `£89.99/an`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

### Visual Craft, Tufte Data-Ink & AI Tells
- Same Mineral Paper rack system as `/`, with these visual/polish defects:
  1. `span.text-gray-300` `"|"` dividers (`248, 250, 252`) fail WCAG AA at **`1.46:1`**.
  2. Dark `#111315` Suite Banner (`648`) clashes with Mineral Paper and displays wrong GBP (`£89.99/an`).
  3. Line `841` JS flashes `'Up to 940 Mbps ✓'` over `"Jusqu'à 940 Mbit/s ✓"` (`450`) 120ms post-load.
  4. In French (`450` vs `459`), initial bar label uses `Mbit/s` while `841` switches to English `Mbps`, creating unit inconsistency mid-animation.

### Mandatory "What to Delete / Cut" List
1. **Cut the duplicate 4-city Bento POP selector (`website/fr-index.html:402-431`):** Redundant with Hero (`305-338`) and POP Table (`570-641`).
2. **Delete English UI/JS strings (`29, 71-149, 253, 308-332, 403-424, 570-633, 664-684, 841`):** Replace `'Up to ' + val + ' Mbps ✓'` (`841`) with `"Jusqu'à " + val + " Mbit/s ✓"`, translate nav/footer/`og:image:alt`/`selectHeroServer` cities, and change `"PROBE LATENCE"` (`253`) to `"LATENCE MESURÉE"`.
3. **Delete GBP `£89.99/an` & `£164.97/an` (`651, 657`):** Replace with `104,99 €/an` and `194,97 €/an` (matching JSON-LD `39`).
4. **Cut `"Prêt pour la 4K"` / `"Prêt 4K"` / `"Prêt HD"` filler (`371, 408, 415, 422, 429, 718`):** Replace with concrete WireGuard/DNS specs.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UX Law / Principle | Verdict | Line-Referenced Evidence |
|---|---|---|---|---|
| 1 | Perception & Grouping | Aesthetic-Usability Effect | **Needs Work** | Rack aesthetic is crisp, degraded by English nav/footer (`71-149, 664-684`) and JS English overwrite (`841`). |
| 2 | Perception & Grouping | Common Region | **Pass** | `.rack-card` & `.rack-bento-grid` (`298, 359, 391, 540`) group controls clearly. |
| 3 | Perception & Grouping | Proximity | **Needs Work** | `292` (`16px`) and footer links (`666-678`, `16px`) are cramped vertically on mobile. |
| 4 | Perception & Grouping | Prägnanz (Simplicity) | **Needs Work** | 3 POP selectors (`305, 402, 570`) add avoidable clutter. |
| 5 | Perception & Grouping | Similarity | **Fail** | English nav/footer (`71-149, 664-684`) + dark `#111315` Suite Banner (`648`) break visual/linguistic consistency. |
| 6 | Perception & Grouping | Uniform Connectedness | **Pass** | Table rows and telemetry bar (`249-253`) sync visually with hero pills. |
| 7 | Perception & Grouping | Von Restorff Effect | **Pass** | `.btn-go` emerald buttons (`186, 273, 375`) highlight primary actions. |
| 8 | Memory & Decisions | Choice Overload | **Needs Work** | Multiple overlapping hero actions (`273, 277, 281, 375`) + 4 bento POP buttons. |
| 9 | Memory & Decisions | Chunking | **Pass** | 4 feature bento cards + 8-POP matrix chunk cleanly. |
| 10 | Memory & Decisions | Cognitive Bias (Anchoring / Trust) | **Fail** | `£89.99/an` GBP (`651, 657`) on a French EUR page + `'Up to 940 Mbps ✓'` English flip (`841`) undermine trust; hero omits `89,99 €/an`. |
| 11 | Memory & Decisions | Cognitive Load | **Needs Work** | Bilingual switching (French body / English nav & footer / GBP bundle) strains comprehension. |
| 12 | Memory & Decisions | Flow | **Needs Work** | Clicking `"Activer maintenant"` (`376`) exits to `/order` instead of live preview/download; English nav links exit to English pages without warning. |
| 13 | Memory & Decisions | Goal-Gradient Effect | **Needs Work** | Lacks clear post-download activation path (`Clé de licence -> QR / .conf`). |
| 14 | Memory & Decisions | Hick's Law | **Needs Work** | 3 redundant POP zones (`305, 402, 570`) + competing hero CTAs. |
| 15 | Memory & Decisions | Mental Model | **Fail** | `#heroInteractiveCard` (`298-379`) looks like a live app switch (`"Activer maintenant"` `376`) but triggers checkout; clicking a POP switches `"Royaume-Uni"` (`354`) to `"United Kingdom · London"` (`308`). |
| 16 | Memory & Decisions | Miller's Law | **Pass** | `4` hero POPs, `4` bento cards, `8` table rows remain scannable. |
| 17 | Memory & Decisions | Peak-End Rule | **Fail** | Ends with GBP `£89.99/an` (`651, 657`) and an English footer (`664-684`) missing `/warrant-canary` and `#verified-ui-proof`. |
| 18 | Memory & Decisions | Selective Attention | **Pass** | `.btn-go` CTAs and `NOYAU WG ACTIF` LED (`244`) draw immediate focus. |
| 19 | Memory & Decisions | Serial Position Effect | **Needs Work** | Omits all proof screenshots, `~723 Ko` client specs, and Warrant Canary in body copy. |
| 20 | Memory & Decisions | Working Memory | **Needs Work** | `dès 2,99 €` (`277`) omits `14,99 €/mois` renewal; hero omits `89,99 €/an` (`9`). |
| 21 | Memory & Decisions | Zeigarnik Effect | **Needs Work** | `"Test en direct"` (`253, 366`) can hang unresolved without `/api/proof/live-stats`. |
| 22 | System & Design | Doherty Threshold | **Pass** | Fast static HTML delivery and `180ms` bar animation (`836`). |
| 23 | System & Design | Fitts's Law | **Fail** | M2 `390px`: **`14` targets `<24px` and `17` `<44px`** (`292` `165.5x16px`, `467` `95x33px`, 13 footer links `16px` tall). |
| 24 | System & Design | Jakob's Law | **Needs Work** | Desktop nav (`71-149`) is English while mobile drawer (`197-238`) is French, breaking standard cross-breakpoint expectations. |
| 25 | System & Design | Occam's Razor | **Needs Work** | 3 POP selection blocks (`305, 402, 570`) + 2 identical `/order?plan=monthly&offer=intro` links (`277, 375`). |
| 26 | System & Design | Paradox of the Active User | **Needs Work** | Technical users looking for client screenshots/architecture find zero `#verified-ui-proof` or `#core-architecture-specs` on `/fr`. |
| 27 | System & Design | Pareto Principle (80/20) | **Pass** | Core benefits (speed, throttling, Wi-Fi scanner, Smart TV) are front-loaded. |
| 28 | System & Design | Parkinson's Law | **Pass** | Direct `/download` and `/order` links keep funnel concise. |
| 29 | System & Design | Postel's Law | **Needs Work** | `861` localizes iOS/Android labels, **but** `nav.js:739` overwrites iOS `#osDownloadText` to `'Install Now'`, and `874-879` leaves desktop Mac/Linux text untranslated. |
| 30 | System & Design | Tesler's Law | **Pass** | Handles `ChaCha20-Poly1305` and `10.64.0.1` ACR filtering seamlessly behind simple presets. |
| 31 | Interaction / Conversion | Information Scent | **Fail** | English nav links (`71-149`), `"Activer maintenant"` (`376` -> `/order`), and `£89.99/an` (`651`) break scent. |
| 32 | Interaction / Conversion | Visibility of System Status | **Fail** | JS overwrites `"Jusqu'à 940 Mbit/s ✓"` with `'Up to 940 Mbps ✓'` (`841`) and French city labels with English (`713-720`). |
| 33 | Interaction / Conversion | Error Prevention | **Needs Work** | `16px` mobile tap targets (`292, 666-678`) risk mis-taps; `nav.js` drawer lock leaks at `1440px`. |
| 34 | Interaction / Conversion | Fogg Behavior Model | **Needs Work** | Ability/Trust weakened by GBP leaks (`651, 657`), English chrome, and omitted proof/canary sections. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **Lifecycle Alignment (Stages 1–6):** Covers Discovery & Trial (`277, 375`), misses Stage 1 proof screenshots/architecture (`#verified-ui-proof`, `#core-architecture-specs`) and Stage 5 Warrant Canary / French legal footer links.
- **Time to Value & Support Handoffs:** Desktop `<footer>` (`664-684`) lacks `/support` and `/warrant-canary`; mobile drawer (`234`) has `Assistance`.
- **Lifecycle Messaging Alignment:** `<meta description>` (`9`) states `89,99 €/an`, hero states `dès 2,99 €` (`277`), and Suite Banner (`651, 657`) contradicts both with **`£89.99/an`** against JSON-LD `104.99 EUR` (`39`).
- **OS Edge States (`851-881` + `nav.js:739`):** Line `280` accurately states `App Store pré-lancement`, **but** `nav.js:739` overwrites `#osDownloadText` (`861` `'Profil DNS iOS (.mobileconfig)'`) back to English `'Install Now'`!
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow; `#livePopTelemetryTable` (`557`) overflows `524px` inside `300px` at `390px` (masked with `.edge-scroll-mask`). `14` `<24px` tap targets (`292, 666-678`).
- **Privacy / Legal Irony:** Entity is canonical `SWEEPR VPN (UK Sole Trader)` (`39, 683`), GA4 disclosed in `/privacy`, **but** `/fr` omits `/warrant-canary` and displays English legal links (`Privacy Policy`, `Refund Policy`, `Terms of Service`).
- **SEO / WCAG 2.2 AA:** `h1->h3` skip (`387->397`), `span.text-gray-300` `1.46:1` (`248-252`), `14` `<24px` tap targets (`390px`), stale `?v=` cache-busters (`41, 49-51`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Desktop Nav, Footer & Telemetry Labels (`website/fr-index.html:29, 71-149, 253, 664-684`)
- **Before (`website/fr-index.html:29, 71-77, 253, 666-683`):**
  > `og:image:alt` (`29`): `SWEEPR VPN 30-second Home Wi-Fi and Speed Scanner`
  > Nav (`71-77`): `Features` | `Pricing` | `Compare & Guides`
  > Bar (`253`): `PROBE LATENCE Test en direct`
  > Footer (`666-683`): `ISP Solutions` ... `Privacy Policy` | `Refund Policy` | `Terms of Service` | `All rights reserved.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Translate all desktop nav/dropdown/footer strings and `og:image:alt` into natural French consistent with `#mobileNavDrawer` (`200-235`).
  - *Round 2 (Critique — Pillar B3, B8, E):* Replace mixed franglais `"PROBE LATENCE"` (`253`) with `"LATENCE MESURÉE"` and `"Pairs"` (`565`) with `"Connexions"`; include `/warrant-canary` (`Transparence / Warrant Canary`) and `/support` (`Assistance`) in footer.
  - *Round 3 (Refine):* Ensure crisp French typography (`Fonctionnalités`, `Tarifs`, `Guides & Comparatifs`, `Confidentialité`, `Remboursement`, `Conditions d'utilisation`).
- **Final Iterated Rewrite:**
  > `og:image:alt` (`29`): `SWEEPR VPN : scanner Wi-Fi domestique en 30 secondes et test de débit`
  > Nav: `Fonctionnalités` | `Tarifs` | `Guides & Comparatifs` (`SWEEPR vs Total VPN`, `Alternatives à Total VPN`, `Test de fuite IP, DNS & WebRTC`, `Test de bridage FAI`) | `Connexion` | `Télécharger VPN`
  > Bar (`253`): `LATENCE MESURÉE Test en direct`
  > Footer: `Solutions FAI` | `Configuration Routeur` | `Guides Confidentialité` | `Comparatifs VPN` | `Tarifs` | `Téléchargement` | `Test de Fuite` | `Test Débit FAI` | `FAQ Technique` | `Warrant Canary` | `Assistance` | `Confidentialité` | `Remboursement` | `CGU` · `© 2026 SWEEPR VPN (UK Sole Trader). Tous droits réservés.`

### Item 2: Hero Price Transparency & Widget CTA (`website/fr-index.html:274, 277, 371, 376, 718`)
- **Before (`website/fr-index.html:274, 277, 371, 376`):**
  > `Téléchargement Gratuit` / `Ou activer Pro (3 appareils) dès 2,99 € →`
  > `Connexion instantanée • Prêt pour la 4K • Bouclier Wi-Fi & TV actif` / `Activer maintenant`
- **Rounds (1–3):**
  - *Round 1 (Draft):* State `89,99 €/an` flat price lock and `14,99 €/mois` renewal next to `2,99 €` (`B7`), fix `"Activer maintenant"` Mental Model clash (`"Choisir ce serveur — 2,99 € le 1er mois"`), and swap `"Prêt pour la 4K"` for WireGuard specs.
  - *Round 2 (Critique — Pillar A, B4, B7):* Keep French CTA punchy so mobile/widget layout stays balanced (`max-w-sm`), while making checkout intent unmistakable.
  - *Round 3 (Refine):* Clear verb-led French CTAs + full price clarity.
- **Final Iterated Rewrite:**
  > Primary CTA (`274`): `Télécharger l'appli (~723 Ko)`
  > Secondary CTA (`277`): `Tester Pro (3 appareils) à 2,99 € le 1er mois (puis 14,99 €/mois ou 89,99 €/an fixe) →`
  > Widget Meta (`371, 718`): `UDP 51820 / Alt 443 • DNS ACR 10.64.0.1 • Nœuds RAM (tmpfs)`
  > Widget CTA (`376`): `Commander avec ce serveur (dès 2,99 €) →`

### Item 3: Suite Bundle GBP Bleed (`website/fr-index.html:651, 657`) & JS Speed Label (`841`)
- **Before (`website/fr-index.html:651, 657, 841`):**
  > `Suite de Sécurité Complète Sweepr — £89.99/an £164.97/an`
  > `Les 3 Applis en Pack (£89.99/an) →`
  > JS (`841`): `'Up to ' + val + ' Mbps ✓'`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Convert hardcoded `£89.99/an` / `£164.97/an` to `104,99 €/an` / `194,97 €/an` (matching JSON-LD `39`), and fix `841` JS string to `"Jusqu'à " + val + " Mbit/s ✓"`.
  - *Round 2 (Critique — Pillar B8, Protected Registry #212):* Ensure French `selectHeroServer` city names (`308-332, 403-424, 570-633`) are passed in French (`'Royaume-Uni · Londres'`, `'Allemagne · Francfort'`, etc.) so clicking doesn't revert to English.
  - *Round 3 (Refine):* Clean French EUR typography (`104,99 €/an` with comma decimal).
- **Final Iterated Rewrite:**
  > Suite Heading (`651`): `Suite de Sécurité Complète Sweepr — 104,99 €/an (au lieu de 194,97 €/an)`
  > Suite CTA (`657`): `Pack 3 Applis à 104,99 €/an →`
  > JS (`841`): `'Jusqu\u2019\u00e0 ' + val + ' Mbit/s \u2713'`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #212]` — Replacing `£89.99/an` and `£164.97/an` (`651, 657`) with `104,99 €/an` and `194,97 €/an` enforces `#212` (`/fr defaults to EUR`) and resolves the direct clash with JSON-LD (`39`).
- `[TRIBUNAL_CANDIDATE: #238/#250]` — Porting `#verified-ui-proof` and `#core-architecture-specs` in French to `fr-index.html` must keep `<30%` 5-gram Dice uniqueness (`#207`), `>=4.5:1` WCAG contrast (`#250`), `>=48x48px` tap targets (`#250`), and zero fabricated `iperf3` numbers (`#212`).

---

## 9. Actionable Fixes

1. **[P0] Fix GBP Suite Banner Leak (`£89.99/an`) & JS English Speed Label (`841`) (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/fr-index.html:651, 657, 841`
   - **Fix:** Change `£89.99/an` / `£164.97/an` (`651, 657`) to `104,99 €/an` / `194,97 €/an`; change `841` `'Up to ' + val + ' Mbps ✓'` to `'Jusqu\u2019\u00e0 ' + val + ' Mbit/s \u2713'`.
2. **[P1] Localize Desktop Nav, Footer, `og:image:alt`, `253`, and `selectHeroServer` Cities (`Effort: Medium`, `Impact: High`)**
   - **Location:** `website/fr-index.html:29, 71-149, 253, 308-332, 403-424, 570-633, 664-684` + `website/nav.js:739`
   - **Fix:** Translate all desktop nav/dropdown/footer links into French, add `/warrant-canary` and `/support` to footer, localize `selectHeroServer` city arguments, change `"PROBE LATENCE"` (`253`) to `"LATENCE MESURÉE"`, and update `nav.js:739` so iOS `#osDownloadText` preserves French `'Profil DNS iOS (.mobileconfig)'`.
3. **[P1] Port `#verified-ui-proof` & `#core-architecture-specs` in French (`Effort: Medium`, `Impact: High`)**
   - **Location:** `website/fr-index.html:647` (insert before Suite Banner)
   - **Fix:** Add localized French `#verified-ui-proof` (4 screenshots, `2026-11-25` probe baselines, `Limites honnêtes`) and `#core-architecture-specs` (`740 112 o / ~723 Ko` Windows `.exe`, SHA-256 `B2D1A295...`, `tmpfs`, `10.64.0.1`) for full parity with `/`.
4. **[P1] Fix `1.46:1` Contrast, `h1->h3` Skip, `16px` Tap Targets & Stale Cache-Busters (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/fr-index.html:41, 49-51, 248-252, 292, 387, 397, 441, 467, 666-678`
   - **Fix:** Update `span.text-gray-300` (`248-252`) to `text-gray-500`; add `min-h-[44px] inline-flex items-center` to `292`, `467`, and footer links (`666-678`); fix `h1 -> h2 -> h3` hierarchy; update `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
5. **[P2] Cut Redundant 4-City Bento POP Selector & Fix `"Activer maintenant"` Mental Model (`Effort: Low`, `Impact: Medium`)**
   - **Location:** `website/fr-index.html:277, 371, 376, 402-431, 718`
   - **Fix:** Replace Bento 1's 4 duplicate POP buttons (`402-431`) with a jump anchor to `#livePopTelemetrySection`; rewrite `"Activer maintenant"` (`376`) to `"Commander avec ce serveur (dès 2,99 €) →"` and disclose `14,99 €/mois` renewal on `277`.
