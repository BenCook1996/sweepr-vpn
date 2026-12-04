# Page Audit: `vs--mullvad` (`/vs/mullvad`)

## 1. Header Metadata
- **Slug:** `vs--mullvad`
- **URL Route:** `/vs/mullvad`
- **File Path:** `website/vs/mullvad.html` (`466` lines)
- **Category:** `landing-seo`
- **Template Architecture:** Tailwind + `style.css` (`tailwind.min.css?v=fbbf784c`, stale `style.css?v=a5eea768` vs disk `a9a7265c`, stale `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, stale `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **C** *(Functional but Generic — strongest competitor fairness in `/vs/*`, held back by a fake marketing-summary `<pre>` block, missing inline Proof-of-Work hashes/telemetry, 4-to-21 mixed-currency split, 10 em-dashes, and M2 layout/tap-target defects)*
- **Pillar Grades:** `A: C` | `B: C` | `C: C` | `D: C` | `E: C`
- **Viewport Status (M2 Live Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **1440×900 (Desktop):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), **9px fixed `.glass-nav` overlap** (`navHeight: 73px`, `firstMainChildTop: 64px` on `article`), **11 prose blocks >75ch** (`max: 122ch`, `median: 95ch`, `15` measured), `0` real contrast failures, `32` tap targets (`12 <44px`, `11 <24px`, `0` spacing collisions), `1` table (`846/846px`, `withoutMaskCount: 1`).
  - **768×1024 (Tablet):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 753`, `vw: 768`), **13px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 64px`), `7` prose blocks >75ch (`max: 95ch`, `median: 75ch`), `0` real contrast failures, `32` tap targets (`12 <44px`, `11 <24px`), `1` table (`703/703px`, `withoutMaskCount: 1`).
  - **390×844 (Mobile):** `HTTP 200`, `0px` page horizontal overflow (`scrollWidth: 390`), **29px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 48px`), `0` prose >75ch (`max: 41ch`, `median: 35ch`), `0` real contrast failures, `29` tap targets (`12 <44px`, `11 <24px`), **1 overflowing table without static `.edge-scroll-mask`** (`scrollWidth: 369px` vs `parentClientWidth: 340px`, `+29px`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:** **Partial Pass (Hero/Takeaway) / Fail (Middle Boilerplate Cadence).**
  - *Passes:* Lines `183–212` and `258–289` contain genuine Mullvad-specific engineering facts: 16-digit no-email account tokens, cash-by-mail vouchers, €5/mo (€60/yr) flat billing, Gothenburg origin, `~85 MB` desktop app, `5` keys max, and the 2023 discontinuation of inbound port forwarding.
  - *Fails:* Lines `291–299` (Sections 2 & 3) and `310–316` (FAQs 2 & 3) revert to the shared `/vs/*` template triad (`~723 KB Win / ~7.6 MB Mac / ~14.6 MB Android`, `30s ARP/mDNS/SSDP/OUI` Wi-Fi Radar, `10.64.0.1` Smart-TV ACR sinkhole, `£1.99 / £12.49 / £48.99 / £74.99`) repeated across `5` separate blocks (`#direct-answer` `195`, `<dl>` `201–203`, Takeaway `212`, Table `248–277`, Body/FAQ `292–316`, `<pre>` `387–390`).
- **Proof of Work Artifacts & Gaps:**
  - *Present:* Honest disclosure that **neither** SWEEPR nor Mullvad (since 2023) supports inbound NAT port forwarding (`203, 259, 386`), Google Play CTA (`229`, `com.sweepr.vpn`), and specific protocol parameters (`10.64.0.1`, `65-domain` ACR blocklist / `43` CDN safelist implied via `202`, `MTU 1412/1420` at `297`, `tmpfs /run/sweepr 8h TTL` at `311`).
  - *Gaps:*
    1. **Fake Marketing `<pre>` Block (`lines 387–390`):** Inside `#enriched-mullvad-port-forwarding-alternative` (`384–391`), `<pre><code>` contains 3 plain-English marketing summary lines (`Tunnel Stack : Open-Source Kernel WireGuard...`, `Installers : ~723 KB Win...`, `LAN Security : 30s ARP/OUI...`) rather than an actual WireGuard `.conf` snippet or CLI command.
    2. **Ambiguous Warrant Canary Link (`line 358`):** Card claims `"SWEEPR SHA-256 Warrant Canary"`, yet the page never displays the verifiable Windows `.exe` SHA-256 checksum (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`) or live `/api/proof/live-stats` POP probe latencies.
    3. **Missing Microsoft Store Link:** Links Google Play (`229`), omits live Microsoft Store listing (`XPFPBXXLLG7604`).
- **Mechanism Over Adjectives:** Good concrete nouns (`ARP/mDNS/SSDP/OUI` `249, 292`, `tmpfs` `/run/sweepr` `8h TTL` `311`, `MTU 1412/1420` `297`, `10.64.0.1` `254, 293`), though `"Beginner-friendly"` (`264`) and `"step-by-step"` (`297`) lack a concrete `.conf` preview.
- **Opinionated POV:** **Strongest in `/vs/*`.** Explicitly respects Mullvad's integrity (`"Respect where it is earned"`, `212`; `"wins on raw per-year price if you only need 5 device tunnels and anonymous cash vouchers"`, `307`) and refuses to pretend SWEEPR offers port forwarding (`203, 259, 386`) or cash-by-mail / Monero checkout (`298, 311` accurately list Stripe card, PayPal, Apple Pay, Google Pay).
- **AI Clichés & Formatting Tells:**
  - **10 em-dashes (`—`):** `lines 23, 33, 190, 210, 212, 250, 286, 288, 315, 401` — highest em-dash density among the 5 audited `/vs/*` pages.
  - Formulaic contrast cadence (`"Respect where it is earned... Where Mullvad stops..."` `212`; `"Unlike marketing-heavy conglomerates..."` `287`).
- **Cross-Page / Product Truth Inconsistencies:**
  - **Mixed-Currency Split:** Only `4` `[data-price]` spans exist (`220, 270, 323×2`) while **21 hardcoded `£` symbols** remain in `<body>` (`190, 195, 201, 212, 220, 270×2, 287, 288, 293, 296, 298×3, 306, 307×2, 323, 386×3`). A US or EU visitor sees `$6.25/mo` / `$74.99/yr` next to hardcoded `£1.99`, `£48.99/6mo`, `£74.99/yr`, and `+£14.99/yr` on the same screen.
  - **JSON-LD `operatingSystem` iOS Nuance (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` without noting native Apple App Store build is `PRE-LAUNCH / NOT YET LIVE` (`#220/#240`).
  - **Canonical Specs Verified:** `~723 KB` Windows, `~7.6 MB` macOS, `~14.6 MB` Android (`276, 311`), `3` seats + unlimited router (`203, 276`), `£1.99 / £12.49 / £48.99 / £74.99 / +£14.99` (`270, 293, 298`), `SWEEPR VPN (UK Sole Trader)` (`33, 415`), `SWEEPR VPN Engineering` (`33, 188`), `0` AmneziaWG/TCP 443/live Monero/streaming-bypass claims.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence (`website/vs/mullvad.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`193–199`) summarizes the verdict early, but the user must scroll past `<dl>` (`200–204`) and the 2-paragraph Takeaway (`206–231`) before seeing the comparison matrix (`233–282`). |
| **B2. Scannability** | **Needs Work** | Desktop prose hits `122ch` max (`median 95ch`, `11` blocks `>75ch`); prose paragraphs in `287–298` lack bold lead-ins or bulleted takeaways; `#enriched-mullvad-port-forwarding-alternative` (`384–391`) is visually disjointed at the bottom. |
| **B3. Plain Everyday Language** | **Fail** | Dense jargon without plain-English glosses: `ARP/mDNS/SSDP`, `IEEE OUI`, `/24 Wi-Fi subnet`, `neighbor bridges` (`249, 288, 292`), `MTU 1412/1420` (`297`), `tmpfs` `/run/sweepr` `8h TTL` (`311`), and `ACR` (`190, 202, 254`). |
| **B4. Action-Oriented Labels** | **Needs Work** | Primary CTAs are clear (`"Get Free Wi-Fi Scanner (~723 KB Win)"` `216`, `"Run Free 30s ARP Scan"` `327`, `"Test Smart-TV Tracking →"` `404`), but `"Start SWEEPR Pro →"` (`331`) hides plan/price and `"Google Play"` (`229`) lacks context (`"Android App on Google Play"`). |
| **B5. User Outcomes Over Features** | **Needs Work** | Section 1–3 headings (`286, 291, 296`) lead with specs (`"Hidden-Camera ARP Radar & 10.64.0.1..."`) instead of buyer outcomes (`"Find Unknown Devices on Airbnb or Home Wi-Fi in 30 Seconds"`). |
| **B6. Progressive Disclosure** | **Needs Work** | No expandable technical details or inline `.conf` drawer; dumps every price tier (`£1.99`, `£12.49`, `£48.99`, `£74.99`, `+£14.99`) inline inside prose (`298`) and repeats the full stack in `387–390`. |
| **B7. Friction-Point Microcopy** | **Needs Work** | Mentions `"£1.99 first-month trial"` (`201, 212, 220, 270, 298`) without disclosing next to the `/order?plan=monthly&offer=intro` CTA (`219–221`) that Month 2 renews at `£12.49/mo` (`298` buries it in parentheses). No Authenticode/SmartScreen reassurance beside `/download` (`215`). |
| **B8. Consistent Voice & Tone** | **Pass** | Sober, peer-respecting engineering tone throughout (`190, 212, 287, 307`); avoids hype while differentiating clearly on LAN visibility and router onboarding. |
| **B9. Conversational "You/Your"** | **Needs Work** | Often slips into third-person engineering abstracts (`"Once packets leave your laptop..."` switches to `"Mullvad optimizes..."` `288`; `"Deploying Mullvad on pfSense..."` `297`; `"SWEEPR pairs..."` `212`). |
| **B10. Eliminate Redundancy** | **Fail** | Repeats the exact 4 facts (`€5/mo` vs `£1.99`/`£74.99`, `no port forwarding`, `30s ARP scanner`, `10.64.0.1 ACR`) **6 times** across `190`, `195`, `201–203`, `212`, `248–277`, `287–316`, and `386–390`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Moderate-low. The `<dl>` 3-box grid (`200–204`), Takeaway box (`206–231`), Table (`233–282`), and `#enriched-mullvad-port-forwarding-alternative` (`384–391`) duplicate the same data points with heavy card borders, corner ribbons (`207–209`), and shadows.
- **AI Tells & Visual Craft Defects:**
  1. **Fixed `.glass-nav` Cascade Overlap (M2 P1):** `style.css:119` (`position: fixed`) overrides `.sticky` on `<nav>` (`line 58`). With `<main class="... py-12 ...">` (`line 178`), the `73–77px` navbar overlaps `<article>` by **9px (`1440px`) / 13px (`768px`) / 29px (`390px`)**.
  2. **Overridden `#enriched-*` Hybrid Card (`lines 384–391`):** Inline styles set dark slate `background:rgba(15,23,42,0.88);color:#f8fafc`, which `style.css:527–551` overrides (`!important`) to light Mineral Paper (`--surface` / `--fg`) while leaving `<pre>` dark `#141820`. Worse, `<pre>` (`387–390`) contains non-code marketing prose, triggering `nav.js:173–199` to attach a `"Copy"` button to a sales summary.
  3. **`390px` Table Overflow Without `.edge-scroll-mask` (`line 237`):** Table measures `369px` inside a `340px` parent (`+29px`); static HTML has only `overflow-x-auto` (`nav.js:155–157` adds `.edge-scroll-mask` only for non-webdriver browsers post-DOMContentLoaded).
  4. **Prose Measure > `75ch` (`11` blocks at `1440px`):** `max-w-4xl` (`896px`) container lets body `<p>` (`287–298`) reach `122ch` (`median 95ch`), well above the `50–75ch` readability ceiling.
  5. **Heading Hierarchy Defect (`line 321`):** Dark conversion banner uses `<h3>` (`321`) directly after FAQ `<h3>` items (`306, 310, 314`) instead of a top-level `<h2>`.
  6. **Dark Banner Secondary CTA Styling (`line 330`):** `<a ... class="btn btn-big">Start SWEEPR Pro →</a>` inherits light `--bg-subtle` fill (`style.css:261–263`) instead of a dark-surface secondary outline/ghost treatment.
  7. **Tap Targets `<24px` / `<44px` (`390px`):** `11` targets `<24×24px` (`#eeat-author-byline` canary link `244×16` at `188`, `#direct-answer` link `245.3×16` at `197`, `8` footer links `20px` tall at `417–425`, plus `brand` logo link `148.3×40` at `60`).
  8. **Stale Cache-Buster Hashes (`lines 39, 41–43`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
- **What to Delete / Cut (Mandatory):**
  - **Delete** the fake marketing `<pre>` block inside `#enriched-mullvad-port-forwarding-alternative` (`lines 387–390`) — either replace with a genuine outbound WireGuard `wg0.conf` snippet (marked illustrative/template) or remove lines `384–391` entirely after merging the 2023 port-forwarding detail into Section 1 (`285–289`).
  - **Cut** the redundant 4-sentence `Honest Engineering Verdict` summary paragraph (`line 212`, `79` words) — condense to a 1-sentence verdict hook since `<dl>` (`200–204`) and the table (`238–280`) sit immediately above and below it.
  - **Delete** the `corner ribbon` `<div class="absolute top-0 right-0...">` (`lines 207–209`) to reduce visual card clutter.
  - **Cut** redundant SWEEPR price/size recaps inside `line 307` and `line 311` (`~723 KB / ~7.6 MB / ~14.6 MB`) where they duplicate `line 276` and `line 298`.
  - **Delete** excess em-dashes (`10` occurrences across `lines 23, 33, 190, 210, 212, 250, 286, 288, 315, 401`) and replace with periods, colons, or parentheses.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

### Group 1: Perception & Grouping (7)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 1. Aesthetic-Usability Effect | **Needs Work** | `9–29px` fixed navbar overlap (`58` vs `178`), light-gray `.btn` inside dark banner (`330`), and hybrid overridden `#enriched-mullvad-port-forwarding-alternative` (`384–391`) degrade perceived craft. |
| 2. Common Region | **Pass** | Distinct bordered `rounded-2xl bg-white` containers clearly group `#direct-answer` (`193`), Takeaway (`206`), Matrix (`233`), Sections (`285–299`), FAQ (`302`), and `<aside>` (`393`). |
| 3. Proximity | **Needs Work** | Footer links (`416–425`) at `20px` height sit close vertically on wrap; Google Play badge (`229`) mixes inline text bullets (`224–228`) with a `48px` dark button in the same flex row. |
| 4. Law of Prägnanz | **Needs Work** | Repeating the same metrics in `<dl>` (`200`), Takeaway (`206`), Table (`233`), 3 Prose Cards (`284`), and `#enriched-*` (`384`) increases structural complexity unnecessarily. |
| 5. Similarity | **Needs Work** | Related grid (`346–380`) mixes 3 cards that have 3 text lines (`346–360`) with 5 compact 2-line cards (`361–380`), creating uneven grid row heights. |
| 6. Uniform Connectedness | **Pass** | Table columns (`242–277`) use `bg-emerald-50/50 border-l border-emerald-100` to connect all SWEEPR capabilities visually. |
| 7. Von Restorff Effect | **Needs Work** | Emerald callouts appear simultaneously in badge (`182`), `#direct-answer` (`193`), Takeaway (`206`), Table col (`242`), Dark CTA (`326`), and `<aside>` (`393`), diluting primary CTA focal dominance. |

### Group 2: Memory, Attention & Decisions (14)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 8. Choice Overload | **Needs Work** | Page offers 6 distinct exit destinations (`Download`, `£1.99 Monthly`, `£74.99 Annual`, `Google Play`, `Leak Test`, `Smart-TV Check`) plus 8 Related cards (`346–380`). |
| 9. Chunking | **Needs Work** | `212`, `288`, `298`, and `311` pack 4–6 specs (`£1.99`, `£12.49`, `£48.99`, `£74.99`, `Stripe/PayPal/Apple/Google Pay`, `~723 KB/~7.6 MB/~14.6 MB`) into dense unchunked paragraphs up to `122ch` wide. |
| 10. Cognitive Bias (Anchoring/Loss Aversion) | **Pass** | Anchors Mullvad's honest €60/yr flat model fairly while framing lost LAN/Smart-TV visibility (`288, 292`). |
| 11. Cognitive Load | **Fail** | Unexplained networking acronyms (`ARP/mDNS/SSDP/OUI`, `tmpfs`, `MTU 1412/1420`, `ACR`) combined with dual currencies (`€5/€60` vs `£1.99/£74.99` vs `$` via `[data-price]`) spike extraneous load. |
| 12. Flow | **Needs Work** | Clicking `#currencySelectorMount` (`122`) to switch language redirects out of `/vs/mullvad` to `/de`, `/fr`, or `/es` (`pricing-config.js:202`), breaking comparison flow. |
| 13. Goal-Gradient Effect | **Needs Work** | No visual progression from `Step 1: Free 30s Wi-Fi Scan` -> `Step 2: £1.99 Trial` -> `Step 3: Router .conf`. |
| 14. Hick's Law | **Needs Work** | Multiple competing dual-CTA pairs (`215/219`, `326/330`, `404/405`) plus 8 Related cards (`346–380`) slow decision time. |
| 15. Mental Model | **Needs Work** | Presenting marketing summary bullets inside `<pre><code>` (`387–390`) violates developers' mental model that `<pre>` holds copyable configs/commands. |
| 16. Miller's Law | **Pass** | Matrix (`247–278`) limits comparison criteria to `6` rows; FAQ (`305–317`) limits to `3` questions; `<dl>` (`200–204`) uses `3` items. |
| 17. Peak-End Rule | **Needs Work** | Page ends on `#enriched-mullvad-port-forwarding-alternative` (`384–391`, fake `<pre>` overridden by `style.css:527`) followed by `<aside>` (`393–408`) with a `£` mismatch for non-UK visitors. |
| 18. Selective Attention | **Needs Work** | Competing bold green boxes (`193`, `206`, `242`, `393`) fragment gaze; `122ch` line widths (`1440px`) scatter eye tracking. |
| 19. Serial Position Effect | **Needs Work** | First table row (`248`) leads with Wi-Fi Radar instead of the primary Mullvad differentiator (price/trial + port-forwarding parity), while bottom `<section>` (`384`) feels tacked on. |
| 20. Working Memory | **Fail** | Mixed currencies (`$95.99` in `[data-price]` vs `£74.99` in hardcoded prose) force international users to mentally convert GBP/EUR/USD mid-comparison. |
| 21. Zeigarnik Effect | **Pass** | `<aside>` (`393–408`) opens a curiosity loop (`"Test your Smart-TV ACR exposure and MAC vendor visibility—features Mullvad leaves out"`). |

### Group 3: System & Design Principles (9)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`430–464`) keeps page transitions and asset loads well under `400ms`. |
| 23. Fitts's Law | **Fail** | `12` non-prose targets `<44×44px` and `11` `<24×24px` at `390px` (`188` canary `16px`, `197` `#direct-answer` link `16px`, `417–425` footer links `20px`, `60` brand `40px`). |
| 24. Jakob's Law | **Needs Work** | Uses standard comparison matrix pattern, but fixed header clipping (`9–29px`) and `EN/DE/FR/ES` selector in a pricing mount slot (`122`) violate conventions. |
| 25. Occam's Razor | **Fail** | `#enriched-mullvad-port-forwarding-alternative` (`384–391`) and `Honest Engineering Verdict` prose (`212`) add redundant entities beyond `<dl>` + Table + 3 Sections. |
| 26. Paradox of the Active User | **Pass** | Users can jump straight to `/tools/leak-test` (`197`) or `/download` (`215`) above the fold without reading the full essay. |
| 27. Pareto Principle | **Needs Work** | 80% of buyer objections (Mullvad €5 flat vs SWEEPR £1.99 trial + LAN scanner + port-forwarding parity) are buried across 6 repetitive blocks instead of 1 crisp above-the-fold proof + matrix. |
| 28. Parkinson's Law | **Pass** | `30s ARP scan` (`226, 249`) and `£1.99 1st-Month trial` (`270`) anchor low time/effort commitment. |
| 29. Postel's Law | **Needs Work** | Visitor currency auto-detection (`pricing-config.js`) fails to translate `21` hardcoded `£` strings in prose, breaking graceful input/locale adaptation. |
| 30. Tesler's Law | **Pass** | Complexity of manual WireGuard router keygen is accurately shifted onto SWEEPR's `.conf` wizard (`264, 297`). |

### Group 4: Interaction Mechanics & Conversion Friction (4)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 31. Information Scent | **Needs Work** | `"SWEEPR SHA-256 Warrant Canary"` (`358`) promises SHA-256 verification on the comparison page without showing the hash inline; `"Compare 36-Month Renewal Curves"` (`363`) is strong. |
| 32. Visibility of System Status | **Needs Work** | Static comparison claims `10Gbps bare-metal` (`276, 311`) with zero live `/api/proof/live-stats` server status readout, and `#mobileNavDrawer` (`nav.js:530`) stays `display: block` if resized from `390px` to `1440px`. |
| 33. Error Prevention | **Needs Work** | Clicking `/order?plan=monthly&offer=intro` (`219`) lacks inline disclosure that Month 2 renews at `£12.49/mo` (`298` buries it); `nav.js:530` resize leaves scroll locked. |
| 34. Fogg Behavior Model | **Needs Work** | Motivation (LAN/Smart-TV defense) and Prompts (`215, 326, 404`) are present, but Ability drops for non-Windows/iOS users (`"Get Free Wi-Fi Scanner (~723 KB Win)"` `216` assumes Windows; iOS pre-launch isn't noted beside download CTA). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Strong Mullvad contrast; `<aside data-journey-intent="renewal_comparison">` (`393–408`) bridges nicely to `/tools/smart-tv-tracking-check`.
  2. *Signup & Trial/Checkout:* Sets `sessionStorage.setItem('sweepr_selected_plan','monthly')` (`219`) and `'annual'` (`330`), matching `protected-registry.json` CRM funnel hooks; omits Month-2 `£12.49` renewal disclosure next to `219`.
  3. *Onboarding & Activation:* References `/download` (`215`), Google Play (`229`), and router `.conf` wizards (`297`); omits Microsoft Store (`XPFPBXXLLG7604`) and iOS Safari/QR fallback clarification.
  4. *Habit & Adoption:* Highlights 30s ARP/OUI scanner (`292`) and `10.64.0.1` ACR blocking (`293`).
  5. *Retention & Renewal:* States flat `£74.99/yr` (`0%` hike) + 14-day refund (`298`).
  6. *Expansion & Advocacy:* Upsells optional `+£14.99/yr` Wi-Fi Radar & Smart-TV Shield (`293`) without pre-checked dark patterns.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Good `30s free ARP scan` promise (`216, 226`), though `/download` CTA assumes Windows desktop (`~723 KB Win`) rather than offering browser tools first for mobile visitors.
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`424`); no inline link to `/setup` router guides inside Section 3 (`297`, unlike `totalvpn.html:297`).
  - *Lifecycle Messaging Alignment:* `298, 311` list Stripe, PayPal, Apple Pay, Google Pay (truthful; avoids unshipped Monero claim).
  - *Involuntary Churn Prevention:* Mentions `14-day refund policy` (`298`), omits `1-click portal cancellation` (`totalvpn.html:213, 289` states it explicitly).
- **Responsiveness (`1440 / 768 / 390`):**
  - Fixed `.glass-nav` overlap (`9/13/29px`); `390px` unmasked table overflow (`369/340px`); `11` desktop prose blocks `>75ch` (`max 122ch`); `11` mobile targets `<24px`; `#mobileNavDrawer` (`nav.js:530`) desktop `display:block` + `body.overflow:hidden` leak on `390 -> 1440` resize.
- **Privacy / Legal Irony Check:**
  - `SWEEPR VPN (UK Sole Trader)` (`33, 415`) and `SWEEPR VPN Engineering` (`33, 188`) match `#220/#240`.
  - GA4 `G-7D28EEMNXX` (`45–50`) is disclosed in `privacy.html` (`#220`) and gated for bots in `nav.js:406–414`. Zero ad pixels or `[Company Name]` placeholders.
  - Note: JSON-LD `SoftwareApplication.operatingSystem` (`line 33`) includes `iOS` without pre-launch qualification (`#220/#240`).
- **OS / Desktop Edge States:**
  - Non-Windows visitors see `"Get Free Wi-Fi Scanner (~723 KB Win)"` (`216`) without macOS/Android/Linux routing until `/download` (though Google Play `229` helps Android).
  - `#currencySelectorMount` (`122` + `pricing-config.js:202`) renders an `EN/DE/FR/ES` language switcher that redirects `/vs/mullvad` visitors back to `/de`, `/fr`, or `/es` homepage instead of staying on `/vs/mullvad`.
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `<title>` (`60` decoded chars), `<meta description>` (`141` chars), `#direct-answer` (`47` words), `og:image: og-vs.png` (`22`), `speculationrules` (`430–464`), `0` `FAQPage`/`HowTo`/`VideoObject` JSON-LD — all pass CI invariants.
  - WCAG 2.2 AA fails Target Size (`2.5.8`, `11` targets `<24×24px` at `390px`: `188, 197, 417–425`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Lead Paragraph (`website/vs/mullvad.html:189–191`)
- **Before (`mullvad.html:190`):**
  > `A candid engineering comparison honoring Mullvad’s anonymous account tokens, audited RAM nodes, and €5/mo flat rate—while showing where SWEEPR’s ARP camera radar, 10.64.0.1 ACR shield, and £1.99 trial pull ahead.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (em-dash tell, hardcodes `£1.99` without `[data-price]`), **B3** (`ARP`, `ACR`, `10.64.0.1` lack plain-English meaning), **B9** (third-person summary instead of buyer outcome).
  - *Round 2 (Draft & Critique):* `"Mullvad excels at anonymous accounts and flat €5/mo pricing. See where SWEEPR adds local Wi-Fi camera detection, Smart-TV ad-tracker blocking, and a lower-risk first month."` — Better plain language (B3), removes em-dash, but loses concrete proof (`30s scan`, `~723 KB`, no port-forwarding parity) and could include `[data-price="introStr"]`.
  - *Round 3 (Refine & Critic Sign-Off):* Concrete mechanism + plain English + dynamic `[data-price]` + zero em-dash.
- **Final Iterated Rewrite (A-Grade):**
  > `Mullvad excels at anonymous 16-digit tokens and €5/mo flat billing. Here is where SWEEPR VPN matches its zero-logs standard and where our 30-second Wi-Fi camera scanner, Smart-TV tracker filter, and <span data-price="introStr">£1.99</span> first-month trial fit households better.`

### Item 2: Takeaway Card Headline & Paragraph (`website/vs/mullvad.html:210–213`)
- **Before (`mullvad.html:210, 212`):**
  > `Two Serious WireGuard Contenders — Different Blind Spots`
  > `Respect where it is earned: Gothenburg-based Mullvad pioneered no-email 16-digit account numbers, anonymous cash-by-mail vouchers, open-source clients, and flat €5/month (€60/yr) pricing without promo traps. Where Mullvad stops is your home router threshold—after discontinuing port forwarding in 2023, it still leaves smart cameras, Smart-TV ACR trackers, and uninvited Wi-Fi guests completely uninspected. SWEEPR pairs RAM-only WireGuard with a free 30-second ARP/OUI scanner, 10.64.0.1 ACR blocking, guided router .conf wizards, and a £1.99 trial month.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (`2` em-dashes, hardcoded `£1.99`), **B1/B2/B10** (`79`-word wall repeating `<dl>` `201–203` and `#direct-answer` `195`), **B3** (`ARP/OUI`, `ACR`).
  - *Round 2 (Draft & Critique):* Trim to a 2-sentence scannable engineering verdict with an explicit buyer split (`Choose Mullvad if... Choose SWEEPR if...`) so users decide in 5 seconds.
  - *Round 3 (Refine & Critic Sign-Off):* Passes B1/B2/B5/B10 and Pillar A fairness.
- **Final Iterated Rewrite (A-Grade):**
  > **Headline:** `Mullvad Protects Your Tunnel. SWEEPR Also Audits Your Wi-Fi.`
  > **Body:** `Choose Mullvad (€5/mo flat) if you need anonymous cash-by-mail vouchers and 5 standalone device keys. Choose SWEEPR (<span data-price="introStr">£1.99</span> Month 1, then <span data-price="monthlyStr">£12.49</span>/mo or <span data-price="annualStr">£74.99</span>/yr) if you want guided router configs, a free 30-second Wi-Fi scan that spots unknown cameras, and Smart-TV tracking protection (note: neither provider supports inbound port forwarding).`

### Item 3: Takeaway Trial CTA & Friction Microcopy (`website/vs/mullvad.html:219–221`)
- **Before (`mullvad.html:219–221`):**
  > `Try £1.99 Month One or <span data-price="annualPerMonthStr">£6.25</span>/mo Yearly &rarr;`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (`£1.99` hardcoded beside `[data-price]` `annualPerMonthStr`), **B7** (omits Month-2 standard renewal rate `£12.49/mo` near the trial CTA — potential dark-pattern surprise), and **B4** (dual-choice label inside one button).
  - *Round 2 (Draft & Critique):* Focus the button on one action (`Try 30 Days for <span data-price="introStr">£1.99</span>`) and place clear renewal + refund microcopy immediately below (`Renews at £12.49/mo unless switched or cancelled in 1 click · 14-day refund`).
  - *Round 3 (Refine & Critic Sign-Off):* Full `[data-price]` parity + honest B7 disclosure.
- **Final Iterated Rewrite (A-Grade):**
  > **Button:** `Try 30 Days for <span data-price="introStr">£1.99</span> &rarr;`
  > **Microcopy below CTA:** `Month 2 renews at <span data-price="monthlyStr">£12.49</span>/mo (or lock <span data-price="annualStr">£74.99</span>/yr anytime). Cancel in 1 click · 14-day money-back guarantee.`

### Item 4: Fake Marketing `<pre>` Block (`website/vs/mullvad.html:384–391`)
- **Before (`mullvad.html:387–390`):**
  > `<pre ...><code># SWEEPR WireGuard &amp; Router Summary (Outbound Privacy + .conf Export)`
  > `Tunnel Stack : Open-Source Kernel WireGuard (Outbound Privacy + .conf)`
  > `Installers   : ~723 KB Win .exe / ~7.6 MB macOS .dmg / ~14.6 MB Android .apk`
  > `LAN Security : 30s ARP/OUI Camera Finder + 10.64.0.1 ACR Sinkhole</code></pre>`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (disguises marketing copy as a `<pre>` terminal/code proof artifact), **D15 Mental Model** (triggers `nav.js` copy button on sales copy), and **C** (`style.css:527` overrides the dark card wrapper to light Mineral Paper).
  - *Round 2 (Draft & Critique):* Replace fake summary `<pre>` with a genuine, copyable illustrative outbound WireGuard router `[Interface]`/`[Peer]` `.conf` template clearly labeled `(Sample Router Template — Personal Keys Generated in Portal)` with real in-tunnel DNS `10.64.0.1` and `MTU = 1420`, OR delete lines `387–390` and replace with a verifiable SHA-256 checksum box (`B2D1A295...`).
  - *Round 3 (Refine & Critic Sign-Off):* Providing the real sample `wg0.conf` + Windows SHA-256 verification command gives Mullvad's technical audience actual Proof of Work.
- **Final Iterated Rewrite (A-Grade):**
  > **Label:** `Sample Outbound WireGuard Router Config & Windows Checksum (Personal keys generated at /dashboard):`
  > ```ini
  > [Interface]
  > PrivateKey = <GENERATED_IN_SWEEPR_PORTAL>
  > Address = 10.64.0.2/32
  > DNS = 10.64.0.1
  > MTU = 1420
  >
  > [Peer]
  > PublicKey = <POP_PUBLIC_KEY>
  > AllowedIPs = 0.0.0.0/0, ::/0
  > Endpoint = 78.141.205.68:51820
  > PersistentKeepalive = 25
  > ```
  > **Verification Microcopy:** `Windows v2.6.0 (~723 KB) SHA-256: B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — Canonical URL `https://sweeprvpn.com/vs/mullvad` (`line 10`) and `sitemap.xml` count (`94`) are locked (`#129`, `#310`).
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — `<title>` (`line 7`, `60` chars) and `<meta description>` (`line 8`, `141` chars) must remain `<=60` / `<=160` decoded chars if edited.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`lines 193–199`, `47` words) must remain `40–60` words.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — `line 33` `@graph` (`TechArticle`, `SoftwareApplication`, `BreadcrumbList`); qualifying `"iOS"` in `operatingSystem` or removing `FAQPage`/`VideoObject` must comply with CI schema checks (`#220`, `#240`, `#250`).
- `[TRIBUNAL_CANDIDATE: 5gram_dice_overlap_30pct]` — Rewriting Sections 2–3 (`lines 291–299`) must stay `<30%` 5-gram Dice overlap across `/vs/*` (`#207`).
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Pruning/standardizing the 8 Related cards (`lines 345–381`) must preserve `0` orphans, max depth `<=2`, and average inlink mesh (`#203`).
- `[TRIBUNAL_CANDIDATE: order_cta_hooks]` — Preserving `sessionStorage.setItem('sweepr_selected_plan',...)` on `/order` links (`lines 219, 330`) and `data-store-cta="google_play"` (`line 229`) with `utm_medium=vs_mullvad`.
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Keep `og-vs.png` (`line 22`), `<aside data-journey-intent="renewal_comparison">` (`lines 393–408`), and `<script type="speculationrules">` (`lines 430–464`).

---

## 9. Actionable Fixes
1. **[P1] Replace Fake Marketing `<pre>` & Add Real Proof-of-Work (`website/vs/mullvad.html:384–391, 358`):** `Effort: Low` | `Impact: High` — Replace lines `387–390` marketing summary inside `<pre>` with a real labeled outbound `wg0.conf` template (`DNS = 10.64.0.1`, `Endpoint = 78.141.205.68:51820`) plus the authentic Windows v2.6.0 SHA-256 checksum (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), and move the `#enriched-mullvad-port-forwarding-alternative` block cleanly above `<aside>` without conflicting inline dark styles overridden by `style.css:527–551`.
2. **[P1] Fix Fixed `.glass-nav` Top Overlap (`website/vs/mullvad.html:178` & `website/style.css:119`):** `Effort: Low` | `Impact: High` — Change `<main class="max-w-4xl mx-auto px-6 py-12 md:py-16">` (`line 178`) top padding to `pt-24 md:pt-28 pb-12 md:pb-16` (or switch `.glass-nav` to `sticky` across shared CSS) to eliminate the `9px / 13px / 29px` overlap on `<article>`.
3. **[P1] Eliminate Mixed-Currency Drift (`website/vs/mullvad.html:190–386`):** `Effort: Med` | `Impact: High` — Wrap all `21` hardcoded SWEEPR `£` amounts (`190, 195, 201, 212, 220, 270, 287–298, 306–307, 323, 386`) in `<span data-price="...">` keys (`introStr`, `monthlyStr`, `sixMonthStr`, `annualStr`, `annualPerMonthStr`, `addonAnnualStr`) so non-UK visitors never see mixed `$`/`€` and `£`.
4. **[P1] Add Static `.edge-scroll-mask` to Table Wrapper (`website/vs/mullvad.html:237`):** `Effort: Low` | `Impact: Med` — Change `<div class="overflow-x-auto">` (`line 237`) to `<div class="overflow-x-auto edge-scroll-mask">` so `390px` table overflow (`369/340px`) displays the fade cue before JS hydration.
5. **[P1] Fix Mobile Tap Targets `<24px` & Prose Line Length (`website/vs/mullvad.html:188, 197, 284, 416–426`):** `Effort: Low` | `Impact: High` — Add `py-2 inline-flex items-center` (`>=44px` hit area or `>=24px` WCAG 2.2 AA) to `#eeat-author-byline` link (`188`), `#direct-answer` link (`197`), and footer links (`417–425`). Constrain body prose `<p>` (`287–298`) with `max-w-[68ch]` to fix `11` desktop blocks exceeding `75ch` (`max 122ch`).
6. **[P1] Fix Dark Banner Heading & Secondary CTA + Stale `?v=` Hashes (`website/vs/mullvad.html:39–43, 321, 330`):** `Effort: Low` | `Impact: Med` — Promote `<h3>` (`321`) to `<h2>`, style `line 330` secondary CTA for dark contrast (dedicated `.btn-dark-ghost` class overriding `style.css:261–263`), and update asset hashes to `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
7. **[P2] Fix `#currencySelectorMount` Redirect Trap & `#mobileNavDrawer` Resize Leak (`website/pricing-config.js:202`, `website/nav.js:530`):** `Effort: Med` | `Impact: Med` — Ensure language selection on `/vs/mullvad` warns or translates currency cleanly without silently bouncing users to `/de`/`/fr`/`/es` homepages, and clear `drawer.style.display` / `body.style.overflow` on `>=768px` resize.
8. **[P2] Add Microsoft Store Link, Month-2 Renewal Disclosure & Cut Redundancy (`website/vs/mullvad.html:212, 219–229, 287–299`):** `Effort: Med` | `Impact: Med` — Add Microsoft Store (`XPFPBXXLLG7604`) alongside Google Play (`229`), disclose `£12.49/mo` Month-2 renewal at `219–221`, trim `212` and `10` em-dashes, and preserve Tribunal guardrails (`#203`, `#207`, `#220`, `#240`, `#250`).
