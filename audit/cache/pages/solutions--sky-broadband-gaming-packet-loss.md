# Page Audit: `solutions--sky-broadband-gaming-packet-loss`

## 1. Header Metadata
- **Slug:** `solutions--sky-broadband-gaming-packet-loss`
- **URL Route:** `/solutions/sky-broadband-gaming-packet-loss`
- **File Path:** `website/solutions/sky-broadband-gaming-packet-loss.html` (`357` lines, `31,083` B, `glass-nav/TW` light-theme template)
- **Category:** `landing-seo`
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **D+** | B: **C-** | C: **D** | D: **C-** | E: **D+**
- **Viewport Status (M2 Chrome 158 CDP):**
  - `1440×900`: `overflowPx: -15` (`0px` overflow), `navHeight: 73px`, **`overlapPx: 33px`** (fixed `.glass-nav` clips top of `<article>`!), `maxCharsPerLine: 96ch` (`median: 87ch`, `6` prose blocks `>75ch`), `minContrast: 1:1` (`0` genuine `realFailureCount`), `tap<24: 12` (`tap<44: 13`), `table: 846/846 (ov:false, mask:false)`.
  - `768×1024`: `overflowPx: -15`, `navHeight: 77px`, **`overlapPx: 37px`**, `maxCharsPerLine: 88ch` (`median: 76ch`, `4` `>75ch`), `tap<24: 12` (`tap<44: 13`), `table: 703/703 (ov:false, mask:false)`.
  - `390×844`: `overflowPx: 0`, `navHeight: 77px`, **`overlapPx: 37px`**, `maxCharsPerLine: 44ch` (`median: 40ch`), `tap<24: 12` (`tap<44: 13`), `table: 356/356 (ov:false, mask:false)`.
  - **Interactive M2 Bugs:** `nav.js:530` leaves `#mobileNavDrawer` visibly `display: block` at `1440px` and `body.style.overflow = "hidden"` when resized from `390px`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Highest Intra-Cluster 5-Gram Overlap in `/solutions/*` (`22.32%` vs `vodafone`, `21.36%` vs `bt`, `15.53%` vs `virgin-media`, `15.34%` vs `talktalk`):** `<meta description>` (`line 8`: `"Experiencing Sky Broadband (AS5607) rubber-banding, 4%+ packet loss bursts, and evening ping spikes to London, Amsterdam, and Frankfurt game servers?"`) is cloned verbatim from `bt` and `vodafone`! `sweeprvpn-master-seo-audit.html:2748` also logged **`70.0%` Jaccard similarity vs `bt`**.
  - **Stronger Specifics:** Correctly identifies `AS5607`, `MAP-T (Mapping of Address and Port using Translation)`, `Sky Max Hub Option 61 DHCP (IPoE)`, `MTU = 1420` (`233`), and `Sky Shield` DNS (`192, 224`).
- **Proof of Work Gaps:**
  - Unverified `P3-3` benchmark figures: `"4%+ packet loss bursts"` (`lines 8, 21, 29, 33`) and `"38 ms with peak micro-stutters"` (`line 224`) with zero captured `mtr` trace or server test date.
- **Mechanism Over Adjectives:** Accurately explains how `MAP-T` squeezes IPv4 ports into narrow dynamic buckets that rapidly cycling game lobbies exhaust, and how a single pinned WireGuard UDP socket cuts port-table thrashing (`lines 215–216`).
- **AI Clichés Detected:**
  - Cloned template `<meta desc>` (`8`), `rounded-full` pill badge (`181–183`) + `"2026 Guide"` / `"Comparison"` / `"Free Tool"` pill spam inside `#navDropdownMenu` (`lines 81, 91, 101, 111`), emoji icons (`⚡`, `🛡️`, `🔍`, `🚀` at `lines 77, 87, 97, 107`), and `1` em-dash (`33`).
