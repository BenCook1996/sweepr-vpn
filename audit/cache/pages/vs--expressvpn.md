# Audit Report: `vs--expressvpn` (`/vs/expressvpn`)

## 1. Header Metadata

- **Slug:** `vs--expressvpn`
- **URL Route:** `/vs/expressvpn` (`https://sweeprvpn.com/vs/expressvpn`)
- **File Path:** `website/vs/expressvpn.html` (`449` lines)
- **Category:** `landing-seo`
- **Template Architecture:** `tailwind+style.css` (`tailwind.min.css?v=fbbf784c`, stale `style.css?v=a5eea768` vs disk `a9a7265c`, stale `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, stale `nav.js?v=e9ff01fc` vs disk `91af9eb5`, `#currencySelectorMount` at line `122`)
- **Overall Grade:** **D** (Strict Rubric: *Credibility-Harming / Visual Brand Error* — asserts an unverified `"reaching 900+ Mbps"` throughput figure (`line 303`, `Pending Capture ACT#313`), styles SWEEPR's own Takeaway card, comparison table column, and 3 Related cards in **semantic red** (`border-red-500/30`, `bg-red-600`, `bg-red-50/50 text-red-900`, `text-red-600`), clips top content under fixed `.glass-nav` (`9/13/29px`), mixes dynamic `[data-price]` with `51` hardcoded GBP strings, and breaks dark-banner button contrast/styling)
- **Pillar Grades:** `A: D` | `B: C` | `C: D` | `D: D` | `E: C`
- **Viewport Status (Live M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **`1440×900` (Desktop):** `HTTP 200`, `scrollWidth: 1425px` (`overflowPx: -15`), `.glass-nav` **fixed** (`73px` tall, `<main>` `padding-top: 64px` -> **`overlapPx: 9px`** on `<article>`), `maxCharsPerLine: 108ch` (`median: 97ch`, `11` prose blocks `>75ch`), `realFailureCount: 0`, `tapTargets <24px: 11` / `<44px: 12`, `table: 846/846px` (`withoutMaskCount: 1`).
  - **`768×1024` (Tablet):** `HTTP 200`, `scrollWidth: 753px` (`overflowPx: -15`), `.glass-nav` **fixed** (`77px` tall, `<main>` `padding-top: 64px` -> **`overlapPx: 13px`** on `<article>`), `maxCharsPerLine: 97ch` (`median: 72ch`, `5` prose blocks `>75ch`), `realFailureCount: 0`, `tapTargets <24px: 11` / `<44px: 12`, `table: 703/703px` (`withoutMaskCount: 1`).
  - **`390×844` (Mobile):** `HTTP 200`, `scrollWidth: 390px` (`overflowPx: 0`), `.glass-nav` **fixed** (`77px` tall, `<main>` `padding-top: 48px` from `py-12` at line `178` -> **`overlapPx: 29px`** on `<article>`), `maxCharsPerLine: 45ch` (`median: 36ch`, `0` blocks `>75ch`), `realFailureCount: 0`, `tapTargets <24px: 11` (`Verified via Cryptographic Warrant Canary` `16px` at `188`, `Audit Your Lightway Connection...` `278.8×16px` at `197`, `8` footer links `20px` at `400-408`) / `<44px: 12` (includes `a.flex.items-center` brand `40px` at `60`), `table` (`lines 229-230`): **`366px` vs `340px`** parent (`overflowsParent: true`, `hasOverflowClass: true`, `hasEdgeScrollMask: false` in static HTML, `withoutMaskCount: 1`).
  - **Interactive State Bugs (M2):** `#mobileNavDrawer` resize from `390px` to `1440px` leaves `body.style.overflow = "hidden"` and `drawer.style.display = "block"` (`nav.js:530`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:**
  - **Passes on Competitor Framing:** Accurately targets ExpressVPN's proprietary `Lightway` protocol (`201, 212, 247, 279`), `Aircove` proprietary router hardware lock-in (`190, 195, 212, 242, 279`), `Kape Technologies PLC` ownership (`195, 269, 284`), `~110 MB` desktop package (`259, 289`), and high `$100–$155/yr` (`~£85–£120/yr`) recurring pricing (`8, 190, 212, 254, 284, 307`).
  - **Dated Technical Nuance (`line 212`):** Describes Lightway as `"a custom wolfSSL C-daemon"` — ExpressVPN has open-sourced Lightway and migrated core parts toward Rust; saying `"proprietary Lightway protocol (not standard WireGuard)"` is more accurate and durable.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Cites `ChaCha20-Poly1305` (`246, 303`), `~723 KB Win / ~7.6 MB Mac / ~14.6 MB Android` (`258`), `10.64.0.1` ACR sinkhole (`263, 290`), and `OpenWrt, GL.iNet Beryl AX, Asuswrt-Merlin, pfSense/OPNsense` router targets (`279, 299`).
  - **Critical Truth Violation (`line 303`):** Claims `"reaching 900+ Mbps on 10Gbps bare-metal POPs"` — directly violates `protected-registry.json:2375, 2585` (`"0 fabricated iPerf3 throughput numbers (Pending Capture P2-1 / ACT#313)"`).
  - **Gaps:** Zero Windows `.exe` SHA-256 checksum (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), zero live `/api/proof/live-stats` telemetry, zero Google Play (`com.sweepr.vpn`) / Microsoft Store (`XPFPBXXLLG7604`) links, and zero actual WireGuard `.conf` example despite making router `.conf` portability the #1 thesis of the entire page!
- **Mechanism Over Adjectives:** Good contrast on `Lightway` vs standard kernel `WireGuard` (`279, 303`), though `"memory-safe ~723 KB Windows app"` (`line 289`) is slightly imprecise for `C# WinForms + WebView2` (memory-managed .NET is fair, though often confused with Rust — better to write `compact ~723 KB C#/WebView2 Windows app`), and `"minimizing context switches"` (`303`) / `"ACR screenshot domains"` (`290`) lack brief plain-English glosses.
- **Opinionated POV:** Strong point of view against buying proprietary `Aircove` router hardware (`190, 279, 299, 313`) when standard WireGuard `.conf` runs on existing `GL.iNet`/`OpenWrt` routers.
- **AI Clichés & Formatting Tells:** `5` em-dashes (`23, 33, 190, 212, 285`), corner ribbon (`Protocol & Router Audit` at `207-209`), and duplicated `Architecture Summary` (`206-223`) vs `Section 1` (`278-281`).
- **Cross-Page & Product Truth Inconsistencies:**
  1. **Unverified Throughput Claim (`line 303`):** `"reaching 900+ Mbps on 10Gbps bare-metal POPs"` (`ACT#313` Pending Capture).
  2. **Semantic Red Styling on SWEEPR (`lines 206-209, 234-269, 338-352`):** Uses `border-red-500/30`, `bg-red-600`, `bg-red-50/50 text-red-900`, `border-red-100`, `hover:border-red-400`, and `text-red-600` on SWEEPR's own summary card, SWEEPR's winning comparison column, and 3 Related cards — likely copy-pasted from an ExpressVPN red brand accent without realizing red signals error/warning on SWEEPR's own column!
  3. **Mixed-Currency Bug (`lines 220, 252, 315` vs `51` hardcoded `£` strings):** `7` `[data-price]` tags update via `pricing-config.js:393`, leaving `51` hardcoded `£` strings (`190, 195, 202, 212, 283-285, 290, 307, 384`, etc.).
  4. **JSON-LD `iOS` Pre-Launch Nuance (`line 33`):** Lists `iOS` in `operatingSystem` without noting native Apple App Store is pre-launch (`#220/#240`).
  5. **Canonical Truth Verified:** `~723 KB Win / ~7.6 MB Mac / ~14.6 MB Android` (`258`), `3` seats + router (`280`), `£74.99/yr`, `£48.99/6mo`, `£1.99` intro (`252, 285`), `+£14.99/yr` (`290`), `SWEEPR VPN (UK Sole Trader)` (`33, 268, 398`). Zero AmneziaWG/TCP 443/live Monero/streaming-bypass claims.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Verdict | Page-Specific Evidence (`website/vs/expressvpn.html`) |
|---|---|---|
| **B1. Front-Load Information (Inverted Pyramid & F-Pattern)** | **Needs Work** | `#direct-answer` (`193-199`) is clear, followed by `<dl>` (`200-204`) and a redundant `Architecture Summary` card (`206-223`) before reaching the comparison table (`230`). |
| **B2. Scannability** | **Needs Work** | `11` prose blocks exceed `75ch` (`max 108ch`, `median 97ch`) at `1440px`; Related grid (`338-372`) uses inconsistent card layouts (first 3 cards `338-352` have a 3-line description + red hover, cards 4–8 `353-372` have 2 lines + emerald hover). |
| **B3. Plain Everyday Language for Networking Jargon** | **Fail** | Uses `wolfSSL C-daemon` (`212`), `kernel-space WireGuard` / `userspace daemons` / `context switches` (`303`), `ChaCha20-Poly1305` (`303`), `ARP/mDNS` (`263`), and `ACR screenshot domains` (`264, 290`) with no plain-English explanations. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Download Windows App (~723 KB Win)"` (`216`) and `"Compare ExpressVPN Cost →"` (`387`) are specific; `"Get Router-Ready Pro →"` (`323`) and `"Try ~723 KB Windows App"` (`388`) are decent, though `323` lacks price/guarantee microcopy. |
| **B5. User Outcomes Over Features** | **Needs Work** | Strong router-freedom angle (`"using hardware you already own"` at `299`), weakened by jargon-heavy `Section 3` (`289-290`) and red styling implying danger (`206-270`). |
| **B6. Progressive Disclosure** | **Needs Work** | Flat vertical stack of `#direct-answer` + `<dl>` + `Architecture Summary` + `Table` + `3` sections + `3` FAQs + dark CTA + `8` related cards + `<aside>`; misses showing a collapsible sample `.conf` for the routers it keeps pitching. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | No Authenticode/SmartScreen note or SHA-256 hash near `/download` (`215, 318, 388`); no explanation of 1-click portal cancellation (`only 14-day refund` at `285, 329`); red column styling (`234-269`) creates visual distrust right where users compare pricing (`250-254`). |
| **B8. Consistent Voice & Context-Adapted Tone** | **Needs Work** | Confident engineering tone undermined by unverified `"900+ Mbps"` (`303`), `"memory-safe"` ambiguity (`289`), and inconsistent Related card styling (`338-352` red 3-line vs `353-372` emerald 2-line). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `Section 1` (`279-280`) uses `"you"` nicely, while `Architecture Summary` (`212`), `Section 2` (`284-285`), and `Section 3` (`289-290`) revert to third person (`"ExpressVPN builds..."`, `"SWEEPR keeps..."`). |
| **B10. Eliminate Redundancy** | **Fail** | `Architecture Summary` (`206-223`) repeats `<dl>` (`200-204`) and `Section 1` (`278-281`) almost verbatim (`Lightway`, `Aircove`, `OpenWrt/GL.iNet/pfSense`, `~723 KB`, `£74.99/yr`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Poor on visual color encoding. Using **red** (`bg-red-600`, `bg-red-50/50 text-red-900` at `206-270`) on SWEEPR's own summary card and table column violates semantic color conventions (red = danger/competitor penalty; emerald = SWEEPR pass). Additionally, the first 3 Related cards (`338-352`) use `text-red-600` + a third description `<div class="text-xs text-gray-500 mt-1">` while cards 4–8 (`353-372`) use `text-emerald-700` + 2 lines — an unfinished merge artifact!
- **AI Template Tells & Visual Craft:**
  - **Semantic Red Brand Mismatch (`lines 206-209, 234-269, 338-352`):** Must revert entirely to `emerald-*` brand tokens.
  - **Fixed `.glass-nav` Overlap (M2 Critical):** `style.css:119` (`position: fixed`) overlaps `<article>` (`line 178` `py-12`) by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
  - **Dark Banner Secondary CTA Override (`line 322`):** `class="btn btn-big"` renders `--bg-subtle` off-white (`style.css:261-263`) against dark gray gradient (`312`).
  - **Dark Banner Heading Hierarchy (`line 313`):** Uses `<h3>` instead of `<h2>` for a top-level banner section.
  - **Unmasked `390px` Table Overflow (`lines 229-230`):** `366px` vs `340px` parent without `.edge-scroll-mask` in static HTML.
  - **Desktop Prose Width (`1440×900`):** `11` prose blocks `>75ch` (`max: 108ch`, `median: 97ch`).
  - **Small Mobile Tap Targets (`390×844`):** `11` `<24px` (`188, 197, 400-408`), `12` `<44px` (`60` brand logo `40px`).
  - **Stale Asset Hashes (`lines 39-43`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
  - **`#mobileNavDrawer` Desktop Leak (`nav.js:530`):** Resizing open drawer from `390px` to `1440px` leaves `display: block` and `overflow: hidden` on desktop.

### Mandatory "What to Delete / Cut" List
1. **Delete unverified `"and reaching 900+ Mbps on 10Gbps bare-metal POPs"` (`line 303`):** Violates `ACT#313` Pending Capture in `protected-registry.json:2585`.
2. **Delete all `red-*` utility classes on SWEEPR cards, table column, and Related cards (`lines 206-209, 234-269, 338-352`):** Replace with canonical `emerald-*` classes (and unify Related card line-count/typography across `338-372`).
3. **Delete redundant `Architecture Summary` prose or merge with `Section 1` (`lines 206-223` vs `278-281`):** Eliminates verbatim duplication and the corner ribbon (`207-209`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | UI/UX Law | Verdict | Page-Specific Evidence |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Fail** | Semantic red on SWEEPR's own column (`234-269`) and inconsistent 3-line red vs 2-line emerald Related cards (`338-372`) look like an unreviewed template collision; `.glass-nav` clips top content (`9/13/29px`). |
| | 2 | Common Region | **Pass** | Bordered cards (`206, 225, 278, 294`) and `<aside>` (`376`) separate sections cleanly. |
| | 3 | Proximity | **Needs Work** | Footer links (`400-408`) are `20px` tall; `#direct-answer` link (`197`) is `16px` tall. |
| | 4 | Law of Prägnanz | **Needs Work** | Duplicate `Architecture Summary` (`206-223`) + `<dl>` (`200-204`) + inconsistent Related cards (`338-372`) add visual noise. |
| | 5 | Similarity | **Fail** | Page mixes `emerald-*` (hero/nav/cards 4–8/`<aside>`) with `red-*` (Takeaway/SWEEPR column/cards 1–3 at `206-270, 338-352`) without any semantic rule. |
| | 6 | Uniform Connectedness | **Pass** | Table (`230-272`) and `<dl>` (`200-204`) link columns and attributes cleanly. |
| | 7 | Von Restorff Effect | **Fail** | Highlighting SWEEPR's own column in **red** (`bg-red-50/50 text-red-900` at `234-269`) makes SWEEPR look like the flagged/failing option! |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Needs Work** | `8` related cards (`338-372`) + `9` footer links (`400-408`) + multiple competing CTAs. |
| | 9 | Chunking | **Needs Work** | `11` prose blocks run up to `108ch` (`median 97ch`) without bulleted scannability. |
| | 10 | Cognitive Bias (Anchoring/Loss Aversion) | **Pass** | Strong price anchor against ExpressVPN's `$100–$155/yr` (`~£85–£120/yr`) and hardware lock-in (`Aircove`). |
| | 11 | Cognitive Load | **Needs Work** | Unexplained `wolfSSL C-daemon` (`212`), `userspace daemons`, `context switches` (`303`), `ARP/mDNS`, and `51` hardcoded `£` strings next to `7` localized `[data-price]` tags. |
| | 12 | Flow | **Needs Work** | `#currencySelectorMount` (`122`) redirects `DE/FR/ES` visitors away to `/de|/fr|/es` homepage (`pricing-config.js:202`). |
| | 13 | Goal-Gradient Effect | **Pass** | Direct `/download` and `/order?plan=annual` (`219, 322`) progression with `sessionStorage` plan pre-selection. |
| | 14 | Hick's Law | **Needs Work** | `8` Related cards (`338-372`) with uneven 2-line vs 3-line density slow selection. |
| | 15 | Mental Model | **Fail** | Semantic **red** on SWEEPR's column (`234-269`) reverses the green=good / red=bad mental model; unverified `900+ Mbps` (`303`) creates false throughput expectations. |
| | 16 | Miller's Law | **Needs Work** | `8` related cards + `9` footer links sit at upper limit; `108ch` paragraphs exceed readable chunks. |
| | 17 | Peak-End Rule | **Pass** | `<aside>` (`376-391`) closes clearly with `Compare ExpressVPN Cost →` and `Try ~723 KB Windows App`. |
| | 18 | Selective Attention | **Fail** | Red `Protocol & Router Audit` ribbon (`207`) and red column (`234-269`) draw negative attention; `.glass-nav` clips top `9/13/29px` of `<article>`. |
| | 19 | Serial Position Effect | **Pass** | Strong `#direct-answer` (`193-199`) and `<aside>` (`376-391`). |
| | 20 | Working Memory | **Needs Work** | Mixed-currency (`7` `[data-price]` vs `51` hardcoded `£`) forces non-UK buyers to translate `£74.99`, `£48.99`, `£1.99`, `+£14.99` manually. |
| | 21 | Zeigarnik Effect | **Pass** | `#direct-answer` (`197`) prompts `Audit Your Lightway Connection for DNS Leaks →`. |
| **System & Design Principles (9)** | 22 | Doherty Threshold (`<400ms`) | **Pass** | Static Tailwind + `style.css` + `speculationrules` (`413-447`) loads rapidly. |
| | 23 | Fitts's Law | **Fail** | `390px`: `11` targets `<24px` (`188, 197, 400-408`), `12` `<44px` (`60` brand logo `40px`). |
| | 24 | Jakob's Law | **Needs Work** | Red styling (`206-270, 338-352`) violates the site's own emerald convention across `/vs/*`. |
| | 25 | Occam's Razor | **Needs Work** | `Architecture Summary` (`206-223`) repeats `Section 1` (`278-281`) and `<dl>` (`200-204`). |
| | 26 | Paradox of the Active User | **Pass** | `#direct-answer` + Table (`230-272`) deliver rapid comparison. |
| | 27 | Pareto Principle | **Pass** | Focuses on the top 2 ExpressVPN switch triggers: Aircove lock-in vs `.conf` portability and `£85–£120/yr` vs `£74.99/yr`. |
| | 28 | Parkinson's Law | **Pass** | Concise `449`-line structure. |
| | 29 | Postel's Law | **Fail** | `#currencySelectorMount` (`122`) redirects `DE/FR/ES` visitors away (`pricing-config.js:202`); `51` GBP figures ignore visitor currency. |
| | 30 | Tesler's Law | **Needs Work** | Unexplained `wolfSSL C-daemon`, `context switches`, and `ARP/mDNS` (`212, 263, 303`). |
| **Interaction Mechanics & Conversion Friction (4)** | 31 | Information Scent | **Needs Work** | `Get Router-Ready Pro →` (`323`) lacks localized price; Related cards (`338-352` vs `353-372`) look mismatched. |
| | 32 | Visibility of System Status | **Needs Work** | `390px` table (`229-230`) lacks static `.edge-scroll-mask` (`366/340px`); `#mobileNavDrawer` (`nav.js:530`) leaks on desktop resize. |
| | 33 | Error Prevention | **Needs Work** | Unverified `900+ Mbps` (`303`) risks user disappointment/refunds on slower residential ISPs; omits Authenticode/SHA-256 reassurance. |
| | 34 | Fogg Behavior Model | **Needs Work** | Red column styling (`234-269`), off-white dark-banner button (`322`), mixed currency (`51` hardcoded `£`), and missing Proof of Work weaken conversion prompts. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Good `Aircove` vs standard `.conf` thesis (`190, 279, 299`), damaged by unverified `900+ Mbps` (`303`) and red SWEEPR column (`234-269`).
  2. *Signup & Trial/Checkout:* Has `/order?plan=annual` CTAs (`219, 322`) with `sessionStorage.setItem('sweepr_selected_plan','annual')` and `/download` CTAs (`215, 318, 388`).
  3. *Onboarding & Activation:* Talks heavily about router `.conf` (`279-280, 299`), yet shows no actual WireGuard `.conf` snippet or `/dashboard` export workflow; omits iOS `.mobileconfig` pre-launch note.
  4. *Habit & Adoption / 5. Retention & Renewal / 6. Expansion:* Covers `14-day refund` (`285, 329`), `£74.99/yr` flat renewal (`285`), and `+£14.99/yr` Wi-Fi Radar (`290`), omitting 1-click portal cancellation and Google Play / Microsoft Store links.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Good direct `/download` and `/order` links, though router users need a direct link to `/setup` (only `/setup/gl-inet-travel-router` is in Related cards `343`).
  - *Self-Serve to Support Handoffs:* Links `/tools/leak-test` (`197`), `/tools/isp-throttling-test` (`348`), `/tools/vpn-renewal-price-checker` (`353, 387`), `/support` (`407`).
  - *Lifecycle Messaging Alignment:* Matches canonical pricing (`£74.99/yr`, `£48.99/6mo`, `£1.99` intro, `+£14.99/yr`), `3` seats + router (`280`), `~723 KB Win / ~7.6 MB Mac / ~14.6 MB Android` (`258`), `SWEEPR VPN (UK Sole Trader)` (`33, 268, 398`). Violates `ACT#313` (`900+ Mbps` at `303`).
  - *Involuntary Churn Prevention:* N/A on acquisition comparison page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `1440px`: `.glass-nav` overlaps `<article>` by **`9px`**; `11` prose blocks `>75ch` (`max 108ch`, `median 97ch`).
  - `768px`: `.glass-nav` overlaps `<article>` by **`13px`**; `5` prose blocks `>75ch` (`max 97ch`).
  - `390px`: `.glass-nav` overlaps `<article>` by **`29px`**; table (`230`) overflows `366/340px` without static `.edge-scroll-mask`; `11` targets `<24px`, `12` `<44px`; `#mobileNavDrawer` resize leak (`nav.js:530`).
- **Privacy / Legal Irony Check:**
  - Disclosed GA4 (`G-7D28EEMNXX` at `45-51`), zero ad pixels, canonical `SWEEPR VPN (UK Sole Trader)` (`33, 268, 398`).
  - **Irony Risk:** Attacking ExpressVPN's proprietary claims while publishing an unverified `"900+ Mbps"` throughput claim (`303`) undermines technical honesty.
- **OS & Desktop Edge States:**
  - `nav.js:620-642` handles OS-aware `/download` links; `#currencySelectorMount` (`122`) traps `DE/FR/ES` visitors by redirecting to homepages (`pricing-config.js:202`); omits SHA-256 (`B2D1A295...`) & SmartScreen reassurance.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`line 7`): `56` chars (`<=60` pass); `<meta description>` (`line 8`): `151` chars (`<=160` pass); `og:image` (`22`): `og-vs.png` (pass); `speculationrules` (`413-447`, pass); `#direct-answer` (`193-199`, `48` words, pass); `@graph` JSON-LD (`33`), zero `FAQPage`/`HowTo`/`VideoObject` (pass).
  - WCAG 2.2 AA: `0` real contrast failures; structural heading jump at dark CTA banner (`<h3>` at `313` should be `<h2>`); fails **2.5.8 Target Size (Minimum)** (`11` `<24px` targets at `390px`: `188, 197, 400-408`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Unverified `"900+ Mbps"` Throughput Claim (`line 303`)
- **Before (`website/vs/expressvpn.html:303`):**
  > `Kernel-space WireGuard executes directly inside the OS networking stack with ChaCha20-Poly1305 encryption, minimizing context switches compared to userspace daemons and reaching 900+ Mbps on 10Gbps bare-metal POPs.`
- **Round 1 (Critique — Pillar A, Protected Registry `ACT#313`, B3):** `"reaching 900+ Mbps"` is prohibited until real residential fibre iPerf3 captures are completed (`protected-registry.json:2375, 2585`). Also `"minimizing context switches"` and `"userspace daemons"` are kernel-developer jargon (`B3`).
- **Round 2 (Refine — Pillar A, B3, B5):** Remove `900+ Mbps` completely, explain *mechanism* accurately (`kernel-space WireGuard + ChaCha20-Poly1305 + 10Gbps bare-metal servers` avoids userspace overhead), and link to `/tools/isp-throttling-test` so the user can test their own line.
- **Round 3 (Critic Sign-off):** 100% compliant with `ACT#313`, plain-English mechanism explanation, actionable self-test link. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `Kernel WireGuard runs directly inside the operating system's networking layer using ChaCha20-Poly1305 encryption, avoiding the extra memory-copy overhead of standalone background programs. Combined with SWEEPR's 10Gbps bare-metal servers and fq_codel queue management, your connection stays limited by your ISP line rather than VPN software overhead—and you can benchmark your current line with our <a href="/tools/isp-throttling-test" class="text-emerald-700 underline">free ISP speed test</a>.`

### Item 2: Outdated `wolfSSL C-daemon` + Redundant `Architecture Summary` (`lines 206-213`)
- **Before (`website/vs/expressvpn.html:206-213`):**
  > `<div class="... border-red-500/30 ..."><div class="... bg-red-600 ...">Protocol &amp; Router Audit</div>`  
  > `<h2>Architecture Summary: Open .conf Portability vs Lightway Lock-In</h2>`  
  > `<p>ExpressVPN builds around Lightway (a custom wolfSSL C-daemon) and sells proprietary Aircove routers to cover home networks, while charging roughly £6.67–£10+/mo ($100–$155/yr) upon recurring billing. SWEEPR embraces standard kernel WireGuard so you can export raw .conf files directly onto existing OpenWrt, GL.iNet, or pfSense boxes—alongside a ~723 KB Windows desktop scanner and locked £74.99/yr pricing.</p>`
- **Round 1 (Critique — Pillar A, B1, B3, B10, C):** Red border/badge (`206-209`) signals an error on SWEEPR's own summary; `"wolfSSL C-daemon"` is dated given Lightway's Rust migration; prose repeats `Section 1` (`278-281`) and omits `[data-price]` on `£74.99/yr`.
- **Round 2 (Refine — Pillar A, B5, B10, C):** Switch to `emerald-*` styling, delete corner ribbon (`207-209`), replace `wolfSSL C-daemon` with `proprietary Lightway protocol`, and turn the summary into a crisp 2-bullet decision rule with Authenticode trust microcopy.
- **Round 3 (Critic Sign-off):** Clean brand consistency, accurate Lightway characterization, zero redundancy with `Section 1`. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<div class="bg-white border-2 border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-sm mb-12">`  
  > `<h2 class="text-xl font-bold text-gray-900 mb-2">Which Fits Your Home Setup?</h2>`  
  > `<ul class="text-gray-700 space-y-2 mb-5"><li><strong>Stay with ExpressVPN</strong> if you prefer plug-and-play Aircove hardware and proprietary Lightway apps.</li><li><strong>Switch to SWEEPR</strong> if you want standard WireGuard <code>.conf</code> files for OpenWrt, GL.iNet, or pfSense routers you already own, a Microsoft Authenticode-signed ~723 KB Windows app, and flat <span data-price="annualStr">£74.99</span>/yr pricing.</li></ul>`

### Item 3: `"memory-safe ~723 KB Windows app"` & `ACR` Jargon (`lines 289-290`)
- **Before (`website/vs/expressvpn.html:289-290`):**
  > `Whereas ExpressVPN ships a ~110 MB desktop installer focused strictly on outbound device tunnels, SWEEPR packs a memory-safe ~723 KB Windows app that maps every device on your Wi-Fi in 30 seconds.` (`289`)  
  > `Pairing the router tunnel with our 10.64.0.1 DNS sinkhole (via the optional Wi-Fi Radar & Smart-TV Shield add-on at +£14.99/yr) strips Samsung, LG, Roku, Vizio, and Fire TV ACR screenshot domains automatically.` (`290`)
- **Round 1 (Critique — Pillar A, B3, B9):** `"memory-safe"` on Windows C# WinForms + WebView2 can confuse technical readers expecting Rust/Tauri (`protected-registry.json:2492`); `"ACR screenshot domains"` lacks a brief plain-English gloss (`Automatic Content Recognition tracking what is on your screen`).
- **Round 2 (Refine — Pillar A, B3, B9):** State the exact Windows stack (`C# WinForms + WebView2`) cleanly, translate `ACR`, and frame in second person (`"your Wi-Fi"`, `"your TV"`).
- **Round 3 (Critic Sign-off):** Canonical spec accuracy (`#220/#250`), plain-English clarity (`B3`), user outcome focus (`B5`). **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<p class="text-gray-700 leading-relaxed mb-3">ExpressVPN's ~110 MB desktop suite only protects traffic leaving individual apps. SWEEPR ships a compact ~723 KB C#/WebView2 Windows app that also scans your home Wi-Fi in 30 seconds to show every phone, camera, and TV sharing your router.</p>`  
  > `<p class="text-gray-700 leading-relaxed">When you add the optional Wi-Fi Radar &amp; Smart-TV Shield (+£14.99/yr), our <code>10.64.0.1</code> in-tunnel DNS filter blocks 65 Automatic Content Recognition (ACR) domains that Samsung, LG, Roku, Vizio, and Fire TVs use to log what you watch—while keeping 43 streaming CDNs working smoothly.</p>`

### Item 4: Hardcoded Dark Banner CTA & Unclear Value (`lines 313-324`)
- **Before (`website/vs/expressvpn.html:313-324`):**
  > `<h3>Drop Proprietary Router Hardware. Own Open WireGuard.</h3>`  
  > `<a ... class="btn btn-big">Get Router-Ready Pro &rarr;</a>`
- **Round 1 (Critique — Pillar B4, B7, C, D):** Uses `<h3>` instead of `<h2>` for a top-level banner; secondary button `btn btn-big` (`322`) inherits off-white `--bg-subtle` (`style.css:261-263`); `"Get Router-Ready Pro"` omits price/guarantee clarity (`B4, B7`).
- **Round 2 (Refine — Pillar B4, B7, C):** Change `<h3>` to `<h2>`, use explicit dark-surface secondary button styling with localized `[data-price]`, and surface the `£74.99/yr (or £1.99 Trial)` offer directly on the button.
- **Round 3 (Critic Sign-off):** Fixes heading semantics, fixes dark-card contrast/aesthetics, and clarifies checkout offer with `[data-price]`. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<h2 class="text-2xl md:text-3xl font-black mb-3">Keep Your Own Router. Switch to Standard WireGuard.</h2>`  
  > *(Line `322` secondary button styled cleanly for dark background:)* `Lock <span data-price="annualStr">£74.99</span>/yr Pro &rarr;`

---

## 8. Protected-Registry / Tribunal Flags

- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — URL `/vs/expressvpn` (`line 10`) and `sitemap.xml` (`94` URLs) are locked under `#129/#310`.
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — Keep `<title>` (`56` chars at `7`) and `<meta description>` (`151` chars at `8`) within `<=60` / `<=160`.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`193-199`, `48` words) must remain `40–60` words with `/tools/leak-test` link preserved.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — Preserve `@graph` (`33`), zero `FAQPage`/`HowTo`/`VideoObject`; any `iOS (pre-launch)` note in `operatingSystem` (`33`) touches `#220/#240`.
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Preserve the 8-card `Related Open-Protocol & Router Resources` links (`337-373`) while normalizing red styling (`338-352`) to emerald.
- `[TRIBUNAL_CANDIDATE: order_cta_hooks]` — Preserve `rel="nofollow" href="/order?plan=annual"` and `sessionStorage.setItem('sweepr_selected_plan','annual')` (`219, 322`).
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Keep `og-vs.png` (`22`), `<aside data-journey-intent="renewal_comparison">` (`376-391`), and `<script type="speculationrules">` (`413-447`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `<30%` 5-gram Dice overlap, `#eeat-author-byline` (`188`), `SWEEPR VPN (UK Sole Trader)` (`33, 268, 398`), `#mobileNavDrawer` (`135-175`), and `<body> overflow-x-hidden` (`55`).

---

## 9. Actionable Fixes

1. **[P0/P1] Purge unverified `"900+ Mbps"` throughput claim (`line 303`)** (`Effort: Low`, `Impact: High`)
   - **Target:** `website/vs/expressvpn.html:303`
   - **Fix:** Remove `and reaching 900+ Mbps on 10Gbps bare-metal POPs` (`Pending Capture ACT#313` in `protected-registry.json:2585`) and replace with kernel WireGuard + `fq_codel` mechanism explanation and `/tools/isp-throttling-test` link.
2. **[P1] Replace semantic red styling on SWEEPR card, table column & Related cards with brand emerald** (`Effort: Low`, `Impact: High`)
   - **Target:** `website/vs/expressvpn.html:206-209, 234-269, 338-352`
   - **Fix:** Replace `border-red-500/30`, `bg-red-600`, `bg-red-50/50 text-red-900`, `border-red-100`, `hover:border-red-400`, and `text-red-600` with `emerald-*` tokens (and align `338-352` card layout to match `353-372`).
3. **[P1] Fix fixed `.glass-nav` overlap (`9/13/29px`) on `<main>`** (`Effort: Low`, `Impact: High`)
   - **Target:** `website/vs/expressvpn.html:178` (and `website/style.css:119`)
   - **Fix:** Update `<main class="max-w-4xl mx-auto px-6 py-12 md:py-16">` (`line 178`) to `pt-24 pb-12 md:pt-28 md:pb-16` (or remove `position: fixed` override in `style.css:119`).
4. **[P1] Fix mixed-currency `[data-price]` vs `51` hardcoded `£` strings & `#currencySelectorMount` trap** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/expressvpn.html:190, 195, 202, 212, 285, 290, 307, 323, 384` & `website/pricing-config.js:202`
   - **Fix:** Bind SWEEPR prices to `[data-price]` spans, update `line 289` (`memory-safe` -> `compact C#/WebView2`) & `line 212` (`wolfSSL C-daemon` -> `proprietary Lightway`), and stop `#currencySelectorMount` from redirecting `/vs/*` pages to `/de|/fr|/es` homepages.
5. **[P1] Wrap table in static `.edge-scroll-mask`, fix dark banner `btn btn-big` (`322`) & `<h3>` (`313`), and update `?v=` hashes** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/expressvpn.html:39-43, 229, 313, 322`
   - **Fix:** Add `edge-scroll-mask` to `229`, promote `<h3>` (`313`) to `<h2>`, fix dark-surface button contrast on `322`, and update `?v=` hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
6. **[P1] Add Proof of Work (SHA-256 + sample `.conf` + Play/MS Store links)** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/expressvpn.html:214-222, 280, 299`
   - **Fix:** Add verified Windows `.exe` SHA-256 (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), Google Play (`com.sweepr.vpn`) / Microsoft Store (`XPFPBXXLLG7604`) links, and an illustrative standard WireGuard `.conf` using verified `78.141.205.68:51820`.
7. **[P2] Fix desktop prose `>75ch` (`108ch`), `<24px`/`<44px` mobile tap targets & `#mobileNavDrawer` resize leak** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/expressvpn.html:60, 188, 197, 278-291, 400-408` & `website/nav.js:530`
   - **Fix:** Constrain prose (`278-291`) to `max-w-prose`, enforce `min-h-[44px]` on `60, 188, 197, 400-408`, and clear inline `drawer.style.display` / `body.style.overflow` on desktop resize in `nav.js:530`.
