# Page Audit: `solutions--talktalk-fibre-wireguard-cgnat`

## 1. Header Metadata
- **Slug:** `solutions--talktalk-fibre-wireguard-cgnat`
- **URL Route:** `/solutions/talktalk-fibre-wireguard-cgnat`
- **File Path:** `website/solutions/talktalk-fibre-wireguard-cgnat.html` (`355` lines, `31,127` bytes)
- **Category:** `landing-seo` (`/solutions/*` ISP / CGNAT pSEO spoke)
- **Template Architecture:** `glass-nav/TW` light theme (`<html lang="en">`, loads `tailwind.min.css?v=fbbf784c` matching disk, **stale** `style.css?v=a5eea768` vs disk `a9a7265c`, **stale** `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, **stale** `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **D+** (*Visibly AI-Generated / High Friction* — `33/37/37px` fixed `.glass-nav` clipping over `<article>` across all 3 viewports, `12` WCAG `<24×24px` mobile tap targets, unverified `P3-3` throughput numbers (`42–88 MB/s` vs `1.4–2.8 MB/s`) that arithmetically clash with `"1–2 Mbps"` prose, slug/headline `"CGNAT"` mismatch against TalkTalk's non-CGNAT residential network, missing `FAST 5364 / eero 6` router-lack guidance, and P2-1 `community-fibre` cross-link)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D+**
  - **Pillar B (Content Quality & UX Writing):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `33px`** (`main` `pt-10` = `40px`), `5` prose blocks `>75ch` (`max: 115ch`, `median: 79ch`), `realFailContrast: 0` (`div.logo-box` `1:1` false-positive gradient flag), table `846px` vs `846px` (`withoutMaskCount: 1`).
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `37px`**, `3` prose blocks `>75ch` (`max: 79ch`, `median: 74ch`), `realFailContrast: 0`, table `703px` vs `703px` (`withoutMaskCount: 1`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `37px`**, prose `max: 46ch` (`median: 42ch`), **`12` non-prose targets `<24×24px` (`13 <44×44px`)** (including `#eeat-author-byline` link, `#direct-answer` link, `9` footer links), table `356px` vs `356px` (`overflowsParent: false`, `withoutMaskCount: 1`).
  - **Shared Nav Leak (M2):** `nav.js:530` sets inline `drawer.style.display = 'block'` on mobile open, leaking `#mobileNavDrawer` visibly at `1440px` and locking `body.style.overflow = 'hidden'`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Hero `<h1>` (`line 184`) & Commercial CTA (`lines 242–250`):** `"Fast Bulk Transfers From £6.25/mo Effective"` and `"Claim £74.99 Annual Deal →"` could sit on NordVPN, Surfshark, or PIA unchanged; only `AS13285`, `FAST 5364`, and `~723 KB` in `<aside>` (`294`) anchor it to SWEEPR.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Names `AS13285`, `Sagemcom FAST 5364 / TalkTalk eero 6` (`200`), CityFibre DHCP `1420` vs. Openreach PPPoE `1412` MTU split (`232`), `lon01.wg.sweeprvpn.com`, `10.64.0.1` DNS.
  - **Gaps:** Zero real `iperf3` or `mtr` packet capture from an AS13285 line (`protected-registry.json:2585` confirms real residential iPerf3 captures are Pending Capture); zero Windows Authenticode / SHA-256 verification.
- **Mechanism Over Adjectives:** Good technical terms (`ChaCha20-Poly1305 AEAD`, `CityFibre DHCP 1420`, `Openreach PPPoE 1412`, `FAST 5364 NAT table saturation`), weakened by vague `"middlebox traffic policies"` (`186`) and `"offloaded single UDP stream"` (`223`).
- **Opinionated POV & Technical Accuracy Issue (`CGNAT` vs. TalkTalk Reality):**
  - Title (`line 7`), badge (`line 182`), and H1 (`line 184`) promise a **CGNAT** fix (`talktalk-fibre-wireguard-cgnat`). Yet residential TalkTalk FTTC/CityFibre typically assigns dynamic public IPv4 (unlike Community Fibre or 5G carriers), and `lines 214–215` even contradict CGNAT by referring to *"your static household IPv4 address"*! Failing to distinguish *"middlebox shaping / NAT table exhaustion on residential hubs"* vs. *"CGNAT"* weakens engineering credibility.
- **AI Clichés Detected:** `3` em-dashes (`lines 33, 214, 230`), `rounded-full` pill badge (`181`), emoji icons (`⚡ 🛡️ 🔍 🚀`) inside `#navDropdownMenu` (`77, 87, 97, 107`), `20.07%` 5-gram Dice overlap with `vodafone` and `17.19%` with `virgin-media`.
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Internal Speed Contradiction & Unverified `P3-3` Stats (`lines 33, 208, 214, 223`):** `TechArticle.description` (`33`) and Section 1 (`214`) claim `"1–2 Mbps"`, whereas Table (`223`) claims **`1.4–2.8 MB/s`** (= `11.2–22.4 Mbps`!) throttled vs **`42–88 MB/s`** (= `336–704 Mbps`) tunnelled (`208, 223`) — a **10x unit mismatch (`Mbps` vs `MB/s`)** and unverified `P3-3` throughput claim!
  - **`iOS` Pre-Launch in JSON-LD (`line 33`):** Lists `iOS` unconditionally in `SoftwareApplication.operatingSystem` (`#220/#240` conflict).
  - **HTML `lang` Mismatch (`line 2` vs `line 18`):** `<html lang="en">` vs `og:locale="en_GB"`.
  - **P2-1 Held Cross-Link (`line 255`):** Links to `/solutions/community-fibre-london-wireguard-cgnat` (`[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`189–195`, 48w) front-loads `lon01.wg.sweeprvpn.com` and the `1420/1412` MTU split, **but** fails to answer upfront whether the user installs this on a PC/NAS or on their TalkTalk hub. |
| **B2. Scannability** | **Needs Work** | `5` prose blocks at `1440px` exceed `75ch` (`max: 115ch`, `med: 79ch`); Section 1 (`214–215`) and CTA prose (`244`) pack metrics without bullets. |
| **B3. Plain Everyday Language** | **Fail** | Claims `"CGNAT"` (`184`) while discussing `"static household IPv4 address"` (`215`) and `"NAT table saturation"` (`223`) — confusing technical readers; uses `"Openreach VDSL"` vs `"CityFibre DHCP"` (`230, 232`) without telling users how to check which one they have. |
| **B4. Action-Oriented Labels** | **Needs Work** | `Download SWEEPR Client` (`246`) and `Claim £74.99 Annual Deal →` (`247`) are generic; `Synology & Docker Tutorial →` (`248`) is noun-heavy. |
| **B5. User Outcomes Over Features** | **Needs Work** | Focuses heavily on `"Ubuntu LTS Mirror Download Rate"` (`223`) and `"ChaCha20-Poly1305 AEAD"` (`204`) instead of broader TalkTalk evening slowdowns on large work downloads, backups, and cloud syncs. |
| **B6. Progressive Disclosure** | **Needs Work** | `<pre>` (`231–239`) hardcodes `MTU = 1420` even though many TalkTalk FTTC/Openreach lines require `1412` — users copy-pasting blindly onto PPPoE risk fragmentation unless they read the comment at `232`. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero warning that **TalkTalk `FAST 5364` and `TalkTalk eero 6` routers cannot run a WireGuard client natively** (`200`)! Also no Windows Authenticode/SHA-256 trust note near `/download` (`246, 294`), and no mention of 1-click renewal cancellation on the `£1.99` -> `£12.49` intro offer (`244`). |
| **B8. Consistent Voice / Tone** | **Needs Work** | Technical networking prose (`214, 230`) clashes with promo-speak `"Claim £74.99 Annual Deal"` (`247`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Shifts between `"your workstation"` (`214`) and third-person `"Running SWEEPR natively..."` (`230`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `MTU 1420/1412` 5 times (`8, 191, 222, 230, 232`), repeats `42–88 MB/s` in both bento (`208`) and table (`223`), and repeats `/download` in nav (`124`), CTA box (`246`), drawer (`168`), and `<aside>` (`294`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Fixed `.glass-nav` Clipping (`33px` / `37px` / `37px`):**
  - `style.css:119` sets `.glass-nav { position: fixed }` over Tailwind `.sticky` (`line 58`), while `<main class="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-20">` (`line 178`) only reserves `40px` (`pt-10`) top padding under a `73px`/`77px` fixed navbar—clipping `<article>` by **`33px` at `1440px`**, **`37px` at `768px`**, and **`37px` at `390px`** across the hero badge!
- **Mobile Tap-Target & Table Defects (`390×844`):**
  - `12` non-prose interactive targets `<24×24px` (`13 <44×44px`) including `#eeat-author-byline` Canary link (`185`), `#direct-answer` link (`193`), and `9` footer links (`306–314`).
  - Table wrapper (`line 220`: `<div class="overflow-x-auto">`) omits `.edge-scroll-mask` (`withoutMaskCount: 1` in M2 JSON).
- **AI Tells & Visual Clutter:**
  - `rounded-full` pill badge (`181`), emoji icons (`⚡ 🛡️ 🔍 🚀`) in `#navDropdownMenu` (`77, 87, 97, 107`), `6`-card Related Guides grid (`254–279`) dumping raw `11–14`-word SEO titles, and `5` desktop prose blocks `>75ch` (`max: 115ch`).

### What to Delete / Cut (Exact Line Ranges)
- **Delete unverified `42–88 MB/s` bento card & `1.4–2.8 MB/s` table numbers (`lines 206–209, 223`)** — resolve the `Mbps` vs `MB/s` contradiction and avoid `P3-3` fabrication until real AS13285 captures exist.
- **Delete `"static household IPv4 address"` contradiction (`line 215`) or `"CGNAT"` mismatch (`lines 7, 182, 184`)** — clarify accurately whether the issue is TalkTalk middlebox shaping/hub NAT exhaustion vs. CGNAT.
- **Delete top pill badge (`lines 181–183`)** and emoji icons in `#navDropdownMenu` (`lines 77, 87, 97, 107`).
- **Cut Related Guides from 6 cards to 4 (`lines 254–279`)**, removing P2-1 `/solutions/community-fibre-london-wireguard-cgnat` (`255–258`, subject to `#203` Tribunal).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Fixed `.glass-nav` clips the hero badge/top margin by `33–37px` across every viewport (`58, 178`). |
| | 2. Common Region | **Pass** | Consistent white cards (`198–210`, `218–226`, `255–278`) and emerald containers (`189, 242, 282`). |
| | 3. Proximity | **Needs Work** | Footer links (`306–314`) and inline links (`185, 193`) lack mobile touch separation (`<24px` height). |
| | 4. Prägnanz (Simplicity) | **Needs Work** | `6` dense related cards (`255–278`) + CTA card (`242–250`) + `<aside>` (`282–297`) add end-of-page visual weight. |
| | 5. Similarity | **Pass** | Cohesive emerald-on-Mineral-Paper palette across cards, nav, and `<aside>` (unlike `eduroam`/`vodafone`/`virgin`). |
| | 6. Uniform Connectedness | **Pass** | Table headers/borders (`218–226`) and `#direct-answer` divider (`192`) bind controls cleanly. |
| | 7. Von Restorff Effect | **Needs Work** | `btn-go` appears in nav (`124`), CTA card (`246`), and `<aside>` (`293`) with competing green highlights. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `6` related cards + `3` links inside CTA box (`246–248`) + `2` links in `<aside>` (`293–294`) + `9` footer links. |
| | 9. Chunking | **Needs Work** | `max: 115ch` desktop prose (`214, 230, 244`) exceeds optimal `75ch` chunk width. |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | `1–2 Mbps` (`33, 214`) vs `1.4–2.8 MB/s` (`223`) unit contradiction + unverified `42–88 MB/s` (`208, 223`) + `"CGNAT"` vs `"static household IPv4"` (`215`). |
| | 11. Cognitive Load | **Needs Work** | Forces readers to decide between `MTU 1420` (CityFibre DHCP) and `1412` (Openreach PPPoE) (`232`) without explaining how to tell which line they have. |
| | 12. Flow | **Needs Work** | `37px` top nav overlap on mobile/tablet breaks initial visual entry (`178`); missing `FAST 5364 / eero 6` no-WireGuard warning stalls router setups. |
| | 13. Goal-Gradient Effect | **Pass** | Problem (`213`) -> benchmark (`218`) -> `.conf` (`231`) -> DNS check (`293`) progresses cleanly. |
| | 14. Hick's Law | **Needs Work** | CTA box offers 3 links (`246–248`: Download, Order Annual, Synology) immediately above 6 related links (`255–278`). |
| | 15. Mental Model | **Fail** | Conflates CGNAT with static IPv4 (`184` vs `215`) and implies `FAST 5364 / eero 6` users can deploy `lon01` without a downstream router or desktop client. |
| | 16. Miller's Law | **Needs Work** | `9` footer links (`306–314`) and `6` multi-line related cards (`255–278`) push working memory limits. |
| | 17. Peak-End Rule | **Pass** | `<aside>` (`282–297`) finishes on a concrete DNS leak check + `~723 KB` Windows download. |
| | 18. Selective Attention | **Fail** | Fixed `.glass-nav` physically covers `33–37px` of the top of `<article>` (`178`). |
| | 19. Serial Position Effect | **Pass** | `#direct-answer` (`189–195`) anchors top recall; `<aside>` (`282–297`) anchors bottom recall. |
| | 20. Working Memory | **Needs Work** | Reader must remember `1420` vs `1412` difference from `191` down to `232` and verify line type externally. |
| | 21. Zeigarnik Effect | **Pass** | Checking TalkTalk DNS hijacking / evening shaping (`289`) creates an immediate open diagnostic loop. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`319–353`) + deferred scripts load cleanly. |
| | 23. Fitts's Law | **Fail** | `12` non-prose targets `<24×24px` (`13 <44×44px`) at `390px` (`185, 193, 306–314`). |
| | 24. Jakob's Law | **Needs Work** | Fixed header overlapping top of page content breaks standard scrolling page convention (`style.css:119`). |
| | 25. Occam's Razor | **Needs Work** | Duplicated pricing summary in `244` (`annual`, `sixMonth`, `intro`, `monthly`, `+£14.99/yr`) and redundant `Synology & Docker` link (`248`). |
| | 26. Paradox of the Active User | **Needs Work** | Users copying `<pre>` (`231–239`) directly into a `FAST 5364` or `eero 6` UI won't find a WireGuard menu. |
| | 27. Pareto Principle | **Pass** | Focuses on `MTU` (`1420/1412`) and `lon01.wg.sweeprvpn.com` rather than obscure flags. |
| | 28. Parkinson's Law | **Pass** | Compact `355`-line spoke keeps setup focused. |
| | 29. Postel's Law | **Pass** | `#currencySelectorMount` (`122`) + `data-price` spans (`243–247`) adapt currency dynamically across 7 currencies. |
| | 30. Tesler's Law | **Needs Work** | Pushes FTTC vs. CityFibre MTU detection (`232`) onto the user instead of noting SWEEPR's desktop app sets MTU automatically. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `Claim £74.99 Annual Deal` (`247`) routes to `/order?plan=annual` cleanly, **but** `CGNAT` in H1 (`184`) mis-scents users expecting inbound port forwarding (unsupported per `protected-registry.json:2519`). |
| | 32. Visibility of System Status | **Needs Work** | `#mobileNavDrawer` resize leak (`nav.js:530`) leaves drawer open at `1440px` and `body` locked. |
| | 33. Error Prevention | **Needs Work** | Missing `FAST 5364 / eero 6` no-WireGuard warning; stale asset hashes (`style.css?v=a5eea768`, `pricing-config.js?v=d45fc2a8`, `nav.js?v=e9ff01fc`) risk cached JS/CSS mismatches. |
| | 34. Fogg Behavior Model | **Needs Work** | Ability suffers from `37px` mobile nav overlap, router-compatibility ambiguity, and unit contradiction (`Mbps` vs `MB/s`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Maps cleanly to Stage 1 (Discovery for TalkTalk slowdowns) -> Stage 2 (`/download` `~723 KB` client or `/order?plan=annual`). Preserves `data-price` dynamic currency spans (`243–247`) and `sessionStorage.setItem('sweepr_selected_plan','annual')` (`247`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast via `/tools/isp-throttling-test` (`193`) and `/tools/leak-test` (`293`), slowed slightly if user hunts for WireGuard inside TalkTalk `eero 6`.
  2. **Self-Serve to Support Handoffs:** Footer `/support` (`313`) + Synology tutorial (`248`); lacks self-serve router bridge vs. client fork.
  3. **Lifecycle Messaging Alignment:** Good `data-price` alignment with `pricing-config.js` (`annualStr`, `sixMonthStr`, `introStr`), though `£12.49` and `+£14.99/yr` (`244`) are hardcoded GBP outside `data-price` spans!
  4. **Involuntary Churn Prevention:** N/A (acquisition spoke).
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow; **`33/37/37px` fixed `.glass-nav` overlap** (`58, 178`); `5` prose blocks `>75ch` (`max: 115ch`) at `1440px`; `12` `<24px` tap targets at `390px`; table lacks `.edge-scroll-mask` (`220`).
- **Privacy & Legal Irony Check:** GA4 (`lines 45–51`) disclosed in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`33, 304`) & `/terms` (`312`) present; footer omits `/warrant-canary` (present in byline `185`).
- **OS/Desktop Edge States:** `SoftwareApplication.operatingSystem` (`33`) lists `iOS` (pre-launch `#220/#240`) and `Linux` (`.conf` only).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`49c <=60` ✅), `<meta description>` (`138c <=160` ✅), `#direct-answer` (`48w` in `40–60`w ✅), `og:image` (`og-solutions.png` ✅), `speculationrules` (`319–353` ✅), `0` `FAQPage`/`HowTo` ✅, `0` heading skips ✅.
  - **HTML `lang` mismatch:** `<html lang="en">` (`2`) vs `og:locale="en_GB"` (`18`).
  - **Stale Asset Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** **Fail** on SC 2.5.8 Target Size (`12` targets `<24×24px` at `390px`) and `33–37px` fixed nav occlusion.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Headline & `.lead` Accuracy (`website/solutions/talktalk-fibre-wireguard-cgnat.html:184, 186`)
- **Before (`lines 184, 186`):**
  > `H1`: `How to Fix TalkTalk Fibre Evening Throttling & CGNAT With WireGuard (AS13285)`
  > `Lead`: `TalkTalk routes residential FTTC and CityFibre circuits through middlebox traffic policies that detect high-throughput SSH sessions and large rsync Linux ISO mirrors during UK evening hours, slashing transfer rates without any ISP notice.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Resolve the CGNAT-vs-dynamic-IPv4 contradiction and cut `"slashing transfer rates without any ISP notice"` wordiness.
  - *Round 2 (Critique — Pillar A + B3/B5):* Keep `TalkTalk Fibre` + `CGNAT` / `AS13285` search intent aligned while clarifying that TalkTalk bottlenecks come from hub NAT table limits and evening traffic shaping rather than universal CGNAT.
  - *Round 3 (Refine — Critic Sign-off):* Approved — technically honest and scannable.
- **A-grade Final Iterated Rewrite:**
  > `H1`: `Fix TalkTalk Fibre Evening Throttling & Hub NAT Limits (AS13285)`
  > `Lead`: `TalkTalk FTTC and CityFibre lines can choke evening SSH, rsync, and bulk transfers when ISP middleboxes shape high-throughput flows or bundled FAST 5364 / eero 6 NAT tables saturate. Encapsulating your traffic in WireGuard moves connection state off the hub into a single encrypted UDP stream.`

### Item 2: `#direct-answer` GEO Block (`website/solutions/talktalk-fibre-wireguard-cgnat.html:191`)
- **Before (`line 191`, 48 words):**
  > `TalkTalk AS13285 middleboxes throttle evening bulk transfers and expose residential IPv4 addresses on public routes. Tunneling through SWEEPR VPN (lon01.wg.sweeprvpn.com, MTU 1420 on CityFibre DHCP or 1412 on PPPoE, 10.64.0.1 DNS) wraps traffic in ChaCha20 ciphertext, keeping Linux ISO syncs fast across three simultaneous devices and compatible routers.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add upfront clarity on *where* to install (`desktop/NAS` vs `own router`, since TalkTalk hubs lack WireGuard) while preserving `MTU 1420 / 1412`, `10.64.0.1`, `lon01.wg.sweeprvpn.com`, and `3` devices.
  - *Round 2 (Critique — Pillar B1/B6 + CI Gate):* Verify word count strictly within `40–60` words and keep phrasing unique vs. `vodafone`/`virgin-media`.
  - *Round 3 (Refine — Critic Sign-off):* Verified at **44 words** (`40–60`w CI compliant). Approved.
- **A-grade Final Iterated Rewrite (44 words):**
  > `Because TalkTalk FAST 5364 and eero 6 hubs cannot run WireGuard natively, install SWEEPR on your PC, NAS, or downstream router toward UK-LON-01 (lon01.wg.sweeprvpn.com). Use MTU 1420 on CityFibre DHCP or 1412 on Openreach PPPoE with 10.64.0.1 DNS to encrypt flows across three devices.`

### Item 3: Unverified Table & Prose Unit Contradiction (`website/solutions/talktalk-fibre-wireguard-cgnat.html:208, 214–215, 223`)
- **Before (`lines 208, 214–215, 223`):**
  > `Bento (208)`: `42–88 MB/s unthrottled tunnel`
  > `Prose (214–215)`: `dropping multi-gigabit Linux distribution syncs down to 1–2 Mbps. Worse still, unencrypted public endpoint logs record your static household IPv4 address verbatim alongside open residential ports.`
  > `Table (223)`: `1.4–2.8 MB/s policed trickle` | `42–88 MB/s full circuit pace`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove unverified `P3-3` numbers (`1.4–2.8 MB/s`, `42–88 MB/s`, `1–2 Mbps`) and the `"static household IPv4"` error (`215`).
  - *Round 2 (Critique — Pillar A + B3):* Replace fabricated throughput cells with verifiable mechanism comparisons (classifier visibility, NAT-table state count, MTU framing) while noting real residential captures are pending.
  - *Round 3 (Refine — Critic Sign-off):* Approved — zero `P3-3` drift and honest TalkTalk topology.
- **A-grade Final Iterated Rewrite:**
  > `Bento (208)`: `Single-UDP Stream` (`Offloads FAST 5364 NAT table`)
  > `Prose (214–215)`: `High-concurrency transfers (rsync, Docker pulls, or SSH tunnels) on a TalkTalk FAST 5364 or eero 6 hub open dozens of tracked WAN states and leave cleartext flow signatures visible to upstream AS13285 classifiers, while exposing your household IPv4/IPv6 to public endpoints.`
  > `Table Row 1 (223)`: `Bulk Transfer Shaping (19:00–23:00)` | `Cleartext flow inspection & per-connection rate caps` | `Opaque ChaCha20 UDP stream hides flow signatures`

### Item 4: Commercial CTA Card (`website/solutions/talktalk-fibre-wireguard-cgnat.html:243-247`)
- **Before (`lines 243–247`):**
  > `Heading`: `Fast Bulk Transfers From £6.25/mo Effective`
  > `Body`: `Go yearly for £74.99 (50% savings), choose six months at £48.99 (35% savings), or start for £1.99 month one before £12.49 monthly renewals. Add +£14.99/yr LAN Radar & Smart-TV defense; 3 devices covered with 14-day refund safety.`
  > `CTAs`: `Download SWEEPR Client` | `Claim £74.99 Annual Deal →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Wrap `£12.49` and `+£14.99/yr` in `data-price` spans (`monthlyStr`, `addonAnnualStr`) so currency selector works cleanly, add Windows Authenticode trust cue, and disclose 1-click cancellation.
  - *Round 2 (Critique — Pillar B4/B7/B10):* Shorten headline to outcome-first copy and replace `"Claim Annual Deal"` hype with concrete action verb.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `Heading`: `Keep TalkTalk Downloads Fast at <span data-price="annualPerMonthStr">£6.25</span>/mo`
  > `Body`: `Lock <span data-price="annualStr">£74.99</span>/yr (50% off, 0% renewal hike) or try Month 1 for <span data-price="introStr">£1.99</span> (renews at <span data-price="monthlyStr">£12.49</span>/mo, 1-click cancel). Covers 3 devices plus routers, with Authenticode-signed Windows (~723 KB) and a 14-day refund guarantee.`
  > `CTAs`: `Download Signed App (~723 KB)` | `Lock <span data-price="annualStr">£74.99</span>/yr Plan →`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 33`):** Unconditionally lists `iOS` (Apple App Store pre-launch) and `Linux` (CLI `.conf` only).
- **`[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — Unverified `1.4–2.8 MB/s` & `42–88 MB/s` (`lines 208, 223`):** Conflicts with `1–2 Mbps` (`33, 214`) and `protected-registry.json:2585` pending iPerf3 capture status.
- **`[TRIBUNAL_CANDIDATE: #203]` — Cross-Cluster Card (`line 255`):** Replacing P2-1 held `/solutions/community-fibre-london-wireguard-cgnat` card or trimming 6 cards to 4 touches `#203` internal link-equity mesh.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`:** Edits to `title` (`7`), `meta` (`8`), `H1` (`184`), and `#direct-answer` (`191`) must preserve `<=60c`, `<=160c`, `40–60w` (`44w` in rewrite), and `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** **Fix `33/37/37px` fixed `.glass-nav` `<article>` overlap (`line 178` or `style.css:119`).** Change `<main class="... pt-10 pb-20">` to `pt-24 md:pt-28 pb-20` (or fix `.glass-nav` `sticky` vs `fixed`) so the `73–77px` navbar never clips the hero badge across `1440/768/390`.
2. **[P1 | Effort: Low | Impact: High]** **Fix `12` `<24×24px` tap targets at `390px` (`lines 185, 193, 306–314`) and add `.edge-scroll-mask` to table wrapper (`line 220`).** Give `#eeat-author-byline a`, `#direct-answer a`, and `footer a` `min-h-[44px]` mobile touch padding (`SC 2.5.8`) and set `class="overflow-x-auto edge-scroll-mask"`.
3. **[P1 | Effort: Low | Impact: Med]** **Remove unverified `42–88 MB/s` / `1.4–2.8 MB/s` benchmarks (`lines 208, 223`), fix CGNAT-vs-static-IPv4 contradiction (`lines 184, 215`), and clarify `FAST 5364 / eero 6` no-WireGuard topology (`line 200`).**
4. **[P1 | Effort: Low | Impact: Med]** **Qualify `iOS` pre-launch in JSON-LD (`line 33`), fix `lang="en"` -> `lang="en-GB"` (`line 2`), and wrap `£12.49` / `+£14.99/yr` (`line 244`) in `data-price` spans.** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
5. **[P2 | Effort: Low | Impact: Med]** **Refresh stale cache-buster hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`), constrain desktop prose to `max-w-[68ch]`, remove pill badge (`181`) & nav dropdown emojis (`77, 87, 97, 107`), and replace P2-1 `community-fibre` card (`255`) post-gate.** `[TRIBUNAL_CANDIDATE: #203]`.
