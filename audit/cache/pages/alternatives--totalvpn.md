# Page Audit: `alternatives--totalvpn`

## 1. Header Metadata
- **Slug:** `alternatives--totalvpn`
- **URL Route:** `/alternatives/totalvpn`
- **File Path:** `website/alternatives-totalvpn.html` (`637` lines)
- **Category:** `landing-seo` (Bottom-of-Funnel Competitor Alternative Pillar)
- **Overall Grade:** **C+** *(Strong Proof of Work Undermined by Device-Limit Irony, Partial Currency Hardcoding & Nav Overlap — features authentic 8-POP telemetry, honest limitations, and a sourced renewal comparison table, but faults Mullvad for "only 5 devices" while SWEEPR offers 3, leaves `£224.97` & `(£6.25/mo)` hardcoded when currency switches, ends with a generic "peace of mind / Free Download / Get Pro Now" CTA, and suffers `9–29px` fixed-nav clipping)*
- **Pillar Grades:** Pillar A: **C+** | Pillar B: **B-** | Pillar C: **C** | Pillar D: **C+** | Pillar E: **C+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), **9px `.glass-nav` overlap** (`navHeight: 73px` vs `mainPaddingTop: 64px` overlapping `<article>`), `8` prose blocks `>75ch` (`max: 99ch`, `median: 65ch`), **visual heading inversion `h2=20px` vs `h3=30px`** (`line 535` `<h3 class="text-2xl md:text-3xl">` in Final CTA), `0` real contrast failures, `1 / 1` table fits (`782px`, `.edge-scroll-mask`), `2` lazy-unloaded images below fold.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), **13px `.glass-nav` overlap** (`77px` vs `64px`), `5` prose blocks `>75ch` (`max: 97ch`, `median: 64ch`), `h2=20px / h3=30px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), **29px `.glass-nav` overlap** (`77px` vs `48px` from `py-12`), `0` prose blocks `>75ch` (`max: 48ch`, `median: 36ch`), `h1=30px / h2=20px / h3=24px`, **`16` non-prose interactive targets `<24×24px`** (WCAG 2.5.8 fail: `#eeat-author-byline` `246`, `#direct-answer` `259`, table link `382`, `#417`, footer `582-594`), **`20` targets `<44×44px`** (includes `#alt-totalvpn-mesh` links `570-574` at `30px` tall), `1 / 1` table overflows parent (`602px` vs `292px`) cleanly wrapped in `.edge-scroll-mask` (`withoutMaskCount: 0`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** `#direct-answer` (`251–261`) with `~723 KB` (`740,112` bytes) Authenticode binary (`246, 275, 292`), Visual Break #1 (`desktop-home-light.webp` + `mobile-ui-connect.webp` `281–299`), Visual Break #2 (`tool-isp-throttling.webp` + 8-POP probe metrics `427–453`), Visual Break #3 (`desktop-wifi-radar.webp` + Honest Limitations `484–502`), and 3-year TotalVPN renewal truth table (`318–379`).
  - **Fails Swap Test (Commodity Copy):** Final CTA box (`534–548`: `"Secure your Wi-Fi in seconds today"`, `"Download SWEEPR VPN to scan your home Wi-Fi in under 30 seconds and keep your browsing private in one click."`, `"Free Download"`, `"Get Pro Now"`) and `"complete home Wi-Fi peace of mind"` (`401`) are interchangeable VPN template copy.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Strongest Proof-of-Work architecture in the cluster—3 distinct visual breaks (`281, 427, 484`), explicit `740,112 B` size (`246, 275, 292`), `65` ACR domains / `43` safelisted CDNs (`449`), and honest admission of `8` POPs, `3` direct seats, pre-launch iOS, and zero `iperf3` tunnel captures (`495–500`).
  - **Gaps:** Table competitor estimates (`TotalVPN ~£19–£29 -> £99–£119`, `NordVPN`, `Surfshark`, `ExpressVPN` at `342–375`) give one generic footnote (`381`: `"Published checkout & renewal terms disclosures verified Q4 2026"`) without per-competitor tier/currency caveats or links to `/vs/totalvpn`, `/vs/nordvpn`, etc. inside the table rows.
