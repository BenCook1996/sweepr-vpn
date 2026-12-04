# Page Audit: `solutions--rogers-ignite-canada-isp-throttling`

## 1. Header Metadata
- **Slug:** `solutions--rogers-ignite-canada-isp-throttling`
- **URL Route:** `/solutions/rogers-ignite-canada-isp-throttling`
- **File Path:** `website/solutions/rogers-ignite-canada-isp-throttling.html` (`272` lines, `22,693` B, `inline-dark` template)
- **Category:** `landing-seo`
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **C-** | B: **C-** | C: **D+** | D: **D+** | E: **D**
- **Viewport Status (M2 Chrome 158 CDP):**
  - `1440×900`: `overflowPx: -15` (`0px` overflow), `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 109ch` (`median: 85ch`, `3` prose blocks `>75ch`), `minContrast: 5.7:1` (`0` real failures), `tap<24: 2` (`tap<44: 7`), `table: 978/980 (ov:false, mask:false)`.
  - `768×1024`: `overflowPx: -15`, `navHeight: 160.6px` (header wraps to 2 rows), `overlapPx: 0`, `maxCharsPerLine: 90ch` (`median: 82ch`, `3` `>75ch`), `tap<24: 2` (`tap<44: 7`), `table: 711/713 (ov:false, mask:false)`.
  - `390×844`: `overflowPx: 0`, `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 39ch` (`median: 36ch`), `tap<24: 2` (`tap<44: 3`), `table: 348/350 (ov:false, mask:false)`.
  - **Human-UA / Mobile-UA M2 Bugs:** `nav.js:173-199` injects unstyled `.sweepr-pre-copy` button below `<pre>` (`lines 161, 172`) with duplicate `39×39px` visible SVGs; `nav.js:652` `#mobileInstallHelperSheet` drops into `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Stronger Specifics:** Correctly targets Canadian `Rogers Ignite` (`AS812`, `Hitron` & `XB7/XB8` gateways in Ontario/Atlantic Canada) and **honestly** cites nearest POP `US-NYC-01` (`nyc01.wg.sweeprvpn.com`, respecting `#212` no-`CA-TOR` POP rule).
  - **Weak Generic Blocks:** `.cta-strip` (`line 184`) and table (`line 168`) rely on generic SNI/bufferbloat phrasing (`"Full upstream plan saturation"`) without Rogers trace evidence.
- **Proof of Work Gaps:**
  - `.card` (`line 157`) claims `"pushes upstream queue delays well past 100ms"` and table (`line 168`) claims `"Full upstream plan saturation"` with zero Rogers DOCSIS 3.1 `mtr` or waveform bufferbloat capture (`P3-3`).
- **Mechanism Over Adjectives:** Explains DOCSIS evening upstream queue saturation and SNI inspection (`157–158`), though misses the hardware reality of Rogers `XB7/XB8` gateways (which have no native WireGuard client UI).
- **AI Clichés Detected:**
  - **Truncated `TechArticle.headline` (`line 98`):** `"Rogers Ignite Canada ISP Throttling Fix: Stop | SWEEPR VPN"` — awkwardly cut off at `"Stop"`!
  - `0` `"seamless"`/`"elevate"` clichés, `0` em-dashes.
