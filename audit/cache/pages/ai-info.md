# Page Audit: `ai-info` (`/ai-info`)

## 1. Header Metadata
- **Slug:** `ai-info`
- **URL Route:** `/ai-info`
- **File Path:** `website/ai-info.html` (`270` lines)
- **Category:** `utility`
- **Overall Grade:** **C** *(Functional Fact Sheet with Concrete Specs, Degraded by Static Stale Data & Mobile Overflow — accurately consolidates 8 POPs, `tmpfs` `/run/sweepr`, 65 ACR domains, 7-currency plans, and `#direct-answer` (`52` words), yet exposes internal `"GEO"` jargon (`L110`), displays a static `2026-11-25` probe snapshot (`L110, L160`) instead of wiring live `/api/proof/live-stats` hydration (`nav.js:762`), truncates the Windows SHA-256 checksum on the official verification sheet (`L150`), lists GBP-only add-on prices (`L194`), and omits static `.edge-scroll-mask` (`L162`) causing `467px` unmasked mobile table overflow at `390×844`)*
- **Pillar Grades:**
  - **Pillar A (De-AI, Authenticity & Proof of Work):** `C+`
  - **Pillar B (Content Quality & UX Writing):** `C`
  - **Pillar C (Visual Design & Signal-to-Noise):** `C-`
  - **Pillar D (34 UI/UX Laws & Psychology):** `C`
  - **Pillar E (SaaS Lifecycle, Technical UX & VPN Trust):** `C`
