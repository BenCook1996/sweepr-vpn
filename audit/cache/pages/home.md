# Audit Report: `home` (`/`) + Conditional State `cond:home-app-embed` (`/?app=1`)

## 1. Header Metadata
- **Slug:** `home` (includes conditional state `cond:home-app-embed`)
- **URL Route:** `/` (canonical `https://sweeprvpn.com/`) & `/?app=1` (embedded WebView2 / mobile-app frame)
- **File Path:** `website/index.html` (1,091 lines) + `website/server.mjs:9707-9717` (`?app=1` transform) + shared `website/style.css`, `website/nav.js`
- **Category:** `core-marketing`
- **Overall Grade:** **C+** (Functional & fast on standard desktop/mobile web, but degraded by a broken `/?app=1` embed regex, mobile Fitts's Law violations, repeated POP widgets, currency/count drift, and an ambiguous widget CTA)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **B-**
  - **Pillar B (Content Quality & UX Writing):** **C+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **B-** (drops to **F** on `/?app=1`)
  - **Pillar D (34 UI/UX Laws & Psychology):** **C**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **C**
- **Viewport Status (`1440 / 768 / 390`):**
  - **Standard `/`:** HTTP `200 OK`, Mineral Paper surface `rgb(251,250,247)`, `0px` horizontal overflow (`390`: `scrollWidth=390`, `768`: `753`, `1440`: `1425`), `0px` fixed-nav overlap (`navHeight=77/77/73`, `mainPaddingTop=96/112/112`). Desktop CWV: `14` reqs, `337.3 KB`, `TTFB 3ms`, `FCP/LCP 388ms`, `CLS 0`, `TBT 0ms`. Mobile CWV: `11` reqs, `240.3 KB`, `FCP/LCP 212ms`, `CLS 0`, `TBT 114ms`. **Live M2 Failures:** `h1->h3` heading skip (`436` `sr-only` `h2` before `490` `h3`), `span.text-gray-300` `"|"` contrast `1.46:1` at `299, 301, 303` across all viewports, `390px` tap targets (`16` `<24px`, `20` `<44px`, `3` collisions), `3` unloaded lazy images at `390/768`, `1` overflowing table (`515px` in `300px` parent, masked via `.edge-scroll-mask`), and `#mobileNavDrawer` resize lock (`drawerDisplayAt1440: "block"`, `bodyOverflowAfterResizeTo1440: "hidden"`).
  - **Conditional `cond:home-app-embed` (`/?app=1`):** **CRITICAL BREAKAGE** — `website/server.mjs:9711` greedy regex strips `<script type="application/ld+json">` through `<link rel="stylesheet" href="/tailwind.min.css">`, `/style.css`, `/pricing-config.js`, and `/nav.js` up to `gtag(` (`59`). Result: unstyled HTML (`bodyBgRgb: [255,255,255]`, `Times New Roman`, `navPosition: "static"` `858px` tall), `240px` horizontal overflow at `768px` (`<img>` `right: 1008`), `204ch` prose at `1440px`, `31` tap targets `<24px` (`49` `<44px`) at `390px`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Pass (Product-Rooted):** `website/index.html:318-321` (`Fast WireGuard VPN & 30-Second Home Wi-Fi Scanner`, `~723 KB Windows app`, `open router .conf files`, `£74.99/yr price lock`), `#livePopTelemetrySection` (`589-694`), and `#verified-ui-proof` (`697-756`) cannot be pasted onto NordVPN/ExpressVPN without falsifying architecture.
- **Fail (Commodity / Generic VPN Copy):**
  - `website/index.html:315`: `"1-Click Private VPN • Home Wi-Fi Device Scanner • Protects 3 Devices"` — `"1-Click Private VPN"` is generic commodity phrasing.
  - `website/index.html:420` & `887`: `"Instant Connection • 4K Streaming Ready • Wi-Fi & TV Protection On"` — `"4K Streaming Ready"` and `"Instant Connection"` could belong to any VPN widget.
  - `website/index.html:457, 464, 471, 478`: `"10 Gbps · 4K Ready"` / `"HD Ready"` — filler labels on POP buttons instead of real protocol/port or baseline RTT data.
  - `website/index.html:490-493`: `"Stop Evening Buffering & Claim Bill Credits"` claims `"so you can claim $20–$40 (£20–£35) off your monthly bill"` (`492`) with `"88 Mbps (-82% • Claim $35)"` (`508`) — reads like aggressive consumer ad copy and leaks USD on a GBP-default page without showing a sample ISP log artifact.

### Proof of Work Audit
- **Present:**
  - `#heroRouteTelemetryBar` (`293-309`) & `#livePopTelemetrySection` (`589-694`) hydrate real POP RTTs and active device counts from `/api/proof/live-stats` (`939-987`).
  - `#verified-ui-proof` (`697-756`) embeds 4 real WebP captures (`desktop-home-light.webp`, `desktop-wifi-radar.webp`, `tool-isp-throttling.webp`, `mobile-ui-connect.webp`), 2026-11-25 pipeline probe timestamps, UK regional baselines vs US-East probe RTTs (`737-741`), and an explicit `Honest Limitations & Scope Disclosure` (`754-756`).
  - `#core-architecture-specs` (`760-766`) states `740,112 B / ~723 KB` Windows `.exe`, `~7.6 MB` macOS `.dmg`, `8` bare-metal 10Gbps POPs with volatile `tmpfs` peer state, `10.64.0.1` ACR DNS, and `3` seats + unlimited router `.conf`.
- **Gaps (Proof of Work Missing on `/`):**
  1. **No SHA-256 Checksum / Authenticode Signer Proof Near Download CTA:** Line `343` gives byte size (`740,112 B / ~723 KB Win`), and `763` notes `"Windows Authenticode .exe"`, but the SHA-256 (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`) and Microsoft Store (`XPFPBXXLLG7604`) / VirusTotal verification are absent from `/`.
  2. **No `~18 MB` Idle RAM / Resource Footprint Comparison:** `ORIGINAL_REQUEST.md` highlights lightweight footprint vs bloated Electron VPN apps; `/` mentions `~723 KB` installer size (`321, 343, 763`) but omits idle RAM comparison or Windows C# WinForms + WebView2 / macOS Tauri v2 stack detail.
  3. **No Visible `/warrant-canary` Link:** `/warrant-canary` appears only inside JSON-LD `sameAs` (`39`), completely missing from hero trust badges (`337-340`), `#core-architecture-specs` (`760-766`), and `<footer>` (`833-853`).
  4. **Animated Mock Speed Bars vs Honest Limitations:** Lines `495-518` animate `"Up to 940 Mbps ✓"` vs `"88 Mbps (-82%)"` as an interactive mock widget, sitting above line `755` (`"No residential ISP iperf3 tunnel throughput logs ... are claimed on this page"`). Without an `"Illustrative example — run your own live probe"` label directly inside lines `495-518`, the bar chart risks reading as synthetic throughput proof.

### Mechanism Over Adjectives
- Strong in `#core-architecture-specs` and `#verified-ui-proof` (`ChaCha20-Poly1305` `350`, `fq_codel` AQM `737`, `TCPMSS 1340` `737`, `UDP 51820 & 443` `737`, `10.64.0.1` `307, 712`, `tmpfs` `764`), **but** `#verified-ui-proof` (`737`) drops `fq_codel AQM`, `TCPMSS 1340`, and `tmpfs` without plain-English mechanism glosses, whereas the hero card (`420`) reverts to adjective fluff (`Instant Connection • 4K Streaming Ready`).

### Opinionated POV & AI Clichés
- **POV:** Refreshingly anti-bloat and anti-renewal-trap (`"transparent £74.99/yr price lock with zero renewal hikes"` `321`, Honest Limitations `755`).
- **AI Tells / Punctuation:** Em-dash (`&mdash;`) overuse in `321`, `448`, `492`, `820`; `"— we never track, log, or sell what you browse"` (`448`) is boilerplate privacy phrasing.

### Cross-Page / Canonical Truth Inconsistencies (`protected-registry.json`)
1. **Tools Count Mismatch (`343` vs `778-798` & `87-194`):** Line `343` reads `"All 5 Free Privacy Tools"` (matching the 5 cards in `#homeToolsAndHubsStrip` `778-798`), whereas `#navDropdownMenu` (`119-194`) advertises 5 Free Tools + 2 Comparisons (`7` tiles total) and `/tools` lists `5` core tools + localized variants. Worse, `343` links to `/tools` which is **excluded from `sitemap.xml` under the `#129/#310` freeze**.
2. **Currency Drift (`492, 508` & `820-826`):** `492` writes `"$20–$40 (£20–£35)"` (USD before GBP) and `508` writes `"Claim $35"` (USD-only) on a GBP-default page (`£74.99/yr` `321`, `£1.99` `328`). Meanwhile, lines `820` & `826` hardcode `£89.99/yr` / `£164.97/yr` for the `sweeprdeepblock.com` Suite Bundle without `data-price` reactivity for USD/EUR visitors.
3. **JSON-LD iOS Qualification Gap (`39`):** `SoftwareApplication.operatingSystem` lists `"Windows 10, Windows 11, macOS, Linux, iOS, Android"` without noting that native iOS App Store is `PRE-LAUNCH / NOT YET LIVE` (contrast `749` in body copy, which correctly discloses pre-launch).
4. **Hardcoded Stale Fallback Before Hydration (`304, 415, 457`):** Renders `"Live check"` / `"10 Gbps"` until `/api/proof/live-stats` resolves; in `nav.js:22-28`, headless/bot user-agents or slow networks never hydrate, leaving `"Live check"` permanently visible.
5. **Stale Asset Cache-Busters (`41, 49, 50, 51`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`) paired with `1-year immutable` cache headers (`server.mjs:9768-9769`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| ID | Principle | Verdict | Exact Evidence & Line References |
|---|---|---|---|
| **B1** | Front-load information / Inverted Pyramid & F-pattern | **Pass** | Value proposition, price lock (`£74.99/yr`), primary `"Free Download"` (`324`), and secondary `"£1.99"` (`328`) are all above the fold (`318-329`). However, `#core-architecture-specs` (`760`) sits near line 760 below 3 redundant POP selectors. |
| **B2** | Scannability | **Needs Work** | Hero (`318-329`) and Bento cards (`440-585`) scan cleanly, but `#verified-ui-proof` (`737-741`) packs 16 raw IP/ms numbers into two dense paragraphs, and `<footer>` links (`834-848`) render at `16px` height (`390px` M2) with `0` clear visual grouping across 13 flat links. |
| **B3** | Plain everyday language for networking jargon | **Needs Work** | Bento 3 (`530-533`) & POP table intro (`597`) excel at plain English (`"Instead of showing confusing computer codes"`), **but** `307` (`ACR SINKHOLE`), `350` (`CHACHA20-POLY1305`), `737` (`fq_codel AQM, TCPMSS 1340`), and `764` (`tmpfs`) appear without inline explanations. |
| **B4** | Action-oriented labels | **Needs Work** | `"Free Download"` (`325`) & `"Check My Internet Speed →"` (`516`) are clear; **`"Enable Now"` (`424-425`)** inside `#heroInteractiveCard` is misleading/ambiguous — it routes to `/order?plan=monthly&offer=intro`, not turning on a VPN tunnel. |
| **B5** | User outcomes over features | **Pass** | Hero (`321`) and Bento 2–4 (`490-584`) tie WireGuard directly to outcomes: stopping evening buffering, naming household Wi-Fi devices, checking Airbnb hidden cameras, and pausing kids' consoles at bedtime. |
| **B6** | Progressive disclosure | **Needs Work** | Lines `737-741` expose full probe baseline vs US-East RTT telemetry inline in prose alongside `#livePopTelemetryTable` (`606-692`), instead of collapsing secondary probe methodology behind a `<details>` toggle. |
| **B7** | Helpful microcopy at friction points | **Needs Work** | Missing Authenticode publisher trust, Windows SmartScreen note, and SHA-256 near `"Free Download"` (`324-325`); `"Or unlock 3-Device Pro from £1.99 →"` (`328`) omits the `£12.49/mo` renewal rate and 14-day refund scope; `"Enable Now"` (`425`) gives zero price/checkout expectation. |
| **B8** | Consistent voice / locale tone | **Needs Work** | UK GBP pricing (`£74.99/yr` `321`, `£1.99` `328`, `£89.99/yr` `820`) clashes with US-first `"$20–$40 (£20–£35)"` (`492`) and `"Claim $35"` (`508`). |
| **B9** | Conversational "you/your" framing | **Pass** | Consistent second-person framing (`"your home Wi-Fi"`, `"what you browse"`, `"your family watches"` at `321, 448, 532, 568`), with minor third-person slippage in `755` (`"Each license covers..."`). |
| **B10** | Eliminate redundancy | **Fail** | (1) The same 4 flagship POPs (`UK-LON-01`, `DE-FRA-01`, `US-NYC-01`, `JP-TYO-01`) are repeated **3 times**: Hero pill selector (`355-387`), Bento 1 buttons (`451-480`), and POP Telemetry Table (`619-690`). (2) Hero CTA `"Or unlock 3-Device Pro from £1.99 →"` (`328`) and Widget CTA `"Enable Now"` (`424`) both point to `/order?plan=monthly&offer=intro`. (3) `#navDropdownMenu` (`119-194`) and `#homeToolsAndHubsStrip` (`778-813`) duplicate the exact 5 tools + 4 hubs. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

### Visual Craft, Tufte Data-Ink & AI Tells
- **Strengths:** Mineral Paper surface (`#fbfaf7` / `rgb(251,250,247)`), crisp `1px` rackmount borders (`.rack-card`, `.rack-bento-grid`), `tabular-nums` alignment across telemetry readouts (`300-308, 411-416, 618-690`), and clean SVG country flags (`359-384`).
- **Craft & Contrast Defects:**
  1. `span.text-gray-300` `"|"` dividers (`299, 301, 303`) fail WCAG AA at **`1.46:1`** (`fg [209,213,219]` on `bg [254,254,252]`).
  2. `.logo-box` (`67`) hides `"S"` via `style.css:625-626` (`font-size: 0; color: transparent`), triggering automated `1:1` contrast false-positives on every scan.
  3. **Surface Clash:** Line `817` (`bg-[#111315] text-white` dark Suite Banner with `bg-amber-400` pill) abruptly breaks the Mineral Paper rack aesthetic for an external `sweeprdeepblock.com` upsell.
  4. **Synthetic vs Real Signal:** The animated mock speed bar card (`495-518`) uses hardcoded `940` / `88 Mbps` (`1009`) while `#verified-ui-proof` (`755`) explicitly states no residential `iperf3` tunnel captures exist yet — hurting Tufte data integrity.
  5. **`/?app=1` Visual Collapse (`server.mjs:9711`):** Strips all CSS/JS, turning the page into `Times New Roman` unstyled HTML with a `858px`-tall static `<nav>` and `240px` `<img>` overflow at `768px`.

### Mandatory "What to Delete / Cut" List
1. **Cut the duplicate 4-city POP selector in Bento 1 (`website/index.html:451-480`):** Those 4 POP buttons duplicate the interactive Hero Rack (`355-387`) and the full 8-POP Telemetry Table (`619-690`). Replace with a single `"Jump to 8-POP Live Table ↓"` anchor or compact 8-city jurisdiction list.
2. **Delete `"All 5 Free Privacy Tools"` miscount / stale `/tools` phrasing (`website/index.html:343`)** or reconcile strictly to the 5 diagnostic labs in `#homeToolsAndHubsStrip` with `min-h-[44px]` touch padding.
3. **Delete USD-only `"Claim $35"` (`website/index.html:508`) and USD-first `"$20–$40"` (`492`):** Replace with currency-reactive `data-price` tokens or plain-English ISP slowdown percentage (`-82% evening throttle`).
4. **Cut uncontextualized `"Live check…"` placeholder (`website/index.html:304, 415`):** Replace static `"Live check"` with baseline RTT (`4.1 ms baseline` from `737`) updated live when `/api/proof/live-stats` responds, so bot/no-JS renders never freeze on `"Live check"`.
5. **Delete greedy `gtag(` regex in `website/server.mjs:9711`:** Replace with targeted removal of only the GA4 `<script async src="...googletagmanager...">` tag and inline `gtag('config', ...)` script block so `tailwind.min.css`, `style.css`, and JSON-LD survive on `/?app=1`.
6. **Delete `"4K Streaming Ready"` / `"1-Click Private VPN"` filler (`315, 420, 457-478, 887`):** Replace with real mechanism/spec facts (`ChaCha20-Poly1305 • UDP 51820/443 • No-Logs tmpfs`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UX Law / Principle | Verdict | Line-Referenced Evidence |
|---|---|---|---|---|
| 1 | Perception & Grouping | Aesthetic-Usability Effect | **Pass** (Web) / **Fail** (`?app=1`) | Rackmount Mineral Paper aesthetic (`293-428`) builds technical credibility on `/`; `server.mjs:9711` breaks `/?app=1` into unstyled `Times New Roman`. |
| 2 | Perception & Grouping | Common Region | **Pass** | `.rack-card` and `.rack-bento-grid` (`347, 408, 440, 589`) cleanly enclose related controls; only `<footer>` (`834-848`) lacks sub-column grouping. |
| 3 | Perception & Grouping | Proximity | **Needs Work** | Hero `DE · FR · ES` links (`343`) and `<footer>` links (`834-848`) sit too close vertically (`13px` and `16px` height), causing `3` spacing collisions at `390px`. |
| 4 | Perception & Grouping | Prägnanz (Simplicity) | **Needs Work** | Clean hero card (`347-428`), but repeating POP controls 3 times (`355, 451, 619`) and duplicating tools in nav dropdown (`119-194`) + bottom strip (`778-813`) adds visual noise. |
| 5 | Perception & Grouping | Similarity | **Needs Work** | Most cards share Mineral Paper `.rack-card`, but `#suite` banner (`817`) switches abruptly to `#111315` dark mode + `bg-amber-400`. |
| 6 | Perception & Grouping | Uniform Connectedness | **Pass** | Clicking a POP in Hero (`357-386`) or Table (`619-690`) highlights the active row (`bg-emerald-50/40`) and updates `#heroRouteTelemetryBar` (`300-304`) in sync. |
| 7 | Perception & Grouping | Von Restorff Effect | **Pass** | Primary `.btn-go` CTAs (`238, 324, 424`) and `.rack-led` emerald indicators cleanly isolate primary actions; Suite banner (`817`) uses high-contrast amber (`bg-amber-400`). |
| 8 | Memory & Decisions | Choice Overload | **Needs Work** | Above-the-fold hero (`324-335, 355-387, 424`) presents 3 distinct conversion paths (`Free Download`, `£1.99 Pro`, `Google Play`), 4 POP pills, and `"Enable Now"` (`424`) — competing for attention. |
| 9 | Memory & Decisions | Chunking | **Pass** | Features are chunked into 4 bento cards (`440-585`), an 8-row POP table (`606-692`), 3 UI screenshots (`706-731`), and 3 `<dl>` architecture specs (`762-766`). |
| 10 | Memory & Decisions | Cognitive Bias (Anchoring / Loss Aversion) | **Needs Work** | `£74.99/yr` (`321`) and `£1.99` intro (`328`) are shown without the `£12.49/mo` (`£149.88/yr`) decoy anchor or `0% renewal hike` comparison, weakening anchoring on `/`. |
| 11 | Memory & Decisions | Cognitive Load | **Needs Work** | Dense unglossed probe telemetry prose (`737-741`) and 13 flat footer links (`834-848`) raise reading friction. |
| 12 | Memory & Decisions | Flow | **Needs Work** | `"Enable Now"` (`424-425`) inside `#heroInteractiveCard` interrupts exploratory flow by routing to `/order?plan=monthly&offer=intro` instead of linking to `/download` or clearly labeling `"Start £1.99 1st-Month Pro"`. |
| 13 | Memory & Decisions | Goal-Gradient Effect | **Needs Work** | Zero step indicator from `/` -> `/download` or `/order` (`"Step 1 of 2: Choose plan -> Instant key & QR"`), and `replayVpnSpeedBars` (`989`) animates static mock numbers rather than user progress. |
| 14 | Memory & Decisions | Hick's Law | **Needs Work** | 12+ interactive elements above the fold (`navDropdownBtn`, `langDropdownBtn`, `Login`, `Get SWEEPR VPN`, `Free Download`, `£1.99`, `Google Play`, `All 5 Free Privacy Tools`, `DE/FR/ES`, 4 POP buttons, `Enable Now`). |
| 15 | Memory & Decisions | Mental Model | **Fail** | `#heroInteractiveCard` (`347-428`) mimics a desktop VPN client UI (`TUNNEL READY`, server pills, `"Enable Now"` button `425`), tricking users into thinking clicking `"Enable Now"` activates a live demo or VPN connection rather than opening `/order` checkout. |
| 16 | Memory & Decisions | Miller's Law | **Pass** | Hero server switcher holds `4` POPs (`355-387`), `#core-architecture-specs` holds `3` cards (`762-766`), and `#homeToolsAndHubsStrip` holds `5` tool tiles (`778-798`). |
| 17 | Memory & Decisions | Peak-End Rule | **Needs Work** | Page ends with a jarring dark external-domain banner (`sweeprdeepblock.com`, `817-828`) instead of a unified SWEEPR VPN conversion/trust peak (e.g., Warrant Canary + Money-Back Guarantee CTA). |
| 18 | Memory & Decisions | Selective Attention | **Pass** | Emerald `.btn-go` (`324`) and `.rack-telemetry-bar` (`293`) draw eyes straight to the hero action and live WireGuard proof. |
| 19 | Memory & Decisions | Serial Position Effect | **Pass** | Strongest proof (`8/8 POPs` & `~723 KB` Windows app) sits first (`318-343`); bottom strip (`770-814`) puts free tools first before hub links. |
| 20 | Memory & Decisions | Working Memory | **Needs Work** | Expects users to recall `£74.99/yr` from `321` when clicking `£1.99` (`328`) or `"Enable Now"` (`424`) — renewal rate (`£12.49/mo`) isn't repeated at the click target. |
| 21 | Memory & Decisions | Zeigarnik Effect | **Needs Work** | `"PROBE RTT Live check…"` (`304`) leaves an open loop if `/api/proof/live-stats` stalls or fails, without a visible retry/status indicator. |
| 22 | System & Design | Doherty Threshold (<400ms) | **Pass** (Web) / **Pass** | Desktop LCP `388ms` (`CLS 0`), Mobile LCP `212ms` (`TBT 114ms`). `replayVpnSpeedBars` completes in `180ms` (`1005`). |
| 23 | System & Design | Fitts's Law | **Fail** | M2 `390px` reports **`16` targets `<24px` and `20` `<44px`** with `3` spacing collisions: `DE`/`FR`/`ES` links (`343`) are `12.1x13px`, `"All 5 Free Privacy Tools"` (`343`) is `239x29.5px`, `"Check My Internet Speed →"` (`516`) is `105.4x33px`, and all 13 `<footer>` links (`835-847`) are `16px` tall. |
| 24 | System & Design | Jakob's Law | **Needs Work** | Nav/hero/footer follow standard SaaS patterns, **but** clicking `"Enable Now"` (`425`) on a simulated VPN widget to go to `/order` violates standard interactive-widget conventions, and `sweepr_order_draft=1` (`server.mjs:4613-4642`) hijacks visits back to `/` into a 302 redirect to `/order`. |
| 25 | System & Design | Occam's Razor | **Needs Work** | 3 redundant POP selection mechanisms (`355, 451, 619`) and duplicate tool directories (`119-194, 778-798`) create unnecessary DOM and interaction redundancy. |
| 26 | System & Design | Paradox of the Active User | **Needs Work** | Skimming users hit `"Free Download"` (`324`) without seeing Authenticode/SHA-256 or OS-specific instructions until after clicking, and `737-741` prose buries specs users scan for. |
| 27 | System & Design | Pareto Principle (80/20) | **Pass** | 80% of buyer value (WireGuard speed, ISP throttling, 30s Wi-Fi device scanner, Smart-TV ACR, transparent price) is surfaced in the top 50% of `/`. |
| 28 | System & Design | Parkinson's Law | **Pass** | Direct `"Free Download"` and `"£1.99"` paths avoid multi-step quiz bloat, though `/?app=1` collapses layout efficiency. |
| 29 | System & Design | Postel's Law | **Needs Work** | OS detection (`1020-1053`) adapts CTA href/label for Windows/Mac/Linux/Android/iOS, **but** iOS routes straight to `.mobileconfig` (`1033`) with `"Install Now"` (`1030`) without telling the user in-page that the App Store app is pre-launch (only buried at `331` & `749`), and `nav.js:530,536` fails to clean up mobile drawer lock on viewport resize to desktop. |
| 30 | System & Design | Tesler's Law | **Pass** | Absorbs networking complexity (MTU `1340`, `fq_codel`, `10.64.0.1` ACR sinkhole) into pre-configured client/router `.conf` defaults. |
| 31 | Interaction / Conversion | Information Scent | **Needs Work** | `"Enable Now"` (`425`) lacks price/checkout scent (`/order`); `"All 5 Free Privacy Tools"` (`343`) misleads vs 7 dropdown tiles (`119-194`). |
| 32 | Interaction / Conversion | Visibility of System Status | **Needs Work** | `#mobileNavDrawer` resize (`nav.js:530,536`) leaves `drawerDisplayAt1440: "block"` and `bodyOverflow: "hidden"` stuck; `selectHeroServer` (`887`) overwrites `heroVpnMeta` with static text regardless of node; `#heroTelPing` initializes as `"Live check…"`. |
| 33 | Interaction / Conversion | Error Prevention | **Needs Work** | `DE/FR/ES` `12.1x13px` links (`343`) cause mis-taps on mobile; `sweepr_order_draft=1` (`server.mjs:4613-4642`) traps users returning to `/` from `/order` in an involuntary 302 loop; `server.mjs:9711` breaks `/?app=1`. |
| 34 | Interaction / Conversion | Fogg Behavior Model | **Needs Work** | Motivation (privacy + Wi-Fi scanner + `£1.99` trial) is strong, **Ability** is hurt by unverified download trust (no SHA-256/SmartScreen note near `324`) and mobile tap collisions, and **Trigger** (`424` `"Enable Now"`) misdirects intent. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

### 6-Stage SaaS Customer Lifecycle Alignment
1. **Discovery & Evaluation:** Strong technical proof (`#livePopTelemetrySection`, `#verified-ui-proof`, `#core-architecture-specs`), weakened by `3` redundant POP selectors, missing `~18 MB` RAM / SHA-256 proof, and missing `/warrant-canary` link.
2. **Signup & Trial/Checkout:** Hero routes cleanly to `/download` (`324`) or `/order?plan=monthly&offer=intro` (`328, 424`), **but** `"Enable Now"` (`425`) masks checkout intent and `328` omits `£12.49/mo` renewal disclosure.
3. **Onboarding & Activation:** Mentions 3 devices + router `.conf` (`321, 755`), **but** lacks a pre-download expectations strip (`Install -> Enter License Key or Scan QR in /dashboard`).
4. **Habit & Adoption:** Showcases recurring habits well (30s Wi-Fi alerts `530-555`, 1-tap Kids Bedtime Pause `566-584`, Smart-TV ACR shield `720`).
5. **Retention & Renewal:** Highlights `£74.99/yr` flat price lock (`321`) and `14-Day Money-Back Guarantee` (`339`), though `0% Year-2 renewal hike` is clearer on `/pricing` than `/`.
6. **Expansion & Advocacy:** Cross-links `Sweepr Complete Security Suite` (`817-828`) to `sweeprdeepblock.com`, lacks any mention of the `"Give 30 Days, Get 30 Days"` referral loop (`server.mjs:4244`).

### 4 SaaS Concepts
- **Time to Value (TTV):** Fast desktop LCP (`388ms`), direct `.exe`/`.dmg` download (`1047`), and 5 free instant browser tools (`778-798`). Degraded on iOS where `"Install Now"` (`1030`) downloads `.mobileconfig` without clear Safari-only / pre-launch explanation above the fold.
- **Self-Serve to Support Handoffs:** `<footer>` (`834-848`) omits `/support` completely on desktop (present only in `#mobileNavDrawer` `285` and JSON-LD `39`)! Users on desktop `/` have no direct footer link to Support or Warrant Canary.
- **Lifecycle Messaging Alignment:** `/` promotes `£1.99` monthly intro (`328, 424`) and `£74.99/yr` (`321`) while omitting the `£48.99` 6-month anchor and `£14.99/yr` Wi-Fi Radar add-on pricing.
- **Involuntary Churn Prevention:** Not directly handled on `/`, though `sweepr_order_draft=1` (`server.mjs:4613-4642`) traps visitors who started `/order` and return to `/` (e.g., to re-read features) in a forced `302 -> /order` redirect unless `?noredirect=1` is appended.

### Responsiveness (`1440 / 768 / 390` + `cond:home-app-embed`)
- **Standard `/`:** `0px` horizontal overflow across `390/768/1440`. Table `#livePopTelemetryTable` (`606`) overflows `515px` inside `300px` at `390px` (masked with `.edge-scroll-mask`). `16` `<24px` tap targets at `390px` (`343` `DE/FR/ES` `12.1x13px`, `835-847` footer `16px`). `#mobileNavDrawer` resize bug (`nav.js:530,536`) leaves `drawerDisplayAt1440: "block"` and `bodyOverflow: "hidden"` after `390 -> 1440` resize.
- **`cond:home-app-embed` (`/?app=1`):** `server.mjs:9711` greedy regex deletes `<link>` stylesheets and JS files between JSON-LD (`39`) and `gtag(` (`59`), causing `240px` horizontal overflow at `768px`, `204ch` prose lines at `1440px`, `858px`-tall static nav, and `31` tap targets `<24px` at `390px`.

### Privacy / Legal "Irony" Check
- Entity matches canonical `SWEEPR VPN (UK Sole Trader)` (`39, 852`), zero personal names or `"SWEEPR VPN Inc."`.
- GA4 (`G-7D28EEMNXX`, `53-59`) is disclosed in `/privacy` and disabled on `?app=1` (`server.mjs:9708-9711` — albeit with the broken regex).
- **Irony / Trust Gaps:** Missing `/warrant-canary` and `/support` links in `<footer>` (`834-848`); `sweepr_order_draft` cookie (`server.mjs:4613-4642`) secretly hijacks navigation back to `/` into `/order`.

### OS / Desktop Edge States & CWV / SEO / WCAG 2.2 AA
- **OS Detection (`1020-1053` + `nav.js:736-749`):** Windows -> `/download/SWEEPRVPN.exe` (`740,112 B`), Mac -> `/download/SWEEPRVPN.dmg`, Linux -> `/setup/linux-cli-wireguard`, Android -> Google Play `com.sweepr.vpn`, iOS -> `/download/SWEEPRVPN.mobileconfig` (note: `nav.js:739` overwrites label to `"Install Now"` without mentioning `.mobileconfig` or App Store pre-launch!).
- **SEO / Metadata / OG:** `<title>` `56ch` (<=60), `<meta description>` `156ch` (<=160), canonical + `hreflang` (`en, de, fr, es, x-default`) valid (`11-16`), `og-image.png` present (`28`). JSON-LD (`39`) lists `"iOS"` in `operatingSystem` without pre-launch qualifier.
- **WCAG 2.2 AA Failures:** `span.text-gray-300` `"|"` `1.46:1` (`299, 301, 303`); `h1 -> h3` skip (`436` `sr-only` `h2` followed by `490` `h3`, while `701` has `h2` and `761, 774, 820` drop back to `h3`); `16` interactive targets `<24x24px` at `390px` (`343, 835-847`); stale `?v=` cache-busters (`41, 49, 50, 51`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Eyebrow & Subhead (`website/index.html:315, 321`)
- **Before (`website/index.html:315, 321`):**
  > `1-Click Private VPN • Home Wi-Fi Device Scanner • Protects 3 Devices`
  > `Encrypt public Wi-Fi and stop ISP throttling with a lightweight ~723 KB Windows app, open router .conf files, and built-in smart-home device radar—transparent £74.99/yr price lock with zero renewal hikes.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut generic `"1-Click Private VPN"` and em-dash; specify exact mechanisms (`ChaCha20-Poly1305`, `8 bare-metal 10Gbps POPs`, `~723 KB Authenticode .exe`, `£74.99/yr flat price lock`).
  - *Round 2 (Critique — Pillar A, B1, B3, B7):* Plain-language buyers need clear outcome first, then mechanism; keep under 35 words (`B2`) and mention 3 devices + unlimited router `.conf`.
  - *Round 3 (Refine):* Tighten eyebrow to verifiable technical proof and rewrite subhead with crisp sentence structure, zero em-dashes, and explicit Year-2 price parity.
- **Final Iterated Rewrite:**
  > Eyebrow: `10Gbps WireGuard • 30-Second Local Wi-Fi Scanner • 3 Devices (+ Unlimited Router)`
  > Subhead: `Encrypt public Wi-Fi, expose unknown devices on your home network, and stop evening ISP throttling with a ~723 KB signed Windows app and open router .conf files. Flat £74.99/yr (or £1.99 1st-month intro) with 0% renewal hikes.`

### Item 2: Hero Secondary CTA & Footer/Meta Trust Line (`website/index.html:328, 343`)
- **Before (`website/index.html:328, 343`):**
  > `Or unlock 3-Device Pro from £1.99 →`
  > `Client v2.6.0 (740,112 B / ~723 KB Win) • Probe Verified: 2026-11-25 • 8/8 POPs Online • All 5 Free Privacy Tools • DE · FR · ES`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add renewal rate (`£12.49/mo after Month 1`) to `328` (`B7`, Working Memory) and fix tool count / add SHA-256 preview in `343`.
  - *Round 2 (Critique — B7, Fitts's Law, Protected Registry):* Inline `12.1x13px` `DE · FR · ES` links fail WCAG 2.2 Target Size (`<24px`); also avoid linking `/tools` as `"All 5"` if nav dropdown shows 7 tiles (`B10`).
  - *Round 3 (Refine):* Clarify renewal term right at the CTA and make the Proof Bar clean, accurate, and tap-safe (`min-h-[44px]`).
- **Final Iterated Rewrite:**
  > Secondary CTA: `Start 3-Device Pro — £1.99 Month 1 (renews £12.49/mo, cancel in 1 click) →`
  > Proof Line: `Windows v2.6.0 (740,112 B • Authenticode • SHA-256 B2D1A295…) • 8/8 10Gbps POPs Online • 5 Free Diagnostic Tools • Warrant Canary` *(with `DE / FR / ES` given `min-h-[44px] min-w-[44px]` touch padding)*

### Item 3: Hero Interactive Widget Meta & CTA (`website/index.html:420, 424-425, 887`)
- **Before (`website/index.html:420, 424-425, 887`):**
  > `Instant Connection • 4K Streaming Ready • Wi-Fi & TV Protection On`
  > `Enable Now` *(links to `/order?plan=monthly&offer=intro`)*
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace commodity `"4K Streaming Ready"` with real tunnel mechanism (`ChaCha20-Poly1305 • UDP 51820/443 • 10.64.0.1 DNS`) and rename `"Enable Now"` to `"Get Pro Access — £1.99 Month 1"` so it matches `/order` Mental Model.
  - *Round 2 (Critique — Pillar D Mental Model, B4, B7):* Verb-first CTA (`ux-copy` skill) + clear price + 14-day refund safety.
  - *Round 3 (Refine):* Update both static HTML (`420`) and `selectHeroServer` JS (`887`) so selecting a node preserves real mechanism text.
- **Final Iterated Rewrite:**
  > Meta: `UDP 51820 / Alt 443 • 10.64.0.1 ACR DNS • tmpfs RAM-Only Peer State`
  > Widget CTA: `Unlock Selected Server — £1.99 Month 1 →` *(sub-caption: `Renews at £12.49/mo • 14-day refund`)*

### Item 4: Bento 2 ISP Throttling Copy & Mixed Currency (`website/index.html:492, 508`)
- **Before (`website/index.html:492, 508`):**
  > `Stops your internet provider from slowing down evening Netflix, YouTube, and gaming — and logs verified speed drops so you can claim $20–$40 (£20–£35) off your monthly bill.`
  > `88 Mbps (-82% • Claim $35)`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Align currency to GBP-first (or reactive `data-price` tokens) and avoid promising guaranteed ISP cash refunds without noting it's an illustrative log.
  - *Round 2 (Critique — Pillar A Honesty, B8):* Lines `495-518` sit above Honest Limitations (`755`); label the chart clearly as an illustrative evening-throttling scenario and unify GBP currency.
  - *Round 3 (Refine):* Focus on verifiable HTTP RTT/jitter evidence users can export for ISP complaints, matching `/tools/isp-throttling-test`.
- **Final Iterated Rewrite:**
  > Body: `Stop ISPs from throttling evening video and gaming with encrypted WireGuard routing, and export timestamped RTT and speed-drop logs to dispute slowdowns with your provider.`
  > Bar Label: `88 Mbps (-82% illustrative evening drop)` *(with caption: `Example scenario — measure your own line in 10 seconds:`)*

### Item 5: Suite Banner Contrast & Currency (`website/index.html:817-827`)
- **Before (`website/index.html:820, 826`):**
  > `Sweepr Complete Security Suite — £89.99/yr £164.97/yr`
  > `Bundle All 3 Apps (£89.99/yr) →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace jarring dark `#111315` surface with Mineral Paper bordered rack card (or muted high-craft emerald-tinted footer card) and attach `pricing-config.js` currency reactivity.
  - *Round 2 (Critique — Pillar C Similarity, Pillar D Peak-End):* If it links externally to `sweeprdeepblock.com`, state clearly that it's a separate multi-app checkout and wire currency formatting.
  - *Round 3 (Refine):* Clean, scannable bundle offer without dark-mode clash.
- **Final Iterated Rewrite:**
  > Heading: `Sweepr 3-App Security Suite — £89.99/yr (Save £74.98 vs separate plans)` *(dynamically formatted per selected currency)*
  > CTA: `View 3-App Suite Bundle →`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #129/#310]` — Line `343` links to `/tools` (`"All 5 Free Privacy Tools"`), which is live HTTP 200 (`#250`) while adding `/tools` to `sitemap.xml` remains locked under `#129/#310` stabilization freeze. Any change removing or altering `/tools` internal link anchor equity must respect `#203` internal-link-mesh invariants.
- `[TRIBUNAL_CANDIDATE: #212]` — Reconciling `#verified-ui-proof` (`755`) Honest Limitations with the animated `940 Mbps` / `88 Mbps` mock speed bar (`495-518`) touches `#212` tool honesty & `ACT#313` (Pending Capture `iperf3`). Must NOT fabricate residential `iperf3` numbers; label the widget explicitly as illustrative.
- `[TRIBUNAL_CANDIDATE: #220/#240]` — Updating `SoftwareApplication.operatingSystem` JSON-LD (`39`) to qualify iOS as pre-launch must keep `SWEEPR VPN (UK Sole Trader)` (`#220`) and `sameAs` (`#172`) intact.
- `[TRIBUNAL_CANDIDATE: #250]` — Fixing `span.text-gray-300` (`299-303`) contrast (`1.46:1`), `390px` `<24px` tap targets (`343, 835-847`), stale `?v=` hashes (`41, 49-51`), and `server.mjs:9711` (`?app=1` embed regex) enforces `#250` WCAG AA & strict CSP (`#220`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants#10]` — Removing or scoping `sweepr_order_draft=1` 302-redirect (`server.mjs:4613-4642`) directly affects `0 sweepr-order-draft-redirect` invariant vs checkout recovery behavior.

---

## 9. Actionable Fixes

1. **[P0] Fix `/?app=1` Greedy Regex Destroying CSS/JS (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/server.mjs:9711`
   - **Fix:** Replace `.replace(/<script[^>]*>[\s\S]*?gtag\([\s\S]*?<\/script>/gi, '')` with a narrow regex that matches only `<script>\s*window\.dataLayer[\s\S]*?gtag\([\s\S]*?<\/script>` (or strips only the `G-7D28EEMNXX` config block) so `<script type="application/ld+json">`, `/tailwind.min.css`, `/style.css`, `/pricing-config.js`, and `/nav.js` are preserved. Eliminates `240px` `768px` overflow, `204ch` prose, and unstyled `Times New Roman` inside WebView2/app embeds.
2. **[P1] Fix `#mobileNavDrawer` Desktop Resize Scroll-Lock & Display Leak (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/nav.js:528-555`
   - **Fix:** Add a `window.matchMedia('(min-width: 768px)')` change listener (and `resize` fallback) that calls `setDrawerOpen(false)` and clears `drawer.style.display = ''` and `document.body.style.overflow = ''` above `768px`.
3. **[P1] Fix WCAG 2.2 Target Sizes (`<24px`) & Contrast (`1.46:1`) (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/index.html:299, 301, 303, 343, 516, 835-847`
   - **Fix:** Change `span.text-gray-300` `"|"` (`299, 301, 303`) to `text-gray-500` (`>=4.5:1`) or `role="presentation"` styled border gap; add `min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-2` to `DE`/`FR`/`ES` links (`343`), `"All 5 Free Privacy Tools"` (`343`), `"Check My Internet Speed →"` (`516`), and `<footer>` links (`835-847`).
4. **[P1] Fix Heading Hierarchy (`h1->h3` Skip) (`Effort: Low`, `Impact: Medium`)**
   - **Location:** `website/index.html:436, 446, 490, 530, 566, 596, 701, 735, 761, 774, 820`
   - **Fix:** Promote section/card headings (`446, 490, 530, 566, 596, 761, 774, 820`) from `<h3>` to `<h2>` (keeping visual `text-lg`/`text-xl` classes) and demote sub-heading `735` to `<h3>` under `701` `<h2>`, ensuring clean sequential `h1 -> h2 -> h3` structure.
5. **[P1] Fix Widget Mental Model Trap (`"Enable Now"`) & Surface Authenticode/SHA-256/Warrant Canary (`Effort: Medium`, `Impact: High`)**
   - **Location:** `website/index.html:328, 343, 420, 424-425, 835-848, 887`
   - **Fix:** Rewrite `"Enable Now"` (`425`) to `"Unlock Selected Server — £1.99 Month 1 →"` with `£12.49/mo` renewal microcopy; add SHA-256 (`B2D1A295...`) + Authenticode badge near `#downloadBtn` (`324`); add `/warrant-canary` and `/support` to `<footer>` (`835-848`).
6. **[P1] Synchronize Asset `?v=` Cache-Busters & Remove USD/Count Drift (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/index.html:41, 49-51, 343, 492, 508, 820, 826`
   - **Fix:** Update `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`; remove hardcoded `$20–$40` / `$35` (`492, 508`); wire Suite Bundle (`820, 826`) to currency-aware formatting or remove hardcoded GBP mismatch.
7. **[P2] Cut Redundant Bento POP Selector & Add iOS Pre-Launch Clarity (`Effort: Low`, `Impact: Medium`)**
   - **Location:** `website/index.html:39, 451-480, 1030` & `website/nav.js:739`
   - **Fix:** Replace Bento 1's 4 duplicate POP buttons (`451-480`) with a single `"Inspect all 8 POPs in Live Table ↓"` link; update `nav.js:739` & `index.html:1030` so iOS visitors see `"Install Safari DNS Profile (.mobileconfig)"` + `"iOS App Store app: Pre-launch"` instead of ambiguous `"Install Now"`.
