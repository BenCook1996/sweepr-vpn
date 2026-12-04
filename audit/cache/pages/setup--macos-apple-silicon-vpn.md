# Page Audit: `setup--macos-apple-silicon-vpn`

## 1. Header Metadata
- **Slug:** `setup--macos-apple-silicon-vpn`
- **URL Route:** `/setup/macos-apple-silicon-vpn`
- **File Path:** `website/setup/macos-apple-silicon-vpn.html`
- **Category:** `landing-seo` (`glass-nav/TW` template)
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **C** | B: **C-** | C: **D+** | D: **C-** | E: **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`overflowPx: -15`), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`**, prose max **`101ch`** / median **`86ch`** (**`9 / 13`** prose blocks `>75ch`), `0` genuine contrast failures, `43` tap targets (`12 <24px`, `13 <44px`), table `782/782px`.
  - `768×1024`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`**, prose max `101ch` / median `76ch` (`8/13 >75ch`).
  - `390×844`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`**, prose max `43ch` / median `35ch` (`0 >75ch`, `13 <45ch`), tap targets `40` total (**`12 <24px`**, **`13 <44px`**), **table overflow `302px` vs `292px` parent (`+10px`) without `.edge-scroll-mask`**.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 190` (`<p class="lead">`): *"Protect your MacBook Air, MacBook Pro, or Mac Studio on public cafe Wi-Fi and home networks with native Apple Silicon efficiency, \`pf\` packet-filter drop protection, and local LAN device scanning."* — Strongest product-specific differentiator (`~7.6 MB` Tauri `.dmg` + local LAN ARP/mDNS scanner), **but** contains literal raw Markdown backticks `` `pf` `` (`190`)!
  - `lines 295–307` (dark CTA banner): *"Sub-Watt ARM64 Encryption Built for MacBook Battery Life"* — generic hardware pitch that duplicates the top Snapshot card (`207–222`) and misses notarization/Gatekeeper reassurance.
- **Proof of Work Gaps:**
  - `lines 240–241` claim **`1.8+ Gbps (Thunderbolt NIC)`** (MacBook Pro/Studio M2–M4) and **`940 Mbps @ <3% CPU`** (MacBook Air M1–M3) with zero `Pending Capture` caveat (`protected-registry.json:2585`).
  - `line 242` sensibly avoids inventing an idle MB number (`"Low-overhead native daemon"` vs `"380–650 MB Chromium helper"`), **but** provides no Activity Monitor memory screenshot or SHA-256 checksum for `SWEEPRVPN.dmg`.
  - No screenshot of the macOS `Local Network` privacy permission modal (`202`) or `scutil --dns` live output (`260`).
- **Mechanism Over Adjectives:**
  - Good macOS mechanisms (`ARMv8.5-A` `NEON SIMD`, `NEPacketTunnelProvider`, `WireGuardKit`, `utun4`, `scutil --dns`, `mDNSResponder`, `AWDL` AirDrop preservation, `Bonjour .local` Time Machine SMB exclusion).
- **AI Clichés Detected:**
  - **`line 190` raw Markdown artifact:** Literal backticks `` `pf` `` rendered in HTML lead paragraph (`"native Apple Silicon efficiency, `pf` packet-filter drop protection"`).
  - `1` em-dash (`274`).
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Pre-Launch `iOS` in JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` despite `apps/mobile-ios` being `PRE-LAUNCH / NOT YET LIVE` (`protected-registry.json:2331-2335`).
  2. **Unclear Mac App Store vs Direct `.dmg` Distinction (`lines 195, 251, 391`):** `line 391` calls SWEEPR's installer `"the Notarized Universal macOS .dmg"` (`~7.6 MB` Tauri v2 per `protected-registry.json:2500-2503`), while `line 195` & `251` say `"signed Apple Mac App Store WireGuard client built on WireGuardKit"` — needs explicit clarity that `WireGuardKit` (`WireGuard.app`) is the *third-party* WireGuard Mac App Store app, whereas SWEEPR's own client (`SWEEPRVPN.dmg`) is distributed as a direct notarized Universal `.dmg`.
  3. **Missing SHA-256 & Gatekeeper Microcopy (`lines 213, 301, 395`):** Three primary CTAs push `Download Universal macOS .dmg` / `Download macOS Universal App` (`-> /download`) with zero SHA-256 hash or Gatekeeper/notarization explanation.
  4. **Stale Asset Hashes (`lines 39–43`):** Loads `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Pass** | `#direct-answer` (`195`) immediately contrasts SWEEPR's `.dmg` vs `WireGuardKit` App Store app + `On-Demand` SSID rules. |