- **Viewport Status (M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **HTTP Status:** `200` (or `302 -> /order` if `sweepr_order_draft=1` cookie is set without `?noredirect=1`, `server.mjs:4615-4642`)
  - **`390×844` (Mobile):** `vw: 390`, `scrollWidth: 390`, `overflowPx: 0`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 3` (`maxCh: 43`, `medCh: 37`, `over75: 0`, `under45: 3`), `realContrastFailures: 0`, `tapTargets: 30 total` (`17 < 24×24px`, `19 < 44×44px`, including `Warrant Canary →` `98.8×16px`, `support@sweeprvpn.com` `163.5×19px`, `/support` `55.9×19px`, `/privacy` `51×19px`, 13 footer links `16px` tall), **`tables: 1` (`scrollWidth: 467px` vs `parentClientWidth: 292px`, `overflowsParent: true`, `hasEdgeScrollMask: false`)**
  - **`768×1024` (Tablet):** `vw: 768`, `scrollWidth: 753`, `overflowPx: -15`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 3` (`maxCh: 86`, `medCh: 77`, `over75: 2`), `tables: 1` (`655px` vs `655px`)
  - **`1440×900` (Desktop):** `vw: 1440`, `scrollWidth: 1425`, `overflowPx: -15`, `navHeight: 73px`, `navOverlap: 0px`, `h1: 48px`, `h2: 24px`, `headingSkips: []`, `proseBlocks: 3` (`maxCh: 108`, `medCh: 96`, `over75: 3`), `tables: 1` (`798px` vs `798px`)

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes strongly:** Every section carries hyper-specific SWEEPR VPN proof (`SWEEPR VPN (UK Sole Trader)`, `740,112 B / ~723 KB`, `XPFPBXXLLG7604`, `com.sweepr.vpn`, `lon01.wg.sweeprvpn.com`, `10.64.0.1`, `9526d5e56139`, `65` ACR / `43` CDN safelist). No competitor could paste this page.
- **Proof of Work Gaps:**
  1. **Truncated Windows SHA-256 (`L150`):** On the site's *authoritative verification fact sheet*, Windows `v2.6.0` SHA-256 is truncated to `B2D1A295...DAE1D` (`16` chars instead of the full 64-char digest `B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D` in `warrant-canary.html:172` and `protected-registry.json:2495`)! Neither human users nor AI verification parsers can verify a truncated hash.
  2. **Static `2026-11-25` Probe Table (`L110, L160, L174-181`):** Claims `"Snapshot from our live node health endpoint (/api/vpn/servers & /api/proof/live-stats)"` (`L161`), yet hardcodes a frozen `2026-11-25T15:15:42Z` snapshot and lacks any `[data-live-proof]` attributes (`nav.js:762-804` already supports hydrating `/api/proof/live-stats`!).
  3. **Missing Client Stack & Binary Details (`L150`):** Omits Windows stack (`C# WinForms + WebView2`), macOS stack (`Tauri v2`), macOS exact bytes (`7,960,172 B`), and Android version/size (`v2.5.3 / ~14.6 MB / 15,266,108 B`) despite listing Windows bytes (`740,112 B`).
- **Mechanism Over Adjectives:** Excellent mechanism density (`ChaCha20-Poly1305 AEAD`, `Curve25519`, `BLAKE2s`, `nftables`, `fq_codel AQM`, `TCPMSS 1340`, `tmpfs /run/sweepr`, `L138-161`).
- **AI / Internal Jargon Detected:**
  - `L110`: **`"Authoritative Brand & GEO Reference • Probe Synced 2026-11-25"`** — `"GEO"` (Generative Engine Optimization) is internal marketing team jargon exposed to users in the top pill badge!
- **Cross-Page & Truth Inconsistencies:**
  1. **7-Currency vs. GBP-Only Add-On Pricing (`L191-194`):** `L191-193` carefully list all **7 currencies** (`GBP, USD, EUR, CAD, AUD, CHF, JPY`) for Yearly, 6-Monthly, and Monthly plans (note: `L193` only lists `GBP/USD/EUR` intro prices, omitting `CA$3.99 / A$3.99 / CHF 2.99 / ¥399` intro!), then `L194` lists **ONLY GBP** (`+£14.99/yr | +£9.99/6mo | +£1.99/mo`) for `SWEEPR Wi-Fi Radar & Smart-TV Shield` — omitting USD, EUR, CAD, AUD, CHF, and JPY add-on rates (`protected-registry.json:2395-2465`).
  2. **Mobile Drawer CTA Omission (`L96-102`):** `#mobileNavDrawer` omits the `"Get SWEEPR VPN Pro — Save 50%"` CTA (`/order?plan=annual`) present in `warrant-canary`, `privacy`, `refund`, `terms`, and `support`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence (`website/ai-info.html`) |
|---|---|---|---|
| **B1** | Front-load Information / Inverted Pyramid | **Pass** | `#direct-answer` (`L124-127`, `52` words) and `#eeat-author-byline` (`L113-121`) surface entity, client version, architecture, and 8 POPs immediately above the fold. |
| **B2** | Scannability (Headings, Bullets, Tables) | **Needs Work** | Section 1 `<dl>` (`L131-156`) and Section 2 `<table>` (`L163-183`) scan well on desktop, **but** `3/3` prose blocks exceed `75ch` (`max 108ch`, `median 96ch` at `1440px`), `L150` & `L191-194` are dense inline pipe/comma strings, and mobile table (`L162`) overflows `467px` vs `292px` without `.edge-scroll-mask`. |
| **B3** | Plain Everyday Language for Jargon | **Needs Work** | `"GEO"` (`L110`), `AEAD`, `fq_codel`, `TCPMSS`, `IX`, `RTT`, `p99`, `tmpfs` (`L138-170`) lack brief plain-language glosses for journalists or non-sysadmin buyers checking facts. |
| **B4** | Action-Oriented Labels | **Needs Work** | Endpoint chips (`L201-207`) are clean `48×48px` buttons, but the page has no `"Download Client"` or `"View Plans"` CTA near the top (`L113-127`), and endpoint chips mix raw paths (`/llms.txt`) with mixed labels (`Technical FAQ (/faq)`). |
| **B5** | User Outcomes over Features | **Needs Work** | Fact-sheet style rightly prioritizes raw specs, yet `L142` (`no inbound port forwarding`) and `L150` (`iOS pre-launch`) could state what users can do instead (`router .conf` / `Safari .mobileconfig`). |
| **B6** | Progressive Disclosure | **Needs Work** | Truncated SHA-256 (`L150`) hides the full verification string instead of showing the full 64-char hash + 1-click copy button (or collapsible verification command). |
| **B7** | Helpful Microcopy at Friction Points | **Needs Work** | Missing copy button on `B2D1A295...` SHA-256 (`L150`) and `9526d5e56139` (`L146`); missing explanation of why `US Probe / p99` is higher for SG/TYO (`L180-181`, US-origin probe distance); missing horizontal scroll cue on `390px` table (`L162`). |
| **B8** | Consistent Voice & Tone | **Needs Work** | Crisp authoritative engineering tone undermined by internal `"GEO"` jargon in the hero badge (`L110`). |
| **B9** | Conversational "You/Your" Framing | **Needs Work** | Written entirely in third-person encyclopedia voice (appropriate for an official fact sheet, though Section 3/4 benefits from direct `"Check your..."` / `"Verify..."` guidance). |
| **B10** | Eliminate Redundancy | **Needs Work** | `SWEEPR VPN (UK Sole Trader)`, `10Gbps`, `/run/sweepr`, `8 POPs`, and `740,112 B / ~723 KB` repeat **3–4 times** across badge (`L110`), byline (`L114-118`), `#direct-answer` (`L126`), Section 1 (`L134-154`), and Section 2 (`L160-161`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:**
  - Clean structured layout (`<dl>` grid + 5-column data table + 7-currency bullets + `48×48px` endpoint chips) with `0` real contrast failures and `0` heading skips.
  - **Mobile Table Overflow Without `.edge-scroll-mask` (`L162`):** M2 measured `467px` table inside `292px` parent at `390×844` (`hasEdgeScrollMask: false`) because `L162` has only `class="overflow-x-auto"`, relying on `nav.js:155-157` to add `.edge-scroll-mask` at runtime — which fails whenever `nav.js:28` early-returns (`isHeadlessBot`) or before JS runs!
  - **Prose Measure (`108ch` max / `96ch` median at `1440px`):** `3/3` prose blocks exceed `75ch` (`2/3` at `768px`, `max 86ch`).
  - **Stale Cache-Busters (`L29, L37-39`):** `style.css?v=ed321090` (`a9a7265c`), `pricing-config.js?v=7b348060` (`aa3a77f1`), `nav.js?v=f9d994cf` (`91af9eb5`).
  - **Mobile Tap Targets (`390×844`):** `17` targets `< 24×24px`, `19` `< 44×44px` — specifically `Warrant Canary →` (`L120`, `16px` tall), `support@sweeprvpn.com` (`L134`, `19px`), `/support` (`L134`, `19px`), `/privacy` (`L154`, `19px`), and 13 footer links (`16px`).
- **What to Delete / Cut:**
  1. **Delete `"GEO"` internal acronym** (`website/ai-info.html:110`) -> `"Official Technical Specification & Verification Sheet"`.
  2. **Cut redundant triple-repetition** of `SWEEPR VPN (UK Sole Trader)` and `SWEEPR VPN Engineering` between `#eeat-author-byline` (`L114-116`) and Section 1 first card (`L134`) — keep the byline compact (`SWEEPR VPN Engineering · Client v2.6.0 · Warrant Canary →`) and house full legal/contact metadata in Card 1 (`L133-135`).
  3. **Cut raw static timestamp lock-in (`L110, L160`)** where live `[data-live-proof]` hydration can display live `/api/proof/live-stats` status alongside the verified baseline table.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law / Principle | Verdict | Evidence (`website/ai-info.html` & M2) |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Pass** | Structured `<dl>`, table, and chip grids make the fact sheet easy to inspect on desktop. |
| | 2 | Common Region | **Pass** | 4 clear white/gray rounded cards (`L129, L159, L187, L198`) + `#direct-answer` (`L124`). |
| | 3 | Law of Proximity | **Pass** | `<dt>`/`<dd>` pairs inside `L131-156` and table headers (`L165-171`) align cleanly. |
| | 4 | Law of Prägnanz | **Needs Work** | `L150` (`Client Binaries`) and `L191-194` (`Pricing`) cram 4 platforms / 7 currencies into inline prose strings instead of clean sub-tables or structured rows. |
| | 5 | Law of Similarity | **Pass** | Uniform `<dl>` cards (`L132-155`) and uniform `min-h-[48px]` endpoint buttons (`L201-207`). |
| | 6 | Uniform Connectedness | **Pass** | Divided rows (`divide-y divide-gray-100`, `L173`) and bounded sections keep metrics visually grouped. |
| | 7 | Von Restorff Effect | **Pass** | `#direct-answer` emerald callout (`L124`) stands out clearly at top. |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Pass** | Clean 4-section reference layout; 7 bottom verification chips (`L201-207`) are clearly scoped. |
| | 9 | Chunking | **Needs Work** | `L150` mixes Windows bytes/hash/Store ID, macOS, Android, Linux, and pre-launch iOS into one 38-word run-on line; `L191-194` mixes 7 currencies per line. |
| | 10 | Cognitive Bias | **Needs Work** | Truncating SHA-256 (`B2D1A295...DAE1D`, `L150`) on a *verification fact sheet* plus a frozen `2026-11-25` date (`L110, L160`) weakens authority bias. |
| | 11 | Cognitive Load | **Needs Work** | `3/3` prose blocks > `75ch` at `1440px` (`max 108ch`, `median 96ch`), plus unexplained `GEO`, `AEAD`, `TCPMSS`, `p99`. |
| | 12 | Flow | **Needs Work** | `sweepr_order_draft=1` redirects `/ai-info` -> `/order` (`server.mjs:4615-4642`), blocking pre-checkout verification; unmasked `467px` table (`L162`) lacks mobile scroll affordance. |
| | 13 | Goal-Gradient Effect | **Pass** | Moves smoothly from Summary -> Specs -> Fleet Table -> Pricing -> Machine-Readable Verification Endpoints (`L201-207`). |
| | 14 | Hick's Law | **Pass** | Focused informational layout with clear endpoint links at bottom. |
| | 15 | Mental Model | **Needs Work** | Security/AI auditors looking up hashes expect the **full 64-character SHA-256** (copyable) and a live fleet status badge, not `B2D1A295...DAE1D` and a static date. |
| | 16 | Miller's Law | **Pass** | 4 numbered sections, 6 `<dl>` items, 8 POP rows (`7±2`). |
| | 17 | Peak-End Rule | **Pass** | Ends with clean `48×48px` verification & action chips (`/llms.txt`, `/pad.xml`, `/faq`, `/tools/leak-test`, `/download`, `L201-207`). |
| | 18 | Selective Attention | **Pass** | Bold labels, `font-mono` node IDs (`UK-LON-01`), and `tabular-nums` (`L173`) guide scanning. |
| | 19 | Serial Position Effect | **Pass** | `#direct-answer` (`L124`) leads with core positioning; bottom chips (`L205-207`) finish with actionable paths. |
| | 20 | Working Memory | **Needs Work** | Users comparing GBP add-on (`L194`) against their non-GBP plan (`L191-193`) must navigate to `/pricing` because add-on USD/EUR/CAD/AUD/CHF/JPY figures are missing. |
| | 21 | Zeigarnik Effect | **Pass** | Links to `/warrant-canary` (`L120`), `/tools/leak-test` (`L206`), and `/download` (`L207`) invite next-step verification. |
| **System & Design Principles (9)** | 22 | Doherty Threshold | **Pass** | Static HTML renders immediately. |
| | 23 | Fitts's Law | **Fail** | M2 `390×844`: **`17` non-prose targets `< 24×24px`** and `19` `< 44×44px` (`Warrant Canary →` `16px`, `support@sweeprvpn.com` `19px`, `/support` `19px`, `/privacy` `19px`, 13 footer links `16px`). *(Bottom chips `L201-207` properly pass at `min-h-[48px]`.)* |
| | 24 | Jakob's Law | **Pass** | Follows clean technical spec sheet conventions (`dl` grid + telemetry table + machine endpoints). |
| | 25 | Occam's Razor | **Needs Work** | `"GEO"` (`L110`) and repeated entity/bytes strings (`L114-154`) add redundant words. |
| | 26 | Paradox of the Active User | **Needs Work** | Users wanting to copy the EXE SHA-256 (`L150`) or run a live check get a truncated hash and a static timestamp (`L160`). |
| | 27 | Pareto Principle | **Pass** | Covers 100% of core specs (entity, protocol, seats, ACR blocklist, binaries, POPs, pricing) on one page. |
| | 28 | Parkinson's Law | **Pass** | Compact `270`-line reference document. |
| | 29 | Postel's Law | **Pass** | `support@sweeprvpn.com` wrapped in `<!--email_off-->...<!--/email_off-->` (`L134`), plus `tabular-nums` (`L173`) and `/llms.txt` / `/pad.xml` machine-readable endpoints (`L201-204`). |
| | 30 | Tesler's Law | **Needs Work** | Truncating SHA-256 (`L150`) forces users to click over to `/warrant-canary` to obtain the full checksum. |
| **Interaction & Conversion (4)** | 31 | Information Scent | **Pass** | Strong scent via `/warrant-canary`, `/support`, `/privacy`, `/refund`, `/pricing`, `/llms.txt`, `/smart-tv-acr-blocklist.txt`, `/faq`, `/tools/leak-test`, `/download`. |
| | 32 | Visibility of System Status | **Needs Work** | Static `Probe Synced 2026-11-25` (`L110`) and `2026-11-25T15:15:42Z` (`L160`) look frozen rather than hydrating live POP status via `/api/proof/live-stats` (`nav.js:762`); table (`L162`) lacks static `.edge-scroll-mask` cue on mobile. |
| | 33 | Error Prevention | **Needs Work** | Missing `.edge-scroll-mask` in static HTML (`L162`) hides horizontal scroll fade on mobile (`467px` vs `292px`); GBP-only add-on (`L194`) risks non-UK price confusion; `#mobileNavDrawer` (`L96-102`) omits `Save 50%` CTA. |
| | 34 | Fogg Behavior Model | **Needs Work** | Strong motivation/proof, but truncated SHA-256 (`L150`), stale `2026-11-25` stamp, and missing `#mobileNavDrawer` `Save 50%` CTA soften conversion readiness. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle & 4 Concepts:**
  - **Stage:** Stage 1 (*Discovery & Evaluation — Technical Verification & AI/Press Reference*).
  - **Time to Value (TTV):** Fast specification lookup, slowed on mobile by unmasked `467px` table (`L162`) and truncated SHA-256 requiring a jump to `/warrant-canary` (`L150`).
  - **Self-Serve to Support Handoffs:** Links `/support` (`L134`), `support@sweeprvpn.com` (`L134`), `/faq` (`L205`), `/download` (`L207`), `/tools/leak-test` (`L206`).
  - **Lifecycle Messaging Alignment:** Matches `protected-registry.json` (`SWEEPR VPN (UK Sole Trader)`, `8` POPs, `740,112 B`, `XPFPBXXLLG7604`, `com.sweepr.vpn`, iOS pre-launch, `10.64.0.1`, `65/43` ACR/CDN, `tmpfs /run/sweepr` 8h TTL, `GA4`). **Drifts** by truncating SHA-256 (`L150`), omitting 6 non-GBP add-on currencies (`L194`) & 4 non-GBP/USD/EUR intro currencies (`L193`), and missing Android `v2.5.3` / `~14.6 MB` & Windows/macOS stacks.
  - **Involuntary Churn Prevention:** N/A directly (reference sheet).
- **Responsiveness (`1440 / 768 / 390`):**
  - `0px` horizontal document overflow, **BUT** `390×844` has **1 table overflowing parent (`467px` vs `292px`) without `.edge-scroll-mask`** (`L162`, because `nav.js:28` early-returns in headless Chrome and static HTML omitted `.edge-scroll-mask`!).
  - `1440px`: `3/3` prose blocks >`75ch` (`max 108ch`, `median 96ch`); `768px`: `2/3` (`max 86ch`).
  - `390px`: `17` targets `<24×24px`, `19` `<44×44px` (`Warrant Canary →` `16px`, `support@sweeprvpn.com` `19px`, `/support` `19px`, `/privacy` `19px`, footer `16px`).
  - Shared `nav.js:530` `#mobileNavDrawer` desktop leak applies.
- **Privacy / Legal Irony Check:**
  - `L40-47` loads GA4 (`G-7D28EEMNXX`) and explicitly discloses it in Section 1 (`L154`); `server.mjs:4615-4642` redirects `sweepr_order_draft=1` users back to `/order`.
  - `support@sweeprvpn.com` (`L134`) properly wrapped in `<!--email_off-->...<!--/email_off-->`.
- **OS / Edge States & SEO / CWV / WCAG 2.2 AA:**
  - `<title>` (`57` chars <= 60), `<meta description>` (`147` chars <= 160), `#direct-answer` `52` words (passes `40–60` CI gate `#250`), `AboutPage` + `BreadcrumbList` JSON-LD (`L27`), `speculationrules` (`L234-268`).
  - **WCAG 2.2 AA:** Fails **2.5.8 Target Size** (`17` `<24×24px` at `390px`, including `L120`, `L134`, `L154` inline links and footer). Stale asset hashes (`L29, L37-39`: `ed321090`, `7b348060`, `f9d994cf`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Hero Badge (`website/ai-info.html:110`)
- **Before (`L110`):**
  `"Authoritative Brand & GEO Reference • Probe Synced 2026-11-25"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Purge internal `"GEO"` acronym and frozen `"Probe Synced 2026-11-25"` label.
  - *Round 2 (Critique — Pillar A, B3, B8, Pillar D Visibility):* Pair a clean public label with a `[data-live-proof="summary-ticker"]` / online-node indicator that updates live via `/api/proof/live-stats` (`nav.js:769`).
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Zero internal jargon, live-capable status badge, accurate scope.
- **Final Iterated Rewrite:**
  `"Official Technical Specification • <span data-live-proof=\"online-pops\">8/8</span> Bare-Metal POPs"`

### Item 2 — Client Binaries & Full SHA-256 (`website/ai-info.html:150`)
- **Before (`L150`):**
  `"Windows v2.6.0 (740,112 bytes / ~723 KB, SHA-256 B2D1A295...DAE1D, Microsoft Store XPFPBXXLLG7604), macOS Universal .dmg (~7.6 MB), Android (com.sweepr.vpn), Linux CLI/router .conf. Native iOS App Store app is pre-launch / NOT YET LIVE (iOS uses Safari + WireGuard .conf / .mobileconfig)."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Restore full 64-char Windows SHA-256, add Windows/macOS stacks (`C# WinForms + WebView2`, `Tauri v2`) and Android `v2.5.3` (`~14.6 MB`).
  - *Round 2 (Critique — Pillar A Truth, B2, B7, Pillar D Chunking):* Put each OS on its own bullet line so the 64-character SHA-256 doesn't get buried in a run-on sentence and stays scannable at `390px` (`break-all`).
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* 100% consistent with `protected-registry.json:2489-2512`, full verifiable SHA-256, crisp per-OS bullets.
- **Final Iterated Rewrite:**
  `"• Windows v2.6.0 (C# WinForms + WebView2): 740,112 bytes (~723 KB), Authenticode-signed, Microsoft Store XPFPBXXLLG7604, SHA-256: B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D\n• macOS v2.6.0 (Tauri v2): Universal .dmg, 7,960,172 bytes (~7.6 MB)\n• Android v2.5.3: Google Play (com.sweepr.vpn) + direct APK (~14.6 MB)\n• Linux: Standard WireGuard .conf CLI\n• iOS / iPadOS (Pre-Launch — Not Yet Live): Use Safari Web App + DNS .mobileconfig or official WireGuard .conf QR"`

### Item 3 — Live 8-POP Table Header & 7-Currency Pricing (`website/ai-info.html:160-161` & `L193-194`)
- **Before (`L160-161` & `L194`):**
  `L160-161`: `"2. Verified 8-POP Bare-Metal 10Gbps Fleet (2026-11-25T15:15:42Z)"` / `"Snapshot from our live node health endpoint (/api/vpn/servers & /api/proof/live-stats)..."`
  `L194`: `"SWEEPR Wi-Fi Radar & Smart-TV Shield Add-On: +£14.99/yr | +£9.99/6mo | +£1.99/mo"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Label the table accurately as `"Baseline Probe Benchmark (2026-11-25) + Live UK RTT"` with `[data-live-proof="london-latency"]`, and expand `L193-194` to all 7 currencies from `pricing-config.js:16-120`.
  - *Round 2 (Critique — Pillar A Truth, B2, B7):* Verify every single add-on & intro figure against `protected-registry.json:2389-2466` (`+$19.99/€17.99/CA$26.99/A$29.99/CHF 16.99/¥2,999` yearly, etc.) so zero currency drift exists.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Complete 7-currency parity and honest static-baseline vs live-stat distinction.
- **Final Iterated Rewrite:**
  `L160`: `"2. Verified 8-POP Bare-Metal 10Gbps Fleet (UK Live RTT: <span data-live-proof=\"london-latency\">4.1 ms</span>)"`
  `L161`: `"Probe baseline captured 2026-11-25T15:15:42Z alongside live status from /api/proof/live-stats (volatile tmpfs /run/sweepr, UDP 51820 / alternate UDP 443, TCPMSS 1340, MTU 1420 / 1412 / 1380):"`
  `L193` (intro parity): `"...(1st-Month Intro: £1.99 | $2.99 USD | €2.99 EUR | CA$3.99 CAD | A$3.99 AUD | CHF 2.99 | ¥399 JPY)"`
  `L194`: `"SWEEPR Wi-Fi Radar & Smart-TV Shield Add-On: +£14.99/yr (+£9.99/6mo | +£1.99/mo) | +$19.99/yr (+$12.99/6mo | +$2.99/mo) | +€17.99/yr (+€11.99/6mo | +€2.49/mo) | +CA$26.99/yr (+CA$17.99/6mo | +CA$3.49/mo) | +A$29.99/yr (+A$19.99/6mo | +A$3.99/mo) | +CHF 16.99/yr (+CHF 10.99/6mo | +CHF 2.49/mo) | +¥2,999/yr (+¥1,999/6mo | +¥399/mo)"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — MUST preserve `#direct-answer` (`40–60` words; `L126` is `52` words) and `#eeat-author-byline` (`SWEEPR VPN Engineering`, `L114`), keep `<!--email_off-->` (`L134`), static `#mobileNavDrawer` (`L68`), and `overflow-x-hidden` (`L49`).
- `[TRIBUNAL_CANDIDATE: crm_id:238 / crm_id:220]` — Keep canonical `/ai-info` facts aligned with `#238` (`SWEEPR VPN (UK Sole Trader)`, GA4 disclosure, pre-launch iOS, 8 POPs, `740,112 B`).

---

## 9. Actionable Fixes
1. **[P0] Add static `.edge-scroll-mask` to fleet table wrapper (`website/ai-info.html:162`)** — *Effort: Low | Impact: High* — Change `<div class="overflow-x-auto">` to `<div class="overflow-x-auto edge-scroll-mask has-overflow">` (plus keep `nav.js` dynamic listener) so `390×844` mobile users see the horizontal scroll fade mask even before JS or in headless environments.
2. **[P0] Restore full 64-char Windows SHA-256 (`L150`) + complete 7-currency add-on/intro pricing (`L193-194`) (`website/ai-info.html:150, 193-194`)** — *Effort: Low | Impact: High* — Include `C# WinForms + WebView2`, `Tauri v2`, Android `v2.5.3` (`~14.6 MB`), and all 7 add-on/intro currency tiers matching `pricing-config.js:16-120`.
3. **[P1] Purge `"GEO"` jargon (`L110`), hydrate live `/api/proof/live-stats` via `[data-live-proof]` (`L110, L160`), add `Save 50%` CTA to `#mobileNavDrawer` (`L96-102`), and de-duplicate byline vs Card 1 (`L114-121` vs `L134`)** — *Effort: Low | Impact: Med*.
4. **[P1] Fix `17` `<24×24px` tap targets on `390px` (`L120, L134, L154, L215-227`), constrain prose `<=65ch`, exempt `/ai-info` from `sweepr_order_draft=1` `302` (`server.mjs:4615-4642`), and update stale hashes (`L29, L37-39`: `a9a7265c`, `aa3a77f1`, `91af9eb5`)** — *Effort: Low | Impact: Med*.
