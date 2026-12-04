# Audit Report: `vs--cyberghost` (`/vs/cyberghost`)

## 1. Header Metadata

- **Slug:** `vs--cyberghost`
- **URL Route:** `/vs/cyberghost` (`https://sweeprvpn.com/vs/cyberghost`)
- **File Path:** `website/vs/cyberghost.html` (`455` lines)
- **Category:** `landing-seo`
- **Template Architecture:** `tailwind+style.css` (`tailwind.min.css?v=fbbf784c`, stale `style.css?v=a5eea768` vs disk `a9a7265c`, stale `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, stale `nav.js?v=e9ff01fc` vs disk `91af9eb5`, `#currencySelectorMount` at line `122`)
- **Overall Grade:** **C** (Strict Rubric: *Functional but Generic / Moderate Friction* — coherent emerald Tailwind branding and accurate canonical specs, pulled down by a self-contradiction on CyberGhost's client tech `Electron` vs `Qt`, fixed `.glass-nav` overlap across all 3 viewports, mixed-currency `[data-price]` vs `40` hardcoded GBP strings, dark banner `.btn` override, `#currencySelectorMount` EN/DE/FR/ES redirect trap, and `#mobileNavDrawer` desktop leak)
- **Pillar Grades:** `A: C` | `B: C` | `C: C` | `D: C` | `E: C`
- **Viewport Status (Live M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **`1440×900` (Desktop):** `HTTP 200`, `scrollWidth: 1425px` (`overflowPx: -15`), `.glass-nav` **fixed** (`73px` tall, `<main>` `padding-top: 64px` from `py-16` -> **`overlapPx: 9px`** on `<article>`), `maxCharsPerLine: 107ch` (`median: 84ch`, `11` prose blocks `>75ch`), `realFailureCount: 0` (`minContrast: 1` flagged only on hidden/dark-gradient overlay check; `0` real contrast failures), `tapTargets <24px: 12` / `<44px: 13`, `table: 846/846px` (`withoutMaskCount: 1`).
  - **`768×1024` (Tablet):** `HTTP 200`, `scrollWidth: 753px` (`overflowPx: -15`), `.glass-nav` **fixed** (`77px` tall, `<main>` `padding-top: 64px` -> **`overlapPx: 13px`** on `<article>`), `maxCharsPerLine: 84ch` (`median: 80ch`, `9` prose blocks `>75ch`), `realFailureCount: 0`, `tapTargets <24px: 12` / `<44px: 13`, `table: 703/703px` (`withoutMaskCount: 1`).
  - **`390×844` (Mobile):** `HTTP 200`, `scrollWidth: 390px` (`overflowPx: 0`), `.glass-nav` **fixed** (`77px` tall, `<main>` `padding-top: 48px` from `py-12` at line `178` -> **`overlapPx: 29px`** on `<article>`), `maxCharsPerLine: 46ch` (`median: 37ch`, `0` blocks `>75ch`), `realFailureCount: 0`, `tapTargets <24px: 11` (`Verified via Cryptographic Warrant Canary` `244×16px` at `188`, `#direct-answer` link `262.7×32px` at `197` [height `32px`, note `Measure Peak-Hour ISP Shaping` `195.1×16px` at `222`, and `8` footer links `20px` tall at `406-414`]) / `<44px: 13` (includes `a.flex.items-center` brand `148.3×40px` at `60`), `table` (`lines 232-233`): **`365px` vs `340px`** parent (`overflowsParent: true`, `hasOverflowClass: true`, `hasEdgeScrollMask: false` in static HTML, `withoutMaskCount: 1`).
  - **Interactive State Bugs (M2):** Opening `#mobileNavDrawer` at `390px` and resizing to `1440px` leaves `body.style.overflow = "hidden"` and `drawer.style.display = "block"` visibly open on desktop (`nav.js:530` overrides `.md:hidden`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:**
  - **Passes on Competitor Framing:** Accurately targets CyberGhost's Bucharest, Romania jurisdiction (`outside 14-Eyes` at `212`), `Kape Technologies` parent (`212, 265`), `>160 MB` suite (`190, 245, 285`), hard `7-device` slot ceiling where OS reinstalls eat slot counters (`190, 250, 280`), and 24-month teaser jump to `£75–£115/yr` in Year 3 (`255, 280, 308`).
  - **Fails on Redundant Takeaway & Sections:** `Key Takeaway` (`206-226`) and `Section 1` (`278-282`) repeat the exact same facts verbatim, while `Section 2` (`284-287`) and `Section 3` (`289-292`) repeat standard SWEEPR boilerplate (`~723 KB`, `8` POPs, `tmpfs /run/sweepr`, `30s ARP/mDNS`, `+£14.99/yr`).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Exact Windows byte count (`740,112 B` at `202`), `65` Smart-TV ACR telemetry domains (`203`), `8` named POP cities (`286`), `tmpfs /run/sweepr 8h TTL` (`286`), and `UPnP/Telnet` gateway checks (`291`).
  - **Gaps:** (1) Zero Windows `.exe` SHA-256 checksum (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`); (2) Zero live `/api/proof/live-stats` POP latency or iPerf3/screenshot proof; (3) Zero Google Play (`com.sweepr.vpn`) or Microsoft Store (`XPFPBXXLLG7604`) links; (4) No example WireGuard `.conf` snippet showing how 1 router config covers unlimited screens.
- **Mechanism Over Adjectives:** Good technical framing on kernel WireGuard + `UDP 443` alternate port (`286`) and `10.64.0.1` ACR sinkhole (`203, 269`), though `14-Eyes`, `ARP/mDNS/OUI`, `tmpfs`, `UPnP/Telnet`, and `ACR` lack quick reader-friendly glosses.
- **Opinionated POV:** Balanced and fair — explicitly credits CyberGhost's Romanian non-14-Eyes domicile (`212, 290`) while explaining why jurisdiction alone doesn't protect your LAN from smart-TV spying or Year-3 billing spikes.
- **AI Clichés & Formatting Tells:** `6` em-dashes (`23, 33, 280, 286, 300, 316`), corner ribbon badge (`Desktop & Router Audit` at `207-209`), and repetitive 3-section / 3-FAQ card rhythm.
- **Cross-Page & Product Truth Inconsistencies:**
  1. **Self-Contradiction on CyberGhost Client Stack (`line 202` vs `line 245`):** `<dl>` spec box (`line 202`) writes `"Installer Weight (~723 KB vs Electron)"`, whereas the comparison table (`line 245`) correctly describes CyberGhost as `">160 MB Qt/service suite"`. CyberGhost's desktop client uses Qt (not Electron).
  2. **Mixed-Currency Bug (`lines 220, 254, 316` vs `40` hardcoded `£` strings):** Only `6` `[data-price]` tags (`220, 254, 316`) update dynamically via `pricing-config.js:393`, while `40` GBP strings remain hardcoded (`195, 201, 280-281, 291, 308, 324, 389, 394`) — showing international visitors `$7.50` / `€89.99` beside `£74.99` and `+£14.99/yr` on the same page!
  3. **JSON-LD `iOS` Pre-Launch Nuance (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` without noting native Apple App Store is pre-launch (`#220/#240`).
  4. **Canonical Truth Verified:** `~723 KB` (`740,112 B`) Windows C#/WebView2 (`202, 285`), `~7.6 MB` macOS (`212, 244, 285`), `~14.6 MB` Android (`244, 285`), `3` direct seats + unlimited router (`249, 281`), `8` POPs (`286`), `£74.99/yr`, `£48.99/6mo`, `£1.99` / `£12.49/mo`, `+£14.99/yr` (`254, 259, 281, 291`), `SWEEPR VPN (UK Sole Trader)` (`33, 404`), `SWEEPR VPN Engineering` (`33, 188`). Zero AmneziaWG/TCP 443/live Monero/streaming-bypass claims.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Verdict | Page-Specific Evidence (`website/vs/cyberghost.html`) |
|---|---|---|
| **B1. Front-Load Information (Inverted Pyramid & F-Pattern)** | **Needs Work** | `#direct-answer` (`193-199`) is clear, but then `<dl>` (`200-204`) and `Key Takeaway` (`206-226`) repeat the same thesis before the main comparison table (`233`). |
| **B2. Scannability** | **Needs Work** | Table (`233-273`) and Related grid (`338-379`) scan well; however, `11` prose blocks exceed `75ch` at `1440px` (`max 107ch`, `median 84ch`), and sections `1–3` (`278-292`) have zero bullet formatting. |
| **B3. Plain Everyday Language for Networking Jargon** | **Fail** | Uses `14-Eyes alliance` (`212`), `NAT firewalls` (`286`), `tmpfs` (`286`), `ARP/mDNS/OUI` (`259, 291`), `UPnP/Telnet exposure` (`291`), `peering` (`286`), and `ACR` (`203, 269, 290`) with no plain-English definitions. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Download ~723 KB Windows Scanner"` (`216`) and `"Calculate CyberGhost Hike →"` (`393`) are strong, while `"Pricing"` (`66`), `"Get SWEEPR VPN"` (`125`), and `"Lock £74.99/yr Plan →"` (`324`, lacking `[data-price]`) are less specific. |
| **B5. User Outcomes Over Features** | **Needs Work** | Focuses heavily on `"OS reinstalls eat slot counters"` (`250`) and `"background updater services"` (`285`) — good concrete friction! — yet `Section 3` (`289-292`) slips into dry protocol lists (`"ARP/mDNS/OUI"`, `"UPnP/Telnet"`). |
| **B6. Progressive Disclosure** | **Needs Work** | Displays `#direct-answer`, `<dl>`, `Key Takeaway`, `Matrix`, `3` sections, `3` FAQs, dark CTA banner, `10` related cards, and `<aside>` sequentially with zero collapsible summaries. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | No Microsoft Authenticode/SmartScreen reassurance or SHA-256 hash near `/download` (`215, 319`), no explanation of 1-click portal cancel (`only 14-day refund policy` at `308, 328`), and `"Measure Peak-Hour ISP Shaping"` (`222`) sits right-aligned as a tiny `16px`-tall link (`ml-auto`). |
| **B8. Consistent Voice & Context-Adapted Tone** | **Needs Work** | Calm engineering tone undermined by the `Electron` (`202`) vs `Qt` (`245`) contradiction and mixed currencies (`$6.25/mo` vs `£74.99/yr` when localized). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `Key Takeaway` (`212`) and `Section 2` (`285-286`) use third-person framing; FAQ (`299-308`) and `Section 1` (`281`) handle `"your"` much better. |
| **B10. Eliminate Redundancy** | **Fail** | `Key Takeaway` (`206-226`) and `Section 1` (`278-282`) duplicate identical numbers (`>160 MB`, `7-device`, `£75–£115/yr`, `£74.99/yr`, `30s ARP`), while `~723 KB Win / ~7.6 MB Mac` appears 6 times (`195, 212, 244, 285, 304, 330`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Moderate. The `10`-card Related grid (`338-379`) and comparison matrix (`233-273`) have good structure, but the corner ribbon `"Desktop & Router Audit"` (`207-209`) and duplicate `Key Takeaway` prose (`210-213`) add clutter without new data.
- **AI Template Tells & Visual Craft:**
  - **Fixed `.glass-nav` Overlap (M2 Critical):** `style.css:119` (`position: fixed`) overrides `.sticky` (`line 58`). Because `<main>` uses `py-12 md:py-16` (`line 178`), `.glass-nav` overlaps `<article>` by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
  - **Dark Banner Secondary Button CSS Override (`line 323`):** `class="btn btn-big"` on the dark gradient card (`313`) inherits `style.css:261-263` `--bg-subtle` off-white styling instead of a tailored dark-surface outline style, looking jarring next to `.btn-go` (`319`).
  - **Dark Banner Heading Hierarchy (`line 314`):** Uses `<h3>` (`314`) directly after FAQ `<h3>`s (`299, 303, 307`) even though it introduces a standalone top-level conversion card (`<h2>` landmark).
  - **Unmasked `390px` Table Overflow (`lines 232-233`):** Static HTML lacks `.edge-scroll-mask` (`365px` vs `340px` parent at `390px`; `nav.js:155-157` adds it only for non-webdriver UAs after DOM load).
  - **Desktop Prose Width (`1440×900`):** `11` prose blocks exceed `75ch` (`max: 107ch`, `median: 84ch`).
  - **Small Mobile Tap Targets (`390×844`):** `11` targets `<24px` (`canary` `16px` at `188`, `Measure Peak-Hour ISP Shaping` `16px` at `222`, `8` footer links `20px` at `406-414`, `#direct-answer` link `32px` height / narrow links) and `13` `<44px` (`brand` `148.3×40px` at `60`).
  - **Stale Asset Hashes (`lines 39-43`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
  - **`#mobileNavDrawer` Desktop Leak (`nav.js:530`):** Resizing from `390px` open drawer to `1440px` leaves `drawer.style.display = "block"` and `body.style.overflow = "hidden"` active on desktop.

### Mandatory "What to Delete / Cut" List
1. **Delete duplicate `Key Takeaway` prose (`lines 206-226`) OR merge it with `Section 1` (`lines 278-282`):** Eliminates verbatim repetition of `>160 MB`, `7-device`, `£75–£115/yr`, and `£74.99/yr` before the table.
2. **Delete the decorative corner ribbon (`lines 207-209` `Desktop & Router Audit`):** Unnecessary visual badge tell (`AI-card` corner tag) if `Key Takeaway` is kept.
3. **Delete `Electron` misstatement (`line 202`):** Replace `(~723 KB vs Electron)` with `(~723 KB vs >160 MB Qt)`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | UI/UX Law | Verdict | Page-Specific Evidence |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Needs Work** | Light Mineral Paper theme looks solid, but `.glass-nav` clipping (`9/13/29px`), off-white `btn btn-big` (`323`) on dark slate (`313`), and `#mobileNavDrawer` desktop leak (`nav.js:530`) break polish. |
| | 2 | Common Region | **Pass** | Rounded white cards (`206, 228, 278, 295`), `#direct-answer` (`193`), and `<aside>` (`382`) group sections cleanly. |
| | 3 | Proximity | **Needs Work** | Footer links (`406-414`) sit at `20px` height; `ml-auto` link (`222`) floats away from the two primary CTAs (`215, 219`). |
| | 4 | Law of Prägnanz | **Needs Work** | `<dl>` (`200-204`) + `Key Takeaway` (`206-226`) + `Section 1` (`278-282`) add redundant card containers before and after the matrix. |
| | 5 | Similarity | **Pass** | Consistent `emerald-700`/`emerald-50` semantic styling on SWEEPR card (`206`), table column (`237-269`), related cards (`339-378`), and `<aside>` (`382`). |
| | 6 | Uniform Connectedness | **Pass** | Comparison table (`233-273`) and `<dl>` (`200-204`) connect attribute rows clearly. |
| | 7 | Von Restorff Effect | **Needs Work** | Corner ribbon (`207-209`) steals top-right eye attention inside `Key Takeaway` away from the primary CTA (`215`); dark banner secondary button (`323`) pops awkwardly in off-white `--bg-subtle`. |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Needs Work** | `10` related guide cards (`338-379`) + `9` footer links (`406-414`) + `3` buttons inside `Key Takeaway` (`215, 219, 222`). |
| | 9 | Chunking | **Needs Work** | Body sections (`278-292`) run `107ch` wide without scannable bullet lists. |
| | 10 | Cognitive Bias (Anchoring/Loss Aversion) | **Pass** | Effective Year-3 price-cliff anchor (`£75–£115/yr` CyberGhost vs `£74.99/yr` flat forever at `254-255, 280`). |
| | 11 | Cognitive Load | **Needs Work** | Unexplained `14-Eyes` (`212`), `tmpfs` (`286`), `ARP/mDNS/OUI`, `UPnP/Telnet` (`291`), and mixed currency (`$6.25` vs `£74.99` when non-UK) increase mental effort. |
| | 12 | Flow | **Needs Work** | `#currencySelectorMount` (`122`) redirects `DE/FR/ES` users back to `/de`, `/fr`, `/es` homepage (`pricing-config.js:202`), breaking comparison flow completely. |
| | 13 | Goal-Gradient Effect | **Pass** | Clear progression from `#direct-answer` leak test -> matrix -> `/download` or `/order?plan=annual` (`219, 323, 394`) with `sessionStorage` plan pre-selection. |
| | 14 | Hick's Law | **Needs Work** | `3` competing actions in `Key Takeaway` (`215, 219, 222`) plus `10` related cards (`338-379`) slow choice resolution. |
| | 15 | Mental Model | **Fail** | Contradicting `Electron` (`202`) vs `Qt/service suite` (`245`) on the same page breaks technical credibility; `#currencySelectorMount` (`122`) looks like a currency switcher ID (`currencySelectorMount`) yet renders a language switcher (`EN/DE/FR/ES`) that leaves the page (`pricing-config.js:202`). |
| | 16 | Miller's Law | **Needs Work** | `10` related cards (`338-379`) and `9` footer links (`406-414`) push working memory limits. |
| | 17 | Peak-End Rule | **Pass** | `<aside data-journey-intent>` (`382-397`) provides a focused `Calculate CyberGhost Hike` / `Lock £74.99/yr Now` close, though `394` lacks `[data-price]`. |
| | 18 | Selective Attention | **Needs Work** | `.glass-nav` overlap (`9/13/29px`) clips the top of `<article>` badge (`182`), and corner ribbon (`207`) pulls focus from the CTA. |
| | 19 | Serial Position Effect | **Pass** | Strong `#direct-answer` lead and `<aside>` finish. |
| | 20 | Working Memory | **Needs Work** | Mixed-currency (`6` `[data-price]` vs `40` hardcoded `£`) forces non-UK buyers to recalculate `£74.99/yr` and `+£14.99/yr` against localized `[data-price]` amounts. |
| | 21 | Zeigarnik Effect | **Pass** | `#direct-answer` (`197`) and `<aside>` (`389-393`) prompt unresolved checks (`Check If Your CyberGhost Tunnel Leaks DNS`, `Calculate CyberGhost Year-2 Renewal Escalation`). |
| **System & Design Principles (9)** | 22 | Doherty Threshold (`<400ms`) | **Pass** | Static Tailwind + `style.css` + `speculationrules` (`419-453`) loads rapidly. |
| | 23 | Fitts's Law | **Fail** | `390px`: `11` targets `<24px` (`188, 222, 406-414`), `13` `<44px` (includes `60` brand logo `40px` tall); `1440px/768px`: `12` `<24px`, `13` `<44px`. |
| | 24 | Jakob's Law | **Pass** | Follows standard SaaS light-mode header, comparison table, FAQ, and dark CTA banner layout. |
| | 25 | Occam's Razor | **Needs Work** | `Key Takeaway` (`206-226`) duplicates `Section 1` (`278-282`), and corner ribbon (`207-209`) adds superfluous chrome. |
| | 26 | Paradox of the Active User | **Pass** | `#direct-answer` (`193-199`) + Matrix (`233-273`) let skimmers evaluate in seconds. |
| | 27 | Pareto Principle | **Pass** | Focuses squarely on the top 3 CyberGhost pain points (Year-3 hike, 160 MB suite bloat, rigid 7-slot counter). |
| | 28 | Parkinson's Law | **Pass** | Tight `455`-line template scope without filler essays. |
| | 29 | Postel's Law | **Fail** | `#currencySelectorMount` (`122`) redirects `DE/FR/ES` visitors away to `/de`, `/fr`, `/es` (`pricing-config.js:202`) instead of keeping them on `/vs/cyberghost`, and `pricing-config.js:393` leaves `40` hardcoded `£` strings unlocalized. |
| | 30 | Tesler's Law | **Needs Work** | Unexplained `tmpfs`, `ARP/mDNS/OUI`, `UPnP/Telnet`, and `14-Eyes` (`212, 286, 291`). |
| **Interaction Mechanics & Conversion Friction (4)** | 31 | Information Scent | **Needs Work** | `#currencySelectorMount` language dropdown promises localized page viewing but redirects to homepages (`pricing-config.js:202`); `Lock £74.99/yr Plan` (`324`) doesn't show localized `[data-price]`. |
| | 32 | Visibility of System Status | **Needs Work** | `390px` comparison table (`232-233`) lacks `.edge-scroll-mask` in static HTML (`365/340px`); `#mobileNavDrawer` (`nav.js:530`) gets stuck `display: block` if resized to `1440px`. |
| | 33 | Error Prevention | **Needs Work** | No Authenticode/SmartScreen microcopy on `/download` (`215, 319`), and no confirmation/note that `3` simultaneous seats exclude unlimited router clients (`handled well in 249` though). |
| | 34 | Fogg Behavior Model | **Needs Work** | Motivation is high (avoiding `£75–£115/yr` renewal + `7-slot` lockout), but mixed currency (`40` hardcoded `£` strings), lack of Trust/SHA-256 proof, and `btn btn-big` contrast/style mismatch (`323`) reduce prompt clarity. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Strong CyberGhost renewal/slot critique (`250, 280`), marred by `Electron` vs `Qt` contradiction (`202` vs `245`).
  2. *Signup & Trial/Checkout:* Includes 3 direct `/order?plan=annual` CTAs (`219, 323, 394`), with `sessionStorage.setItem('sweepr_selected_plan','annual')` on `219, 323` (`394` omits the `sessionStorage` `onclick`!).
  3. *Onboarding & Activation:* Explains router `.conf` offloading to save the 3 direct device slots (`281`), though omits `/dashboard` QR / `.conf` generation steps and mobile iOS `.mobileconfig` pre-launch note.
  4. *Habit & Adoption / 5. Retention & Renewal / 6. Expansion:* Covers `14-day refund` (`308, 328`), `0%` Year-2/3 renewal hike (`254, 281`), and `+£14.99/yr` Wi-Fi Radar (`259, 291`); omits Google Play (`com.sweepr.vpn`) & Microsoft Store (`XPFPBXXLLG7604`) links.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Good direct `/download` + `/order?plan=annual` paths, slowed slightly by missing Authenticode reassurance and `394` missing `sessionStorage` pre-select.
  - *Self-Serve to Support Handoffs:* Links `/tools/leak-test` (`197`), `/tools/isp-throttling-test` (`222`), `/tools/vpn-renewal-price-checker` (`393`), `/support` (`413`).
  - *Lifecycle Messaging Alignment:* Canonical specs match (`£74.99/yr`, `£48.99/6mo`, `£1.99` / `£12.49/mo`, `+£14.99/yr`, `3` seats + router, `SWEEPR VPN (UK Sole Trader)`).
  - *Involuntary Churn Prevention:* N/A on acquisition comparison page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `1440px`: `.glass-nav` overlaps `<article>` by **`9px`**; `11` prose blocks `>75ch` (`max 107ch`, `median 84ch`).
  - `768px`: `.glass-nav` overlaps `<article>` by **`13px`**; `9` prose blocks `>75ch` (`max 84ch`).
  - `390px`: `.glass-nav` overlaps `<article>` by **`29px`**; table (`233`) overflows `365/340px` without static `.edge-scroll-mask`; `11` targets `<24px`, `13` `<44px`; `#mobileNavDrawer` resize leak (`nav.js:530`).
- **Privacy / Legal Irony Check:**
  - Intentional GA4 (`G-7D28EEMNXX` at `45-51`), zero ad pixels, canonical `SWEEPR VPN (UK Sole Trader)` (`33, 404`) and `SWEEPR VPN Engineering` (`33, 188`).
- **OS & Desktop Edge States:**
  - `nav.js:620-642` rewrites `/download` links (`124, 215, 319`) per OS (and `#mobileInstallHelperSheet` works cleanly here because `tailwind.min.css` is loaded).
  - **`#currencySelectorMount` Trap (`line 122` + `pricing-config.js:202`):** Selecting `DE`, `FR`, or `ES` redirects the user away from `/vs/cyberghost` to `/de`, `/fr`, or `/es` homepage.
  - Missing SHA-256 (`B2D1A295...`) & SmartScreen reassurance.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`line 7`): `55` chars (`<=60` pass); `<meta description>` (`line 8`): `146` chars (`<=160` pass); `og:image` (`22`): `og-vs.png` (pass); `speculationrules` (`419-453`, pass); `#direct-answer` (`193-199`, `49` words, pass); `@graph` JSON-LD (`33`), zero `FAQPage`/`HowTo`/`VideoObject` (pass).
  - WCAG 2.2 AA: `0` real contrast failures; structural heading jump at dark CTA banner (`<h3>` at `314` should be `<h2>`); fails **2.5.8 Target Size (Minimum)** (`11` targets `<24px` at `390px`: `188, 222, 406-414`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `Electron` vs `Qt` Contradiction (`line 202`)
- **Before (`website/vs/cyberghost.html:202`):**
  > `<dt class="font-bold text-gray-900 mb-1">Installer Weight (~723 KB vs Electron)</dt><dd>Native Windows binary (740,112 B) avoids heavy desktop background updaters and in-app promotional banners.</dd>`
- **Round 1 (Critique — Pillar A, D15 Mental Model):** Line `202` labels CyberGhost `Electron`, contradicting line `245` (`">160 MB Qt/service suite"`). CyberGhost's desktop app is Qt, not Electron.
- **Round 2 (Refine — Pillar A, B3):** Align `202` with `245` (`>160 MB Qt suite`) and sharpen the user-facing consequence (no background updater daemons or promo banners).
- **Round 3 (Critic Sign-off):** Eliminates internal contradiction, cites verified `740,112 B` Windows size, zero jargon overload. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<dt class="font-bold text-gray-900 mb-1">Installer Weight (~723 KB vs &gt;160 MB Qt)</dt><dd>Compact 740,112 B Windows binary runs without CyberGhost's &gt;160 MB Qt suite, background updater services, or in-app promo banners.</dd>`

### Item 2: Mixed-Currency Hardcoded Buttons & Banner (`lines 316, 324, 389, 394`)
- **Before (`website/vs/cyberghost.html:324, 389, 394`):**
  > `Lock £74.99/yr Plan &rarr;` (`line 324`)  
  > `Calculate CyberGhost Year-2 Renewal Escalation vs Flat £74.99/yr` (`line 389`)  
  > `Lock £74.99/yr Now` (`line 394`)
- **Round 1 (Critique — Pillar A, B8, D20 Working Memory):** Line `316` uses `<span data-price="annualStr">£74.99</span>/yr`, so a US visitor sees `$95.99/yr` in the paragraph and `Lock £74.99/yr Plan` on the button immediately below (`324`)! Also `394` omits the `sessionStorage.setItem('sweepr_selected_plan','annual')` hook present on `219` & `323`.
- **Round 2 (Refine — Pillar B4, B8, E):** Wrap `324`, `389`, and `394` annual figures in `<span data-price="annualStr">£74.99</span>`, add `sessionStorage` hook on `394`, and clarify Year-3 CyberGhost renewal (`Year-3` at `389`, matching `255, 280` — note `389` says `Year-2`, whereas CyberGhost's 2-year promo spikes in **Year 3**!).
- **Round 3 (Critic Sign-off):** Fixes currency drift AND fixes `Year-2` vs `Year-3` CyberGhost term drift (`389` vs `255, 280, 308`). **Approved (Grade A).**
- **Final Iterated Rewrite:**
  - `line 324`: `Lock <span data-price="annualStr">£74.99</span>/yr Plan &rarr;`
  - `line 389`: `Calculate CyberGhost Year-3 Renewal Escalation vs Flat <span data-price="annualStr">£74.99</span>/yr`
  - `line 394`: `<a href="/order?plan=annual" onclick="try{sessionStorage.setItem('sweepr_selected_plan','annual')}catch(e){}" ...><span>Lock <span data-price="annualStr">£74.99</span>/yr Now</span></a>`

### Item 3: Jargon-Heavy Section 3 (`lines 289-292`)
- **Before (`website/vs/cyberghost.html:289-292`):**
  > `Privacy does not end at Romania’s border laws if an unknown neighbor’s smartphone or chatty Samsung/LG Smart TV sits unmonitored on your home Wi-Fi. CyberGhost checks only the outbound VPN socket on seven endpoints.` (`290`)  
  > `Every SWEEPR install includes a free 30-second ARP/mDNS/OUI scanner that lists every device on your router, checks gateway UPnP/Telnet exposure, and pairs with our optional Wi-Fi Radar & Smart-TV Shield (+£14.99/yr) to alert you on unfamiliar MAC joins.` (`291`)
- **Round 1 (Critique — Pillar B3, B5, B9):** `"outbound VPN socket"`, `"ARP/mDNS/OUI"`, `"UPnP/Telnet exposure"`, and `"unfamiliar MAC joins"` alienate non-engineers; `+£14.99/yr` lacks `[data-price="addonAnnualStr"]` (missing in `pricing-config.js`? Actually `pricing-config.js:279` computes `addonAnnual` — check if `addonAnnualStr` exists or use `£14.99/yr` safely while updating `pricing-config.js` to expose `addonAnnualStr`).
- **Round 2 (Refine — Pillar B3, B5, B9):** Keep the great neighbor/Smart-TV hook (`290`), translate `ARP/mDNS/OUI`, `UPnP/Telnet`, and `MAC joins` into plain outcomes (`identifies every phone, camera, and TV by manufacturer`, `checks for risky open router ports`, `alerts you when an unrecognized device connects`).
- **Round 3 (Critic Sign-off):** Retains mechanism accuracy in parentheses without blocking reader comprehension, speaks directly to `"your"`. **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<p class="text-gray-700 leading-relaxed mb-3">Strong Romanian privacy laws will not stop an unknown device on your home Wi-Fi or a Smart TV logging what you watch. CyberGhost only encrypts traffic leaving seven individual apps.</p>`  
  > `<p class="text-gray-700 leading-relaxed">Every SWEEPR install includes a free 30-second Wi-Fi scanner (ARP/mDNS) that names every phone, camera, and TV on your router by manufacturer and flags risky open router ports (UPnP/Telnet). Pair it with the optional Wi-Fi Radar &amp; Smart-TV Shield (+£14.99/yr) to get instant alerts whenever a new device joins.</p>`

### Item 4: Redundant `Key Takeaway` vs `Section 1` (`lines 210-213` vs `279-282`)
- **Before (`website/vs/cyberghost.html:210-213`):**
  > `<h2>Key Takeaway: Lean Binary vs Multi-Tab Desktop Suite</h2>`  
  > `<p>CyberGhost operates out of Bucharest, Romania (outside the 14-Eyes alliance), though its parent Kape Technologies pairs heavy desktop installers (&gt;160 MB) with a strict 7-device hardware counter and long 24-month contracts that jump steeply in Year 3. SWEEPR trims the desktop client down to ~723 KB Win / ~7.6 MB Mac, removes Year-2 price inflation, and lets a single router config guard every screen at home.</p>`
- **Round 1 (Critique — Pillar B1, B10, Pillar C Delete/Cut):** Repeats `Section 1` (`279-282`), `Section 2` (`285`), and `Direct Answer` (`195`) nearly word-for-word, and pairs with the decorative corner ribbon (`207-209`).
- **Round 2 (Refine — Pillar B1, B5, B10):** Condense `Key Takeaway` into a crisp 2-bullet decision rule ("Choose CyberGhost if..." vs "Choose SWEEPR if...") with Authenticode/SHA-256 trust microcopy above the CTAs, removing the corner ribbon.
- **Round 3 (Critic Sign-off):** High-scannability decision heuristic (`B2`, `B6`, `B10`), eliminates redundancy, builds SmartScreen trust (`B7`). **Approved (Grade A).**
- **Final Iterated Rewrite:**
  > `<h2>Which One Fits Your Setup?</h2>`  
  > `<ul><li><strong>Stay with CyberGhost</strong> if you want specialty streaming server tabs and a multi-year 24-month promo lock.</li><li><strong>Switch to SWEEPR</strong> if you want a ~723 KB Windows app (Microsoft Authenticode-signed, zero background updaters), unlimited router coverage via standard WireGuard <code>.conf</code>, and a flat <span data-price="annualStr">£74.99</span>/yr price that never jumps in Year 3.</li></ul>`

---

## 8. Protected-Registry / Tribunal Flags

- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — URL `/vs/cyberghost` (`line 10`) and `sitemap.xml` (`94` URLs) are locked under `#129/#310`.
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — Keep `<title>` (`55` chars at `7`) and `<meta description>` (`146` chars at `8`) within `<=60` / `<=160`.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`193-199`, `49` words) must remain `40–60` words with `/tools/leak-test` link preserved.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — Preserve `@graph` (`33`), zero `FAQPage`/`HowTo`/`VideoObject`; any `iOS (pre-launch)` note in `operatingSystem` (`33`) touches `#220/#240`.
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Preserve the 10-card `Next Technical Comparisons & Router Guides` internal links (`338-379`).
- `[TRIBUNAL_CANDIDATE: order_cta_hooks]` — Preserve `rel="nofollow" href="/order?plan=annual"` and `sessionStorage.setItem('sweepr_selected_plan','annual')` on `219, 323` (and add to `394`).
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Keep `og-vs.png` (`22`), `<aside data-journey-intent="renewal_comparison">` (`382-397`), and `<script type="speculationrules">` (`419-453`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `<30%` 5-gram Dice overlap, `#eeat-author-byline` (`188`), `SWEEPR VPN (UK Sole Trader)` (`33, 404`), `#mobileNavDrawer` (`135-175`), and `<body> overflow-x-hidden` (`55`).

---

## 9. Actionable Fixes

1. **[P1] Fix fixed `.glass-nav` overlap (`9/13/29px`) on `<main>`** (`Effort: Low`, `Impact: High`)
   - **Target:** `website/vs/cyberghost.html:178` (and `website/style.css:119`)
   - **Fix:** Change `<main class="max-w-4xl mx-auto px-6 py-12 md:py-16">` (`line 178`) to `pt-24 pb-12 md:pt-28 md:pb-16` (or remove `position: fixed` override in `style.css:119` so `.sticky` works natively) to eliminate `9/13/29px` navbar clipping.
2. **[P1] Fix `Electron` (`line 202`) vs `Qt` (`line 245`) contradiction & `Year-2` (`389`) vs `Year-3` (`255`) drift** (`Effort: Low`, `Impact: High`)
   - **Target:** `website/vs/cyberghost.html:202, 389`
   - **Fix:** Update `line 202` from `vs Electron` to `vs >160 MB Qt` and `line 389` from `Year-2 Renewal Escalation` to `Year-3 Renewal Escalation`.
3. **[P1] Fix mixed-currency `[data-price]` vs `40` hardcoded `£` strings & `#currencySelectorMount` trap** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/cyberghost.html:195, 201, 281, 291, 308, 324, 389, 394` & `website/pricing-config.js:202, 393`
   - **Fix:** Bind all SWEEPR prices (including `324`, `389`, `394`, and add-on/6-mo/intro strings) to `[data-price]` spans, add `sessionStorage` hook on `394`, and in `pricing-config.js:202` keep `/vs/*` users on the current page (changing currency without redirecting to `/de|/fr|/es` homepages).
4. **[P1] Wrap table in static `.edge-scroll-mask`, fix dark banner `btn btn-big` (`323`) & `<h3>` (`314`), and refresh `?v=` hashes** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/cyberghost.html:39-43, 232, 314, 323`
   - **Fix:** Add `edge-scroll-mask` to `<div class="overflow-x-auto edge-scroll-mask">` (`232`), promote `<h3>` (`314`) to `<h2>`, style `323` as dark-surface secondary (`btn border-white/25 bg-white/10 text-white` with higher specificity than `style.css:261`), and update `?v=` hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
5. **[P1] Add Proof of Work (SHA-256 + Authenticode + Play/MS Store links)** (`Effort: Med`, `Impact: High`)
   - **Target:** `website/vs/cyberghost.html:214-225, 285`
   - **Fix:** Surface Windows `.exe` SHA-256 (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), Microsoft Store (`XPFPBXXLLG7604`), and Google Play (`com.sweepr.vpn`) links with Authenticode microcopy.
6. **[P2] Fix desktop prose `>75ch` (`107ch`), `<24px`/`<44px` mobile tap targets & `#mobileNavDrawer` resize leak** (`Effort: Low`, `Impact: Med`)
   - **Target:** `website/vs/cyberghost.html:60, 188, 197, 222, 278-292, 406-414` & `website/nav.js:530`
   - **Fix:** Add `max-w-prose` (`65ch`) to body prose paragraphs (`278-292`), give `188, 197, 222` and `406-414` `min-h-[44px] inline-flex items-center`, increase brand logo (`60`) height to `44px`, and clear inline `drawer.style.display` / `body.style.overflow` on `md:` resize in `nav.js:530`.
