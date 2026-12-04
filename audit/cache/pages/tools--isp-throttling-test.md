# Page Audit: `tools--isp-throttling-test`

## 1. Header Metadata
- **Slug:** `tools--isp-throttling-test`
- **URL Route:** `/tools/isp-throttling-test`
- **File Path:** `website/isp-throttling-test.html` (`804` lines)
- **Category:** `landing-seo` (Interactive Diagnostic & ISP Claim Script Tool)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, `tailwind.min.css?v=fbbf784c`, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`, `gtag.js` `G-7D28EEMNXX`)
- **Overall Grade:** **D** (*Severe Brand Drift, Credibility-Harming Stat Card & Regulatory Overreach* — injects an alien brand **`WiFiGuard Home™`** (`lines 314, 389`), hardcodes USD **`$85/mo`** / **`$20–$40`** (`318`) on a GBP site, displays a static fake stat card **`"1-Click Speed Boost: Available"`** (`281–284`), labels a 5-sample HTTP RTT ping a `"Speed Checker"` (`230`), claims **`"FCC Broadband Consumer Label & Ofcom Speed Guarantee Compliant"`** (`316`), triggers duplicate `<pre>` copy buttons in human browsers (`372` + `377` via `nav.js:173-199`), stacks **3** Share/Export panels, and triggers `23` `<24×24px` tap targets at `390px`)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C-**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **D**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), `navHeight: 73px`, `overlapPx: 0` (`pt-28` at `line 214`), `h1/h2/h3: 48px / 20px / 20px` (`0` skips), `6` prose blocks `>75ch` (`max: 134ch`, `median: 59ch`), `24` non-prose targets `<24×24px` (`30 <44×44px`), `1` table (masked), `0` real contrast failures.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, `navHeight: 77px`, `overlapPx: 0`, `4` prose blocks `>75ch` (`max: 101ch`, `median: 36ch`), `24` targets `<24px` (`30 <44px`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, `navHeight: 77px`, `overlapPx: 0`, `h1/h2/h3: 30px / 20px / 18px`, `maxCharsPerLine: 53` (`median: 41`), **`23` non-prose targets `<24×24px` (`30 <44×44px` — worst in Group B:** `select#ispProviderInput` `43px`, number `input`s `42px`, `#isp-remediation-guides-mesh` links `495–540`, `#throttle-leak-langs` `542–549`, footer links `594–608`), `1 / 1` table (`414px` vs `308px` parent, masked via `.edge-scroll-mask`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **`lines 314, 389` (`WiFiGuard Home™`):** Literally swaps in a *different product name* (`WiFiGuard Home™` / `SWEEPR + WiFiGuard Home App`)—catastrophic failure of brand coherence!
  - **`lines 281–284` (`"1-Click Speed Boost: Available"`):** Generic snake-oil VPN widget copy that fails both Competitor Swap and technical credibility.
  - **`line 300` (`"Enable Now"`):** Generic SaaS button label.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Real 5-sample `performance.now()` HTTP RTT + jitter loop (`lines 640–657`), dynamic `/api/proof/live-stats` London IXP hook (`lines 221, 227`), specific UK/US ISP remediation guides (`lines 501–532`), and real MTU calibration table (`line 463`: `1420` Cable, `1412` PPPoE, `1380` 5G).
  - **Critical Honesty & Proof Gaps:**
    1. **Fake Static Stat Card (`lines 281–284`):** Card #4 (`1-Click Speed Boost: Available — Stop ISP traffic shaping`) is static HTML that never changes—even when `isEncrypted === true`! On a live diagnostic dashboard, mixing 3 real measured cards with 1 hardcoded promotional card destroys trust.
    2. **HTTP RTT vs. Throughput Framing Drift (`lines 230, 450, 490`):** `runThrottlingProbe()` (`lines 640–650`) only measures 5 tiny JSON `fetch` RTT pings to `/api/tools/network-check`—it does **not** measure video/CDN throughput (Mbps), HTTP chunk streaming, or DPI classification (`line 450` falsely claims it *"measures round-trip latency variance (jitter), HTTP chunk timing, and Deep Packet Inspection (DPI) exposure across real external transit paths"*).
    3. **Regulatory Compliance Overreach (`line 316`):** Claims `"FCC Broadband Consumer Label & Ofcom Speed Guarantee Compliant"`—a bold legal compliance claim with zero regulatory certification or evidentiary basis for a static JS retention-script template.
    4. **Runbook DNS Drift (`website/nav.js:882`):** Exported `.txt` runbook outputs `10.66.0.1` instead of canonical `10.64.0.1`.
