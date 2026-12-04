# Page Audit: `solutions`

## 1. Header Metadata
- **Slug:** `solutions`
- **URL Route:** `/solutions`
- **File Path:** `website/solutions.html` (`342` lines)
- **Category:** `landing-seo` (Knowledge Base Hub — Inline-Dark Template)
- **Overall Grade:** **D+** *(Unverified Throughput Claim, Broken `<h2>` Grammar & Split Mobile Sheet — serves a clean 23-ISP filterable directory with real ASN/MTU specs, but violates `ad_and_marketing_compliance_rules` with an unverified `"achieves 850+ Mbps"` FAQ claim, prints grammatically broken `"All 23 Verified ... Hub"` at `line 164`, breaks `#mobileInstallHelperSheet` into static flow below `<footer>`, flashes a bright-white `#mobileNavDrawer`, exposes `"RAM-ONLY TMPFS"` & `"SWEEPR VPN Security Lab"`, and lacks `pricing-config.js`, `#direct-answer`, and `<aside>`)*
- **Pillar Grades:** Pillar A: **D+** | Pillar B: **C-** | Pillar C: **C-** | Pillar D: **C+** | Pillar E: **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), `0px` nav overlap (`header` `77px`), `2` prose blocks `>75ch` (**`max: 103ch`, `median: 91ch`**), typography `h1=34.4px / h2=23.2px / h3=16.8px`, `0` contrast failures, `8` non-prose targets `<44px` (`0` `<24px`), `0` tables.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), `0px` nav overlap (**`header` wraps to `160.6px`**), `0` prose blocks `>75ch` (`max: 68ch`), `8` targets `<44px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), `0px` nav overlap (`header` `77px`), `0` prose blocks `>75ch` (`max: 34ch`), `0` targets `<24px`, `1` `<44px` (`a.brand` `97`). **Human-UA Mobile Defect (`nav.js:652`):** `#mobileInstallHelperSheet` lacks Tailwind CSS and falls into `position: static` below `<footer>`!

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Specific UK/EU/NA/AU ISPs & ASNs (`BT AS2856`, `Eduroam AS786`, `Community Fibre AS200052`, `TalkTalk AS13285`, `Virgin Media AS5089`, `Sky AS5607`, `Vodafone AS5378`), calibrated MTU specs (`1420 DHCP / 1412 PPPoE / 1380 5G` at `139, 266`), and `~723 KB` Windows binary (`106, 156`).
  - **Fails Swap Test (Commodity Copy):** Spec-dump `.cta-strip` (`155–160`) cloned identically across all 4 hubs, and broken template `<h2>` (`164`).
- **Proof of Work Artifacts & Gaps:**
  - **Critical Compliance / Honesty Violation (`line 265`):** FAQ #1 states: **`"If unencrypted CDN/streaming streams drop below 25 Mbps while a 10Gbps WireGuard tunnel achieves 850+ Mbps, your ISP is applying SNI/DPI traffic shaping."`** Both `"below 25 Mbps"` (unmeasured by `/tools/isp-throttling-test`, which only measures 5 HTTP RTT pings!) and **`"achieves 850+ Mbps"`** directly violate `protected-registry.json:2375` (`0 fabricated iPerf3 throughput numbers (Pending Capture P2-1 / ACT#313)`)!
  - **Gaps:** Cards (`170–261`) show zero ASN/MTU/scenario metadata (just raw `/solutions/...` slugs), and `.hub-telemetry` (`133–136`) is static rather than hydrated from `/api/proof/live-stats`.
- **Mechanism Over Adjectives:** Calibrated MTU breakdown (`1420 / 1412 / 1380` at `139, 266`) is genuinely useful engineering data; `"RAM-ONLY TMPFS"` (`135`) is unglossed server jargon.
- **Opinionated POV:** Strong problem-aware framing around ISP evening shaping, CGNAT, and captive portals.
- **AI Clichés & Template Defects:**
  - **Broken Template Concatenation (`line 164`):** `<h2>All 23 Verified ISP Throttling, Gaming Packet Loss & Network Engineering Hub</h2>` — literally prepended `"All 23 Verified "` onto `<h1>` (`"ISP Throttling... Hub"`), yielding broken English (`"All 23 Verified ... Hub"` instead of `"All 23 Verified ISP & Network Engineering Guides"`).
  - **`(2026)` in `<title>` (`line 6`) & `• 2026` in `.badge` (`line 137`):** Held under `stabilization_freeze_gate` (`P2-1`).
