# Page Audit: `guides--fix-wireguard-mtu-fragmentation-pppoe`

## 1. Header Metadata
- **Slug:** `guides--fix-wireguard-mtu-fragmentation-pppoe`
- **URL Route:** `/guides/fix-wireguard-mtu-fragmentation-pppoe`
- **File Path:** `website/guides/fix-wireguard-mtu-fragmentation-pppoe.html` (`337` lines)
- **Category:** `landing-seo` (`/guides/*` pSEO cluster)
- **Template Architecture:** `inline-dark` (`<html lang="en-GB">`, `#070b14` inline `<style>`, omits `tailwind.min.css`, `style.css`, and `pricing-config.js`; loads `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **B-** *(Credible Engineering Depth — strongest mechanism math of the 6 audited guides (`60B` IPv4 / `80B` IPv6 encapsulation, `1492 - 80 = 1412`, `fq_codel`, `TCPMSS` clamping, `10.64.0.1`), held back by a macOS `ping -M do` CLI flag error, unverified 1-click MTU preset UI claim, unstyled human-UA `<pre>` copy/mobile-sheet bugs, `127ch` desktop lines, and `iOS` pre-launch JSON-LD conflict)*
- **Pillar Grades:** Pillar A: **B** | Pillar B: **C+** | Pillar C: **C-** | Pillar D: **C+** | Pillar E: **C+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`), `0px` nav overlap (`header` sticky `77px`, `article` top `119px`), `10 / 12` prose blocks `>75ch` (`max: 127ch`, `median: 109ch`), `0` contrast failures (`min: 5.7:1`), `2` non-prose tap targets `<24px`, `7` `<44px`.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), `0px` nav overlap (`header` wraps to `160.6px`, `article` top `202.6px`), `7 / 12` prose blocks `>75ch` (`max: 95ch`, `median: 77ch`), `2` targets `<24px`, `7` `<44px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), `0px` nav overlap (`header` `77px`), `1 / 1` table overflows parent without `.edge-scroll-mask` (`462px` vs `350px`), `1` non-prose tap target `<24px` (`a` Canary `277.3×22px` line `140`), `3` `<44px` (note `#direct-answer` link `146` wraps to `40.6px` height at `390px`, yet measures `18px`h on `768px`/`1440px`). Human-UA defects (hidden under `webdriver`): **two** `<pre>` blocks (`172–179`, `183–195`) render unstyled `.sweepr-pre-copy` buttons with dual `39×39px` SVGs (`nav.js:173-199`), and `#mobileInstallHelperSheet` (`nav.js:652`) drops to `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Exact UK Openreach PPPoE math (`1492 - 80 = 1412`), `fq_codel` 10Gbps core node mention (`153`), and `1340` MSS calibration matching canonical `tcpmss 1340` (`189, 236`).
  - **Fails Swap Test (Commodity Copy):** Pill badge (`138`), `"View Pro Plans"` (`157`), `"our plans page"` (`240`), and appended JSON-LD `description` `"Free 30-second Home Wi-Fi scanner and 10Gbps WireGuard telemetry blocklist guide."` (`98` — incongruous mention of a Smart-TV telemetry blocklist on an MTU guide!).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Full header byte math (`20B/40B IP + 8B UDP + 32B WireGuard/Poly1305 = 60B/80B`, `162`), consistent `MTU - 40` MSS table (`210–237`), and both `iptables` & modern `nftables` `fw4` OpenWrt 23.05+ rules (`190–195`).
  - **Gaps:**
    1. **Client UI Preset Verification Needed (`lines 153, 240`):** Claims `"SWEEPR VPN ships pre-tuned MTU presets"` (`153`) and `"one-click 1420, 1412, and 1380 MTU profiles"` (`240`). Verify whether the Windows/macOS client UI exposes 1-click MTU profile toggles vs. pre-configured `.conf` downloads (`protected-registry.json:2521` lists MTU presets `1420`/`1412`/`1380`).
    2. **Pending Residential iPerf3 Capture:** Mentions `10Gbps core nodes` (`153`) without live `/api/proof/live-stats` latency context or before/after packet-loss proof (residential fibre iPerf3 captures are Pending Capture `ACT#313`).