- **Mechanism Over Adjectives:** Good technical mechanisms in Section 3 (`lines 454–463`: `TLS SNI`, `googlevideo.com`, `CGNAT 100.64.x.x`, `fq_codel`, `MTU 1420/1412/1380`), severely undermined by `"1-Click Speed Boost"` (`281`), `"WiFiGuard Home™"` (`314`), and `"Compliant"` (`316`).
- **AI Clichés Detected:** `5` em-dashes (`295, 390, 490, 693, 747`); `#navDropdownMenu` (`120`) `"2026 Guide"`; `"WiFiGuard Home™"` leftover artifact from an earlier product template.
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Brand Name Drift (`lines 314, 389`):** Calls the tool/app `WiFiGuard Home™` and `SWEEPR + WiFiGuard Home App` instead of `SWEEPR VPN` / `SWEEPR Wi-Fi Radar`.
  - **Currency Drift (`lines 318, 331, 342, 370, 561`):** Line `318` hardcodes `$85/mo` and `$20–$40` USD, defaults chip/select to US `Spectrum` (`331, 342`) and `$30.00` (`370`) on a UK GBP (`en_GB`) site, while `line 561` hardcodes `Start £1.99 1st-Month Test →` without `data-price` localization.
  - **Language Dropdown Off-Tool Redirect (`lines 139–158`):** `#langDropdownMenu` links to `/`, `/de`, `/fr`, `/es` (the homepage!) instead of `/tools/leak-test` or explaining `/tools/isp-throttling-test` is English-only—silently ejecting users out of the tool.
  - **Passive GA4 Timer (`website/pricing-config.js:596-602`):** Fires `throttling_test_completed` blindly at `4500ms`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Pass** | Probe runs immediately (`765`) under `#direct-answer` (`238–241`, `51`w) and H1 (`230`). |