- **Cross-Page / Truth Inconsistencies:**
  1. **Unverified `"850+ Mbps"` & `"25 Mbps"` Claim (`line 265`):** Conflicts with `ad_and_marketing_compliance_rules` (`0 fabricated iPerf3 throughput numbers`) and `/tools/isp-throttling-test` (which runs HTTP RTT pings, not Mbps speed tests).
  2. **Footer Entity Drift (`line 269`):** `© 2026 SWEEPR VPN Security Lab` vs canonical `SWEEPR VPN (UK Sole Trader)` (`#220`/`#240`).
  3. **Held `CONSOLIDATE_301` Links (`P2-1`):** `4` `/solutions/*` links in the `23`-card grid (`170–261`) are slated for `CONSOLIDATE_301` under `P2-1` (`stabilization_freeze_gate`).
  4. **Unlocalized GBP & Missing `pricing-config.js` (`lines 105, 156, 160`):** Hardcodes `£1.99`, `£74.99/yr`, `£6.25/mo`.
  5. **Missing `#direct-answer` & `<aside data-journey-intent>`:** Omits `40–60`-word GEO summary (`ci_quality_gate_invariants`) and `<aside>` bridge (`#250` P2-4a).
  6. **Stale Cache-Buster (`line 29`):** `/nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `.lead` (`139`) immediately summarizes MTU (`1420/1412/1380`) and 23 ISPs, **but** hits `103ch` on `1440px`, lacks `#direct-answer` (`40–60`w), and pushes the 23-card grid below 9 tabs + `.cta-strip` (`141–162`). |
| **B2. Scannability** | **Needs Work** | `2` prose blocks exceed `75ch` (`103ch` max at `1440px`), `23` ungrouped cards (`170–261`) repeat long titles + raw `/solutions/...` slugs, and `<h2>` (`164`) is broken grammar (`"All 23 Verified ... Hub"`). |
| **B3. Plain Everyday Language** | **Needs Work** | `"RAM-ONLY TMPFS"` (`135`), `"ASN peering diagnostics"` (`139`), `"CGNAT"` (`138`), and `"SNI/DPI traffic shaping"` (`265`) lack 1-clause plain-English outcomes for everyday gamers/streamers. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"View Plans (£6.25/mo Yearly)"` (`160`) and `"Install Now"` (`129`) are passive; `"Download Free Scanner"` (`159`) doesn't reference the ISP Throttling Test (`/tools/isp-throttling-test`) that ISP-throttling searchers actually want first! |
| **B5. User Outcomes Over Features** | **Needs Work** | `.cta-strip` (`156`) dumps `"Authenticode-Signed Native Desktop App..."` instead of `"Test if your ISP slows evening streaming or games in 10 seconds"`. |
| **B6. Progressive Disclosure** | **Needs Work** | `9` `.hub-tabs` + `.cta-strip` sit above the 23 ISP guides; `23` guides are dumped in one flat alphabetical list (`Brsk` -> `Zen`) instead of grouped by **UK Broadband (`BT, Virgin, Sky, TalkTalk, Vodafone, YouFibre, Zen`)**, **Mobile/5G/Satellite (`EE, O2, Three, T-Mobile, Starlink`)**, and **Travel/Campus (`Hotel, Train, Eduroam, NHS`)**. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | FAQ (`265`) tells users `/tools/isp-throttling-test` compares `"below 25 Mbps"` vs `"850+ Mbps"`, which the browser probe does *not* measure—creating severe expectation shock when users click through! Also omits `£12.49/mo` post-trial rate (`156`). |
| **B8. Consistent Voice / Tone** | **Needs Work** | Mostly solid technical tone, broken by `line 164` (`"All 23 Verified ... Hub"`) template bug. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Hero (`139`) and `.cta-strip` (`155–156`) omit `"you/your"`, unlike FAQ (`265–266`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Identical `.cta-strip` (`153–162`) pasted across all 4 hubs; `23` raw `/solutions/...` slugs (`172–260`) echo card titles directly above them. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:** High-contrast `#111315` dark design (`0` contrast errors, `0px` overflow), marred by the 4 inline-dark template flaws:
  1. **`#mobileInstallHelperSheet` Static Flow Bug (`nav.js:652`):** Falls below `<footer>` on mobile human UAs (`tailwind.min.css` absent).
  2. **Bright-White `#mobileNavDrawer` (`lines 61, 115`):** Harsh white flash over dark UI.
  3. **`768px` Sticky Header Wrap (`lines 48, 95–113`):** Wraps to `160.6px` tall.
  4. **Prose Measure (`1440px`):** `2` blocks `>75ch` (`max: 103ch`, `median: 91ch`).

