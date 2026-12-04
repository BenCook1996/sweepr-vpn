# Audit Report: `vs--ipvanish` (`/vs/ipvanish`)

## 1. Header Metadata

- **Slug:** `vs--ipvanish`
- **URL Route:** `/vs/ipvanish` (`https://sweeprvpn.com/vs/ipvanish`)
- **File Path:** `website/vs/ipvanish.html` (`455` lines)
- **Category:** `landing-seo`
- **Template Architecture:** `tailwind+style.css` (`tailwind.min.css?v=fbbf784c`, stale `style.css?v=a5eea768` vs disk `a9a7265c`, stale `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, stale `nav.js?v=e9ff01fc` vs disk `91af9eb5`, `#currencySelectorMount` at line `122`)
- **Overall Grade:** **C** (Strict Rubric: *Functional but Generic / Moderate Friction* — clean emerald Tailwind styling, zero self-contradictions or fabricated throughput numbers, and accurate Ziff Davis / SugarSync / `£224.97` 3-year math, pulled down by fixed `.glass-nav` overlap `9/13/29px`, AI cliché `"effortlessly"` at `line 286`, mixed-currency `[data-price]` vs `26` hardcoded `£` strings, `#currencySelectorMount` redirect trap, unmasked `390px` table overflow `383/340px`, dark-banner `btn btn-big` / `<h3>` issues, and `#mobileNavDrawer` desktop leak)
- **Pillar Grades:** `A: C` | `B: C` | `C: C` | `D: C` | `E: C`
- **Viewport Status (Live M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **`1440×900` (Desktop):** `HTTP 200`, `scrollWidth: 1425px` (`overflowPx: -15`), `.glass-nav` **fixed** (`73px` tall, `<main>` `padding-top: 64px` -> **`overlapPx: 9px`** on `<article>`), `maxCharsPerLine: 107ch` (`median: 90ch`, `9` prose blocks `>75ch`), `realFailureCount: 0`, `tapTargets <24px: 12` / `<44px: 13`, `table: 846/846px` (`withoutMaskCount: 1`).
  - **`768×1024` (Tablet):** `HTTP 200`, `scrollWidth: 753px` (`overflowPx: -15`), `.glass-nav` **fixed** (`77px` tall, `<main>` `padding-top: 64px` -> **`overlapPx: 13px`** on `<article>`), `maxCharsPerLine: 83ch` (`median: 72ch`, `5` prose blocks `>75ch`), `realFailureCount: 0`, `tapTargets <24px: 12` / `<44px: 13`, `table: 703/703px` (`withoutMaskCount: 1`).
  - **`390×844` (Mobile):** `HTTP 200`, `scrollWidth: 390px` (`overflowPx: 0`), `.glass-nav` **fixed** (`77px` tall, `<main>` `padding-top: 48px` from `py-12` at line `178` -> **`overlapPx: 29px`** on `<article>`), `maxCharsPerLine: 44ch` (`median: 35ch`, `0` blocks `>75ch`), `realFailureCount: 0`, `tapTargets <24px: 12` (`Verified via Cryptographic Warrant Canary` `16px` at `188`, `Test IPVanish for WebRTC & IPv6 Exposure` `254.2×16px` at `197`, `Run Throttling Benchmark →` `163.2×16px` at `222`, `8` footer links `20px` at `406-414` + `Google Preferred Sources` `20px` at `414`) / `<44px: 13` (includes `a.flex.items-center` brand `177.3×40px` at `60`), `table` (`lines 232-233`): **`383px` vs `340px`** parent (`overflowsParent: true`, `hasOverflowClass: true`, `hasEdgeScrollMask: false` in static HTML, `withoutMaskCount: 1`).
  - **Interactive State Bugs (M2):** `#mobileNavDrawer` resize from `390px` to `1440px` leaves `body.style.overflow = "hidden"` and `drawer.style.display = "block"` (`nav.js:530`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:**
  - **Passes on Competitor Framing:** Accurately targets IPVanish's `Ziff Davis` (formerly `J2 Global`) US corporate ownership (`183, 195, 245, 280`), `2016` pre-acquisition logging history (`280`), `SugarSync` cloud storage and `VIPRE` antivirus upsells (`183, 190, 212, 250, 285`), `~105 MB` client (`195, 250, 285`), `OpenVPN/IKEv2` legacy weight (`255, 285`), and `$109–$129/yr (~£95/yr)` Year-2 renewal spike (`8, 190, 212, 260, 290`).
  - **Fails on Redundant Takeaway & Generic Sections:** `Bottom Line` (`206-226`) duplicates `<dl>` (`200-204`) and `Sections 2–3` (`284-292`), repeating the standard SWEEPR bullet points (`~723 KB`, `tmpfs /run/sweepr`, `UDP 443`, `+£14.99/yr`).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Correctly computes 3-year flat ownership (`£224.97` at `202` = `3 × £74.99`), `tmpfs /run/sweepr, 8h TTL` (`281`), zero client analytics (`281`), and `~723 KB Win / ~7.6 MB Mac` (`286`).
  - **Gaps:** Zero Windows `.exe` SHA-256 checksum (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), zero live `/api/proof/live-stats` POP telemetry, zero Google Play (`com.sweepr.vpn`) / Microsoft Store (`XPFPBXXLLG7604`) links, and zero concrete comparison showing IPVanish's Year-1 vs Year-2+ cumulative 3-year price curve alongside `£224.97`.
- **Mechanism Over Adjectives:** Good technical contrast on OpenVPN's TLS context switching draining laptop batteries vs kernel ChaCha20 WireGuard (`285-286`), though `"Five-Eyes"` (`245`), `"OpenVPN's TLS context switching"` (`285`), `"restrictive hospitality or university NATs"` (`286`), `"tmpfs"` (`281`), and `"ARP/mDNS/OUI"` (`264`) go unglossed for general buyers.
- **Opinionated POV:** Fair and measured on IPVanish's 2016 history (`"While IPVanish now publishes independent audit assurances..."` at `280`), avoiding cheap smear tactics while keeping the corporate-lineage critique sharp.
- **AI Clichés & Formatting Tells:** Explicit AI adverb cliché **`"effortlessly"`** at `line 286` (`"clear restrictive hospitality or university NATs effortlessly"`), `2` em-dashes (`23, 33`), corner ribbon (`US Corporate & Bundle Review` at `207-209`), and repetitive takeaway card (`206-226`).
- **Cross-Page & Product Truth Inconsistencies:**
  1. **Mixed-Currency Bug (`lines 220, 259, 316` vs `26` hardcoded `£` strings):** `6` `[data-price]` tags update dynamically (`pricing-config.js:393`), while `26` GBP strings remain hardcoded (`195, 202, 212, 290, 291, 394`, etc.).
  2. **Device Count Precision (`line 269` vs `270`):** Accurately notes SWEEPR's `3 direct endpoints + unlimited hardware behind router .conf` (`269`) vs IPVanish's `Unlimited client logins sharing mixed-load servers` (`270`), though lacks guidance on why `3` native seats + router `.conf` works for most households unless they share logins across >3 mobile devices away from home.
  3. **JSON-LD `iOS` Pre-Launch Nuance (`line 33`):** Lists `iOS` in `operatingSystem` without noting native Apple App Store is pre-launch (`#220/#240`).
  4. **Canonical Truth Verified:** `~723 KB Win / ~7.6 MB Mac` (`286`), `£74.99/yr`, `£48.99/6mo`, `£1.99` intro (`259, 290`), `+£14.99/yr` (`291`), `tmpfs /run/sweepr 8h TTL` (`281`), `SWEEPR VPN (UK Sole Trader)` (`33, 201, 244, 404`). Zero AmneziaWG/TCP 443/live Monero/streaming-bypass claims.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Verdict | Page-Specific Evidence (`website/vs/ipvanish.html`) |
|---|---|---|
| **B1. Front-Load Information (Inverted Pyramid & F-Pattern)** | **Needs Work** | `#direct-answer` (`193-199`) and `<dl>` (`200-204`) establish core facts early, then `Bottom Line` (`206-226`) stalls before the comparison matrix (`233`). |
| **B2. Scannability** | **Needs Work** | Matrix (`233-273`) and Related cards (`338-379`) scan well, but `9` prose blocks exceed `75ch` (`max 107ch`, `median 90ch`) at `1440px`, and sections `1–3` (`278-292`) have zero bullets. |
| **B3. Plain Everyday Language for Networking Jargon** | **Fail** | Uses `Five-Eyes` (`245`), `TLS context switching` (`285`), `university NATs` (`286`), `ARP/mDNS/OUI` (`264`), `tmpfs` (`281`), and `ACR` (`203, 264, 291, 304`) with zero plain-English glosses. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Try Free 30s Wi-Fi Discovery"` (`216`) and `"Check IPVanish Renewal →"` (`393`) are specific; `"Activate Pro Flat Rate →"` (`324`) and `"See All 7 Currencies"` (`394`) lack price/tier specifics. |
| **B5. User Outcomes Over Features** | **Needs Work** | Good outcome framing in `Section 2` (`"drains laptop batteries far faster"` at `285`) and `FAQ 1` (`"without paying extra for cloud backup upsells"` at `300`), diluted by `"ARP/mDNS/OUI subnet map"` (`264`) and `"volatile tmpfs peer state"` (`195`). |
| **B6. Progressive Disclosure** | **Needs Work** | Flat stack of `#direct-answer` + `<dl>` + `Bottom Line` + `Matrix` + `3` sections + `3` FAQs + dark CTA + `10` related cards + `<aside>`; misses interactive/expandable 3-year math detail. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | No Authenticode/SmartScreen reassurance or SHA-256 hash near `/download` (`215, 319`); mentions `1-Click Portal Cancel` (`308, 330`) well, but lacks reassurance on migrating off IPVanish's `Unlimited` device logins (`270`) onto `3 seats + router .conf` (`269`). |
| **B8. Consistent Voice & Context-Adapted Tone** | **Needs Work** | Fair and engineering-led overall, slipped up by `"effortlessly"` AI hype (`286`), `"See All 7 Currencies"` (`394` on a page with `26` hardcoded `£` strings), and `2016` history mixed with SugarSync pricing. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `Section 3` (`290-291`) and `Bottom Line` (`212`) talk mostly in third person (`"IPVanish sits..."`, `"SWEEPR cuts..."`), whereas FAQ (`299-308`) and `<aside>` (`390`) engage `"you/your"`. |
| **B10. Eliminate Redundancy** | **Fail** | `Bottom Line` (`206-226`) repeats `<dl>` (`200-204`) and `Sections 2–3` (`284-292`) verbatim (`Ziff Davis`, `SugarSync`, `OpenVPN/IKEv2`, `$109–$129/yr`, `~723 KB`, `£74.99/yr`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Moderate. Matrix (`233-273`) and 10-card Related grid (`338-379`) are clean and consistent in `emerald-*` (no red/blue/cyan brand drift unlike `expressvpn`/`nordvpn`/`surfshark`!). However, `Bottom Line` (`206-226`) and its corner ribbon (`207-209`) repeat surrounding text without adding new data.
- **AI Template Tells & Visual Craft:**
  - **Fixed `.glass-nav` Overlap (M2 Critical):** `style.css:119` (`position: fixed`) clips `<article>` (`line 178` `py-12`) by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
  - **Dark Banner Secondary CTA Override (`line 323`):** `class="btn btn-big"` renders `--bg-subtle` off-white (`style.css:261-263`) against dark gray gradient (`313`).
  - **Dark Banner Heading Hierarchy (`line 314`):** Uses `<h3>` instead of `<h2>` for a standalone top-level banner.
  - **Unmasked `390px` Table Overflow (`lines 232-233`):** **`383px` vs `340px`** parent (`+43px` overflow — widest Tailwind table among our 3 Tailwind pages!) without static `.edge-scroll-mask`.
  - **Desktop Prose Width (`1440×900`):** `9` prose blocks `>75ch` (`max: 107ch`, `median: 90ch`).
  - **Small Mobile Tap Targets (`390×844`):** `12` `<24px` (`188, 197, 222, 406-414`), `13` `<44px` (`60` brand logo `177.3×40px`).
  - **Stale Asset Hashes (`lines 39-43`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
  - **`#mobileNavDrawer` Desktop Leak (`nav.js:530`):** Resizing open drawer from `390px` to `1440px` leaves `display: block` and `overflow: hidden` active on desktop.

### Mandatory "What to Delete / Cut" List
1. **Delete `"effortlessly"` (`line 286`):** Pure AI fluff word inside a technical sentence about NAT traversal.
2. **Delete or collapse `Bottom Line` duplicate paragraph (`lines 206-226`) & corner ribbon (`lines 207-209`):** `line 212` repeats `<dl>` (`200-204`) and `Sections 2–3` (`284-292`); keep only a compact decision rule or merge CTAs cleanly.
3. **Cut `"All 7 Currencies"` claim on `<aside>` (`line 394` `"See All 7 Currencies"`) unless `[data-price]` covers all GBP strings on the page:** Otherwise it highlights that the page itself fails to localize `26` hardcoded `£` amounts.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | UI/UX Law | Verdict | Page-Specific Evidence |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Needs Work** | Consistent emerald palette looks trustworthy, marred by `.glass-nav` clipping (`9/13/29px`), off-white `btn btn-big` (`323`), and `#mobileNavDrawer` desktop leak (`nav.js:530`). |
| | 2 | Common Region | **Pass** | Rounded white cards (`206, 228, 278, 295`), `#direct-answer` (`193`), and `<aside>` (`382`) organize content clearly. |
| | 3 | Proximity | **Needs Work** | Footer links (`406-414`) sit at `20px` height; `ml-auto` link (`222`) sits isolated on the right of `Bottom Line` at `16px` height. |
| | 4 | Law of Prägnanz | **Needs Work** | Stacking `#direct-answer`, `<dl>`, and `Bottom Line` creates 3 overlapping summary containers before the matrix. |
| | 5 | Similarity | **Pass** | Consistent `emerald-700`/`emerald-50` styling across hero badge, SWEEPR column (`237-269`), Related cards (`339-378`), and `<aside>` (`382`). |
| | 6 | Uniform Connectedness | **Pass** | Table (`233-273`) and `<dl>` (`200-204`) link columns and criteria smoothly. |
| | 7 | Von Restorff Effect | **Needs Work** | Corner ribbon (`207-209`) competes with primary button (`215`); off-white `btn btn-big` (`323`) draws disproportionate contrast against dark gradient (`313`). |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Needs Work** | `10` related cards (`338-379`) + `9` footer links (`406-414`) + `3` buttons in `Bottom Line` (`215, 219, 222`). |
| | 9 | Chunking | **Needs Work** | Body paragraphs (`278-292`) span up to `107ch` (`median 90ch`) with zero bullet points. |
| | 10 | Cognitive Bias (Anchoring/Loss Aversion) | **Pass** | Effective anchor on `£224.97` 3-year flat cost (`202`) vs IPVanish `$109–$129/yr (~£95/yr)` Year-2+ escalation (`260, 290`). |
| | 11 | Cognitive Load | **Needs Work** | Unexplained `Five-Eyes`, `TLS context switching`, `university NATs`, `tmpfs`, `ARP/mDNS/OUI` (`245, 264, 281, 285-286`), plus `26` hardcoded `£` figures next to `6` localized `[data-price]` spans. |
| | 12 | Flow | **Needs Work** | `#currencySelectorMount` (`122`) redirects `DE/FR/ES` visitors away to `/de|/fr|/es` homepage (`pricing-config.js:202`). |
| | 13 | Goal-Gradient Effect | **Pass** | Clean progression from `#direct-answer` leak test -> matrix -> `/download` or `/order?plan=annual` (`219, 323`) with `sessionStorage` pre-select. |
| | 14 | Hick's Law | **Needs Work** | `3` competing links inside `Bottom Line` (`215, 219, 222`) + `10` related cards (`338-379`) add unnecessary choice friction. |
| | 15 | Mental Model | **Needs Work** | `#currencySelectorMount` (`122`) looks like a currency switcher ID (`currencySelectorMount`) yet renders a language switcher (`EN/DE/FR/ES`) that leaves the page (`pricing-config.js:202`), while `<aside>` (`394`) separately links `/pricing` as `"See All 7 Currencies"`. |
| | 16 | Miller's Law | **Needs Work** | `10` related cards (`338-379`) and `9` footer links (`406-414`) exceed `7±2` chunks. |
| | 17 | Peak-End Rule | **Pass** | `<aside>` (`382-397`) provides a crisp close (`Check IPVanish Renewal →` + `See All 7 Currencies`). |
| | 18 | Selective Attention | **Needs Work** | `.glass-nav` overlap (`9/13/29px`) clips top of `<article>` badge (`182`); `Bottom Line` corner ribbon (`207`) pulls focus from the CTA. |
| | 19 | Serial Position Effect | **Pass** | Strong `#direct-answer` (`193-199`) and `<aside>` (`382-397`). |
| | 20 | Working Memory | **Needs Work** | Mixed currency (`6` `[data-price]` vs `26` hardcoded `£`) forces international buyers to convert `£224.97`, `£74.99`, `+£14.99` manually. |
| | 21 | Zeigarnik Effect | **Pass** | `#direct-answer` (`197`) and `<aside>` (`389-393`) create clear diagnostic open loops (`Test IPVanish for WebRTC`, `Audit IPVanish Year-2 Renewal Bills`). |
| **System & Design Principles (9)** | 22 | Doherty Threshold (`<400ms`) | **Pass** | Static Tailwind + `style.css` + `speculationrules` (`419-453`) renders rapidly. |
| | 23 | Fitts's Law | **Fail** | `390px`: `12` targets `<24px` (`188, 197, 222, 406-414`), `13` `<44px` (`60` brand logo `40px`). |
| | 24 | Jakob's Law | **Pass** | Standard SaaS light-mode navigation, comparison table, FAQ, and dark CTA banner layout. |
| | 25 | Occam's Razor | **Needs Work** | `Bottom Line` (`206-226`) duplicates `<dl>` (`200-204`) and `Sections 2–3` (`284-292`), plus decorative ribbon (`207-209`). |
| | 26 | Paradox of the Active User | **Pass** | `#direct-answer` + Matrix (`233-273`) enable rapid skimming. |
| | 27 | Pareto Principle | **Pass** | Concentrates on IPVanish's 3 real differentiators: Ziff Davis US ownership, SugarSync/OpenVPN bloat, and `$109–$129/yr` Year-2 renewal. |
| | 28 | Parkinson's Law | **Pass** | Focused `455`-line layout. |
| | 29 | Postel's Law | **Fail** | `#currencySelectorMount` (`122`) redirects `DE/FR/ES` visitors away (`pricing-config.js:202`); `26` GBP strings remain unlocalized. |
| | 30 | Tesler's Law | **Needs Work** | Unexplained `TLS context switching`, `university NATs`, `tmpfs`, and `ARP/mDNS/OUI` (`264, 281, 285-286`). |
| **Interaction Mechanics & Conversion Friction (4)** | 31 | Information Scent | **Needs Work** | `"Activate Pro Flat Rate →"` (`324`) omits price; `"See All 7 Currencies"` (`394`) sends users away to `/pricing` instead of letting them toggle currency in-page. |
| | 32 | Visibility of System Status | **Needs Work** | `390px` table (`232-233`) overflows `383/340px` without static `.edge-scroll-mask`; `#mobileNavDrawer` (`nav.js:530`) leaks on desktop resize. |
| | 33 | Error Prevention | **Needs Work** | Omits Authenticode/SmartScreen microcopy and SHA-256 checksum on `/download` (`215, 319`), and lacks 1-line guidance on `3` seats + router `.conf` vs IPVanish `Unlimited` logins (`269-270`). |
| | 34 | Fogg Behavior Model | **Needs Work** | Good motivation (`0%` renewal hike, zero SugarSync upsells), dampened by mixed currency (`26` hardcoded `£`), lack of Trust/SHA-256 proof, and dark-banner button mismatch (`323`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Accurate Ziff Davis / SugarSync / Year-2 comparison (`183-292`), with zero fabricated numbers.
  2. *Signup & Trial/Checkout:* Direct `/order?plan=annual` CTAs (`219, 323`) with `sessionStorage.setItem('sweepr_selected_plan','annual')` and `/download` CTAs (`215, 319`).
  3. *Onboarding & Activation:* Highlights router `.conf` (`269, 304`) and 1-click cancel (`308`), though omits `/dashboard` QR/config export steps and mobile iOS `.mobileconfig` pre-launch note.
  4. *Habit & Adoption / 5. Retention & Renewal / 6. Expansion:* Mentions `14-day money-back guarantee` (`308`), `1-click portal cancel` (`308, 330`), `flat £74.99/yr` (`290`), and `+£14.99/yr` Wi-Fi Radar (`291`); omits Google Play (`com.sweepr.vpn`) & Microsoft Store (`XPFPBXXLLG7604`) links.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast `/download` and `/order` paths; slightly slowed by missing Authenticode reassurance and lack of in-page currency switching (`394` sends users to `/pricing`).
  - *Self-Serve to Support Handoffs:* Links `/tools/leak-test` (`197`), `/tools/isp-throttling-test` (`222`), `/tools/vpn-renewal-price-checker` (`393`), `/support` (`413`).
  - *Lifecycle Messaging Alignment:* Canonical specs match (`£74.99/yr`, `£48.99/6mo`, `£1.99` intro, `+£14.99/yr`, `£224.97` 3-yr flat, `3` seats + router, `SWEEPR VPN (UK Sole Trader)`).
  - *Involuntary Churn Prevention:* N/A on acquisition comparison page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `1440px`: `.glass-nav` overlaps `<article>` by **`9px`**; `9` prose blocks `>75ch` (`max 107ch`, `median 90ch`).
  - `768px`: `.glass-nav` overlaps `<article>` by **`13px`**; `5` prose blocks `>75ch` (`max 83ch`).
  - `390px`: `.glass-nav` overlaps `<article>` by **`29px`**; table (`233`) overflows **`383/340px`** without static `.edge-scroll-mask`; `12` targets `<24px`, `13` `<44px`; `#mobileNavDrawer` resize leak (`nav.js:530`).
- **Privacy / Legal Irony Check:**
  - Disclosed GA4 (`G-7D28EEMNXX` at `45-51`), zero ad pixels, canonical `SWEEPR VPN (UK Sole Trader)` (`33, 201, 244, 404`), explicitly highlights `"zero third-party analytics inside the client"` (`281`), aligning cleanly with `privacy.html` (`#220`).
- **OS & Desktop Edge States:**
  - `nav.js:620-642` handles OS-aware `/download` links; `#currencySelectorMount` (`122`) redirects `DE/FR/ES` visitors to `/de|/fr|/es` homepage (`pricing-config.js:202`); omits SHA-256 (`B2D1A295...`) & SmartScreen reassurance.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`line 7`): `52` chars (`<=60` pass); `<meta description>` (`line 8`): `157` chars (`<=160` pass); `og:image` (`22`): `og-vs.png` (pass); `speculationrules` (`419-453`, pass); `#direct-answer` (`193-199`, `53` words, pass); `@graph` JSON-LD (`33`), zero `FAQPage`/`HowTo`/`VideoObject` (pass).
  - WCAG 2.2 AA: `0` real contrast failures; structural heading jump at dark CTA banner (`<h3>` at `314` should be `<h2>`); fails **2.5.8 Target Size (Minimum)** (`12` `<24px` targets at `390px`: `188, 197, 222, 406-414`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: AI Cliché `"effortlessly"` + Dense Jargon in Section 2 (`lines 285-286`)
- **Before (`website/vs/ipvanish.html:285-286`):**
  > `OpenVPN’s TLS context switching caps single-core throughput and drains laptop batteries far faster than modern ChaCha20 WireGuard.` (`285`)  
  > `SWEEPR executes kernel WireGuard natively inside ~723 KB on Windows (~7.6 MB macOS), backed by alternate UDP 443 routing to clear restrictive hospitality or university NATs effortlessly.` (`286`)
- **Round 1 (Critique — Pillar A, B3, Pillar C Delete/Cut):** `"effortlessly"` (`286`) is a classic AI cliché; `"TLS context switching"` (`285`) and `"hospitality or university NATs"` (`286`) use dry network jargon where plain English works better.
- **Round 2 (Refine — Pillar A, B3, B5):** Delete `"effortlessly"`, translate `"TLS context switching"` to `"heavier encryption overhead"`, and turn `"hospitality or university NATs"` into `"hotel and campus Wi-Fi firewalls that block standard VPN ports"`.
- **Round 3 (Critic Sign-off):** Zero AI fluff, clear real-world outcome, retains exact mechanism (`ChaCha20 WireGuard`, `alternate UDP 443`). **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<p class="text-gray-700 leading-relaxed mb-3">Higher IPVanish tiers push SugarSync cloud backup and VIPRE antivirus add-ons inside a ~105 MB package that still leans on legacy OpenVPN/IKEv2 code. OpenVPN's heavier encryption overhead limits single-core speed and drains laptop batteries faster than modern ChaCha20 WireGuard.</p>`  
  > `<p class="text-gray-700 leading-relaxed">SWEEPR runs kernel WireGuard inside a ~723 KB Windows app (~7.6 MB macOS) with alternate UDP 443 routing so your tunnel stays connected on hotel and campus Wi-Fi networks that block default VPN ports.</p>`

### Item 2: Redundant `Bottom Line` Card (`lines 206-226`)
- **Before (`website/vs/ipvanish.html:206-213`):**
  > `<div class="..."><div class="...">US Corporate &amp; Bundle Review</div>`  
  > `<h2>Bottom Line: Lean Engineering vs Conglomerate Cross-Sells</h2>`  
  > `<p>IPVanish sits inside Ziff Davis’s US corporate portfolio alongside legacy OpenVPN/IKEv2 workflows, SugarSync cloud-backup cross-sells, and automatic Year-2 jumps reaching $109–$129/year (~£95/yr). SWEEPR cuts out cloud-drive upsells completely: run kernel WireGuard inside a ~723 KB Windows app, inspect every device on your home subnet for free, and keep renewals pinned at £74.99/yr.</p>`
- **Round 1 (Critique — Pillar B1, B5, B10, Pillar C):** Repeats `<dl>` (`200-204`) and `Sections 2–3` (`284-292`) verbatim; includes decorative corner ribbon (`207-209`); hardcodes `£74.99/yr` without `[data-price]`.
- **Round 2 (Refine — Pillar B1, B5, B7, B10):** Replace the repetitive paragraph with a sharp 2-bullet fit test ("Choose IPVanish if..." vs "Choose SWEEPR if..."), add Authenticode trust microcopy, and bind `[data-price="annualStr"]`.
- **Round 3 (Critic Sign-off):** Cuts duplication (`B10`), improves scannability (`B2`), answers the `3` seats vs `Unlimited` trade-off upfront (`B7`). **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<h2>Which One Fits Your Devices?</h2>`  
  > `<ul class="text-gray-700 space-y-2 mb-5"><li><strong>Stay with IPVanish</strong> if you already use its bundled SugarSync cloud backup or need more than 3 simultaneous mobile logins away from home.</li><li><strong>Switch to SWEEPR</strong> if you want a Microsoft Authenticode-signed ~723 KB Windows app with zero upsell bloat, unlimited home coverage via router <code>.conf</code>, and a flat <span data-price="annualStr">£74.99</span>/yr price that never jumps in Year 2.</li></ul>`

### Item 3: Vague Dark-Banner Secondary CTA & Heading Level (`lines 314, 323`)
- **Before (`website/vs/ipvanish.html:314, 323-325`):**
  > `<h3 class="text-2xl md:text-3xl font-black mb-3">Ditch Cloud Upsells &amp; Year-2 Renewal Spikes</h3>`  
  > `<a ... class="btn btn-big">Activate Pro Flat Rate &rarr;</a>`
- **Round 1 (Critique — Pillar B4, B7, C):** `<h3>` breaks semantic hierarchy for a standalone conversion section (`<h2>`); `btn btn-big` inherits off-white `--bg-subtle` (`style.css:261-263`); `"Activate Pro Flat Rate"` omits the actual price (`[data-price]`).
- **Round 2 (Refine — Pillar B4, B7, C):** Promote to `<h2>`, fix dark-surface secondary button contrast, and show the flat annual price + 14-day refund directly on the label.
- **Round 3 (Critic Sign-off):** Clear hierarchy, accessible button contrast, unambiguous offer. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<h2 class="text-2xl md:text-3xl font-black mb-3">Drop Cloud Upsells &amp; Year-2 Renewal Spikes</h2>`  
  > *(Line `323` with dark-surface secondary classes:)* `Lock <span data-price="annualStr">£74.99</span>/yr (14-Day Refund) &rarr;`

### Item 4: Hardcoded Currency Mismatch on `<aside>` (`lines 389-395`)
- **Before (`website/vs/ipvanish.html:389-395`):**
  > `<h2>Audit IPVanish Year-2 Renewal Bills Against Flat Pricing</h2>`  
  > `<a href="/pricing" ...><span>See All 7 Currencies</span></a>`
- **Round 1 (Critique — Pillar A, B4, D15 Mental Model):** Calling attention to `"See All 7 Currencies"` (`394`) while `26` GBP strings on the same page stay hardcoded creates visible currency friction for non-UK users; also lacks direct `/order?plan=annual` action (`unlike cyberghost:394`).
- **Round 2 (Refine — Pillar B4, B8, E):** Bind `[data-price="annualStr"]` in `389`, and make `394` a clear direct/localized action (`Lock £74.99/yr Plan` with `[data-price]` + `sessionStorage` hook, or `Compare 7-Currency Plans` only after all `[data-price]` spans are bound).
- **Round 3 (Critic Sign-off):** Aligns `<aside>` copy with live conversion mechanics and consistent `[data-price]` localization. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<h2>Audit IPVanish Year-2 Renewal Bills vs Flat <span data-price="annualStr">£74.99</span>/yr</h2>`  
  > *(Button `394`)*: `Lock <span data-price="annualStr">£74.99</span>/yr Now`

---

## 8. Protected-Registry / Tribunal Flags

- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — URL `/vs/ipvanish` (`line 10`) and `sitemap.xml` (`94` URLs) are locked under `#129/#310`.
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — Keep `<title>` (`52` chars at `7`) and `<meta description>` (`157` chars at `8`) within `<=60` / `<=160`.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`193-199`, `53` words) must remain `40–60` words with `/tools/leak-test` link preserved.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — Preserve `@graph` (`33`), zero `FAQPage`/`HowTo`/`VideoObject`; any `iOS (pre-launch)` note in `operatingSystem` (`33`) touches `#220/#240`.
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Preserve the 10-card `Explore Further Competitor Audits` links (`338-379`).
- `[TRIBUNAL_CANDIDATE: order_cta_hooks]` — Preserve `rel="nofollow" href="/order?plan=annual"` and `sessionStorage.setItem('sweepr_selected_plan','annual')` (`219, 323`).
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Keep `og-vs.png` (`22`), `<aside data-journey-intent="renewal_comparison">` (`382-397`), and `<script type="speculationrules">` (`419-453`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `<30%` 5-gram Dice overlap, `#eeat-author-byline` (`188`), `SWEEPR VPN (UK Sole Trader)` (`33, 201, 244, 404`), `#mobileNavDrawer` (`135-175`), and `<body> overflow-x-hidden` (`55`).

---

## 9. Actionable Fixes

1. **[P1] Fix fixed `.glass-nav` overlap (`9/13/29px`) on `<main>`** (`Effort: Low`, `Impact: High`)
   - **Target:** `website/vs/ipvanish.html:178` (and `website/style.css:119`)
   - **Fix:** Change `<main class="max-w-4xl mx-auto px-6 py-12 md:py-16">` (`line 178`) to `pt-24 pb-12 md:pt-28 md:pb-16` (or remove `position: fixed` override in `style.css:119`).
2. **[P1] Remove AI cliché `"effortlessly"` (`line 286`) & translate `TLS context switching` / `NATs`** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/ipvanish.html:285-286`
   - **Fix:** Delete `"effortlessly"` and simplify OpenVPN/NAT wording per Phase 3B Item 1.
3. **[P1] Fix mixed-currency `[data-price]` vs `26` hardcoded `£` strings & `#currencySelectorMount` trap** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/ipvanish.html:195, 202, 212, 290, 291, 324, 389` & `website/pricing-config.js:202`
   - **Fix:** Bind all SWEEPR GBP amounts to `[data-price]` spans and update `pricing-config.js:202` so `#currencySelectorMount` doesn't redirect `/vs/ipvanish` visitors away to `/de|/fr|/es` homepages.
4. **[P1] Wrap table in static `.edge-scroll-mask` (`383/340px` overflow), fix dark banner `btn btn-big` (`323`) & `<h3>` (`314`), and refresh `?v=` hashes** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/ipvanish.html:39-43, 232, 314, 323`
   - **Fix:** Add `edge-scroll-mask` to `232`, promote `<h3>` (`314`) to `<h2>`, fix dark-surface button contrast on `323`, and update `?v=` hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
5. **[P1] Add Proof of Work (SHA-256 + Authenticode + Play/MS Store links)** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/ipvanish.html:215, 286, 319`
   - **Fix:** Surface Windows `.exe` SHA-256 (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), Google Play (`com.sweepr.vpn`), and Microsoft Store (`XPFPBXXLLG7604`) links with Authenticode trust microcopy.
6. **[P2] Fix desktop prose `>75ch` (`107ch`), `<24px`/`<44px` mobile tap targets & `#mobileNavDrawer` resize leak** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/ipvanish.html:60, 188, 197, 222, 278-292, 406-414` & `website/nav.js:530`
   - **Fix:** Constrain prose (`278-292`) to `max-w-prose`, enforce `min-h-[44px]` on `60, 188, 197, 222, 406-414`, and clear inline `drawer.style.display` / `body.style.overflow` on desktop resize in `nav.js:530`.
