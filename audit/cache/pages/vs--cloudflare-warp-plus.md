# Audit Report: `vs--cloudflare-warp-plus` (`/vs/cloudflare-warp-plus`)

## 1. Header Metadata

- **Slug:** `vs--cloudflare-warp-plus`
- **URL Route:** `/vs/cloudflare-warp-plus` (`https://sweeprvpn.com/vs/cloudflare-warp-plus`)
- **File Path:** `website/vs/cloudflare-warp-plus.html` (`343` lines)
- **Category:** `landing-seo`
- **Template Architecture:** `inline-dark` (inline `<style>` at lines `26-82`; omits `tailwind.min.css`, `style.css`, `pricing-config.js`, and `#currencySelectorMount`; loads `/nav.js?v=e9ff01fc` at line `306`)
- **Overall Grade:** **D** (Strict Rubric: *Credibility-Harming / High Friction* — contains an internal price math contradiction, an unverified/non-existent `.conf` endpoint hostname `lon01.wg.sweeprvpn.com`, and live human-browser UI breakages on `<pre>` copy buttons and `#mobileInstallHelperSheet`)
- **Pillar Grades:** `A: D` | `B: C` | `C: D` | `D: C` | `E: D`
- **Viewport Status (Live M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **`1440×900` (Desktop):** `HTTP 200`, `scrollWidth: 1425px` (`overflowPx: -15`, `0px` horizontal overflow), `header` sticky (`77px` tall, `main` `padding-top: 42px`, `overlapPx: 0`), `maxCharsPerLine: 119ch` (`median: 92ch`, `7` prose blocks `>75ch`), `contrast min: 5.7:1` (`0` failures), `tapTargets <24px: 2` / `<44px: 7`, `table: 978/980px` (`withoutMaskCount: 1`).
  - **`768×1024` (Tablet):** `HTTP 200`, `scrollWidth: 753px` (`overflowPx: -15`), `header` sticky wraps to `160.6px` tall (`overlapPx: 0`), `maxCharsPerLine: 92ch` (`median: 73ch`, `4` prose blocks `>75ch`), `contrast min: 5.7:1` (`0` failures), `tapTargets <24px: 2` / `<44px: 7`, `table: 711/713px` (`withoutMaskCount: 1`).
  - **`390×844` (Mobile):** `HTTP 200`, `scrollWidth: 390px` (`overflowPx: 0`), `header` sticky (`77px` tall, `overlapPx: 0`), `maxCharsPerLine: 46ch` (`median: 37ch`, `0` blocks `>75ch`), `contrast min: 5.7:1` (`0` failures), `tapTargets <24px: 1` (`a` `"Verified via Cryptographic War..."` `277.3×22px` at line `140`) / `<44px: 3` (`a.brand` `116.2×30.9px` at `104`, canary link `22px` at `140`, `#direct-answer` link `293.3×40.6px` at `146`; plus inline `<footer>` links at `291-303`), `table: 354px` vs `350px` parent (`overflowsParent: true`, `hasEdgeScrollMask: false`, `withoutMaskCount: 1`).
  - **Human-UA Runtime Bugs (M2):** `nav.js:173-199` injects an unstyled `<button class="copy-spring-btn sweepr-pre-copy">` below `<pre>` (line `212`) with both `.icon-copy` and `.icon-check` SVGs simultaneously visible (`39×39px` each) because `style.css` is absent; mobile human UAs trigger `nav.js:652` `#mobileInstallHelperSheet`, which lacks Tailwind CSS and renders `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:**
  - **Passes on Competitor Framing:** Lines `138-208` and `242-244` specifically dissect Cloudflare WARP+'s real architectural boundaries (`Argo anycast`, `BoringTun`, `MASQUE HTTP/3`, lack of city pinning, Zero Trust posture focus, `1.1.1.2` DNS vs local LAN visibility). Swapping "Cloudflare WARP+" for "NordVPN" would break those sections immediately.
  - **Fails on Middle/Closing Value Pitch & Headlines:** Section headings (`line 184` `"Protocol & Topology Comparison: Anycast WARP+ vs Kernel WireGuard"`, `line 203` `"Why Edge Acceleration Is Not a Drop-In Replacement for Full Tunnel Control"`, `line 224` `"Price-Locked Plans vs App-Store Monthly Billing"`) and the 3-card pricing block (`lines 226-239`) read like generic pSEO template copy, while `<dl>` (`149-153`), `.grid-3` (`166-182`), and `<table>` (`185-201`) repeat the exact same three claims verbatim.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Includes a WireGuard `.conf` block (`lines 212-222`) illustrating client-side key generation, `10.64.0.1` in-tunnel DNS, and `MTU = 1412`, plus exact binary byte size (`740,112 B (~723 KB)` at line `152`) and the 8 POP codes (`UK-LON-01` to `JP-TYO-01` at line `175`).
  - **Critical Gaps:** (1) Line `220` uses a **fabricated/non-existent hostname** `Endpoint = lon01.wg.sweeprvpn.com:51820` (`server.mjs` has zero references; canonical `UK-LON-01` endpoint IP is `78.141.205.68` per `protected-registry.json:2533`) without labeling it as an example; (2) No Windows `.exe` SHA-256 checksum (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`); (3) No live `/api/proof/live-stats` POP latency widget or real `wg show` handshake capture; (4) Zero Google Play (`com.sweepr.vpn`) or Microsoft Store (`XPFPBXXLLG7604`) links.