### Mandatory "What to Delete / Cut" List
1. **Delete fabricated/unverified `"below 25 Mbps while a 10Gbps WireGuard tunnel achieves 850+ Mbps"` throughput claim (`line 265`)** — violates `ad_and_marketing_compliance_rules` (`ACT#313`) AND misrepresents `/tools/isp-throttling-test` (HTTP RTT/jitter probe).
2. **Delete broken `"Hub"` word in `<h2>` (`line 164`)** — fix `"All 23 Verified ISP Throttling, Gaming Packet Loss & Network Engineering Hub"` -> `"23 ISP Throttling, CGNAT & Latency Guides"`.
3. **Delete raw `<code>/solutions/...</code>` URL slug lines (`lines 172, 176, ..., 260`)** — replace with short region/ASN/MTU pills (`UK Fibre · AS2856 · MTU 1412`).
4. **Delete `"RAM-ONLY TMPFS"` (`line 135`) and `"SWEEPR VPN Security Lab"` (`line 269`)** -> `"DISK-FREE RAM SERVERS"` and `"SWEEPR VPN (UK Sole Trader)"`.
5. **Cut off-context `.cta-strip` copy (`155–160`)** — lead with `/tools/isp-throttling-test` (`Run Free 10s ISP Latency & Jitter Check`) alongside `/download`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Broken `<h2>` (`164`), white `#mobileNavDrawer` (`115`), `160.6px` `768px` header, and static `#mobileInstallHelperSheet` (`nav.js:652`) hurt polish. |
| | Common Region | **Pass** | Clean `#181b1f` card boundaries and borders. |
| | Proximity | **Pass** | Filter bar (`166`) sits directly above the 23-card grid (`169`). |
| | Prägnanz | **Pass** | Clean responsive grid. |
| | Similarity | **Pass** | Consistent emerald `.btn` / `.btn-outline` styling. |
| | Uniform Connectedness | **Pass** | `.hub-tabs` connect all hubs + tools cleanly. |
| | Von Restorff Effect | **Pass** | Active tab (`142`) and `.btn` CTAs stand out clearly. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `23` ungrouped cards (`170–261`) + `9` tabs + `8` nav links + `14` footer links. |
| | Chunking | **Fail** | `23` ISP cards sit in one flat alphabetical wall (`Brsk` to `Zen`), mixing UK fibre, US cable, Australian NBN, hospital Wi-Fi, and trains without region/use-case subheadings; `2` blocks `>75ch` (`103ch`). |
| | Cognitive Bias | **Needs Work** | Unverified `"850+ Mbps"` (`265`) risks buyer skepticism under technical scrutiny. |
| | Cognitive Load | **Needs Work** | `"RAM-ONLY TMPFS"` (`135`), `"ASN peering"` (`139`), `"SNI/DPI"` (`265`), and 23 raw URL paths (`172–260`) raise extraneous load. |
| | Flow | **Needs Work** | Mobile users clicking `"Download Free Scanner"` (`159`) get a broken install sheet below `<footer>` (`nav.js:652`); users clicking `/tools/isp-throttling-test` from `265` won't see Mbps measurements. |
| | Goal-Gradient | **Pass** | Live `#hubFilterCount` (`"23 / 23 shown"`, `300`) updates dynamically. |
| | Hick's Law | **Needs Work** | `23` unchunked cards slow browsing without category filter pills (`UK Fibre`, `5G/Mobile`, `Campus/Travel`). |
| | Mental Model | **Fail** | `265` creates a false Mbps speed-test mental model (`25 Mbps vs 850+ Mbps`) for `/tools/isp-throttling-test` (which measures HTTP RTT/jitter). |
| | Miller's Law | **Fail** | `23` ungrouped cards and `14` footer links far exceed `7±2`. |
| | Peak-End Rule | **Needs Work** | Ends on unverified `"850+ Mbps"` FAQ (`265`), entity mismatch (`269`), missing `<aside>`, and broken mobile sheet (`nav.js:652`). |
| | Selective Attention | **Pass** | Filter bar and `.cta-strip` catch the eye immediately. |
| | Serial Position | **Needs Work** | Alphabetical order puts tiny `Brsk` (`171`) #1 while major UK/US ISPs (`Virgin Media` #20, `Vodafone` #21, `Sky` #13, `TalkTalk` #16) sit near the bottom! |
| | Working Memory | **Pass** | `#hubFilterInput` (`166`) relieves remembering ISP positions. |
| | Zeigarnik Effect | **Needs Work** | Should feature `<aside data-journey-intent>` prompting an instant `/tools/isp-throttling-test` check. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Instant static HTML + client-side filter + `speculationrules` (`306–340`). |
| | Fitts's Law | **Needs Work** | `390px` has `1` `<44px` (`a.brand` `97`), while desktop/tablet have `8` nav/footer links `<44px`. |
| | Jakob's Law | **Needs Work** | White `#mobileNavDrawer` (`115`) clashes with dark page; `nav.js:536` resize overflow lock. |
| | Occam's Razor | **Needs Work** | `23` redundant `<code>/solutions/...</code>` lines (`172–260`). |
| | Paradox of the Active User | **Pass** | `#hubFilterInput` (`166`) lets ISP visitors type `"virgin"` or `"eduroam"` immediately. |
| | Pareto Principle | **Needs Work** | Alphabetical grid buries top UK ISPs (`Virgin Media`, `Sky`, `TalkTalk`, `Vodafone`) in positions 13–21. |
| | Parkinson's Law | **Pass** | Concise `342`-line directory. |
| | Postel's Law | **Pass** | Case-insensitive filter (`296`) accepts partial ISP names or ASNs (if included in text). |
| | Tesler's Law | **Pass** | Distills complex broadband framing into 3 clean MTU presets (`1420 / 1412 / 1380` at `266`). |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | Broken `<h2>` (`164`), raw URL slugs (`172–260`), and inaccurate `265` Mbps claim harm link scent. |
| | Visibility of System Status | **Needs Work** | Static `.hub-telemetry` (`133`), `nav.js:536` resize scroll lock, and `0`-match filter lacks fallback links. |
| | Error Prevention | **Needs Work** | `0 / 23 shown` offers no fallback link to `/tools/isp-throttling-test` or `/support`; `156` omits `£12.49/mo` renewal rate. |
| | Fogg Behavior Model | **Needs Work** | Broken `#mobileInstallHelperSheet` (`nav.js:652`) weakens mobile conversion. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 (Discovery & Problem Diagnosis)** ISP throttling/gaming hub -> should bridge to `/tools/isp-throttling-test` + `/download` + `/pricing`, but omits `<aside data-journey-intent>` (`#250` P2-4a).
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast `#hubFilterInput` (`166`), slowed by alphabetical sorting burying top ISPs and broken mobile install sheet (`nav.js:652`).
  - *Self-Serve to Support Handoffs:* Links `/tools/isp-throttling-test` (`265`) and `/support` (`283`), lacks filter empty-state handoff.
  - *Lifecycle Messaging Alignment:* **Fails** due to `"850+ Mbps"` compliance violation (`265` vs `ACT#313`), `"SWEEPR VPN Security Lab"` (`269` vs `#220`/`#240`), unlocalized GBP (`156, 160`), and missing `£12.49/mo` post-trial rate (`156`).
  - *Involuntary Churn Prevention:* N/A on hub.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, `0px` nav overlap. Fails `1440px` prose measure (`2` blocks `>75ch`, max `103ch`), `768px` header double-row wrap (`160.6px`), mobile human-UA `#mobileInstallHelperSheet` (`nav.js:652`), and `#mobileNavDrawer` resize lock (`nav.js:536`).