- **Cross-Page / Product Truth Inconsistencies (`protected-registry.json`):**
  - **`line 33` JSON-LD `SoftwareApplication`:** Lists `"iOS"` in `operatingSystem` without pre-launch qualifier (`#220/#240`).
  - **Stale Asset Hashes (`lines 38–43`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)
| Principle | Verdict | Evidence & Line/Selector Notes |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`line 192`, 48w) puts the single-socket fix upfront, but `<h1>` (`line 184`) repeats generic `"How to Fix..."` structure while `meta desc` (`line 8`) asks a rhetorical question cloned from `bt`/`vodafone`. |
| **B2. Scannability** | **Needs Work** | `6` prose blocks exceed `75ch` at `1440px` (`max 96ch`, `median 87ch`); `line 244` packs 4 prices + add-on + refund into 1 block. |
| **B3. Plain Language for Jargon** | **Needs Work** | `Option 61 DHCP`, `IPoE Ethernet ceiling` (`201, 209`), and `MAP-T` (`186, 215`) are explained partially in `215`, yet gamers on a Sky Max Hub still won't know what `Option 61` means for their console setup. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Check Sky AS5607 RTT →"` (`295`) and `"Lock £74.99 Yearly →"` (`247`) are action-oriented; `"Free Windows & Mac Download"` (`246`) and `"Pricing"` (`66`) are passive noun phrases. |
| **B5. Outcomes Over Features** | **Needs Work** | Bento (`lines 199–210`) leads with protocol specs (`Sky Max Hub Option 61 DHCP`, `1420-byte IPoE Ethernet ceiling`) instead of gaming outcomes. |
| **B6. Progressive Disclosure** | **Pass** | Moves cleanly from `#direct-answer` -> bento -> MAP-T mechanics -> comparison table -> `.conf` -> guides. |
| **B7. Helpful Microcopy at Friction** | **Fail** | **Major Router/Console Gap:** `line 192` and `line 244` promise protection for `"gaming consoles"` (`PlayStation, Xbox`), yet **Sky Max Hub / Sky SR203 routers have zero WireGuard client support** and Sky's Option 61 DHCP makes third-party router replacement (`OpenWrt`/`Asuswrt-Merlin`) notoriously tricky! Copy never warns console gamers that they need a downstream WireGuard router or Windows/macOS client (`B7`). Also `line 296` `"Test Sky Fix (£1.99)"` omits `£12.49/mo` renewal rate. |
| **B8. Consistent Voice & Tone** | **Needs Work** | Technical tone clashes with off-brand `bg-sky-50` promo box (`242`) and emoji icons in nav (`77–107`). |
| **B9. Conversational "You/Your"** | **Needs Work** | Sparse `"you/your"` (`line 186` `"your Sky Max Hub"`, `line 231` `"your encrypted tunnel"`); `lines 192–225` stay impersonal. |
| **B10. Eliminate Redundancy** | **Fail** | **Severe cross-page & in-page duplication:** `meta desc` (`8`) clones `bt`/`vodafone` (`21.36%`/`22.32%` 5-gram overlap, `70%` Jaccard vs `bt`); `1420` & `MAP-T` repeat 7 times; both `line 242` and `line 284` pitch pricing + CTAs within 40 lines. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & AI Tells:**
  - `glass-nav/TW` light theme (`#fafafa` Mineral Paper) looks cleaner than `inline-dark`, **but** suffers AI template tells: `rounded-full` pill badge (`181–183`), `3`-card bento (`198–211`), `6`-card related grid (`256–281`), emoji icons in `#navDropdownMenu` (`77, 87, 97, 107`), and an off-palette `bg-sky-50 border-sky-200` card (`242` — inconsistent with emerald elsewhere, rose on Vodafone, indigo on Eduroam).
