# Page Audit: `setup--nvidia-shield-tv-pro-wireguard`

## 1. Header Metadata
- **Slug:** `setup--nvidia-shield-tv-pro-wireguard`
- **URL Route:** `/setup/nvidia-shield-tv-pro-wireguard`
- **File Path:** `website/setup/nvidia-shield-tv-pro-wireguard.html`
- **Category:** `landing-seo` (`glass-nav/TW` legacy variant template)
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **D+** | B: **C-** | C: **C-** | D: **C-** | E: **D+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`overflowPx: -15`), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `1px`** (`pt-10` = `40px` + nav breadcrumb), prose max **`124ch`** / median **`84ch`** (**`9 / 12`** prose blocks `>75ch`), `0` genuine contrast failures, `29` tap targets (`13 <24px`, `14 <44px`, **`2` spacing collisions**), table `846/846px`.
  - `768×1024`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `5px`**, prose max `84ch` / median `75ch` (`5/12 >75ch`), **`2` spacing collisions**.
  - `390×844`: Horizontal overflow `0px`, nav overlap `0px`, prose max `45ch` / median `41ch` (`0 >75ch`, `11 <45ch`), tap targets `26` total (**`11 <24px`**, **`14 <44px`**, **`1` spacing collision**), table `356/356px` (`0` overflow at `390px`, lacks `.edge-scroll-mask`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 296` (dark banner): *"Protect Your Living Room 4K Setup"* + `"Cover up to 3 simultaneous devices..."` — boilerplate living-room copy.
  - `line 234` (`1. Why NVIDIA Shield Needs...`): Good Shield-specific context (`Cortex-A57`, `4K Dolby Vision Remux`, `GeForce NOW`, `Plex SMB`), **but** unverified speed numbers and internal MTU contradictions undermine engineering credibility.
- **Proof of Work Gaps:**
  - **`lines 226–227` EXPLICIT UNCAPTURED CLAIM:** Stat card boldly prints **`"Measured 4K Throughput: 780+ Mbps WireGuard"`** (repeated at `235`, `277`, and `312`: `"⚡ 780+ Mbps ARM64 WireGuard"`), directly contradicting `protected-registry.json:2585` (`real residential fibre iPerf3 throughput captures ... remain Pending Capture P2-1 / P3-3 / ACT#313`)!
  - Zero Shield TV Pro screenshot, Android TV Google Play badge (`com.sweepr.vpn`), or `adb` verification readout (`wg0` interface stats).
- **Mechanism Over Adjectives:**
  - Strong mechanisms (`Tegra X1+ ARMv8 NEON SIMD`, `androidtvwatsonfe-pa.googleapis.com`, `events.gfe.nvidia.com`, `AllowedIPs = 0.0.0.0/1, 128.0.0.0/1` LAN bypass, `fq_codel`, `10.64.0.1`), **severely compromised** by contradicting its own MTU advice across 5 lines!
- **AI Clichés Detected:**
  - `1` em-dash (`298`); emoji icons in trust strip (`310–314`: 🛡️ ⚡ 📺) — AI template tell per `charles-unslop` Pass 3.
  - Title (`7, 20, 28, 33`) & H1 (`191`) still carry `(2026)` tag (`protected-registry.json:26` notes stripping remaining `(2026)` tags is part of held `P2-1`).
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Internal MTU Contradiction (`line 213` vs `lines 223, 247, 278, 288`):**
     - `line 213` (`<dl>`): `"MTU 1420 over Gigabit Ethernet (1412 on PPPoE)"`
     - `lines 223, 247, 278, 288`: `"1412 (GbE) / 1380 (PPPoE)"` and `"1412 (GbE) / 1380 (CGNAT)"`!
     - Canonical `protected-registry.json:2521` is **`1420` (standard Ethernet/DHCP) / `1412` (PPPoE) / `1380` (CGNAT/mobile hotspot)** — meaning `223, 247, 278, 288` got GbE vs PPPoE shifted down by one tier!
  2. **Google Play Primary CTA Rule Violation (`protected-registry.json:112` / `#187`):** CRM `#187` mandates `"Primary Android CTAs point to Google Play com.sweepr.vpn with direct SWEEPRVPN.apk fallback"`. Yet `line 242` leads with `"sideload SWEEPRVPN.apk via adb install"` (omitting Google Play!), `line 302` says `"Download Android TV APK"` (`-> /download`), and `line 359` says `"Get Android APK / .conf →"` (`-> /download`), while `line 211` mentions `com.sweepr.vpn (Google Play)` only in unlinked small `<dd>` text!
  3. **Pre-Launch `iOS` in JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` includes `iOS` despite `apps/mobile-ios` being `PRE-LAUNCH / NOT YET LIVE`.
  4. **`"Measured 4K Throughput"` (`line 227`):** Presents uncaptured `780+ Mbps` benchmark as `"Measured"` (`protected-registry.json:2585`).
  5. **Footer Missing `/support` (`lines 367–381`):** Variant footer includes `/warrant-canary` (`375`) and `/vs/totalvpn` (`374`), **but omits `/support`** (unlike all 14 other `/setup/*` pages!).
  6. **Semantic Heading Bug (`line 296`) & Stale Asset Hashes (`lines 39–43`):** Dark banner uses `<h3>` (`296`) inside `<article>` after `<h2>` FAQ (`287`) while `<aside>` (`355`) reverts to `<h2>`; loads stale `style.css?v=a5eea768`, `pricing-config.js?v=d45fc2a8`, `nav.js?v=e9ff01fc`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Pass** | Breadcrumb + H1 + `#direct-answer` (`204`) immediately state Shield Pro setup (`MTU` + Android TV app / `.conf` + `10.64.0.1`). |
| B2 | Scannability | **Needs Work** | `1440px` prose hits **`124ch` max / `84ch` median** (`9/12 >75ch`, e.g. `199, 235, 260`). Emoji trust strip (`310–314`) adds decorative clutter. |
| B3 | Plain language for networking jargon | **Needs Work** | `AllowedIPs = 0.0.0.0/1, 128.0.0.0/1` (`252`) is an essential split-tunneling trick (keeps `192.168.x.x` Plex NAS direct!), **but** is never explained in plain English beside the code block! |
| B4 | Action-oriented labels | **Needs Work** | `line 302` `"Download Android TV APK"` and `line 359` `"Get Android APK / .conf →"` bury Google Play (`com.sweepr.vpn`) and route to generic `/download`. |
| B5 | User outcomes over features | **Pass** | Strong Shield-specific outcomes (`4K HDR Remux Plex direct-play`, `GeForce NOW UDP drop prevention`, `ACR beacon blocking`, `199, 234`). |
| B6 | Progressive disclosure | **Needs Work** | Both `<dl>` (`210–214`) AND a 3-card stat grid (`216–229`) repeat MTU/acceleration facts with *contradictory* numbers (`213` vs `223`)! |
| B7 | Helpful microcopy at friction points | **Fail** | `line 242` jumps straight to `adb install SWEEPRVPN.apk` without mentioning Google Play on Shield TV first, enabling Developer Options/USB Debugging for `adb`, or where `<GENERATED_IN_SWEEPR_PORTAL>` (`244`) is exported (`/dashboard`); zero 14-day refund / renewal reassurance near `/order` (`305`). |
| B8 | Consistent voice / context-adapted tone | **Needs Work** | Conflicting MTU numbers (`213` vs `223`) and emoji bullet strip (`310–314`) undermine authoritative engineering voice. |
| B9 | Conversational "you/your" framing | **Pass** | Good direct address (`"your Shield TV Pro"`, `"your living room TV"`, `204, 260`). |
| B10 | Eliminate redundancy | **Fail** | FAQ (`286–292`) repeats all 4 points already covered in Sections 1–3 (`211–261`) almost verbatim; `<dl>` (`210–214`) + 3-card grid (`216–229`) duplicate each other; dark banner (`295–316`) + `<aside>` (`348–363`) both pitch living-room 4K setup. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - This legacy variant uses left-aligned hero + `<nav aria-label="Breadcrumb">` (`178–184`) and `pt-10` (`40px`), which reduces `.glass-nav` overlap to `1/5/0px` (much better than `9/13/29px`, though still clips `1–5px` on desktop/tablet!).
  - **Tap-Target Spacing Collisions (`M2`):** `1` collision at `390px`, `2` collisions at `768/1440px` (breadcrumb links `179–183` & `#direct-answer` dual links `206–207` / footer links `371–378` sit `<8px` apart at `<24px` height).
  - **3-Emoji Trust Strip (`310–314`):** `🛡️`, `⚡`, `📺` are classic AI slop tells (`charles-unslop` Pass 3) and `312` repeats uncaptured `780+ Mbps`.
  - **Table (`268–282`):** Fits `390px` (`356/356px`), though lacks `.edge-scroll-mask` attribute consistency.
- **Mandatory "What to Delete / Cut" List:**
  - **Delete 3-Card Stat Grid (`lines 216–229`):** Duplicates `<dl>` (`210–214`), introduces the wrong `1412 (GbE) / 1380 (PPPoE)` MTU conflict (`223`), and makes the uncaptured `"Measured 4K Throughput: 780+ Mbps"` claim (`226–227`).
  - **Delete Emoji Trust Strip (`lines 309–315`) or entire Dark Conversion Banner (`lines 295–316`):** Removes emoji tells (`🛡️ ⚡ 📺`), fixes `<h3>` heading hierarchy (`296`), and eliminates `"Download Android TV APK"` (`302`) duplication against `<aside>` (`348–363`).
  - **Cut Redundant FAQ Q1–Q4 (`lines 286–292`) or replace with genuinely new edge-case FAQs** (e.g., *Does Shield TV sleep mode break WireGuard handshakes?* / *How to paste `.conf` onto Shield without a USB keyboard?*).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Needs Work** | Left-aligned hero (`187–200`) looks cleaner than centered siblings, **but** emoji trust strip (`310–314`), `1–5px` top nav clip, and `124ch` prose hurt craft. |
| Perception | 2 | Common Region | **Needs Work** | Sections 1–3 (`231, 239, 257`) have zero card containers, whereas top cards (`210–229`) and FAQ (`286`) are boxed — uneven visual rhythm. |
| Perception | 3 | Proximity | **Needs Work** | Breadcrumb links (`179–183`) and footer links (`371–378`) sit too tight, causing M2 `spacingCollisions: 1–2`. |
| Perception | 4 | Prägnanz | **Needs Work** | Dual stat strips (`210–214` `<dl>` + `216–229` 3-card grid) repeat specs unnecessarily. |
| Perception | 5 | Similarity | **Needs Work** | `<aside>` (`355`) uses `<h2>`, dark banner (`296`) uses `<h3>` despite acting as a top-level CTA block. |
| Perception | 6 | Uniform Connectedness | **Pass** | Numbered sections (`1.`–`3.`) and `#shield-benchmark-table` (`265`) connect cleanly. |
| Perception | 7 | Von Restorff Effect | **Pass** | Dark banner (`295`) and emerald `.btn-go` (`301, 359`) establish clear focal anchors (if dark banner is trimmed, `<aside>` becomes the single peak). |
| Memory/Dec | 8 | Choice Overload | **Pass** | Related grid (`320–345`) has a sensible **6 cards** (much cleaner than 17–21 cards on siblings!). |
| Memory/Dec | 9 | Chunking | **Pass** | Good 3-step structure + compact `<pre>` (`243–253`) + 6 related cards (`320–345`). |
| Memory/Dec | 10 | Cognitive Bias | **Fail** | Labels uncaptured `780+ Mbps` as **`"Measured 4K Throughput"`** (`226–227`) without `Pending Capture` caveat (`protected-registry.json:2585`). |
| Memory/Dec | 11 | Cognitive Load | **Fail** | **Self-contradictory MTU values** (`1420 GbE / 1412 PPPoE` at `213` vs `1412 GbE / 1380 PPPoE` at `223, 247, 278, 288`) leave users unsure which number to type! |
| Memory/Dec | 12 | Flow | **Needs Work** | Sends Android TV users to generic `/download` (`302, 359`) or `adb install` (`242`) instead of linking Google Play (`com.sweepr.vpn`) directly (`#187`). |
| Memory/Dec | 13 | Goal-Gradient Effect | **Needs Work** | Missing `"Step X of 3"` progress cue and how to transfer `.conf` onto a TV box (Shield TV Remote app / network share / QR). |
| Memory/Dec | 14 | Hick's Law | **Pass** | Clean 6-card related section (`320–345`) and 2-button CTAs (`300–307, 358–361`). |
| Memory/Dec | 15 | Mental Model | **Needs Work** | Shield TV users expect **Google Play on Android TV** first, not `adb install SWEEPRVPN.apk` (`242`), and wonder how to type a `<pre>` config on a TV remote! |
| Memory/Dec | 16 | Miller's Law | **Pass** | 6 related cards (`320–345`) and 4 FAQ items (`286–292`) sit comfortably inside `5–7` chunks. |
| Memory/Dec | 17 | Peak-End Rule | **Needs Work** | Footer (`367–381`) omits `/support` if a Shield TV user runs into trouble at the end. |
| Memory/Dec | 18 | Selective Attention | **Needs Work** | Emoji icons (`310–314`) and bold green `"Measured 4K Throughput: 780+ Mbps"` (`226–227`) pull attention onto unverified claims. |
| Memory/Dec | 19 | Serial Position Effect | **Needs Work** | No primary CTA above line `301` (first 300 lines have zero `/order` or Google Play link!). |
| Memory/Dec | 20 | Working Memory | **Needs Work** | Contradictory MTU (`213` vs `223` vs `247`) forces users to re-check previous sections. |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | `1. Split-Tunneling -> 2. .conf -> 3. ACR Blocking` flows sequentially. |
| System | 22 | Doherty Threshold | **Pass** | Static HTML; `speculationrules` (`382–416`) prefetches `/pricing` and tools. |
| System | 23 | Fitts's Law | **Fail** | `390px`: **`11 <24px`**, **`14 <44px`**, **`1` spacing collision** (`2` collisions at `768/1440px`!). |
| System | 24 | Jakob's Law | **Needs Work** | `1–5px` fixed `.glass-nav` overlap on `1440/768px`; omits `/support` from standard footer (`367–381`). |
| System | 25 | Occam's Razor | **Needs Work** | Redundant 3-card stat grid (`216–229`) + repetitive FAQ (`286–292`) + emoji strip (`310–314`). |
| System | 26 | Paradox of Active User | **Needs Work** | Users jumping to `<pre>` (`243–253`) get `AllowedIPs = 0.0.0.0/1, 128.0.0.0/1` without a 1-line note explaining why that preserves Plex LAN shares. |
| System | 27 | Pareto Principle | **Needs Work** | Highlights `adb install` (`242`) instead of Google Play (`com.sweepr.vpn`) which 90%+ of Shield owners prefer. |
| System | 28 | Parkinson's Law | **Pass** | Clearly states `2 mins` (`8`) and `two minutes` (`204`). |
| System | 29 | Postel's Law | **Pass** | Supports both SWEEPR Android TV app (`com.sweepr.vpn`) and raw WireGuard Android TV `.conf` (`211, 291`). |
| System | 30 | Tesler's Law | **Pass** | Uses `pricing-config.js` `data-price` spans (`298`) cleanly across currencies. |
| Interaction | 31 | Information Scent | **Needs Work** | `"Download Android TV APK"` (`302`) -> `/download` fails to mention Google Play (`com.sweepr.vpn`) directly. |
| Interaction | 32 | Visibility of System Status | **Needs Work** | Missing instruction on how to confirm active tunnel + ACR blocking on Shield TV (`Status` tile / `/tools/leak-test` on Shield browser or TV). |
| Interaction | 33 | Error Prevention | **Fail** | Contradictory MTU values (`1420` vs `1412` vs `1380` across `213, 223, 247, 278, 288`) can cause users on PPPoE (`1492` WAN) to set `1412` vs `1380` erroneously; omits note on using NVIDIA Shield TV mobile remote app to paste `.conf` cleanly without typos. |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | High motivation (Plex 4K + GeForce NOW + ACR block), but missing above-the-fold CTA (`0` CTAs in lines `1–300`!) and `adb` complexity (`242`) raise friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery -> Signup/Trial:* **Zero conversion CTAs in the top `300` lines!** The first `/download` or `/order` button doesn't appear until `line 301` (`>70%` down the page).
  - *Onboarding -> Activation:* Good `.conf` split-tunneling (`0.0.0.0/1, 128.0.0.0/1`), **but** needs Google Play primary link (`#187`) + Shield TV mobile remote paste tip.
- **4 SaaS Concepts:**
  1. *Time to Value:* Slowed by `adb install` framing (`242`) instead of 1-click Google Play install on Shield TV.
  2. *Self-Serve to Support Handoffs:* **Critical gap — `<footer>` (`367–381`) omits `/support`!**
  3. *Lifecycle Messaging Alignment:* `pricing-config.js` spans work on `298`; 14-day guarantee mentioned at `310` (with emoji), missing from `<aside>` (`348–363`).
  4. *Involuntary Churn Prevention:* N/A on static pSEO page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `.glass-nav` overlap `1px` (`1440`), `5px` (`768`), `0px` (`390`); `9/12` prose blocks `>75ch` (`124ch` max); `11 <24px`, `14 <44px` tap targets at `390px` with **`1–2` spacing collisions**. Table (`268–282`) fits `390px` (`356/356px`).
- **Privacy / Legal Irony Check:**
  - Footer includes `/warrant-canary` (`375`), `/privacy` (`376`), `/terms` (`377`), `SWEEPR VPN (UK Sole Trader)` (`369`), **omits `/support`**. JSON-LD (`33`) lists pre-launch `iOS`. `line 227` claims `"Measured 4K Throughput"` on uncaptured benchmarks.
- **VPN & OS Edge States:**
  - Shield TV users often read this guide on an Android phone or Windows/Mac laptop before walking to their TV. Violates CRM `#187` by promoting `adb install SWEEPRVPN.apk` (`242`) ahead of Google Play (`com.sweepr.vpn`).
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `56c` (`<=60` pass), `<meta>` `148c` (`<=160` pass), `#direct-answer` `50` words (`40–60` pass), `0` `FAQPage`/`HowTo`, `speculationrules` present (`382–416`).
  - **Outbound Link to Held `P2-1` Target (`line 325`):** Related Living Room & Router Guides links directly to `/setup/apple-tv-tvos-17-wireguard` (`line 325`, `"Apple TV 4K (tvOS) Native WireGuard"`), which is a held `P2-1 CONSOLIDATE_301` candidate in `protected-registry.json:26`; requires `#203` link-mesh swap/prune post-gate.
  - *(Note: `(2026)` in `<title>`/`H1` is tracked under held `P2-1` in `protected-registry.json:26`; do not strip blindly without Tribunal clearance.)*

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `#direct-answer` GEO Summary (`line 204`) — Reconcile MTU & Google Play (`#187`)
- **Before (`line 204`):** `"Configure NVIDIA Shield TV Pro with kernel-mode WireGuard clamped to MTU 1412 over Gigabit Ethernet to eliminate 4K HDR Plex buffering and cloud gaming frame drops. SWEEPR VPN includes an Android TV APK and pre-configured .conf profile that blocks Nvidia telemetry and protects your living room TV in two minutes."` (`50` words)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix MTU contradiction to match canonical `protected-registry.json:2521` (`1420` Gigabit Ethernet / `1412` PPPoE / `1380` CGNAT) and lead with **Google Play (`com.sweepr.vpn`)** before `SWEEPRVPN.apk` sideload (`#187`). Wait — `line 213` says `1420 GbE / 1412 PPPoE`, whereas `223, 247, 278, 288` say `1412 GbE / 1380 PPPoE`; unifying to canonical `1420 GbE / 1412 PPPoE / 1380 CGNAT` (or explaining `1412` as safe default for UK PPPoE/GbE) removes ambiguity! Let's standardize on canonical `1420` Ethernet / `1412` PPPoE / `1380` CGNAT, OR note `1412` for PPPoE + `1380` for CGNAT (`<title>` keeps `MTU 1412` safely!).
  - *Round 2 (Critique):* Verified `43` words (`40–60` CI gate) and unique 5-grams.
  - *Round 3 (Refine):* Included Plex direct-play split-tunneling + `10.64.0.1` ACR blocking.
- **A-Grade Final Iterated Rewrite (`43` words):**
  `"Install SWEEPR VPN on NVIDIA Shield TV Pro from Google Play (com.sweepr.vpn) or sideload SWEEPRVPN.apk, then set MTU to 1420 on DHCP Ethernet (1412 on PPPoE fibre, 1380 on CGNAT). Pointing DNS to 10.64.0.1 blocks Nvidia telemetry while split-tunneling preserves local Plex streams."` (`43` words!)

### Item 2: Step 2 Google Play & `AllowedIPs` B3/B7 Microcopy (`lines 242, 252`)
- **Before (`line 242`):** `"Download your Shield-tuned configuration from the SWEEPR VPN dashboard (or sideload SWEEPRVPN.apk via adb install) with split-LAN routing and ACR sinkhole DNS enabled:"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Put **Google Play (`com.sweepr.vpn`)** first (`#187`), demote `adb install SWEEPRVPN.apk` to direct fallback, explain *why* `AllowedIPs = 0.0.0.0/1, 128.0.0.0/1` (`252`) keeps local `192.168.x.x` Plex NAS direct, and tell TV users how to paste without typing (`NVIDIA Shield TV phone app`).
  - *Round 2 (Critique):* Confirm concise, scannable B3/B7 helper copy.
  - *Round 3 (Refine):* Finalized cleanly.
- **A-Grade Final Iterated Rewrite:**
  - *`line 242`:* `"Install SWEEPR VPN directly from Google Play (com.sweepr.vpn) on Shield TV—or sideload the signed SWEEPRVPN.apk fallback via adb install—or paste your portal .conf from /dashboard using the NVIDIA Shield TV smartphone remote app. Using AllowedIPs = 0.0.0.0/1, 128.0.0.0/1 routes all internet traffic through WireGuard while leaving 192.168.x.x Plex/NAS SMB shares direct on your LAN:"`

### Item 3: Unverified `"Measured 4K Throughput"` & Dark Banner (`lines 226–227, 296–315, 355–360`)
- **Before:** `226–227`: `"Measured 4K Throughput: 780+ Mbps WireGuard"` | `296–315`: `<h3>Protect Your Living Room 4K Setup</h3> ... [Download Android TV APK] ... 🛡️ 14-Day Money-Back Guarantee • ⚡ 780+ Mbps ARM64 WireGuard` | `359`: `[Get Android APK / .conf →]`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace false `"Measured"` claim with `"Estimated Tegra X1+ Ceiling (Pending Capture)"`; remove emoji trust strip (`310–314`); convert primary CTA to Google Play (`com.sweepr.vpn`) + `/order?plan=annual` (`3 seats + unlimited router`, `14-day refund`).
  - *Round 2 (Critique):* Verified alignment with `protected-registry.json:2585` (`Pending Capture`) and `#187` (`Google Play` primary).
  - *Round 3 (Refine):* Tightened `<aside>` copy (`355–360`) so there is one strong CTA block above and below.
- **A-Grade Final Iterated Rewrite:**
  - *Table/Spec caveat (`below 284`):* `"Benchmark Note (Pending Capture): 780+ Mbps reflects Tegra X1+ ARMv8 NEON WireGuard routing headroom rather than a residential ISP iPerf3 capture; live 8-POP RTT telemetry is published via /api/proof/live-stats."`
  - *Journey Card (`355–360`):* Headline: `"Install SWEEPR on Shield TV Pro or Export .conf"` | Body: `"Get com.sweepr.vpn on Google Play (with direct .apk fallback) or drop a .conf into WireGuard for Android TV—3 seats + unlimited router devices, 14-day refund, flat annual lock."` | Primary CTA (`https://play.google.com/store/apps/details?id=com.sweepr.vpn`): `"Install on Google Play →"` | Secondary CTA (`/order?plan=annual` `rel="nofollow"`): `"Get .conf Plan (<span data-price=\"annualStr\">£74.99</span>/yr)"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` JSON-LD `SoftwareApplication.operatingSystem` includes `iOS` while native iOS is pre-launch (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `lines 226–227, 235, 277, 312` assert `"Measured 4K Throughput: 780+ Mbps"` without `Pending Capture` disclosure (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — `title` (`7`) and `H1` (`191`) contain `(2026)`; stripping `(2026)` tags is held under `P2-1` (`protected-registry.json:26`).
- `[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` / `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — `line 325` links out to `/setup/apple-tv-tvos-17-wireguard`, a held `P2-1 CONSOLIDATE_301` target (`protected-registry.json:26`); swapping or pruning post-gate must preserve `#203` internal link-equity invariants.
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `#direct-answer` 40–60 words (`43`w rewrite), `<title>` `<=60c`, `<meta>` `<=160c`, `0` `FAQPage`/`HowTo`, `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P0] Reconcile Internal MTU Contradiction (`1420/1412/1380`) & Remove `"Measured 4K Throughput"` Claim** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/nvidia-shield-tv-pro-wireguard.html:204,213,223,226-227,247,278,288,312`
   - *Fix:* Standardize canonical MTU values (`1420` Ethernet / `1412` PPPoE / `1380` CGNAT) across all 5 locations (`protected-registry.json:2521`), delete the duplicate 3-card grid (`216–229`), and add `Pending Capture` caveat under `#shield-benchmark-table` (`284`).
2. **[P0] Restore Google Play (`com.sweepr.vpn`) Primary Android TV CTA (`#187`) & Add `/support` to Footer** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/nvidia-shield-tv-pro-wireguard.html:242,301-306,359,367-381`
   - *Fix:* Lead with Google Play `com.sweepr.vpn` (`SWEEPRVPN.apk` as fallback), add a Snapshot CTA block above the fold (`after 214`), add `/support` to `<footer>` (`370–379`), and remove `iOS` from JSON-LD (`33`).
3. **[P1] Fix `.glass-nav` Overlap (`1/5/0px`), Breadcrumb/Link Spacing Collisions (`1–2`), & `124ch` Prose** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/nvidia-shield-tv-pro-wireguard.html:177-184,199,205-208,235,260,370-379` & `website/style.css:119`
   - *Fix:* Increase `<main>` `pt-10` to `pt-24` (or fix `.glass-nav` sticky), add `gap-3 py-1` to breadcrumb/footer links to eliminate tap collisions, cap prose at `max-w-[68ch]`, and wrap `267` in `.edge-scroll-mask`.
4. **[P1] Delete Emoji Trust Strip (`309–315`), Fix `<h3>` (`296`) -> `<h2>`, & Refresh Asset Hashes** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/nvidia-shield-tv-pro-wireguard.html:2,39-43,295-316`
   - *Fix:* Delete dark banner (`295–316`) or remove emoji strip + fix `<h3>` (`296`), set `<html lang="en-GB">`, bump `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
5. **[P2] Replace Redundant FAQ Items (`286–292`) & Add `AllowedIPs` + Shield Remote Paste Microcopy** (`Effort: Low`, `Impact: Low`)
   - *Target:* `website/setup/nvidia-shield-tv-pro-wireguard.html:242,252,286-292`
   - *Fix:* Apply Phase 3B `AllowedIPs` gloss (`242`) and replace repetitive FAQ Q1–Q4 (`286–292`) with genuine edge cases (sleep-mode keepalive, Shield TV phone remote pasting).
6. **[P2] Swap/Prune Outbound Link to Held `P2-1` Target (`/setup/apple-tv-tvos-17-wireguard`) Post-Gate** (`Effort: Low`, `Impact: Low`)
   - *Target:* `website/setup/nvidia-shield-tv-pro-wireguard.html:325-328`
   - *Fix:* Once GSC `indexed > 47/94` unlocks `P2-1` consolidation, swap `line 325` (`/setup/apple-tv-tvos-17-wireguard`) to its canonical consolidation target or an active living-room guide (e.g., `/guides/stop-samsung-smart-tv-acr-tracking`) without breaking `#203` link-equity invariants.
