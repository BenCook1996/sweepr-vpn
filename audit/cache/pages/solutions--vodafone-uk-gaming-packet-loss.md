# Page Audit: `solutions--vodafone-uk-gaming-packet-loss`

## 1. Header Metadata
- **Slug:** `solutions--vodafone-uk-gaming-packet-loss`
- **URL Route:** `/solutions/vodafone-uk-gaming-packet-loss`
- **File Path:** `website/solutions/vodafone-uk-gaming-packet-loss.html` (`357` lines, `30,882` bytes)
- **Category:** `landing-seo` (`/solutions/*` ISP / Gaming Packet Loss pSEO spoke)
- **Template Architecture:** Tailwind-backed light theme (`glass-nav/TW`, `<html lang="en">`) using current `tailwind.min.css?v=fbbf784c`, alongside outdated `style.css?v=a5eea768` (`a9a7265c` local), `pricing-config.js?v=d45fc2a8` (`aa3a77f1` local), and `nav.js?v=e9ff01fc` (`91af9eb5` local).
- **Overall Grade:** **D+** (*Visibly AI-Generated / High Friction* — `33/37/37px` fixed `.glass-nav` clipping over `<article>` across all 3 viewports, `12` WCAG `<24×24px` mobile tap targets, **highest intra-cluster template overlap (`22.32%` vs `sky`, `21.20%` vs `bt`, `20.07%` vs `talktalk`)** with cloned `<meta description>` (`line 8`), unverified `P3-3` stats (`4%+ packet loss bursts`, `28–62 ms unstable swing`), `VLAN-911` router-vs-desktop confusion (`lines 201, 230–231`), and off-palette `bg-rose-50` commercial card (`line 242`))
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D+**
  - **Pillar B (Content Quality & UX Writing):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - *Desktop `1440×900` (`200 OK`):* Width `1425px` (`-15px` X-delta); **`73px` `.glass-nav` clips top `33px` of `<article>`** (`main` `pt-10` = `40px`); `5` paragraphs exceed `75ch` (`110ch` peak, `79ch` median); `0` genuine contrast failures (`div.logo-box` `1:1` gradient false positive); table spans `846/846px` (`withoutMaskCount: 1`).
  - *Tablet `768×1024` (`200 OK`):* Width `753px` (`-15px` delta); **`77px` `.glass-nav` overlaps `<article>` by `37px`**; `4` paragraphs breach `75ch` (`85ch` peak, `77ch` med); `0` real contrast failures; table spans `703/703px` (`withoutMaskCount: 1`).
  - *Mobile `390×844` (`200 OK`):* Width `390px` (`0px` overflow); **`77px` `.glass-nav` overlaps `<article>` by `37px`**; prose stays `<=47ch` (`42ch` med); **`12` controls fall below `24×24px` (`13 <44×44px`)**, hitting `#eeat-author-byline`, `#direct-answer`, and `9` footer anchors; table `356/356px` (`overflowsParent: false`, `withoutMaskCount: 1`).
  - **Drawer Resize Persistence (`nav.js:530`):** Opening `#mobileNavDrawer` on phones applies inline `drawer.style.display = 'block'` and locks `body.style.overflow = 'hidden'`, keeping the drawer visible after expanding back to `1440px`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Meta Description (`line 8`):** `"Experiencing Vodafone UK (AS5378) rubber-banding, 4%+ packet loss bursts, and evening ping spikes to London, Amsterdam, and Frankfurt game servers?"` uses the **exact word-for-word template** of `bt` and `sky` with only the ISP name swapped!
  - **Commercial CTA (`lines 242–250`):** `"Consistent Low-Ping Protection Across Up to 3 Devices"` and `"Download Gaming App"` (`246`) pass poorly — generic gamer VPN copy inside a clashing `bg-rose-50` box (`242`).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Names `AS5378`, `Vodafone Ultra Hub`, `VLAN-911` (`201, 215, 230`), `MTU = 1412`, `UK-LON-01` / `NL-AMS-01` / `DE-FRA-01`, `10.64.0.1`, `LINX/AMS-IX`.
  - **Gaps:** Zero real Vodafone UK `mtr` / `ping` capture toward London/Amsterdam/Frankfurt (`protected-registry.json:2585` Pending Capture); zero Windows Authenticode / SHA-256 verification; zero guidance for **PS5/Xbox/Switch** players on Vodafone Ultra Hub (which lacks native WireGuard, requiring either a third-party `VLAN-911` router like OpenWrt/pfSense OR running SWEEPR on PC).