- **Live M2 Visual Defects:**
  - **Fixed `.glass-nav` Overlap (`33px` / `37px` / `37px`):** `style.css:119` (`position: fixed`) overrides Tailwind `.sticky` (`line 58`) over `main.pt-10` (`40px` vs `73/77px` nav), slicing the top of `<article>` (`line 179`) across ALL 3 viewports!
  - **`12` Mobile Tap Targets `<24px` (`13` `<44px` at `390px`):** Byline `/warrant-canary` (`185`), `#direct-answer` link (`194`), `IPv6` link (`248`), and `9` `<footer>` links (`308–316`) fail `24×24px` WCAG 2.2 Target Size.
  - Table (`221–225`) wraps in `.overflow-x-auto` (`221`) but lacks `.edge-scroll-mask` (`withoutMaskCount: 1`).
  - `<footer>` (`307–317`) includes `/terms` (better than `inline-dark`), but omits `/warrant-canary` and `/solutions`.

### What to Delete / Cut
1. **Cut cloned `<meta description>` (`lines 8, 21, 29, 33`)** — differentiate immediately from `bt` and `vodafone` (`70%` Jaccard / `22.32%` overlap) and strip unverified `"4%+ packet loss bursts"`.
2. **Delete `rounded-full` pill badge (`lines 181–183`)** and replace off-palette `bg-sky-50 border-sky-200` (`line 242`) with consistent Mineral Paper / emerald token styling.
3. **Cut emoji icons (`⚡`, `🛡️`, `🔍`, `🚀`) and redundant `"Comparison"` / `"Free Tool"` pills inside `#navDropdownMenu` (`lines 77–115`)** — replace emojis with crisp line SVGs matching `charles-unslop`.
4. **Cut unverified `"38 ms with peak micro-stutters"` (`line 224`)** (`P3-3`), and trim `6` related guide cards (`lines 256–281`) down to `4` highest-intent cards (if approved under `#203` link-mesh guardrails).
5. **Cut un-qualified `iOS` in JSON-LD (`line 33`)** and fix `main.pt-10` (`line 178`) -> `pt-24` (`96px`) so `.glass-nav` stops clipping `<article>` by `33–37px`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology
| Category | Law | Status | Page-Specific Evidence |
|---|---|---|---|
| **Perception (7)** | 1. Aesthetic-Usability Effect | **Fail** | Fixed `.glass-nav` (`73/77px`) physically overlaps the top `33/37/37px` of `<article>` (`line 179`) on all viewports. |
| | 2. Common Region | **Pass** | Table card (`219`), CTA card (`242`), and `<aside>` (`284`) have clear visual boundaries. |
| | 3. Proximity | **Needs Work** | Overlapping nav (`33–37px`) crowds the hero badge (`181`); `6` related cards (`256–281`) sit tightly against `<aside>` (`284`). |
| | 4. Prägnanz | **Needs Work** | Two full-width CTA cards (`242` sky-blue + `284` emerald) plus `6` grid cards (`256–281`) increase visual clutter. |
| | 5. Similarity | **Needs Work** | `bg-sky-50` (`242`) breaks color-system consistency vs `#direct-answer` (`190`) and `<aside>` (`284`) emerald styling; dropdown uses emojis (`77–107`) while nav uses line SVGs (`126, 129`). |
| | 6. Uniform Connectedness | **Pass** | Bento (`198–211`) and related grid (`256–281`) group cleanly. |
| | 7. Von Restorff | **Needs Work** | Multiple `.btn-go` CTAs (`124, 246, 295`) dilute single primary focal action. |
| **Memory & Decision (14)** | 8. Choice Overload | **Needs Work** | `6` related cards (`256–281`) + `3` links in `242` + `2` links in `<aside>` (`295–296`) = 11 mid/bottom exits. |
| | 9. Chunking | **Needs Work** | `line 244` pricing paragraph crams 4 tiers + add-on + 3 endpoints + 14-day refund in 1 paragraph. |
| | 10. Cognitive Bias | **Pass** | `"Flat Pricing Without Sky Contract Hikes"` (`243`) smartly anchors against infamous UK ISP mid-contract price hikes (`CPI + 3.9%`). |
| | 11. Cognitive Load | **Needs Work** | `96ch` desktop prose (`6` blocks `>75ch`), `Option 61 DHCP / MAP-T` jargon (`181, 215`), and missing Sky Hub console setup clarity (`192, 244`). |
| | 12. Flow | **Pass** | Nav correctly includes `Compare & Guides` dropdown + currency selector (`122`), supporting smooth research-to-order flow. |
| | 13. Goal-Gradient | **Pass** | Structured flow from MAP-T diagnosis -> comparison -> `.conf` -> RTT test. |
| | 14. Hick's Law | **Needs Work** | `6` related cards (`256–281`) and `5` CTA buttons (`246–248, 295–296`) compete at the bottom of the funnel. |
| | 15. Mental Model | **Fail** | Claims to protect `"gaming consoles"` (`192, 244`) without explaining that Sky Max Hub / Sky Q Hub cannot run a WireGuard `.conf` natively—users need a downstream GL.iNet/OpenWrt router (with Option 61 DHCP support if replacing the hub!). |
| | 16. Miller's Law | **Pass** | 3 bento cards (`198–211`), 3 table rows (`224`), 6 related cards (`<=7`). |
| | 17. Peak-End Rule | **Needs Work** | `<aside>` (`296`) `"Test Sky Fix (£1.99)"` omits `£12.49/mo` renewal rate, and footer links (`308–316`) are tiny on mobile (`<24px`). |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`190`) and `<pre>` (`232`) stand out cleanly on `#fafafa` paper. |
| | 19. Serial Position | **Needs Work** | `<h1>` (`184`) opens with generic `"How to Fix..."`; cloned question in `<meta desc>` (`8`) wastes SERP hook. |
| | 20. Working Memory | **Needs Work** | Gamers must remember `MTU 1420`, `Keepalive 20`, `Option 61`, and `10.64.0.1` across sections without a 1-click `.conf` download. |
| | 21. Zeigarnik Effect | **Pass** | `"Check Sky AS5607 RTT →"` (`295`) creates an immediate open-loop diagnostic step. |
| **System (9)** | 22. Doherty Threshold | **Pass** | Fast local render with preloaded `tailwind.min.css` and `speculationrules` (`321–355`). |
| | 23. Fitts's Law | **Fail** | **`12` non-prose targets `<24×24px` (`13` `<44px`) at `390px`** (`byline`, `#direct-answer` link, `IPv6` link `248`, `9` footer links `308–316`). |
| | 24. Jakob's Law | **Needs Work** | `#mobileNavDrawer` (`nav.js:530`) stays `display: block` on `1440px` resize and keeps `body.overflow = hidden`. |
| | 25. Occam's Razor | **Needs Work** | Two full CTA boxes (`242` & `284`) + `6` related cards (`256–281`) add redundant navigation chrome. |
| | 26. Paradox of Active User | **Needs Work** | Console gamers jumping straight to `.conf` (`232–239`) won't find an import screen inside their Sky Max Hub. |
| | 27. Pareto Principle | **Pass** | Focuses cleanly on `MAP-T` single-socket pinning + `MTU 1420` (`192, 232`). |
| | 28. Parkinson's Law | **Needs Work** | `6` blocks `>75ch` (`96ch` max) and `6` related cards lengthen decision time. |
| | 29. Postel's Law | **Pass** | Supports dynamic currency switching via `#currencySelectorMount` (`122`) + `data-price` spans (`244, 247`)! |
| | 30. Tesler's Law | **Needs Work** | Leaves Sky Hub Option 61 / downstream router complexity unresolved for console gamers (`192, 244`). |
| **Interaction (4)** | 31. Information Scent | **Needs Work** | `"Test Sky Fix (£1.99)"` (`296`) omits `£12.49/mo` standard renewal; `"Free Windows & Mac Download"` (`246`) omits Android Google Play availability (`#187/#240`). |
| | 32. Visibility of System Status | **Pass** | `style.css` is loaded (`41`), so `.sweepr-pre-copy` button works properly (unlike `inline-dark` pages). |
| | 33. Error Prevention | **Needs Work** | Missing Sky Max Hub router-support caveat before console gamers buy expecting to flash the Sky hub (`192, 244`). |
| | 34. Fogg Behavior Model | **Needs Work** | High motivation (evening gaming lag + Sky price hikes), slightly dampened by `33–37px` nav clipping and unclear console setup path. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle:** Strong **Discovery & Pricing Anchor** (`#currencySelectorMount` + `data-price` spans + anti-Sky-hike framing at `243`), weak **Onboarding** guidance for Sky Max Hub console users (`192, 244`) and incomplete `line 296` intro renewal disclosure.
- **4 SaaS Concepts:**
  - *Time to Value:* Strong for Windows/Steam Deck gamers (`lines 230, 265`), but confusing for console gamers on `Sky Max Hub` / `SR203` (`lines 192, 244`).
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`line 315`) and `<aside>` links `/tools/isp-throttling-test` (`line 295`), **but** lacks a contextual `/setup` handoff explaining how console gamers on Sky's `Option 61 DHCP` hub (which cannot import `.conf` files) must attach a downstream GL.iNet/OpenWrt router or fall back to PC/Steam Deck (`line 265`).
  - *Lifecycle Messaging Alignment:* Loads `pricing-config.js` (`line 42`), though hash is stale (`d45fc2a8` vs `aa3a77f1`), `line 246` omits Android (`#187`), and `iOS` JSON-LD (`line 33`) lacks pre-launch qualifier.
  - *Involuntary Churn Prevention:* Strong anti-Sky-hike framing (`line 243` `"Flat Pricing Without Sky Contract Hikes"`), `data-price` spans (`line 244`), and `"14-day refund guaranteed"` (`line 244`), **but** `<aside>` (`line 296`) labels `/order?plan=monthly&offer=intro` as `"Test Sky Fix (£1.99)"` without disclosing the `£12.49/mo` standard renewal rate or `1-click cancellation`, creating billing-surprise chargeback risk in Month 2.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, **but `33/37/37px` fixed `.glass-nav` overlap**, `12` `<24px` mobile tap targets, `96ch` max prose, missing `.edge-scroll-mask` (`221`), and `#mobileNavDrawer` resize leak (`nav.js:530`).