- **Privacy / Legal Irony Check:** `gtag.js` (`33–39`) bot-gated and disclosed in `/privacy`; entity drift `"SWEEPR VPN Security Lab"` (`269`).
- **OS / Desktop Edge States:** `nav.js:598-750` rewrites `/download` (`106, 129, 159`), but desktop nav (`106`) stays Windows-centric (`~723 KB`) and mobile install sheet CSS is broken (`nav.js:652`).
- **CWV / SEO / OG / WCAG 2.2 AA:** `<title>` `56` ch (`<=60` PASS, `(2026)` held under `P2-1`); `<meta desc>` `147` ch (`<=160` PASS); `CollectionPage` + `BreadcrumbList` (`40–41`, PASS); `og-solutions.png` (`16`, PASS); `speculationrules` (`306–340`, PASS). Missing `#direct-answer`, `0` contrast/heading-skip issues, `a.brand` (`97`) `<44px` on `390px`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Unverified `"850+ Mbps"` FAQ Claim (`line 265`) `[TRIBUNAL_CANDIDATE: ad_and_marketing_compliance_rules]`
- **Before (`website/solutions.html:265`):**
  > `Run our free 10-second ISP Throttling Test between 19:00 and 23:00. If unencrypted CDN/streaming streams drop below 25 Mbps while a 10Gbps WireGuard tunnel achieves 850+ Mbps, your ISP is applying SNI/DPI traffic shaping.`