- **Mechanism Over Adjectives:** Strong in Visual Breaks (`fq_codel`, `TCPMSS 1340`, `UDP 51820/443`, `10.64.0.1` at `443, 288`), weak in `#1 SWEEPR VPN` (`401`) and Final CTA (`535–537`), which revert to generic `"1-click privacy"` and `"peace of mind"`.
- **Opinionated POV:** Refreshingly candid Honest Trade-Offs (`495–500`), explicitly acknowledging when NordVPN/Surfshark's 100+ locations win.
- **AI Clichés Detected:**
  - `"complete home Wi-Fi peace of mind"` (`line 401`) — textbook AI/SaaS cliché.
  - Generic Final CTA (`535–547`) `"Secure your Wi-Fi in seconds today"` / `"Free Download"` / `"Get Pro Now"`.
- **Cross-Page / Truth Inconsistencies:**
  1. **Self-Defeating Mullvad Device-Limit Critique (`line 465`):** Faults Mullvad because **`"it only covers 5 devices per account"`**, even though SWEEPR itself only covers **`3` simultaneous direct client seats** (`276, 411, 498`)! Calling 5 devices a drawback on a 3-device product destroys buyer credibility.
  2. **Partial Currency Hardcoding (`lines 253, 256, 274, 335, 337` vs `334, 382, 416`):** Lines `334, 382, 416` correctly bind `<span data-price="...">`, but `(£6.25/mo)` (`335`), `£74.99 × 3 = £224.97 flat` (`337`), `£224.97 (£74.99/yr × 3)` (`274`), `£74.99/yr` / `£1.99` / `£12.49/mo` (`253, 256`), and all competitor table rows (`343–373`) remain locked in GBP if a visitor switches currency via `pricing-config.js`!
  3. **Title `(2026)` & Heading Tag (`line 7`):** Contains `(2026)` in `<title>` (`54` ch) and `<h1>` (`244`) — held under `stabilization_freeze_gate` (`P2-1` `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]`).
  4. **Final CTA Heading Hierarchy Inversion (`line 535`):** Uses `<h3 class="text-2xl md:text-3xl...">` (`30px` at `1440px`) directly after `<h2>` (`20px` at `458, 472, 507, 521`), making `h3` 50% larger than `h2`.
  5. **`#langDropdownMenu` Redirects Off-Page (`lines 162–173`):** Selecting DE/FR/ES dumps the user onto `/de`, `/fr`, `/es` homepages (acceptable since `/alternatives/totalvpn` is EN-only, though lacks an explicit note).
  6. **Cache-Buster Drift (`lines 35, 43–45`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Pass** | `.rack-telemetry-bar` (`234`), `<h1>` (`243`), `#eeat-author-byline` (`246`), and `#direct-answer` (`251–261`, `45` words) put the core 0%-hike answer and CTAs above the fold—though `.glass-nav` clips the top `9–29px`. |
| **B2. Scannability** | **Needs Work** | Great table (`319`) and 3 visual breaks, but `8` prose blocks at `1440px` exceed `75ch` (`max: 99ch`), and `#alt-totalvpn-mesh` links (`570–574`) print full 75-char SEO titles inside tiny pills. |
| **B3. Plain Everyday Language** | **Needs Work** | Quick Summary & #1 SWEEPR are plain-spoken, but Visual Break #2 (`443–449`) drops `IXP RTT`, `fq_codel`, `TCPMSS 1340`, and `US-East Control-Plane Health Probe` with zero 1-line translation for TotalVPN switchers (who are often non-technical consumer AV buyers). |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Open 3-Year Cost Calculator"` (`311`) and `"Compare 3-Yr Savings →"` (`560`) are great; Final CTA `"Free Download"` (`541`) and `"Get Pro Now"` (`545`) plus `"View Pricing"` (`422`) are generic. |
| **B5. User Outcomes Over Features** | **Pass** | Consistently leads with renewal-hike savings, zero AV bloatware (`275, 291`), and Smart-TV screenshot blocking (`410`). |
| **B6. Progressive Disclosure** | **Pass** | Moves smoothly from `45`-word Direct Answer -> Quick Takeaways -> 3-Year Cost Table -> 5 Individual Reviews -> Honest Limitations -> Calculator `<aside>`. |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | Excellent `7-Day Email Notice` (`336, 381`) and `14-Day Money-Back Guarantee` (`258`), but misses Windows Authenticode/SmartScreen reassurance beside `Free Download` (`421, 541`) and omits `"£1.99 1st mo, then £12.49/mo"` beside `"Get Pro Now"` (`545`). |
| **B8. Consistent Voice / Tone** | **Needs Work** | Calm engineering register throughout, broken by `"complete home Wi-Fi peace of mind"` (`401`) and `"5 devices"` hypocrisy (`465`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Direct `"If you are switching..."`, `"your home Wi-Fi"` (`253, 316, 401, 556`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats the same SWEEPR pitch across `#direct-answer` (`253`), Quick Summary (`267`), `#1 SWEEPR` (`401`), Final CTA (`535–547`), and `<aside>` (`549–564`); Visual Break #1 (`292`) and #3 (`499`) both repeat the iOS `.conf`/`.mobileconfig` note. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:** High-craft layout (`0` contrast failures, masked table `318`, sharp `.webp` product proofs). However:
  1. **`<main class="... py-12 md:py-16">` (`232`)** causes `.glass-nav` (`style.css:119`) to clip `<article>` by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
  2. **Visual Sizing Inversion (`line 535`):** Final CTA `<h3 class="text-2xl md:text-3xl">` renders at `30px` on desktop while `<h2>` review titles render at `20px` (`h2=20px / h3=30px` in M2 telemetry).
  3. **Prose Width & Tap Targets:** `8` prose blocks `>75ch` at `1440px` (`max: 99ch`) and `5` at `768px` (`max: 97ch`); `16` mobile targets `<24px` / `20` `<44px` (`246, 259, 310, 382, 417, 570–574, 582–594`).

### Mandatory "What to Delete / Cut" List
1. **Delete `"it only covers 5 devices per account"` from Mullvad trade-off (`line 465`)** — replace with an honest differentiator (e.g., no 30s home Wi-Fi scanner, no Smart-TV ACR blocker, no UK/London-tuned consumer onboarding) so SWEEPR's `3`-device limit isn't exposed as worse than Mullvad's `5`.
2. **Delete `"and complete home Wi-Fi peace of mind"` AI cliché (`line 401`)** — replace with concrete mechanism (`"with a 30-second LAN device audit and 65-domain Smart-TV ad-tracker shield"`).
3. **Delete generic Final CTA dark box (`lines 534–548`) OR differentiate it completely from `<aside>` (`549–564`)** — having a generic `"Secure your Wi-Fi in seconds today / Free Download / Get Pro Now"` dark card directly above the intent-matched `<aside data-journey-intent="renewal_comparison">` creates back-to-back redundant exit boxes; if kept, upgrade `<h3>` (`535`) to `<h2>` (`text-2xl`) and rewrite copy specifically for TotalVPN switchers.
4. **Cut verbose full-SEO-title text inside `#alt-totalvpn-mesh` pills (`lines 570–574`)** — shorten pill labels (e.g. `"SWEEPR vs TotalVPN"`, `"Smart-TV ACR Checker"`) and raise padding to `py-2.5 px-3.5 min-h-[44px]` so mobile taps pass Fitts's Law (`30px` -> `>=44px`).
5. **Delete `py-12 md:py-16` (`line 232`)** -> `pt-28 pb-16`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Strong visual breaks (`281, 427, 484`), but `9–29px` fixed-nav clipping (`232`) and `h3 > h2` sizing (`535`) undermine polish. |
| | Common Region | **Pass** | `.rack-card`, `#direct-answer`, review cards (`389–530`), and `<aside>` (`549`) bound groups cleanly. |
| | Proximity | **Pass** | Summary metrics (`273–277`), pros/pricing (`403–419`), and honest trade-offs (`495–500`) sit near their claims. |
| | Prägnanz | **Pass** | Clean numbered 1–5 ranking with masked comparison table (`318`). |
| | Similarity | **Pass** | Consistent emerald primary vs ghost/white secondary buttons. |
| | Uniform Connectedness | **Pass** | Table row highlight (`332`) and figure captions (`296, 437, 491`) link proof to claims. |
| | Von Restorff Effect | **Needs Work** | Final CTA (`534–548`) sits directly above `<aside>` (`549–564`), splitting post-article focal emphasis. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `#direct-answer` has 4 links/buttons (`255–259`), followed by Quick Summary, Table, Final CTA (`534`), `<aside>` (`549`), and 5 long-text pills (`567–576`). |
| | Chunking | **Needs Work** | `8` prose blocks exceed `75ch` at `1440px` (`max: 99ch`, e.g., `267, 401`), and `443` packs 8 POP latencies into one dense paragraph. |
| | Cognitive Bias | **Fail** | Criticizing Mullvad for `"only 5 devices"` (`465`) when SWEEPR offers `3` triggers backfire/credibility bias. |
| | Cognitive Load | **Needs Work** | Unexplained `fq_codel`, `TCPMSS 1340`, `IXP RTT` (`443`) + mixed hardcoded GBP (`274, 335, 337`) alongside `data-price` spans (`334, 416`). |
| | Flow | **Pass** | Logical bottom-of-funnel progression from 3-yr cost table -> #1 pick -> trade-offs -> calculator bridge (`560`). |
| | Goal-Gradient | **Pass** | Numbered 1–5 review progression with clear switching action (`560` calculator). |
| | Hick's Law | **Needs Work** | Back-to-back Final CTA (`540–546`) and `<aside>` (`560–561`) offer 4 competing CTAs at the bottom of `<article>`. |
| | Mental Model | **Needs Work** | `"1. SWEEPR VPN"` ranks #1 on its own domain (expected, given `#eeat-author-byline` + Honest Limitations), yet `465` breaks user comparison logic on device limits. |
| | Miller's Law | **Pass** | Top 5 alternatives (`389–530`) and 3 summary metrics (`273–277`) fit `7±2`. |
| | Peak-End Rule | **Needs Work** | Strong mid-page proof (`427–502`) ends weakly on generic `"Secure your Wi-Fi in seconds today"` (`535`) + redundant `<aside>`. |
| | Selective Attention | **Needs Work** | `.rack-telemetry-bar` (`234`) is clipped `9–29px` by `.glass-nav`. |
| | Serial Position | **Pass** | Strongest proof (`#direct-answer`, Renewal Table, `#1 SWEEPR`) sits first; Honest Trade-Offs sit prominently mid-article (`484`). |
| | Working Memory | **Needs Work** | Readers switching currency must mentally convert hardcoded `£224.97` (`274, 337`), `£6.25/mo` (`335`), and `£74.99/yr` (`253`) against `data-price` cells (`334, 416`). |
| | Zeigarnik Effect | **Pass** | `"Compare 3-Yr Savings →"` (`560`) invites TotalVPN users to check their exact renewal bill on `/tools/vpn-renewal-price-checker`. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Fast static HTML + `speculationrules` (`601–635`) + `aspect-ratio` `.lazy-frame` placeholders (`283, 287, 434, 488`) prevent CLS. |
| | Fitts's Law | **Fail** | `16` mobile targets `<24px` and `20` `<44px` (`246, 259, 310, 382, 417, 570–574` at `30px`h, footer `582–594`). |
| | Jakob's Law | **Pass** | Standard numbered listicle + comparison table + sticky nav conventions. |
| | Occam's Razor | **Needs Work** | Final CTA (`534–548`) and `<aside>` (`549–564`) duplicate conversion functions vertically. |
| | Paradox of the Active User | **Pass** | `#direct-answer` (`251–261`) and Renewal Table (`318`) serve scanners immediately without forcing full reading. |
| | Pareto Principle | **Pass** | 3-year Total Cost table (`318–379`) addresses the #1 reason people leave TotalVPN (Year-2 price hikes + TotalAV bloat). |
| | Parkinson's Law | **Pass** | Focused 5-alternative scope (`637` lines with rich proof) avoids 20-provider padding. |
| | Postel's Law | **Needs Work** | `pricing-config.js` currency switching leaves half the GBP figures unconverted (`253, 274, 335, 337`). |
| | Tesler's Law | **Pass** | Honest Limitations (`495–500`) openly explain `8` POPs, `3` seats + router `.conf`, and pre-launch iOS instead of hiding trade-offs. |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | `"Get Pro Now"` (`545`) gives zero price, plan term, or refund hint before `/order?plan=annual`; `#alt-totalvpn-mesh` pills (`570–574`) are overlong. |
| | Visibility of System Status | **Needs Work** | `#mobileNavDrawer` desktop `display: block` resize leak (`nav.js:530`); currency switcher updates `334, 382, 416` but silently leaves `274, 335, 337` in GBP. |
| | Error Prevention | **Pass** | Discloses 7-day email renewal notice (`336, 381`), `14-day money-back guarantee` (`258`), and iOS pre-launch status (`292, 499`). |
| | Fogg Behavior Model | **Needs Work** | High motivation (avoiding TotalVPN `+240–310%` hikes) and clear `/tools/vpn-renewal-price-checker` prompt (`560`), slightly dampened by generic Final CTA (`535–547`) and device-limit contradiction (`465`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 (Evaluation / Switching)** -> **Stage 2 (Trial/Annual Checkout)** (`/order?plan=annual` `256, 544`, `/order?plan=monthly&offer=intro` `382`, `/tools/vpn-renewal-price-checker` `310, 560`).
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Immediate `#direct-answer` + renewal math (`253, 319`) + 1-click jump to 3-Year Cost Calculator (`560`) or `/download` (`~723 KB` Windows).
  - *Self-Serve to Support Handoffs:* Links `/faq`, `/ai-info`, `/privacy`, `/refund`, `/terms` in footer (`590–594`), and `/warrant-canary` in byline (`246`), though omits `/support` from footer (`580–595`, only in `#mobileNavDrawer` `225`) and omits a TotalVPN cancellation/switch checklist.
  - *Lifecycle Messaging Alignment:* Aligns on `0% Year-2 hike`, `7-day email notice`, `14-day refund`, `3 devices + router`, `iOS pre-launch`, and `Microsoft Store` (`XPFPBXXLLG7604` missing here, though `Google Play` `com.sweepr.vpn` is at `257`). Fails partial currency alignment (`253, 274, 335, 337` hardcoded GBP) and Mullvad device-limit comparison (`465`).
  - *Involuntary Churn Prevention:* N/A on acquisition comparison; sets accurate 7-day pre-renewal notice expectation (`336, 381`).
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, masked table at `390px` (`602px` vs `292px`), `aspect-ratio` `.lazy-frame` containers (`283, 287, 434, 488`). Fails **`.glass-nav` overlap (`9/13/29px`)**, desktop/tablet prose `>75ch` (`8`/`5` blocks), mobile tap targets (`16 <24px`, `20 <44px`), `h3 > h2` sizing (`535`), and `#mobileNavDrawer` resize leak (`nav.js:530`).
- **Privacy / Legal Irony Check:** `gtag.js` (`47–53`) bot-gated (`nav.js:18-48`) and disclosed in `/privacy`; canonical entity `SWEEPR VPN (UK Sole Trader)` (`33, 246, 599`); zero unconsented ad pixels or founder personal names.
- **OS / Desktop Edge States:** `nav.js:598-750` adapts `/download` (`255, 421, 540, 561`) per OS; Honest Limitations (`499`) discloses iOS pre-launch; `#direct-answer` (`257`) displays Google Play CTA cleanly.
- **CWV / SEO / OG / WCAG 2.2 AA:** `<title>` `54` ch (`<=60` PASS, contains `(2026)` held in `stabilization_freeze_gate`); `<meta desc>` `153` ch (`<=160` PASS); `#direct-answer` `45` words (`40–60` PASS); `TechArticle` + `ItemList` + `BreadcrumbList` (`33`, zero FAQPage/HowTo PASS); `og-vs.png` (`22`, PASS); `speculationrules` (`601–635`, PASS). Fails WCAG 2.5.8 (`16` targets `<24px`), heading size order (`h3` 30px > `h2` 20px), and stale cache-busters (`35, 43–45`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Mullvad Device-Limit Irony (`line 465`)
- **Before (`website/alternatives-totalvpn.html:465`):**
  > `The trade-off: Its interface is built for technical users, it only covers 5 devices per account, and it does not include a home Wi-Fi device scanner or Smart-TV spy blocker.`
- **Round 1 Critique (Editorial Critic):** Fails Pillar A & Pillar D Cognitive Bias: SWEEPR VPN protects `3` simultaneous client seats (`276, 411, 498`), so criticizing Mullvad for `"only 5 devices"` directly undermines SWEEPR's own credibility.
- **Round 2 Draft & Critique:** Remove the `"only 5 devices"` jab; state Mullvad's factual `5-device cap` neutrally (or focus on the actual trade-offs: no 1-click consumer Wi-Fi scanner, no Smart-TV ACR blocklist, and no discounted annual/6-month billing vs €5/mo flat).
- **Round 3 Critique:** Verify factual accuracy and neutral tone consistent with Honest Limitations (`495–500`).
- **A-Grade Final Iterated Rewrite:**
  > `The trade-off: Built primarily for technical users (no 30-second home Wi-Fi device scanner, no Smart-TV ACR telemetry shield, and no router setup wizard), though its 5-device flat monthly model remains solid if you only need a bare-bones tunnel.`

### Item 2 — AI Cliché in #1 SWEEPR Review (`line 401`)
- **Before (`website/alternatives-totalvpn.html:401`):**
  > `SWEEPR VPN was designed for people who want fast, 1-click privacy and complete home Wi-Fi peace of mind without confusing menus or surprise renewal bills. It opens in seconds, stops your internet provider from slowing down your evening streaming, and scans your home Wi-Fi in 30 seconds to show every connected device.`
- **Round 1 Critique:** Fails Pillar A (`"complete home Wi-Fi peace of mind"` AI cliché) and Pillar B2 (`99ch` prose measure at `1440px` / `97ch` at `768px`).
- **Round 2 Draft & Critique:** Replace `"peace of mind"` with concrete mechanisms (`~723 KB` Windows installer, `10.64.0.1` ACR blocking, `30-second` ARP/OUI scan) and tighten into shorter scannable sentences.
- **Round 3 Critique:** Pass Competitor Swap Test (TotalVPN, NordVPN, Surfshark cannot paste this unchanged).
- **A-Grade Final Iterated Rewrite:**
  > `Built to replace bloated ~250 MB+ antivirus-VPN suites, SWEEPR VPN installs in ~723 KB on Windows, connects to 10 Gbps WireGuard in one click, and bills a flat £74.99/yr forever. In 30 seconds, its local scanner lists every phone, camera, and Smart TV on your Wi-Fi while blocking 65 ACR tracking domains.`

### Item 3 — Generic Final CTA Box (`lines 535–547`) — Fails Swap Test + `h3 > h2` Inversion
- **Before (`website/alternatives-totalvpn.html:535-547`):**
  > `<h3 class="text-2xl md:text-3xl font-bold mb-4">Secure your Wi-Fi in seconds today</h3>`
  > `Download SWEEPR VPN to scan your home Wi-Fi in under 30 seconds and keep your browsing private in one click.`
  > Buttons: `Free Download` | `Get Pro Now`
- **Round 1 Critique:** Fails Pillar A Competitor Swap Test, Pillar C (`<h3>` renders larger than `<h2>` review headings), and Pillar B4/B7 (`"Free Download"` and `"Get Pro Now"` lack specificity and price/guarantee context).
- **Round 2 Draft & Critique:** Change `<h3>` to `<h2>` (`text-xl md:text-2xl`), tailor copy specifically to TotalVPN switchers avoiding Year-2 spikes + TotalAV bloat, and bind specific action labels (`"Download ~723 KB Windows Client"` | `"Lock £74.99/yr Flat Pro"` + `14-day refund` microcopy).
- **Round 3 Critique:** Check redundancy against `<aside>` (`549–564`); make this CTA handle direct Download/Pro conversion while `<aside>` focuses on the 3-Year Cost Calculator (`560`).
- **A-Grade Final Iterated Rewrite:**
  > **Heading (`<h2>`):** `Leave TotalVPN's Year-2 Price Jump and AV Bloat Behind`
  > **Subcopy:** `Run a free 30-second local Wi-Fi scan (~723 KB Windows, ~7.6 MB macOS) or lock £74.99/yr flat WireGuard across 3 devices and your router—with a 7-day pre-renewal email and 14-day refund.`
  > **Buttons:** `Download Clean Client (~723 KB)` | `Lock £74.99/yr Flat Pro`

### Item 4 — Hardcoded GBP Table & Summary Cost Figures (`lines 253, 274, 335, 337`)
- **Before (`website/alternatives-totalvpn.html:335, 337`):**
  > `<span data-price="annualStr">£74.99</span>/yr (£6.25/mo)` | `£74.99 × 3 = £224.97 flat`
- **Round 1 Critique:** Fails Pillar E & D Working Memory: switching currency updates `334` and `335` part 1 (`$95.99/yr`), leaving `(£6.25/mo)` and `£224.97` stuck in GBP.
- **Round 2 Draft & Critique:** Replace hardcoded `(£6.25/mo)` with `<span data-price="annualPerMonthStr">£6.25</span>/mo` and add a `data-price-mult="3"` / computed 3-year total hook (or clear `"3 × annual rate"` dynamic formatting) plus `data-price` spans in `253, 256, 274`.
- **Round 3 Critique:** Confirm `annualPerMonthStr` already exists in `pricing-config.js:150`!
- **A-Grade Final Iterated Rewrite:**
  > `<span data-price="annualStr">£74.99</span>/yr (<span data-price="annualPerMonthStr">£6.25</span>/mo)` | `<span data-price="annualStr">£74.99</span> &times; 3 = <span data-price="threeYearAnnualStr">£224.97</span> flat` *(with `threeYearAnnualStr` added to `pricing-config.js:148`)*

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate (P2-1)]` — Removing `(2026)` from `<title>` (`line 7`) and `<h1>` (`line 244`) is explicitly held under the `P2-1` Stabilization Freeze Gate until GSC indexed > `47/94`.
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Editing `#direct-answer` (`line 253`) to add `<span data-price="...">` currency bindings must keep `40–60` words (`45` words currently) and `<25%/<30%` 5-gram Dice overlap.
- `[TRIBUNAL_CANDIDATE: #203]` — Shortening anchor text inside `#alt-totalvpn-mesh` (`570–574`) while keeping all `5` target URLs preserves internal link equity (`avg ~20.7 inlinks`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** Replace `py-12 md:py-16` with `pt-28 pb-16` on `<main>` (`website/alternatives-totalvpn.html:232`) to eliminate the `9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`) fixed `.glass-nav` overlap (`style.css:119`).
2. **[P0 | Effort: Low | Impact: High]** Remove the self-defeating `"it only covers 5 devices per account"` critique of Mullvad (`website/alternatives-totalvpn.html:465`), cut `"complete home Wi-Fi peace of mind"` (`401`), and fix Final CTA `<h3 class="text-2xl md:text-3xl">` -> `<h2>` (`535`) with specific TotalVPN-switcher copy (`535–547`).
3. **[P1 | Effort: Low | Impact: High]** Bind `data-price="annualPerMonthStr"` (`335`), `data-price="annualStr"` / `introStr` / `monthlyStr` (`253, 256, 274`), and add `threeYearAnnualStr` to `website/pricing-config.js:148` so `3-Year Total Cost` (`274, 337`) scales cleanly on currency switch (plus note `"GBP estimates converted for comparison"` on competitor rows `343–373`).
4. **[P1 | Effort: Low | Impact: Med]** Enlarge `16` mobile tap targets `<24px` (`246, 259, 310, 382, 417, 570–574, 582–594`) to `min-h-[44px] inline-flex items-center` (raising `#alt-totalvpn-mesh` pills from `30px` to `44px`+ with concise labels) to pass WCAG 2.5.8 and Fitts's Law.
5. **[P1 | Effort: Low | Impact: Med]** Constrain desktop/tablet prose paragraphs to `max-w-prose` (`8` blocks `>75ch` at `1440px`, max `99ch`; `5` at `768px`, max `97ch`), fix `#mobileNavDrawer` resize leak (`nav.js:530`), and update stale cache-busters (`35, 43–45`) to `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
6. **[P2 | Effort: Low | Impact: Low]** Add a `/support` link to footer (`580–595`), add 1-line plain-English glosses for `fq_codel`/`TCPMSS` (`443`), and schedule `(2026)` title cleanup post-freeze `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]`.