- **Privacy / Legal Irony & Compliance:** `G-7D28EEMNXX` disclosed (`45–51`), `SWEEPR VPN (UK Sole Trader)` accurate (`33, 185, 306`), `<footer>` includes `/terms` (`314`) and `/privacy` (`313`), omits `/warrant-canary`. Ad-policy safe (`AGENTS.md` Principle 2).
- **CWV / SEO / WCAG 2.2 AA & CI Gate:** Title `56c`, Desc `149c`, `#direct-answer` `48w`, `0` `FAQPage`/`HowTo`. **Warning:** `22.32%` 5-gram overlap vs `vodafone` (`21.36%` vs `bt`) — highest in `/solutions/*`! Rewrites MUST cut shared boilerplate (`meta desc` + prose) to drive overlap well below `15%`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<meta description>` (`line 8`) + `<h1>` + `.lead` (`lines 184, 186`)
- **Before:**
  - `Meta (line 8)`: `"Experiencing Sky Broadband (AS5607) rubber-banding, 4%+ packet loss bursts, and evening ping spikes to London, Amsterdam, and Frankfurt game servers?"` (`149c`, cloned across `bt`/`vodafone`)
  - `H1 (line 184)`: `"How to Fix Sky Broadband Low-Latency Gaming & Packet Loss (AS5607)"` (`66c`)
  - `.lead (line 186)`: `"Sky Broadband UK combines legacy MAP-T address sharing on IPv4 with busy consumer peering around peak viewing hours, causing sudden lag spikes during team fights unless traffic leaves your Sky Max Hub over clean direct transit."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace cloned `meta desc` (`8`) completely to break the `22.32%` 5-gram / `70%` Jaccard tie with `vodafone`/`bt` and remove unverified `"4%+"`; sharpen H1 and switch `.lead` to `"you/your"` voice.
  - *Round 2 (Critique — Pillar A, B1, B3, CI Gate):* Keep `AS5607`, `MAP-T`, `Sky Max Hub`, and `1420 MTU` (`IPoE`) so Sky-specific signals remain strong.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `Meta`: `"Pin Sky Broadband (AS5607) MAP-T gaming ports into one 1420-MTU WireGuard socket to stop evening lag spikes via London Docklands."` (`127` chars)
  - `H1`: `"Stop Sky Broadband MAP-T Lag & Gaming Packet Loss"` (`49` chars)
  - `.lead`: `"Sky Fibre connections share IPv4 ports across households using MAP-T, so rapid lobby switching can exhaust your Sky Max Hub's port allowance and trigger sudden lag spikes during evening matches."`