| B2 | Scannability | **Needs Work** | `1440px` prose hits `101ch` max / `86ch` median (`9/13 >75ch`). `310–382` dumps **17 related cards** (mostly unrelated UK/US/AU broadband ISP pages). |
| B3 | Plain language for networking jargon | **Needs Work** | `` `pf` `` (`190`, raw backticks!), `NEON SIMD lanes` (`228`), `mDNSResponder scoped resolver` (`260`), and `AWDL peer-to-peer` (`282`) lack quick plain-English phrasing for general MacBook Air travelers. |
| B4 | Action-oriented labels | **Pass** | Clear verb-led CTAs (`Download Universal macOS .dmg` `213`, `Identify LAN Devices` `396`). |
| B5 | User outcomes over features | **Pass** | Good battery/fanless/quiet MacBook Air framing (`209`) and practical AirDrop/Time Machine answers (`282, 290`). |
| B6 | Progressive disclosure | **Fail** | `312–381` dumps **17 related cards** (11 of which are regional ISP pages: `brsk`, `comcast`, `community-fibre`, `o2`, `rogers`, `starlink`, `telstra`, `three`, `toob`, `zen`). |
| B7 | Helpful microcopy at friction points | **Needs Work** | `line 202` mentions macOS Local Network Privacy prompt without giving the exact path (`System Settings > Privacy & Security > Local Network`); `213, 395` lack notarization/Gatekeeper reassurance, 3-device limit note on `395`, and 14-day refund copy near `/order` (`216, 304`). |
| B8 | Consistent voice / context-adapted tone | **Pass** | Credible Apple/macOS engineering tone (`utun`, `scutil`, `On-Demand`). |
| B9 | Conversational "you/your" framing | **Pass** | Direct second-person framing (`"your MacBook Air"`, `"your trusted home SSID"`, `190, 286`). |
| B10 | Eliminate redundancy | **Fail** | **Three separate `.dmg` download boxes** (`206–223` snapshot, `294–308` dark banner, `384–399` journey aside) repeat the same pitch and `/download` CTA. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - **Raw Markdown Backticks (`line 190`):** `` `pf` `` renders visibly in hero lead text — glaring template/generation artifact!
  - **Fixed `.glass-nav` Overlap:** `9px` (`1440`), `13px` (`768`), `29px` (`390`).
  - **Unmasked `390px` Table (`231–244`):** Overflows **`302px` vs `292px` (`+10px`)** without `.edge-scroll-mask`.
  - **Dark Banner `.btn.btn-big` (`304`):** Light `--bg-subtle` fill (`style.css:262`) clashes with `bg-gradient-to-r from-gray-900 to-gray-800`.
- **Mandatory "What to Delete / Cut" List:**
  - **Delete Dark Gradient CTA Banner (`lines 294–308`):** Completely redundant with top Snapshot Card (`206–223`) and `<aside>` (`384–399`), and fixes the clashing `.btn.btn-big` (`304`).
  - **Cut `13` Off-Topic ISP Cards (`lines 341–380` of `312–381`):** Remove `brsk`, `comcast`, `community-fibre`, `o2`, `rogers`, `starlink`, `telstra`, `three`, `toob`, `zen`, `virgin-media`, `smart-tv-tracking-check`, `vpn-renewal-price-checker` (or keep 4 relevant Apple/travel/CLI cards: `gl-inet-travel-router`, `linux-cli-wireguard`, `pfsense-opnsense-router`, `tools/whats-on-my-wifi`).
  - **Delete literal backticks around `` `pf` `` (`line 190`):** Replace with `<code>pf</code>`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Needs Work** | Literal `` `pf` `` backticks in hero (`190`), `9/13/29px` fixed nav overlap, `+10px` table overflow (`231`), and `304` light button on dark banner hurt craft. |