- **Round 1 Critique (Editorial Critic):** Directly violates `protected-registry.json:2375` (`0 fabricated iPerf3 throughput numbers (Pending Capture P2-1 / ACT#313)`) AND fails Pillar D Mental Model (our `/tools/isp-throttling-test` measures 5-sample HTTP RTT & jitter, not `25 Mbps` vs `850+ Mbps` throughput).
- **Round 2 Draft & Critique:** Replace fabricated Mbps figures with honest, verifiable indicators: comparing evening latency/jitter spikes (`19:00–23:00`) via `/tools/isp-throttling-test` or testing whether encrypting traffic over 10 Gbps WireGuard UDP stabilizes packet loss and video buffering.
- **Round 3 Critique:** Ensure zero `iPerf3` throughput numbers, keep B3 plain English, and preserve the internal link to `/tools/isp-throttling-test`.
- **A-Grade Final Iterated Rewrite:**
  > `Run our <a href="/tools/isp-throttling-test">free 10-second ISP Latency &amp; Jitter Test</a> between 19:00 and 23:00. If your ping spikes or streaming buffers while encrypted WireGuard UDP traffic stays steady, your ISP is likely shaping or congesting unencrypted routes.`

### Item 2 — Broken Template Grammar `<h2>` (`line 164`)
- **Before (`website/solutions.html:164`):**
  > `<h2>All 23 Verified ISP Throttling, Gaming Packet Loss & Network Engineering Hub</h2>`
- **Round 1 Critique:** Fails Pillar B8 & Pillar A: concatenating `"All 23 Verified "` onto `<h1>` (`"ISP Throttling... Hub"`) produces ungrammatical copy (`"All 23 Verified ... Hub"`).
- **Round 2 Draft & Critique:** Rewrite to grammatical, scannable section heading naming the actual 23 guides.
- **Round 3 Critique:** Concise, clear, no boilerplate repetition of `<h1>`.
- **A-Grade Final Iterated Rewrite:**
  > `<h2>All 23 ISP Throttling, CGNAT &amp; Low-Latency Routing Guides</h2>`

### Item 3 — Telemetry Strip & `.cta-strip` (`lines 135, 155–160`)
- **Before (`website/solutions.html:135, 155-160`):**
  > `10GBPS WIREGUARD · RAM-ONLY TMPFS`
  > `Run the Free 30-Second Home Wi-Fi & ISP Speed Diagnostic` / `Authenticode-Signed Native Desktop App (~723 KB Win) • Free 30s LAN Device Scanner • £1.99 1st-Month Pro Trial (Save 50% Yearly at £74.99/yr)`
  > Buttons: `Download Free Scanner` | `View Plans (£6.25/mo Yearly)`
- **Round 1 Critique:** Fails B3 (`RAM-ONLY TMPFS`), B5/B10 (off-context spec dump copied from `/guides`), and B7 (omits `£12.49/mo` renewal rate).
- **Round 2 Draft & Critique:** Change telemetry to `"DISK-FREE RAM SERVERS · MTU 1420/1412/1380"`, orient `.cta-strip` to ISP throttling & gaming jitter (linking `/tools/isp-throttling-test` + `/download`), and disclose `£1.99` -> `£12.49/mo` / `£74.99/yr`.
- **Round 3 Critique:** Crisp action verbs, exact pricing truth.
- **A-Grade Final Iterated Rewrite:**
  > **Telemetry (`135`):** `10GBPS WIREGUARD · DISK-FREE RAM SERVERS · MTU 1420/1412/1380`
  > **CTA Headline (`155`):** `Check If Your ISP Is Throttling Evening Speeds in 10 Seconds`
  > **CTA Subcopy (`156`):** `Run our browser latency probe or install our ~723 KB Windows WireGuard app. Try Pro for £1.99 month one (then £12.49/mo) or £74.99/yr flat with 14-day refund.`
  > **Buttons:** `Run 10s ISP Test` (`/tools/isp-throttling-test`) | `Download App (~723 KB)` (`/download`)