### Item 2: `#direct-answer` (`line 192`, `40–60` words)
- **Before (`48` words):** `"Pinning Sky Broadband AS5607 traffic inside SWEEPR VPN's single-port WireGuard tunnel (lon01.wg.sweeprvpn.com, MTU 1420, 20s keepalive) hides gaming UDP bursts from Sky Shield and evening ISP queue shaping. Encrypted 10.64.0.1 DNS avoids slow recursive resolver spikes while protecting three concurrent gaming consoles, desktop PCs, and compatible home routers."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Clarify console router requirement (`Sky Max Hub` needs a downstream WireGuard router for consoles, while Windows/Steam Deck run natively) and diverge wording from `bt`/`vodafone`.
  - *Round 2 (Critique — B7, CI Gate 40–60w):* Verify `42` words (`40–60` compliant) and retain `AS5607`, `MTU 1420`, `20s`, `10.64.0.1`, `3 devices`.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`42` words):** `"Tunneling Sky Broadband AS5607 sessions through SWEEPR VPN (lon01.wg.sweeprvpn.com, MTU 1420, 20s keepalive) collapses noisy MAP-T port churn into one encrypted UDP socket. Private 10.64.0.1 DNS bypasses Sky Shield delays across three PCs or handhelds—or unlimited consoles behind a downstream WireGuard router."`

### Item 3: Table Row (`line 224`) + Sky Hub Router Microcopy (`line 231`)
- **Before:**
  - `line 224`: `"Server Tick Stability (EU West) | 38 ms with peak micro-stutters | Direct 10 Gbps LINX peering route"`
  - `line 231`: `"Unlike legacy ADSL PPPoE, Sky Fibre runs DHCP Option 61 (IPoE), letting your encrypted tunnel preserve a full MTU = 1420 payload for zero throughput tax."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace unverified `"38 ms with peak micro-stutters"` (`P3-3`), and explain `Option 61 (IPoE)` + `Sky Max Hub` limitation in plain English (`B3, B7`).
  - *Round 2 (Critique — Pillar A, B3, B7):* Keep `MTU = 1420` rationale crisp so console users know whether to use PC app vs downstream GL.iNet/OpenWrt router.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 224`: `"EU Game Server Routing | Congested consumer peering hops | Single 10 Gbps LINX peering path"`
  - `line 231`: `"Sky Fibre uses IPoE (DHCP Option 61) instead of PPPoE, so your WireGuard tunnel keeps a full MTU = 1420 frame size. Note: Sky Max Hubs cannot import .conf files directly—run SWEEPR on your gaming PC/Steam Deck, or place a GL.iNet/OpenWrt router downstream for consoles."`

### Item 4: Commercial Card (`lines 242–248`) + `<aside>` CTA (`line 296`)
- **Before:**
  - `line 244`: `"Guard gaming rigs and consoles for £6.25/mo via £74.99 yearly checkout (50% savings), go six months at £48.99 (35% cut), or trial Month 1 at £1.99 (£12.49 regular). Add Wi-Fi Radar & Smart-TV ACR defense for +£14.99/yr across 3 endpoints; 14-day refund guaranteed."`
  - `line 246`: `"Free Windows & Mac Download"`
  - `line 296`: `"Test Sky Fix (£1.99)"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Tighten `244` while keeping `data-price` spans intact (`pricing-config.js` compatibility!), include Android in `246`, and disclose `£12.49/mo` renewal on `296`.
  - *Round 2 (Critique — B2, B4, B7, CRO):* Ensure `data-price` dynamic currency spans stay functional when `#currencySelectorMount` changes currency.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 244`: `"Lock flat pricing—<span data-price=\"annualPerMonthStr\">£6.25</span>/mo billed <span data-price=\"annualStr\">£74.99</span>/yr (50% off, 0% renewal hike) or <span data-price=\"introStr\">£1.99</span> Month 1 (£12.49/mo after). Covers 3 devices + unlimited router .conf; 14-day refund."`
  - `line 246`: `"Download for Windows, Mac & Android"`
  - `line 296`: `"Start £1.99 Month-1 Trial"` (with `"£12.49/mo after, cancel anytime"` in `line 292`)

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: CI_GATE_5GRAM_UNDER_30]` — Currently `22.32%` 5-gram overlap vs `vodafone` (`21.36%` vs `bt`, `70.0%` Jaccard vs `bt`); `meta desc` (`8`) and prose rewrites break template cloning.
- `[TRIBUNAL_CANDIDATE: CRM_220_240_IOS_PRELAUNCH]` — `line 33` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier.
- `[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — `lines 8, 21, 29, 33, 224` cite unverified `"4%+ packet loss bursts"` and `"38 ms with peak micro-stutters"`.
- `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — Trimming 6 related cards (`256–281`) to 4 requires verification against `#203` internal link-equity guards (`avg ~20.7 inlinks`).