| Perception | 2 | Common Region | **Pass** | Crisp white cards and dark `bg-slate-900` `<pre>` block (`253`) group content clearly. |
| Perception | 3 | Proximity | **Pass** | Clean spacing (`mb-10`) separates Sections 1–3 and FAQ. |
| Perception | 4 | Prägnanz | **Needs Work** | 17 related cards (`312–381`) + 3 `.dmg` CTA containers (`206, 294, 384`) dilute focus. |
| Perception | 5 | Similarity | **Pass** | Primary `.btn-go` consistently points to `/download` (`212, 300, 395`) on this desktop OS page. |
| Perception | 6 | Uniform Connectedness | **Pass** | Clear numbered sections (`1.`, `2.`, `3.`) and `<pre>` checklist (`255–261`). |
| Perception | 7 | Von Restorff Effect | **Needs Work** | Three competing `.btn-go` download boxes (`212, 300, 395`) across the scroll depth. |
| Memory/Dec | 8 | Choice Overload | **Needs Work** | 17 related cards (`312–381`) overwhelm post-FAQ navigation. |
| Memory/Dec | 9 | Chunking | **Pass** | Comparison table (`231–244`) + On-Demand `<pre>` (`255–261`) + 3-item FAQ (`278–292`) chunk cleanly. |
| Memory/Dec | 10 | Cognitive Bias | **Needs Work** | Unverified `1.8+ Gbps` & `940 Mbps @ <3% CPU` (`240–241`) omit `Pending Capture` caveat (`protected-registry.json:2585`). |
| Memory/Dec | 11 | Cognitive Load | **Needs Work** | `9/13` prose blocks `>75ch` (`101ch` max), plus literal `` `pf` `` (`190`) and unexplained `mDNSResponder scoped resolver` (`260`). |
| Memory/Dec | 12 | Flow | **Pass** | macOS desktop visitors clicking `/download` (`212, 395`) receive `SWEEPRVPN.dmg` (`nav.js:612`) smoothly — genuinely OS-aligned! |
| Memory/Dec | 13 | Goal-Gradient Effect | **Needs Work** | Missing `"Step X of 3"` progress cue (`Download .dmg -> Grant Local Network -> Verify utun`). |
| Memory/Dec | 14 | Hick's Law | **Needs Work** | 17 related cards (`312–381`) + 3 `.dmg` CTA boxes create unnecessary exits. |
| Memory/Dec | 15 | Mental Model | **Needs Work** | Section 2 (`249–251`) mixes SWEEPR's own `.dmg` app with `"the signed Apple Mac App Store WireGuard client built on WireGuardKit"` without clearly labeling `WireGuard.app` as third-party. |
| Memory/Dec | 16 | Miller's Law | **Needs Work** | 17 related cards (`312–381`) exceed `5–7` items. |
| Memory/Dec | 17 | Peak-End Rule | **Pass** | `<aside>` (`384–399`) closes strongly with `"Download macOS .dmg"` + `"Identify LAN Devices"` (`/tools/whats-on-my-wifi`). |
| Memory/Dec | 18 | Selective Attention | **Needs Work** | `29px` mobile nav clip (`390px`) and raw `` `pf` `` (`190`) catch the eye immediately above the fold. |
| Memory/Dec | 19 | Serial Position Effect | **Pass** | Top card (`213`) and bottom `<aside>` (`395`) both feature the core macOS `.dmg` action. |
| Memory/Dec | 20 | Working Memory | **Needs Work** | `line 202` mentions `"Local Network permission"` early, without repeating the exact `System Settings` path near Step 2/3. |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | `1. Performance -> 2. On-Demand/DNS -> 3. Leak Check` completes cleanly. |
| System | 22 | Doherty Threshold | **Pass** | Fast static HTML + `speculationrules` (`421–455`). |
| System | 23 | Fitts's Law | **Fail** | `390px`: **`12 <24px`**, **`13 <44px`**; table (`231`) overflows `+10px` (`302 vs 292px`) without `.edge-scroll-mask`. |
| System | 24 | Jakob's Law | **Needs Work** | Fixed `.glass-nav` clips top (`9/13/29px`). |
| System | 25 | Occam's Razor | **Needs Work** | Duplicate dark banner (`294–308`) and 13 unrelated ISP cards (`341–380`). |
| System | 26 | Paradox of Active User | **Pass** | Users scanning to `<pre>` (`255–261`) get immediate On-Demand GUI toggles + `scutil --dns` verification. |
| System | 27 | Pareto Principle | **Pass** | Highlights the exact two Mac travel wins: fanless NEON battery efficiency (`209`) and trusted home SSID exclusion (`257, 286`). |
| System | 28 | Parkinson's Law | **Pass** | Clearly promises `30 Seconds` (`183`) and `under a minute` (`8`). |
| System | 29 | Postel's Law | **Pass** | Supports both SWEEPR Universal `.dmg` (M1–M4 + Intel) and third-party `WireGuardKit` `.conf` (`201, 251`). |
| System | 30 | Tesler's Law | **Pass** | Uses `pricing-config.js` `data-price` spans (`209, 217, 274, 297`) cleanly across currencies. |
| Interaction | 31 | Information Scent | **Pass** | Clear macOS `.dmg` + M1–M4 scent from title (`7`) through `<aside>` (`395`). |
| Interaction | 32 | Visibility of System Status | **Pass** | `scutil --dns` (`260`) and `ifconfig utun4 | grep mtu` (`261`) show exact verification outputs to inspect. |
| Interaction | 33 | Error Prevention | **Pass** | Explicitly warns against double-encapsulation when running WireGuard on a home router + Mac On-Demand (`286`) and preserving Time Machine `.local` SMB (`290`). |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | Strong motivation (`fanless MacBook Air` + `zero Electron`), slightly dulled by missing Gatekeeper/notarization proof & 14-day refund reassurance near CTAs. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery -> Signup/Trial -> Onboarding:* Strong OS fit (`nav.js:612` directly downloads `SWEEPRVPN.dmg` on macOS desktop!), though missing `/order` trial-before-download vs free scanner clarity (does the `.dmg` include the free 30s Wi-Fi scanner without a paid key?).
- **4 SaaS Concepts:**
  1. *Time to Value:* Fast (`~7.6 MB` `.dmg` + `30s` setup), though `Local Network` permission prompt (`202`) needs exact macOS Sequoia/Sonoma path (`System Settings > Privacy & Security > Local Network`).
  2. *Self-Serve to Support Handoffs:* Good AirDrop/iCloud Private Relay/Time Machine FAQ (`281–291`); `/support` in footer (`415`).
  3. *Lifecycle Messaging Alignment:* `pricing-config.js` updates `209, 217, 274, 297`; missing `14-day refund` & `0% renewal hike` microcopy in snapshot (`206–223`).
  4. *Involuntary Churn Prevention:* N/A on static pSEO page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `.glass-nav` overlap `9/13/29px`; `390px` table overflow `302px` vs `292px` (`+10px`) without `.edge-scroll-mask`; `9/13` prose blocks `>75ch` (`101ch` max); `12 <24px`, `13 <44px` tap targets at `390px`.