- **Mechanism Over Adjectives:** Good explanation of PPPoE `1492`-byte wire frame shrinking (`215`), undercut by vague `"Consistent isolated queue"` (`224`, omiting `fq_codel` AQM) and `"hit registration failures"` (`186`).
- **Opinionated POV:** Weak — conflates **`VLAN-911`** (which is the WAN PPPoE VLAN tag used only when you replace Vodafone's Ultra Hub with your own OpenWrt/pfSense router!) with in-app WireGuard settings (`line 230` says `Calibrated VLAN-911 WireGuard Parameters`, then `line 231` says *"without touching ISP hub settings"*).
- **AI Clichés Detected:** `2` em-dashes (`lines 33, 215`), `rounded-full` pill (`181`), emoji icons (`⚡ 🛡️ 🔍 🚀`) in `#navDropdownMenu` (`77, 87, 97, 107`), `22.32%` 5-gram overlap vs `sky`, `21.20%` vs `bt`, `20.07%` vs `talktalk`.
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Unverified `P3-3` Benchmark Claims (`lines 8, 21, 29, 33, 224`):** Claims `"4%+ packet loss bursts"` (`8, 21, 29, 33`) and `"28–62 ms unstable swing"` (`224`) without hardware/date/sample citation.
  - **Off-Palette Card (`lines 242, 248`):** Uses `bg-rose-50 border-rose-200` and `text-rose-800` instead of Mineral Paper / emerald tokens (`sky` uses sky-50, `eduroam` uses indigo-50, `talktalk` uses emerald-50).
  - **`iOS` Pre-Launch in JSON-LD (`line 33`)** & `<html lang="en">` (`line 2`) vs `og:locale="en_GB"` (`line 18`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`190–196`, 47w) front-loads `MTU = 1412` and `10.64.0.1`, **but** fails to explain upfront whether console/PC gamers install SWEEPR on PC or replace the Vodafone Ultra Hub (`VLAN-911`). |
| **B2. Scannability** | **Needs Work** | `5` prose blocks at `1440px` exceed `75ch` (`max: 110ch`, `med: 79ch`); `4` at `768px` (`max: 85ch`). Section 1 (`215–216`) and CTA prose (`244`) lack bullets. |
| **B3. Plain Everyday Language** | **Fail** | `VLAN-911` (`182, 201, 215, 230`) is presented as a WireGuard parameter (`Calibrated VLAN-911 WireGuard Parameters`, `230`) while `line 231` says *"without touching ISP hub settings"* — contradictory and baffling for PC/console gamers! |
| **B4. Action-Oriented Labels** | **Needs Work** | `Download Gaming App` (`246`) & `Start Yearly (£74.99) →` (`247`) are generic; `PPPoE MTU Technical Reference →` (`248`) is dry noun phrasing. |
| **B5. User Outcomes Over Features** | **Needs Work** | Focuses on `VLAN-911` and `1492-byte PPPoE headroom` rather than splitting PC vs. console setup paths clearly. |
| **B6. Progressive Disclosure** | **Needs Work** | Mixes desktop client (`MTU = 1412`) with advanced router replacement (`VLAN-911`, `pfSense/OpenWrt`) without an explicit *"PC Gamer vs. Console + Own Router"* fork. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero warning that **Vodafone Ultra Hub / Pro II cannot run WireGuard natively**; zero distinction that `VLAN 911` is *only* needed if replacing the Vodafone router via ONT; zero Windows Authenticode / SHA-256 note at `line 246`; no 1-click cancel note on `£1.99` -> `£12.49` (`244`). |
| **B8. Consistent Voice / Tone** | **Needs Work** | Engineering tone (`214–239`) clashes with cloned marketing meta (`8`) and off-palette rose box (`242`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Zero `"you/your"` pronouns in `.lead` (`186`), `#direct-answer` (`192`), or Section 1 (`215–216`). |
| **B10. Eliminate Redundancy** | **Fail** | Clones `bt`/`sky` meta (`8`) and repeats `22.32%` of `sky` 5-grams; repeats `MTU 1412` 8 times (`182, 192, 209, 220, 224, 231, 233, 292`) and repeats `/tools/isp-throttling-test` in `194` & `295`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Fixed `.glass-nav` Header Clipping (`33px / 37px / 37px`):**
  - `style.css:119` forces `position: fixed` over `.sticky` (`line 58`), while `<main class="... pt-10 pb-20">` (`line 178`) allocates only `40px` (`pt-10`) beneath the `73px`/`77px` bar—slicing off the top `33px` (`1440px`) and `37px` (`768px`, `390px`) of `<article>`.
- **Off-Palette `bg-rose-50` Box (`lines 242, 248`) & Visual Clutter:**
  - Tints the commercial CTA card pink (`bg-rose-50 border-rose-200`, `text-rose-800`) inside a Warm Mineral Paper & emerald design system—an obvious per-ISP color tell (`sky` uses `sky-50`, `talktalk` uses `emerald-50`).
  - Pill chip (`181`), blank spacer lines (`252–253`), dropdown emojis (`⚡ 🛡️ 🔍 🚀` on `77, 87, 97, 107`), and six multi-line guide cards (`255–280`) crowd the lower canvas.
- **Phone Touch Sizing (`390×844`) & Table Wrapper:**
  - `12` interactive elements shrink below `24×24px` (`13 <44×44px` across `#eeat-author-byline`, `#direct-answer`, and `9` footer items), while `<table>` (`221`) omits `.edge-scroll-mask` (`withoutMaskCount: 1`).

### What to Delete / Cut (Exact Line Ranges)
- **Purge cloned `<meta>` copy (`lines 8, 21, 29`) & unsourced `4%+` / `28–62 ms` metrics (`lines 8, 224`)** — rewrite for `AS5378` CityFibre/Openreach PPPoE without `P3-3` guesses.
- **Swap off-palette `bg-rose-50 border-rose-200` / `text-rose-800` (`lines 242, 248`)** back onto canonical `bg-emerald-50 border-emerald-200` / `text-emerald-800`.
- **Replace `"VLAN-911 WireGuard Parameters"` heading (`line 230`)** so gamers clearly distinguish the PC app (`MTU 1412`) from an `OpenWrt/pfSense` ONT swap (`WAN VLAN 911` + `MTU 1412`).
- **Remove pill chip (`181–183`)** and dropdown emojis (`77, 87, 97, 107`), and pare six Related Guides cards (`254–282`) down to four (`#203` Tribunal).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Fixed `.glass-nav` clips `33–37px` off the hero (`58, 178`), while pink `bg-rose-50` (`242`) clashes with Mineral Paper tokens. |
| | 2. Common Region | **Pass** | Clean Tailwind card borders isolate bento specs (`198–211`), jitter table (`219–227`), and `<aside>` (`284–299`). |
| | 3. Proximity | **Needs Work** | Undersized mobile links (`185, 194`) and dense `308–316` footer anchors fall under `24px` touch separation. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Off-palette `rose-50` card (`242`), six verbose guide boxes (`255–280`), and packed pricing text (`244`) add visual noise. |
| | 5. Similarity | **Fail** | Arbitrary pink `bg-rose-50` card (`242`) breaks cross-site card uniformity (`talktalk` emerald vs `virgin` slate). |
| | 6. Uniform Connectedness | **Pass** | Crisp row rules (`223–224`) and `#direct-answer` emerald border (`193`) tie `AS5378` diagnostics together. |
| | 7. Von Restorff Effect | **Needs Work** | Three green `.btn-go` controls (`124, 246, 295`) compete beside the distracting `bg-rose-50` box (`242`). |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | Three card links (`246–248`), six guide boxes (`255–280`), two `<aside>` buttons (`295–296`), and `9` footer anchors saturate the bottom half. |
| | 9. Chunking | **Needs Work** | Five desktop paragraphs (`1440px`) stretch past `75ch` (`110ch` peak, `79ch` median), alongside four wide `768px` blocks (`85ch` peak). |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | Cloned `4%+` (`8`) and `28–62 ms` (`224`) claims copied across `bt`/`sky`/`vodafone` damage engineering trust. |
| | 11. Cognitive Load | **Needs Work** | Undefined `VLAN-911` (`201, 230`), `PPPoE`, `LINX/AMS-IX`, and `Bufferbloat` (`224`) burden non-network-engineer gamers. |
| | 12. Flow | **Needs Work** | Top `37px` phone header overlap (`178`) and conflicting `VLAN-911` instructions (`230–231`) disrupt onboarding flow. |
| | 13. Goal-Gradient Effect | **Pass** | Progresses smoothly from `AS5378` diagnosis (`214`) -> ping table (`220`) -> `1412` `.conf` (`232`) -> line audit (`295`). |
| | 14. Hick's Law | **Needs Work** | Four competing CTAs—`Download Gaming App` (`246`), `Start Yearly (£74.99)` (`247`), `PPPoE Technical Reference` (`248`), and `Audit Vodafone UK Line` (`295`)—blur priority. |
| | 15. Mental Model | **Fail** | Calls `VLAN-911` a WireGuard parameter (`230`) while claiming *"without touching ISP hub settings"* (`231`), confusing `Vodafone Ultra Hub` players. |
| | 16. Miller's Law | **Needs Work** | Six three-line guide boxes (`255–280`) directly above nine footer links (`308–316`) exceed clean 7-chunk scanning. |
| | 17. Peak-End Rule | **Pass** | Finishes cleanly on `Audit Vodafone UK Line →` paired with `Flat £74.99/yr Protection` (`295–296`). |
| | 18. Selective Attention | **Fail** | Fixed `.glass-nav` occludes the uppermost `33–37px` of `<article>` (`178`). |
| | 19. Serial Position Effect | **Pass** | Opens cleanly with `#direct-answer` (`190–196`) and closes with `<aside>` diagnostic + pricing actions (`284–299`). |
| | 20. Working Memory | **Needs Work** | Forces gamers to track when `1412` MTU vs `VLAN-911` applies across six distracting guide cards (`255–280`). |
| | 21. Zeigarnik Effect | **Pass** | Pinpointing `19:00–22:45 GMT` hit-registration drops nudges players to run `/tools/isp-throttling-test` (`295`). |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Compact `30.9 KB` static markup plus `speculationrules` (`321–355`) delivers instant navigation. |
| | 23. Fitts's Law | **Fail** | Mobile `390px` exposes `12` tiny targets `<24×24px` (`13 <44×44px` across `185, 194, 308–316`). |
| | 24. Jakob's Law | **Needs Work** | Fixed navigation bar (`style.css:119`) breaks standard scrolling by overlapping top article copy. |
| | 25. Occam's Razor | **Needs Work** | Repeats 4-tier pricing (`244`) right above `<aside>` annual button (`296`), and repeats `/tools/isp-throttling-test` (`194` & `295`). |
| | 26. Paradox of the Active User | **Needs Work** | Console gamers grabbing `<pre>` (`232–239`) won't realize `Vodafone Ultra Hub` blocks `.conf` import unless replaced via `VLAN 911` on OpenWrt/pfSense. |
| | 27. Pareto Principle | **Pass** | Concentrates on `MTU = 1412` and `UK-LON-01`/`DE-FRA-01` peering as key `AS5378` levers. |
| | 28. Parkinson's Law | **Pass** | Focused `357`-line guide keeps gaming remediation brief. |
| | 29. Postel's Law | **Pass** | `#currencySelectorMount` (`122`) and `data-price` spans (`244, 247`) adapt currencies cleanly (only `£12.49` & `+£14.99` in `244` need wrapping). |
| | 30. Tesler's Law | **Needs Work** | Fails to note that SWEEPR's desktop app sets `MTU 1412` automatically so PC gamers never touch `VLAN 911`. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `Download Gaming App` (`246`) hides PC-vs-console boundaries, and `VLAN-911` (`230`) mis-scents `Ultra Hub` owners. |
| | 32. Visibility of System Status | **Needs Work** | Resizing from phone to desktop after opening `#mobileNavDrawer` (`nav.js:530`) leaves the drawer visibly stuck at `1440px` with `body` locked. |
| | 33. Error Prevention | **Needs Work** | Omits warning that `Vodafone Ultra Hub` lacks WireGuard UI and ships stale `style.css`/`pricing-config.js`/`nav.js` hashes. |
| | 34. Fogg Behavior Model | **Needs Work** | Peak-hour gaming lag creates high urgency, **yet** `37px` header overlap, `VLAN-911` confusion, and cloned stats weaken trust. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 1 (`AS5378` evening gaming ping discovery) feeds Stage 2 (`/download`, `/order?plan=annual`, `/tools/isp-throttling-test`), keeping `data-price` spans (`244, 247`) and `sessionStorage` checkout handoff (`247`) intact.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Browser latency probe (`194, 295`) and `~723 KB` Windows installer give fast PC triage, whereas console players hit router-swap friction unless warned early.
  2. **Self-Serve to Support Handoffs:** Cross-links `/guides/fix-wireguard-mtu-fragmentation-pppoe` (`248`), `/setup/pfsense-opnsense-router` (`265`), and footer `/support` (`315`).
  3. **Lifecycle Messaging Alignment:** Wraps `£74.99`/`£48.99`/`£1.99` in `data-price` (`244, 247`) while leaving `£12.49` + `+£14.99/yr` (`244`) and `<aside>` `£74.99/yr` (`296`) hardcoded.
  4. **Involuntary Churn Prevention:** Acquisition spoke (N/A directly), though adding `1-click cancel` + `0% renewal hike` copy (`244`) protects intro-offer trust.
- **Responsive Telemetry (`1440 / 768 / 390`):** Zero X-overflow; **`33/37/37px` `.glass-nav` overlap** (`58, 178`); five `1440px` paragraphs exceed `75ch` (`110ch` peak); `12 <24px` phone targets (`390px`); table (`221`) omits `.edge-scroll-mask`.
- **Privacy & Legal Irony Check:** GA4 (`45–51`) documented in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`33, 306`) and `/terms` (`314`) present; footer omits `/warrant-canary` (`185` links it).
- **OS & Console Edge States:** `SoftwareApplication` (`33`) lists pre-launch `iOS` (`#220/#240`) and `Linux`; PS5/Xbox setups require replacing `Vodafone Ultra Hub` on the ONT with a `VLAN-911` router, unlike Windows/macOS desktop play.
- **Technical SEO, CWV & Accessibility:** `<title>` (`54c <=60`), `<meta>` (`147c <=160`), `#direct-answer` (`47w`), `og-solutions.png`, `speculationrules` (`321–355`), zero `FAQPage`/`HowTo`, zero heading skips; **HTML `lang` mismatch** (`lang="en"` at `2` vs `en_GB` at `18`); **outdated hashes** (`style.css?v=a5eea768` -> `a9a7265c`, `pricing-config.js?v=d45fc2a8` -> `aa3a77f1`, `nav.js?v=e9ff01fc` -> `91af9eb5`); **WCAG 2.2 AA Fail** on SC 2.5.8 (`12` targets `<24px` at `390px`) and `33–37px` fixed header occlusion.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Cloned `<meta description>` & Hero `.lead` (`website/solutions/vodafone-uk-gaming-packet-loss.html:8, 186`)
- **Before (`lines 8, 186`):**
  > `Meta (8)`: `Experiencing Vodafone UK (AS5378) rubber-banding, 4%+ packet loss bursts, and evening ping spikes to London, Amsterdam, and Frankfurt game servers?` (147 chars — cloned from `bt`/`sky`)
  > `.lead (186)`: `Vodafone UK CityFibre and Openreach circuits frequently route European matchmaking packets across congested international transit between 19:00 and 22:45 GMT, triggering spike-induced hit registration failures.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace cloned `"4%+ packet loss bursts"` meta (`P3-3` + `22.32%` overlap reduction) with Vodafone-specific CityFibre/Openreach PPPoE `1492`-byte framing + EU IXP peering copy.
  - *Round 2 (Critique — Pillar A + B3/B9):* Use `"your"` framing in `.lead` and name the exact mechanism (`PPPoE packet splitting` + `evening EU peering detours`) while keeping `meta <= 160` chars (`143c`).
  - *Round 3 (Refine — Critic Sign-off):* Approved — zero `P3-3` fabrication and completely distinct from `bt`/`sky`.
- **A-grade Final Iterated Rewrite:**
  > `Meta (8)` (143 chars): `Fix Vodafone UK (AS5378) PPPoE packet splitting and evening EU game ping spikes on CityFibre & Openreach lines with 1412 MTU WireGuard routing.`
  > `.lead (186)`: `If your Vodafone UK CityFibre or Openreach line drops hits or jitters during 19:00–22:45 GMT matches, 1492-byte PPPoE frame limits and indirect European peering paths are usually the culprit.`

### Item 2: `#direct-answer` GEO Block (`website/solutions/vodafone-uk-gaming-packet-loss.html:192`)
- **Before (`line 192`, 47 words):**
  > `Clamping SWEEPR VPN (lon01.wg.sweeprvpn.com) to MTU = 1412 on Vodafone UK AS5378 lines clears PPPoE packet splitting and evening routing detours toward Amsterdam and Frankfurt game servers. ChaCha20 framing and in-tunnel 10.64.0.1 DNS trim recursive lookup lag while protecting three concurrent gaming PCs, consoles, and compatible routers.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Clarify PC client vs. console router (`Ultra Hub` cannot run WireGuard; requires OpenWrt/pfSense `VLAN 911` on ONT for consoles) while keeping `lon01.wg.sweeprvpn.com`, `MTU 1412`, `10.64.0.1`, and `3` devices.
  - *Round 2 (Critique — Pillar B1/B3 + CI Gate):* Ensure `40–60`w strict budget (`43w`) and unique 5-grams vs `sky`/`bt`/`talktalk`.
  - *Round 3 (Refine — Critic Sign-off):* Verified at **43 words** (`40–60`w CI compliant). Approved.
- **A-grade Final Iterated Rewrite (43 words):**
  > `On Vodafone UK AS5378, run SWEEPR on your gaming PC (or swap the Ultra Hub for an OpenWrt/pfSense router tagged VLAN 911 for consoles) via lon01.wg.sweeprvpn.com. Setting MTU 1412 and 10.64.0.1 DNS prevents PPPoE fragmentation toward Amsterdam and Frankfurt lobbies across three devices.`

### Item 3: `VLAN-911` Hardware Clarity & Table Row (`website/solutions/vodafone-uk-gaming-packet-loss.html:224, 230-231`)
- **Before (`lines 224, 230–231`):**
  > `Table (224)`: `London / Amsterdam Hop RTT | 28–62 ms unstable swing | Direct 10 Gbps LINX/AMS-IX peering`
  > `Heading (230)`: `Calibrated VLAN-911 WireGuard Parameters`
  > `Body (231)`: `Lowering MTU = 1412 respects Vodafone’s PPPoE header overhead automatically across Windows, macOS, and OpenWrt routers without touching ISP hub settings.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove unverified `28–62 ms` claim (`P3-3`), rename heading to `MTU 1412 Profile (PC App vs. Own Router)`, and distinguish `Ultra Hub` (keep stock, run SWEEPR on PC) from `ONT swap` (`VLAN 911` on OpenWrt/pfSense for consoles).
  - *Round 2 (Critique — Pillar B3/B7):* Mention `fq_codel` AQM in Table row 3 (`Bufferbloat Under Family Load`) for concrete Mechanism Over Adjectives.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `Table Row 1 (224)`: `London / Frankfurt Game Peering` | `Indirect evening AS5378 transit hops` | `Direct 10 Gbps LINX / DE-CIX peering`
  > `Table Row 3 (224)`: `Bufferbloat Under Family Load` | `Unqueued bulk uploads inflate ping` | `fq_codel AQM keeps game UDP isolated`
  > `Heading (230)`: `MTU 1412 Config: Gaming PC vs. Console Router (VLAN 911)`
  > `Body (231)`: `Vodafone's Ultra Hub has no WireGuard client. For PC gaming, install SWEEPR on Windows/macOS (MTU = 1412 applies automatically without touching hub settings). For PS5/Xbox consoles, replace the Ultra Hub on your ONT with an OpenWrt/pfSense router using PPPoE VLAN 911 and this profile:`

### Item 4: Off-Palette Commercial CTA Card (`website/solutions/vodafone-uk-gaming-packet-loss.html:242-250`)
- **Before (`lines 242–250`):**
  > `<div class="bg-rose-50 border border-rose-200 rounded-2xl p-6 mb-10">`
  > `Heading`: `Consistent Low-Ping Protection Across Up to 3 Devices`
  > `Body (244)`: `Cut annual cost by half to £74.99/yr (£6.25/mo), pick £48.99 per 6 months (35% lower), or try Month 1 for £1.99 (£12.49 monthly thereafter). Optional +£14.99/yr LAN Radar & Smart-TV defense; backed by a 14-day guarantee.`
  > `CTAs`: `Download Gaming App` | `Start Yearly (£74.99) →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Unify off-palette `rose-50` onto Mineral Paper `emerald-50` (`line 242, 248`), wrap `£12.49` and `+£14.99/yr` in `data-price` spans, and clarify `~723 KB` Windows Authenticode client.
  - *Round 2 (Critique — Pillar B4/B7/B10):* Add 1-click cancel reassurance on the `£1.99` -> `£12.49` intro offer and use action-oriented button labels.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > *Card markup:* `<div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-10">` (`text-emerald-800` at `248`).
  > `Heading`: `Lower Matchmaking Jitter From <span data-price="annualPerMonthStr">£6.25</span>/mo`
  > `Body`: `Lock <span data-price="annualStr">£74.99</span>/yr (50% off, 0% renewal hike) or test Month 1 for <span data-price="introStr">£1.99</span> (renews at <span data-price="monthlyStr">£12.49</span>/mo, 1-click cancel). Protects 3 PCs plus OpenWrt/pfSense routers with a 14-day refund guarantee; optional <span data-price="addonAnnualStr">+£14.99</span>/yr Wi-Fi Radar.`
  > `CTAs`: `Download Windows App (~723 KB)` | `Lock <span data-price="annualStr">£74.99</span>/yr Plan →`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `line 33` SoftwareApplication OS Array:** Exposes `iOS` prior to launch and includes CLI-only `Linux`.
- **`[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — Unsourced `4%+` (`8, 21, 29, 33`) & `28–62 ms` (`224`):** Lacks verified residential packet logs (`protected-registry.json:2585`).
- **`[TRIBUNAL_CANDIDATE: #203]` — Related Guides Grid (`lines 254–282`):** Cutting 6 guide boxes down to 4 affects `#203` internal linking rules.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`:** Updated copy at `8` and `192` keeps `meta <=160c`, `#direct-answer` at `43w` (`40–60w`), and trims `22.32%` overlap against `sky`.

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** **Eliminate `33/37/37px` `.glass-nav` header occlusion (`line 178` or `style.css:119`).** Update `<main class="... pt-10 pb-20">` to `pt-24 md:pt-28 pb-20` so the fixed `73–77px` bar clears hero content cleanly.
2. **[P1 | Effort: Low | Impact: High]** **Enlarge `12` undersized `390px` targets (`lines 185, 194, 308–316`) above `24×24px` and wrap `<table>` (`221`) inside `.edge-scroll-mask`.**
3. **[P1 | Effort: Low | Impact: High]** **Replace cloned `meta` (`8, 21, 29`), purge unsourced `4%+` / `28–62 ms` figures (`8, 224`), and separate `PC app` vs `OpenWrt VLAN 911` (`201, 230–231`).** Cuts `22.32%` `sky` overlap and prevents `P3-3` fabrication.
4. **[P1 | Effort: Low | Impact: Med]** **Swap pink `bg-rose-50` card (`242, 248`) to `bg-emerald-50`, wrap `£12.49` / `+£14.99` (`244`) in `data-price` tags, mark `iOS` pre-launch (`33`), and set `lang="en-GB"` (`2`).** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
5. **[P2 | Effort: Low | Impact: Med]** **Update `style.css` (`a9a7265c`), `pricing-config.js` (`aa3a77f1`), and `nav.js` (`91af9eb5`), clamp desktop `<p>` at `max-w-[68ch]`, drop pill badge (`181`) + nav emojis (`77, 87, 97, 107`), and reduce six guide cards to four (`254–282`).** `[TRIBUNAL_CANDIDATE: #203]`.