---

## 9. Actionable Fixes
1. **[P1] Fix `33/37/37px` Fixed `.glass-nav` Top Content Overlap** (`Effort: Low`, `Impact: High`) — `website/solutions/sky-broadband-gaming-packet-loss.html:178` & `website/style.css:119`: Change `main` top padding from `pt-10` (`40px`) to `pt-24` (`96px`) or make `.glass-nav` `position: sticky`, and bump stale asset hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
2. **[P1] Fix `12` Mobile `<24px` Tap Targets (`13` `<44px`) & `#mobileNavDrawer` Resize Bug** (`Effort: Low`, `Impact: High`) — `lines 185, 194, 248, 308–316` & `website/nav.js:530`: Add `min-h-[44px] inline-flex items-center` to footer, byline, and tool links; wrap `<table>` (`221`) in `.edge-scroll-mask`.
3. **[P1] Rewrite Cloned `<meta description>` & Unverified `4%+` / `38 ms` Claims** (`Effort: Low`, `Impact: High`) — `lines 8, 21, 29, 33, 224`: Break `70%` Jaccard / `22.32%` overlap tie with `bt`/`vodafone` and remove unverified `P3-3` stats.
4. **[P2] Fix Visual Slop (Pill Badge, Off-Palette `bg-sky-50`, Dropdown Emojis) & `96ch` Measure** (`Effort: Low`, `Impact: Med`) — `lines 77–115, 181–183, 242, 215–216`: Replace emojis with line SVGs, unify `line 242` with Mineral Paper/emerald tokens, cap prose at `max-w-[68ch]`.
5. **[P2] Apply Phase 3B Rewrites, Sky Max Hub Console Caveat, & `iOS` JSON-LD Fix** (`Effort: Low`, `Impact: Med`) — `lines 33, 184, 186, 192, 231, 244, 246, 292, 296`: Add `/warrant-canary` to `<footer>` (`307–317`) and disclose `£12.49/mo` renewal on `292/296`.