- **Privacy / Legal Irony Check:**
  - Footer (`404–419`) includes `/privacy`, `/terms`, `/support`, `SWEEPR VPN (UK Sole Trader)`, **omits `/warrant-canary`** (linked in byline `188`). JSON-LD (`33`) lists pre-launch `iOS`.
- **VPN & OS Edge States:**
  - Good OS-awareness for macOS desktop visitors (`nav.js:612` -> `/download/SWEEPRVPN.dmg`), **but** if an iPhone/Windows visitor lands here, `/download` downloads `.mobileconfig` or `.exe` without a macOS-specific note on `/download`. Missing SHA-256 checksum & notarization proof on `.dmg` CTAs (`213, 395`).
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `49c` (`<=60` pass), `<meta>` `137c` (`<=160` pass), `#direct-answer` `46` words (`40–60` pass), `0` `FAQPage`/`HowTo`, `speculationrules` present (`421–455`).
  - Fix raw backticks (`190`), pre-launch `iOS` (`33`), `<html lang="en-GB">` (`2`), stale asset hashes (`39–43`).
  - **Outbound Held `P2-1` Cards (`lines 349, 361`):** Related grid links `/solutions/community-fibre-london-wireguard-cgnat` (`349`) and `/solutions/starlink-satellite-uk-isp-throttling` (`361`) hit held `P2-1 CONSOLIDATE_301` URLs (`protected-registry.json:26`); keep `#203` internal-link balance intact until GSC `indexed > 47/94`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Lead Paragraph (`line 190`) — Fix Raw Backticks
