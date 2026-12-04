# Audit Report: `de` (`/de`)

## 1. Header Metadata
- **Slug:** `de`
- **URL Route:** `/de` (canonical `https://sweeprvpn.com/de`)
- **File Path:** `website/de-index.html` (919 lines) + shared `website/style.css`, `website/nav.js`, `website/pricing-config.js`
- **Category:** `core-marketing` (localized German homepage)
- **Overall Grade:** **D+** (Good German hero & bento phrasing, **but** drops all 3 verified-proof & architecture sections present on `/`, ships an English desktop nav & English footer, leaks GBP `£89.99`/`£164.97` and `20 bis 35 £` onto a EUR page, overwrites German speed labels with English `'Up to ... Mbps ✓'` in JS, and fails WCAG target-size & contrast checks)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D+**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C-**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **D+**
- **Viewport Status (`1440 / 768 / 390`):**
  - HTTP `200 OK`, Mineral Paper surface `rgb(251,250,247)`, `0px` horizontal overflow (`390`: `scrollWidth=390`, `768`: `753`, `1440`: `1425`), `0px` fixed-nav overlap (`navHeight=77/77/73`, `mainPaddingTop=96/112/112`).
  - **Live M2 Failures:** `headingSkips: ["h1->h3"]` (`387` `sr-only` `h2` before `397, 441` `h3`), `span.text-gray-300` `"|"` contrast **`1.46:1`** (`248, 250, 252`) across all 3 viewports, `390px` tap targets (`14` `<24px`, `17` `<44px`: `292` `"Alle Tarife & Festpreis-Garantie ansehen →"` `240x16px`, `467` `"Mein Tempo jetzt testen →"` `75.8x33px`, and all 13 English footer links `666-678` at `16px` height — note `FR`/`ES` links at `294` DO have `min-h-[48px] min-w-[48px]`, unlike English `index.html:343`), `1` overflowing table at `390px` (`535px` in `300px` parent, masked via `.edge-scroll-mask`), and `#navDropdownMenu` width `420px` at `768px` (`menuLeft: 333, menuRight: 753`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Pass (Product-Rooted Hero & Bento):** `website/de-index.html:267-271` (`Schnelles WireGuard VPN. WLAN auf klarem Deutsch.`) + `#heroInteractiveCard` (`298-379`, `CHACHA20-POLY1305`) + `#livePopTelemetrySection` (`540-645`) tie directly to SWEEPR's home Wi-Fi device translator and 8 bare-metal WireGuard nodes.
- **Fail (Commodity / Broken Locale Proof):**
  - `website/de-index.html:371, 718`: `"Sofort verbunden • Bereit für 4K-Streaming • WLAN- & TV-Schutz aktiv"` — generic `"Bereit für 4K-Streaming"` / `"4K-fähig"` (`408, 415, 422`) filler copied from English.
  - `website/de-index.html:71-149, 664-684`: Unlocalized English nav (`Features`, `Pricing`, `Compare & Guides` + 4 English tiles) and English footer (`ISP Solutions` ... `All rights reserved.`) shatter native German credibility immediately.

### Proof of Work Audit (Severe Parity Gap vs `/`)
- **Missing Entire 3 Proof/GEO Sections:** `website/de-index.html` terminates `<section id="features">` at line `660` (Suite Banner) right before `<footer>` (`664`). It **completely omits**:
  1. `#verified-ui-proof` (`index.html:697-757`: real Windows/Wi-Fi Radar/Speed Probe/Mobile WebP captures, `2026-11-25` US-East probe RTTs, and `Honest Limitations`).
  2. `#core-architecture-specs` (`index.html:760-767`: `740,112 B / ~723 KB` Windows Authenticode `.exe`, `~7.6 MB` macOS `.dmg`, `tmpfs`, `10.64.0.1` ACR DNS).
  3. `#homeToolsAndHubsStrip` (`index.html:770-814`: direct grid links to all 5 free diagnostic tools & 4 hubs).
- **Missing Download Trust & Canary Proof:** Zero `~723 KB` / `740,112 B` Windows client size or `Probe Verified: 2026-11-25` line anywhere in visible German body copy (only `~723 KB` in `<meta description>` `9` and `723KB` in JSON-LD `39`), zero SHA-256 checksum, zero `~18 MB` idle RAM proof, and zero visible `/warrant-canary` link in body or `<footer>` (`664-684`).

### Mechanism Over Adjectives
- Hero (`301`) displays `CHACHA20-POLY1305` and telemetry bar (`256`) displays `DNS 10.64.0.1 ACR-FILTER (65 DOMAINS)` — good, **but** because `#verified-ui-proof` and `#core-architecture-specs` are missing, there is zero explanation of `fq_codel`, `tmpfs`, or `UDP 51820 / 443` anywhere on `/de`.

### AI Clichés & Locale Bleed
- **JS Runtime English Overwrite (`841`):** `replayVpnSpeedBars()` overwrites `#vpnSpeedPeakLabel` (`"Bis zu 940 Mbit/s ✓"` `450`) 120ms after load with hardcoded English `'Up to ' + val + ' Mbps ✓'`!
- **Hardcoded English City Arguments (`308, 316, 324, 332, 403-424, 570-633`):** Clicking any POP button or table row calls `selectHeroServer('United Kingdom · London', ...)` / `'Germany · Frankfurt'` / `'Japan · Tokyo'` — overwriting the initial German `"Vereinigtes Königreich · London"` (`354`) with English strings!
- **English Metadata & JSON-LD (`29, 39`):** `<meta property="og:image:alt">` (`29`) is English (`"SWEEPR VPN 30-second Home Wi-Fi and Speed Scanner"`), and JSON-LD `Offer.name` strings (`39`) remain English (`"Annual Price-Lock Plan (Save 50%)"`).

### Cross-Page / Canonical Truth Inconsistencies (`protected-registry.json`)
1. **GBP Currency Bleed on EUR Page (`443, 651, 657`):**
   - Line `443` writes `"20 bis 35 £ (ca. 25 bis 40 €)"` (putting British Pounds first on the German `/de` page), while `459` uses `"35 € belegen"`.
   - Lines `651, 657` hardcode **`£89.99/Jahr`** and **`£164.97/Jahr`** in `"Sweepr Komplett-Sicherheitspaket"`, directly contradicting JSON-LD (`39`: `104.99 EUR` / `194.97 EUR`) and `protected-registry.json` (`#212`: `/de defaults to EUR`)!
2. **Hero Price Missing Annual Lock (`277` vs `9`):** `<meta description>` (`9`) promises `"89,99 €/Jahr Preisgarantie"`, yet the visible hero (`266-295`) only mentions `"ab 2,99 €"` (`277`) without stating `89,99 €/Jahr` or `14,99 €/Monat` renewal rate.
3. **JSON-LD iOS Qualification (`39` vs `280`):** Line `280` properly marks iOS as `App Store Vorab`, whereas JSON-LD (`39`) lists `"iOS"` unqualified.
4. **Stale Asset Cache-Busters (`41, 49-51`):** Loads `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| ID | Principle | Verdict | Exact Evidence & Line References |
|---|---|---|---|
| **B1** | Front-load information / Inverted Pyramid & F-pattern | **Needs Work** | H1 (`267`) and CTAs (`273-277`) are clear above the fold, **but** the annual `89,99 €/Jahr` price lock from `<meta description>` (`9`) is absent from hero copy (`269-278`), and all 3 proof sections are missing below the fold. |
| **B2** | Scannability | **Needs Work** | Bento cards (`391-536`) scan well, **but** `292` (`Alle Tarife...`) and `666-678` (13 flat footer links) are `16px` tall; `270` (`44` words) wraps as a dense block. |
| **B3** | Plain everyday language for networking jargon | **Pass** | Good German localization of technical terms in body (`"Statt kryptischer MAC-Adressen"` `483`, `"Kurz erklärt"` `548`), **except** English `"65 DOMAINS"` (`256`) and `"Peers"` (`565`) remain unadapted. |
| **B4** | Action-oriented labels | **Needs Work** | `"Kostenloser Download"` (`274`) is passive noun-phrasing; `"Jetzt aktivieren"` (`376`) inside `#heroInteractiveCard` routes to `/order?plan=monthly&offer=intro`, confusing users expecting a live tunnel toggle. |
| **B5** | User outcomes over features | **Pass** | Hero (`270`) and Bento 2–4 (`441-535`) frame evening throttling, unknown Wi-Fi devices, Airbnb camera checks, and kids' bedtime pauses in natural German outcomes. |
| **B6** | Progressive disclosure | **Needs Work** | Because `#verified-ui-proof` and `#core-architecture-specs` were dropped after line `660`, skeptical German DACH buyers have zero technical architecture or probe proof to expand or inspect. |
| **B7** | Helpful microcopy at friction points | **Fail** | No renewal rate (`14,99 €/Monat` after Month 1) next to `ab 2,99 €` (`277`) or `"Jetzt aktivieren"` (`376`); no Authenticode/SHA-256 reassurance near `"Kostenloser Download"` (`274`). |
| **B8** | Consistent voice / locale tone | **Fail** | Severe bilingual fracture: formal `"Sie"` in German body (`270, 399, 483`) clashes with **English** desktop nav (`71-149`), **English** footer (`664-684`), **English** JS speed counter (`841`: `'Up to 940 Mbps ✓'`), **English** `selectHeroServer` city strings (`308-332`), and **GBP** `£89.99`/`£164.97` (`651, 657`) + `20 bis 35 £` (`443`). |
| **B9** | Conversational "you/your" framing | **Pass** | Consistent respectful German `"Sie/Ihr"` across `270, 399, 443, 483, 519`, though `466` (`"gegenüber Ihrem gebuchten Tarif"`) and `71-149` English nav break immersion. |
| **B10** | Eliminate redundancy | **Fail** | Same 4 POPs repeated 3 times (`305-338`, `402-431`, `570-641`); `277` and `375` both route to `/order?plan=monthly&offer=intro`; `651` and `657` repeat `£89.99/Jahr`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

### Visual Craft, Tufte Data-Ink & AI Tells
- Shares `/` Mineral Paper palette and `.rack-card` / `.rack-bento-grid` precision, **but**:
  1. `span.text-gray-300` `"|"` dividers (`248, 250, 252`) fail WCAG AA at **`1.46:1`**.
  2. Line `648` (`bg-[#111315] text-white` dark Suite Banner with `bg-amber-400`) clashes visually with Mineral Paper AND displays wrong GBP prices (`£89.99`/`£164.97`).
  3. Line `841` JS animation flashes `'Up to 940 Mbps ✓'` over German `"Bis zu 940 Mbit/s ✓"` (`450`) 120ms after load — an immediately noticeable runtime polish defect.
  4. Line `267` uses `<span class="sm:whitespace-nowrap">` (`h1` `60px` on `768px/1440px`), which fits at `768px` (`0px` overflow) but leaves `de-index.html` using a larger `60px` H1 than `index.html:318` (`48px`).

### Mandatory "What to Delete / Cut" List
1. **Cut the duplicate 4-city Bento POP selector (`website/de-index.html:402-431`):** Already present in Hero (`305-338`) and Table (`570-641`).
2. **Delete English strings in `nav` (`71-149`), `footer` (`664-684`), `og:image:alt` (`29`), `selectHeroServer` (`308-332, 403-424, 570-633`), and `replayVpnSpeedBars` (`841`):** Replace `'Up to ' + val + ' Mbps ✓'` with `'Bis zu ' + val + ' Mbit/s ✓'`.
3. **Delete GBP leaks (`443` `"20 bis 35 £"`, `651, 657` `"£89.99/Jahr"` / `"£164.97/Jahr"`):** Align `651, 657` to canonical `104,99 €/Jahr` / `194,97 €/Jahr` (matching JSON-LD `39`) and `443` to EUR-only `"25 bis 40 €"`.
4. **Cut `"Bereit für 4K-Streaming"` / `"4K-fähig"` filler (`371, 408, 415, 422, 718`):** Replace with verifiable WireGuard/DNS mechanism labels.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UX Law / Principle | Verdict | Line-Referenced Evidence |
|---|---|---|---|---|
| 1 | Perception & Grouping | Aesthetic-Usability Effect | **Needs Work** | Mineral Paper rack design looks crisp, but mixed German/English nav & footer (`71-149, 664-684`) and JS English flip (`841`) undermine polish. |
| 2 | Perception & Grouping | Common Region | **Pass** | `.rack-card` and `.rack-bento-grid` (`298, 359, 391, 540`) frame related telemetry cleanly. |
| 3 | Perception & Grouping | Proximity | **Needs Work** | Hero `292` (`16px` tall) and footer links (`666-678`, `16px` tall) lack vertical hit-area breathing room. |
| 4 | Perception & Grouping | Prägnanz (Simplicity) | **Needs Work** | 3 duplicate POP selectors (`305, 402, 570`) add avoidable repetition. |
| 5 | Perception & Grouping | Similarity | **Fail** | English nav (`71-149`) & dark `#111315` Suite Banner (`648`) clash with the German Mineral Paper body. |
| 6 | Perception & Grouping | Uniform Connectedness | **Pass** | POP selection highlights table rows and updates `#heroRouteTelemetryBar` (`249-253`). |
| 7 | Perception & Grouping | Von Restorff Effect | **Pass** | Primary `.btn-go` CTAs (`186, 273, 375`) stand out distinctly. |
| 8 | Memory & Decisions | Choice Overload | **Needs Work** | 3 hero CTAs (`273, 277, 375`) + Google Play (`281`) + 4 POP pills + 4 bento POP buttons compete above/near the fold. |
| 9 | Memory & Decisions | Chunking | **Pass** | 4 bento cards + 8-row POP matrix chunk information cleanly. |
| 10 | Memory & Decisions | Cognitive Bias (Anchoring / Trust) | **Fail** | `£89.99` GBP on a German page (`651, 657`) and `'Up to 940 Mbps ✓'` English JS overwrite (`841`) trigger distrust; hero omits `89,99 €/Jahr` annual anchor. |
| 11 | Memory & Decisions | Cognitive Load | **Needs Work** | Code-switching between German body (`270`), English nav (`71-149`), English server names (`308`), and GBP (`651`) increases cognitive friction. |
| 12 | Memory & Decisions | Flow | **Needs Work** | Clicking `"Jetzt aktivieren"` (`376`) drops users onto an English-default `/order` flow unless currency/lang state carries over cleanly. |
| 13 | Memory & Decisions | Goal-Gradient Effect | **Needs Work** | Missing step progress or clear pre-download onboarding cues (`Lizenzschlüssel -> QR / Router-.conf`). |
| 14 | Memory & Decisions | Hick's Law | **Needs Work** | Duplicate POP selectors (`305, 402, 570`) and 4 hero actions slow initial selection. |
| 15 | Memory & Decisions | Mental Model | **Fail** | `#heroInteractiveCard` (`298-379`) looks like a live German tunnel switch (`"Jetzt aktivieren"` `376`) but navigates to `/order`; clicking a server switches `"Vereinigtes Königreich"` (`354`) to English `"United Kingdom · London"` (`308`). |
| 16 | Memory & Decisions | Miller's Law | **Pass** | 4 hero POPs (`305-338`) and 4 bento cards (`391-536`) stay well within `7±2`. |
| 17 | Memory & Decisions | Peak-End Rule | **Fail** | Page ends on GBP `£89.99/Jahr` (`651, 657`) and an all-English footer (`664-684`) with zero `/warrant-canary` or German proof summary (`#verified-ui-proof` omitted). |
| 18 | Memory & Decisions | Selective Attention | **Pass** | Emerald `.btn-go` and `WG-KERNEL AKTIV` pill (`244`) anchor attention. |
| 19 | Memory & Decisions | Serial Position Effect | **Needs Work** | Strongest proof (`~723 KB` Windows build, screenshots, probe baseline, Warrant Canary) is completely missing from `/de`. |
| 20 | Memory & Decisions | Working Memory | **Needs Work** | `ab 2,99 €` (`277`) doesn't state the `14,99 €/Monat` renewal rate; hero omits `89,99 €/Jahr` (`9`). |
| 21 | Memory & Decisions | Zeigarnik Effect | **Needs Work** | `"Live-Check"` (`253, 366`) remains unresolved if `/api/proof/live-stats` fails or isn't fetched. |
| 22 | System & Design | Doherty Threshold | **Pass** | Lightweight static HTML paints immediately with `180ms` bar animation (`836`). |
| 23 | System & Design | Fitts's Law | **Fail** | M2 `390px`: **`14` targets `<24px` and `17` `<44px`** (`292` `Alle Tarife...` `240x16px`, `467` `Mein Tempo...` `75.8x33px`, 13 footer links `16px` tall). |
| 24 | System & Design | Jakob's Law | **Needs Work** | Nav/footer language breaks expectation on a `/de` route (`71-149, 664-684`); mobile drawer (`197-238`) IS German while desktop nav (`71-149`) IS English! |
| 25 | System & Design | Occam's Razor | **Needs Work** | 3 POP selectors (`305, 402, 570`) and dual `/order?plan=monthly&offer=intro` links (`277, 375`). |
| 26 | System & Design | Paradox of the Active User | **Needs Work** | Users wanting proof (`#verified-ui-proof` screenshots + specs) find nothing below the POP table except a GBP Suite banner. |
| 27 | System & Design | Pareto Principle (80/20) | **Pass** | Core value props (WireGuard speed, ISP throttling, Wi-Fi scanner, Smart-TV ACR) sit in the top 60% of `/de`. |
| 28 | System & Design | Parkinson's Law | **Pass** | Direct `/download` and `/order` CTAs avoid multi-step clutter. |
| 29 | System & Design | Postel's Law | **Needs Work** | Mobile OS script (`851-881`) localizes Android/iOS labels (`861`), **but** `nav.js:739` overwrites iOS `#osDownloadText` back to English `'Install Now'`, and desktop Mac/Linux labels aren't localized inside `874-879`! |
| 30 | System & Design | Tesler's Law | **Pass** | WireGuard configuration, `10.64.0.1` ACR filtering, and `51820/443` routing are abstracted into simple toggles. |
| 31 | Interaction / Conversion | Information Scent | **Fail** | English nav links (`71-149`) point to English `/vs/totalvpn`, `/alternatives/totalvpn`, `/tools/isp-throttling-test` without noting language; `"Jetzt aktivieren"` (`376`) hides checkout intent. |
| 32 | Interaction / Conversion | Visibility of System Status | **Fail** | `replayVpnSpeedBars` (`841`) overwrites German `"Bis zu 940 Mbit/s ✓"` (`450`) with English `'Up to 940 Mbps ✓'`; `selectHeroServer` (`713-720`) overwrites German city names with English arguments. |
| 33 | Interaction / Conversion | Error Prevention | **Needs Work** | `292` & `666-678` `16px`-tall links invite mobile tap misses; `nav.js` drawer resize lock affects `/de`. |
| 34 | Interaction / Conversion | Fogg Behavior Model | **Needs Work** | Motivation is clear, **Ability/Trust** drops due to GBP currency leaks (`443, 651, 657`), English UI bleed, and omitted `#verified-ui-proof` / SHA-256 evidence. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **Lifecycle Alignment (Stages 1–6):** Covers Discovery (`260-645`) and Trial CTA (`277, 375`), **but** omits all Stage 1 proof screenshots/specs (`#verified-ui-proof`, `#core-architecture-specs`) and omits Stage 5 Warrant Canary / legal German links.
- **Time to Value & Support Handoffs:** Desktop `<footer>` (`664-684`) omits `/support` and `/warrant-canary` completely; mobile drawer (`234`) has `Hilfe & Support`.
- **Lifecycle Messaging Alignment:** `<meta description>` (`9`) promotes `89,99 €/Jahr Preisgarantie`, hero promotes `ab 2,99 €` (`277`), and Suite Banner (`651, 657`) contradicts both in **`£89.99/Jahr`** (`GBP`!) while JSON-LD (`39`) states `104.99 EUR`.
- **OS Edge States (`851-881` + `nav.js:739`):** Line `280` accurately marks iOS as `App Store Vorab` (good!), **however** `nav.js:739` overwrites `#osDownloadText` to English `'Install Now'` on iOS, overriding line `861`'s German `'iOS DNS-Profil (.mobileconfig)'`! Also `874-879` leaves desktop Mac/Linux text as `"Kostenloser Download"` without `.dmg` or Linux guidance.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow; `#livePopTelemetryTable` (`557`) overflows `535px` inside `300px` at `390px` (masked with `.edge-scroll-mask`). `14` targets `<24px` (`292, 666-678`).
- **Privacy / Legal Irony:** Entity is canonical `SWEEPR VPN (UK Sole Trader)` (`39, 683`), GA4 disclosed in `/privacy`, **but** `/de` omits `/warrant-canary` and leaves all legal footer links in English (`Privacy Policy`, `Refund Policy`, `Terms of Service`).
- **SEO / WCAG 2.2 AA:** `h1->h3` skip (`387->397`), `span.text-gray-300` `1.46:1` (`248-252`), `14` `<24px` tap targets (`390px`), stale `?v=` cache-busters (`41, 49-51`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Desktop Navigation & Footer Localization (`website/de-index.html:71-149, 664-684`)
- **Before (`website/de-index.html:71-77, 666-683`):**
  > Nav: `Features` | `Pricing` | `Compare & Guides` (`SWEEPR VPN vs Total VPN`, `Total VPN Alternatives`, `Free IP, DNS & WebRTC Leak Test`, `Free Speed Slowdown Checker`)
  > Footer: `ISP Solutions` | `Router Setup` | `Privacy Guides` | `VPN Comparisons` | `Pricing` | `Download` | `Leak Test` | `ISP Speed Test` | `Technical FAQ` | `Brand Fact Sheet` | `Privacy Policy` | `Refund Policy` | `Terms of Service` | `All rights reserved.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Translate every nav item, dropdown card, footer link, `og:image:alt` (`29`), and copyright line into crisp, natural German matching `#mobileNavDrawer` (`200-235`).
  - *Round 2 (Critique — Pillar B8, B3, E):* Ensure `/de/pricing` and `/de/tools/leak-test` point to German URLs, mark English-only hubs `(EN)` subtly only where the target route isn't localized yet (or keep clean German labels with clear scent), and add `Support` + `Warrant Canary (Transparenzbericht)` to footer.
  - *Round 3 (Refine):* Idiomatic DACH terminology (`Funktionen`, `Preise`, `Vergleiche & Ratgeber`, `Datenschutz`, `Widerruf & Erstattung`, `AGB`).
- **Final Iterated Rewrite:**
  > Nav: `Funktionen` | `Preise` | `Vergleiche & Ratgeber` (`SWEEPR vs. Total VPN`, `Total-VPN-Alternativen`, `IP-, DNS- & WebRTC-Leak-Test`, `Anbieter-Drosselungstest`) | `Anmelden` | `SWEEPR VPN laden`
  > Footer: `Anbieter-Lösungen` | `Router-Einrichtung` | `Datenschutz-Ratgeber` | `VPN-Vergleiche` | `Preise` | `Download` | `Leak-Test` | `Tempo-Test` | `Technik-FAQ` | `Warrant Canary` | `Support` | `Datenschutz` | `Erstattung` | `AGB` · `© 2026 SWEEPR VPN (UK Sole Trader). Alle Rechte vorbehalten.`
  > `og:image:alt` (`29`): `SWEEPR VPN: 30-Sekunden-Heim-WLAN-Scanner & Tempo-Test`

### Item 2: Hero Price Transparency & Widget CTA (`website/de-index.html:274, 277, 371, 376, 718`)
- **Before (`website/de-index.html:274, 277, 371, 376`):**
  > `Kostenloser Download` / `Oder 3-Geräte-Pro ab 2,99 € freischalten →`
  > `Sofort verbunden • Bereit für 4K-Streaming • WLAN- & TV-Schutz aktiv` / `Jetzt aktivieren`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Surface the `89,99 €/Jahr` flat price lock alongside `2,99 €` Month-1 intro (`14,99 €/Monat` renewal), replace `"Jetzt aktivieren"` with checkout-explicit German (`"Server-Tarif wählen — 2,99 € im 1. Monat"`), and replace `"Bereit für 4K-Streaming"` with protocol facts (`UDP 51820 / 443 • 10.64.0.1 ACR-DNS`).
  - *Round 2 (Critique — Pillar A, B4, B7, Mental Model):* Keep button compact so it doesn't wrap awkwardly inside `max-w-sm` (`375`), while removing widget-switch ambiguity.
  - *Round 3 (Refine):* Clean, verb-first German microcopy.
- **Final Iterated Rewrite:**
  > Primary Download CTA: `Windows/Mac/Android laden (~723 KB)` *(OS-adapted)*
  > Secondary CTA: `Pro für 3 Geräte testen: 2,99 € im 1. Monat (danach 14,99 €/Mo. oder 89,99 €/Jahr fest) →`
  > Widget Meta (`371, 718`): `UDP 51820 / Alt 443 • 10.64.0.1 ACR-DNS • RAM-only (tmpfs)`
  > Widget CTA (`376`): `Gewählten Knoten buchen (ab 2,99 €) →`

### Item 3: ISP Card & Suite Bundle Currency Bleed (`website/de-index.html:443, 651, 657`) + JS Speed Label (`841`)
- **Before (`website/de-index.html:443, 651, 657, 841`):**
  > `...um 20 bis 35 £ (ca. 25 bis 40 €) Monatsgutschrift einzufordern.`
  > `Sweepr Komplett-Sicherheitspaket — £89.99/Jahr £164.97/Jahr` / `Alle 3 Apps im Paket (£89.99/Jahr) →`
  > JS (`841`): `'Up to ' + val + ' Mbps ✓'`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Purge all `£` GBP artifacts from `/de` (`443` -> EUR-only, `651/657` -> `104,99 €/Jahr` vs `194,97 €/Jahr` matching JSON-LD `39`), and fix `841` JS string to German.
  - *Round 2 (Critique — Pillar A Honesty, B8):* Don't guarantee ISP bill credits in Germany (BNetzA/TK-Transparenzverordnung relies on documented speed logs); frame around verifiable speed-drop logs (`"Tempoeinbrüche dokumentieren"`).
  - *Round 3 (Refine):* Native German phrasing + exact EUR formatting (`Komma` decimal).
- **Final Iterated Rewrite:**
  > ISP Body (`443`): `Verhindert, dass Ihr Internetanbieter abends Video-Streams und Online-Games drosselt, und protokolliert nachweisbare Tempoeinbrüche als Nachweis gegenüber Ihrem Anbieter.`
  > Suite Heading (`651`): `Sweepr Komplett-Sicherheitspaket — 104,99 €/Jahr (statt 194,97 €/Jahr)`
  > Suite CTA (`657`): `Alle 3 Apps im Paket (104,99 €/Jahr) →`
  > JS (`841`): `'Bis zu ' + val + ' Mbit/s ✓'` *(plus localized German `selectHeroServer` city strings in `308-332, 403-424, 570-633`)*

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #212]` — Purging `£89.99/Jahr`, `£164.97/Jahr`, and `20 bis 35 £` (`443, 651, 657`) in favor of `104,99 €/Jahr` / `194,97 €/Jahr` directly enforces `#212` (`/de defaults to EUR`) and reconciles visible copy with `/de`'s own JSON-LD (`39`).
- `[TRIBUNAL_CANDIDATE: #238/#250]` — Porting `#verified-ui-proof` and `#core-architecture-specs` in German to `de-index.html` must maintain `<30%` 5-gram Dice uniqueness (`#207`) across locale pages (trivial since language is German) and respect `#250` WCAG AA (`>=4.5:1` contrast, `>=48x48px` tap targets) and zero fabricated `iperf3` claims (`#212`).

---

## 9. Actionable Fixes

1. **[P0] Fix GBP Currency Leaks (`£89.99`, `£164.97`, `20–35 £`) & JS English Overwrite (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/de-index.html:443, 651, 657, 841`
   - **Fix:** Replace `£89.99/Jahr` / `£164.97/Jahr` (`651, 657`) with `104,99 €/Jahr` / `194,97 €/Jahr` (with `data-price` fallback); change `443` to EUR-only; change `841` `'Up to ' + val + ' Mbps ✓'` to `'Bis zu ' + val + ' Mbit/s ✓'`.
2. **[P1] Localize Desktop Nav, Footer, `og:image:alt`, and `selectHeroServer` Cities (`Effort: Medium`, `Impact: High`)**
   - **Location:** `website/de-index.html:29, 71-149, 308-332, 403-424, 570-633, 664-684` + `website/nav.js:739`
   - **Fix:** Translate all desktop nav/dropdown/footer links into German, add `/warrant-canary` and `/support` to footer, localize `selectHeroServer('Vereinigtes Königreich · London', ...)` arguments, and fix `nav.js:739` so iOS `#osDownloadText` respects `document.documentElement.lang === 'de'` (`'iOS DNS-Profil (.mobileconfig)'`).
3. **[P1] Port `#verified-ui-proof` & `#core-architecture-specs` in German (`Effort: Medium`, `Impact: High`)**
   - **Location:** `website/de-index.html:647` (insert before Suite Banner)
   - **Fix:** Add localized German `#verified-ui-proof` (4 screenshots, `2026-11-25` probes, Honest Limitations) and `#core-architecture-specs` (`740,112 B / ~723 KB` Windows `.exe`, SHA-256 `B2D1A295...`, `tmpfs`, `10.64.0.1`) so `/de` achieves full proof parity with `/`.
4. **[P1] Fix `1.46:1` Contrast, `h1->h3` Skip, `16px` Tap Targets & Stale Cache-Busters (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/de-index.html:41, 49-51, 248-252, 292, 387, 397, 441, 467, 666-678`
   - **Fix:** Change `span.text-gray-300` (`248-252`) to `text-gray-500`; add `min-h-[44px] inline-flex items-center` to `292`, `467`, and footer links (`666-678`); fix `h1 -> h2 -> h3` heading order; update `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
5. **[P2] Cut Duplicate 4-City Bento POP Grid & Fix `"Jetzt aktivieren"` Mental Model (`Effort: Low`, `Impact: Medium`)**
   - **Location:** `website/de-index.html:277, 371, 376, 402-431, 718`
   - **Fix:** Replace Bento 1's 4 duplicate POP buttons (`402-431`) with a jump link to `#livePopTelemetrySection`; rewrite `"Jetzt aktivieren"` (`376`) to `"Gewählten Knoten buchen (ab 2,99 €) →"` and disclose `14,99 €/Monat` renewal on `277`.
