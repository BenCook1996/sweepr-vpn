# Page Audit: `vs--nordvpn` (`/vs/nordvpn`)

## 1. Header Metadata
- **Slug:** `vs--nordvpn`
- **URL Route:** `/vs/nordvpn`
- **File Path:** `website/vs/nordvpn.html` (`441` lines)
- **Category:** `landing-seo`
- **Template Architecture:** Tailwind + `style.css` (`tailwind.min.css?v=fbbf784c`, stale `style.css?v=a5eea768` vs disk `a9a7265c`, stale `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, stale `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **D** *(Visibly AI-Generated / High Friction — undermines credibility via a direct internal hike contradiction `+174%` vs `+210%`, missing possessive apostrophe `SWEEPR VPNs`, off-brand `blue-*` styling on SWEEPR's own cards/table column, mixed currencies, and M2 layout defects)*
- **Pillar Grades:** `A: D` | `B: C` | `C: D` | `D: C` | `E: C`
- **Viewport Status (M2 Live Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **1440×900 (Desktop):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), **9px fixed `.glass-nav` overlap** (`navHeight: 73px`, `firstMainChildTop: 64px` on `article`), **11 prose blocks >75ch** (`max: 99ch`, `median: 83ch`, `14` measured), `0` real contrast failures, `31` tap targets (`12 <44px`, `11 <24px`, `0` spacing collisions), `1` table (`846/846px`, `withoutMaskCount: 1`).
  - **768×1024 (Tablet):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 753`, `vw: 768`), **13px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 64px`), `9` prose blocks >75ch (`max: 85ch`, `median: 79ch`), `0` real contrast failures, `31` tap targets (`12 <44px`, `11 <24px`), `1` table (`703/703px`, `withoutMaskCount: 1`).
  - **390×844 (Mobile):** `HTTP 200`, `0px` page horizontal overflow (`scrollWidth: 390`), **29px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 48px`), `0` prose >75ch (`max: 41ch`, `median: 35ch`), `0` real contrast failures, `28` tap targets (`12 <44px`, `11 <24px`), **1 overflowing table without static `.edge-scroll-mask`** (`scrollWidth: 357px` vs `parentClientWidth: 340px`, `+17px`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:** **Partial Pass (Architecture) / Fail (SWEEPR Template Repetition).**
  - *Passes:* Accurately isolates NordVPN-specific pain points: NordLynx double-NAT abstraction blocking official dashboard `.conf` exports (`190, 195, 212, 250, 280, 300`), `~145–200+ MB` desktop suite bundling Meshnet/Threat Protection Pro/NordPass/NordLocker (`190, 212, 255, 285`), and 2-year teaser bills jumping to `£95–£139/yr` (`202, 212, 260, 290, 308`).
  - *Fails:* Repeats the standard SWEEPR bullet triad (`~723 KB Win / ~7.6 MB Mac`, `30s ARP/SSDP/OUI Wi-Fi scan`, `10.64.0.1 Smart-TV ACR sinkhole`, `£74.99/yr`) across 6 slots (`195, 201–203, 212, 249–269, 281–291, 300–316`) in identical pSEO cadence.
- **Proof of Work Artifacts & Gaps:**
  - *Present:* Google Play link (`229`, `utm_medium=vs_nordvpn`), internal link to `/tools/vpn-renewal-price-checker` (`290, 379`), and honest technical caveat (`250`: `"No official raw NordLynx .conf download"`, `201`: `"without API token extraction scripts"`, acknowledging CLI token extraction workarounds exist unofficially).
  - *Gaps:* Zero verifiable Windows `.exe` SHA-256 (`B2D1A295...`), zero Microsoft Store link (`XPFPBXXLLG7604`), zero live `/api/proof/live-stats` POP probe latencies, and zero side-by-side `.conf` export artifact showing what OpenWrt/Synology users actually receive.
- **Mechanism Over Adjectives:** Uses concrete mechanisms (`NordLynx double-NAT`, `OpenVPN` CPU penalty, `UDP 51820 / alt UDP 443`, `30s ARP/SSDP/OUI`, `10.64.0.1` ACR sinkhole), though `"eye-catching"` (`290`), `"razor"`-style filler, and `"ballooning"` (`285`) add fluff.
- **Opinionated POV:** Clear engineering stance against proprietary double-NAT lock-in (`280–281`) and bundled password/cloud upsell suites (`285`), though undermined by sloppy numeric contradictions and typos.
- **AI Clichés & Formatting Tells:**
  - **7 em-dashes (`—`):** `lines 23, 33, 212, 280, 285, 300, 304`.
  - **Typo (`line 376`):** `"versus SWEEPR VPNs ~723 KB Windows client"` (missing possessive apostrophe: should be `SWEEPR VPN's`).
- **Cross-Page / Product Truth Inconsistencies:**
  - **Direct Internal Hike Math Contradiction (`line 373` vs `lines 8, 21, 29, 33`):** `<meta name="description">`, `og:description`, `twitter:description`, and JSON-LD `TechArticle.description` state **`+210% price hike`**, while `<aside data-journey-intent="renewal_comparison">` kicker (`line 373`) states **`NORDVPN • +174% RENEWAL HIKE CHECK`**. Both cannot be the headline benchmark without citing separate tiers (e.g., Basic vs Complete).
  - **Visual Brand Drift (`lines 206–208, 242–269, 290, 339–348`):** Styles SWEEPR's own Takeaway border/badge (`border-blue-500/30`, `bg-blue-600`), SWEEPR's comparison column (`bg-blue-50/50 text-blue-900 border-blue-100`), inline calculator link (`text-blue-600` at `290`), and first 2 Related cards (`hover:border-blue-400`, `text-blue-600` at `339–348`) in **blue** instead of SWEEPR's emerald (`#10b981` / `emerald-700`) design system — visually resembling NordVPN's own blue brand!
  - **Mixed-Currency Bug:** `6` `[data-price]` spans (`220, 259×3, 316×2`) sit alongside **19 hardcoded `£` symbols** in `<body>` (`195, 202×2, 212, 260×2, 290×2, 291×3, 308×3, 380` — mix of SWEEPR's `£74.99`/`£48.99`/`£1.99`/`£6.25`/`£8.17` and competitor `£95–£139`). International visitors see `$74.99`/`$95.99` in the table next to hardcoded `£74.99/yr`, `£48.99/6mo`, and `£1.99` in Section 3 (`291`), FAQ (`308`), and `<aside>` (`380`).
  - **JSON-LD `operatingSystem` iOS Nuance (`line 33`):** Lists `iOS` unqualified despite pre-launch App Store status (`#220/#240`).
  - **Canonical Specs Verified:** `~723 KB` Windows C#/WebView2, `~7.6 MB` macOS (`254, 286`), `£74.99/yr`, `£48.99/6mo`, `£1.99` intro (`259, 291`), `0%` hike (`226`), `SWEEPR VPN (UK Sole Trader)` (`33, 390`), `SWEEPR VPN Engineering` (`33, 188`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence (`website/vs/nordvpn.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`193–199`) leads clearly, but `<dl>` (`200–204`) and a 73-word Takeaway (`212`) sit between the answer and the comparison table (`233–275`). |
| **B2. Scannability** | **Needs Work** | `11` desktop prose blocks exceed `75ch` (`max 99ch`, `median 83ch`); paragraphs in `280–291` lack scannable sub-bullets or bold numeric lead-ins. |
| **B3. Plain Everyday Language** | **Fail** | Uses `double-NAT abstraction` (`212`), `ephemeral internal keys` (`212`), `API token extraction scripts` (`201, 300`), `ARP/SSDP/OUI` (`269`), and `ACR sinkhole` (`269, 304`) without 1-line plain-English explanations. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Download ~723 KB Windows App"` (`216`) and `"Check NordVPN Renewal →"` (`379`) are concrete, but `"Lock Annual Price Now →"` (`324`) omits the actual price (`£74.99/yr`) and `"Google Play"` (`229`) lacks context. |
| **B5. User Outcomes Over Features** | **Needs Work** | Section headings (`210, 279, 284, 289`) emphasize internal architecture (`"NordLynx Double-NAT"`, `"Trimming >200 MB Suite Overhead"`) over user outcomes (`"Run Every Router & NAS Without OpenVPN Slowdowns"`). |
| **B6. Progressive Disclosure** | **Needs Work** | Dumps `.conf` export limitations, Meshnet/NordPass/NordLocker bloat, and all 3 pricing tiers (`212, 259, 291`) inline instead of placing a collapsible sample `.conf` / price breakdown. |
| **B7. Friction-Point Microcopy** | **Needs Work** | `"Try 1st Month (£1.99)"` (`380`) omits Month-2 renewal rate (`£12.49/mo`), and `"Download ~723 KB Windows App"` (`216`) omits Authenticode signing / SHA-256 verification reassurance. |
| **B8. Consistent Voice & Tone** | **Fail** | Visual `blue-*` styling (`206–270, 339–348`) clashes with emerald brand identity; `+174%` (`373`) vs `+210%` (`8`) and `"SWEEPR VPNs"` (`376`) break editorial authority. |
| **B9. Conversational "You/Your"** | **Needs Work** | Mixes `"If you configure..."` (`280`) with detached third-person (`"NordVPN engineered..."` `212`, `"SWEEPR strips..."` `286`). |
| **B10. Eliminate Redundancy** | **Fail** | Repeats the exact 3 points (`no .conf export`, `>200 MB vs ~723 KB`, `£95–£139/yr vs £74.99/yr`) **6 times** (`190, 195, 201–203, 212, 248–271, 280–308`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Low-moderate. Redundant `Engineering Contrast` card (`206–231`) and `<dl>` (`200–204`) repeat every cell of the `5`-row matrix (`233–275`).
- **AI Tells & Visual Craft Defects:**
  1. **Brand Color Regression (`blue-*` on SWEEPR, `lines 206–208, 242–269, 290, 339–348`):** Takeaway card border/ribbon (`border-blue-500/30`, `bg-blue-600`), SWEEPR's table column (`bg-blue-50/50 text-blue-900 border-blue-100`), inline tool link (`text-blue-600` `290`), and top 2 Related cards (`hover:border-blue-400`, `text-blue-600` `339–348`) are styled in blue — signaling NordVPN's brand palette on SWEEPR's own winning column.
  2. **Fixed `.glass-nav` Cascade Overlap (M2 P1):** `style.css:119` (`position: fixed`) + `<main class="... py-12 ...">` (`178`) overlaps `<article>` by **9px (`1440px`) / 13px (`768px`) / 29px (`390px`)**.
  3. **`390px` Table Overflow Without `.edge-scroll-mask` (`line 237`):** Table measures `357px` inside `340px` parent (`+17px`); static HTML lacks `.edge-scroll-mask`.
  4. **Prose Measure > `75ch` (`11` blocks at `1440px`):** `max 99ch`, `median 83ch` (`212, 280–291, 300–308`).
  5. **Heading Hierarchy & Dark Banner CTA (`lines 314, 323`):** Dark banner uses `<h3>` (`314`) instead of `<h2>`; secondary CTA `class="btn btn-big"` (`323`) renders light off-white `--bg-subtle` (`style.css:261–263`).
  6. **Tap Targets `<24px` / `<44px` (`390px`):** `11` targets `<24×24px` (`188` canary `244×16`, `197` `#direct-answer` link `299.2×16`, `8` footer links `20px` tall at `392–400`, plus `60` brand logo `148.3×40` = `12 <44px`).
  7. **Stale Cache-Buster Hashes (`lines 39–43`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
- **What to Delete / Cut (Mandatory):**
  - **Delete** all `blue-*` utility classes applied to SWEEPR (`lines 206–208, 242–269, 290, 339–348`) and restore brand `emerald-*` (`border-emerald-500/30`, `bg-emerald-700`, `bg-emerald-50/50 text-emerald-900`, `text-emerald-700`).
  - **Cut** the duplicate `Engineering Contrast` prose paragraph (`line 212`, `73` words) and corner ribbon (`lines 207–209`), which merely reword `<dl>` (`201–203`) and the matrix (`248–271`).
  - **Cut** the contradictory `+174%` label (`line 373`) or reconcile explicitly with `+210%` (`lines 8, 21, 29, 33`) using verified NordVPN Basic/Plus UK renewal math.
  - **Delete** the 2-line vs 3-line card asymmetry in Related cards (`lines 339–348` vs `349–364`) by keeping uniform 2-line or 3-line cards.
  - **Delete** `7` em-dashes (`lines 23, 33, 212, 280, 285, 300, 304`) and fix the missing apostrophe in `"SWEEPR VPNs"` (`line 376`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

### Group 1: Perception & Grouping (7)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 1. Aesthetic-Usability Effect | **Fail** | `blue-*` styling on SWEEPR (`206–270`), `9–29px` fixed nav clipping (`58/178`), and light `.btn` on dark banner (`323`) create visual incoherence. |
| 2. Common Region | **Pass** | Bordered `rounded-2xl bg-white` cards separate `#direct-answer` (`193`), Matrix (`233`), Sections (`278–292`), FAQ (`295`), and `<aside>` (`368`). |
| 3. Proximity | **Needs Work** | Google Play badge (`229`) sits inline after bulleted trust text (`224–228`); footer links (`392–400`) pack `20px`-tall targets closely on mobile wrap. |
| 4. Law of Prägnanz | **Needs Work** | Duplicated `Takeaway` (`206`) + `<dl>` (`200`) + `Matrix` (`233`) + `Sections` (`277`) forces extra scanning for 3 core differences. |
| 5. Similarity | **Fail** | Switching from emerald (`182, 193`) to blue (`206, 242, 290, 339`) and back to emerald (`349, 368`) breaks brand color consistency. |
| 6. Uniform Connectedness | **Needs Work** | SWEEPR table column (`242–269`) uses blue borders/fills (`border-blue-100`) instead of emerald, disconnecting it from the emerald `#direct-answer` (`193`) above. |
| 7. Von Restorff Effect | **Needs Work** | Blue badge (`207`) competes against emerald CTAs (`215, 319, 379`), confusing which brand owns which color. |

### Group 2: Memory, Attention & Decisions (14)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 8. Choice Overload | **Needs Work** | `5` distinct conversion actions (`Download`, `Lock Annual`, `Google Play`, `Renewal Checker`, `£1.99 Monthly`) + `6` Related cards (`339–364`). |
| 9. Chunking | **Needs Work** | `212`, `280`, `285`, `291` cluster multi-tier prices (`£74.99`, `£48.99`, `£1.99`) and bundle names inside 3-line prose blocks (`up to 99ch`). |
| 10. Cognitive Bias | **Needs Work** | Renewal hike framing (`+210%` at `8` vs `+174%` at `373`) backfires into skepticism when numbers contradict on the same page. |
| 11. Cognitive Load | **Fail** | Contradictory `%` hikes (`+210%` vs `+174%`), mixed `$`/`£` prices (`259` vs `291/308/380`), and unexplained `double-NAT` / `API token extraction` jargon raise extraneous load. |
| 12. Flow | **Needs Work** | `#currencySelectorMount` (`122`) language links navigate away from `/vs/nordvpn` to `/de`, `/fr`, `/es` homepages (`pricing-config.js:202`). |
| 13. Goal-Gradient Effect | **Needs Work** | No stepped migration path (e.g., `1. Check 3-Yr Renewal Hike -> 2. Export .conf -> 3. Cancel Nord Auto-Renew`). |
| 14. Hick's Law | **Needs Work** | Dual CTAs in `215/219`, `319/323`, `379/380` force constant binary choices without clear hierarchy. |
| 15. Mental Model | **Needs Work** | Technical buyers expect blue = NordVPN and green = SWEEPR; styling SWEEPR's column in blue (`242`) subverts the page's color mental model. |
| 16. Miller's Law | **Pass** | `5` matrix rows (`247–271`), `3` FAQ items (`298–310`), `3` `<dl>` boxes (`200–204`) stay well within `7±2` chunks. |
| 17. Peak-End Rule | **Needs Work** | Ending `<aside>` (`368–383`) contains the `+174%` contradiction (`373`), `"SWEEPR VPNs"` typo (`376`), and hardcoded `£1.99` (`380`). |
| 18. Selective Attention | **Needs Work** | `9–29px` fixed nav clipping (`58/178`) + competing blue/emerald accents disrupt initial focal entry. |
| 19. Serial Position Effect | **Needs Work** | Strong opening (`195`) on NordLynx `.conf` lock-in, weak ending due to errors in `<aside>` (`373–380`). |
| 20. Working Memory | **Fail** | Users must remember whether `+210%` or `+174%` is accurate and mentally convert `$95.99` (`[data-price]`) vs hardcoded `£74.99` (`291, 308`). |
| 21. Zeigarnik Effect | **Pass** | `"Check NordVPN Renewal →"` (`379`) and `"Run Instant IPv4, IPv6 & WebRTC Leak Verification →"` (`197`) create clear diagnostic loops. |

### Group 3: System & Design Principles (9)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`405–439`) delivers sub-400ms transitions. |
| 23. Fitts's Law | **Fail** | `12` targets `<44×44px` and `11` `<24×24px` at `390px` (`188` `16px`, `197` `16px`, `392–400` `20px`, `60` `40px`). |
| 24. Jakob's Law | **Needs Work** | Fixed `.glass-nav` clipping (`9–29px`), off-brand blue styling, and `#currencySelectorMount` redirect trap violate standard web expectations. |
| 25. Occam's Razor | **Needs Work** | `Engineering Contrast` card (`206–231`) duplicates `<dl>` (`200–204`) and Matrix (`233–275`). |
| 26. Paradox of the Active User | **Pass** | Above-the-fold links to `/tools/leak-test` (`197`), `/download` (`215`), and `/order` (`219`) let impatient users act immediately. |
| 27. Pareto Principle | **Needs Work** | Core 20% differentiators (`router .conf export` + `0% renewal hike`) are diluted across 6 repetitive sections. |
| 28. Parkinson's Law | **Pass** | `30s LAN device audit` (`316`) and `£1.99` 1st-month (`380`) keep perceived commitment fast. |
| 29. Postel's Law | **Needs Work** | `pricing-config.js` localizes only `6` `[data-price]` spans, leaving `19` hardcoded `£` symbols untranslated. |
| 30. Tesler's Law | **Pass** | Highlights that manual NordLynx token-extraction complexity (`201, 300`) is eliminated by SWEEPR's native `.conf` generator (`249`). |

### Group 4: Interaction Mechanics & Conversion Friction (4)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 31. Information Scent | **Needs Work** | Good scent on `/tools/vpn-renewal-price-checker` (`290, 379`), but `"SWEEPR VPNs"` typo (`376`) and `+174%` vs `+210%` mismatch reduce click confidence. |
| 32. Visibility of System Status | **Needs Work** | No live POP status from `/api/proof/live-stats`; `#mobileNavDrawer` (`nav.js:530`) stays `display: block` on `390 -> 1440` resize. |
| 33. Error Prevention | **Needs Work** | `/order?plan=monthly&offer=intro` (`380`) lacks Month-2 `£12.49/mo` renewal note; `nav.js:530` leaves `body.overflow = hidden` on desktop resize. |
| 34. Fogg Behavior Model | **Needs Work** | High motivation (avoiding 3x renewal hike + router OpenVPN bottleneck), but trust friction from `+174%`/`+210%` mismatch and missing Windows SHA-256 checksum lowers conversion readiness. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Targets NordVPN switchers facing Year-2 tripling or OpenWrt/Synology router lock-in (`280, 290`); `<aside>` (`368–383`) channels directly into `/tools/vpn-renewal-price-checker`.
  2. *Signup & Trial/Checkout:* Sets `sessionStorage.setItem('sweepr_selected_plan','annual')` (`219, 323`) on `/order?plan=annual`; `<aside>` links `/order?plan=monthly&offer=intro` (`380`) without disclosing `£12.49/mo` Month-2 standard rate.
  3. *Onboarding & Activation:* Links `/download` (`215`) and Google Play (`229`, `utm_medium=vs_nordvpn`), plus `/setup/synology-nas-docker-vpn` (`344`); omits Microsoft Store (`XPFPBXXLLG7604`) and Windows SHA-256.
  4. *Habit & Adoption:* Highlights `30s LAN device audit` (`316`) and `10.64.0.1` Smart-TV ACR protection (`304`).
  5. *Retention & Renewal:* Emphasizes `0% Year-2 Renewal Hike` (`226`), `1-click portal cancellation`, and `14-day money-back guarantee` (`291`).
  6. *Expansion & Advocacy:* Mentions router `.conf` whole-home coverage (`304`); omits explicit `+£14.99/yr` Wi-Fi Radar add-on pricing details found on sibling pages.
- **4 SaaS Concepts:**
  - *Time to Value:* Strong `30s` free scanner promise (`316`) and instant `/tools/vpn-renewal-price-checker` (`379`).
  - *Self-Serve to Support Handoffs:* Footer `/support` link (`399`); Section 1 (`280–281`) misses an inline link to `/setup` router guides.
  - *Lifecycle Messaging Alignment:* `£74.99/yr`, `£48.99/6mo`, `£1.99` intro (`259, 291`), `3` seats + router, `~723 KB Win / ~7.6 MB Mac` align with SoT, except `+174%` (`373`) vs `+210%` (`8`) drift.
  - *Involuntary Churn Prevention:* States `1-click portal cancellation` (`291`).
- **Responsiveness (`1440 / 768 / 390`):**
  - Fixed `.glass-nav` overlap (`9/13/29px`); `390px` unmasked table overflow (`357/340px`); `11` desktop prose blocks `>75ch` (`max 99ch`); `11` targets `<24px`; `#mobileNavDrawer` resize leak (`nav.js:530`).
- **Privacy / Legal Irony Check:**
  - `SWEEPR VPN (UK Sole Trader)` (`33, 390`), `SWEEPR VPN Engineering` (`33, 188`), and `GA4 G-7D28EEMNXX` (`45–50`, disclosed in `privacy.html`) pass `#220/#240`. JSON-LD `operatingSystem` (`33`) lists `iOS` without pre-launch note.
- **OS / Desktop Edge States:**
  - `#currencySelectorMount` (`122` + `pricing-config.js:202`) redirects `DE/FR/ES` switchers off `/vs/nordvpn` to `/de`, `/fr`, or `/es` homepage.
  - Non-Windows buyers clicking `"Download ~723 KB Windows App"` (`216`) rely on `/download` platform detection rather than OS-agnostic phrasing here.
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `<title>` (`52` decoded chars), `<meta description>` (`159` chars), `#direct-answer` (`48` words), `og-vs.png` (`22`), `speculationrules` (`405–439`), `0` `FAQPage`/`HowTo`/`VideoObject` — compliant with CI invariants.
  - WCAG 2.2 AA fails Target Size (`2.5.8`, `11` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<aside>` Kicker Contradiction & Typo (`website/vs/nordvpn.html:373, 376`)
- **Before (`nordvpn.html:373, 376`):**
  > Kicker (`373`): `NORDVPN • +174% RENEWAL HIKE CHECK`
  > Body (`376`): `Calculate NordVPN Standard renewal pricing over 36 months versus SWEEPR VPNs ~723 KB Windows client and flat rate.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (contradicts `+210% price hike` in `lines 8, 21, 29, 33`; missing apostrophe `"SWEEPR VPNs"`), **B8** (inconsistent figure destroys credibility at the bottom CTA), and **D17 Peak-End Rule**.
  - *Round 2 (Draft & Critique):* Align kicker with the `+210%` figure (or explicitly state `"UP TO +210% RENEWAL HIKE CHECK"`, matching `£2.50–£3/mo` teaser jumping to `£95–£139/yr`), fix `"SWEEPR VPN's"`, and add `[data-price="annualStr"]`.
  - *Round 3 (Refine & Critic Sign-Off):* Eliminates contradiction, fixes apostrophe, and adds dynamic price transparency.
- **Final Iterated Rewrite (A-Grade):**
  > **Kicker:** `NORDVPN • UP TO +210% RENEWAL HIKE CHECK`
  > **Body:** `Compare NordVPN's 36-month renewal jump (£95–£139/yr after intro terms) against SWEEPR VPN's ~723 KB Windows client and flat <span data-price="annualStr">£74.99</span>/yr price-lock.`

### Item 2: Takeaway Card Headline & Body (`website/vs/nordvpn.html:208, 210–213`)
- **Before (`nordvpn.html:208, 210, 212`):**
  > Ribbon (`208`): `NordLynx & Renewal Audit`
  > Headline (`210`): `Engineering Contrast: Proprietary Double-NAT vs Standard .conf`
  > Body (`212`): `NordVPN engineered NordLynx as a double-NAT abstraction over WireGuard to assign ephemeral internal keys inside its own apps—which means you cannot export native WireGuard .conf files for OpenWrt, pfSense, Synology Docker, or GL.iNet routers and are forced onto slower OpenVPN tunnels there. Meanwhile, its ~145–200+ MB desktop suite bundles Meshnet, Threat Protection Pro, and NordPass prompts while 2-year teaser bills triple to £95–£139/yr upon renewal.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **B2/B10** (`73`-word paragraph repeats `195`, `201–203`, and table `248–261`), **B3** (`double-NAT abstraction`, `ephemeral internal keys`), **B5** (leads with internal mechanism instead of router speed/cost impact), and **Pillar A** (em-dash).
  - *Round 2 (Draft & Critique):* Rewrite headline around the concrete router/cost outcome, explain why NordLynx affects routers in 1 plain sentence, and cut the corner ribbon.
  - *Round 3 (Refine & Critic Sign-Off):* Crisp 2-sentence scannable verdict with zero em-dashes and clear B3 plain language.
- **Final Iterated Rewrite (A-Grade):**
  > **Headline:** `Why Router Users Hit a Wall With NordLynx — And Pay Triple in Year 3` -> *(remove em-dash)* -> `Why NordVPN Locks Out Router WireGuard and Triples at Renewal`
  > **Body:** `NordVPN's NordLynx assigns temporary keys only inside its own apps, so you cannot download standard .conf files for OpenWrt, pfSense, Synology NAS, or GL.iNet routers without workarounds. SWEEPR exports clean WireGuard .conf profiles on demand, trims the desktop app to ~723 KB on Windows, and holds renewals at <span data-price="annualStr">£74.99</span>/yr instead of jumping to £95–£139/yr.`

### Item 3: Section 2 Headline & First Sentence (`website/vs/nordvpn.html:284–285`)
- **Before (`nordvpn.html:284–285`):**
  > `2. Trimming >200 MB Suite Overhead to ~723 KB Windows`
  > `Modern NordVPN installers bundle Threat Protection Pro background scanners, Meshnet peer overlays, dark-web monitors, and cross-sell banners for NordPass and NordLocker—ballooning disk usage past 145–200 MB with persistent system services.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (em-dash + `"ballooning"` cliché), **B5** (size comparison without stating user impact: startup speed, background CPU/RAM, zero upsell popups), and **B9** (impersonal).
  - *Round 2 (Draft & Critique):* Frame around what *you* avoid (`no password-manager popups, no persistent background scanners`) and add verifiable Windows binary proof (`~723 KB Authenticode-signed`, SHA-256).
  - *Round 3 (Refine & Critic Sign-Off):* Outcome-led, conversational, and verifiable.
- **Final Iterated Rewrite (A-Grade):**
  > **Headline:** `2. One ~723 KB Windows App Instead of a 200 MB Bundle`
  > **Body:** `If you only want fast encryption and clean LAN visibility, you should not have to install Meshnet overlays, dark-web monitors, or NordPass and NordLocker upsell banners. SWEEPR's Authenticode-signed Windows app weighs ~723 KB (~7.6 MB on macOS), runs zero background ad-suite services, and includes a free 30-second Home Wi-Fi device check.`

### Item 4: `<aside>` Intro Trial Button & Section 3 Mixed-Currency Copy (`website/vs/nordvpn.html:291, 380`)
- **Before (`nordvpn.html:291, 380`):**
  > `291`: `SWEEPR holds flat £74.99/yr (£6.25/mo), £48.99/6mo (£8.17/mo), and £1.99 first-month trial pricing with 1-click portal cancellation and a 14-day money-back guarantee.`
  > `380`: `Try 1st Month (£1.99)`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (all `5` SWEEPR prices hardcoded in GBP while table `259` uses `[data-price]`), **B7** (`Try 1st Month (£1.99)` omits Month-2 `£12.49/mo` renewal rate), and **D20 Working Memory**.
  - *Round 2 (Draft & Critique):* Bind every SWEEPR amount to `[data-price]` (`annualStr`, `annualPerMonthStr`, `sixMonthStr`, `introStr`, `monthlyStr`) and disclose Month-2 rate clearly.
  - *Round 3 (Refine & Critic Sign-Off):* Full currency parity and B7 compliance.
- **Final Iterated Rewrite (A-Grade):**
  > **291:** `SWEEPR locks your rate at <span data-price="annualStr">£74.99</span>/yr (<span data-price="annualPerMonthStr">£6.25</span>/mo) or <span data-price="sixMonthStr">£48.99</span>/6mo, or lets you test Month 1 for <span data-price="introStr">£1.99</span> (renews at <span data-price="monthlyStr">£12.49</span>/mo). Every plan includes 1-click portal cancellation and a 14-day money-back guarantee.`
  > **380:** `Try Month 1 (<span data-price="introStr">£1.99</span>)` *(with aria/title or sub-note `Renews £12.49/mo`)*

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — Canonical URL `https://sweeprvpn.com/vs/nordvpn` (`line 10`) and `sitemap.xml` count (`94`) are locked (`#129`, `#310`).
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — `<title>` (`line 7`, `52` chars) and `<meta description>` (`line 8`, `159` chars, containing `+210% price hike`) must remain `<=60` / `<=160` decoded chars.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`lines 193–199`, `48` words) must remain `40–60` words.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — `line 33` `@graph` (`TechArticle`, `SoftwareApplication`, `BreadcrumbList`).
- `[TRIBUNAL_CANDIDATE: 5gram_dice_overlap_30pct]` — Rewriting Sections 1–3 (`lines 278–292`) must maintain `<30%` 5-gram Dice overlap across `/vs/*` (`#207`).
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Related cards (`lines 338–365`) must preserve `0` orphans and depth `<=2` (`#203`).
- `[TRIBUNAL_CANDIDATE: order_cta_hooks]` — Preserve `sessionStorage.setItem('sweepr_selected_plan','annual')` (`lines 219, 323`) and `data-store-cta="google_play"` (`line 229`, `utm_medium=vs_nordvpn`).
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Preserve `og-vs.png` (`line 22`), `<aside data-journey-intent="renewal_comparison">` (`lines 368–383`), and `speculationrules` (`lines 405–439`).

---

## 9. Actionable Fixes
1. **[P0] Reconcile `+174%` vs `+210%` Renewal Contradiction & Fix Typo (`website/vs/nordvpn.html:373, 376`):** `Effort: Low` | `Impact: High` — Update `line 373` to `NORDVPN • UP TO +210% RENEWAL HIKE CHECK` (or state exact base-tier % explicitly in both `line 8` and `line 373`), and fix `"SWEEPR VPNs"` -> `"SWEEPR VPN's"` at `line 376`.
2. **[P1] Replace Off-Brand `blue-*` Classes With `emerald-*` (`website/vs/nordvpn.html:206–208, 242–269, 290, 339–348`):** `Effort: Low` | `Impact: High` — Change `border-blue-500/30`, `bg-blue-600`, `bg-blue-50/50 text-blue-900 border-blue-100`, `text-blue-600`, and `hover:border-blue-400` to SWEEPR's `emerald-*` tokens (`border-emerald-500/30`, `bg-emerald-700`, `bg-emerald-50/50 text-emerald-900 border-emerald-100`, `text-emerald-700`, `hover:border-emerald-400`).
3. **[P1] Fix Fixed `.glass-nav` Top Overlap (`website/vs/nordvpn.html:178` & `website/style.css:119`):** `Effort: Low` | `Impact: High` — Increase `<main>` top padding from `py-12` (`48px`) to `pt-24 md:pt-28 pb-12 md:pb-16` (or switch `.glass-nav` to `sticky`) to eliminate `9px / 13px / 29px` header overlap.
4. **[P1] Wrap All SWEEPR Prices in `[data-price]` (`website/vs/nordvpn.html:195, 202, 212, 291, 308, 380`):** `Effort: Low` | `Impact: High` — Replace hardcoded `£74.99`, `£48.99`, `£6.25`, `£8.17`, and `£1.99` with `<span data-price="...">` tags so `pricing-config.js` localizes all SWEEPR figures uniformly alongside line `259`.
5. **[P1] Add Static `.edge-scroll-mask`, Fix Tap Targets `<24px` & Constrain Prose `<=75ch` (`website/vs/nordvpn.html:188, 197, 237, 278–292, 392–400`):** `Effort: Low` | `Impact: High` — Add `edge-scroll-mask` to `line 237`, add `max-w-[68ch]` to body prose (`278–292`), and give `#eeat-author-byline` (`188`), `#direct-answer` (`197`), and footer links (`392–400`) `py-2 inline-flex` hit targets (`>=24px` / `44px`).
6. **[P1] Fix Dark Banner Heading, Secondary Button & Cache-Buster Hashes (`website/vs/nordvpn.html:39–43, 314, 323`):** `Effort: Low` | `Impact: Med` — Change `<h3>` (`314`) to `<h2>`, apply a dark-ghost button class on `line 323` overriding `style.css:261–263`, and update hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
7. **[P2] Add Proof-of-Work Artifacts & Fix Shared Dropdown/Drawer JS (`website/vs/nordvpn.html:229, 254`, `pricing-config.js:202`, `nav.js:530`):** `Effort: Med` | `Impact: Med` — Surface Windows SHA-256 checksum (`B2D1A295...`) and Microsoft Store link (`XPFPBXXLLG7604`), prevent `#currencySelectorMount` from redirecting `/vs/nordvpn` to `/de`/`/fr`/`/es` homepages, and reset `#mobileNavDrawer` on `>=768px` resize.