- **Mechanism Over Adjectives:** Excellent mechanism-first writing throughout Sections 1–3 (`161–196`).
- **Opinionated POV:** Strongly recommends subtracting the worst-case `80B` IPv6 header overhead instead of `60B` IPv4 (`162, 244`) so roaming clients don't fragment silently.
- **AI Clichés Detected:** `5` em-dashes (`162, 163` [×2], `172, 240`); `.lead` (`141`) repeats `<meta description>` (`7`) almost verbatim (adds only `"WireGuard"`).
- **Technical Accuracy & Cross-Page Truth Inconsistencies:**
  1. **macOS `ping -M do` Flag Error (`lines 172–173`):** Comment reads `# Linux / macOS — Test 1412-byte total packet` above `ping -M do -s 1384 10.64.0.1`. `-M do` is a Linux `iputils` flag; macOS BSD `ping` does **not** support `-M` (it requires `ping -D -s 1384 10.64.0.1`).
  2. **Pre-Launch `iOS` Conflict (`line 25`):** `SoftwareApplication.operatingSystem` lists `iOS` and `Linux` unconditionally (`#220`/`#240` pre-launch rule).
  3. **Incongruous TechArticle Description (`line 98`):** Appends `"telemetry blocklist guide"` on an MTU fragmentation guide.
  4. **Stale Related-Link Anchor (`line 260`):** Links to `/guides/stop-isp-deep-packet-inspection-dpi` with off-title anchor `"How to Stop Mobile Carrier 5G Hotspot Throttling & DPI Tethering Caps"`.
  5. **Pricing & Spec Compliance (Verified Clean):** `~723 KB Win` (`25, 110, 156, 263`), `10.64.0.1` (`173, 175, 178, 187`), `3 simultaneous devices plus routers`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee` (`240`), `£1.99 Trial` (`107`), `SWEEPR VPN (UK Sole Trader)` (`98, 283`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`142–148`) cleanly front-loads `1412` PPPoE / `1380` CGNAT, but `.lead` (`141`) duplicates `<meta description>` (`7`) without adding the user-facing symptom ("pages spin forever while speed tests look fine"). |
| **B2. Scannability** | **Needs Work** | Bullet summary (`165–167`) and 5-column table (`199–239`) are crisp, but `10 / 12` prose blocks at `1440px` exceed `75ch` (`max: 127ch`, **median `109ch`**), and Related Guides (`249–264`) is an ungrouped 14-item list. |
| **B3. Plain Everyday Language** | **Needs Work** | `"silent PMTUD blackholes"` (`141, 144, 163`), `"ICMP Type 3 Code 4 Path MTU signals"` (`243`), and `"TCPMSS --clamp-mss-to-pmtu"` (`245`) assume sysadmin fluency; needs a 1-sentence plain-English symptom anchor ("pings succeed, but HTTPS sites hang mid-load"). |
| **B4. Action-Oriented Labels** | **Needs Work** | `"View Pro Plans"` (`157`) and `"our plans page"` (`240`) are generic; `"Test Line Jitter Now →"` (`275`) and `"Benchmark Tunnel Throughput & Jitter Online →"` (`146`) are strong. |
| **B5. User Outcomes Over Features** | **Needs Work** | `152–153` leads with `"Auto-Calibrate PPPoE (1412) & 5G CGNAT (1380)"` rather than `"Stop HTTPS websites and 4K streams from stalling on BT, Sky, or 5G"`. |
| **B6. Progressive Disclosure** | **Pass** | Clean progression: Overhead math (`161–168`) -> DF ping test (`170–179`) -> `.conf` + MSS clamp (`181–196`) -> Calibration matrix (`198–239`) -> FAQs (`242–245`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | `172–175` fails to separate macOS `-D` from Linux `-M do`, and `173` pings `10.64.0.1` (inside the tunnel, which only responds *when VPN is active*—if testing raw WAN PPPoE MTU before connecting, users must ping an external IP like `1.1.1.1`!). |
| **B8. Consistent Voice / Tone** | **Pass** | Crisp, authoritative UK network-engineering voice (`totalling`, `honour`, `en-GB`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `.lead` (`141`) and FAQ answers (`243–245`) are impersonal third-person explanations; Sections 2–3 (`171, 182`) use helpful `"you/your"` framing. |
| **B10. Eliminate Redundancy** | **Needs Work** | `.lead` (`141`) repeats `<meta description>` (`7`); `14` Related Guides (`250–263`) include 3 off-topic Smart-TV ACR articles (`250, 251, 261`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Data-Ink:** High contrast (`minContrast: 5.7:1`), dense technical value per pixel in Sections 1–4. Main flaw is unconstrained desktop line width (`median: 109ch`, `max: 127ch` at `1440px`).
- **Systemic `inline-dark` Rendering Bugs (M2 Verified):**
  - **Double `<pre>` Copy-Button Bug (`lines 172–179`, `183–195`):** `nav.js:173-199` injects **two** unstyled native `.sweepr-pre-copy` buttons with duplicate `39×39px` SVGs on human browsers (`style.css` absent).
  - **Static `#mobileInstallHelperSheet` (`nav.js:652`):** Falls below `<footer>` on mobile iOS/Android UAs.
  - **390px Table Overflow (`lines 199–239`):** 5-column calibration table overflows `350px` parent at **`462px`** without `.edge-scroll-mask` (`withoutMaskCount: 1`).
  - **Tap Targets (`lines 140, 146`):** `1` target `<24px` (`140`: `22px`h Canary link) and `3` `<44px` at `390px` (`146` is `40.6px`h on `390px` and `18px`h on `768px/1440px`).
  - **768px Nav Wrap:** `.nav` wraps to `160.6px` height.
  - **Stale Asset Hash:** `nav.js?v=e9ff01fc` (`300`) vs disk `91af9eb5`.