- **Before (`line 190`):** `"Protect your MacBook Air, MacBook Pro, or Mac Studio on public cafe Wi-Fi and home networks with native Apple Silicon efficiency, \`pf\` packet-filter drop protection, and local LAN device scanning."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace literal Markdown `` `pf` `` with proper `<code>pf</code>` HTML, clarify `~7.6 MB` Tauri/native footprint vs bloated Electron apps, and keep outcome-first structure.
  - *Round 2 (Critique):* Verified Competitor Swap Test (`30-second LAN scanner` + `pf` kill-switch + `~7.6 MB` universal `.dmg`).
  - *Round 3 (Refine):* Tightened to active, conversational phrasing (B9).
- **A-Grade Final Iterated Rewrite:**
  `"Shield your MacBook Air, MacBook Pro, or Mac Studio on cafe and hotel Wi-Fi with SWEEPR's ~7.6 MB universal macOS app—combining Apple Silicon WireGuard, <code>pf</code> leak blocking, and 30-second LAN device scanning."`

### Item 2: `#direct-answer` GEO Summary (`line 195`)
- **Before (`line 195`):** `"Run native ARM64 WireGuard on M1 through M4 Macs using either SWEEPR's lightweight macOS client or the WireGuardKit App Store app. Apple Silicon NEON SIMD accelerates ChaCha20-Poly1305 at sub-watt draw without Rosetta translation, while On-Demand SSID exceptions automatically shield your MacBook whenever leaving trusted home Wi-Fi."` (`46` words)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Clarify `"the third-party WireGuardKit Mac App Store app"` vs `"SWEEPR's ~7.6 MB universal macOS package"` so users know SWEEPR's own client is direct `.dmg` while `WireGuardKit` is Apple's official WireGuard client.
  - *Round 2 (Critique):* Verified `44` words (`40–60` CI gate) and unique 5-grams vs cluster siblings.
  - *Round 3 (Refine):* Kept Apple Silicon NEON + On-Demand SSID protection cleanly.
- **A-Grade Final Iterated Rewrite (`44` words):**
  `"Run native ARM64 WireGuard on M1 to M4 Macs via SWEEPR's ~7.6 MB universal macOS package or the third-party WireGuardKit Mac App Store app. Apple Silicon NEON executes ChaCha20-Poly1305 without Rosetta emulation, while On-Demand SSID exceptions automatically protect your MacBook on untrusted public Wi-Fi."`

