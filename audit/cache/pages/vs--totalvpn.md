# Page Audit: `vs--totalvpn` (`/vs/totalvpn`)

## 1. Header Metadata
- **Slug:** `vs--totalvpn`
- **URL Route:** `/vs/totalvpn`
- **File Path:** `website/vs/totalvpn.html` (`441` lines; `manifest.json` lists `442` with trailing newline)
- **Category:** `landing-seo`
- **Template Architecture:** Tailwind + `style.css` (`tailwind.min.css?v=fbbf784c`, stale `style.css?v=a5eea768` vs disk `a9a7265c`, stale `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, stale `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **C** *(Functional but Generic — structurally the cleanest page in `/vs/*` with visible breadcrumb, focused 2-section flow, Google Play CTA, and a table that fits `356/356px` at `390px`, yet held back by a self-defeating `~£217–£277` < `£224.97` math cell, `bg-white/10 text-white` CSS cascade override on the dark banner CTA, `TotalVPNs` typo, `8`-to-`33` mixed-currency split, non-semantic `<div>` table header, and breadcrumb tap-target collisions)*
- **Pillar Grades:** `A: C` | `B: C` | `C: C` | `D: C` | `E: C`
- **Viewport Status (M2 Live Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **1440×900 (Desktop):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), **1px fixed `.glass-nav` overlap** (`navHeight: 73px`, `mainPaddingTop: 40px`, `firstMainChildTop: 72px` on `<article>` after `<nav aria-label="Breadcrumb">`), **8 prose blocks >75ch** (`max: 116ch`, `median: 100ch`, `10` measured), `0` real contrast failures, `38` tap targets (`14 <44px`, `13 <24px`, **`2` spacing collisions**), `1` table (`846/846px`, `withoutMaskCount: 1`).
  - **768×1024 (Tablet):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 753`, `vw: 768`), **5px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 72px`), `4` prose blocks >75ch (`max: 92ch`, `median: 75ch`), `0` real contrast failures, `38` tap targets (`14 <44px`, `13 <24px`, **`2` spacing collisions**), `1` table (`703/703px`, `withoutMaskCount: 1`).
  - **390×844 (Mobile):** `HTTP 200`, `0px` page horizontal overflow (`scrollWidth: 390`), **5px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 72px`), `0` prose >75ch (`max: 46ch`, `median: 44ch`), `0` real contrast failures, `35` tap targets (`14 <44px`, `12 <24px`, **`2` spacing collisions**), `1` table (`scrollWidth: 356px` vs `parentClientWidth: 356px`, `overflowsParent: false`, `withoutMaskCount: 1`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:** **Strongest in `/vs/*` (Passes Hero/Matrix), Minor Boilerplate in Section 2.**
  - *Passes:* Tightly tailored to Total VPN's real business model: bundled TotalAV antivirus upsell bloatware (`~250 MB+` Chromium/AV installer at `257`), Year-1 promo (`~£19–£39`) escalating to `£99–£119/yr` auto-renewals (`199, 204, 211, 242, 247, 288`), phone/chat retention friction (`252, 277`), and lack of GL.iNet/pfSense `.conf` export (`267`).
  - *Minor Weakness:* Section 2 (`294–299`) reverts slightly to standard POP list + router links, though it avoids the redundant 3rd Takeaway essay block found on `mullvad`/`nordvpn`/`protonvpn`/`surfshark`.
- **Proof of Work Artifacts & Gaps:**
  - *Present:* Lists concrete POP codes (`UK-LON-01`, `NL-AMS-01`, `DE-FRA-01`, `SE-STO-01`, `US-NYC-01` at `296`), Google Play CTA (`221`, `utm_medium=vs_totalvpn`), inline links to `/setup/gl-inet-travel-router`, `/setup/synology-nas-docker-vpn`, `/setup/pfsense-opnsense-router` (`297`), `/warrant-canary` (`276`), `/alternatives/totalvpn` (`307`), and `/tools/vpn-renewal-price-checker` (`206, 382`).
  - *Gaps:* Zero Windows `.exe` SHA-256 (`B2D1A295...`), zero Microsoft Store link (`XPFPBXXLLG7604`), zero live `/api/proof/live-stats` POP probe latencies, and zero actual 3-year calculator preview inline.
- **Mechanism Over Adjectives:** Crisp mechanisms (`UDP 51820` + alt `UDP 443`, `tmpfs /run/sweepr 8h TTL`, `ChaCha20` kernel WireGuard, `1-click portal cancellation`, `14-day money-back protection`).
- **Opinionated POV:** Clear consumer-advocacy stance against antivirus-bundle upsell traps and retention phone queues (`199, 252, 277`).
- **AI Clichés & Formatting Tells:**
  - **6 em-dashes (`—`):** `lines 23, 33, 228, 286, 297, 320`.
  - **Typo (`line 379`):** `"Check TotalVPNs jump from ~£29 intro"` (missing possessive apostrophe: `TotalVPN's`).
  - **Icon inconsistency (`lines 332–336`):** Uses emoji icons (`🛡️`, `⚡`, `📡`) in the dark banner footer strip (`332–336`) — an AI-template tell absent on sibling Tailwind `/vs/*` pages.
- **Cross-Page / Product Truth Inconsistencies:**
  - **Self-Defeating 3-Year Math Cell (`line 247` vs `line 246`):** Line `246` highlights SWEEPR's 3-year total as **`£224.97 flat`** (`£74.99 × 3`), while line `247` highlights Total VPN in warning red (`text-red-700 font-semibold`) as **`~£217–£277 total (£19–£39 Yr 1 + £99–£119 Yr 2 + £99–£119 Yr 3)`**. Because `£217` is **£7.97 cheaper** than `£224.97`, painting `~£217–£277` in red contradicts the `"3-Year Total Savings"` claim (`211`) unless the copy explicitly addresses the `£277` tier / TotalAV add-on upsells or shows SWEEPR's `£1.99` intro / 3-year effective comparison!
  - **Mixed-Currency Bug (Highest in `/vs/*`):** `8` `[data-price]` spans (`241×2, 251, 289×4, 320×2` — wait: `289` has 4: `annualStr`, `annualPerMonthStr`, `sixMonthStr`? Let's verify exact count: `241(2), 251(1), 289(3: annualStr, annualPerMonthStr, sixMonthStr), 320(2)` = `8`) sit next to **33 hardcoded `£` symbols** in `<body>` (`199, 204×2, 211×4, 220×2, 242×2, 246×2, 247×5, 288, 307, 311, 379×2, 383`). Non-UK visitors see `$95.99/yr` in the table (`241`) and `$6.25`? (`$7.99/mo`) next to hardcoded `£224.97` (`246`), `£74.99` (`204, 220, 307, 383`), and `£1.99` (`311`).
  - **JSON-LD `operatingSystem` iOS Nuance (`line 33`):** Lists `iOS` unqualified despite pre-launch App Store status (`#220/#240`).
  - **Canonical Specs Verified:** `~723 KB Win .exe / ~7.6 MB macOS .dmg` (`204, 256`), `3` devices + unlimited router (`266, 320`), `£74.99/yr`, `£48.99/6mo`, `£1.99` intro (`241, 251, 289`), `tmpfs /run/sweepr 8h TTL` (`296`), `SWEEPR VPN (UK Sole Trader)` (`33, 392`), `SWEEPR VPN Engineering` (`33, 193`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence (`website/vs/totalvpn.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Pass** | Best structure in `/vs/*`: skips the redundant 75-word Takeaway box, putting `#direct-answer` (`202–209`), `<dl>` (`210–214`), compact BOFU strip (`217–224`), and Matrix (`227–282`) straight above the fold. |
| **B2. Scannability** | **Needs Work** | `8` desktop prose blocks exceed `75ch` (`max 116ch`, `median 100ch` in `199, 288–297, 307–311`); table (`230–280`) is well-scannable with `8` tight rows. |
| **B3. Plain Everyday Language** | **Needs Work** | Lighter on jargon than sibling `/vs/*` pages, though `ChaCha20` (`204, 261`), `tmpfs` `/run/sweepr 8h TTL` (`296`), and `ACR` (`204, 271`) still lack brief plain-English glosses. |
| **B4. Action-Oriented Labels** | **Pass** | Strong specific labels: `"Download ~723 KB Win App"` (`219`), `"Lock £74.99/yr (3-Yr: £224.97) →"` (`220`), `"Check TotalVPN Hike →"` (`382`), `"Switch to SWEEPR (£74.99/yr)"` (`383`). Only `"Free Download"` (`324`) and `"Get SWEEPR VPN Pro →"` (`328`) in the dark banner are generic. |
| **B5. User Outcomes Over Features** | **Pass** | Leads with avoiding Year-2 bill shocks (`189, 199, 204, 286`), escaping antivirus popups (`247, 257`), and 1-click portal cancellation (`213, 276`). |
| **B6. Progressive Disclosure** | **Pass** | Concise 2-section deep dive (`285–299`) + 2 FAQs (`302–314`) + links to `/alternatives/totalvpn` (`307`) and `/setup/*` (`297`) prevent wall-of-text fatigue. |
| **B7. Friction-Point Microcopy** | **Needs Work** | States `1-click portal cancellation` & `14-day money-back guarantee` (`213, 223, 289`), but `line 311` mentions `£1.99` trial without noting `£12.49/mo` Month-2 standard rate, and `line 219` lacks Authenticode / SHA-256 trust microcopy. |
| **B8. Consistent Voice & Tone** | **Needs Work** | Calm, direct consumer-protection tone, undercut by `~£217–£277` (`247`) vs `£224.97` (`246`), `"TotalVPNs"` (`379`), and emoji badges (`332–336`). |
| **B9. Conversational "You/Your"** | **Pass** | Consistently addresses the reader (`"If you signed up..."` `199`, `"if you choose..."` `289`, `"covering your entire living room"` `297`, `"Calculate Your Exact..."` `378`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Eliminates the Takeaway essay block (big win over sibling pages), though `£74.99/yr vs £99–£119/yr` still repeats across `199, 204, 211, 241–247, 288–289`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** **Best in `/vs/*`**, with compact BOFU strip (`217–224`) instead of a 2-paragraph card, though `<dl>` (`210–214`) still repeats `204` and `241–262`.
- **AI Tells & Visual Craft Defects:**
  1. **CSS Cascade Override on Dark Banner Secondary CTA (`line 327` vs `style.css:261–263`):** `line 327` writes `class="btn btn-big bg-white/10 text-white border border-white/25 hover:bg-white/20"`. Because `style.css` loads *after* `tailwind.min.css` (`40–41`), `.btn` (`style.css:261–263`) sets `border: 1px solid var(--border); background-color: var(--bg-subtle); color: var(--fg);` at equal specificity `(0,1,0)`, **completely overriding** `bg-white/10`, `text-white`, and `border-white/25` and rendering an off-white button on the dark gradient card!
  2. **Non-Semantic Table Heading & Heading Hierarchy (`lines 228, 318`):** `line 228` uses a plain `<div class="px-5 py-3.5 ...">SWEEPR VPN vs Total VPN — Verified 2026 Feature & Pricing Matrix</div>` instead of `<h2>`, jumping straight from `<h1>` (`191`) to `<h2>` (`286`), and `line 318` uses `<h3>` inside the dark conversion banner instead of `<h2>`.
  3. **Fixed `.glass-nav` Overlap (`1px / 5px / 5px`):** `<main class="... pt-10 ...">` (`177`) + `<nav aria-label="Breadcrumb">` (`178–184`) leaves `firstMainChildTop: 72px` (`<article>`), so `nav.glass-nav` (`73px` at `1440px`, `77px` at `768/390px`) overlaps `<article>` by `1px / 5px / 5px`.
  4. **Breadcrumb Tap-Target Spacing Collisions (`lines 178–184`):** `Home` (`32.2×16`) and `VPN Comparisons` (`95.5×16`) sit `1.5` Tailwind gap (`6px`) apart, triggering **`2` tap-target spacing collisions** and `12` targets `<24×24px` at `390px` (`14` `<44px`, including `Warrant Canary` link inside `<td>` `276`, `#direct-answer` links `206–207`, `#eeat-author-byline` `197`, and `7` footer links `394–401`).
  5. **Prose Measure > `75ch` (`8` blocks at `1440px`):** `max 116ch`, `median 100ch` (`199, 288–297, 307–311`).
  6. **Missing Static `.edge-scroll-mask` (`line 229`):** Table fits `356/356px` at `390px`, though `withoutMaskCount: 1` remains in HTML (`overflow-x-auto` only).
  7. **Emoji Bullets (`lines 332–336`):** `🛡️`, `⚡`, `📡` in the dark banner footer violate clean technical iconography (`charles-unslop`).
  8. **Stale Cache-Buster Hashes (`lines 39–43`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
- **What to Delete / Cut (Mandatory):**
  - **Delete** the self-defeating `~£217` low-end framing in `line 247` (`~£217–£277 total`) OR explicitly clarify why Year 2/3 jumps (`£99–£119/yr` + TotalAV add-on upsells) exceed `£224.97` — never highlight `£217` in red next to SWEEPR's `£224.97`.
  - **Delete** the dead overridden Tailwind classes `bg-white/10 text-white border border-white/25 hover:bg-white/20` (`line 327`) or replace with a dedicated `.btn-dark-ghost` rule in `style.css` so the button renders properly.
  - **Delete** the 3 emoji icons (`🛡️`, `⚡`, `📡`) at `lines 332–336`.
  - **Delete** `6` em-dashes (`lines 23, 33, 228, 286, 297, 320`) and fix `"TotalVPNs"` -> `"TotalVPN's"` (`line 379`).
  - **Cut** the redundant `"2026 COMPARISON"` repetitive label/title bloat inside Related cards (`lines 352–367`, where every card repeats `2026 Speed, Footprint & Privacy Comparison` verbatim).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

### Group 1: Perception & Grouping (7)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 1. Aesthetic-Usability Effect | **Needs Work** | Strong clean layout overall, marred by `line 327` CSS override rendering off-white `.btn` on dark card, `1–5px` nav overlap, and `332–336` emojis. |
| 2. Common Region | **Pass** | Clean card boundaries on `#direct-answer` (`202`), BOFU strip (`217`), Matrix (`227`), FAQ (`305–313`), and `<aside>` (`371`). |
| 3. Proximity | **Fail** | Breadcrumb links `Home` & `VPN Comparisons` (`179–181`) cause **`2` measured tap-target spacing collisions** (`16px` height, `6px` gap) across all 3 viewports (`1440/768/390`). |
| 4. Law of Prägnanz | **Pass** | Best structural simplicity in `/vs/*` (omits redundant Takeaway essay card; uses concise `2`-section deep dive + `2` FAQs). |
| 5. Similarity | **Needs Work** | Related grid (`344–367`) mixes compact 2-line titles (`344–351`) with verbose 3-line wrapped titles (`352–367`) repeating `2026 COMPARISON`. |
| 6. Uniform Connectedness | **Pass** | Table highlights SWEEPR column consistently (`text-emerald-700` `241–271`) and breadcrumb (`178–184`) connects hierarchy clearly. |
| 7. Von Restorff Effect | **Needs Work** | Highlighting `~£217–£277` in `text-red-700` (`247`) draws immediate gaze straight to a number (`£217`) lower than SWEEPR's `£224.97` (`246`)! |

### Group 2: Memory, Attention & Decisions (14)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 8. Choice Overload | **Needs Work** | `5` distinct CTA paths (`Download`, `Lock £74.99`, `Google Play`, `Check Hike`, `Leak/Speed Tests`) + `6` Related cards (`344–367`). |
| 9. Chunking | **Pass** | Table (`239–278`), 2-section deep dive (`285–299`), and 2 FAQs (`302–314`) chunk facts cleanly, aside from `116ch` desktop line length. |
| 10. Cognitive Bias | **Needs Work** | Red-text anchor `~£217–£277` (`247`) accidentally anchors readers on `£217 < £224.97`, weakening loss-aversion framing. |
| 11. Cognitive Load | **Needs Work** | `8` `[data-price]` spans vs `33` hardcoded `£` strings (`241` vs `246/247/289`) + `116ch` prose lines raise reading friction for international buyers. |
| 12. Flow | **Needs Work** | `#currencySelectorMount` (`121`) redirects `DE/FR/ES` switchers off `/vs/totalvpn` to `/de`, `/fr`, or `/es` homepages (`pricing-config.js:202`). |
| 13. Goal-Gradient Effect | **Needs Work** | Links `/tools/vpn-renewal-price-checker` (`206, 382`) nicely, but offers no visual 3-step switching flow (`Check hike -> Test speed -> Cancel TotalAV auto-renew`). |
| 14. Hick's Law | **Needs Work** | `219–221` puts `3` buttons side-by-side (`Download`, `Lock £74.99/yr`, `Google Play`) with minimal visual differentiation between `Lock` and `Google Play` (`323/327` also tie visually because `327` turns off-white). |
| 15. Mental Model | **Pass** | Breadcrumb (`178`), BOFU strip (`217`), and 8-row matrix (`230`) match standard software comparison mental models. |
| 16. Miller's Law | **Pass** | `8` concise table rows (`239–278`), `2` deep-dive sections (`285–299`), `2` FAQs (`305–313`), `6` Related cards (`344–367`). |
| 17. Peak-End Rule | **Needs Work** | Closing `<aside>` (`371–386`) ends strongly on renewal check, though `"TotalVPNs"` typo (`379`) and hardcoded `£74.99` (`383`) mar the finish. |
| 18. Selective Attention | **Pass** | Above-the-fold layout (`187–224`) focuses attention cleanly without a wall-of-text Takeaway box. |
| 19. Serial Position Effect | **Needs Work** | Matrix opens strong on Year-1/Year-2 renewal (`240–243`), then immediately stumbles on row 2 (`£217` < `£224.97` at `247`). |
| 20. Working Memory | **Fail** | Mixed `[data-price]` (`$95.99/yr`) vs hardcoded `£224.97` (`220, 246`), `£74.99` (`204, 307, 383`), and `£1.99` (`311`) breaks currency consistency. |
| 21. Zeigarnik Effect | **Pass** | `"Check TotalVPN Hike →"` (`382`) and `"Calculate Your 3-Year Renewal Savings →"` (`206`) invite immediate calculator engagement. |

### Group 3: System & Design Principles (9)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`405–439`) delivers sub-400ms transitions. |
| 23. Fitts's Law | **Fail** | `14` targets `<44×44px`, `12` `<24×24px` at `390px` (`13` `<24px` at `768/1440`), and **`2` spacing collisions** on breadcrumb (`179–181`, `16px` tall); `219–220` relies on `style.css:691` mobile override for `48px` height (`44px` at `768px+`). |
| 24. Jakob's Law | **Needs Work** | Expected comparison table + breadcrumb pattern, but `#currencySelectorMount` redirect (`121`) and `bg-white/10` off-white button (`327`) violate expectations. |
| 25. Occam's Razor | **Pass** | Leanest Tailwind `/vs/*` page — cuts redundant Takeaway prose card and keeps `6` Related links. |
| 26. Paradox of the Active User | **Pass** | Above-the-fold BOFU strip (`217–224`) + `#direct-answer` links (`206–207`) let active buyers act within 3 seconds. |
| 27. Pareto Principle | **Pass** | Focuses 80% of page weight on the #1 buyer pain (Year-2 `£99–£119` renewal shock + TotalAV bloatware). |
| 28. Parkinson's Law | **Pass** | `30s Home Wi-Fi Scanner` (`311, 336`) and `£1.99` 30-day test (`311`) lower time friction. |
| 29. Postel's Law | **Needs Work** | `33` hardcoded `£` strings (`199–383`) fail to adapt to visitor currency alongside the `8` `[data-price]` spans. |
| 30. Tesler's Law | **Pass** | Shows how `1` router `.conf` absorbs household setup complexity while keeping `3` mobile seats free (`266, 297`). |

### Group 4: Interaction Mechanics & Conversion Friction (4)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 31. Information Scent | **Needs Work** | Strong link scent to `/alternatives/totalvpn` (`307`), `/setup/*` (`297`), and `/tools/vpn-renewal-price-checker` (`206, 382`), slightly hurt by `"TotalVPNs"` typo (`379`). |
| 32. Visibility of System Status | **Needs Work** | Lists `5` POPs (`UK-LON-01`, `NL-AMS-01`, `DE-FRA-01`, `SE-STO-01`, `US-NYC-01` `296`) without live `/api/proof/live-stats` probe status; `#mobileNavDrawer` resize bug (`nav.js:530`). |
| 33. Error Prevention | **Needs Work** | `£1.99` trial (`311`) omits Month-2 `£12.49/mo` renewal rate; `£217` (`247`) can mislead buyers checking 3-year math. |
| 34. Fogg Behavior Model | **Needs Work** | High motivation (escaping TotalAV renewal billing), good prompts (`219–221, 382–383`), minor trust friction from `£217 < £224.97` (`247`), `327` broken secondary button style, and missing Windows SHA-256. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Best BOFU positioning in `/vs/*`; targets buyers already hit by or fearing TotalAV/TotalVPN Year-2 auto-renewal (`199`).
  2. *Signup & Trial/Checkout:* Sets `sessionStorage.setItem('sweepr_selected_plan','annual')` (`220, 327`) on `/order?plan=annual`; mentions `£1.99` 30-day test (`251, 311`) without Month-2 `£12.49/mo` disclosure.
  3. *Onboarding & Activation:* Links `/download` (`219, 323`), Google Play (`221`, `utm_medium=vs_totalvpn`), and 3 router setup guides (`/setup/gl-inet-travel-router`, `/setup/synology-nas-docker-vpn`, `/setup/pfsense-opnsense-router` at `297`); omits Microsoft Store (`XPFPBXXLLG7604`) and Windows SHA-256.
  4. *Habit & Adoption:* Connects `30s Wi-Fi Device Scanner` + `Smart-TV ACR Blocker` (`271`) and router coverage (`297`).
  5. *Retention & Renewal:* Explicitly highlights `Price-Lock billing` (`289`), `1-click portal cancellation` (`213, 276, 289`), and `14-day money-back guarantee` (`213, 223, 289, 311`).
  6. *Expansion & Advocacy:* Mentions Smart-TV ACR Shield (`204, 271`) without detailing optional `+£14.99/yr` add-on pricing.
- **4 SaaS Concepts:**
  - *Time to Value:* Strong immediate calculator & throttling test links (`206, 207, 311, 382`) + BOFU strip (`217–224`).
  - *Self-Serve to Support Handoffs:* Links `/warrant-canary` (`197, 276, 398`), `/setup/*` (`297`), `/alternatives/totalvpn` (`307`), though **omits `/support` from footer** (`394–401` replaces `/support` with `/warrant-canary`!).
  - *Lifecycle Messaging Alignment:* `~723 KB Win / ~7.6 MB Mac`, `3` devices + router, `£74.99/yr`, `£48.99/6mo`, `£1.99` (`241, 251, 289`), `tmpfs /run/sweepr 8h TTL` (`296`) match SoT, except `£217 < £224.97` math framing (`247`).
  - *Involuntary Churn Prevention:* Strongest in `/vs/*` (`1-click portal cancellation` repeated cleanly at `213, 276, 289`).
- **Responsiveness (`1440 / 768 / 390`):**
  - Fixed `.glass-nav` overlap (`1px/5px/5px`); table fits `356/356px` at `390px` (though lacks static `.edge-scroll-mask`); `8` desktop prose blocks `>75ch` (`max 116ch`); `12–13` targets `<24px` + `2` breadcrumb spacing collisions; `#mobileNavDrawer` resize leak (`nav.js:530`).
- **Privacy / Legal Irony Check:**
  - `SWEEPR VPN (UK Sole Trader)` (`33, 392`), `SWEEPR VPN Engineering` (`33, 193`), and `GA4 G-7D28EEMNXX` (`44–49`, disclosed in `privacy.html`) pass `#220/#240`. JSON-LD `operatingSystem` (`33`) lists `iOS` unqualified.
- **OS / Desktop Edge States:**
  - `#currencySelectorMount` (`121` + `pricing-config.js:202`) redirects `DE/FR/ES` switchers off `/vs/totalvpn` to `/de`, `/fr`, or `/es` homepage.
  - BOFU CTA (`219`) says `Download ~723 KB Win App` beside Google Play (`221`), leaving macOS/Linux routing to `/download`.
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `<title>` (`57` decoded chars), `<meta description>` (`157` chars), `#direct-answer` (`51` words), `og-vs.png` (`22`), `speculationrules` (`405–439`), `0` `FAQPage`/`HowTo`/`VideoObject` — compliant with CI invariants.
  - WCAG 2.2 AA fails Target Size (`2.5.8`, `12` targets `<24×24px` at `390px`, `13` at `768/1440`, `2` spacing collisions on breadcrumb `179–181`), and `totalvpn.html` omits `<h2>` on matrix (`228`) while using `<h3>` on dark banner (`318`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Self-Defeating 3-Year Math Cell (`website/vs/totalvpn.html:246–247`)
- **Before (`totalvpn.html:246–247`):**
  > `246`: `£74.99 × 3 = £224.97 flat (0% Year-2/3 renewal hike)`
  > `247`: `<td class="p-3.5 text-red-700 font-semibold">~£217–£277 total (£19–£39 Yr 1 + £99–£119 Yr 2 + £99–£119 Yr 3) + TotalAV antivirus upsell bloatware</td>`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (highlighting `£217` in red right below SWEEPR's `£224.97` shows TotalVPN's lowest tier as cheaper over 3 years, undermining `"3-Year Total Savings"` at `211`), **D7 Von Restorff**, and **D10 Cognitive Bias**.
  - *Round 2 (Draft & Critique):* Compare at renewal (Year 2+ annual cost: `£74.99/yr` vs `£99–£119/yr`, saving `£24–£44/yr` every renewal year) AND frame the 3-year total honestly: `£224.97` (`£74.99 × 3`) vs up to `£277+` (before TotalAV add-ons), or show Year 2–3 combined (`£149.98` vs `£198–£238`).
  - *Round 3 (Refine & Critic Sign-Off):* Mathematically airtight, zero self-own, dynamic `[data-price]`.
- **Final Iterated Rewrite (A-Grade):**
  > **SWEEPR (`246`):** `<span data-price="annualStr">£74.99</span>/yr flat (<span data-price="sixMonthStr">£48.99</span>/6mo) — £149.98 across Years 2–3 (0% hike)`
  > **Total VPN (`247`):** `£19–£39 Yr 1 promo, then £198–£238 across Years 2–3 (£99–£119/yr) + TotalAV upsells (up to £277+ over 3 yrs)`

### Item 2: `<aside>` Missing Apostrophe & Hardcoded GBP (`website/vs/totalvpn.html:379, 383`)
- **Before (`totalvpn.html:379, 383`):**
  > `379`: `Check TotalVPNs jump from ~£29 intro to ~£109/yr renewal and move to clean, antivirus-free WireGuard protection.`
  > `383`: `<span>Switch to SWEEPR (£74.99/yr)</span>`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (missing apostrophe `"TotalVPNs"`, hardcoded `£74.99/yr` fails multi-currency visitors), **B8**, and **D17 Peak-End Rule**.
  - *Round 2 (Draft & Critique):* Fix `"TotalVPN's"`, wrap `<span data-price="annualStr">£74.99</span>`, and highlight `0% Year-2 hike` in `<aside>` body.
  - *Round 3 (Refine & Critic Sign-Off):* Clean, accurate, localized currency.
- **Final Iterated Rewrite (A-Grade):**
  > **379:** `Check TotalVPN's jump from a ~£29 intro deal to ~£109/yr at renewal, and switch to clean, antivirus-free WireGuard with a locked <span data-price="annualStr">£74.99</span>/yr rate.`
  > **383:** `<span>Switch to SWEEPR (<span data-price="annualStr">£74.99</span>/yr)</span>`

### Item 3: Dark Banner Secondary CTA & Emoji Strip (`website/vs/totalvpn.html:327–337`)
- **Before (`totalvpn.html:327–337`):**
  > `327`: `<a href="/order?plan=annual" rel="nofollow" onclick="..." class="btn btn-big bg-white/10 text-white border border-white/25 hover:bg-white/20">Get SWEEPR VPN Pro &rarr;</a>`
  > `332–336`: `<span>🛡️ 14-Day Money-Back Guarantee</span> • <span>⚡ ~723 KB Windows App</span> • <span>📡 Free 30s Home Wi-Fi Scanner</span>`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar C** (`style.css:261–263` overrides `bg-white/10 text-white` to off-white/dark text; `332–336` uses AI-tell emojis absent from sibling pages), **B4** (`Get SWEEPR VPN Pro →` omits price/benefit), and **B7**.
  - *Round 2 (Draft & Critique):* Fix CSS class to `.btn-dark-ghost`, make CTA action-specific (`Lock £74.99/yr Pro →`), remove emojis, and include `1-Click Portal Cancel`.
  - *Round 3 (Refine & Critic Sign-Off):* Crisp visual contrast, concrete CTA, zero emojis.
- **Final Iterated Rewrite (A-Grade):**
  > **Button (`327`):** `<a href="/order?plan=annual" rel="nofollow" onclick="try{sessionStorage.setItem('sweepr_selected_plan','annual')}catch(e){}" class="btn btn-big btn-dark-ghost">Lock <span data-price="annualStr">£74.99</span>/yr Pro &rarr;</a>`
  > **Trust Row (`332–336`):** `<span>14-Day Money-Back Guarantee</span><span>&bull;</span><span>1-Click Portal Cancel</span><span>&bull;</span><span>~723 KB Windows App</span><span>&bull;</span><span>Free 30s Wi-Fi Scanner</span>`

### Item 4: FAQ 2 Mixed Currency & Missing Month-2 Renewal Disclosure (`website/vs/totalvpn.html:310–312`)
- **Before (`totalvpn.html:311`):**
  > `Yes. Download the free desktop/mobile app to run the built-in 30-second Home Wi-Fi Device Scanner, run our Free ISP Speed & Throttling Test, or try 30 days of full Pro access for £1.99 with our 14-day money-back guarantee.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (`£1.99` hardcoded without `[data-price="introStr"]`), **B7** (omits Month-2 standard renewal rate `£12.49/mo` and Authenticode/SHA-256 verification), and **B3** (could clarify `no card needed` for the free scanner).
  - *Round 2 (Draft & Critique):* Separate the zero-account free checks (`30s Wi-Fi scanner` + `browser speed test`) from the paid trial (`<span data-price="introStr">£1.99</span>` Month 1, renewing at `<span data-price="monthlyStr">£12.49</span>/mo`, cancelable in 1 click).
  - *Round 3 (Refine & Critic Sign-Off):* Clear friction removal, full B7 compliance, dynamic currency.
- **Final Iterated Rewrite (A-Grade):**
  > `Yes, with zero card required. Run our browser ISP Speed & Throttling Test or download the ~723 KB Windows app (Microsoft Authenticode signed) for unlimited free 30-second Home Wi-Fi scans. Want to benchmark live tunnels? Try Month 1 of Pro for <span data-price="introStr">£1.99</span> (renews at <span data-price="monthlyStr">£12.49</span>/mo, 1-click cancel anytime, 14-day refund guarantee).`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — Canonical URL `https://sweeprvpn.com/vs/totalvpn` (`line 10`) and `sitemap.xml` count (`94`) are locked (`#129`, `#310`).
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — `<title>` (`line 7`, `57` chars) and `<meta description>` (`line 8`, `157` chars) must stay `<=60` / `<=160` decoded chars.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`lines 202–209`, `51` words) must remain `40–60` words.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — `line 33` `@graph` (`TechArticle`, `SoftwareApplication`, `BreadcrumbList`).
- `[TRIBUNAL_CANDIDATE: 5gram_dice_overlap_30pct]` — Rewriting Sections 1–2 (`lines 285–299`) must keep `<30%` 5-gram Dice overlap across `/vs/*` (`#207`).
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Related cards (`lines 343–368`) must preserve `0` orphans and depth `<=2` (`#203`).
- `[TRIBUNAL_CANDIDATE: order_cta_hooks]` — Preserve `sessionStorage.setItem('sweepr_selected_plan','annual')` (`lines 220, 327`) and `data-store-cta="google_play"` (`line 221`, `utm_medium=vs_totalvpn`).
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Preserve `og-vs.png` (`line 22`), `<aside data-journey-intent="renewal_comparison">` (`lines 371–386`), and `speculationrules` (`lines 405–439`).

---

## 9. Actionable Fixes
1. **[P0] Fix Self-Defeating `~£217–£277` 3-Year Math Cell (`website/vs/totalvpn.html:247`):** `Effort: Low` | `Impact: High` — Rewrite `line 247` so it compares Year 2–3 renewal cost (`£198–£238` vs SWEEPR `£149.98`) or clarifies TotalAV upsell tiers (`up to £277+`), instead of flagging `£217` in red below `£224.97`.
2. **[P1] Fix Dark Banner Secondary Button CSS Override (`website/vs/totalvpn.html:327` & `website/style.css:261–263`):** `Effort: Low` | `Impact: High` — Add a `.btn-dark-ghost` utility rule in `style.css` (or use `!bg-white/10 !text-white !border-white/25`) so `style.css:261–263` `.btn` no longer overrides `bg-white/10 text-white`.
3. **[P1] Fix Semantic Headings, Fixed `.glass-nav` Overlap & Breadcrumb Tap Collisions (`website/vs/totalvpn.html:177–184, 228, 318`):** `Effort: Low` | `Impact: High` — Increase `<main>` top padding from `pt-10` (`40px`) to `pt-24 md:pt-28` (`177`) to eliminate `1/5/5px` nav overlap; add `py-2 inline-flex` and `gap-3` on breadcrumb links (`179–181`) to fix `2` spacing collisions; change `<div ...>` (`228`) and `<h3>` (`318`) to `<h2>`.
4. **[P1] Wrap All SWEEPR Prices in `[data-price]` (`website/vs/totalvpn.html:204, 211, 220, 246, 307, 311, 379, 383`):** `Effort: Low` | `Impact: High` — Replace hardcoded SWEEPR `£74.99`, `£224.97`, and `£1.99` strings with `<span data-price="...">` tags so `pricing-config.js` localizes every SWEEPR figure consistently.
5. **[P1] Fix Tap Targets `<24px`, Prose `<=75ch`, Static `.edge-scroll-mask` & Stale Hashes (`website/vs/totalvpn.html:39–43, 197, 206–207, 229, 276, 285–299, 394–401`):** `Effort: Low` | `Impact: High` — Add `edge-scroll-mask` to `line 229`, add `max-w-[68ch]` to body prose (`285–299`), enlarge hit targets on `197, 206–207, 276`, and footer links (`394–401`), and update hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
6. **[P2] Fix Typo, Remove Emojis, Restore `/support` Footer Link & Clean Related Card Titles (`website/vs/totalvpn.html:332–336, 352–367, 379, 394–401`):** `Effort: Low` | `Impact: Med` — Fix `"TotalVPNs"` -> `"TotalVPN's"` (`379`), remove `332–336` emojis, trim repetitive `2026 Speed, Footprint & Privacy Comparison` subtitles in `352–367`, and add `/support` back to footer (`394–401`).
7. **[P2] Add SHA-256 / Microsoft Store Proof & Fix Shared Dropdown/Drawer JS (`website/vs/totalvpn.html:221, 256`, `pricing-config.js:202`, `nav.js:530`):** `Effort: Med` | `Impact: Med` — Surface Windows SHA-256 (`B2D1A295...`) and Microsoft Store (`XPFPBXXLLG7604`), and fix `#currencySelectorMount` redirect + `#mobileNavDrawer` resize leak.