- **Cross-Page / Product Truth Inconsistencies (`protected-registry.json`):**
  - **Severe Canadian Currency & Locale Drift (`lines 2, 11, 25, 107, 184`):** Page targets Canada (`Rogers Ignite Canada`), yet sets `<html lang="en-GB">` (`line 2`), `og:locale="en_GB"` (`line 11`), JSON-LD `priceCurrency: "GBP"` (`line 25`), nav `"Pricing (£1.99 Trial)"` (`line 107`), and `.cta-strip` (`line 184`) leads with GBP (`£1.99 / £12.49`) with only parenthetical `(~$15.99 USD / CA$21.99 CAD)` on monthly while leaving 6-month (`£48.99`), annual (`£74.99/yr`), and add-on (`+£14.99/yr`) in GBP instead of canonical CAD (`CA$3.99` intro / `CA$21.99/mo` / `CA$85.99/6mo` / `CA$131.99/yr` / `+CA$26.99/yr`)!
  - **`line 98` JSON-LD `TechArticle.description`:** Mentions `"IPTV/4K streaming slowdowns"` (`AGENTS.md` Principle 2: avoid `"IPTV"` piracy-associated phrasing in ad/schema copy).
  - **`line 25` JSON-LD `SoftwareApplication`:** Lists `"iOS"` without pre-launch qualifier (`#220/#240`) and legacy `/SWEEPRVPN.exe`.
  - **`line 235` Stale Asset Hash:** `nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)
| Principle | Verdict | Evidence & Line/Selector Notes |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`line 144`, 45w) puts `US-NYC-01` + `MTU 1420` first, though `<h1>` (`line 139`, 81c) stacks generic `"Speed Throttling & DPI Traffic Shaping"`. |
| **B2. Scannability** | **Needs Work** | `109ch` max prose (`1440px`); `.cta-strip` (`line 184`) mashes 3 currencies (`£`, `$`, `CA$`) and 4 plan prices into a single dense 43-word block. |
| **B3. Plain Language for Jargon** | **Needs Work** | `DOCSIS 3.1 bufferbloat`, `AS812`, `TLS SNI metadata` (`144`), and `upstream plan saturation` (`168`) lack a brief plain-English explanation of why uploads/streams lag when neighbors share cable capacity. |
| **B4. Action-Oriented Labels** | **Pass** | `"Secure Rogers Ignite Speeds"` (`187`), `"Test Rogers Speed →"` (`210`), `"Compare VPN Renewals"` (`211`) are verb-driven. |
| **B5. Outcomes Over Features** | **Needs Work** | Bento (`lines 151–153`) lists raw specs (`Rogers Ignite XB7`, `1420 MTU / UDP 51820`) rather than customer outcomes. |
| **B6. Progressive Disclosure** | **Pass** | Moves clearly from `#direct-answer` -> bento -> DOCSIS cause -> traceroute -> table -> `.conf`. |
| **B7. Helpful Microcopy at Friction** | **Fail** | **Two major friction gaps:** (1) `line 188` invites users to `"Configure Asus / Router VPN"` without warning that Rogers Ignite `XB7`/`XB8` gateways do **not** have a WireGuard client UI (users must put the XB7/XB8 in **Bridge Mode** before attaching an Asus/GL.iNet router, or run the app directly on Windows/macOS/Android!); (2) `lines 162–163` (`traceroute -n` and `ping -M do -s 1392`) are Linux-only flags that fail on Windows (`tracert -d` / `ping -f -l 1392`) and macOS (`ping -D -s 1392`). |
| **B8. Consistent Voice & Tone** | **Needs Work** | Mixed GBP + CAD currency (`107, 184`) breaks local Canadian voice and trust. |
| **B9. Conversational "You/Your"** | **Needs Work** | Zero `"you/your"` across `lines 139–181` (`"work-from-home and backup schedules"`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `US-NYC-01` (`138, 144, 152, 161, 167, 207`) and `MTU 1420` (`7, 144, 153, 171, 174`) across adjacent blocks. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & AI Tells:** `inline-dark` shell with pill badge (`138`), 3-card `.grid-3` (`150–154`), and gradient `.cta-strip` (`59`).
- **Live M2 Visual Defects:**
  - Human-UA `<pre>` dual-SVG `39×39px` copy button (`nav.js:173-199`) on `lines 161, 172`.
  - Mobile human-UA `#mobileInstallHelperSheet` (`nav.js:652`) drops to `position: static` below `<footer>`.
  - `109ch` max prose (`1440px`); `768px` header wraps to `160.6px`; `<table>` (`166`) lacks `.edge-scroll-mask`.
  - Footer (`231`) has stray `|` and omits `/terms` and `/warrant-canary`.

### What to Delete / Cut
1. **Cut GBP-primary pricing (`lines 25, 107, 184`)** on this Canadian page — replace with canonical CAD (`CA$3.99` Month 1 -> `CA$21.99/mo`, `CA$131.99/yr` Save 50%, `+CA$26.99/yr` add-on), or load `pricing-config.js` so `CAD` renders dynamically.
2. **Cut `"IPTV/"` from `TechArticle.description` (`line 98`)** and fix truncated headline `"Fix: Stop | SWEEPR VPN"` (`line 98`).
3. **Cut `"past 100ms"` (`line 157`) and `"Full upstream plan saturation"` (`line 168`)** unverified `P3-3` claims.
4. **Cut Linux-only `ping -M do -s 1392` without Windows/macOS equivalents (`lines 162–163`)**.
5. **Cut stray `|` (`line 231`), `en_GB` locale (`lines 2, 11`), and un-qualified `iOS` JSON-LD (`line 25`)**.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology
| Category | Law | Status | Page-Specific Evidence |
|---|---|---|---|
| **Perception (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Broken dual-SVG `<pre>` copy button (`nav.js:173-199` on `161, 172`) lowers engineering craft. |
| | 2. Common Region | **Pass** | `.card` (`157`), `#direct-answer` (`142`), `.cta-strip` (`182`), `<aside>` (`202`) form clear blocks. |
| | 3. Proximity | **Needs Work** | `768px` header wraps to `160.6px`. |
| | 4. Prägnanz | **Needs Work** | `.cta-strip` (`182`) and `<aside>` (`202`) stack two competing action panels. |
| | 5. Similarity | **Needs Work** | Inline `code` (`158`), `#direct-answer` links (`#34d399`), and `<ul>` links (`#38bdf8`) vary styles. |
| | 6. Uniform Connectedness | **Pass** | `.grid-3` (`150–154`) shares uniform card borders. |
| | 7. Von Restorff | **Needs Work** | Multiple emerald `.btn` actions (`110, 187, 210`) + `Install Now` (`133`) split focus. |
| **Memory & Decision (14)** | 8. Choice Overload | **Needs Work** | `line 184` mixes 3 currencies + 4 plans + add-on, followed by 4 cross-links (`195`) and 2 `<aside>` buttons (`210–211`). |
| | 9. Chunking | **Fail** | `line 184` (`"£1.99 (£12.49 regular; ~$15.99 USD / CA$21.99 CAD), six-month pricing sits at £48.99..."`) forces readers to mentally convert GBP to CAD mid-sentence! |
| | 10. Cognitive Bias | **Needs Work** | Foreign currency friction (`£` on a Canadian ISP page) reduces local trust and creates purchase hesitation. |
| | 11. Cognitive Load | **Fail** | `109ch` prose (`1440px`) + GBP->CAD math (`184`) + Linux-only CLI (`162–163`) + omitted XB7/XB8 Bridge Mode step (`188`). |
| | 12. Flow | **Needs Work** | Nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download` instead of `/tools/whats-on-my-wifi`; nav `"Pricing (£1.99 Trial)"` (`107`) shows GBP to Canadians. |
| | 13. Goal-Gradient | **Pass** | Flows logically from Rogers DOCSIS bottleneck -> NY PoP check -> `.conf` -> speed test. |
| | 14. Hick's Law | **Needs Work** | Four competing CTAs across `.cta-strip` (`187–188`) and `<aside>` (`210–211`). |
| | 15. Mental Model | **Fail** | Doesn't clarify that Rogers `XB7`/`XB8` gateways lack native WireGuard client support (need Bridge Mode + Asus/GL.iNet router, or desktop app directly) and doesn't note Ontario->NYC adds a slight US hop for Canadian-only services. |
| | 16. Miller's Law | **Pass** | 3 bento cards (`150–154`), 3 table rows (`168`), 5 nav links (`106–110`). |
| | 17. Peak-End Rule | **Needs Work** | Ends with static `#mobileInstallHelperSheet` (`nav.js:652`) and missing `/terms` (`219–233`). |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`142`) and `.cta-strip` (`182`) draw attention effectively. |
| | 19. Serial Position | **Needs Work** | `<h1>` (`139`, 81c) opens with generic `"How to Stop..."`. |
| | 20. Working Memory | **Needs Work** | Forces Canadian buyers to keep GBP-to-CAD prices (`184`) and Bridge Mode prerequisites in mind. |
| | 21. Zeigarnik Effect | **Pass** | `"Test Rogers Speed →"` (`210`) + `"Compare VPN Renewals"` (`211`) offer strong diagnostic/economic hooks. |
| **System (9)** | 22. Doherty Threshold | **Pass** | `22.7 KB` static HTML renders fast. |
| | 23. Fitts's Law | **Fail** | `390px`: `2` targets `<24px` (`tap44: 3` — `140` byline `22px`, `146` `#direct-answer` link `18px`). `768/1440px`: `7` targets `<44px`. |
| | 24. Jakob's Law | **Fail** | Canadian page defaults to GBP (`25, 107, 184`) & `en_GB` (`2, 11`); nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download`; footer omits `/terms`. |
| | 25. Occam's Razor | **Needs Work** | Duplicate `.cta-strip` (`182`) and `<aside>` (`202`) + mixed currency text (`184`). |
| | 26. Paradox of Active User | **Fail** | Windows/macOS Rogers users copying `traceroute -n` / `ping -M do` (`162–163`) hit immediate CLI errors. |
| | 27. Pareto Principle | **Pass** | Correctly routes AS812 East Canada users to `US-NYC-01` (`MTU 1420`) without inventing a non-existent Toronto POP (`#212`). |
| | 28. Parkinson's Law | **Needs Work** | `109ch` prose and currency conversion paragraph (`184`) slow purchase decisions. |
| | 29. Postel's Law | **Fail** | Only provides Linux `traceroute`/`ping -M do` (`162–163`); lacks Windows `tracert`/`ping -f -l` and macOS `ping -D -s`. |
| | 30. Tesler's Law | **Fail** | Forces Canadian visitors to manually convert `£48.99` / `£74.99` / `+£14.99` to CAD instead of presenting canonical CAD pricing or loading `pricing-config.js`! |
| **Interaction (4)** | 31. Information Scent | **Fail** | `line 106` (`/download` as Scanner) and `line 107` (`Pricing (£1.99 Trial)` for Canadians) break scent. |
| | 32. Visibility of System Status | **Fail** | Human-UA `<pre>` copy button (`nav.js:173-199`) renders both copy and check SVGs (`39×39px`) simultaneously. |
| | 33. Error Prevention | **Fail** | Missing warning that Rogers `XB7`/`XB8` cannot import `.conf` without Bridge Mode + downstream router (`188`), and missing Windows/macOS CLI equivalents (`162–163`). |
| | 34. Fogg Behavior Model | **Needs Work** | GBP-only pricing on a Canadian ISP page (`107, 184`) creates unnecessary checkout friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle:** **Discovery** respects POP honesty (`US-NYC-01`, no fake `CA-TOR`), **Evaluation & Signup** fail Canadian localization (`en-GB`, `GBP` prices at `lines 2, 11, 25, 107, 184`), and **Onboarding** omits `XB7`/`XB8` Bridge Mode requirement (`188`).
- **4 SaaS Concepts:**
  - *Time to Value:* Drops when Canadian users hit GBP-primary pricing (`lines 107, 184`) or Linux-only `ping -M do -s 1392` (`lines 162–163`) on Windows/macOS machines.
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`line 229`) and `.cta-strip` links `/setup/asuswrt-merlin-vpn-router` (`line 188`), **but** lacks an `XB7`/`XB8` Bridge Mode prerequisite handoff before router setup.
  - *Lifecycle Messaging Alignment:* Drifts from canonical `CAD` prices (`CA$3.99 / CA$21.99 / CA$85.99 / CA$131.99 / +CA$26.99`) in `protected-registry.json` (`lines 25, 107, 184`), though `<aside>` (`line 211`) aligns well by linking `/tools/vpn-renewal-price-checker`.
  - *Involuntary Churn Prevention:* `.cta-strip` (`line 184`) states `14-day guarantee` and `<aside>` (`line 211`) contrasts `"legacy VPN renewal hikes"`, **but** `line 184` omits SWEEPR's own `0% Year-2 renewal price-lock` and `1-click cancellation` pledge, while GBP-primary billing friction (`lines 25, 107, 184`) plus unflagged `XB7/XB8` Bridge Mode hardware barriers (`line 188`) create FX-surprise and router-abandonment churn risks.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, `109ch` max prose (`1440px`), `160.6px` wrapped header (`768px`), missing `.edge-scroll-mask` (`166`), static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony & Compliance:** `G-7D28EEMNXX` disclosed (`90–96`), `SWEEPR VPN (UK Sole Trader)` accurate (`98, 140, 218`), **missing `/terms` in `<footer>` (`219–233`)**. `line 98` mentions `"IPTV/4K"` — strip `"IPTV/"` per `AGENTS.md` Principle 2.
- **CWV / SEO / WCAG 2.2 AA & CI Gate:** Title `52c`, Desc `141c`, `#direct-answer` `45w` (`40–60`), `0` `FAQPage`/`HowTo`. `2` `<24px` mobile tap targets (`140, 146`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `TechArticle.headline/description` (`line 98`) + `<h1>` + `.lead` (`lines 139, 141`)
- **Before:**
  - `JSON-LD (line 98)`: `headline: "Rogers Ignite Canada ISP Throttling Fix: Stop | SWEEPR VPN"`, `description: "...IPTV/4K streaming slowdowns..."`
  - `H1 (line 139)`: `"How to Stop Rogers Ignite Broadband Canada Speed Throttling & DPI Traffic Shaping"` (`81c`)
  - `.lead (line 141)`: `"Rogers Ignite Hitron and XB7/XB8 gateways across Ontario and Atlantic Canada sit on deeply buffered DOCSIS segments where evening ISP queue management throttles high-volume uploads, cloud backups, and peer syncs."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix truncated `line 98` headline and strip `"IPTV/"`; shorten H1 and rewrite `.lead` in `"you/your"` voice.
  - *Round 2 (Critique — Pillar A, B1, B9, AGENTS.md):* Preserve `Rogers Ignite`, `AS812`, `XB7/XB8`, and `DOCSIS` so Swap Test stays Canada-specific.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `JSON-LD (line 98)`: `headline: "Fix Rogers Ignite Canada Speed Throttling | SWEEPR VPN"`, `description: "Stop Rogers Ignite (AS812) evening speed throttling, DOCSIS 3.1 bufferbloat & 4K streaming slowdowns with 10Gbps WireGuard (MTU 1420)."`
  - `H1`: `"Stop Rogers Ignite Evening Throttling & Cable Bufferbloat"` (`57` chars)
  - `.lead`: `"If your Rogers Ignite XB7 or XB8 connection slows down during peak evening hours in Ontario or Atlantic Canada, shared DOCSIS cable queues and traffic inspection are often throttling your uploads and 4K streams."`

### Item 2: `#direct-answer` (`line 144`, `40–60` words)
- **Before (`45` words):** `"Securing Rogers Ignite AS812 DOCSIS circuits via SWEEPR VPN's nearest North America East 10 Gbps node (US-NYC-01, nyc01.wg.sweeprvpn.com, MTU 1420) conceals TLS SNI metadata from evening traffic shapers. ChaCha20 encapsulation and 10.64.0.1 DNS keep upstream backups and cloud syncs predictable across three devices and routers."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Keep `40–60` words (`48w`), translate `TLS SNI metadata`, and clarify `XB7/XB8` Bridge Mode vs desktop client.
  - *Round 2 (Critique — B3, B7, CI Gate 40–60w):* Confirm `43` words (`40–60`) and exact `US-NYC-01` POP honesty.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`43` words):** `"Encrypting Rogers Ignite AS812 traffic through SWEEPR VPN's nearest East Coast 10 Gbps node (US-NYC-01, nyc01.wg.sweeprvpn.com, MTU 1420) hides destination hostnames from evening traffic shapers. ChaCha20 tunneling and 10.64.0.1 DNS stabilize uploads across three devices or a router behind a bridged XB7/XB8 gateway."`

### Item 3: Diagnostic `<pre>` (`lines 161–163`) + Table (`line 168`)
- **Before:**
  - `lines 161–163`: `# Trace US-NYC-01 transit hop and verify WireGuard MTU cleanly / traceroute -n nyc01.wg.sweeprvpn.com / ping -M do -s 1392 nyc01.wg.sweeprvpn.com`
  - `line 168`: `"Peak Cloud Upload Stability | Erratic pacing / stalls | Full upstream plan saturation"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Provide Windows (`tracert`/`ping -f -l`) + macOS (`ping -D -s`) + Linux (`ping -M do`) commands (`B7`), and remove unverified `"Full upstream plan saturation"` (`P3-3`).
  - *Round 2 (Critique — Pillar A, Postel's Law):* Ensure `1392 + 28 = 1420` MTU match is briefly explained.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `lines 161–163`:
    `# Windows CMD: trace NY ingress & verify 1420 MTU (1392 payload + 28B header)`
    `tracert -d nyc01.wg.sweeprvpn.com`
    `ping -f -l 1392 nyc01.wg.sweeprvpn.com`
    `# macOS: ping -D -s 1392 ... | Linux: ping -M do -s 1392 nyc01.wg.sweeprvpn.com`
  - `line 168`: `"Peak Cloud Upload Stability | SNI/bulk-port shaping stalls | Encrypted UDP avoids host shaping"`

### Item 4: `.cta-strip` (`lines 184, 188`) — Canonical CAD Localization + Bridge Mode Caveat
- **Before:**
  - `line 184`: `"Monthly access introduces at £1.99 (£12.49 regular; ~$15.99 USD / CA$21.99 CAD), six-month pricing sits at £48.99 (35% lower), or pick annual billing at £74.99/yr (50% savings) plus optional +£14.99/yr Wi-Fi Radar & TV Shield across 3 endpoints under a 14-day guarantee."`
  - `line 188`: `"Configure Asus / Router VPN"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace GBP-primary wall with canonical Canadian CAD pricing from `protected-registry.json` (`CA$3.99` intro / `CA$21.99/mo` / `CA$131.99/yr` Save 50%, `+CA$26.99/yr` add-on).
  - *Round 2 (Critique — B2, B7, CRO):* Mention `XB7/XB8` Bridge Mode prerequisite right in `.cta-strip` or button context so Canadian router buyers don't hit a wall.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 184`: `"Stabilize Rogers Ignite speeds from CA$3.99 for Month 1 (renews CA$21.99/mo) or lock CA$131.99/yr (50% off, 0% renewal hike) across 3 devices + a router behind bridged XB7/XB8. Includes a 14-day refund guarantee."`
  - `line 188`: `"Router Setup (XB7/XB8 Bridge)"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: PRICING_CURRENCY_TRUTH]` — `lines 2, 11, 25, 107, 184`: Canadian page hardcodes `en-GB` & `GBP` prices instead of canonical `CAD` (`CA$3.99 / CA$21.99 / CA$85.99 / CA$131.99 / +CA$26.99`).
- `[TRIBUNAL_CANDIDATE: CRM_220_240_IOS_PRELAUNCH]` — `line 25` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier.
- `[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — `lines 157, 168` cite unverified `"past 100ms"` and `"Full upstream plan saturation"`.
- `[TRIBUNAL_CANDIDATE: AGENTS_MD_AD_POLICY]` — `line 98` `TechArticle.description` includes `"IPTV/4K"`; remove `"IPTV/"`.

---

## 9. Actionable Fixes
1. **[P1] Localize Page to Canada (`en-CA` & Canonical `CAD` Pricing / Load `pricing-config.js`)** (`Effort: Low`, `Impact: High`) — `website/solutions/rogers-ignite-canada-isp-throttling.html:2,11,25,107,184`: Update `lang="en-CA"`, `og:locale="en_CA"`, JSON-LD `CAD`, and `.cta-strip` / nav pricing to canonical `CAD` (`CA$3.99 / CA$21.99 / CA$85.99 / CA$131.99`).
2. **[P1] Fix `inline-dark` `<pre>` dual-SVG copy button & static `#mobileInstallHelperSheet`** (`Effort: Low`, `Impact: High`) — `lines 26-82, 235` & `website/nav.js:173-199,652`: Style `.sweepr-pre-copy` & `#mobileInstallHelperSheet`, bump `nav.js?v=91af9eb5`.
3. **[P1] Fix Truncated `TechArticle.headline`, `"IPTV"` schema wording, & Nav Scanner Scent** (`Effort: Low`, `Impact: High`) — `lines 98, 106`: Fix `"Fix: Stop | SWEEPR VPN"` -> full headline, strip `"IPTV/"`, and point `line 106` to `/tools/whats-on-my-wifi`.
4. **[P1] Add Windows/macOS CLI Fallbacks, `XB7/XB8` Bridge Mode Warning, `<24px` Taps, & `68ch` Measure** (`Effort: Low`, `Impact: Med`) — `lines 35, 58, 60, 140, 146, 161–163, 166, 188`: Wrap `<table>` in `.edge-scroll-mask`, fix `768px` header wrap, enlarge mobile links `>=44px`.
5. **[P2] Apply Phase 3B rewrites, qualify `iOS` JSON-LD (`line 25`), & fix footer** (`Effort: Low`, `Impact: Med`) — `lines 25, 139, 141, 144, 157, 168, 184, 219–233`: Remove stray `|` (`231`) and add `/terms` + `/warrant-canary`.