- **Mechanism Over Adjectives:** Good specificity on `Argo anycast`, `BoringTun`, `MASQUE HTTP/3`, `UDP 51820 / alt UDP 443`, `ARP/mDNS`, and `tmpfs` (`lines 194, 198, 229`), though it drops `fq_codel` AQM and `tcpmss 1340`, and fails to explain *what* `MASQUE`, `BoringTun`, or `tmpfs` actually mean to the user.
- **Opinionated POV:** Moderately opinionated (correctly distinguishes edge transit acceleration from deterministic city-pinned VPN tunneling), but softens its edge with repetitive feature summaries (`149-182`).
- **AI Clichés & Formatting Tells:** `3` em-dashes (`lines 17, 195, 229`), repetitive triads (`149-153`, `166-182`, `226-239`), and generic templated subheads (`"Related Technical Guides: Edge Proxies & Routers"` at `246` with 21 links).
- **Cross-Page & Product Truth Inconsistencies:**
  1. **Internal Price Math Contradiction (`lines 7, 13, 21, 98, 199, 225`):** Meta description (`lines 7, 13, 21, 98`) states `£48.00/yr ($4.99/mo)`, and table row `line 199` states `£4.99/mo ($4.99/mo, ~£48/yr via app stores)`. `£4.99 × 12 = £59.88/yr`, NOT `£48.00/yr` (likely an unverified GBP/USD conversion conflated with `$4.99 × 12 = $59.88` or `~£48` USD-to-GBP conversion without stating `$59.88/yr`).
  2. **Non-Existent `.conf` Endpoint (`line 220`):** `Endpoint = lon01.wg.sweeprvpn.com:51820` does not exist in `website/server.mjs` or `protected-registry.json` (`UK-LON-01` IP is `78.141.205.68`).
  3. **GBP-Locked Pricing / Missing Multi-Currency (`lines 144, 152, 158, 199, 228-238, 282`):** Omits `pricing-config.js` and `#currencySelectorMount`; zero `[data-price]` spans exist, locking US/EU/CA/AU/CH/JP visitors into GBP (while manually pasting USD/EUR only inside cards at `lines 229, 233`).
  4. **JSON-LD `iOS` Pre-Launch Nuance (`line 25`):** `SoftwareApplication.operatingSystem` lists `iOS` without noting native Apple App Store is pre-launch / not yet live (`#220/#240`).
  5. **Canonical Truth Verified:** `~723 KB` (`740,112 B`) Windows C#/WebView2 (`152, 197`), `~7.6 MB` macOS (`158, 197`), `3` client slots + unlimited router (`199, 229`), `8` POPs (`175`), `£74.99/yr`, `£48.99/6mo`, `£1.99` 1st mo / `£12.49/mo`, `+£14.99/yr` add-on (`228-237`), `SWEEPR VPN (UK Sole Trader)` (`98, 140, 289`). Zero AmneziaWG, TCP 443, live Monero, or streaming-bypass claims.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Verdict | Page-Specific Evidence (`website/vs/cloudflare-warp-plus.html`) |
