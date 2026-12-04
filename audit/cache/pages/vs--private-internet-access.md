# Audit Report: `vs--private-internet-access` (`/vs/private-internet-access`)

## 1. Header Metadata

- **Slug:** `vs--private-internet-access`
- **URL Route:** `/vs/private-internet-access` (`https://sweeprvpn.com/vs/private-internet-access`)
- **File Path:** `website/vs/private-internet-access.html` (`332` lines)
- **Category:** `landing-seo`
- **Template Architecture:** `inline-dark` (inline `<style>` at lines `26-82`; omits `tailwind.min.css`, `style.css`, `pricing-config.js`, and `#currencySelectorMount`; loads `/nav.js?v=e9ff01fc` at line `295`)
- **Overall Grade:** **C** (Strict Rubric: *Functional but Generic / High-Friction Gaps* — accurate competitor corporate & technical analysis with zero fabricated throughput claims, but weakened by a misleading SWEEPR-only second table, broken mobile `#mobileInstallHelperSheet`, GBP-locked pricing, and the widest desktop prose lines in the `/vs/*` cluster at `128ch`)
- **Pillar Grades:** `A: C` | `B: C` | `C: D` | `D: C` | `E: C`
- **Viewport Status (Live M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **`1440×900` (Desktop):** `HTTP 200`, `scrollWidth: 1425px` (`overflowPx: -15`, `0px` horizontal overflow), `header` sticky (`77px` tall, `main` `padding-top: 42px`, `overlapPx: 0`), `maxCharsPerLine: 128ch` (**worst in `/vs/*` cluster**, `median: 104ch`, `8` prose blocks `>75ch`), `contrast min: 5.7:1` (`0` failures), `tapTargets <24px: 2` / `<44px: 7`, `tables: 2` (`978/980px`, `withoutMaskCount: 2`).
  - **`768×1024` (Tablet):** `HTTP 200`, `scrollWidth: 753px` (`overflowPx: -15`), `header` sticky wraps to `160.6px` tall (`overlapPx: 0`), `maxCharsPerLine: 89ch` (`median: 73ch`, `2` prose blocks `>75ch`), `contrast min: 5.7:1` (`0` failures), `tapTargets <24px: 2` / `<44px: 7`, `tables: 2` (`711/713px`, `withoutMaskCount: 2`).
  - **`390×844` (Mobile):** `HTTP 200`, `scrollWidth: 390px` (`overflowPx: 0`), `header` sticky (`77px` tall, `overlapPx: 0`), `maxCharsPerLine: 40ch` (`median: 37ch`, `0` blocks `>75ch`), `contrast min: 5.7:1` (`0` failures), `tapTargets <24px: 1` (`a` `"Verified via Cryptographic War..."` `277.3×22px` at line `140`) / `<44px: 3` (`a.brand` `116.2×30.9px` at `104`, canary link `22px` at `140`, `#direct-answer` link `254.8×40.6px` at `146`; plus inline `<footer>` links at `280-292`), `tables: 2` — Table 1 (`line 167`) overflows `366px` vs `350px` parent (`overflowsParent: true`, `hasEdgeScrollMask: false`), Table 2 (`line 201`) `348/350px`, `withoutMaskCount: 2`.
  - **Human-UA Runtime Bugs (M2):** `0` `<pre>` blocks exist on this page, so the `<pre>` dual-SVG copy-button bug does **not** trigger; however, mobile human UAs trigger `nav.js:652` `#mobileInstallHelperSheet`, which lacks Tailwind CSS and renders `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:**
  - **Passes on Competitor Framing:** Lines `141, 144, 176-181, 187-197` reference PIA-specific facts (`Kape Technologies PLC`, `Denver, CO / US Five-Eyes`, `~110 MB Qt client / ~175 MB resident memory`, `NextGen` virtual clusters, `MACE` generic DNS blocklist, `~£39.99 Yr-1 -> £79.99/yr` renewal cliff).
  - **Fails on Redundant Sectioning & Table #2:** Table #2 (`lines 199-231` `"Three-Year Cost & Feature Breakdown"`) drops PIA completely and prints a generic 4-row SWEEPR pricing sheet (`Annual`, `Six-Month`, `Starter & Rolling Monthly`, `Wi-Fi Radar`) that could be pasted onto any page on the site.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Correctly discloses SWEEPR's own trade-off (`"No inbound port forwarding on SWEEPR"` at `line 152`), names exact client footprints (`~723 KB Win C#/WebView2`, `~7.6 MB macOS`, `~14.6 MB Android` at `177`), `fq_codel AQM` (`150`), and `tmpfs` `/run/sweepr` 8h TTL (`144, 213`).
  - **Gaps:** (1) Zero Windows SHA-256 hash (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`); (2) Zero live `/api/proof/live-stats` POP latency telemetry; (3) Zero Google Play (`com.sweepr.vpn`) or Microsoft Store (`XPFPBXXLLG7604`) links; (4) No actual 3-year arithmetic comparison in Table #2 (`lines 199-231`) despite its H2 promising a `"Three-Year Cost & Feature Breakdown"`.
- **Mechanism Over Adjectives:** Good technical contrast between PIA's `MACE` generic DNS list vs SWEEPR's `10.64.0.1` TV ACR sinkhole (`191-192`), and `fq_codel` AQM (`150`), though terms like `NextGen`, `Five Eyes`, `ARP/mDNS/OUI`, `tmpfs`, and `fq_codel AQM` appear without reader-friendly definitions.
- **Opinionated POV:** Credible, grounded stance on Kape Technologies multi-brand consolidation (`187-188`) and honest acknowledgment of PIA's past transparency heritage plus SWEEPR's lack of port forwarding (`152`).
- **AI Clichés & Formatting Tells:** `2` em-dashes (`17, 236`), repetitive feature restatements across `<dl>` (`149-153`), `.cta-strip` (`155-164`), Table 1 (`167-183`), 3 numbered cards (`186-197`), and Table 2 (`199-231`).
- **Cross-Page & Product Truth Inconsistencies:**
  1. **Misleading Table #2 Heading (`lines 199-231`):** Heading says `"Three-Year Cost & Feature Breakdown"` and intro says `"When comparing multi-year ownership rather than Year-1 teaser coupons"`, yet Table #2 contains **only SWEEPR pricing rows** and zero PIA 3-year math (`3 × £74.99 = £224.97` vs PIA `£39.99 + 2 × £79.99 = £199.97` or 3-yr bundle -> renewal). Note that if PIA Year-1 is `£39.99` and Year 2–3 are `£79.99/yr`, 3-year total is `£199.97` — cheaper than `£224.97` unless comparing 1-year renewal trajectories (`£79.99+/yr` vs `£74.99/yr`), which makes the omission of actual 3-year math conspicuous!
  2. **GBP-Locked Pricing / Missing Multi-Currency (`lines 7, 144, 151, 158, 181, 196, 212-227, 267`):** Omits `pricing-config.js` (`0` `[data-price]` spans), locking international visitors to GBP (`36` hardcoded `£` strings, with only partial USD/EUR inline in `212, 217`).
  3. **JSON-LD `iOS` Pre-Launch Nuance (`line 25`):** Lists `iOS` in `SoftwareApplication.operatingSystem` without qualifying native Apple App Store pre-launch status (`#220/#240`).
  4. **Canonical Truth Verified:** `8` POPs (`150, 218`), `~723 KB Win / ~7.6 MB Mac / ~14.6 MB Android` (`177, 234`), `3` devices + unlimited router (`213`), no port forwarding (`152`), `tmpfs` (`144, 150, 213`), `£74.99/yr`, `£48.99/6mo`, `£1.99` / `£12.49/mo`, `+£14.99/yr` (`210-229`), `SWEEPR VPN (UK Sole Trader)` (`98, 140, 278`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Verdict | Page-Specific Evidence (`website/vs/private-internet-access.html`) |
|---|---|---|
| **B1. Front-Load Information (Inverted Pyramid & F-Pattern)** | **Needs Work** | `#direct-answer` (`142-148`) and `<dl>` (`149-153`) put ownership, RAM, and pricing up front, but the user hits a promo `.cta-strip` (`155-164`) before the comparison matrix (`167`). |
| **B2. Scannability** | **Needs Work** | Table 1 (`167-183`) scans cleanly on desktop, but body cards (`186-197`) run `128ch` wide on `1440px` (`median 104ch`) as single long paragraphs, and `Related Technical Guides` (`240-259`) is an 18-bullet flat list. |
| **B3. Plain Everyday Language for Networking Jargon** | **Fail** | Uses `fq_codel AQM` (`150`), `NextGen virtual clusters` (`178`), `Five Eyes` (`144, 176`), `ARP/mDNS/OUI` (`180`), `tmpfs` (`144, 213, 234`), `Inscape` (`192`), and `ACR` (`144, 179, 192, 228`) with zero plain-English definitions. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Run 30s Wi-Fi Check"` (`161`) and `"Calculate PIA 3-Yr Cost →"` (`270`) are action-led, whereas `"See Flat Rate Plans"` (`162`) and `"Compare Flat Plans"` (`271`) are generic. |
| **B5. User Outcomes Over Features** | **Needs Work** | Cards (`187-197`) lean heavily on spec labels (`"Qt/GUI stack"`, `"volatile tmpfs peer state"`, `"ARP/mDNS/OUI"`) instead of translating what happens when a Kape-owned app sits on 175 MB RAM or a smart TV phones home. |
| **B6. Progressive Disclosure** | **Needs Work** | Presents 2 tables (`167, 201`), 3 dense cards (`186-197`), 3 FAQs (`233-236`), and 18 links (`240-259`) sequentially without scannable sub-bullets or expandable details. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | No Authenticode / Windows SmartScreen reassurance or SHA-256 hash near `/download` (`110, 161, 255`); no explanation of what happens to existing PIA port-forwarding users (`152` states `"No inbound port forwarding"` briefly without explaining why or which users should stay on PIA). |
| **B8. Consistent Voice & Context-Adapted Tone** | **Needs Work** | Calm, technical tone throughout, but Table #2 (`199-231`) breaks narrative trust by promising a `"Three-Year Cost & Feature Breakdown"` vs PIA and delivering a SWEEPR-only pricing sheet. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Mostly third-person (`"buyers uneasy about..."` at `188`, `"SWEEPR removes..."` at `196`) outside `#direct-answer` link (`146`) and FAQ (`236`). |
| **B10. Eliminate Redundancy** | **Fail** | Repeats identical `~723 KB Win / ~7.6 MB Mac`, `£74.99/yr`, `£48.99/6mo`, `£1.99`, `+£14.99/yr`, and `10.64.0.1` facts across `#direct-answer` (`144`), `<dl>` (`149-153`), `.cta-strip` (`155-164`), Table 1 (`167-183`), Card 3 (`195-197`), Table 2 (`199-231`), FAQ (`234-236`), and `<aside>` (`262-274`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Low on Table #2 (`199-231`) because it burns 30 lines of tabular ink to repeat SWEEPR's 4 plan prices already shown in Table 1 (`181`) and Card 3 (`196`), without providing any PIA column for comparison.
- **AI Template Tells & Visual Craft:**
  - **Template Mismatch:** Uses inline-dark slate/emerald CSS (`26-82`) instead of the main Mineral Paper Tailwind + `style.css` design system.
  - **Longest Prose in `/vs/*` Cluster (`1440×900`):** `8` prose blocks exceed `75ch`, peaking at **`128ch`** (`median: 104ch`), fatiguing eye tracking across `main { max-width: 1020px }` (`line 51`).
  - **Tablet Header Wrapping (`768×1024`):** Sticky `.nav` (`line 32`) wraps onto multiple lines (`160.6px` height).
  - **Mobile Table Overflow (`390×844`):** Table 1 (`167`) overflows `366px` vs `350px` parent without `.edge-scroll-mask`; Table 2 (`201`) also lacks `.edge-scroll-mask`.
  - **Live M2 Mobile `#mobileInstallHelperSheet` Bug (`nav.js:652`):** Because Tailwind CSS is absent, mobile human UAs tapping `/download` get an unstyled static sheet dumped below `<footer>`.
  - **Small Tap Targets (`390×844`):** `Verified via Cryptographic Warrant Canary` (`277.3×22px` at `140`), `a.brand` (`116.2×30.9px` at `104`), `#direct-answer` link (`254.8×40.6px` at `146`), and inline `<footer>` links (`280-292`).
  - **Stale Asset Hash:** `/nav.js?v=e9ff01fc` (`line 295`) vs disk `91af9eb5`.

### Mandatory "What to Delete / Cut" List
1. **Delete or convert SWEEPR-only Table #2 (`lines 199-231`):** Currently omits PIA completely despite the `"Three-Year Cost & Feature Breakdown"` heading. Either cut lines `199-231` entirely (Table 1 `line 181` + Card 3 `line 196` already list all prices) or add a side-by-side PIA Year-1 / Year-2 / Year-3 cost column showing the actual math (`Year 1`, `Year 2`, `Year 3`, `Total`).
2. **Delete redundant `.cta-strip` (`lines 155-164`):** Repeats `~723 KB Windows (~7.6 MB macOS)` and `£1.99` directly below `#direct-answer` and `<dl>` (`142-153`).
3. **Trim 18-link `Related Technical Guides` wall (`lines 238-260`):** Reduce to top 6–8 relevant comparisons/guides (subject to `#203` link-mesh Tribunal rules).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | UI/UX Law | Verdict | Page-Specific Evidence |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Needs Work** | Inline-dark layout is cleaner than `cloudflare-warp-plus` (no `<pre>` SVG bug), but `128ch` prose lines and the static `#mobileInstallHelperSheet` below `<footer>` (`nav.js:652`) degrade perceived polish. |
| | 2 | Common Region | **Pass** | `.card`, `.stat-box`, `#direct-answer`, and `.journey-card` (`59-68, 142, 262`) cleanly separate sections. |
| | 3 | Proximity | **Needs Work** | Inline footer links (`280-292`) sit close together with `<24px` vertical height; `<dl>` (`149-153`) sits tightly above `.cta-strip` (`155`). |
| | 4 | Law of Prägnanz | **Needs Work** | Two separate tables (`167, 201`) plus `.cta-strip` (`155-164`) and `<dl>` (`149-153`) create unnecessary structural density. |
| | 5 | Similarity | **Needs Work** | Dual accent palette (`#10b981` emerald vs `#38bdf8` cyan links at `27`) diverges from the main site's `emerald-700` light theme. |
| | 6 | Uniform Connectedness | **Pass** | Tables (`167, 201`) and 3-column `<dl>` (`149-153`) maintain clear row/column relationships. |
| | 7 | Von Restorff Effect | **Needs Work** | Both `.cta-strip` (`161`) and `<aside>` (`270`) highlight secondary tools (`Wi-Fi Check`, `Price Checker`) in primary emerald, leaving no clear visual priority for `/order`. |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Fail** | `18` undifferentiated links in `Related Technical Guides` (`240-259`), `12` footer links (`280-292`), and `5` nav links (`105-111`). |
| | 9 | Chunking | **Needs Work** | Body cards (`186-197`) are wide `128ch` single paragraphs; `18`-item `<ul>` (`240-259`) has zero grouping headers. |
| | 10 | Cognitive Bias (Anchoring/Loss Aversion) | **Needs Work** | Mentions PIA's `~£39.99 Yr-1` jumping to `£79.99+/yr` (`181, 196`), yet fails to show the Year-2/3 renewal cross-over clearly in Table #2 (`199-231`) — inviting attentive buyers to compute `39.99 + 79.99 + 79.99 = £199.97 < £224.97`! |
| | 11 | Cognitive Load | **Needs Work** | Unexplained acronyms (`Kape Technologies`, `Five Eyes`, `NextGen`, `fq_codel AQM`, `ARP/mDNS/OUI`, `tmpfs`, `ACR`) force users to parse dense jargon across `128ch` lines. |
| | 12 | Flow | **Needs Work** | Table #2 (`199-231`) breaks narrative flow by promising a 3-year comparison and showing only SWEEPR tiers. |
| | 13 | Goal-Gradient Effect | **Needs Work** | Links go to `/tools/vpn-renewal-price-checker`, `/pricing`, and `/download`, without a smooth single-step bridge into `/order?plan=annual`. |
| | 14 | Hick's Law | **Needs Work** | `18` links in `Related Technical Guides` (`240-259`) + `12` footer links (`280-292`) slow post-read action. |
| | 15 | Mental Model | **Fail** | Naming Section `Three-Year Cost & Feature Breakdown` (`199`) and putting only SWEEPR's 4 tiers inside violates the reader's expectation of a 2-column cost comparison. |
| | 16 | Miller's Law | **Needs Work** | `18` flat bullets (`240-259`) and `12` footer links (`280-292`) exceed `7±2` working chunks. |
| | 17 | Peak-End Rule | **Fail** | Mobile human UAs encounter an unstyled static `#mobileInstallHelperSheet` dumped below `<footer>` (`nav.js:652`) after scrolling past an 18-link wall. |
| | 18 | Selective Attention | **Needs Work** | Hero, `#direct-answer`, `<dl>`, and `.cta-strip` stack 4 distinct summary units in the top `500px`. |
| | 19 | Serial Position Effect | **Needs Work** | Strong `#direct-answer` opening (`142-148`), weak ending (`18`-link list + broken mobile bottom sheet). |
| | 20 | Working Memory | **Needs Work** | `128ch` lines (`188, 192, 196`) make line-return eye sweeps harder, straining working memory. |
| | 21 | Zeigarnik Effect | **Pass** | `<aside>` (`262-274`) `"Measure PIA Renewal Escalation & Run a Live Leak Check"` creates a clear open diagnostic loop. |
| **System & Design Principles (9)** | 22 | Doherty Threshold (`<400ms`) | **Pass** | Lightweight inline HTML + `speculationrules` (`296-330`) renders instantaneously. |
| | 23 | Fitts's Law | **Fail** | `390px`: `a` canary link (`277.3×22px` at `140`), `a.brand` (`116.2×30.9px` at `104`), `#direct-answer` link (`254.8×40.6px` at `146`), and inline `<footer>` links (`280-292`, `<24px` tall). |
| | 24 | Jakob's Law | **Needs Work** | Dark-mode inline layout and missing `#currencySelectorMount` break site-wide UX consistency with Tailwind `/vs/*` pages. |
| | 25 | Occam's Razor | **Fail** | Table #2 (`199-231`) and `.cta-strip` (`155-164`) duplicate data already presented in Table 1 (`181`) and Card 3 (`196`). |
| | 26 | Paradox of the Active User | **Pass** | `#direct-answer` (`142-148`) + Table 1 (`167-183`) let skimmers evaluate PIA vs SWEEPR in under 20 seconds. |
| | 27 | Pareto Principle | **Needs Work** | Core value (ownership + RAM + `10.64.0.1` ACR + pricing) is diluted by Table #2 and 18 trailing links. |
| | 28 | Parkinson's Law | **Pass** | Clean `332`-line scope without arbitrary bloat sections; needs better editing rather than expansion. |
| | 29 | Postel's Law | **Needs Work** | Omits `pricing-config.js`, forcing non-UK buyers to translate `£74.99`, `£48.99`, `£1.99`, `£12.49`, `+£14.99`. |
| | 30 | Tesler's Law | **Needs Work** | Leaves `fq_codel AQM`, `Five Eyes`, `ARP/mDNS/OUI`, and `tmpfs` unexplained (`144, 150, 180`). |
| **Interaction Mechanics & Conversion Friction (4)** | 31 | Information Scent | **Fail** | `<h2>Three-Year Cost & Feature Breakdown</h2>` (`199`) promises a multi-year PIA vs SWEEPR breakdown, then fails to show PIA at all (`201-231`). |
| | 32 | Visibility of System Status | **Pass** | Sticky nav + clean links (`0` `<pre>` dual-SVG bugs here because `0` `<pre>` blocks exist). |
| | 33 | Error Prevention | **Needs Work** | Warns honestly about no inbound port forwarding (`152`), but omits Windows Authenticode/SmartScreen microcopy and SHA-256 verification before `.exe` download (`110, 161`). |
| | 34 | Fogg Behavior Model | **Needs Work** | High motivation for Kape-skeptic PIA users, but GBP-locked pricing, missing direct `/order?plan=annual` button, and broken mobile install sheet (`nav.js:652`) add friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Strong Kape/US-jurisdiction comparison (`176, 187-188`) and honest port-forwarding disclosure (`152`).
  2. *Signup & Trial/Checkout:* Routes users to `/download`, `/pricing`, and `/tools/vpn-renewal-price-checker`, but has **no direct `/order?plan=annual` CTA** (`0` `sessionStorage.setItem('sweepr_selected_plan','annual')` hooks).
  3. *Onboarding & Activation:* Explains router `.conf` for Synology/UniFi/travel routers (`152`), but omits QR code / `/dashboard` pairing workflow and mobile iOS `.mobileconfig` pre-launch note.
  4. *Habit & Adoption / 5. Retention & Renewal / 6. Expansion:* Mentions `14-day refund` (`196, 213, 236`), `one-click portal cancellation` (`196`), and `+£14.99/yr Wi-Fi Radar` (`151, 227`); missing Google Play / Microsoft Store verified listing links.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Good `/download` direct-to-scanner framing (`161, 236`), slowed on mobile by broken `#mobileInstallHelperSheet` (`nav.js:652`) and extra hop via `/pricing` instead of `/order`.
  - *Self-Serve to Support Handoffs:* Links `/support` (`289`) and `/tools/vpn-renewal-price-checker` (`270`).
  - *Lifecycle Messaging Alignment:* Matches canonical pricing (`£74.99/yr`, `£48.99/6mo`, `£1.99` / `£12.49/mo`, `+£14.99/yr`), 3 seats + router (`213`), and `SWEEPR VPN (UK Sole Trader)` (`98, 140, 278`).
  - *Involuntary Churn Prevention:* N/A on acquisition comparison page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `1440px`: `max 128ch` prose (`8` blocks `>75ch`, `median 104ch`), `0px` overflow, `0px` nav overlap.
  - `768px`: Sticky `.nav` wraps to `160.6px` (`line 32`), `2` blocks `>75ch` (`max 89ch`).
  - `390px`: Table 1 (`167`) overflows `366/350px` without `.edge-scroll-mask`; `1` target `<24px` (`22px` canary link at `140`), `3` `<44px` (`104, 140, 146`) plus inline footer links (`280-292`); mobile `#mobileInstallHelperSheet` static bug (`nav.js:652`).
- **Privacy / Legal Irony Check:**
  - Disclosed GA4 (`G-7D28EEMNXX` at `90-96`), zero third-party ad pixels, canonical `SWEEPR VPN (UK Sole Trader)` entity (`98, 140, 278`), zero legacy entity/AmneziaWG/Monero/Rust-Tauri claims.
- **OS & Desktop Edge States:**
  - `nav.js:620-642` handles OS-aware `/download` rewriting, but `#mobileInstallHelperSheet` (`nav.js:652`) renders unstyled below `<footer>` on mobile human UAs. No `#currencySelectorMount` redirect trap (absent), but GBP-locked. Zero SHA-256 (`B2D1A295...`) or SmartScreen reassurance.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`line 6`): `55` chars (`<=60` pass); `<meta description>` (`line 7`): `156` chars (`<=160` pass); `og:image` (`16`): `og-vs.png` (pass); `speculationrules` (`296-330`, pass); `#direct-answer` (`142-148`, `52` words, pass); JSON-LD uses 3 separate `<script>` tags (`25, 97, 98`), zero `FAQPage`/`HowTo`/`VideoObject` (pass).
  - WCAG 2.2 AA: Contrast passes (`min 5.7:1`), `0` heading skips; fails **2.5.8 Target Size (Minimum)** (`22px` canary link at `140` + inline footer links `280-292`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Misleading SWEEPR-Only Table #2 (`lines 199-207`)
- **Before (`website/vs/private-internet-access.html:199-207`):**
  > `<h2>Three-Year Cost & Feature Breakdown</h2>`  
  > `<p>When comparing multi-year ownership rather than Year-1 teaser coupons, SWEEPR avoids automatic rate doubling while bundling LAN protection options:</p>`  
  > `<th>SWEEPR Option</th><th>Price Schedule (USD / EUR Equiv.)</th><th>Core Entitlements</th>`
- **Round 1 (Critique — Pillar A, B8, D15 Mental Model, D31 Information Scent):** Promises a `"Three-Year Cost & Feature Breakdown"` vs PIA and only displays SWEEPR's own tiers. Also reveals an awkward mathematical blind spot if comparing `£39.99 + 2×£79.99 = £199.97` vs `3×£74.99 = £224.97` without clarifying PIA's standard 1-year renewal trajectory (`£79.99/yr × 3 = £239.97` or 1-yr promo -> `£79.99/yr` + MACE/hardware add-on).
- **Round 2 (Refine — Pillar A, B1, B5):** Either delete the redundant table or convert it into an explicit **1-Year vs Renewal Trajectory & Value Breakdown (SWEEPR vs PIA)** showing Year 1, Year 2+, Router Coverage, and Smart-TV ACR Defense side-by-side.
- **Round 3 (Critic Sign-off):** Matches real numbers (`£39.99` Yr-1 / `£79.99/yr` renewal vs `£74.99/yr` flat), eliminates deceptive heading mismatch, highlights where SWEEPR wins (Year-2+ parity, LAN radar, `.conf` portability). **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<h2>Year-1 Promo vs Renewal Trajectory: SWEEPR vs PIA</h2>`  
  > `<p>PIA discounts your first term before renewing around £79.99/yr. Compare annual ongoing cost and home-network coverage side by side:</p>`  
  > *(Convert columns to `Comparison Factor` | `SWEEPR VPN Pro (£74.99/yr Flat)` | `PIA (Post-Promo Renewal)` covering Year-1 vs Year-2+ Annual Rate, Router `.conf` Coverage, and Smart-TV ACR + LAN Radar.)*

### Item 2: Jargon-Heavy `<dl>` Spec Card (`line 150`)
- **Before (`website/vs/private-internet-access.html:150`):**
  > `<dt>Focused 8 Bare-Metal POPs vs Legacy Fleet</dt><dd>Eight 10Gbps tmpfs POPs with fq_codel AQM and verified UK/US latency instead of sprawling virtual server lists.</dd>`
- **Round 1 (Critique — Pillar B3, B5, D11 Cognitive Load):** Three unexplained engineering terms (`tmpfs`, `fq_codel AQM`, `POPs`) plus an unverified claim (`"verified UK/US latency"` without showing numbers or linking `/api/proof/live-stats` — Pillar A!).
- **Round 2 (Refine — Pillar A, B3, B5):** Replace `"verified UK/US latency"` with accurate mechanism phrasing (`RAM-only tmpfs state` = wiped in memory; `fq_codel` = stops lag spikes under upload load) and plain-English benefits.
- **Round 3 (Critic Sign-off):** Zero unverified telemetry claims, accessible to non-SRE buyers while retaining exact mechanism terms. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<dt>8 RAM-Only 10Gbps Locations vs Virtual Clusters</dt><dd>Eight dedicated 10Gbps servers holding peer state only in volatile memory (tmpfs) with fq_codel queue management to keep gaming and video-call latency steady under load.</dd>`

### Item 3: Port-Forwarding Trade-Off Microcopy (`line 152`)
- **Before (`website/vs/private-internet-access.html:152`):**
  > `<dt>Port Forwarding & Router Scope</dt><dd>No inbound port forwarding on SWEEPR; full WireGuard .conf export for Synology NAS, UniFi, and travel routers.</dd>`
- **Round 1 (Critique — Pillar B7, B9, D33):** Honest disclosure (good!), but lacks buyer guidance: readers migrating from PIA (famous for port forwarding) aren't told *when* to stay on PIA vs switch to SWEEPR.
- **Round 2 (Refine — Pillar B7, B9):** Add 1 clear decision rule (`If you seed torrents behind NAT, keep PIA's port forwarding; if you want whole-home router WireGuard and LAN defense, export SWEEPR .conf`).
- **Round 3 (Critic Sign-off):** High-trust Mullvad/Tailscale-grade honesty that prevents buyer remorse and refunds. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<dt>Honest Trade-Off: Port Forwarding vs Router .conf</dt><dd>Need inbound port forwarding for P2P seeding? Stay with PIA. Want one standard WireGuard .conf file to shield your Synology NAS, UniFi gateway, and living-room TVs? Choose SWEEPR.</dd>`

### Item 4: Redundant `.cta-strip` Copy & Missing Trust Signals (`lines 157-162`)
- **Before (`website/vs/private-internet-access.html:157-162`):**
  > `Inspect Every Device Sharing Your Home Router Subnet` / `~723 KB Windows (~7.6 MB macOS) desktop installer • Runs locally without account creation • £1.99 Pro starter month` / `Run 30s Wi-Fi Check` / `See Flat Rate Plans`
- **Round 1 (Critique — Pillar B3, B4, B7, B10):** `"Home Router Subnet"` is technical; repeats `#direct-answer` (`144`); misses Microsoft Authenticode trust reassurance and a direct `/order?plan=annual` option.
- **Round 2 (Refine — Pillar B4, B7, B9):** Translate `"subnet"` to `"home Wi-Fi"`, add Authenticode-signed assurance, and pair `/download` with a direct `/pricing` or `/order?plan=annual` action.
- **Round 3 (Critic Sign-off):** Crisp, zero hype, addresses SmartScreen/trust friction. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `See Every Device on Your Home Wi-Fi in 30 Seconds`  
  > `Microsoft Authenticode-signed ~723 KB Windows app (~7.6 MB macOS) • 100% local scan, no card required • Optional Pro trial £1.99`  
  > `[Scan My Wi-Fi Free]` `[Lock £74.99/yr (14-Day Refund)]`

---

## 8. Protected-Registry / Tribunal Flags

- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — URL `/vs/private-internet-access` (`line 8`) and `sitemap.xml` (`94` URLs) are locked under `#129/#310`.
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — Keep `<title>` (`55` chars at `line 6`) and `<meta name="description">` (`156` chars at `line 7`) within `<=60` / `<=160` limits.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`142-148`, `52` words) must stay strictly `40–60` words with the `/tools/leak-test` link preserved.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — Keep zero `FAQPage`/`HowTo`/`VideoObject` schemas; any `iOS (pre-launch)` note in `SoftwareApplication.operatingSystem` (`25`) touches `#220/#240`.
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Trimming the 18-link `Related Technical Guides` card (`238-260`) must preserve all `sweepr-mesh-link` targets (`250-253, 258`) and `#203` `0`-orphan / depth `<=2` invariants.
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Keep `og-vs.png` (`16`), `<aside data-journey-intent="renewal_comparison">` (`262-274`), and `<script type="speculationrules">` (`296-330`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `<30%` 5-gram Dice overlap, `#eeat-author-byline` (`140`), `SWEEPR VPN (UK Sole Trader)` (`98, 140, 278`), and `#mobileNavDrawer` (`119-135`).

---

## 9. Actionable Fixes

1. **[P1] Fix misleading SWEEPR-only Table #2 (`lines 199-231`)** (`Effort: Low`, `Impact: High`)
   - **Target:** `website/vs/private-internet-access.html:199-231`
   - **Fix:** Either delete lines `199-231` (consolidating into Table 1 `181` and Card 3 `196`) or add a side-by-side PIA Year-1 / Year-2+ column matching the heading's comparison promise.
2. **[P1] Fix inline-dark `#mobileInstallHelperSheet` static-flow bug** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/private-internet-access.html:26-82, 295`
   - **Fix:** Either migrate `vs/private-internet-access.html` to the `tailwind.min.css` + `style.css` + `pricing-config.js` template OR add fixed bottom-sheet styles for `#mobileInstallHelperSheet` inside inline `<style>` (`26-82`), and update `/nav.js?v=91af9eb5` (`295`).
3. **[P1] Wrap Table 1 & Table 2 in `.edge-scroll-mask` for `390px` mobile** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/private-internet-access.html:167, 201`
   - **Fix:** Wrap `<table>` elements in `<div class="edge-scroll-mask" style="overflow-x:auto;">` so Table 1's `366px` vs `350px` overflow at `390px` gets a clean horizontal scroll affordance.
4. **[P1] Constrain desktop prose from `128ch` to `<=68ch` (`1440px`)** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/private-internet-access.html:53`
   - **Fix:** Add `article p, article li { max-width: 68ch; }` (and `max-width: 72ch` on `.card p`) to eliminate the `128ch` (`median 104ch`) readability issue at `1440×900`.
5. **[P1] Add Proof of Work (SHA-256 + Store links + Authenticode reassurance)** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/private-internet-access.html:158, 177, 234`
   - **Fix:** Surface Windows SHA-256 (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), Microsoft Store (`XPFPBXXLLG7604`) / Google Play (`com.sweepr.vpn`) links, and SmartScreen/Authenticode microcopy.
6. **[P2] Trim redundant `.cta-strip` (`155-164`) & 18-link Related list (`238-260`)** (`Effort: Low`, `Impact: Med`) `[TRIBUNAL_CANDIDATE: link_mesh_203]`
   - **Target:** `website/vs/private-internet-access.html:155-164, 238-260`
   - **Fix:** Consolidate `.cta-strip` into `#direct-answer` / Table 1 lead-in, and prune `240-259` to 6–8 high-signal links preserving `#203` `sweepr-mesh-link` graph.
7. **[P2] Fix `<24px`/`<44px` mobile tap targets & `768px` nav wrapping** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/private-internet-access.html:32, 104, 140, 146, 280-292`
   - **Fix:** Increase `a` touch heights in `#eeat-author-byline`, `#direct-answer`, `.brand`, and `footer` to `min-height: 44px`, and tighten `.nav` spacing at `768px` so the sticky header stays single-row (`~77px` instead of `160.6px`).
8. **[P2] Add `pricing-config.js` multi-currency support (`[data-price]`)** (`Effort: Med`, `Impact: Med`)
   - **Target:** `website/vs/private-internet-access.html:144, 151, 158, 181, 196, 212-227, 267`
   - **Fix:** Load `/pricing-config.js?v=aa3a77f1` and wrap SWEEPR prices in `[data-price]` spans so non-UK visitors see consistent USD/EUR/CAD/AUD/CHF/JPY pricing.
