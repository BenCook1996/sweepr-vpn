# Page Audit: `vs--surfshark` (`/vs/surfshark`)

## 1. Header Metadata
- **Slug:** `vs--surfshark`
- **URL Route:** `/vs/surfshark`
- **File Path:** `website/vs/surfshark.html` (`442` lines)
- **Category:** `landing-seo`
- **Template Architecture:** Tailwind + `style.css` (`tailwind.min.css?v=fbbf784c`, stale `style.css?v=a5eea768` vs disk `a9a7265c`, stale `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, stale `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **D** *(Visibly AI-Generated / High Friction — contains a direct hike contradiction `+180%` vs `+216%`, imprecise `"Electron-style"` tech label, missing apostrophe `"SWEEPRs"`, off-brand `cyan-*` styling on SWEEPR's own cards/table column, widest `390px` table overflow in `/vs/*`, missing Google Play CTA, and `6`-to-`29` mixed-currency split)*
- **Pillar Grades:** `A: D` | `B: C` | `C: D` | `D: C` | `E: C`
- **Viewport Status (M2 Live Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **1440×900 (Desktop):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), **9px fixed `.glass-nav` overlap** (`navHeight: 73px`, `firstMainChildTop: 64px` on `article`), **11 prose blocks >75ch** (`max: 113ch`, `median: 86ch`, `14` measured), `0` real contrast failures, `31` tap targets (`12 <44px`, `11 <24px`, `0` spacing collisions), `1` table (`846/846px`, `withoutMaskCount: 1`).
  - **768×1024 (Tablet):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 753`, `vw: 768`), **13px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 64px`), `7` prose blocks >75ch (`max: 96ch`, `median: 79ch`), `0` real contrast failures, `31` tap targets (`12 <44px`, `11 <24px`), `1` table (`703/703px`, `withoutMaskCount: 1`).
  - **390×844 (Mobile):** `HTTP 200`, `0px` page horizontal overflow (`scrollWidth: 390`), **29px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 48px`), `0` prose >75ch (`max: 45ch`, `median: 38ch`), `0` real contrast failures, `28` tap targets (`12 <44px`, `11 <24px`), **1 overflowing table without static `.edge-scroll-mask`** (`scrollWidth: 399px` vs `parentClientWidth: 340px`, `+59px` — **widest Tailwind table overflow in `/vs/*`**).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:** **Partial Pass (Surfshark Context) / Fail (Template Repetition).**
  - *Passes:* Accurately names Surfshark-specific architecture and corporate history: 2022 Nord Security merger (`212, 276, 300`), Nexus SDN dynamic IP rotation (`190, 195, 212, 242, 272`), CleanWeb, Bypasser split-tunneling, Surfshark One antivirus & Incogni data-broker upsells (`190, 212, 247, 277`), and unlimited-device oversubscription vs 3 direct seats + router `.conf` (`202, 212, 273, 292`).
  - *Fails:* Sections 1–3 (`270–284`) and FAQs 1–3 (`290–301`) recycle the same SWEEPR talking points (`~723 KB Win / ~7.6 MB Mac`, `30s Wi-Fi ARP/OUI scanner`, `10.64.0.1 TV ACR sinkhole`, `£74.99/yr / £48.99/6mo / £1.99`) across `6` consecutive containers (`195, 201–203, 212, 241–262, 273–283, 292–300`).
- **Proof of Work Artifacts & Gaps:**
  - *Present:* Router-level scaling explanation (`3` seats + OpenWrt/GL.iNet `.conf` shielding every living-room TV/console at `273, 292`) and explicit 7-day pre-renewal notice mention (`377`, backed by `email--pre-renewal-notice` in `server.mjs`).
  - *Gaps:*
    1. **Zero Store Links (`0` Google Play / `0` Microsoft Store):** Unlike sibling pages (`mullvad`, `nordvpn`, `protonvpn`, `totalvpn`), `surfshark.html` omits the Google Play (`com.sweepr.vpn`) trust strip inside the Takeaway card (`206–223`) AND omits Microsoft Store (`XPFPBXXLLG7604`).
    2. **Zero Verifiable Artifacts:** No Windows `.exe` SHA-256 (`B2D1A295...`), no live `/api/proof/live-stats` POP load/latency readout (to substantiate `"uncongested bare-metal 10Gbps WireGuard"` at `195`), and no sample OpenWrt `.conf` snippet.
- **Mechanism Over Adjectives:** Good mechanisms (`Nexus SDN`, `Bypasser`, `30s ARP/OUI scanner`, `10.64.0.1 ACR sinkhole`), undermined by unsubstantiated adjectives (`"uncongested"` `195`, `"razor-focused"` `278`, `"classic introductory anchor"` `282`).
- **Opinionated POV:** Clear positioning as an independent UK sole-trader stack free from multi-brand conglomerate upsells (`246–247, 300`), though weakened by imprecise competitor tech claims (`252, 276`) and arithmetic drift (`201` vs `374`).
- **AI Clichés & Formatting Tells:**
  - **8 em-dashes (`—`):** `lines 23, 33, 272, 273(×2), 282, 292, 300`.
  - **AI filler (`line 278`):** `"razor-focused"`.
  - **Typo (`line 377`):** `"versus SWEEPRs locked £74.99/yr"` (missing possessive apostrophe: `SWEEPR's`).
- **Cross-Page / Product Truth Inconsistencies:**
  - **Direct Internal Renewal Hike Contradiction (`line 201` vs `line 374`):** `<dl>` spec box (`201`) says **`Zero Renewal Multiplier (+0% vs +180%)`**, whereas `<aside data-journey-intent="renewal_comparison">` kicker (`line 374`) says **`SURFSHARK • +216% RENEWAL AUDIT`**.
  - **Imprecise Competitor Client Claim (`lines 252, 276`):** Calls Surfshark's Windows client `"~120–130 MB Electron-style client"` (`252`) and `"Electron Client Bloat"` (`276`). Surfshark's Windows app is built on `.NET/WPF` + WebView/embedded browser modules (not Electron), though the `~120–130 MB` disk footprint and upsell clutter critique are fair.
  - **Visual Brand Drift (`lines 206–208, 234–261, 331–345`):** Styles SWEEPR's Takeaway card (`border-cyan-500/30`, `bg-cyan-600`), SWEEPR's comparison column (`bg-cyan-50/50 text-cyan-900 border-cyan-100`), and top 3 Related cards (`hover:border-cyan-400`, `text-cyan-600`) in **cyan** — Surfshark's own brand color — instead of SWEEPR's emerald (`emerald-*`).
  - **Mixed-Currency Bug:** `6` `[data-price]` spans (`220, 256×3, 308×2`) vs **29 hardcoded `£` symbols** in `<body>` (`190, 195×2, 201×3, 212×4, 257×4, 281, 282×5, 283×3, 300, 377, 381` — including SWEEPR's `£74.99`, `£6.25`, `£48.99`, `£1.99`).
  - **JSON-LD `operatingSystem` iOS Nuance (`line 33`):** Lists `iOS` unqualified despite pre-launch App Store status (`#220/#240`).
  - **Canonical Specs Verified:** `~723 KB` Windows C#/WebView2 (`~7.6 MB` macOS / `~14.6 MB` Android) (`251, 278`), `3` direct seats + router `.conf` (`202, 273, 292`), `£74.99/yr`, `£48.99/6mo`, `£1.99` (`256, 283`), `SWEEPR VPN (UK Sole Trader)` (`33, 391`), `SWEEPR VPN Engineering` (`33, 188`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence (`website/vs/surfshark.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`193–199`) is concise (`50` words), but `<dl>` (`200–204`) and the 73-word Takeaway (`212`) precede the table (`225–267`). |
| **B2. Scannability** | **Needs Work** | `11` desktop prose blocks exceed `75ch` (`max 113ch`, `median 86ch`); `212, 272–283` lack bullets or bold numeric anchors. |
| **B3. Plain Everyday Language** | **Fail** | Uses `Nexus SDN IP rotator` (`190, 212, 242, 272`), `ARP/OUI scanner` (`261`), `ACR sinkhole` (`261, 296`), and `oversubscription` (`212`) without plain-English 1-line explanations. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Download ~723 KB Windows App"` (`216`) and `"Run Free 30s Wi-Fi Scan"` (`312`) are clear; `"Lock £6.25/mo Price →"` (`220`) and `"Claim Flat Annual Rate →"` (`316`) omit the annual total (`£74.99/yr`) inside the button; `"Switch to Flat £74.99/yr"` (`381`) is strong. |
| **B5. User Outcomes Over Features** | **Needs Work** | Headings (`210, 276`) focus on internal architecture (`"Virtual Unlimited Slots vs Dedicated Bare-Metal Speed"`) instead of buyer pain (`"Stop Evening Slowdowns, CAPTCHAs & Antivirus Popups"`). |
| **B6. Progressive Disclosure** | **Needs Work** | Bundles all pricing tiers, corporate M&A history, and router setup notes inline (`212, 273, 283`) instead of progressive breakdown. |
| **B7. Friction-Point Microcopy** | **Fail** | Takeaway card (`206–223`) **completely omits** the trust footer strip (`14-Day Money-Back Guarantee • 0% Year-2 Hike • Google Play`) present on `mullvad`, `nordvpn`, and `protonvpn`! Also omits Month-2 `£12.49/mo` renewal disclosure beside `£1.99` (`283`). |
| **B8. Consistent Voice & Tone** | **Fail** | `+180%` (`201`) vs `+216%` (`374`), `"Electron-style"` (`252`), `"SWEEPRs"` (`377`), and cyan brand colors (`206–262`) erode consistency. |
| **B9. Conversational "You/Your"** | **Needs Work** | Only 1 second-person touch in body (`"behind your router"`/`"on your Wi-Fi"` `292`); `212, 272–283` are 100% third-person corporate analysis. |
| **B10. Eliminate Redundancy** | **Fail** | Repeats `Nexus IP rotation`, `~130 MB vs ~723 KB`, `3 seats + router`, and `£74.99/yr vs £50–£145/yr` **6 times** (`190, 195, 201–203, 212, 241–262, 272–300`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Low. `<dl>` (`200–204`) + `Summary` (`206–223`) + `Matrix` (`225–267`) + `3` Prose Sections (`269–285`) repeat identical comparisons; Related grid (`330–366`) mixes 3-line cards (`331–345`) with 2-line cards (`346–365`).
- **AI Tells & Visual Craft Defects:**
  1. **Brand Color Regression (`cyan-*` on SWEEPR, `lines 206–208, 234–261, 331–345`):** Takeaway card border/ribbon (`border-cyan-500/30`, `bg-cyan-600`), SWEEPR's table column (`bg-cyan-50/50 text-cyan-900 border-cyan-100`), and top 3 Related cards (`hover:border-cyan-400`, `text-cyan-600`) adopt Surfshark's cyan palette instead of SWEEPR's emerald (`emerald-*`).
  2. **Fixed `.glass-nav` Cascade Overlap (M2 P1):** `style.css:119` (`position: fixed`) + `<main class="... py-12 ...">` (`178`) overlaps `<article>` by **9px (`1440px`) / 13px (`768px`) / 29px (`390px`)**.
  3. **Widest `390px` Table Overflow Without `.edge-scroll-mask` (`line 229`):** Table measures `399px` inside `340px` parent (`+59px`) without static `.edge-scroll-mask`.
  4. **Prose Measure > `75ch` (`11` blocks at `1440px`):** `max 113ch`, `median 86ch` (`212, 272–283, 292–300`).
  5. **Dark Banner `<h3>` & Secondary Button Override (`lines 306, 315`):** Uses `<h3>` (`306`) instead of `<h2>`; `class="btn btn-big"` (`315`) renders light off-white `--bg-subtle` (`style.css:261–263`).
  6. **Tap Targets `<24px` / `<44px` (`390px`):** `11` targets `<24×24px` (`188` canary `244×16`, `197` `#direct-answer` link `240×16`, `8` footer links `20px` tall at `393–401`, plus `60` brand `148.3×40` = `12 <44px`).
  7. **Stale Cache-Buster Hashes (`lines 39–43`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
  8. **Alignment Anomaly (`line 188`):** `#eeat-author-byline` lacks `justify-center` inside `div.text-center` (`181`), whereas `mullvad`, `nordvpn`, `protonvpn` center the byline cleanly (`flex-wrap items-center justify-center`).
- **What to Delete / Cut (Mandatory):**
  - **Delete** all `cyan-*` utility classes applied to SWEEPR (`lines 206–208, 234–261, 331–345`) and replace with `emerald-*` (`border-emerald-500/30`, `bg-emerald-700`, `bg-emerald-50/50 text-emerald-900 border-emerald-100`, `text-emerald-700`, `hover:border-emerald-400`).
  - **Delete** the inaccurate `"Electron-style"` / `"Electron Client Bloat"` wording (`lines 252, 276`) and replace with accurate `~120–130 MB desktop suite (.NET/WebView)` phrasing.
  - **Cut** the redundant `Summary` paragraph (`line 212`, `73` words) and corner ribbon (`lines 207–209`), replacing with a 1-sentence verdict + missing trust/store strip (`14-Day Money-Back`, `0% Hike`, `Google Play`).
  - **Delete** the contradictory `+180%` (`line 201`) or `+216%` (`line 374`) mismatch by reconciling both to one verified tier calculation.
  - **Delete** `8` em-dashes (`lines 23, 33, 272, 273×2, 282, 292, 300`), `"razor-focused"` (`278`), and fix `"SWEEPRs"` -> `"SWEEPR's"` (`377`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

### Group 1: Perception & Grouping (7)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 1. Aesthetic-Usability Effect | **Fail** | `cyan-*` brand drift (`206–261, 331–345`), left-aligned byline under centered hero (`188`), `9–29px` nav overlap (`58/178`), and `+59px` mobile table overflow (`229`). |
| 2. Common Region | **Pass** | Bordered `rounded-2xl bg-white` containers group `#direct-answer` (`193`), Matrix (`225`), Sections (`269–285`), FAQ (`287`), and `<aside>` (`369`). |
| 3. Proximity | **Needs Work** | Footer links (`393–401`) sit at `20px` height; `#eeat-author-byline` (`188`) aligns flush-left under centered H1/subtitle (`185–190`). |
| 4. Law of Prägnanz | **Needs Work** | Duplicate Takeaway (`206`), `<dl>` (`200`), Matrix (`225`), and 3-section essay (`269`) inflate visual elements for 4 core facts. |
| 5. Similarity | **Fail** | Mixes emerald (`182, 193`), cyan (`206, 234, 331`), and emerald (`346, 369`), plus 3-line vs 2-line Related cards (`331–365`). |
| 6. Uniform Connectedness | **Needs Work** | SWEEPR's table column (`234–261`) connects in cyan (`bg-cyan-50/50`) instead of matching the emerald `#direct-answer` (`193`) and CTAs (`215, 311`). |
| 7. Von Restorff Effect | **Needs Work** | `bg-cyan-600` badge (`207`) visually highlights Surfshark's brand hue instead of SWEEPR's emerald CTA (`215`). |

### Group 2: Memory, Attention & Decisions (14)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 8. Choice Overload | **Needs Work** | `5` distinct CTA paths (`Download`, `Lock Annual`, `Audit Renewal`, `Switch £74.99`, `Leak Test`) + `8` Related cards (`331–365`). |
| 9. Chunking | **Needs Work** | `212, 272–283` embed 4+ facts per paragraph up to `113ch` wide without sub-bullets. |
| 10. Cognitive Bias | **Needs Work** | Contradictory `%` hike (`+180%` `201` vs `+216%` `374`) and mislabeled `"Electron-style"` (`252`) undermine authority bias. |
| 11. Cognitive Load | **Fail** | Unexplained `Nexus SDN`, `ARP/OUI`, `ACR sinkhole`, mixed `£`/`$` pricing (`256` vs `283`), and `+180%`/`+216%` mismatch increase mental load. |
| 12. Flow | **Needs Work** | `#currencySelectorMount` (`122`) redirects `DE/FR/ES` switchers off `/vs/surfshark` to `/de`, `/fr`, or `/es` homepages (`pricing-config.js:202`). |
| 13. Goal-Gradient Effect | **Needs Work** | No guided switcher checklist (`1. Check 3-Yr Surfshark Renewal -> 2. Export Router .conf -> 3. Cancel Surfshark Auto-Renew`). |
| 14. Hick's Law | **Needs Work** | Competing annual/download pairs (`215/219`, `311/315`, `380/381`) + `8` Related cards (`331–365`). |
| 15. Mental Model | **Needs Work** | Cyan highlights (`206–261`) match Surfshark's color mental model rather than SWEEPR's; `"3 seats"` vs `"unlimited"` requires immediate visual diagramming (`router = 1 seat`). |
| 16. Miller's Law | **Pass** | Matrix (`239–263`) uses `5` rows; FAQ (`290–301`) uses `3` questions; `<dl>` (`200–204`) uses `3` boxes. |
| 17. Peak-End Rule | **Needs Work** | Ending `<aside>` (`369–384`) has the `+216%` mismatch (`374`) and `"SWEEPRs"` typo (`377`). |
| 18. Selective Attention | **Needs Work** | `9–29px` nav clipping + left-aligned byline (`188`) + cyan/emerald clash disrupt top-of-page focus. |
| 19. Serial Position Effect | **Needs Work** | Opening `<dl>` (`201`) states `+180%` while closing `<aside>` (`374`) states `+216%`, creating a discrepancy bookend. |
| 20. Working Memory | **Fail** | `6` `[data-price]` spans vs `29` hardcoded `£` strings force non-UK readers to convert currencies repeatedly. |
| 21. Zeigarnik Effect | **Pass** | `"Audit Surfshark Renewal →"` (`380`) and `"Test Surfshark for IPv6 & WebRTC Leaks →"` (`197`) trigger diagnostic curiosity. |

### Group 3: System & Design Principles (9)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`406–440`) loads quickly. |
| 23. Fitts's Law | **Fail** | `12` targets `<44×44px` and `11` `<24×24px` at `390px` (`188` `16px`, `197` `16px`, `393–401` `20px`, `60` `40px`). |
| 24. Jakob's Law | **Needs Work** | Fixed `.glass-nav` clipping (`9–29px`), cyan color swap, and `#currencySelectorMount` redirect violate conventions. |
| 25. Occam's Razor | **Needs Work** | `Summary` (`206–223`) duplicates `<dl>` (`200–204`) and Matrix (`225–267`). |
| 26. Paradox of the Active User | **Pass** | Immediate links to `/tools/leak-test` (`197`), `/download` (`215`), and `/order` (`219`). |
| 27. Pareto Principle | **Needs Work** | Core objection (`3 seats + router .conf vs unlimited-device oversubscription & renewal jump`) is repeated 6 times instead of proved concisely. |
| 28. Parkinson's Law | **Pass** | `30s Wi-Fi Scan` (`312`) and `£1.99` 1st-month (`283`) minimize perceived setup effort. |
| 29. Postel's Law | **Needs Work** | `29` hardcoded `£` amounts in prose (`190–381`) fail to adapt to non-UK currencies alongside `[data-price]`. |
| 30. Tesler's Law | **Pass** | Router `.conf` explanation (`292`) clarifies how `1` router peer covers all household TVs/IoT cleanly. |

### Group 4: Interaction Mechanics & Conversion Friction (4)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 31. Information Scent | **Needs Work** | Missing Google Play / Microsoft Store trust strip in `206–223`, typo `"SWEEPRs"` (`377`), and `+180%`/`+216%` mismatch weaken trust scent. |
| 32. Visibility of System Status | **Needs Work** | Claims `"Dedicated Bare-Metal POPs"` (`320`) without live `/api/proof/live-stats` load/latency proof; `#mobileNavDrawer` resize leak (`nav.js:530`). |
| 33. Error Prevention | **Needs Work** | `£1.99` trial mention (`256, 283`) lacks Month-2 `£12.49/mo` renewal note; `+59px` mobile table overflow (`229`) lacks static `.edge-scroll-mask`. |
| 34. Fogg Behavior Model | **Needs Work** | High motivation (avoiding Surfshark One upsells & renewal spikes), but zero store badges, `+180%`/`+216%` drift, and missing SHA-256 checksum raise friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Targets Surfshark switchers frustrated by unlimited-device congestion, CAPTCHAs, and Surfshark One/Incogni upsells (`272, 277`); `<aside>` (`369–384`) leads to `/tools/vpn-renewal-price-checker`.
  2. *Signup & Trial/Checkout:* Sets `sessionStorage.setItem('sweepr_selected_plan','annual')` (`219, 315`) on `/order?plan=annual`. Does not expose an `/order?plan=monthly&offer=intro` CTA despite mentioning `£1.99` (`256, 283`).
  3. *Onboarding & Activation:* Links `/download` (`215, 311`) and `/setup/openwrt-wireguard-router` (`336`); **missing** Google Play (`com.sweepr.vpn`), Microsoft Store (`XPFPBXXLLG7604`), and Windows SHA-256.
  4. *Habit & Adoption:* Explains router `.conf` covering Smart TVs (`292`) + 30s Wi-Fi scanner + `10.64.0.1` ACR blocking (`296`).
  5. *Retention & Renewal:* Highlights `7-day email notice` (`377`, backed by `email--pre-renewal-notice`), `1-click portal cancellation`, and `14-day refund policy` (`283`).
  6. *Expansion & Advocacy:* Mentions `10.64.0.1 ACR shield` (`261, 296`), though omits explicit `+£14.99/yr` add-on pricing.
- **4 SaaS Concepts:**
  - *Time to Value:* `Run Free 30s Wi-Fi Scan` (`312`), `Audit Surfshark Renewal →` (`380`), `Test Surfshark for IPv6 & WebRTC Leaks →` (`197`).
  - *Self-Serve to Support Handoffs:* Footer `/support` (`400`) + `/setup/openwrt-wireguard-router` (`336`) + `/setup/steam-deck-vpn` (`341`).
  - *Lifecycle Messaging Alignment:* `line 377` aligns well with `server.mjs` `email--pre-renewal-notice` (`7-day email notice`), though `email--pre-renewal-notice` has a separate JPY bug (`server.mjs:5952`).
  - *Involuntary Churn Prevention:* States `1-click portal cancellation` (`283`) and `7-day email notice` (`377`).
- **Responsiveness (`1440 / 768 / 390`):**
  - Fixed `.glass-nav` overlap (`9/13/29px`); `390px` unmasked table overflow (`399/340px`, `+59px`); `11` prose blocks `>75ch` (`max 113ch`); `11` targets `<24px`; `#mobileNavDrawer` resize leak (`nav.js:530`).
- **Privacy / Legal Irony Check:**
  - `SWEEPR VPN (UK Sole Trader)` (`33, 391`), `SWEEPR VPN Engineering` (`33, 188`), and `GA4 G-7D28EEMNXX` (`45–50`, disclosed in `privacy.html`) pass `#220/#240`. JSON-LD `operatingSystem` (`33`) lists `iOS` unqualified.
- **OS / Desktop Edge States:**
  - `#currencySelectorMount` (`122` + `pricing-config.js:202`) redirects `DE/FR/ES` switchers off `/vs/surfshark` to `/de`, `/fr`, or `/es` homepage.
  - Primary CTA (`216`) is Windows-specific (`"Download ~723 KB Windows App"`) with zero Google Play or macOS hint nearby (unlike sibling pages).
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `<title>` (`58` decoded chars), `<meta description>` (`139` chars), `#direct-answer` (`50` words), `og-vs.png` (`22`), `speculationrules` (`406–440`), `0` `FAQPage`/`HowTo`/`VideoObject` — compliant with CI invariants.
  - WCAG 2.2 AA fails Target Size (`2.5.8`, `11` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `+180%` vs `+216%` Renewal Contradiction & Missing Apostrophe (`website/vs/surfshark.html:201, 374, 377`)
- **Before (`surfshark.html:201, 374, 377`):**
  > `201`: `Zero Renewal Multiplier (+0% vs +180%)`
  > `374`: `SURFSHARK • +216% RENEWAL AUDIT`
  > `377`: `See how Surfshark intro discounts climb at Year-2 renewal versus SWEEPRs locked £74.99/yr with 7-day email notice.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (`+180%` contradicts `+216%`; missing apostrophe `"SWEEPRs"`; hardcoded `£74.99/yr`), **B8**, and **D17 Peak-End Rule**.
  - *Round 2 (Draft & Critique):* Reconcile both to exact math from `line 257` (`£2.19/mo` = `£26.28/yr` jumping to `£50–£85+/yr` standard, ~`+180%–+220%` or `up to 3×`), fix `"SWEEPR's"`, and bind `<span data-price="annualStr">`.
  - *Round 3 (Refine & Critic Sign-Off):* Eliminates self-contradiction, fixes punctuation, preserves `7-day email notice` trust differentiator.
- **Final Iterated Rewrite (A-Grade):**
  > **201:** `Flat Renewal Rate (+0% vs ~+180% to +216% Hike)`
  > **374:** `SURFSHARK • UP TO +216% RENEWAL AUDIT`
  > **377:** `See how Surfshark's intro rate jumps at Year-2 renewal compared with SWEEPR's locked <span data-price="annualStr">£74.99</span>/yr plan (with 7-day advance renewal notice).`

### Item 2: Inaccurate `"Electron-style"` Client Claim (`website/vs/surfshark.html:252, 276–278`)
- **Before (`surfshark.html:252, 276–277`):**
  > `252`: `~120–130 MB Electron-style client with Bypasser/CleanWeb UI`
  > `276`: `2. Nord Security Consolidation & Electron Client Bloat`
  > `277`: `Following its merger with NordVPN’s parent organization, Surfshark’s ~120–130 MB desktop client increasingly foregrounds Bypasser split-tunneling, CleanWeb filter toggles, Surfshark One antivirus alerts, and Incogni data-removal upsells.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (Surfshark Windows uses `.NET/WPF` + WebView modules, not Electron — technical buyers will call out `"Electron-style"`), **B5** (focuses on framework speculation instead of footprint + upsell clutter), and **B9**.
  - *Round 2 (Draft & Critique):* Replace `"Electron-style"` / `"Electron Client Bloat"` with accurate `~120–130 MB multi-suite desktop app` framing, lead with buyer outcome (`Zero Antivirus Popups`), and include verifiable Windows `~723 KB` SHA-256 proof.
  - *Round 3 (Refine & Critic Sign-Off):* Factually bulletproof, scannable, outcome-first.
- **Final Iterated Rewrite (A-Grade):**
  > **Table Cell (`252`):** `~120–130 MB multi-suite desktop app with Bypasser, CleanWeb & One upsells`
  > **Section 2 (`276–278`):** `2. One ~723 KB Focused App Instead of a ~130 MB Upsell Suite` — `Following its merger under Nord Security, Surfshark's ~120–130 MB desktop app puts split-tunneling, CleanWeb toggles, Surfshark One antivirus prompts, and Incogni upsells into one heavy package. You get none of those popups in SWEEPR: just a ~723 KB Windows app (~7.6 MB macOS) running kernel WireGuard plus a free 30-second Home Wi-Fi device scanner.`

### Item 3: Takeaway Card Summary & Missing Trust/Store Footer (`website/vs/surfshark.html:206–223`)
- **Before (`surfshark.html:210, 212`):**
  > `210`: `Summary: Virtual Unlimited Slots vs Dedicated Bare-Metal Speed`
  > `212`: `Since merging under Nord Security in 2022, Surfshark has promoted “unlimited simultaneous connections” and its Nexus SDN IP rotator alongside CleanWeb filtering, Bypasser split-tunneling, and Surfshark One antivirus/Incogni upsells. In practice, unlimited-slot promos crowd shared virtual endpoints during evening hours while £2.19/mo introductory terms climb above £50–£85+/yr (up to £145/yr on bundled plans) at renewal. SWEEPR avoids oversubscription with 3 direct slots plus router .conf coverage, ~723 KB Windows packaging, and locked £74.99/yr renewals.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **B2/B10** (`73`-word paragraph repeats `<dl>` `201–203` and `272–283`), **B3** (`Nexus SDN IP rotator`, `oversubscription`), **B7** (entire trust footer with `14-Day Money-Back`, `0% Hike`, and Google Play CTA is missing), and **Pillar A** (hardcoded `£74.99/yr`).
  - *Round 2 (Draft & Critique):* Tighten `212` to 2 punchy buyer-split sentences, switch container to `emerald-*`, add `[data-price="annualStr"]`, and restore the trust strip + Google Play (`com.sweepr.vpn`) & Microsoft Store (`XPFPBXXLLG7604`) links.
  - *Round 3 (Refine & Critic Sign-Off):* Passes B1/B2/B7/B10 and Pillar A parity.
- **Final Iterated Rewrite (A-Grade):**
  > **Headline (`210`):** `3 Devices + Router Coverage Without Congested IPs or Year-2 Hikes`
  > **Body (`212`):** `Choose Surfshark if you only need lots of mobile logins on an intro promo and do not mind bundle prompts or higher renewal bills (£50–£145/yr). Choose SWEEPR (<span data-price="annualStr">£74.99</span>/yr locked) for bare-metal 10Gbps WireGuard, 3 direct slots plus unlimited router coverage via .conf, and a ~723 KB Windows app with a free 30-second Wi-Fi scanner.`
  > **Trust Footer (add below `222`):** `14-Day Money-Back Guarantee • 0% Year-2 Hike • 1-Click Portal Cancel • [Google Play] • [Microsoft Store]`

### Item 4: Section 3 Hardcoded Pricing & Em-Dash Cleanup (`website/vs/surfshark.html:282–283`)
- **Before (`surfshark.html:282–283`):**
  > `282`: `Surfshark’s upfront 24-month promo (~£2.19/mo) jumps sharply to £50–£85+/yr on standard renewals and £85–£145/yr on Surfshark One bundles—a classic introductory anchor designed around auto-renewal inertia.`
  > `283`: `SWEEPR refuses teaser-to-hike pricing: lock in £74.99/year (£6.25/mo), choose £48.99/6mo, or try month one for £1.99 with 1-click portal cancellation and a 14-day refund policy.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (em-dash + `"classic introductory anchor"` meta-marketing speak + `5` hardcoded SWEEPR GBP amounts), **B7** (omits `£12.49/mo` Month-2 standard rate), **B9** (`you/your`).
  - *Round 2 (Draft & Critique):* Strip `"classic introductory anchor"`, remove em-dash, bind all SWEEPR prices to `[data-price]`, and disclose Month-2 rate cleanly.
  - *Round 3 (Refine & Critic Sign-Off):* Direct, plain-English, dynamic currency parity, honest B7 disclosure.
- **Final Iterated Rewrite (A-Grade):**
  > **282:** `Surfshark's low 24-month teaser (~£2.19/mo) resets to £50–£85+/yr on standard plans and £85–£145/yr on Surfshark One bundles once auto-renewal kicks in.`
  > **283:** `SWEEPR keeps your rate flat: lock <span data-price="annualStr">£74.99</span>/yr (<span data-price="annualPerMonthStr">£6.25</span>/mo) or <span data-price="sixMonthStr">£48.99</span>/6mo forever, or test Month 1 for <span data-price="introStr">£1.99</span> (renews at <span data-price="monthlyStr">£12.49</span>/mo) with 1-click portal cancellation and a 14-day refund guarantee.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — Canonical URL `https://sweeprvpn.com/vs/surfshark` (`line 10`) and `sitemap.xml` count (`94`) are locked (`#129`, `#310`).
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — `<title>` (`line 7`, `58` chars) and `<meta description>` (`line 8`, `139` chars) must stay `<=60` / `<=160` decoded chars.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`lines 193–199`, `50` words) must remain `40–60` words.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — `line 33` `@graph` (`TechArticle`, `SoftwareApplication`, `BreadcrumbList`).
- `[TRIBUNAL_CANDIDATE: 5gram_dice_overlap_30pct]` — Rewriting Sections 1–3 (`lines 269–285`) must keep `<30%` 5-gram Dice overlap across `/vs/*` (`#207`).
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Related cards (`lines 330–366`) must preserve `0` orphans and depth `<=2` (`#203`).
- `[TRIBUNAL_CANDIDATE: order_cta_hooks]` — Preserve `sessionStorage.setItem('sweepr_selected_plan','annual')` (`lines 219, 315`) and add `data-store-cta="google_play"` with `utm_medium=vs_surfshark` if restoring the Google Play badge.
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Preserve `og-vs.png` (`line 22`), `<aside data-journey-intent="renewal_comparison">` (`lines 369–384`), and `speculationrules` (`lines 406–440`).

---

## 9. Actionable Fixes
1. **[P0] Reconcile `+180%` vs `+216%`, Fix `"Electron-style"` & `"SWEEPRs"` Typo (`website/vs/surfshark.html:201, 252, 276, 374, 377`):** `Effort: Low` | `Impact: High` — Align `201` and `374` to one verified hike figure (`~+180%–216%` / `Up to +216%`), replace `"Electron-style"` (`252, 276`) with `~120–130 MB multi-suite desktop app`, and fix `"SWEEPRs"` -> `"SWEEPR's"` (`377`).
2. **[P1] Replace Off-Brand `cyan-*` Classes With `emerald-*` (`website/vs/surfshark.html:206–208, 234–261, 331–345`):** `Effort: Low` | `Impact: High` — Convert all `cyan-*` border, badge, table-column, and Related card classes back to SWEEPR's `emerald-*` design tokens.
3. **[P1] Fix Fixed `.glass-nav` Top Overlap & Center Byline (`website/vs/surfshark.html:178, 188` & `website/style.css:119`):** `Effort: Low` | `Impact: High` — Update `<main>` `py-12` (`178`) to `pt-24 md:pt-28 pb-12 md:pb-16` (eliminating `9/13/29px` nav clipping) and add `justify-center` to `#eeat-author-byline` (`188`).
4. **[P1] Add Static `.edge-scroll-mask` to Widest Overflowing Table (`website/vs/surfshark.html:229`):** `Effort: Low` | `Impact: High` — Change `<div class="overflow-x-auto">` (`229`) to `<div class="overflow-x-auto edge-scroll-mask">` so `399/340px` (`+59px`) overflow on `390px` mobile shows clear horizontal scroll affordance immediately.
5. **[P1] Wrap All SWEEPR Prices in `[data-price]` (`website/vs/surfshark.html:190, 195, 201, 212, 283, 300, 377, 381`):** `Effort: Low` | `Impact: High` — Convert hardcoded SWEEPR GBP strings (`£74.99`, `£6.25`, `£48.99`, `£1.99`) to `<span data-price="...">` tags so `pricing-config.js` localizes all figures alongside lines `256` and `308`.
6. **[P1] Fix Tap Targets `<24px`, Prose `<=75ch`, Dark Banner Heading/CTA & Stale Hashes (`website/vs/surfshark.html:39–43, 188, 197, 269–285, 306, 315, 393–401`):** `Effort: Low` | `Impact: High` — Constrain prose to `max-w-[68ch]`, add `py-2 inline-flex` to `188, 197`, and footer links (`393–401`), change `<h3>` (`306`) to `<h2>`, fix secondary CTA (`315`) against `style.css:261–263`, and update hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
7. **[P2] Restore Google Play + Microsoft Store Proof Strip, Add SHA-256 & Fix Shared Dropdown/Drawer JS (`website/vs/surfshark.html:223`, `pricing-config.js:202`, `nav.js:530`):** `Effort: Med` | `Impact: Med` — Restore the trust/store strip (`14-Day Refund • 0% Hike • Google Play utm_medium=vs_surfshark • Microsoft Store XPFPBXXLLG7604`), surface Windows SHA-256 (`B2D1A295...`), and fix `#currencySelectorMount` redirect + `#mobileNavDrawer` resize leak.