|---|---|---|
| **B1. Front-Load Information (Inverted Pyramid & F-Pattern)** | **Needs Work** | `#direct-answer` (`142-148`) summarizes the core gap well, but the user then hits three redundant summary layers (`<dl>` `149-153`, `.cta-strip` `155-164`, `.grid-3` `166-182`) before reaching the comparison table (`185`) or sample `.conf` (`212`). |
| **B2. Scannability** | **Needs Work** | Table (`185-201`) and `.conf` (`212-222`) scan well on desktop, but numbered list paragraphs (`204-208`) are dense 3–4 line blocks running up to `119ch` wide, and the 21-item `<ul>` at `248-270` is an unscannable wall of links. |
| **B3. Plain Everyday Language for Networking Jargon** | **Fail** | Drops unexplained acronyms in hero, `#direct-answer`, and body: `anycast` (`141, 144, 150, 169`), `BoringTun` (`141, 144, 151, 194`), `MASQUE HTTP/3` (`141, 144, 151, 194`), `BGP anycast` (`242`), `ARP/mDNS/OUI` (`198, 244`), `SSH allowlists` (`242`), `tmpfs` (`229`), and `ACR` (`141, 144, 198, 207`) with zero 1-line plain-English glosses. |
| **B4. Action-Oriented Labels** | **Needs Work** | Nav CTA `"Download (~723 KB)"` (`110`), `"Grab Free LAN Scanner"` (`161`), and `"Run Free Leak Check →"` (`281`) are concrete, whereas `"Compare Locked Tiers"` (`162`) and `"Compare Plans"`-style generic labels (`246` `"Related Technical Guides"`) are passive. |
| **B5. User Outcomes Over Features** | **Needs Work** | Lines `196, 198, 205-207` focus on technical mechanisms (`"routes via Argo anycast"`, `"BoringTun/MASQUE"`, `"ARP/mDNS Wi-Fi radar"`) rather than concrete buyer outcomes (e.g., pinning a London IP so banking/SSH allowlists never break, or spotting a rogue camera on home Wi-Fi). |
| **B6. Progressive Disclosure** | **Needs Work** | Dumps every layer upfront — hero lead (`141`), `#direct-answer` (`144`), `<dl>` (`149-153`), `.cta-strip` (`155-164`), `.grid-3` (`166-182`), table (`185-201`), 3-point list (`204-208`), `.conf` (`212-222`), 3 pricing cards (`226-239`), 3 FAQs (`241-244`), 21 related links (`246-271`), `<aside>` (`273-285`) — with zero collapsible details or step hierarchy. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Misses critical trust/friction microcopy: no Microsoft Authenticode/SmartScreen note near `/download` (`110, 161`), no SHA-256 verification hash next to `~723 KB`, no note explaining that `lon01.wg.sweeprvpn.com` (`220`) is illustrative (or replacing it with real POP hostname/IP), and no clear 1-click portal cancellation + GBP/USD renewal clarity on `/pricing` links (`162, 282`). |
| **B8. Consistent Voice & Context-Adapted Tone** | **Needs Work** | Mixes crisp systems-engineering prose (`212-222`) with promo-style CTAs (`"Grab Free LAN Scanner"` at `161`) and inconsistent competitor pricing copy (`£48.00/yr` in meta `7` vs `£4.99/mo (~£48/yr)` in table `199` vs `£4.99/month` in `225`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Speaks mostly in third person (`"SWEEPR lets users pick..."` at `150`, `"a UK fiber subscriber cannot choose..."` at `205`) until FAQ (`242-244`). |
| **B10. Eliminate Redundancy** | **Fail** | Severe structural duplication: the exact 3 points (City Selection vs Anycast, `.conf` Export vs BoringTun, `~723 KB` vs `~115 MB`) appear in `#direct-answer` (`144`), `<dl>` (`149-153`), `.grid-3` (`166-182`), and `<table>` (`185-201`). Pricing (`£74.99/yr`, `£48.99/6mo`, `£1.99`) is repeated 4 times (`144, 152, 158, 199, 228-238, 282`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Low-to-moderate. The `.grid-3` stat boxes (`166-182`) add 3 bordered dark cards with large emerald titles (`Argo Anycast`, `Pin Any Core City`, `Raw .conf Export`) that convey zero new information beyond the `<dl>` spec strip directly above them (`149-153`) and the table directly below (`185-201`).
- **AI Template Tells & Visual Craft:**
  - Inline-dark `<style>` (`26-82`) uses generic dark-mode slate/emerald cards (`--bg:#070b14`, `--card:#0f172a`, `--accent:#10b981`) inconsistent with the main site's light Mineral Paper (`#faf9f5`) Tailwind + `style.css` design system.
  - **Live M2 Tablet Header Bloat (`768×1024`):** `.nav` (`line 32`) wraps at `768px` (`navH: 160.6px`), creating a double-stacked sticky header consuming 15.7% of tablet viewport height.
  - **Live M2 Human-UA `<pre>` Copy-Button Bug (`line 212` + `nav.js:173-199`):** Because `style.css` is missing, `nav.js` injects an unstyled gray `<button class="copy-spring-btn sweepr-pre-copy">` below the `.conf` `<pre>` block with **both** `.icon-copy` and `.icon-check` SVGs rendered simultaneously at `39×39px`.
  - **Live M2 Mobile `#mobileInstallHelperSheet` Bug (`nav.js:652`):** Missing Tailwind `.fixed.inset-x-0.bottom-0` causes the mobile install sheet to dump statically below `<footer>`.
  - **Mobile Table Overflow (`line 185`):** `354px` table inside `350px` parent at `390×844` without `.edge-scroll-mask` (`style.css` absent, `overflow-x: auto` on `table` `display: block` without scroll cue).
  - **Desktop Line Length (`1440×900`):** `7` prose blocks exceed `75ch` (`max: 119ch`, `median: 92ch`) because `main` is `max-width: 1020px` (`line 51`) with no `max-width: 65ch` on `<p>`/`<li>`.
  - **Small Tap Targets (`390×844`):** `Verified via Cryptographic Warrant Canary` (`277.3×22px` at `140`), `a.brand` (`116.2×30.9px` at `104`), `#direct-answer` link (`293.3×40.6px` at `146`), and inline `<footer>` links (`291-303`, `<24px` tall).
  - **Stale Asset Hash:** `/nav.js?v=e9ff01fc` (`line 306`) vs live disk `91af9eb5`.

### Mandatory "What to Delete / Cut" List
1. **Delete `.grid-3` redundant stat cards (`lines 166-182`):** 100% duplicates `<dl class="sweepr-geo-specs">` (`149-153`) and the comparison table (`185-201`).
2. **Delete or consolidate the middle `.cta-strip` sub-label repetition (`lines 155-164`):** Either move the primary `/download` + `/pricing` dual action cleanly above the table without repeating `~723 KB / ~7.6 MB / £1.99` already stated in `144` and `152`, or cut `.cta-strip` entirely in favor of `#direct-answer` + bottom `<aside>`.
3. **Cut bloated 21-link `Related Technical Guides` wall (`lines 246-271`):** Trim to 6–8 high-relevance router/comparison links (preserve required `#203` `sweepr-mesh-link` graph via Tribunal) instead of dumping 21 ungrouped bullets.
4. **Delete fabricated `lon01.wg.sweeprvpn.com:51820` (`line 220`):** Replace with verified `78.141.205.68:51820` (`UK-LON-01`) clearly labeled `# Example UK-LON-01 endpoint`.
5. **Cut inaccurate `~£48/yr` / `£48.00/yr` math conflation (`lines 7, 13, 21, 98, 199`):** Replace with verified `$4.99/mo` (`$59.88/yr`) or GBP-accurate equivalent.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | UI/UX Law | Verdict | Page-Specific Evidence |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Fail** | Inline-dark template clashes with the main site's Mineral Paper design; human UAs see broken dual-SVG `<pre>` buttons (`nav.js:173-199`) and static bottom install sheets (`nav.js:652`), eroding engineering credibility. |
| | 2 | Common Region | **Pass** | `.card`, `.stat-box`, `#direct-answer`, and `.journey-card` (`lines 59-68, 142, 273`) group related metadata cleanly inside bordered containers. |
| | 3 | Proximity | **Needs Work** | Footer links (`291-303`) sit inline with `|` pipes at `8px` horizontal margin and `<24px` height; `#eeat-author-byline` (`140`) wraps tightly next to `.lead` (`141`). |
| | 4 | Law of Prägnanz | **Needs Work** | Triple-stacking `<dl>` (`149-153`), `.cta-strip` (`155-164`), and `.grid-3` (`166-182`) creates visual clutter before the main table (`185`). |
| | 5 | Similarity | **Needs Work** | Inline-dark theme uses `#38bdf8` cyan links alongside `#10b981` emerald CTAs (`27, 40-41`), inconsistent with the Tailwind cluster's `emerald-700` semantic palette. |
| | 6 | Uniform Connectedness | **Pass** | `<dl>` grid (`149-153`), `<table>` (`185-201`), and `.journey-card` (`273-285`) connect comparative rows and actions coherently. |
| | 7 | Von Restorff Effect | **Needs Work** | `.btn` emerald buttons appear in nav (`110`), `.cta-strip` (`161`), and `<aside>` (`281`), while `.stat-val` (`169, 174, 179`) uses the same `--accent` emerald, diluting visual hierarchy. |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Fail** | `21` undifferentiated links in `Related Technical Guides` (`248-270`) plus `5` nav links (`105-111`), `2` `.cta-strip` buttons (`160-163`), and `2` `<aside>` buttons (`280-283`). |
| | 9 | Chunking | **Needs Work** | Related list (`248-270`) is an unchunked `<ul>` of 21 items; `<ol>` (`204-208`) has dense multi-sentence bullets up to `119ch`. |
| | 10 | Cognitive Bias (Anchoring/Loss Aversion) | **Needs Work** | Compares SWEEPR (`£74.99/yr`) against cheaper WARP+ (`£4.99/mo`), without anchoring the cost of buying/flashing a separate consumer VPN or highlighting the cost of zero router coverage (`3` devices vs whole-home `.conf`). |
| | 11 | Cognitive Load | **Fail** | Dense jargon (`Argo anycast`, `BoringTun`, `MASQUE HTTP/3`, `BGP anycast`, `tmpfs`, `ARP/mDNS/OUI`) without plain-English glosses spikes extraneous load for non-SRE buyers. |
| | 12 | Flow | **Needs Work** | Reading flow stalls across 3 repetitive summary blocks (`142-182`) before the actual mechanism table (`185`), and mobile `<pre>`/`#mobileInstallHelperSheet` bugs interrupt interaction. |
| | 13 | Goal-Gradient Effect | **Needs Work** | Comparison lacks a progressive "Test your IP -> Check router compatibility -> Grab £1.99 trial" sequence; `<aside>` (`273-285`) drops the user back to `/tools/leak-test` and `/pricing` without a direct `.conf` or Windows path. |
| | 14 | Hick's Law | **Needs Work** | Offering 21 related links (`248-270`) and 12 footer links (`291-303`) increases decision latency at the end of the funnel. |
| | 15 | Mental Model | **Fail** | Line `220` (`lon01.wg.sweeprvpn.com:51820`) sets a false mental model of SWEEPR's WireGuard endpoints (real endpoints use raw IPs like `78.141.205.68`), and `£4.99/mo = ~£48/yr` breaks arithmetic expectations. |
| | 16 | Miller's Law | **Needs Work** | Exceeds `7±2` chunks in the `21`-link `<ul>` (`248-270`) and `12`-link footer (`291-303`). |
| | 17 | Peak-End Rule | **Fail** | On mobile human browsers, the bottom of the page (the "End") renders a broken static `#mobileInstallHelperSheet` dumped below `<footer>` (`nav.js:652`), plus a `21`-link wall. |
| | 18 | Selective Attention | **Needs Work** | Above-the-fold competes among badge (`138`), H1 (`139`), byline (`140`), lead (`141`), `#direct-answer` (`142`), `<dl>` (`149`), `.cta-strip` (`155`), and `.grid-3` (`166`). |
| | 19 | Serial Position Effect | **Needs Work** | Strong opening (`#direct-answer`), weak ending (bloated 21-link list before `<aside>` and broken mobile sheet below `<footer>`). |
| | 20 | Working Memory | **Needs Work** | Readers must hold WARP+'s price math error (`£4.99/mo` vs `~£48/yr`) and compare 6 rows across 3 repeated blocks (`149-201`). |
| | 21 | Zeigarnik Effect | **Pass** | `#direct-answer` leak-check CTA (`146`) and `<aside>` (`273-285`) create open diagnostic loops (`"Inspect Your Current Egress IP & DNS Resolver"`). |
| **System & Design Principles (9)** | 22 | Doherty Threshold (`<400ms`) | **Pass** | Zero-dependency inline-dark HTML + deferred `nav.js` renders well under `400ms` (with `speculationrules` prefetch/prerender at `307-341`). |
| | 23 | Fitts's Law | **Fail** | `390px`: `3` non-prose targets `<44px` (`a.brand` `116.2×30.9`, warrant canary `277.3×22`, `#direct-answer` link `293.3×40.6`) plus inline `<footer>` links (`291-303`); `1440px/768px`: `7` targets `<44px`. |
| | 24 | Jakob's Law | **Needs Work** | Inline-dark template violates site-wide light navigation/header/currency-picker conventions found on the 8 Tailwind `/vs/*` pages. |
| | 25 | Occam's Razor | **Fail** | `.grid-3` (`166-182`) and `.cta-strip` (`155-164`) add unnecessary visual boxes repeating `<dl>` (`149-153`) and `<table>` (`185-201`). |
| | 26 | Paradox of the Active User | **Pass** | Users scanning for a quick answer get `#direct-answer` (`142-148`) and a copyable WireGuard `.conf` (`212-222`) immediately without reading prose. |
| | 27 | Pareto Principle | **Needs Work** | 80% of value sits in `#direct-answer`, `<table>`, and `.conf` (`142-222`), buried under duplicate cards and 21 footer-adjacent links. |
| | 28 | Parkinson's Law | **Pass** | Concise page (`343` lines); adding a real POP latency probe or quick-setup checklist would fill the comparison intent better than duplicate cards. |
| | 29 | Postel's Law | **Needs Work** | Omits `pricing-config.js`, forcing international users (`USD`/`EUR`/`CAD`/`AUD`/`CHF`/`JPY`) to convert `£74.99/yr` and `£1.99` manually (only partial USD/EUR appears in `229, 233`). |
| | 30 | Tesler's Law | **Needs Work** | Leaves network-engineering complexity (`MASQUE`, `BoringTun`, `MTU = 1412`, `0.0.0.0/0, ::/0`) on the user instead of explaining why `MTU = 1412` avoids PPPoE packet drops. |
| **Interaction Mechanics & Conversion Friction (4)** | 31 | Information Scent | **Needs Work** | `"Related Technical Guides: Edge Proxies & Routers"` (`246`) mixes `/vs/*`, `/solutions/*`, `/guides/*`, and `/tools/*` indiscriminately; `/download` link (`110`) auto-rewrites via `nav.js:620` without telling mobile users what happens on tap. |
| | 32 | Visibility of System Status | **Fail** | Human UAs clicking `<pre>` copy button (`nav.js:173-199`) see **both** copy and checkmark icons simultaneously (`39×39px`) due to missing `style.css` — destroying copy-confirmation feedback. |
| | 33 | Error Prevention | **Fail** | Sample `.conf` (`220`) gives a non-existent hostname (`lon01.wg.sweeprvpn.com:51820`); anyone pasting it into OpenWrt/GL.iNet fails DNS handshake immediately. |
| | 34 | Fogg Behavior Model | **Needs Work** | Motivation is decent (control over exit city + router `.conf`), but Ability/Prompt suffer from GBP-only pricing (`199, 228-238`), zero Authenticode/SHA-256 trust reassurance (`110, 161`), and broken mobile install sheet (`nav.js:652`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Targets high-intent technical searchers (`SWEEPR VPN vs Cloudflare WARP+`); strong `#direct-answer` (`142-148`) and `<aside>` (`273-285`), weakened by unverified `.conf` endpoint (`220`) and price math error (`199`).
  2. *Signup & Trial/Checkout:* Links `/pricing` (`107, 162, 282`) and `/download` (`110, 161, 265`), but **zero direct `/order?plan=annual` CTA** (unlike Tailwind `/vs/*` pages with `sessionStorage.setItem('sweepr_selected_plan','annual')`), adding an extra hop before checkout.
  3. *Onboarding & Activation:* Shows a WireGuard `.conf` (`212-222`), but `lon01.wg.sweeprvpn.com` (`220`) would fail activation if pasted literally; misses `.conf` QR / `/dashboard` pairing explanation.
  4. *Habit & Adoption / 5. Retention & Renewal / 6. Expansion:* Mentions `14-day refund` (`225`), `flat £74.99/yr` (`228`), and `+£14.99/yr Wi-Fi Radar` add-on (`237`), but gives zero mention of 1-click portal cancellation (`support`/`dashboard`) or Google Play / Microsoft Store verified installs.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast on desktop (`/download` -> 30s LAN scan), but broken on mobile human UAs where `#mobileInstallHelperSheet` (`nav.js:652`) drops below `<footer>`.
  - *Self-Serve to Support Handoffs:* Links `/support` (`300`) and `/tools/leak-test` (`146, 281`), no pre-sales router compatibility link (`/setup`).
  - *Lifecycle Messaging Alignment:* Correctly reflects `£1.99` -> `£12.49/mo`, `£48.99/6mo`, `£74.99/yr`, and `+£14.99/yr` Wi-Fi Radar, though omits multi-currency parity (`pricing-config.js`).
  - *Involuntary Churn Prevention:* N/A (acquisition page; no dunning/grace period details needed, though 1-click cancel reassurance helps trial conversion).
- **Responsiveness (`1440 / 768 / 390`):**
  - `1440px`: `7` prose blocks `>75ch` (`max 119ch`, `median 92ch`), `0px` nav overlap, `0px` horizontal overflow.
  - `768px`: Sticky header wraps to `160.6px` tall (`nav.js`/CSS `.nav` flex-wrap at `line 32`), `4` prose blocks `>75ch` (`max 92ch`).
  - `390px`: `<table>` (`185`) overflows `354px` vs `350px` parent without `.edge-scroll-mask`; `1` target `<24px` (`277.3×22px` canary link at `140`), `3` `<44px` (`104, 140, 146`) plus inline footer links (`291-303`); human-UA `<pre>` button (`212`) + static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony Check:**
  - Loads GA4 `G-7D28EEMNXX` (`lines 90-96`) intentionally disclosed in `privacy.html` (`#220`); zero third-party ad pixels; zero legacy entity strings (`SWEEPR VPN (UK Sole Trader)` and `SWEEPR VPN Engineering` used cleanly at `98, 140, 289`).
  - **Irony Risk:** Pitching cryptographic accuracy and zero-bloat engineering while shipping a non-existent `.conf` hostname (`lon01.wg.sweeprvpn.com` at `220`) and a broken `<pre>` copy button (`nav.js:173-199`) undermines the exact developer audience this page targets.
- **OS & Desktop Edge States:**
  - `nav.js:620-642` rewrites `/download` links (`110, 161, 265`) per visitor OS (`SWEEPRVPN.exe` / `.dmg` / Play Store / `.mobileconfig` / `/setup/linux-cli-wireguard`). However, without `style.css` / Tailwind CSS, the mobile `#mobileInstallHelperSheet` triggered by `nav.js:647-680` fails visually on iOS/Android.
  - Zero `#currencySelectorMount` / `pricing-config.js` (so the EN/DE/FR/ES redirect trap does not exist here, at the cost of GBP-locked pricing).
  - Zero Windows SmartScreen/Authenticode or SHA-256 verification reassurance (`B2D1A295...`).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`line 6`): `58` chars (`<=60` pass); `<meta description>` (`line 7`): `135` chars (`<=160` pass); `og:image` (`line 16`): `og-vs.png` (pass); `speculationrules` (`307-341`, excludes `/download*`, pass); `#direct-answer` (`142-148`, `49` words, pass); JSON-LD uses 3 separate `<script>` tags (`25, 97, 98`) instead of `@graph`, zero `FAQPage`/`HowTo`/`VideoObject` (pass).
  - WCAG 2.2 AA: Contrast passes (`min 5.7:1`), `0` heading skips; fails **2.5.8 Target Size (Minimum)** (`22px` canary link at `140`, `<24px` inline footer links `291-303`) and **4.1.2 / 1.3.1** visual state on human-UA dual-SVG `<pre>` copy button (`nav.js:188-191`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Price Math Contradiction (`meta` + Table Row `line 199` + `line 225`)
- **Before (`website/vs/cloudflare-warp-plus.html:199, 225`):**
  > `£4.99/mo ($4.99/mo, ~£48/yr via app stores) • Zero Trust ties` (`line 199`)  
  > `Cloudflare WARP+ bills £4.99/month ($4.99/mo) for unpinned anycast routing.` (`line 225`)
- **Round 1 (Critique — Pillar A, B8):** `£4.99 × 12 = £59.88/yr`, which directly contradicts `~£48/yr` (and `£48.00/yr` in `<meta>` `line 7`). Also fails to distinguish GBP vs USD store billing.
- **Round 2 (Refine — Pillar A, B3, B5):** Align WARP+ monthly/annual store math cleanly (`$4.99/mo` / `£4.99/mo` monthly rolling = `£59.88/yr`) and state what SWEEPR adds for the price difference.
- **Round 3 (Critic Sign-off):** Verifies exact arithmetic consistency across table, body, and meta (`<=160` chars), plus `[data-price]` readiness. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  - Table cell (`line 199`): `£4.99/mo ($4.99/mo; £59.88/yr if billed monthly via app stores) • No router .conf`
  - Body (`line 225`): `Cloudflare WARP+ bills £4.99/mo ($4.99/mo — £59.88/yr rolling) for unpinned anycast transit. For £6.25/mo equivalent (£74.99/yr flat, or £1.99 first month), SWEEPR gives you 8 pinned 10Gbps exit cities, portable router .conf files, 3 simultaneous seats, and a 14-day refund guarantee:`

### Item 2: Non-Existent WireGuard Endpoint + Unexplained Config (`lines 211-222`)
- **Before (`website/vs/cloudflare-warp-plus.html:211, 220`):**
  > `Unlike Cloudflare WARP+, which keeps keys locked inside its mobile/desktop daemon or Zero Trust enrollment client, SWEEPR exports clean profiles ready for any standard wg-quick or router interface:` (`line 211`)  
  > `Endpoint = lon01.wg.sweeprvpn.com:51820` (`line 220`)
- **Round 1 (Critique — Pillar A, D15 Mental Model, D33 Error Prevention):** `lon01.wg.sweeprvpn.com` does not exist (`server.mjs` has 0 matches; canonical `UK-LON-01` IP is `78.141.205.68`). Pasting this config breaks a user's router setup. Also misses explaining `MTU = 1412` and `10.64.0.1` in plain English (B3, Tesler's Law).
- **Round 2 (Refine — Pillar A, B3, B7):** Replace `lon01.wg.sweeprvpn.com` with verified `78.141.205.68:51820` (`# Example UK-LON-01 Docklands 10Gbps POP — generate your keypair in /dashboard`), and add a 1-sentence plain-English gloss before the block.
- **Round 3 (Critic Sign-off):** Zero unverified hostnames, real IP matches `protected-registry.json:2533`, plain-English explanation for `MTU = 1412` & `10.64.0.1`. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `Cloudflare WARP+ locks your tunnel keys inside its 1.1.1.1 app. SWEEPR exports a standard WireGuard .conf file you can paste straight into OpenWrt, GL.iNet, or pfSense—with 10.64.0.1 filtering Smart-TV tracking inside the tunnel and MTU 1412 preventing packet fragmentation on UK fibre lines:`
  > *(Inside `<pre>` line `220`:)* `Endpoint = 78.141.205.68:51820   # Illustrative UK-LON-01 endpoint; download your signed .conf in /dashboard`

### Item 3: Jargon-Heavy `#direct-answer` & Hero Lead (`lines 141, 144`)
- **Before (`website/vs/cloudflare-warp-plus.html:141, 144`):**
  > `Cloudflare WARP+ is built as an anycast transit accelerator inside the 1.1.1.1 app, not a city-selectable privacy tunnel. Compare BoringTun and MASQUE auto-routing against SWEEPR VPN's kernel WireGuard stack, router .conf exports, and Smart-TV ACR shield.` (`line 141`)
- **Round 1 (Critique — Pillar B3, B5, B9):** Stack of 5 unexplained terms (`anycast transit accelerator`, `BoringTun`, `MASQUE`, `kernel WireGuard`, `Smart-TV ACR`) with zero "you/your" outcome framing. Note: `#direct-answer` (`line 144`) is protected to `40–60` words (`[TRIBUNAL_CANDIDATE: direct_answer_40_60]`), so keep `#direct-answer` in the 40–60 word budget while simplifying `.lead` (`141`) freely.
- **Round 2 (Refine — Pillar B3, B5, B9):** Rewrite `.lead` (`141`) with clear plain-English glosses and user outcomes (`choose London or NYC`, `protect TVs on your router`), keeping `#direct-answer` (`144`) at `48` words with clear terms.
- **Round 3 (Critic Sign-off):** `#direct-answer` stays `48` words (within `40–60`), `.lead` passes Competitor Swap Test and B3/B5/B9. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  - `.lead` (`141`): `Cloudflare WARP+ speeds up mobile routing by sending you to whichever server is closest (anycast)—you cannot pick a city or export a router file. Compare WARP+ against SWEEPR VPN's 8 selectable 10Gbps WireGuard cities, portable router .conf files, and free 30-second home Wi-Fi device scanner.`
  - `#direct-answer` (`144`, `48` words): `Cloudflare WARP+ routes traffic automatically to the nearest Cloudflare node using BoringTun and MASQUE, so you cannot pick an exit city, export router .conf files, or scan your local Wi-Fi. SWEEPR VPN gives you 8 selectable 10Gbps WireGuard cities, router portability, and Smart-TV telemetry blocking for £74.99/yr (£1.99 month one).`

### Item 4: Generic H2 + Promo-Speak CTA Strip (`lines 157-162, 184`)
- **Before (`website/vs/cloudflare-warp-plus.html:157-162, 184`):**
  > `Audit Your Home Router & Subnet Before Picking an Edge Proxy` / `Grab Free LAN Scanner` / `Compare Locked Tiers` (`157-162`)  
  > `Protocol & Topology Comparison: Anycast WARP+ vs Kernel WireGuard` (`184`)
- **Round 1 (Critique — Pillar A, B3, B4, B7):** `"Subnet"` and `"Edge Proxy"` are dry sysadmin jargon; `"Grab Free LAN Scanner"` lacks Authenticode/Windows trust microcopy (`B7`); `"Compare Locked Tiers"` is vague.
- **Round 2 (Refine — Pillar B4, B5, B7):** Make the CTA outcome-driven (`See Every Device on Your Home Wi-Fi in 30 Seconds`), add Authenticode/zero-card microcopy, and clarify the secondary button (`See 0%-Hike Pricing (£1.99 Trial)`).
- **Round 3 (Critic Sign-off):** Specific, honest, zero hype, matches canonical specs (`~723 KB` Microsoft Authenticode-signed Windows app). **Approved (Grade A).**
- **Final Iterated Rewrite:**
  - `157-162`: `See Every Device on Your Home Wi-Fi in 30 Seconds` / `Microsoft Authenticode-signed ~723 KB Windows app (~7.6 MB macOS) • Local scan with zero card signup • Optional Pro trial £1.99` / `[Scan My Wi-Fi Free]` `[See Flat Pricing (£1.99 Trial)]`
  - `184`: `WARP+ Anycast Routing vs SWEEPR City-Pinned WireGuard`

---

## 8. Protected-Registry / Tribunal Flags

- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — URL `/vs/cloudflare-warp-plus` (`line 8`) and `sitemap.xml` (`94` URLs) are locked under `#129/#310` until GSC indexing `>47/94`. Do not change URL, canonical, or status.
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — Fixing the `£48.00/yr ($4.99/mo)` price math discrepancy in `<meta name="description">` (`line 7`) and `og:description`/`twitter:description` (`13, 21`) must stay `<=160` decoded chars (currently `135`).
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — Updating `#direct-answer` (`lines 142-148`) to add plain-English glosses must remain strictly `40–60` words (`48` words in rewrite) and keep the `/tools/leak-test` link.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — Updating `TechArticle.description` (`line 98`) for the `£48.00/yr` fix or consolidating the 3 JSON-LD blocks into `@graph` must preserve zero `FAQPage`/`HowTo`/`VideoObject` schemas; clarifying `iOS (pre-launch)` in `SoftwareApplication.operatingSystem` (`line 25`) touches `#220/#240` compliance.
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Trimming the 21-link `Related Technical Guides` card (`lines 246-271`) must preserve all `sweepr-mesh-link` targets (`258-263, 268-269`) or re-balance inlinks in `#203` so `0` orphan pages and depth `<=2` hold.
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Keep `og-vs.png` (`line 16`), `<aside data-journey-intent="renewal_comparison">` (`lines 273-285`), and `<script type="speculationrules">` (`lines 307-341`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `< 30%` 5-gram Dice overlap across `/vs/*`, `#eeat-author-byline` (`line 140`), `SWEEPR VPN (UK Sole Trader)` (`98, 140, 289`), and `#mobileNavDrawer` (`119-135`).

---

## 9. Actionable Fixes

1. **[P1] Fix non-existent `.conf` hostname `lon01.wg.sweeprvpn.com:51820`** (`Effort: Low`, `Impact: High`)
   - **Target:** `website/vs/cloudflare-warp-plus.html:220`
   - **Fix:** Replace `Endpoint = lon01.wg.sweeprvpn.com:51820` with `Endpoint = 78.141.205.68:51820` and add `# Example UK-LON-01 endpoint; generate your keypair in /dashboard` so users pasting the snippet do not hit a dead DNS error.
2. **[P1] Correct WARP+ price math contradiction (`£48.00/yr` vs `£4.99/mo`)** (`Effort: Low`, `Impact: High`) `[TRIBUNAL_CANDIDATE: title_meta_60_160, jsonld_schema_invariants]`
   - **Target:** `website/vs/cloudflare-warp-plus.html:7, 13, 21, 98, 199, 225`
   - **Fix:** Update `£48.00/yr` / `~£48/yr` to `£59.88/yr (£4.99/mo)` (or `$4.99/mo, $59.88/yr`) across table, body, and meta/JSON-LD (keeping meta `<=160` chars).
3. **[P1] Fix inline-dark `<pre>` dual-SVG copy button & `#mobileInstallHelperSheet` static-flow bugs** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/cloudflare-warp-plus.html:26-82, 212, 306` (and/or `website/nav.js:173-199, 652`)
   - **Fix:** Either migrate `vs/cloudflare-warp-plus.html` to the canonical `tailwind.min.css` + `style.css` + `pricing-config.js` template OR add `.sweepr-pre-wrap`, `.sweepr-pre-copy`, `.icon-check { display:none }`, and `#mobileInstallHelperSheet { position:fixed; bottom:0; left:0; right:0; }` styles to inline `<style>` (`lines 26-82`), and bump `/nav.js?v=91af9eb5` (`line 306`).
4. **[P1] Wrap comparison table in `.edge-scroll-mask` & fix `390px` overflow** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/cloudflare-warp-plus.html:185-201`
   - **Fix:** Wrap `<table>` in `<div class="edge-scroll-mask" style="overflow-x:auto;">` and style scroll fade indicators so `354px` inside `350px` at `390px` shows a clear horizontal swipe cue.
5. **[P1] Add Proof of Work (SHA-256 + live `/api/proof/live-stats` + Store links)** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/cloudflare-warp-plus.html:152, 161, 197`
   - **Fix:** Surface the verified Windows installer SHA-256 (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), Microsoft Authenticode trust microcopy, and Google Play (`com.sweepr.vpn`) / Microsoft Store (`XPFPBXXLLG7604`) links.
6. **[P1] Delete redundant `.grid-3` stat cards & trim 21-link Related list** (`Effort: Low`, `Impact: Med`) `[TRIBUNAL_CANDIDATE: link_mesh_203]`
   - **Target:** `website/vs/cloudflare-warp-plus.html:166-182, 246-271`
   - **Fix:** Delete lines `166-182` completely; subject to `#203` link-mesh Tribunal verification, trim lines `248-270` to top 6–8 relevant guides/comparisons.
7. **[P2] Fix desktop prose line length (`>75ch`), tablet header wrap (`768px`), and `<24px`/`<44px` tap targets** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/cloudflare-warp-plus.html:32, 51, 104, 140, 146, 291-303`
   - **Fix:** Add `max-width: 68ch` on `article p, article li` (`line 53`), prevent `.nav` multi-row wrapping at `768px`, and give `#eeat-author-byline a` (`140`), `#direct-answer a` (`146`), and `footer a` (`72, 291-303`) `min-height: 44px; display: inline-flex; align-items: center;`.
8. **[P2] Add `pricing-config.js` multi-currency support (`[data-price]`)** (`Effort: Med`, `Impact: Med`)
   - **Target:** `website/vs/cloudflare-warp-plus.html:144, 152, 158, 199, 228-238, 282`
   - **Fix:** Load `/pricing-config.js?v=aa3a77f1` and bind all SWEEPR GBP figures (`£74.99`, `£6.25`, `£48.99`, `£8.17`, `£1.99`, `£12.49`, `+£14.99`) to `[data-price]` spans so non-UK visitors see localized currency consistently.
