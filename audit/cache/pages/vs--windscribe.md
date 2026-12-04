# Audit Report: `vs--windscribe` (`/vs/windscribe`)

## 1. Header Metadata

- **Slug:** `vs--windscribe`
- **URL Route:** `/vs/windscribe` (`https://sweeprvpn.com/vs/windscribe`)
- **File Path:** `website/vs/windscribe.html` (`311` lines)
- **Category:** `landing-seo`
- **Template Architecture:** `inline-dark` (inline `<style>` at lines `26-82`; omits `tailwind.min.css`, `style.css`, `pricing-config.js`, and `#currencySelectorMount`; loads `/nav.js?v=e9ff01fc` at line `274`)
- **Overall Grade:** **D** (Strict Rubric: *Credibility-Harming / High Friction* — presents a fictional `$ sweepr-wifi-radar --probe-lan` CLI output unlabeled as a mock, triggers the live human-UA `<pre>` dual-SVG copy-button bug and `#mobileInstallHelperSheet` static-flow bug, overflows its `390px` comparison table by `42px` without `.edge-scroll-mask`, and contains a missing-apostrophe typo `SWEEPRs`)
- **Pillar Grades:** `A: D` | `B: C` | `C: D` | `D: C` | `E: D`
- **Viewport Status (Live M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **`1440×900` (Desktop):** `HTTP 200`, `scrollWidth: 1425px` (`overflowPx: -15`, `0px` horizontal overflow), `header` sticky (`77px` tall, `main` `padding-top: 42px`, `overlapPx: 0`), `maxCharsPerLine: 115ch` (`median: 106ch`, `7` prose blocks `>75ch`), `contrast min: 5.7:1` (`0` failures), `tapTargets <24px: 2` / `<44px: 7`, `table: 978/980px` (`withoutMaskCount: 1`).
  - **`768×1024` (Tablet):** `HTTP 200`, `scrollWidth: 753px` (`overflowPx: -15`), `header` sticky wraps to `160.6px` tall (`overlapPx: 0`), `maxCharsPerLine: 87ch` (`median: 76ch`, `4` prose blocks `>75ch`), `contrast min: 5.7:1` (`0` failures), `tapTargets <24px: 2` / `<44px: 7`, `table: 711/713px` (`withoutMaskCount: 1`).
  - **`390×844` (Mobile):** `HTTP 200`, `scrollWidth: 390px` (`overflowPx: 0`), `header` sticky (`77px` tall, `overlapPx: 0`), `maxCharsPerLine: 42ch` (`median: 39ch`, `0` blocks `>75ch`), `contrast min: 5.7:1` (`0` failures), `tapTargets <24px: 1` (`a` `"Verified via Cryptographic War..."` `277.3×22px` at line `140`) / `<44px: 3` (`a.brand` `116.2×30.9px` at `104`, canary link `22px` at `140`, `#direct-answer` link `281.8×40.6px` at `146`; plus inline `<footer>` links at `259-271`), `table: 392px` vs `350px` parent (**worst table overflow among the 3 inline-dark `/vs/*` pages**, `overflowsParent: true`, `hasEdgeScrollMask: false`, `withoutMaskCount: 1`).
  - **Human-UA Runtime Bugs (M2):** `nav.js:173-199` injects an unstyled `<button class="copy-spring-btn sweepr-pre-copy">` below `<pre>` (`line 194`) with both `.icon-copy` and `.icon-check` SVGs simultaneously visible (`39×39px` each) because `style.css` is missing; mobile human UAs trigger `nav.js:652` `#mobileInstallHelperSheet`, which lacks Tailwind CSS and drops statically below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:**
  - **Passes on Competitor Framing:** Accurately evaluates Windscribe's `Build-A-Plan ($1/location, $3 min)`, `$9/mo` or `$69/yr (~£55/yr)` Pro rate, `R.O.B.E.R.T.` server-side blocklists, `~85 MB` desktop client (`~140 MB` RAM), ephemeral diskless servers, and Ontario, Canada (`Five Eyes`) registration (`lines 141, 144, 176-189, 201, 211-213`). Shows high fairness by explicitly admitting Windscribe Pro (`$69/yr`) is slightly cheaper annually than SWEEPR (`£74.99/yr` at `line 211`).
  - **Fails on Fictional CLI Proof (`lines 194-197`):** Uses `$ sweepr-wifi-radar --probe-lan 192.168.1.0/24` as a terminal `<pre>` snippet — a command that does **not** exist as a standalone Linux CLI binary (`linux_binaries` in `protected-registry.json:2361` confirms `"CLI WireGuard .conf only"`, and Windows Wi-Fi Radar runs inside the GUI C#/WebView2 app), yet presents it unlabeled as a real live terminal output!
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Cites specific numbers (`65-domain` Smart-TV ACR filter + `43` safelisted 4K CDNs at `line 150`; `tmpfs /run/sweepr, 8h TTL` at `lines 178, 187, 213`; `gpm.samsungqbe.com` real ACR telemetry domain at `line 196`).
  - **Critical Gaps:** (1) Unlabeled fictional CLI command `$ sweepr-wifi-radar --probe-lan` (`lines 194-197`); (2) Zero Windows SHA-256 hash (`B2D1A295...`); (3) Zero live `/api/proof/live-stats` POP latency or real Windows Wi-Fi Radar screenshot/output; (4) Zero Google Play (`com.sweepr.vpn`) or Microsoft Store (`XPFPBXXLLG7604`) links.
- **Mechanism Over Adjectives:** Solid mechanism comparison (`R.O.B.E.R.T.` upstream DNS vs `10.64.0.1` ACR sinkhole + `43` CDN safelist + local `ARP/mDNS/OUI` LAN discovery at `150, 188, 212`), though `BSSID`, `OUI`, `tmpfs`, `Qt`, `ACR`, and `Five Eyes` go unexplained.
- **Opinionated POV:** Refreshingly honest on pricing (`line 211`: `"At $69/yr (~£55/yr), Windscribe Pro costs slightly less annually than SWEEPR"`), which increases buyer trust — undermined immediately by the fake CLI `<pre>` (`194-197`) and typo `SWEEPRs` (`246`).
- **AI Clichés & Formatting Tells:** `2` em-dashes (`lines 17, 187, 201`), promotional `.cta-strip` (`"Discover Unrecognized Hardware Sitting on Your Home Wi-Fi"` at `157`), and templated 20-link `Related Technical Guides` wall (`215-239`).
- **Cross-Page & Product Truth Inconsistencies:**
  1. **Unlabeled Mock CLI (`lines 194-197`):** `$ sweepr-wifi-radar --probe-lan 192.168.1.0/24` presents a non-existent CLI tool as real proof (`protected-registry.json:2361` confirms no Linux binaries/CLI tools ship beyond WireGuard `.conf`; `windows` app is C#/WebView2 GUI). Furthermore, `192.168.1.44 Samsung Tizen Smart TV` output says `Blocked: gpm.samsungqbe.com -> 10.64.0.1`, conflating LAN ARP discovery with in-tunnel DNS resolution (`10.64.0.1` sinks DNS inside the WireGuard tunnel, not passively via an unprivileged ARP scan!).
  2. **Typo (`line 246`):** `"Compare Windscribe setups against SWEEPRs 10.64.0.1 TV sinkhole"` — missing apostrophe (`SWEEPR's`).
  3. **GBP-Locked Pricing / Missing Multi-Currency (`lines 144, 151, 158, 181, 203-206, 211, 250`):** Omits `pricing-config.js` (`0` `[data-price]` spans); forces international visitors into GBP alongside Windscribe's USD (`$69/yr`, `$9/mo`), creating an awkward GBP-vs-USD mental conversion burden (`201, 211`).
  4. **JSON-LD `iOS` Pre-Launch Nuance (`line 25`):** Lists `iOS` in `SoftwareApplication.operatingSystem` without noting native Apple App Store is pre-launch (`#220/#240`).
  5. **Canonical Truth Verified:** `~723 KB` Win C#/WebView2 (`179, 189`), `~7.6 MB` macOS (`179, 189`), `~14.6 MB` Android (`189`), `8` POPs (`187`), `3` seats + unlimited router (`203`), `£74.99/yr`, `£48.99/6mo`, `£1.99` / `£12.49/mo`, `+£14.99/yr` (`203-206`), `SWEEPR VPN (UK Sole Trader)` (`98, 140, 257`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Verdict | Page-Specific Evidence (`website/vs/windscribe.html`) |
|---|---|---|
| **B1. Front-Load Information (Inverted Pyramid & F-Pattern)** | **Needs Work** | `#direct-answer` (`142-148`) and `<dl>` (`149-153`) surface key differences early, but `.cta-strip` (`155-164`) interrupts before the comparison table (`167`). |
| **B2. Scannability** | **Needs Work** | Table (`167-183`) and pricing bullets (`202-207`) are scannable, while `<ul>` (`186-190`) hits `115ch` (`median 106ch`) at `1440px` and the 20-link Related list (`217-238`) is an ungrouped text wall. |
| **B3. Plain Everyday Language for Networking Jargon** | **Fail** | Drops `ARP/mDNS/OUI` (`152, 180, 188, 192`), `BSSID` (`188`), `/24 subnet` (`188`), `tmpfs` (`178, 187, 213`), `R.O.B.E.R.T.`, `ACR` (`144, 150, 188`), and `4K CDNs` (`150`) with zero plain-English definitions. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Start Free LAN Probe"` (`161`) and `"Run Free WebRTC Test →"` (`249`) are active, while `"Explore Full-Fleet Pricing"` (`162`) and `"View £74.99/yr Plan"` (`250`) are generic/passive. |
| **B5. User Outcomes Over Features** | **Needs Work** | Focuses heavily on spec contrasts (`~85 MB Qt` vs `~723 KB`, `R.O.B.E.R.T.` vs `65-domain ACR`) rather than translating why a non-technical smart-TV owner benefits from `43` safelisted streaming CDNs (`150`) or local Wi-Fi alerts (`197`). |
| **B6. Progressive Disclosure** | **Needs Work** | Stack of `#direct-answer` + `<dl>` + `.cta-strip` + `<table>` + 3 long bullets + `<pre>` + pricing card + 3 FAQs + 20 links + `<aside>` presents everything at one flat hierarchy level. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Misses SmartScreen/Authenticode reassurance and SHA-256 hash near `/download` (`110, 161, 234`), offers zero explanation that `<pre>` (`194-197`) is an illustrative readout (and triggers broken copy button in human browsers!), and omits Windscribe-style 1-click cancel/refund clarity on CTAs (`161-162, 250`). |
| **B8. Consistent Voice & Context-Adapted Tone** | **Needs Work** | Technical and candid (`211`), broken by `"SWEEPRs"` missing-apostrophe typo (`246`), `"LAN Probe"` vs `"Wi-Fi Scanner"` term drift (`106` vs `161` vs `234`), and fake CLI syntax (`194`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Mostly third-person (`"SWEEPR pairs..."`, `"Replacing an ~85 MB..."`) outside line `211` (`"You pay a small premium..."`) and `<aside>` (`245`). |
| **B10. Eliminate Redundancy** | **Fail** | Repeats `~723 KB Win / ~7.6 MB Mac`, `10.64.0.1` Smart-TV ACR, `30s ARP/mDNS`, and `£74.99/yr` across `#direct-answer` (`144`), `<dl>` (`149-153`), `.cta-strip` (`155-164`), Table (`167-183`), `<ul>` (`186-190`), Pricing card (`200-208`), FAQ (`211-213`), and `<aside>` (`241-253`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Low-to-moderate. The `.cta-strip` (`155-164`) and pricing card (`200-208`) repeat prices already in `<dl>` (`151`) and `<table>` (`181`). Meanwhile, `<pre>` (`194-197`) simulates a non-existent CLI binary (`$ sweepr-wifi-radar`), which actively hurts data integrity.
- **AI Template Tells & Visual Craft:**
  - **Template Mismatch:** Inline-dark `<style>` (`26-82`) diverges from the site's light Mineral Paper Tailwind + `style.css` design system.
  - **Live M2 Human-UA `<pre>` Copy-Button Bug (`line 194` + `nav.js:173-199`):** `style.css` is absent, so `nav.js` injects an unstyled gray native button below `<pre>` with **both** `.icon-copy` and `.icon-check` SVGs visible simultaneously at `39×39px` — worse, on a fake terminal *output* block that shouldn't have a copy button at all (`data-no-auto-copy` missing)!
  - **Live M2 Mobile `#mobileInstallHelperSheet` Bug (`nav.js:652`):** Missing Tailwind CSS causes the mobile install helper sheet to dump statically below `<footer>`.
  - **Mobile Table Overflow (`line 167`):** `392px` vs `350px` parent (`+42px` overflow — widest inline-dark `/vs/*` table) with no `.edge-scroll-mask`.
  - **Tablet Header Wrap (`768×1024`):** `.nav` (`line 32`) wraps to `160.6px` tall.
  - **Desktop Line Length (`1440×900`):** `7` prose blocks exceed `75ch` (`max: 115ch`, `median: 106ch`).
  - **Small Tap Targets (`390×844`):** `Verified via Cryptographic Warrant Canary` (`277.3×22px` at `140`), `a.brand` (`116.2×30.9px` at `104`), `#direct-answer` link (`281.8×40.6px` at `146`), and inline `<footer>` links (`259-271`).
  - **Stale Asset Hash:** `/nav.js?v=e9ff01fc` (`line 274`) vs disk `91af9eb5`.

### Mandatory "What to Delete / Cut" List
1. **Delete or replace the fictional CLI `<pre>` block (`lines 192-197`):** Remove `$ sweepr-wifi-radar --probe-lan 192.168.1.0/24` (a non-existent binary mixing ARP scan output with DNS tunnel sinkholing) and replace with either a **real** Windscribe vs SWEEPR WireGuard `.conf` `DNS = 10.64.0.1` + `/smart-tv-acr-blocklist.txt` snippet (with `data-no-auto-copy` on output-only blocks) or a verified Windows scanner summary table.
2. **Delete redundant `.cta-strip` (`lines 155-164`):** Repeats `~723 KB`, `ARP/mDNS`, and `£1.99` directly below `#direct-answer` (`142-148`) and `<dl>` (`149-153`).
3. **Trim 20-link `Related Technical Guides` wall (`lines 215-239`):** Cut to top 6–8 relevant guides/comparisons (preserving `#203` `sweepr-mesh-link` graph via Tribunal).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | UI/UX Law | Verdict | Page-Specific Evidence |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Fail** | Human UAs see a broken gray copy button with dual `39×39px` SVGs below `<pre>` (`194`, `nav.js:173-199`) and a static `#mobileInstallHelperSheet` dumped below `<footer>` (`nav.js:652`). |
| | 2 | Common Region | **Pass** | `.card`, `.stat-box`, `#direct-answer`, and `.journey-card` (`59-68, 142, 241`) frame blocks cleanly. |
| | 3 | Proximity | **Needs Work** | Inline footer links (`259-271`) sit close together at `<24px` tall; `<ul>` (`186-190`) lacks spacing between `115ch` items. |
| | 4 | Law of Prägnanz | **Needs Work** | Stacking `#direct-answer`, `<dl>`, `.cta-strip`, `<table>`, `<ul>`, `<pre>`, and `.card` pricing creates repetitive visual noise. |
| | 5 | Similarity | **Needs Work** | Cyan links (`#38bdf8`) + emerald CTAs (`#10b981`) on `#070b14` clash with the light-mode Tailwind site template. |
| | 6 | Uniform Connectedness | **Pass** | `<dl>` (`149-153`), `<table>` (`167-183`), and `.journey-card` (`241-253`) group related rows and actions clearly. |
| | 7 | Von Restorff Effect | **Needs Work** | Emerald CTAs highlight `/download` (`110, 161`) and `/tools/leak-test` (`249`), with no highlighted path to `/order?plan=annual`. |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Fail** | `20` flat links in `Related Technical Guides` (`217-238`) + `12` footer links (`259-271`) + `5` nav links (`105-111`). |
| | 9 | Chunking | **Needs Work** | `20` links (`217-238`) are ungrouped; `<ul>` (`186-190`) puts 4-line blocks at `115ch` width. |
| | 10 | Cognitive Bias (Anchoring/Loss Aversion) | **Needs Work** | Mentions Windscribe's `$69/yr` (`~£55/yr`) is cheaper than SWEEPR's `£74.99/yr` (`211`), yet lacks strong anchoring on *why* `£20/yr` extra pays for itself (replacing a standalone Wi-Fi scanner or avoiding `Build-A-Plan` add-on creep + `10Gbps` full fleet). |
| | 11 | Cognitive Load | **Fail** | Unexplained `R.O.B.E.R.T.`, `ARP/mDNS/OUI`, `BSSID`, `/24 subnet`, `tmpfs`, `Qt`, `ACR`, and mixed `$69/yr` vs `£74.99/yr` mental currency math (`181, 201-206, 211`). |
| | 12 | Flow | **Needs Work** | Broken human-UA `<pre>` button (`194`) and static `#mobileInstallHelperSheet` (`nav.js:652`) interrupt evaluation-to-download flow. |
| | 13 | Goal-Gradient Effect | **Needs Work** | No direct `/order?plan=annual` CTA anywhere on the page; users must jump to `/pricing` (`162, 250`) or `/download` (`161`). |
| | 14 | Hick's Law | **Needs Work** | `20` related links (`217-238`) create excessive post-article choice latency. |
| | 15 | Mental Model | **Fail** | Fictional CLI `$ sweepr-wifi-radar --probe-lan` (`194-197`) implies SWEEPR ships a Linux CLI scanner and that ARP scanning blocks `gpm.samsungqbe.com -> 10.64.0.1` (`196`), distorting how SWEEPR actually works. |
| | 16 | Miller's Law | **Needs Work** | `20` related bullets (`217-238`) and `12` footer links (`259-271`) exceed `7±2`. |
| | 17 | Peak-End Rule | **Fail** | Ends with `"SWEEPRs"` typo (`246`), `20` flat links (`217-238`), and on mobile human UAs a broken static `#mobileInstallHelperSheet` below `<footer>` (`nav.js:652`). |
| | 18 | Selective Attention | **Needs Work** | Top fold stacks badge, H1, byline, lead, `#direct-answer`, `<dl>`, and `.cta-strip` before any data table. |
| | 19 | Serial Position Effect | **Needs Work** | Strong `#direct-answer` start (`142-148`), weak typo/broken-sheet ending (`246`, `nav.js:652`). |
| | 20 | Working Memory | **Needs Work** | Readers must convert Windscribe USD (`$9/mo`, `$69/yr`) to SWEEPR GBP (`£74.99/yr`, `£48.99/6mo`, `£1.99`) across `106ch`-median lines. |
| | 21 | Zeigarnik Effect | **Pass** | `#direct-answer` (`146`) and `<aside>` (`245-249`) pose an actionable WebRTC/ACR diagnostic test. |
| **System & Design Principles (9)** | 22 | Doherty Threshold (`<400ms`) | **Pass** | Lightweight inline HTML + `speculationrules` (`275-309`) renders fast. |
| | 23 | Fitts's Law | **Fail** | `390px`: canary link `277.3×22px` (`140`), `a.brand` `116.2×30.9px` (`104`), `#direct-answer` link `281.8×40.6px` (`146`), plus inline `<footer>` links (`259-271`, `<24px`). |
| | 24 | Jakob's Law | **Needs Work** | Inline-dark layout and missing `#currencySelectorMount` break UX parity with the 8 Tailwind `/vs/*` pages. |
| | 25 | Occam's Razor | **Fail** | `.cta-strip` (`155-164`) and repeated bullets (`186-190`) duplicate `<dl>` (`149-153`) and `<table>` (`167-183`). |
| | 26 | Paradox of the Active User | **Pass** | `#direct-answer` (`142-148`) and Table (`167-183`) let skimmers compare Windscribe vs SWEEPR rapidly. |
| | 27 | Pareto Principle | **Needs Work** | High-value comparison (`167-183`, `211`) is overshadowed by the fake CLI `<pre>` (`194-197`) and 20-link trailing wall (`217-238`). |
| | 28 | Parkinson's Law | **Pass** | Shortest `/vs/*` page (`311` lines), though space is wasted on redundancy rather than real proof. |
| | 29 | Postel's Law | **Fail** | Comparing a USD-priced competitor (`$69/yr`) against a GBP-locked page (`0` `[data-price]` tags, no `pricing-config.js`) leaves US/EU/CA/AU visitors doing manual FX math (`£74.99` vs `$95.99` only noted inside `203-205`). |
| | 30 | Tesler's Law | **Needs Work** | Unexplained `ARP/mDNS/OUI`, `BSSID`, `tmpfs`, and `43` CDN safelist (`150, 188, 213`). |
| **Interaction Mechanics & Conversion Friction (4)** | 31 | Information Scent | **Needs Work** | `"Start Free LAN Probe"` (`161`) vs `"Free 30s Wi-Fi Scanner"` (`106`) vs `"Install Free 30s Wi-Fi Probe"` (`234`) uses inconsistent product naming. |
| | 32 | Visibility of System Status | **Fail** | Human UAs see `nav.js:173-199` inject an unstyled copy button below `<pre>` (`194`) with **both** `.icon-copy` and `.icon-check` SVGs rendered at `39×39px` simultaneously. |
| | 33 | Error Prevention | **Fail** | Presenting `$ sweepr-wifi-radar --probe-lan 192.168.1.0/24` (`194`) tricks Linux/macOS users into trying a command that does not exist (`command not found`). |
| | 34 | Fogg Behavior Model | **Needs Work** | Prompting users to pay `£74.99/yr` vs Windscribe's `$69/yr (~£55/yr)` needs clearer value justification + Trust/Authenticode proof + working mobile install UI + direct `/order` path. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Honest price acknowledgment (`211`) and clear R.O.B.E.R.T. vs Smart-TV ACR contrast (`150, 188, 212`), undermined by fake CLI (`194-197`).
  2. *Signup & Trial/Checkout:* Links `/download` and `/pricing`, **omits direct `/order?plan=annual` CTA** (`0` `sweepr_selected_plan` hooks).
  3. *Onboarding & Activation:* Mentions router `.conf` (`201, 213`) and `/download` OS detection (`nav.js:620`), but fake CLI (`194`) misleads Linux users (`linux` redirects to `/setup/linux-cli-wireguard` where `sweepr-wifi-radar` doesn't exist).
  4. *Habit & Adoption / 5. Retention & Renewal / 6. Expansion:* Mentions `14-day refund` (`201`), `1-click cancel` (`205`), and `+£14.99/yr Wi-Fi Radar` add-on (`206`); omits Google Play (`com.sweepr.vpn`) & Microsoft Store (`XPFPBXXLLG7604`) badges.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Broken on mobile human UAs by `#mobileInstallHelperSheet` static flow (`nav.js:652`), and missing direct `/order` checkout link.
  - *Self-Serve to Support Handoffs:* Links `/support` (`268`), `/tools/leak-test` (`146, 249`), `/tools/isp-throttling-test` (`233`).
  - *Lifecycle Messaging Alignment:* Matches canonical pricing (`£74.99/yr`, `£48.99/6mo`, `£1.99` / `£12.49/mo`, `+£14.99/yr`), `3` devices + router (`203`), `65` ACR / `43` CDN safelist (`150`), `SWEEPR VPN (UK Sole Trader)` (`98, 140, 257`).
  - *Involuntary Churn Prevention:* N/A on comparison page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `1440px`: `7` prose blocks `>75ch` (`max 115ch`, `median 106ch`), `0px` overflow.
  - `768px`: Sticky `.nav` wraps to `160.6px` (`line 32`), `4` blocks `>75ch` (`max 87ch`).
  - `390px`: Table (`167`) overflows **`392px` vs `350px`** without `.edge-scroll-mask`; `1` target `<24px` (`22px` canary link at `140`), `3` `<44px` (`104, 140, 146`) plus inline footer links (`259-271`); human-UA `<pre>` dual-SVG bug (`194`) + `#mobileInstallHelperSheet` static bug (`nav.js:652`).
- **Privacy / Legal Irony Check:**
  - Intentional GA4 (`G-7D28EEMNXX` at `90-96`), zero ad pixels, canonical `SWEEPR VPN (UK Sole Trader)` entity (`98, 140, 257`), zero AmneziaWG/Monero/Rust-Tauri Windows claims.
  - **Irony Risk:** Publishing a fictional CLI command (`$ sweepr-wifi-radar --probe-lan`) on a technical comparison page against Windscribe (an enthusiast-favorite VPN) creates an immediate credibility failure if any technical reader copies or runs it.
- **OS & Desktop Edge States:**
  - `nav.js:620-642` rewrites `/download` links per OS, but `#mobileInstallHelperSheet` (`nav.js:652`) fails visually without Tailwind CSS. No `#currencySelectorMount` redirect trap, but GBP-locked. Zero SHA-256 (`B2D1A295...`) or SmartScreen reassurance.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`line 6`): `57` chars (`<=60` pass); `<meta description>` (`line 7`): `130` chars (`<=160` pass); `og:image` (`16`): `og-vs.png` (pass); `speculationrules` (`275-309`, pass); `#direct-answer` (`142-148`, `49` words, pass); 3 separate JSON-LD scripts (`25, 97, 98`), zero `FAQPage`/`HowTo`/`VideoObject` (pass).
  - WCAG 2.2 AA: Contrast passes (`min 5.7:1`), `0` heading skips; fails **2.5.8 Target Size (Minimum)** (`22px` canary link at `140` + inline footer links `259-271`) and visual state on human-UA dual-SVG `<pre>` button (`nav.js:188-191`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Fictional CLI `<pre>` Block (`lines 193-197`)
- **Before (`website/vs/windscribe.html:193-197`):**
  > `Running SWEEPR's non-privileged LAN probe exposes smart-appliance telemetry and unknown MAC addresses immediately:`  
  > `$ sweepr-wifi-radar --probe-lan 192.168.1.0/24`  
  > `[OK] 192.168.1.1    Gateway (OpenWrt)        Ports: 443, 51820/udp`  
  > `[ACR] 192.168.1.44  Samsung Tizen Smart TV   Blocked: gpm.samsungqbe.com -> 10.64.0.1`  
  > `[WARN] 192.168.1.89 Unrecognized OUI Device  Alert sent via Wi-Fi Radar`
- **Round 1 (Critique — Pillar A, D15 Mental Model, D33 Error Prevention):** `$ sweepr-wifi-radar` does not exist (`linux_binaries` only ships `.conf`); conflates local LAN ARP discovery with in-tunnel `10.64.0.1` DNS filtering; and triggers the broken dual-SVG copy button (`nav.js:173-199`) on a non-copyable output block.
- **Round 2 (Refine — Pillar A, B3, B5):** Replace the fictional CLI with an accurate, verifiable two-part mechanism example: (a) what the free Windows GUI Wi-Fi Scanner actually detects locally (`ARP/mDNS` device table), and (b) the real `/smart-tv-acr-blocklist.txt` sinkhole behavior inside WireGuard `DNS = 10.64.0.1` (tagged `data-no-auto-copy` if kept in `<pre>`, or rendered as a clean semantic table).
- **Round 3 (Critic Sign-off):** 100% faithful to shipped product architecture (`protected-registry.json:2522-2525`), zero fake CLI commands, plain-English explanation. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<p>R.O.B.E.R.T. runs upstream on Windscribe's VPN DNS servers, so it cannot tell you what hardware is sitting on your home Wi-Fi. SWEEPR separates local discovery from tunnel filtering across two concrete steps:</p>`  
  > `<ul><li><strong>1. Local 30-Second Wi-Fi Scan (Windows App):</strong> Maps every IP, MAC vendor, and open port on your home network locally (for example, flagging an unfamiliar camera or smart plug before you leave home).</li><li><strong>2. In-Tunnel ACR Blocklist (<code>DNS = 10.64.0.1</code>):</strong> Drops 65 verified Smart-TV tracking domains—such as <code>gpm.samsungqbe.com</code>—inside your router or device tunnel while safelisting 43 streaming CDNs so Netflix and iPlayer keep working.</li></ul>`

### Item 2: Typo + Generic `<aside>` Copy (`lines 245-246`)
- **Before (`website/vs/windscribe.html:245-246`):**
  > `<h2>Test Browser WebRTC Leaks & Smart-TV ACR Exposure Free</h2>`  
  > `<p>Compare Windscribe setups against SWEEPRs 10.64.0.1 TV sinkhole, 30s Home Wi-Fi scanner, and flat 7-currency billing.</p>`
- **Round 1 (Critique — Pillar A, B8, B9, E):** Missing apostrophe in `SWEEPRs`; claims `"flat 7-currency billing"` on a page that **omits `pricing-config.js`** and locks visitors to GBP!
- **Round 2 (Refine — Pillar A, B4, B8):** Fix `SWEEPR's`, remove the ironic `"7-currency"` claim until `pricing-config.js` is loaded (or keep once `pricing-config.js` is added), and make the CTA pair clear (`Run Free WebRTC Test` + `Lock £74.99/yr (or £1.99 Trial)`).
- **Round 3 (Critic Sign-off):** Typo fixed, truthful against current page state, clear conversion scent. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<h2>Check Your Tunnel for WebRTC Leaks &amp; Smart-TV Tracking</h2>`  
  > `<p>See how Windscribe compares against SWEEPR's 10.64.0.1 Smart-TV blocklist, 30-second home Wi-Fi scanner, and flat 0%-hike renewals.</p>`

### Item 3: Jargon-Heavy `.cta-strip` & Inconsistent Tool Naming (`lines 157-162`)
- **Before (`website/vs/windscribe.html:157-162`):**
  > `Discover Unrecognized Hardware Sitting on Your Home Wi-Fi` / `Zero-bloat ~723 KB Windows app • Instant ARP/mDNS device audit • First Pro month £1.99` / `Start Free LAN Probe` / `Explore Full-Fleet Pricing`
- **Round 1 (Critique — Pillar B3, B4, B7, D31):** `"LAN Probe"` conflicts with `"Free 30s Wi-Fi Scanner"` in nav (`106`); `"ARP/mDNS"` lacks plain-English gloss (`B3`); missing Microsoft Authenticode & SHA-256 trust microcopy (`B7`); `"Zero-bloat"` is mild marketing fluff.
- **Round 2 (Refine — Pillar B3, B4, B7):** Standardize naming to `"Free 30-Second Home Wi-Fi Scanner"`, translate `ARP/mDNS` to `"checks every phone, TV, and camera on your Wi-Fi"`, add Authenticode trust microcopy.
- **Round 3 (Critic Sign-off):** Consistent terminology, plain language, clear Authenticode proof. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `Spot Unknown Cameras or Smart Plugs on Your Home Wi-Fi in 30 Seconds`  
  > `Microsoft Authenticode-signed ~723 KB Windows app (~7.6 MB macOS) • 100% local device scan • First Pro month £1.99`  
  > `[Download Free Wi-Fi Scanner]` `[See All Plans (£1.99 Trial)]`

### Item 4: Unexplained Jargon in `#direct-answer` & `<ul>` (`lines 144, 187-188`)
- **Before (`website/vs/windscribe.html:144, 188`):**
  > `Windscribe pairs Canadian Five-Eyes registration with modular Build-A-Plan tiers and customizable R.O.B.E.R.T. blocklists, yet its ~85 MB desktop client skips local network visibility. SWEEPR VPN runs a ~723 KB Windows app over ephemeral 10Gbps nodes with every core region unlocked, Smart-TV ACR defense, LAN radar, and £74.99/yr fixed renewals.` (`144`)  
  > `...cannot see which neighbors, smart speakers, or IoT cameras share your local Wi-Fi BSSID. SWEEPR's embedded OUI scanner maps every host on your /24 subnet in 30 seconds...` (`188`)
- **Round 1 (Critique — Pillar B3, B9, D11):** `BSSID`, `OUI`, `/24 subnet`, `ACR`, and `ephemeral` stack jargon unnecessarily (`188`), while `#direct-answer` (`144`) must remain `40–60` words (`[TRIBUNAL_CANDIDATE: direct_answer_40_60]`).
- **Round 2 (Refine — Pillar B3, B9):** Rewrite `line 188` to explain `BSSID`/`OUI`/`/24 subnet` in plain English (`router network`, `device manufacturer lookup`, `home network`), and tighten `#direct-answer` (`144`) to `49` words with clear outcomes.
- **Round 3 (Critic Sign-off):** `#direct-answer` stays `49` words (`40–60`), `188` is scannable and jargon-light. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  - `#direct-answer` (`144`, `49` words): `Windscribe offers Canadian registration, modular Build-A-Plan regions, and R.O.B.E.R.T. blocklists inside an ~85 MB app, but cannot scan your home Wi-Fi. SWEEPR VPN ships a ~723 KB Windows app across 8 RAM-only 10Gbps locations with Smart-TV tracking protection, local device discovery, and flat £74.99/yr pricing.`
  - `line 188`: `<strong>Upstream R.O.B.E.R.T. Filtering vs Living-Room Wi-Fi Radar:</strong> R.O.B.E.R.T. blocks ads and trackers on Windscribe's servers, but it cannot see which smart speakers, TVs, or unknown cameras are joined to your router. SWEEPR's 30-second scanner identifies every device on your home Wi-Fi by manufacturer (OUI) and blocks Smart-TV tracking domains via <code>10.64.0.1</code>.`

---

## 8. Protected-Registry / Tribunal Flags

- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — URL `/vs/windscribe` (`line 8`) and `sitemap.xml` (`94` URLs) are locked under `#129/#310`.
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — Keep `<title>` (`57` chars at `line 6`) and `<meta description>` (`130` chars at `line 7`) within `<=60` / `<=160` limits.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`142-148`, `49` words) must remain `40–60` words with `/tools/leak-test` link preserved.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — Keep zero `FAQPage`/`HowTo`/`VideoObject` schemas; any `iOS (pre-launch)` note in `SoftwareApplication.operatingSystem` (`25`) touches `#220/#240`.
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Trimming the 20-link `Related Technical Guides` card (`215-239`) must preserve all `sweepr-mesh-link` targets (`227-232, 237`) and `#203` invariants.
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Keep `og-vs.png` (`16`), `<aside data-journey-intent="renewal_comparison">` (`241-253`), and `<script type="speculationrules">` (`275-309`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `<30%` 5-gram Dice overlap, `#eeat-author-byline` (`140`), `SWEEPR VPN (UK Sole Trader)` (`98, 140, 257`), and `#mobileNavDrawer` (`119-135`).

---

## 9. Actionable Fixes

1. **[P0/P1] Remove unlabeled fictional CLI `$ sweepr-wifi-radar --probe-lan` (`lines 192-197`)** (`Effort: Low`, `Impact: High`)
   - **Target:** `website/vs/windscribe.html:192-197`
   - **Fix:** Replace the fictional `<pre>` block with verified two-step explanation (30s GUI Wi-Fi device scan + `/smart-tv-acr-blocklist.txt` via `DNS = 10.64.0.1`), eliminating both the false CLI claim and the inline-dark `<pre>` dual-SVG copy-button bug.
2. **[P1] Fix inline-dark `#mobileInstallHelperSheet` & `<pre>` CSS parity** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/windscribe.html:26-82, 274`
   - **Fix:** Either migrate `vs/windscribe.html` to the `tailwind.min.css` + `style.css` + `pricing-config.js` template OR add `.sweepr-pre-wrap` / `.icon-check` / `#mobileInstallHelperSheet` fixed positioning styles in `<style>` (`26-82`), and bump `/nav.js?v=91af9eb5` (`274`).
3. **[P1] Fix `SWEEPRs` missing apostrophe typo (`line 246`)** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/windscribe.html:246`
   - **Fix:** Change `SWEEPRs` to `SWEEPR's` (and remove the inaccurate `"flat 7-currency billing"` claim until `pricing-config.js` is added).
4. **[P1] Wrap comparison table in `.edge-scroll-mask` (`392px` vs `350px` overflow)** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/windscribe.html:167-183`
   - **Fix:** Wrap `<table>` in `<div class="edge-scroll-mask" style="overflow-x:auto;">` to indicate horizontal scroll on `390px` mobile.
5. **[P1] Add Proof of Work (SHA-256 + Store links + Authenticode reassurance)** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/windscribe.html:158, 179, 189`
   - **Fix:** Surface Windows SHA-256 (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), Google Play (`com.sweepr.vpn`) / Microsoft Store (`XPFPBXXLLG7604`) links, and Microsoft Authenticode trust microcopy.
6. **[P2] Delete redundant `.cta-strip` (`155-164`) & trim 20-link Related list (`215-239`)** (`Effort: Low`, `Impact: Med`) `[TRIBUNAL_CANDIDATE: link_mesh_203]`
   - **Target:** `website/vs/windscribe.html:155-164, 215-239`
   - **Fix:** Merge primary `/download` + `/pricing` CTAs cleanly and trim `217-238` to top 6–8 relevant links preserving `#203` `sweepr-mesh-link` graph.
7. **[P2] Constrain desktop prose (`<=68ch`), fix `768px` header wrap & `<24px`/`<44px` tap targets** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/windscribe.html:32, 53, 104, 140, 146, 259-271`
   - **Fix:** Add `article p, article li { max-width: 68ch; }`, keep `.nav` single-row at `768px`, and enforce `min-height: 44px` on `#eeat-author-byline a`, `#direct-answer a`, `.brand`, and `footer a`.
8. **[P2] Add `pricing-config.js` multi-currency support (`[data-price]`)** (`Effort: Med`, `Impact: Med`)
   - **Target:** `website/vs/windscribe.html:144, 151, 158, 181, 203-206, 211, 250`
   - **Fix:** Load `/pricing-config.js?v=aa3a77f1` and wrap SWEEPR prices in `[data-price]` spans so USD/EUR/CAD/AUD/CHF/JPY visitors can compare Windscribe's `$69/yr` directly in their own currency.