| **B2. Scannability** | **Needs Work** | `6` prose blocks `>75ch` at `1440px` (`max: 134ch`), including `450` and `488–491`; `#ispRefundGeneratorCard` mixes 8 chips + 4 inputs + dark `<pre>` + 3 action links into one dense container. |
| **B3. Plain Everyday Language** | **Needs Work** | `line 290` (`utm_content=sni_exposed`), `line 439` (`AEAD encapsulation`), `line 454` (`TLS Server Name Indication`) lack crisp everyday glosses in the top half, while `line 281` swings too far into vague marketing (`"1-Click Speed Boost"`). |
| **B4. Action-Oriented Labels** | **Needs Work** | `line 300` (`"Enable Now"`) and `line 304` (`"Free App Download"`) are generic; `line 385` (`"Print Verified Speed Audit Certificate"`) overclaims what `window.print()` produces. |
| **B5. User Outcomes Over Features** | **Needs Work** | Probe cards show raw RTT/jitter (`266–274`) without clearly translating what `12 ms` vs `60 ms` means for 4K buffering vs gaming lag; `line 281` replaces real outcome with fake `"Speed Boost"`. |
| **B6. Progressive Disclosure** | **Needs Work** | Dumps the full `WiFiGuard Home™` refund script generator (`311–392`) immediately below the probe before confirming whether the user even experienced elevated jitter. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero honest microcopy near the probe explaining that **browsers cannot measure raw video CDN Mbps throttling directly** (only HTTP RTT + jitter to SWEEPR's endpoint); `line 561` (`£1.99 1st-Month Test`) omits standard `£12.49/mo` renewal rate. |
| **B8. Consistent Voice / Tone** | **Fail** | Clashes violently between clinical probe copy (`5-Sample HTTP RTT Probe`, `227`), salesy US-centric headline (`Paying $85/mo for "Gigabit" Wi-Fi...`, `318`), and alien brand name (`WiFiGuard Home™`, `314, 389`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Uses `"you/your"` in conversion banner (`293–295`) and script box (`318–320`), but shifts to third-person (`"Measure 5-sample..."`, `"ISPs inspect..."`) in `233, 454`. |
| **B10. Eliminate Redundancy** | **Fail** | **3** Share/Export boxes (`469–483`, `568–592`, `nav.js:810–928`); duplicate Copy buttons on `#webIspRefundScriptBox` (`nav.js:173` injects a second Copy button above `#copyWebIspScriptBtn` `377`); duplicate **`Direct Answer:`** label (`238` + `450`); repeats `5-Sample HTTP RTT` 4 times (`221, 227, 233, 240`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Data-Ink Ratio & Craft:** The `.rack-telemetry-bar` + 3 live probe cards (`265–279`) are crisp, **but** Card #4 (`281–284`) is pure promotional noise masquerading as telemetry, and `#ispRefundGeneratorCard` (`311–392`) suffers heavy visual chrome (`border-2 border-emerald-500/30 shadow-lg`, 8 chips, dark box + badge + duplicate copy buttons).
- **Live & Human-Browser Polish Defects:**
  - **Duplicate `<pre>` Copy Button (`lines 372 + 377` via `nav.js:173-199`):** In real human browsers (`navigator.webdriver === false`), `nav.js:175-198` wraps `<pre id="webIspRefundScriptBox">` (`line 372`) in `.sweepr-pre-wrap` and appends a floating `.sweepr-pre-copy` button because `data-no-auto-copy` is missing—rendering **two** copy buttons for the same script right above `#copyWebIspScriptBtn` (`line 377`)!
  - **Excessive `<44px` Touch Targets (`390px`):** `23 <24×24px` (`30 <44×44px`)—worst in Group B (`select#ispProviderInput` `43px`, `input`s `42px` lack `min-h-[48px]`, `#isp-remediation-guides-mesh` cards/links `498, 535–538`, `#throttle-leak-langs` `544–548`, footer `595–607`).
  - **Prose Measure (`1440px`):** `6` blocks `>75ch` (`max: 134ch`).
  - **Triple Share/Export Tail:** `469–483` + `nav.js:842` + `568–592`.

### What to Delete / Cut
- **Delete Fake Stat Card #4 (`website/isp-throttling-test.html:280–284`, `"1-Click Speed Boost: Available"`):** Replace with an honest 4th metric from the probe (e.g., `Sample Variance / Min–Max RTT`) or make the grid 3 columns cleanly.
- **Delete All `WiFiGuard Home™` Branding (`lines 310, 314, 389`):** Purge foreign product name completely.
- **Delete Overstated Compliance Badge (`line 316`):** Remove `"FCC Broadband Consumer Label & Ofcom Speed Guarantee Compliant"`.
- **Delete Duplicate Share Box 2 (`lines 568–592`, `#sweepr-share-diagnostic-badge`)** and consolidate `469–483` with `nav.js:810–928`.
- **Delete Duplicate `<strong>Direct Answer:</strong>` label (`line 450`):** `#direct-answer` already exists at `238–241`.
- **Suppress Auto-Injected `<pre>` Copy Button (`line 367/372`):** Add `data-no-auto-copy="1"` on `#webIspRefundScriptBox`'s container (`367`) so `nav.js:176` stops injecting a second Copy button above `line 377`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Duplicate `<pre>` copy button (`372` + `377` under human UA) and 3 stacked share cards degrade polish. |
| | 2. Common Region | **Pass** | Probe card (`244`), refund generator (`311`), and comparison table (`395`) sit in distinct containers. |
| | 3. Proximity | **Needs Work** | Footer links (`595–607`), `#throttle-leak-langs` (`544–548`), and `More Free Tools` (`535–538`) are cramped at `<24px` height on `390px`. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | `#ispRefundGeneratorCard` combines 8 chips + 4 inputs + `<pre>` + 2 action buttons + inline upsell link (`311–392`). |
| | 5. Similarity | **Fail** | Stat Card #4 (`281–284`) uses the exact metric-tile design as live measured cards `1–3` (`265–279`) despite being hardcoded ad copy (`"Available"`). |
| | 6. Uniform Connectedness | **Pass** | ISP chips (`326–335`) visually tie to the form fields (`338–365`) and output script (`372`). |
| | 7. Von Restorff Effect | **Needs Work** | Two dark conversion surfaces (`288` and `367`) + `#sweeprDiagnosticExportBar` + `#sweepr-share-diagnostic-badge` (`568`) compete for focal attention. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Fail** | `8` ISP chips + `9` dropdown options + `4` inputs + `8` remediation guide cards + `5` language links + `3` share boxes + dual CTAs in `299–305` and `561–562`. |
| | 9. Chunking | **Needs Work** | `134ch` prose lines (`450, 488–491`) and ungrouped 8-chip bar (`326–335`) mixing UK (`4`) and US/CA (`4`) ISPs without region grouping. |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | Fake `"1-Click Speed Boost: Available"` card (`281–284`), false `"HTTP chunk timing and DPI exposure"` claim (`450`), `"FCC/Ofcom Compliant"` badge (`316`), and `"Verified Speed Audit Certificate"` (`385`) damage technical credibility. |
| | 11. Cognitive Load | **Needs Work** | Asks users to self-supply `Promised Mbps` and `Evening Measured Mbps` (`354–359`) even though the page's own probe (`244`) doesn't measure Mbps! |
| | 12. Flow | **Needs Work** | Users expecting a `"Speed Checker"` (`230`) get `ms` ping/jitter (`267, 272`), then must leave the site to run an Mbps speed test elsewhere before filling `358`. |
| | 13. Goal-Gradient Effect | **Needs Work** | `generateWebIspRefundScript()` pre-fills `Spectrum` (`$85/mo`, `500 -> 92 Mbps`) on load so the script already looks "done" before the user inputs real numbers. |
| | 14. Hick's Law | **Needs Work** | `8` chips + `9`-option `<select>` duplicate the same ISP choice (`326–351`). |
| | 15. Mental Model | **Fail** | Title/H1 says `"Speed Checker"` (`7, 230`), yet tool only runs `5` small HTTP RTT pings (latency, not bandwidth), breaking users' mental model of a speed test. |
| | 16. Miller's Law | **Needs Work** | `8` ISP chips (`326–335`), `8` remediation cards (`501–532`), and `13` footer links (`595–607`) push working-memory limits. |
| | 17. Peak-End Rule | **Needs Work** | Ends with duplicate share blocks (`469`, `nav.js:842`, `568`) and dead-end language links (`542–549`) pointing to `/leak-test` rather than throttling tools. |
| | 18. Selective Attention | **Needs Work** | `border-2 border-emerald-500/30 shadow-lg` on `#ispRefundGeneratorCard` (`311`) visually overshadows the primary probe card (`244`). |
| | 19. Serial Position Effect | **Pass** | Probe runs first (`244–308`), claim script generator second (`311–392`), reference table/FAQ below. |
| | 20. Working Memory | **Pass** | `runThrottlingProbe()` automatically injects measured `avg` ms and `jitter` ms into the generated retention script (`722, 746`). |
| | 21. Zeigarnik Effect | **Pass** | Highlighting evening buffering (`19:00–23:00`) vs. contracted speed motivates testing and claiming credits. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | 5-sample probe completes rapidly (`<500ms` local / `<1s` edge) and `speculationrules` prerenders `/pricing`. |
| | 23. Fitts's Law | **Fail** | `23` targets `<24×24px`, `30 <44×44px` at `390px`—including `select#ispProviderInput` (`43px`), `input`s (`42px`), and `30` text links. |
| | 24. Jakob's Law | **Needs Work** | Top `#langDropdownMenu` (`139–158`) hijacks user to `/de`/`/fr`/`/es` homepages instead of staying on-tool or omitting the switcher. |
| | 25. Occam's Razor | **Fail** | Duplicate `<pre>` copy buttons (`372 + 377`), triple share boxes (`469, 568, nav.js:842`), and duplicate ISP chips + `<select>` (`326–351`). |
| | 26. Paradox of the Active User | **Pass** | Runs probe automatically on load (`765`). |
| | 27. Pareto Principle | **Pass** | Focuses on UK/US peak-hour ISPs and the 3 key WireGuard MTU profiles (`1420/1412/1380`). |
| | 28. Parkinson's Law | **Pass** | 1-click ISP chips populate the claim script instantly. |
| | 29. Postel's Law | **Fail** | Hardcodes USD `$85/mo` and `Spectrum` even for `en_GB` / `EUR` visitors (`318, 331, 342`) and hardcodes `£1.99` in `<aside>` (`561`) ignoring active currency. |
| | 30. Tesler's Law | **Needs Work** | Script generator simplifies retention wording well, but probe fails to explain why `ms` RTT matters without a throughput test. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Fail** | `WiFiGuard Home™` (`314, 389`) sends users looking for a non-existent product; `#langDropdownMenu` links to `/` homepages (`141–156`); `Enable Now` (`300`) is vague. |
| | 32. Visibility of System Status | **Needs Work** | Static `"1-Click Speed Boost: Available"` (`281`) never updates; `pricing-config.js:596-602` fires `throttling_test_completed` blindly at `4500ms`; `nav.js:530` mobile drawer resize leak. |
| | 33. Error Prevention | **Fail** | No disclaimer that HTTP RTT probe != throughput test (`230, 450`); `#webIspRefundScriptBox` triggers duplicate copy UI; `select`/`input` lack `min-h-[48px]`. |
| | 34. Fogg Behavior Model | **Needs Work** | Strong financial trigger (`£/$` bill credit), **but** brand drift (`WiFiGuard Home™`), US-only defaults, and fake `"Speed Boost"` card undermine trust (Ability/Motivation). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 -> Stage 2** lead magnet (`#thrBridgeCta` passes `utm_source=throttling_test&utm_medium=tool_bridge&utm_content=${thrSegment}` to `/order`, telemetry posted to `/api/tools/telemetry` at `717`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast 5-sample RTT probe on load (`765`) + instant retention script generator, **but** misaligned expectations ("Speed Checker" delivering RTT `ms` only) create distrust.
  2. **Self-Serve to Support Handoffs:** Strong 8-ISP remediation mesh (`501–532`) + FAQ (`485–493`), though `WiFiGuard Home App` link (`389`) creates product confusion.
  3. **Lifecycle Messaging Alignment:** Severe drift—`$85/mo` USD headline (`318`), `WiFiGuard Home™` (`314, 389`), hardcoded `£1.99` `<aside>` (`561`), and `10.66.0.1` runbook (`nav.js:882`).
  4. **Involuntary Churn Prevention:** N/A (acquisition tool).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`), `0px` `.glass-nav` overlap (`pt-28` at `line 214`), table masked (`414px` vs `308px` at `390px`).
  - **Tap Targets (`390px`):** `23 <24×24px`, `30 <44×44px` (`select#ispProviderInput` `43px`, number `input`s `42px`, `#isp-remediation-guides-mesh` links, `#throttle-leak-langs`, footer links).
  - **Prose Measure (`1440px`):** `6` blocks `>75ch` (`max: 134ch`); `768px`: `4 >75ch` (`max: 101ch`).
- **Privacy & Legal Irony Check:** Claims `"FCC Broadband Consumer Label & Ofcom Speed Guarantee Compliant"` (`line 316`) without compliance backing, and `"Verified Speed Audit Certificate"` (`385`) for unverified user-typed Mbps numbers—high legal/trust irony! Entity `SWEEPR VPN (UK Sole Trader)` (`612`) and `gtag.js` (`48–54`) align with `privacy.html`.
- **OS/Desktop Edge States:** `line 389` promotes `"automatic hourly 30-day speed-drop logs"` inside the nonexistent `"WiFiGuard Home App"`—verify whether any hourly speed-drop logger actually ships in SWEEPR v2.6.0 (`sweepr-wireguard-and-lan-radar/SKILL.md` covers VPN + Wi-Fi Radar, not hourly speed-drop logs!).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`52` chars ✅), `<meta desc>` (`152` chars ✅), `#direct-answer` (`51` words ✅), `speculationrules` (`768–802` ✅), `WebApplication` + `BreadcrumbList` JSON-LD (`33` ✅).
  - **Title `(2026)` in H2 (`line 396`):** `Common Internet Provider Peak-Hour Slowdowns (2026 Guide)`.
  - **Stale Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Contrast passes (`0` real failures), **FAIL** on SC 2.5.8 Target Size (`23` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Alien Brand Drift & Overstated Compliance (`website/isp-throttling-test.html:314, 316, 318, 389`)
- **Before (`lines 314, 316, 318, 389`):**
  > Badge (`314`): `WiFiGuard Home™ ISP Speed-Drop Refund Proof Generator`
  > Tag (`316`): `FCC Broadband Consumer Label & Ofcom Speed Guarantee Compliant`
  > Heading (`318`): `Paying $85/mo for "Gigabit" Wi-Fi That Drops Every Evening? Claim a $20–$40 Bill Credit`
  > Upsell (`389`): `Want automatic hourly 30-day speed-drop logs? Get SWEEPR + WiFiGuard Home App →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Purge `WiFiGuard Home™` completely, replace with `SWEEPR VPN`, remove `"Compliant"` legal claim and `"hourly 30-day speed-drop logs"` feature claim, and make currency dynamic/UK-neutral (`£/$`).
  - *Round 2 (Critique — Pillar A + B4/B7/B8):* Make sure the script generator clearly states it formats *your own* evening speed test numbers into a polite ISP retention request based on Ofcom/FCC speed-guarantee principles—without claiming official certification.
  - *Round 3 (Refine — Critic Sign-off):* Approved—zero brand drift, zero false compliance/feature claims, multi-currency neutral.
- **A-grade Final Iterated Rewrite:**
  > Badge (`314`): `SWEEPR ISP Shortfall Claim & Retention Script Builder`
  > Tag (`316`): `Formatted for Ofcom & FCC Broadband Speed Disclosures`
  > Heading (`318`): `Evening Fibre Speeds Dropping Below Your Contracted Tier? Build an ISP Credit Request`
  > Upsell (`389`): `Hide streaming traffic from ISP shaping with 10 Gbps WireGuard →` (`/download?utm_source=throttling_test&utm_medium=isp_refund_generator`)

### Item 2: Fake Stat Card #4 & Probe Honesty (`website/isp-throttling-test.html:230, 281-284, 450`)
- **Before (`lines 230, 281–284, 450`):**
  > H1 (`230`): `Free ISP Throttling Test & Speed Checker`
  > Card 4 (`281–284`): `1-Click Speed Boost / Available / Stop ISP traffic shaping`
  > Body (`450`): `Our free internet throttling test measures round-trip latency variance (jitter), HTTP chunk timing, and Deep Packet Inspection (DPI) exposure across real external transit paths.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Delete fake Card 4 (`281–284`), rename H1/copy to reflect what the probe actually measures (`5-sample HTTP RTT & Jitter`), and remove unimplemented `"HTTP chunk timing"` & `"DPI exposure"` probe claims (`450`).
  - *Round 2 (Critique — Pillar A + B1/B3/B7):* Replace Card 4 with `Sample Spread (Min / Max)` computed from `samples` (`line 650`) so all 4 cards report real browser telemetry, and add a 1-line note explaining why comparing RTT before/after VPN detects shaping.
  - *Round 3 (Refine — Critic Sign-off):* Approved—100% technically truthful.
- **A-grade Final Iterated Rewrite:**
  > H1 (`230`): `Free ISP Throttling & Latency Jitter Probe`
  > Card 4 (`281–284`): `RTT Spread (Min–Max)` / `<div id="metricSpread">-- / -- ms</div>` / `5-sample browser range`
  > Body (`450`, keeping `#direct-answer` `238–241` intact): `Standard speed tests often connect to servers inside your ISP's own network. This browser probe measures 5-sample HTTP round-trip latency (RTT) and jitter to SWEEPR's external UK endpoint—run it off-VPN and on-VPN to spot evening routing congestion.`

### Item 3: Generic Bridge & Hardcoded GBP `<aside>` (`website/isp-throttling-test.html:300, 304, 561`)
- **Before (`lines 300, 304, 561`):**
  > Primary (`300`): `Enable Now`
  > Secondary (`304`): `Free App Download`
  > Aside CTA (`561`): `Start £1.99 1st-Month Test →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Make CTAs specific (`Encrypt Traffic (1st Mo £1.99)` / `Download ~723 KB Win App`), localize `line 561` with `<span data-price="introStr">£1.99</span>`, and disclose `£12.49/mo` renewal rate in `295`.
  - *Round 2 (Critique — Pillar B4/B7 + UX Copy):* Match `isProtected` state in JS (`line 713`) so active VPN users see `"Manage 3 Devices"` rather than an intro upsell.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > Primary (`300`): `Encrypt My Connection (<span data-price="introStr">£1.99</span> 1st Mo)` (JS branches to `Manage 3 Devices` when `isProtected`)
  > Secondary (`304`): `Download ~723 KB App`
  > Aside CTA (`561`): `Start <span data-price="introStr">£1.99</span> 1st-Month Test →` (with microcopy: `Renews at <span data-price="monthlyStr">£12.49</span>/mo; cancel in 1 click`)

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]` — Passive `4500ms` `throttling_test_completed` (`website/pricing-config.js:596-602`):** Replacing blind timer with completion callback inside `runThrottlingProbe()` (`line 717`) alters GA4 event firing logic (`#250`).
- **`[TRIBUNAL_CANDIDATE: ad_and_marketing_compliance_rules]` — Probe Honesty (`lines 230, 281–284, 316, 450`):** Purges `"1-Click Speed Boost"`, unimplemented DPI/chunk timing claims, and regulatory compliance claims to align with honesty guardrails (`#212`, `#250`).
- **`[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — `#direct-answer` (`lines 238–241`, `51`w) & `#isp-remediation-guides-mesh` (`495–540`):** Any edits to `#direct-answer` or `H1` (`230`) must preserve `40–60`w / `<25%` 5-gram Dice overlap and `#203` internal link mesh equity.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Purge `WiFiGuard Home™` brand drift (`lines 310, 314, 389`), remove `"FCC... Compliant"` overreach (`316`), and replace hardcoded `$85/mo` / `$20–$40` (`318`) with currency-neutral copy:** Restores single-brand trust and GBP/multi-currency alignment.
2. **[P0 | Effort: Low | Impact: High]** **Delete fake `"1-Click Speed Boost: Available"` card (`lines 280–284`) and fix RTT vs. Mbps honesty (`lines 230, 450, 490`):** Compute real `Min–Max RTT` spread in `runThrottlingProbe()` (`652–660`) and explicitly frame the tool as a `5-sample HTTP RTT & Jitter Probe`.
3. **[P1 | Effort: Low | Impact: High]** **Add `data-no-auto-copy="1"` on `line 367` (`#webIspRefundScriptBox` parent) and delete `#sweepr-share-diagnostic-badge` (`lines 568–592`):** Eliminates the duplicate `<pre>` copy button injected by `nav.js:173-199` under human browsers and reduces 3 share blocks to 1.
4. **[P1 | Effort: Low | Impact: High]** **Fix `23` `<24×24px` (`30 <44×44px`) tap targets at `390px`:** Add `min-h-[48px]` to `select#ispProviderInput` (`341`) and number `input`s (`355, 359, 363`), and `min-h-[44px] inline-flex items-center` to `#isp-remediation-guides-mesh` links (`498, 535–538`), `#throttle-leak-langs` (`544–548`), and footer (`595–607`).
5. **[P1 | Effort: Low | Impact: Med]** **Fix `#langDropdownMenu` off-tool redirects (`lines 139–158`) and localize `line 561` + `runThrottlingProbe()` CTA (`300`):** Remove broken `/` `/de` `/fr` `/es` homepage links (or label as localized leak-test links), add `<span data-price="introStr">` on `561`, and fix `nav.js:882` `10.66.0.1` -> `10.64.0.1`.
6. **[P2 | Effort: Low | Impact: Med]** **Constrain `134ch` prose (`max-w-[68ch]`), remove duplicate `<strong>Direct Answer:</strong>` (`line 450`), move `throttling_test_completed` (`pricing-config.js:596-602`) into `runThrottlingProbe()`, and refresh `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`)** `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]`.