### Item 4 — Footer Entity Drift (`line 269`)
- **Before (`website/solutions.html:269`):**
  > `© 2026 SWEEPR VPN Security Lab. Open-Source Kernel WireGuard & RAM-Only Servers.`
- **Round 1 Critique:** Violates Protected Registry `#220`/`#240` (`SWEEPR VPN (UK Sole Trader)`).
- **Round 2 Draft & Critique:** Align to canonical entity.
- **Round 3 Critique:** Verified exact match.
- **A-Grade Final Iterated Rewrite:**
  > `© 2026 SWEEPR VPN (UK Sole Trader). Kernel WireGuard & Diskless RAM-Only Servers.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: ad_and_marketing_compliance_rules (#250 / ACT#313)]` — Removing `"achieves 850+ Mbps"` (`line 265`) enforces the protected `"0 fabricated iPerf3 throughput numbers"` guardrail until Pending Capture (`ACT#313`) completes.
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate (P2-1)]` — Stripping `(2026)` from `<title>` (`line 6`) / `.badge` (`137`) AND merging/removing the `4` `CONSOLIDATE_301` `/solutions/*` URLs in `170–261` are explicitly held under `P2-1` until GSC indexed > `47/94`.
- `[TRIBUNAL_CANDIDATE: entity_and_compliance_decisions (#220, #240)]` — Aligning `"SWEEPR VPN Security Lab"` (`269`) to `"SWEEPR VPN (UK Sole Trader)"`.
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Adding `#direct-answer` (`40–60`w) + E-E-A-T byline and `<aside data-journey-intent>` (`P2-4a`) must preserve `<25%/<30%` 5-gram Dice overlap.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** Remove unverified `"below 25 Mbps while a 10Gbps WireGuard tunnel achieves 850+ Mbps"` throughput claim from `website/solutions.html:265` `[TRIBUNAL_CANDIDATE: ad_and_marketing_compliance_rules]`, replacing with honest RTT/jitter testing copy matching `/tools/isp-throttling-test`.
2. **[P0 | Effort: Low | Impact: High]** Fix `#mobileInstallHelperSheet` (`nav.js:652`) on `website/solutions.html` with scoped fixed bottom-sheet CSS so mobile human visitors don't see it statically below `<footer>`.
3. **[P0 | Effort: Low | Impact: High]** Fix broken `<h2>` grammar at `website/solutions.html:164` (`"All 23 Verified ... Hub"` -> `"All 23 ISP Throttling, CGNAT & Low-Latency Routing Guides"`).
4. **[P1 | Effort: Low | Impact: High]** Align footer entity (`269`) from `"SWEEPR VPN Security Lab"` to `"SWEEPR VPN (UK Sole Trader)"` `[TRIBUNAL_CANDIDATE: entity_and_compliance_decisions]`, and replace `"RAM-ONLY TMPFS"` (`135`) with `"DISK-FREE RAM SERVERS"`.
5. **[P1 | Effort: Low | Impact: Med]** Tailor `.cta-strip` (`153–162`) to `/tools/isp-throttling-test` + `/download`, load `pricing-config.js?v=aa3a77f1` with `£12.49/mo` renewal disclosure, and update `nav.js?v=e9ff01fc` (`29`) -> `?v=91af9eb5`.
6. **[P1 | Effort: Low | Impact: Med]** Dark-theme `#mobileNavDrawer` (`61, 115`), fix `nav.js:536` resize scroll lock, fix `768px` header 2-row wrap (`160.6px`), and constrain `.lead, main p` to `max-width: 65ch` (`103ch` -> `<=75ch`).
7. **[P2 | Effort: Low | Impact: Med]** Group the 23 cards (`170–261`) into **UK Fibre & Cable (`10`)**, **5G / Mobile / Satellite (`6`)**, and **Travel, Campus & NA/AU (`7`)**, replace raw `/solutions/...` slugs (`172–260`) with `ASN · MTU` pills, add filter empty-state fallback (`288–304`), and add `#direct-answer` + `<aside data-journey-intent>` `[TRIBUNAL_CANDIDATE: #250]`.