### Item 3: B7 Local Network & Notarization Microcopy (`lines 202, 213–218, 251`)
- **Before:** `line 202`: `"Grant Local Network permission in macOS Privacy & Security for the 30-second ARP/mDNS Wi-Fi scanner."` | `line 213–218`: `[Download Universal macOS .dmg] [Get 3-Device Pro Plan (£74.99) →]` (no Gatekeeper/notarization or free-scanner vs 14-day refund note).
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add exact macOS Sequoia/Sonoma menu path (`System Settings > Privacy & Security > Local Network`), clarify Apple-notarized `.dmg` trust + free 30s Wi-Fi scanner vs 3-device Pro subscription (`14-day refund`).
  - *Round 2 (Critique):* Disambiguate `WireGuard.app` (`251`) as third-party Mac App Store option.
  - *Round 3 (Refine):* Keep microcopy scannable under 2 lines.
- **A-Grade Final Iterated Rewrite:**
  - *`<dl>` (`202`):* `"When prompted, enable SWEEPR under System Settings → Privacy & Security → Local Network so the free 30-second ARP/mDNS Wi-Fi scanner can inspect LAN devices."`
  - *Snapshot Sub-CTA Microcopy (`after 222`):* `"Apple-notarized Universal .dmg (~7.6 MB, M1–M4 + Intel). Run the 30s Wi-Fi scanner free; Pro VPN covers 3 devices (+ unlimited behind a router) with a 14-day refund."`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` JSON-LD `SoftwareApplication.operatingSystem` includes `iOS` while native iOS App Store build is pre-launch (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `lines 240–241` state `1.8+ Gbps` & `940 Mbps @ <3% CPU` without `Pending Capture` caveat (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` / `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — Cards at `349` (`/solutions/community-fibre-london-wireguard-cgnat`) and `361` (`/solutions/starlink-satellite-uk-isp-throttling`) point to held `P2-1` consolidation URLs; gate their removal on post-freeze `301` rollout and `#203` link-equity verification.
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `#direct-answer` 40–60 words (`44`w rewrite), `<title>` `<=60c`, `<meta>` `<=160c`, `0` `FAQPage`/`HowTo`, `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P0] Fix Literal `` `pf` `` Backticks (`line 190`), `.glass-nav` Overlap (`9/13/29px`), & `390px` Table Overflow (`+10px`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/macos-apple-silicon-vpn.html:178,190,230` & `website/style.css:119`
   - *Fix:* Replace `` `pf` `` with `<code>pf</code>`, fix `.glass-nav` collision, and wrap `table` (`231`) in `<div class="overflow-x-auto edge-scroll-mask">`.
2. **[P0] Remove Pre-Launch `iOS` from JSON-LD (`33`) & Bump Stale Asset Hashes (`39–43`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/macos-apple-silicon-vpn.html:2,33,39-43`
   - *Fix:* Remove `iOS` from `operatingSystem` (`33`), set `<html lang="en-GB">`, bump `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
3. **[P1] Add `Pending Capture` Caveat (`240–241`), Clarify `WireGuardKit` (`195, 251`), & Add Notarization/Refund Microcopy** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/macos-apple-silicon-vpn.html:195,202,212-222,240-241,251`
   - *Fix:* Add `Pending Capture` note under `245`, apply Phase 3B rewrites clarifying third-party `WireGuardKit` vs notarized SWEEPR `.dmg`, exact `System Settings` Local Network path, and 14-day refund.
4. **[P2] Delete Duplicate Dark Banner (`294–308`), Cut 13 Unrelated ISP Cards (`341–380`, Gating `349, 361`), & Cap Prose at `68ch`** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/macos-apple-silicon-vpn.html:294-308,341-380,407-417`
   - *Fix:* Delete dark banner (`294–308`), trim `312–381` from 17 to 4 Apple/CLI/LAN cards (synchronizing `349` `community-fibre` and `361` `starlink` drops with post-GSC-gate `P2-1` + `#203` checks), cap prose at `68ch`, and add `/warrant-canary` to `<footer>`.
