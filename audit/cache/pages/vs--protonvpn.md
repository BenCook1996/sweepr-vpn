# Page Audit: `vs--protonvpn` (`/vs/protonvpn`)

## 1. Header Metadata
- **Slug:** `vs--protonvpn`
- **URL Route:** `/vs/protonvpn`
- **File Path:** `website/vs/protonvpn.html` (`465` lines)
- **Category:** `landing-seo`
- **Template Architecture:** Tailwind + `style.css` (`tailwind.min.css?v=fbbf784c`, stale `style.css?v=a5eea768` vs disk `a9a7265c`, stale `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, stale `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **D** *(Visibly AI-Generated / High Friction — contains a direct factual self-contradiction on Proton's Windows footprint `~180 MB` vs `~95 MB`, unverified `15–35 ms` multi-hop latency assertions, dense unexplained peering/encryption jargon, mixed currencies, and M2 layout/table/tap-target defects)*
- **Pillar Grades:** `A: D` | `B: C` | `C: C` | `D: C` | `E: C`
- **Viewport Status (M2 Live Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **1440×900 (Desktop):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), **9px fixed `.glass-nav` overlap** (`navHeight: 73px`, `firstMainChildTop: 64px` on `article`), **11 prose blocks >75ch** (`max: 107ch`, `median: 96ch`, `14` measured), `0` real contrast failures, `35` tap targets (`13 <44px`, `12 <24px`, `0` spacing collisions), `1` table (`846/846px`, `withoutMaskCount: 1`).
  - **768×1024 (Tablet):** `HTTP 200`, `0px` horizontal overflow (`scrollWidth: 753`, `vw: 768`), **13px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 64px`), `6` prose blocks >75ch (`max: 96ch`, `median: 75ch`), `0` real contrast failures, `35` tap targets (`13 <44px`, `12 <24px`), `1` table (`703/703px`, `withoutMaskCount: 1`).
  - **390×844 (Mobile):** `HTTP 200`, `0px` page horizontal overflow (`scrollWidth: 390`), **29px fixed `.glass-nav` overlap** (`navHeight: 77px`, `firstMainChildTop: 48px`), `0` prose >75ch (`max: 43ch`, `median: 35ch`), `0` real contrast failures, `32` tap targets (`13 <44px`, `12 <24px`), **1 overflowing table without static `.edge-scroll-mask`** (`scrollWidth: 364px` vs `parentClientWidth: 340px`, `+24px`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

- **Competitor Swap Test:** **Partial Pass (Proton Details) / Fail (SWEEPR Template Repetition).**
  - *Passes:* Correctly references Swiss Federal Act on Data Protection (FADP) (`183, 195, 212, 268`), Secure Core double-hop routing through Switzerland/Iceland/Sweden (`253, 288`), Proton Plus / Unlimited `€119.88/yr (~£102/yr)` pricing (`8, 190, 212, 263, 293`), Mail/Drive/Calendar/Pass ecosystem bundling (`212, 293`), `10` client connections (`278`), and NetShield (`273, 311–312`).
  - *Fails:* Sections 2 & 3 (`292–300`) and FAQs 2 & 3 (`310–317`) repeat the standard SWEEPR bullet triad (`~723 KB Win / ~7.6 MB Mac / ~14.6 MB Android`, `30s ARP/mDNS scanner`, `10.64.0.1 TV ACR sinkhole`, `£74.99/yr / £48.99/6mo / £1.99`) across `6` blocks (`190, 195, 201–203, 212, 251–277, 288–316`).
- **Proof of Work Artifacts & Gaps:**
  - *Present:* Google Play link (`232`, `utm_medium=vs_protonvpn`), `"Benchmark Jitter & Throughput →"` link to `/tools/isp-throttling-test` (`222–224`), and explicit peering IX names (`LINX London Docklands` and `AMS-IX Amsterdam` at `289`).
  - *Gaps:*
    1. **Unverified Numeric Latency Claim (`lines 253, 288`):** States `"Secure Core multi-hop relays add 15–35 ms RTT jitter"` (`253`) and `"detouring London-to-Amsterdam packets via Reykjavik or Zurich inserts 15–35 ms of extra round-trip latency"` (`288`) without any test date, probe ISP, sample size, or live `/api/proof/live-stats` data (`protected-registry.json:2585` confirms real residential captures remain Pending Capture `ACT#313`).
    2. **Missing Verifiable SHA-256 & Microsoft Store Proof:** Zero Windows `.exe` SHA-256 (`B2D1A295...`) and zero Microsoft Store (`XPFPBXXLLG7604`) link.
    3. **Zero `.conf` or Latency Capture Visual:** Unlike `/guides` or `/setup`, no annotated traceroute/ping comparison chart or live POP latency strip is rendered.
- **Mechanism Over Adjectives:** Good technical mechanisms (`Swiss FADP`, `LINX/AMS-IX`, `ChaCha20 WireGuard`, `tmpfs /run/sweepr 8h TTL`, `10.64.0.1` ACR sinkhole), though `"zero-jitter gaming"` (`308`) is physically impossible over public internet routing (`low-jitter` is accurate).
- **Opinionated POV:** Respects Proton's Swiss FADP and open-source baseline (`212`: `"an admirable privacy baseline"`) while taking a clear stand against paying for bundled Mail/Drive/Calendar/Pass suites and Secure Core latency overhead on gaming/SSH (`288, 293`).
- **AI Clichés & Formatting Tells:**
  - **6 em-dashes (`—`):** `lines 23, 33, 212, 288, 294, 308`.
  - **Hyperbolic absolutism (`line 308`):** `"engineered specifically for zero-jitter gaming"` (should be `low-jitter`).
- **Cross-Page / Product Truth Inconsistencies:**
  - **Direct Internal Client-Size Contradiction (`line 202` vs `lines 190, 258, 298, 315, 316`):** `<dl>` spec box (`202`) reads **`Windows Footprint (~723 KB vs ~180 MB)`**, whereas the hero subtitle (`190`), table (`258`), Section 3 (`298`), and FAQ 3 (`315–316`) all state Proton's Windows installer is **`~95 MB`**! Furthermore, `line 202` says `"without .NET background memory overhead"`, whereas `line 258` attributes `.NET` to *Proton* (`~95 MB .NET / desktop framework installer`) while SWEEPR's own Windows app is C# WinForms + WebView2 (`.NET` runtime on Windows!).
  - **Title vs H1 Divergence (`line 7` vs `186`):** `<title>` (`7`) targets `"Proton VPN Alternative (2026): SWEEPR vs Proton VPN"` while `<h1>` (`186`) reads `"SWEEPR VPN vs Proton VPN (2026 Comparison)"`. Note: intentional SEO keyword targeting — protected (`[TRIBUNAL_CANDIDATE: title_meta_60_160]`).
  - **Mixed-Currency Bug:** `6` `[data-price]` tags (`220, 262×3, 324×2`) vs **14 hardcoded `£` symbols** in `<body>` (`195, 201×2, 212, 263, 293, 294×4, 332, 404` — mix of SWEEPR `£74.99 / £6.25 / £48.99 / £1.99 / +£14.99` and competitor `~£102`).
  - **JSON-LD `operatingSystem` iOS Nuance (`line 33`):** Lists `iOS` unqualified despite pre-launch App Store status (`#220/#240`).
  - **Canonical Specs Verified:** `~723 KB` Windows `.exe` / `~7.6 MB` macOS `.dmg` / `~14.6 MB` Android `.apk` (`257, 298`), `3` seats + unlimited router (`201, 277`), `£74.99/yr`, `£48.99/6mo`, `£1.99` starter, `+£14.99/yr` (`262, 294`), `tmpfs /run/sweepr 8h TTL` (`267, 289`), `SWEEPR VPN (UK Sole Trader)` (`33, 414`), `SWEEPR VPN Engineering` (`33, 188`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence (`website/vs/protonvpn.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`193–199`) leads well, but `<dl>` (`200–204`) and a 65-word Takeaway (`212`) precede the comparison table (`236–283`). |
| **B2. Scannability** | **Needs Work** | `11` prose blocks exceed `75ch` on `1440px` (`max 107ch`, `median 96ch`); Sections 1–3 (`287–300`) are dense 2-paragraph blocks without bullet points. |
| **B3. Plain Everyday Language** | **Fail** | Packs `Swiss FADP` (`183, 195, 212, 268`), `LINX/AMS-IX` (`190, 195, 229, 289`), `RTT jitter` (`253`), `ChaCha20` (`289`), `tmpfs` (`267, 289`), and `ACR` (`203, 272, 299`) with zero plain-English glosses. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Benchmark Jitter & Throughput →"` (`223`) and `"Compare Proton Plus Cost →"` (`403`) are crisp; `"Switch at £6.25/mo Yearly →"` (`220`) and `"Lock £74.99/yr Pro →"` (`332`) could state billing cadence cleanly; `"Google Play"` (`232`) is bare. |
| **B5. User Outcomes Over Features** | **Needs Work** | Headings (`210, 287, 297`) emphasize peering/file-size mechanics (`"Direct 10Gbps Peering vs Multi-Hop Overhead"`) rather than player/worker outcomes (`"Lower Ping for Gaming & Calls Without Paying for Cloud Bundles"`). |
| **B6. Progressive Disclosure** | **Needs Work** | All 3 pricing tiers (`294`), hardware platforms (`298`), and TV brands (`299`) sit inline instead of structured scannable groups or expandable specs. |
| **B7. Friction-Point Microcopy** | **Needs Work** | Mentions `£1.99 starter` (`262, 294`) without stating Month-2 `£12.49/mo` standard rate or `14-day refund` terms near `331`; omits Authenticode / SHA-256 reassurance beside `/download` (`215`). |
| **B8. Consistent Voice & Tone** | **Fail** | Contradicts itself (`~180 MB` `202` vs `~95 MB` `190/258/298/315`), cites unverified `15–35 ms` numbers (`253, 288`), and overclaims `"zero-jitter"` (`308`). |
| **B9. Conversational "You/Your"** | **Needs Work** | Uses `"If you already rely..."` (`293`) nicely, but `190, 212, 288, 298` lapse into impersonal third-person prose. |
| **B10. Eliminate Redundancy** | **Fail** | Repeats `~723 KB Win / ~7.6 MB Mac`, `LINX/AMS-IX`, `€119.88/yr vs £74.99/yr`, and `10.64.0.1 ACR` **6 times** (`190, 195, 201–203, 212, 251–273, 288–316`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Tufte Data-Ink Ratio:** Moderate-low. `<dl>` (`200–204`) and `Engineering Perspective` card (`206–234`) duplicate the `6`-row table (`236–283`) and Sections 1–3 (`285–301`), while the Related grid (`348–389`) inflates footer weight with **10** cards.
- **AI Tells & Visual Craft Defects:**
  1. **Fixed `.glass-nav` Cascade Overlap (M2 P1):** `style.css:119` (`position: fixed`) + `<main class="... py-12 ...">` (`178`) overlaps `<article>` by **9px (`1440px`) / 13px (`768px`) / 29px (`390px`)**.
  2. **`390px` Table Overflow Without `.edge-scroll-mask` (`line 240`):** Table measures `364px` inside `340px` parent (`+24px`); static HTML lacks `.edge-scroll-mask`.
  3. **Prose Measure > `75ch` (`11` blocks at `1440px`):** `max 107ch`, `median 96ch` (`212, 288–300, 308–316`).
  4. **Dark Banner `<h3>` & Secondary Button Override (`lines 322, 331`):** Uses `<h3>` (`322`) instead of `<h2>`; `class="btn btn-big"` (`331`) renders light off-white `--bg-subtle` (`style.css:261–263`) against dark `#111827–#1f2937` gradient.
  5. **Tap Targets `<24px` / `<44px` (`390px`):** `12` targets `<24×24px` (`188` canary `244×16`, `197` `#direct-answer` link `262.6×16`, `222` `Benchmark Jitter & Throughput →` `194.1×16`, `9` footer links `20px` tall at `416–424`, plus `60` brand `148.3×40` = `13 <44px`).
  6. **Stale Cache-Buster Hashes (`lines 39–43`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
- **What to Delete / Cut (Mandatory):**
  - **Delete** the erroneous `~180 MB` & `.NET background memory overhead` claim in `<dl>` (`line 202`) and align to `~95 MB` (`190, 258, 298, 315`).
  - **Delete or qualify** the unverified `15–35 ms` RTT jitter numbers (`lines 253, 288`) until real iPerf3/ping captures (`ACT#313`) are published; replace with verifiable architectural fact (`double-hop adds an extra geographic relay leg`).
  - **Delete** `"zero-jitter"` hyperbole (`line 308`) -> `"low-jitter"`.
  - **Cut** the redundant `Engineering Perspective` paragraph (`line 212`, `65` words) and corner ribbon (`lines 207–209`), keeping only a 1-sentence verdict hook above the CTAs (`214–233`).
  - **Trim** the oversized `10`-card Related grid (`lines 348–389`) to the top `6` high-intent links (subject to `#203` link-mesh tribunal).
  - **Delete** `6` em-dashes (`lines 23, 33, 212, 288, 294, 308`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

### Group 1: Perception & Grouping (7)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 1. Aesthetic-Usability Effect | **Needs Work** | `9–29px` fixed navbar overlap (`58/178`), light-gray `.btn` in dark banner (`331`), and dense 10-card link wall (`348–389`) reduce visual refinement. |
| 2. Common Region | **Pass** | Bordered white cards (`193, 200, 206, 236, 286–300, 303, 392`) cleanly separate sections. |
| 3. Proximity | **Needs Work** | In `214–225`, `"Benchmark Jitter & Throughput →"` (`222`, `16px` tall) uses `ml-auto` next to `44px` buttons, creating height misalignment; footer links (`416–424`) sit tight on wrap. |
| 4. Law of Prägnanz | **Needs Work** | Repeating client sizes (`~723 KB` vs `~95 MB`/`~180 MB`) across 6 blocks inflates visual complexity. |
| 5. Similarity | **Pass** | Maintains consistent `emerald-*` brand styling across `#direct-answer` (`193`), Takeaway (`206`), Table (`245–277`), and `<aside>` (`392`). |
| 6. Uniform Connectedness | **Pass** | Table highlights SWEEPR's column uniformly via `bg-emerald-50/50 border-l border-emerald-100` (`245–277`). |
| 7. Von Restorff Effect | **Needs Work** | Multiple emerald pills/cards (`182, 193, 206, 245, 392`) plus `10` identical-looking Related cards (`348–389`) flatten visual hierarchy. |

### Group 2: Memory, Attention & Decisions (14)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 8. Choice Overload | **Needs Work** | `6` distinct CTAs (`Download`, `Switch Yearly`, `Benchmark Jitter`, `Google Play`, `Compare Proton Plus Cost`, `Try Wi-Fi Scanner Tool`) + `10` Related cards (`349–388`). |
| 9. Chunking | **Needs Work** | `212, 288, 293–294, 298` blend jurisdiction, ping math, bundle apps, and 4 price tiers into `96–107ch` paragraphs. |
| 10. Cognitive Bias | **Needs Work** | Contradicting yourself (`~180 MB` `202` vs `~95 MB` `258`) triggers skepticism bias on competitor fairness. |
| 11. Cognitive Load | **Fail** | Unexplained `FADP`, `LINX/AMS-IX`, `ChaCha20`, `tmpfs`, `ARP/mDNS`, and `ACR` terms + mixed `€` / `£` / `$` (`[data-price]`) overload non-specialist readers. |
| 12. Flow | **Needs Work** | `#currencySelectorMount` (`122`) redirects `DE/FR/ES` users to `/de`, `/fr`, `/es` homepages (`pricing-config.js:202`). |
| 13. Goal-Gradient Effect | **Needs Work** | No stepped path showing `1. Test current Proton latency -> 2. Run 30s Wi-Fi Scan -> 3. Switch at £74.99/yr`. |
| 14. Hick's Law | **Needs Work** | Takeaway card (`214–224`) stacks 3 links + Google Play (`232`) in one CTA footer; Related section (`348–389`) presents 10 equal-weight links. |
| 15. Mental Model | **Needs Work** | `<dl>` (`202`) claims SWEEPR avoids `.NET` overhead while `258` criticizes Proton's `.NET` installer — confusing because SWEEPR's Windows app is C# WinForms + WebView2. |
| 16. Miller's Law | **Pass** | Matrix (`250–279`) uses `6` rows; FAQ (`306–317`) uses `3` items; `<dl>` (`201–203`) uses `3` boxes. |
| 17. Peak-End Rule | **Needs Work** | `<aside>` (`392–407`) recovers well with tool CTAs, though preceded by a 10-card link dump (`348–389`). |
| 18. Selective Attention | **Needs Work** | `9–29px` header overlap + `107ch` prose width strain scanning. |
| 19. Serial Position Effect | **Needs Work** | Opening (`195`) is crisp, but `line 202` (`~180 MB`) immediately contradicts `line 190` (`~95 MB`) right at the top of the fold! |
| 20. Working Memory | **Fail** | Switching between `€119.88/yr`, `~£102/yr`, `$95.99/yr` (`[data-price]`), and hardcoded `£74.99/yr` (`294`) forces mental arithmetic. |
| 21. Zeigarnik Effect | **Pass** | `"Benchmark Jitter & Throughput →"` (`223`) and `"Verify Tunnel DNS & WebRTC Integrity Now →"` (`197`) invite immediate self-testing. |

### Group 3: System & Design Principles (9)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`429–463`) keeps navigation instant. |
| 23. Fitts's Law | **Fail** | `13` targets `<44×44px` and `12` `<24×24px` at `390px` (`188` `16px`, `197` `16px`, `222` `16px`, footer `416–424` `20px`, `60` `40px`). |
| 24. Jakob's Law | **Needs Work** | Fixed `.glass-nav` overlap (`9–29px`) and `EN/DE/FR/ES` homepage redirect (`122`) break expected navigation norms. |
| 25. Occam's Razor | **Needs Work** | `Engineering Perspective` (`206–234`) + `10`-card Related grid (`348–389`) add bloat around a clean 6-row table. |
| 26. Paradox of the Active User | **Pass** | Direct links to `/tools/leak-test` (`197`), `/tools/isp-throttling-test` (`222`), and `/download` (`215`) support immediate action. |
| 27. Pareto Principle | **Needs Work** | Key Proton trade-off (single-hop latency & flat price vs Secure Core & €119.88 bundle) is repeated 6 times instead of shown with 1 concrete route/cost table. |
| 28. Parkinson's Law | **Pass** | `30-second` Wi-Fi scan (`298`) and `£1.99` starter (`262`) keep first-step friction low. |
| 29. Postel's Law | **Needs Work** | `14` hardcoded `£` strings in prose (`195–332`) ignore visitor currency settings applied to the `6` `[data-price]` spans. |
| 30. Tesler's Law | **Pass** | Keeps Proton's multi-product bundle complexity out of SWEEPR's single-purpose WireGuard scope (`293–294`). |

### Group 4: Interaction Mechanics & Conversion Friction (4)
| Law | Verdict | Page-Specific Evidence |
|---|---|---|
| 31. Information Scent | **Needs Work** | `"Benchmark Jitter & Throughput →"` (`223`) sits tiny (`16px`) and muted; `"Compare Proton Plus Cost →"` (`403`) has strong scent. |
| 32. Visibility of System Status | **Needs Work** | Claims LINX/AMS-IX 10Gbps latency advantages (`252, 289`) without rendering live `/api/proof/live-stats` RTT data; `#mobileNavDrawer` resize bug (`nav.js:530`). |
| 33. Error Prevention | **Needs Work** | Mentions `£1.99 starter` (`262, 294`) without stating `£12.49/mo` Month-2 renewal or `1-click cancellation`. |
| 34. Fogg Behavior Model | **Needs Work** | Motivation is clear for latency-sensitive gamers/devs, but Ability/Trust drop when `~180 MB` (`202`) vs `~95 MB` (`258`) and unverified `15–35 ms` (`253`) appear unsupported. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:**
  1. *Discovery & Evaluation:* Strong Proton-specific angle (Secure Core latency + Mail/Drive bundle tax); `<aside>` (`392–407`) routes to `/tools/vpn-renewal-price-checker` and `/tools/whats-on-my-wifi`.
  2. *Signup & Trial/Checkout:* Sets `sessionStorage.setItem('sweepr_selected_plan','annual')` (`219, 331`) on `/order?plan=annual`; omits direct `/order?plan=monthly&offer=intro` CTA despite mentioning `£1.99 starter` (`262, 294`).
  3. *Onboarding & Activation:* Links `/download` (`215, 327`) and Google Play (`232`, `utm_medium=vs_protonvpn`), plus `/tools/isp-throttling-test` (`222`); omits Microsoft Store (`XPFPBXXLLG7604`) and Windows SHA-256.
  4. *Habit & Adoption:* Connects WireGuard router `.conf` files (`299`) to `10.64.0.1` Smart-TV ACR defense and 30s Wi-Fi scan.
  5. *Retention & Renewal:* States flat `£74.99/yr` (`0% Year-2 Hike` `231`) and `14-Day Money-Back Guarantee` (`227`); omits explicit `1-click portal cancellation` mention.
  6. *Expansion & Advocacy:* Mentions optional `Wi-Fi Radar (+£14.99/yr)` (`294`).
- **4 SaaS Concepts:**
  - *Time to Value:* Good dual diagnostic handoffs (`/tools/leak-test` `197`, `/tools/isp-throttling-test` `222`, `/tools/whats-on-my-wifi` `404`).
  - *Self-Serve to Support Handoffs:* Footer `/support` (`423`); misses inline `/setup` router link in `299`.
  - *Lifecycle Messaging Alignment:* `£74.99/yr`, `£48.99/6mo`, `£1.99` (`262, 294`), `3` seats + router (`277`), `~723 KB Win / ~7.6 MB Mac / ~14.6 MB Android` (`257, 298`) align with SoT, except `line 202` `.NET` phrasing and `~180 MB` contradiction.
  - *Involuntary Churn Prevention:* Missing `1-click portal cancel` reassurance (`totalvpn.html:213` includes it).
- **Responsiveness (`1440 / 768 / 390`):**
  - Fixed `.glass-nav` overlap (`9/13/29px`); `390px` unmasked table overflow (`364/340px`); `11` prose blocks `>75ch` (`max 107ch`); `12` targets `<24px`; `#mobileNavDrawer` resize leak (`nav.js:530`).
- **Privacy / Legal Irony Check:**
  - `SWEEPR VPN (UK Sole Trader)` (`33, 414`), `SWEEPR VPN Engineering` (`33, 188`), and `GA4 G-7D28EEMNXX` (`45–50`, disclosed in `privacy.html`) pass `#220/#240`. JSON-LD `operatingSystem` (`33`) lists `iOS` unqualified.
- **OS / Desktop Edge States:**
  - `#currencySelectorMount` (`122` + `pricing-config.js:202`) redirects `DE/FR/ES` switchers off `/vs/protonvpn` to `/de`, `/fr`, or `/es` homepage.
  - Primary CTA (`216`) covers both Windows (`~723 KB`) and macOS (`~7.6 MB`) in label, better than Windows-only pages, while `232` covers Android Google Play.
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `<title>` (`51` decoded chars), `<meta description>` (`153` chars), `#direct-answer` (`51` words), `og-vs.png` (`22`), `speculationrules` (`429–463`), `0` `FAQPage`/`HowTo`/`VideoObject` — compliant with CI invariants.
  - WCAG 2.2 AA fails Target Size (`2.5.8`, `12` targets `<24×24px` at `390px`, including `222` `Benchmark Jitter & Throughput →` `194.1×16`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<dl>` Client Footprint Contradiction (`website/vs/protonvpn.html:202`)
- **Before (`protonvpn.html:202`):**
  > `<dt ...>Windows Footprint (~723 KB vs ~180 MB)</dt><dd>Minimalist native desktop client starts rapidly without .NET background memory overhead.</dd>`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (contradicts `~95 MB` at `190, 258, 298, 315, 316`; also inaccurately implies SWEEPR Windows uses zero `.NET` while SWEEPR's v2.6.0 stack is `C# WinForms + WebView2`!), **B8**, and **D19 Serial Position**.
  - *Round 2 (Draft & Critique):* Harmonize to `~95 MB` across the entire page and contrast single-purpose `C# WinForms + WebView2` (`~723 KB`) against Proton's bundled cross-suite GUI framework (`~95 MB`).
  - *Round 3 (Refine & Critic Sign-Off):* Technically accurate to SoT (`protected-registry.json:2492`), consistent across all lines, zero contradiction.
- **Final Iterated Rewrite (A-Grade):**
  > `<dt class="font-bold text-gray-900 mb-1">Windows Installer (~723 KB vs ~95 MB)</dt><dd>Single-purpose ~723 KB Windows client (C# WinForms + WebView2) without heavy multi-app suite launchers.</dd>`

### Item 2: Unverified `15–35 ms` Multi-Hop Claims (`website/vs/protonvpn.html:253, 288`)
- **Before (`protonvpn.html:253, 288`):**
  > `253`: `Secure Core multi-hop relays add 15–35 ms RTT jitter`
  > `288`: `Proton’s flagship Secure Core feature routes packets first through hardened servers inside Switzerland, Iceland, or Sweden before exiting at your destination country. While helpful for high-risk investigative journalism, detouring London-to-Amsterdam packets via Reykjavik or Zurich inserts 15–35 ms of extra round-trip latency and jitter—disrupting competitive FPS lobbies, SSH typing responsiveness, and WebRTC voice calls.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (`15–35 ms` is an unattributed benchmark violating `#250`/`ACT#313` honesty rules; em-dash in `288`), **B3** (`RTT jitter`, `Secure Core` without explaining why two hops slow traffic), **B9**.
  - *Round 2 (Draft & Critique):* Remove unverified `15–35 ms` range until measured captures exist; explain the *mechanism* (routing London -> Zurich -> Amsterdam adds physical fiber distance and two encryption hops) and invite the user to verify their own ping via `/tools/isp-throttling-test`.
  - *Round 3 (Refine & Critic Sign-Off):* Honest, mechanistic, verifiable via the live browser tool, zero em-dash.
- **Final Iterated Rewrite (A-Grade):**
  > **Table Cell (`253`):** `Secure Core routes via a second country (CH/IS/SE), adding extra hop distance`
  > **Paragraph (`288`):** `Proton's Secure Core routes your traffic through a hardened relay in Switzerland, Iceland, or Sweden before reaching your exit server. That extra leg makes sense for high-risk whistleblowing, but detouring a London-to-Amsterdam connection through Zurich or Reykjavik adds physical round-trip distance that you notice in FPS gaming, SSH sessions, and live voice calls.`

### Item 3: Overstated `"zero-jitter"` FAQ Claim & Mixed Currency (`website/vs/protonvpn.html:294, 308`)
- **Before (`protonvpn.html:294, 308`):**
  > `294`: `SWEEPR focuses purely on WireGuard network velocity and LAN visibility at £74.99/yr (£6.25/mo), £48.99/6mo, or £1.99 month one—with optional Wi-Fi Radar (+£14.99/yr).`
  > `308`: `Yes—multi-hop routing adds unavoidable geographic distance and ping spikes. SWEEPR delivers direct single-hop 10Gbps LINX/AMS-IX WireGuard paths engineered specifically for zero-jitter gaming and SSH workflows.`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **Pillar A** (`zero-jitter` is physically inaccurate over consumer broadband; `294` hardcodes `5` GBP amounts without `[data-price]`; `2` em-dashes), **B3** (`LINX/AMS-IX` unexplained).
  - *Round 2 (Draft & Critique):* Replace `"zero-jitter"` with `"low-jitter"` + `fq_codel` AQM mechanism; wrap all `5` prices in `[data-price]` spans; gloss `LINX/AMS-IX` (`major London and Amsterdam internet exchanges`).
  - *Round 3 (Refine & Critic Sign-Off):* Accurate engineering claim, plain-English gloss, dynamic currency parity.
- **Final Iterated Rewrite (A-Grade):**
  > **294:** `SWEEPR focuses solely on WireGuard speed and home Wi-Fi security at <span data-price="annualStr">£74.99</span>/yr (<span data-price="annualPerMonthStr">£6.25</span>/mo), <span data-price="sixMonthStr">£48.99</span>/6mo, or <span data-price="introStr">£1.99</span> for Month 1 (then <span data-price="monthlyStr">£12.49</span>/mo), with optional Smart-TV Shield (<span data-price="addonAnnualStr">+£14.99</span>/yr).`
  > **308:** `Yes, if ping matters. Multi-hop routing adds physical distance between relays. SWEEPR uses direct single-hop WireGuard servers at London (LINX) and Amsterdam (AMS-IX) exchanges with fq_codel queue management for low-jitter gaming and responsive SSH.`

### Item 4: Takeaway Card CTA Cluster & Friction Microcopy (`website/vs/protonvpn.html:214–224`)
- **Before (`protonvpn.html:212, 220–224`):**
  > `212`: `Proton AG operates under Switzerland’s Federal Act on Data Protection (FADP) with audited open-source apps—an admirable privacy baseline. Yet two friction points push performance-focused buyers toward SWEEPR: Proton’s Secure Core double-hop architecture adds measurable ping penalties for real-time gaming and VoIP calls, and Proton Plus / Unlimited tiers (€119.88/yr, ~£102/yr) subsidize Mail, Drive, Calendar, and Pass bundles you may never open.`
  > `222`: `<a href="/tools/isp-throttling-test" class="text-xs font-bold text-emerald-700 hover:underline ml-auto">Benchmark Jitter &amp; Throughput &rarr;</a>`
- **Rounds (1–3):**
  - *Round 1 (Critique):* Fails **B2/B10** (`212` repeats `195` & `288–293`; em-dash), **D23 Fitts's Law** (`222` is `16px` tall), and **B7** (omits Authenticode / SHA-256 and `1-click cancel` trust reassurance).
  - *Round 2 (Draft & Critique):* Condense `212` to a tight 2-sentence buyer split, give `222` a `min-h-[44px]` button/pill treatment, and add Microsoft Store (`XPFPBXXLLG7604`) / `1-click cancel` trust bullets.
  - *Round 3 (Refine & Critic Sign-Off):* Clean hierarchy, Fitts compliant, zero redundancy.
- **Final Iterated Rewrite (A-Grade):**
  > **Summary (`212`):** `Choose Proton VPN if you need Swiss FADP jurisdiction and an encrypted Mail/Drive suite. Choose SWEEPR (<span data-price="annualStr">£74.99</span>/yr locked) if you want direct single-hop WireGuard ping, a ~723 KB Windows app, and local Wi-Fi device + Smart-TV scanning.`
  > **Diagnostic Link (`222`):** `<a href="/tools/isp-throttling-test" class="inline-flex items-center min-h-[44px] px-3 py-2 text-xs font-bold text-emerald-700 hover:underline ml-auto">Test Your Ping &amp; Jitter Free &rarr;</a>`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — Canonical URL `https://sweeprvpn.com/vs/protonvpn` (`line 10`) and `sitemap.xml` count (`94`) are locked (`#129`, `#310`).
- `[TRIBUNAL_CANDIDATE: title_meta_60_160]` — `<title>` (`line 7`, `51` chars: `"Proton VPN Alternative (2026): SWEEPR vs Proton VPN"`) intentionally targets `"Proton VPN Alternative"` SEO keyword; keep `<=60` / `<=160` chars.
- `[TRIBUNAL_CANDIDATE: direct_answer_40_60]` — `#direct-answer` (`lines 193–199`, `51` words) must stay `40–60` words.
- `[TRIBUNAL_CANDIDATE: jsonld_schema_invariants]` — `line 33` `@graph` (`TechArticle`, `SoftwareApplication`, `BreadcrumbList`).
- `[TRIBUNAL_CANDIDATE: 5gram_dice_overlap_30pct]` — Rewriting Sections 1–3 (`lines 286–300`) must stay `<30%` 5-gram Dice overlap across `/vs/*` (`#207`).
- `[TRIBUNAL_CANDIDATE: link_mesh_203]` — Trimming the 10 Related cards (`lines 348–389`) requires `#203` inlink-mesh verification (`0` orphans, depth `<=2`).
- `[TRIBUNAL_CANDIDATE: order_cta_hooks]` — Preserve `sessionStorage.setItem('sweepr_selected_plan','annual')` (`lines 219, 331`) and `data-store-cta="google_play"` (`line 232`, `utm_medium=vs_protonvpn`).
- `[TRIBUNAL_CANDIDATE: p2_2_p2_4a]` — Preserve `og-vs.png` (`line 22`), `<aside data-journey-intent="renewal_comparison">` (`lines 392–407`), and `speculationrules` (`lines 429–463`).

---

## 9. Actionable Fixes
1. **[P0] Fix `~180 MB` vs `~95 MB` Contradiction & `.NET` Claim (`website/vs/protonvpn.html:202`):** `Effort: Low` | `Impact: High` — Update `line 202` to `~723 KB vs ~95 MB` and accurately describe SWEEPR's single-purpose `C# WinForms + WebView2` Windows app without claiming zero `.NET`.
2. **[P0] Remove/Qualify Unverified `15–35 ms` Claims & `"zero-jitter"` (`website/vs/protonvpn.html:253, 288, 308`):** `Effort: Low` | `Impact: High` — Replace unattributed `15–35 ms` numbers (`253, 288`) with accurate architectural routing explanation until `ACT#313` live captures exist, and change `"zero-jitter"` (`308`) to `"low-jitter"`.
3. **[P1] Fix Fixed `.glass-nav` Top Overlap (`website/vs/protonvpn.html:178` & `website/style.css:119`):** `Effort: Low` | `Impact: High` — Change `<main>` `py-12` (`178`) to `pt-24 md:pt-28 pb-12 md:pb-16` (or make `.glass-nav` `sticky`) to eliminate `9px / 13px / 29px` header clipping.
4. **[P1] Eliminate Mixed-Currency Hardcodes (`website/vs/protonvpn.html:195, 201, 212, 294, 332, 404`):** `Effort: Low` | `Impact: High` — Replace hardcoded `£74.99`, `£6.25`, `£48.99`, `£1.99`, and `+£14.99` with `<span data-price="...">` tags matching `line 262`.
5. **[P1] Add Static `.edge-scroll-mask`, Fix Tap Targets `<24px` & Constrain Prose `<=75ch` (`website/vs/protonvpn.html:188, 197, 222, 240, 286–300, 416–424`):** `Effort: Low` | `Impact: High` — Add `edge-scroll-mask` to `line 240`, add `max-w-[68ch]` to body `<p>` (`287–300`), and enlarge hit targets (`>=24px` / `44px`) on `188, 197, 222`, and footer links (`416–424`).
6. **[P1] Fix Dark Banner Heading, Secondary CTA & Cache-Buster Hashes (`website/vs/protonvpn.html:39–43, 322, 331`):** `Effort: Low` | `Impact: Med` — Promote `<h3>` (`322`) to `<h2>`, add a dark-surface secondary CTA style on `331` overriding `style.css:261–263`, and update hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
7. **[P2] Add SHA-256 / Microsoft Store Proof & Fix Shared Dropdown/Drawer JS (`website/vs/protonvpn.html:232, 257, 348–389`, `pricing-config.js:202`, `nav.js:530`):** `Effort: Med` | `Impact: Med` — Add Windows SHA-256 (`B2D1A295...`) and Microsoft Store (`XPFPBXXLLG7604`), trim Related cards (`348–389`) from 10 to 6 under `#203` tribunal review, and fix `#currencySelectorMount` redirect + `#mobileNavDrawer` resize leak.