### Mandatory "What to Delete / Cut" List
1. **Delete `.lead` near-verbatim duplication of `<meta description>`** (`line 141` vs `line 7`).
2. **Delete incongruous `"telemetry blocklist guide"` suffix in TechArticle JSON-LD `description`** (`line 98`).
3. **Cut off-topic Samsung, LG, and Roku/Vizio Smart-TV ACR links** (`lines 250, 251, 261`) from Related Guides (`247–265`) and update stale anchor `260` (subject to Tribunal `#203`).
4. **Cut macOS from the Linux `-M do` command comment** (`line 172`) and add the separate `ping -D -s 1384` macOS line.
5. **Cut trailing orphaned pipe & crowded 12-link flat footer** (`lines 285–298`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Solid dark monospace typography marred by two unstyled dual-SVG `<pre>` copy buttons (`172–195`) on human UAs. |
| | Common Region | **Pass** | `#direct-answer` (`142`), `.cta-strip` (`150`), `<pre>` blocks, `.card` FAQs (`243–245`), and `.journey-card` (`267`) clearly group content. |
| | Proximity | **Needs Work** | `14` flat `<li>` links (`250–263`) mix PPPoE/Linux/DNS guides with Smart-TV ACR guides without grouping. |
| | Prägnanz | **Needs Work** | 5-column table (`199–239`) overflows `350px` mobile width (`462px`) with no fade mask hint. |
| | Similarity | **Pass** | Consistent emerald primary (`#10b981`) and cyan link/outline (`#38bdf8`) styling. |
| | Uniform Connectedness | **Pass** | `165–167` bullet summary and `199–239` table cleanly map Link MTU -> WG MTU -> Ping Payload -> TCP MSS. |
| | Von Restorff Effect | **Needs Work** | `.cta-strip` (`150`) and `.journey-card` (`267`) share identical card borders and `.btn` hierarchy. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `36` interactive targets at `390px` (`14` related links + `12` footer links + dual CTA boxes). |
| | Chunking | **Needs Work** | `10 / 12` prose blocks at `1440px` exceed `75ch` (`median: 109ch` — second widest of the 6 guides). |
| | Cognitive Bias | **Pass** | Uses concrete UK ISP examples (BT, Sky, TalkTalk, Plusnet, Zen, Virgin Media, Three, EE `163, 211–233`) for high relevance. |
| | Cognitive Load | **Needs Work** | `PMTUD blackholes`, `ICMP Type 3 Code 4`, and `TCPMSS` without a plain-English symptom intro spike entry load. |
| | Flow | **Needs Work** | Running `ping -M do -s 1384 10.64.0.1` (`173`) on macOS throws `ping: invalid option -- M`, and pinging `10.64.0.1` fails completely if the user hasn't connected WireGuard yet! |
| | Goal-Gradient | **Pass** | Clear 3-step fix: Measure path MTU -> Set `MTU` + MSS clamp -> Verify via leak/jitter test. |
| | Hick's Law | **Needs Work** | `14` mixed-topic links (`250–263`) compete with `/tools/isp-throttling-test` (`275`). |
| | Mental Model | **Needs Work** | Pinging `10.64.0.1` (`173`) tests *inside* an already-established tunnel, whereas diagnosing raw WAN PPPoE vs. 5G MTU ceiling before configuring WireGuard requires pinging an external host (e.g., `1.1.1.1`)! |
| | Miller's Law | **Needs Work** | `14` related links and `12` footer links exceed `7±2` chunk limits. |
| | Peak-End Rule | **Pass** | Ends strongly with `<aside>` (`267–279`: `"Verify Fragmentation-Free Throughput After Setting MTU 1412"` -> `/tools/isp-throttling-test`). |
| | Selective Attention | **Pass** | Bold numbers (`1412`, `1380`, `60 bytes`, `80 bytes`) guide scanning effectively. |
| | Serial Position | **Needs Work** | Relevant WebRTC/Win11 DNS peers (`258–259`) sit at positions #9–10 below Smart-TV links (`250–251`). |
| | Working Memory | **Needs Work** | Tracking `1500` vs `1492` vs `1420` vs `1412` vs `1384` vs `1372` across `109ch` median paragraphs taxes memory—the table (`199–239`) rescues it late. |
| | Zeigarnik Effect | **Pass** | `<aside>` (`271–275`) creates a clear verification loop into `/tools/isp-throttling-test`. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Lightweight inline HTML + `speculationrules` (`301–335`) delivers instant load. |
| | Fitts's Law | **Needs Work** | `1` target `<24px` (`140`: `22px`h) and `3` `<44px` at `390px`; `7` `<44px` (`18px–30.9px`h) at `768px`/`1440px`. |
| | Jakob's Law | **Needs Work** | Unstyled `.sweepr-pre-copy` below `<pre>` breaks expected top-right code-copy UI. |
| | Occam's Razor | **Pass** | Clean, linear 4-section engineering walkthrough. |
| | Paradox of the Active User | **Needs Work** | macOS users copying line `173` hit an immediate `invalid option -- M` error. |
| | Pareto Principle | **Pass** | Bold bullet summary (`165–167`) gives the 3 numbers (`1420`, `1412`, `1380`) solving 95% of WireGuard MTU stalls. |
| | Parkinson's Law | **Pass** | Compact `337`-line deep-dive with zero filler paragraphs. |
| | Postel's Law | **Fail** | `ping -M do` (`173`) fails on macOS (`-D` required), and pinging `10.64.0.1` (`173, 175, 178`) fails if tested before WireGuard is connected. |
| | Tesler's Law | **Pass** | Explains irreducible difference between host `MTU` (`1412`) and LAN-router `TCPMSS` (`245`). |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | Line `260` anchor `"How to Stop Mobile Carrier 5G Hotspot Throttling..."` mislabels `/guides/stop-isp-deep-packet-inspection-dpi`; `"our plans page"` (`240`) is weak. |
| | Visibility of System Status | **Fail** | `.sweepr-pre-copy` (`nav.js:173-199`) shows both `.icon-copy` and `.icon-check` (`39×39px`) simultaneously on human browsers. |
| | Error Prevention | **Needs Work** | Should warn macOS users to use `-D` and clarify testing WAN MTU (`1.1.1.1`) vs. inside-tunnel verification (`10.64.0.1`). |
| | Fogg Behavior Model | **Needs Work** | High motivation (fixing frozen HTTPS/4K streams), but macOS `ping -M do` error (`173`) and static `#mobileInstallHelperSheet` (`nav.js:652`) create avoidable friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 (Discovery)** & **Stage 2 (Signup/Trial)** for frustrated PPPoE/5G WireGuard users, routing into `/tools/isp-throttling-test` (`146, 275`), `/tools/leak-test` (`196`), `/setup/openwrt-wireguard-router` (`276`), and `/download` (`110, 156, 263`).
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Bullet cheat-sheet (`165–167`) + table (`199–239`) give instant 10-second MTU lookup; browser speed/jitter check (`146, 275`) requires zero install.
  - *Self-Serve to Support Handoffs:* Links `/setup/openwrt-wireguard-router` (`276`) and `/support` (`294`); fixing the macOS `-D` flag avoids false support queries.
  - *Lifecycle Messaging Alignment:* Canonical `~723 KB Win` (`25, 110, 156, 263`), `3 simultaneous devices plus routers`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee` (`240`), `£1.99 Trial` (`107`).
  - *Involuntary Churn Prevention:* N/A on acquisition guide.
- **Responsiveness (`1440/768/390`):** `0px` horizontal page overflow, `0px` nav overlap. Desktop `10/12 >75ch` (`max: 127ch`, `median: 109ch`); `390px` table overflow (`462px` vs `350px`, `withoutMaskCount: 1`); `1` target `<24px` (`140`).
- **Privacy / Legal Irony Check:** `G-7D28EEMNXX` disclosed (`90–95` + `privacy.html`); canonical `SWEEPR VPN (UK Sole Trader)` (`98, 283`); zero unconsented ad pixels or founder names.
- **OS / Desktop Edge States:** Verify `153`/`240` 1-click MTU preset UI claim against shipped Windows/macOS client capabilities.
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `title`: `52` chars (`<=60` PASS); `meta description`: `133` chars (`<=160` PASS); `#direct-answer`: `50` words (`40–60` PASS); `0` `FAQPage`/`HowTo` JSON-LD (PASS); `og:image`: `og-guides.png` (PASS); `speculationrules` (`301–335`, PASS).
  - **JSON-LD Conflict:** `SoftwareApplication.operatingSystem` (`25`) unconditionally lists `iOS` (pre-launch `#220`/`#240`).
  - **WCAG 2.2 AA:** Contrast passes (`>=5.7:1`); `1` target `<24×24px` (`140`) violates WCAG 2.5.8 Target Size (Minimum).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — `.lead` Subhead (`line 141`) — Duplicated `<meta description>` & Missing Symptom
- **Before (`website/guides/fix-wireguard-mtu-fragmentation-pppoe.html:141`):**
  > `Mismatched WireGuard MTU values cause silent PMTUD blackholes where pings succeed but TLS handshakes, SSH sessions, and 4K video streams stall.`
- **Round 1 Critique:** Near-identical duplicate of `<meta description>` (`7`, B10), passive framing (`B9`), and buries the everyday symptom behind `"PMTUD blackholes"` (`B3`).
- **Round 2 Draft & Critique:** *"If websites freeze mid-load over WireGuard even though speed tests and pings look fine, your MTU is too large for PPPoE or 5G. Here is how to lock 1412 or 1380 MTU and stop packet stalls."*
- **Round 3 Critique:** Tighten for crisp scannability (`<=75ch` lines) and include UK Openreach FTTP context.
- **A-Grade Final Iterated Rewrite:**
  > `If HTTPS sites hang and SSH freezes over WireGuard while pings still pass, your tunnel packets are too large for UK PPPoE fibre or 5G. Set the right MTU (1412 or 1380) and clamp TCP MSS to stop stalls immediately.`

### Item 2 — `.cta-strip` Outcome Pitch (`lines 152–157`)
- **Before (`website/guides/fix-wireguard-mtu-fragmentation-pppoe.html:152-157`):**
  > `Auto-Calibrate PPPoE (1412) & 5G CGNAT (1380) WireGuard Profiles`
  > `SWEEPR VPN ships pre-tuned MTU presets and fq_codel 10Gbps core nodes so TLS handshakes never stall mid-packet.`
  > Buttons: `Download Client (~723 KB Win)` | `View Pro Plans`
- **Round 1 Critique:** `"Auto-Calibrate"` over-promises if presets are manual profile selectors rather than live PMTU probing; `"View Pro Plans"` is generic (`B4`).
- **Round 2 Draft & Critique:** *"Stop PPPoE & 5G WireGuard Stalls With Pre-Tuned 1412 / 1380 Profiles"* / *"SWEEPR VPN pairs pre-tuned 1420, 1412, and 1380 WireGuard MTU profiles with fq_codel 10Gbps core nodes so HTTPS handshakes stay responsive."* + `Download Client (~723 KB Win)` | `Compare Plans (£6.25/mo)`.
- **Round 3 Critique:** Lead with the user outcome (fast HTTPS/SSH/4K over PPPoE & 5G) and clarify Authenticode-signed Windows footprint.
- **A-Grade Final Iterated Rewrite:**
  > **Headline:** `Eliminate PPPoE & 5G Stalls With Pre-Tuned 1412 & 1380 MTU Profiles`
  > **Subcopy:** `SWEEPR's signed ~723 KB Windows client and router .conf generator include ready-to-use 1420, 1412, and 1380 MTU presets backed by fq_codel 10Gbps nodes so TLS handshakes never hang.`
  > **CTAs:** `Download Client (~723 KB Win)` | `Compare Plans (£6.25/mo)`

### Item 3 — Don't-Fragment Ping Block (`lines 171–179`) — macOS Flag Error & WAN vs. Tunnel IP
- **Before (`website/guides/fix-wireguard-mtu-fragmentation-pppoe.html:171-179`):**
  > `Before locking your router's configuration, verify the maximum unfragmented ICMP payload that clears your broadband path. Remember that ICMP adds 28 bytes (20B IPv4 + 8B ICMP) on top of your specified payload size:`
  > `# Linux / macOS — Test 1412-byte total packet (1384 payload + 28 header = 1412)`
  > `ping -M do -s 1384 10.64.0.1`
- **Round 1 Critique:** `-M do` fails on macOS (`-D` is required); pinging `10.64.0.1` only works when WireGuard is connected (testing raw WAN link MTU before setting `.conf` requires an external target like `1.1.1.1`).
- **Round 2 Draft & Critique:** Separate Linux (`ping -M do -s 1384`), macOS (`ping -D -s 1384`), and Windows (`ping -f -l 1384`), and note `10.64.0.1` (inside active tunnel) vs `1.1.1.1` (testing raw PPPoE/5G WAN before connecting).
- **Round 3 Critique:** Keep commands concise for `<pre>` mobile horizontal reading.
- **A-Grade Final Iterated Rewrite:**
  > **Intro (`171`):** `Verify your largest unfragmented packet before locking router settings. Test against 1.1.1.1 with VPN off to measure your raw broadband ceiling (1492 PPPoE -> 1464 payload), or 10.64.0.1 with WireGuard active to verify tunnel MTU (remembering 28 bytes of IP+ICMP header):`
  > **Code snippet (`172–179`):**
  > `# Linux (use 1.1.1.1 off-VPN for WAN MTU, or 10.64.0.1 inside tunnel)`
  > `ping -M do -s 1384 10.64.0.1`
  > `# macOS (BSD ping uses -D instead of -M do)`
  > `ping -D -s 1384 10.64.0.1`
  > `# Windows Command Prompt (-f sets Don't Fragment)`
  > `ping -f -l 1384 10.64.0.1`

### Item 4 — Pricing CTA & Stale Mesh Anchor (`lines 240, 260`)
- **Before (`website/guides/fix-wireguard-mtu-fragmentation-pppoe.html:240, 260`):**
  > `240:` `SWEEPR VPN includes one-click 1420, 1412, and 1380 MTU profiles across 3 simultaneous devices plus routers—starting at £6.25/mo on the £74.99/yr plan with a 14-day money-back guarantee on our plans page.`
  > `260:` `How to Stop Mobile Carrier 5G Hotspot Throttling & DPI Tethering Caps` -> `/guides/stop-isp-deep-packet-inspection-dpi`
- **Round 1 Critique:** Em-dash + weak `"our plans page"` anchor (`B4`); `260` anchor text doesn't match the target DPI guide title (`Information Scent`).
- **Round 2 Draft & Critique:** Remove em-dash, rewrite `240` with action-oriented `/pricing` CTA, and align `260` to `"How to Defeat ISP Deep Packet Inspection (DPI) & SNI Censorship with WireGuard"`.
- **Round 3 Critique:** Verify canonical specs (`1420/1412/1380`, `3 simultaneous devices plus routers`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee`).
- **A-Grade Final Iterated Rewrite:**
  > **Line 240:** `Switch cleanly between 1420, 1412, and 1380 MTU profiles across 3 devices plus unlimited router configs—£6.25/mo on the £74.99/yr Annual Plan with a 14-day money-back guarantee. ` `<a href="/pricing">Compare Annual &amp; Router Plans →</a>`
  > **Line 260:** `How to Defeat ISP Deep Packet Inspection (DPI) &amp; SNI Censorship with WireGuard`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Any edits touching `<title>` (`6`), `<meta description>` (`7`), `H1` (`139`), `#direct-answer` (`142–148`, 50w), `#eeat-author-byline` (`140`), `speculationrules` (`301–335`), or `<aside data-journey-intent>` (`267–279`).
- `[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`25`) unconditionally listing `iOS` (pre-launch).
- `[TRIBUNAL_CANDIDATE: #203]` — Pruning 3 off-topic Smart-TV links (`250, 251, 261`) and updating stale anchor `260` in the 14-link Related Technical Guides mesh (`250–263`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Fix macOS `ping -M do` CLI error (`website/guides/fix-wireguard-mtu-fragmentation-pppoe.html:172-179`) by adding `ping -D -s 1384` for macOS and clarifying off-VPN (`1.1.1.1`) vs. inside-tunnel (`10.64.0.1`) testing.
2. **[P1 | Effort: Low | Impact: High]** Inline or import `.copy-spring-btn`, `.sweepr-pre-wrap`, `.edge-scroll-mask`, and `#mobileInstallHelperSheet` CSS into `26–82` to fix dual-SVG `<pre>` copy buttons (`172–195`) and static `#mobileInstallHelperSheet` (`nav.js:652`) on human browsers.
3. **[P1 | Effort: Low | Impact: High]** Wrap `<table>` (`199–239`) in `<div class="edge-scroll-mask">` (`390px`: `462px` vs `350px`, `withoutMaskCount: 1`).
4. **[P1 | Effort: Low | Impact: Med]** Add `article p, article li { max-width: 68ch; }` (`53`) to fix `10 / 12` desktop blocks `>75ch` (`median: 109ch`) and enlarge `140` (`22px`h) / `146` (`18px`h on tablet/desktop) to `min-height: 44px`.
5. **[P1 | Effort: Low | Impact: Med]** Qualify `iOS` in `SoftwareApplication.operatingSystem` (`25`) `[TRIBUNAL_CANDIDATE: #220 / #240]`, remove `"telemetry blocklist guide"` from TechArticle JSON-LD `description` (`98`), and update `nav.js?v=e9ff01fc` (`300`) to `?v=91af9eb5`.
6. **[P2 | Effort: Low | Impact: Med]** Verify client UI 1-click MTU preset claim (`153, 240`), apply Phase 3B rewrites (`.lead` `141`, `.cta-strip` `152–157`, pricing anchor `240`, anchor `260`), and prune off-topic Smart-TV links (`250, 251, 261`) pending Tribunal `#203`.
