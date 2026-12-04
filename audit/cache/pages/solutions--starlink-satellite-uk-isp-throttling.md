# Page Audit: `solutions--starlink-satellite-uk-isp-throttling`

## 1. Header Metadata
- **Slug:** `solutions--starlink-satellite-uk-isp-throttling`
- **URL Route:** `/solutions/starlink-satellite-uk-isp-throttling`
- **File Path:** `website/solutions/starlink-satellite-uk-isp-throttling.html` (`273` lines, `22,946` B, `inline-dark` template — **P2-1 Held `CONSOLIDATE_301` Candidate**)
- **Category:** `landing-seo`
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **D+** | B: **C-** | C: **D+** | D: **C-** | E: **D+**
- **Viewport Status (M2 Chrome 158 CDP):**
  - `1440×900`: `overflowPx: -15` (`0px` overflow), `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 122ch` (`median: 85ch`, `4` prose blocks `>75ch`), `minContrast: 5.7:1` (`0` real failures), `tap<24: 2` (`tap<44: 7`), `table: 978/980 (ov:false, mask:false)`.
  - `768×1024`: `overflowPx: -15`, `navHeight: 160.6px` (header wraps to 2 rows), `overlapPx: 0`, `maxCharsPerLine: 92ch` (`median: 85ch`, `5` `>75ch`), `tap<24: 2` (`tap<44: 7`), `table: 711/713 (ov:false, mask:false)`.
  - `390×844`: `overflowPx: 0`, `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 41ch` (`median: 38ch`), `tap<24: 2` (`tap<44: 3`), `table: 348/350 (ov:false, mask:false)`.
  - **Human-UA / Mobile-UA M2 Bugs:** `nav.js:173-199` injects unstyled `.sweepr-pre-copy` button below `<pre>` (`lines 161, 173`) with duplicate `39×39px` visible SVGs; `nav.js:652` `#mobileInstallHelperSheet` falls into `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Stronger Specifics:** Mentions Starlink `AS14593`, 15-second LEO beam handoffs, Dishy CGNAT, and `Starlink Router Gen 2/3 Bypass Mode` (`138, 141, 151`), which passes Swap Test on topic framing.
  - **Credibility Contradiction:** `<meta description>` (`lines 7, 13, 21`) claims `"Copy our tested 1400 MTU WireGuard config"`, **directly contradicting `sweeprvpn-master-seo-audit.html:2765`**, which explicitly flags this page as `"D- | 0 impr | 0 backlinks | unverified Starlink trace -> CONSOLIDATE_301"`!
- **Proof of Work Gaps:**
  - Zero real Dishy `mtr -c 60` log output (`line 162` only prints a command to run, not captured data), zero latency distribution chart across 15s beam handoffs, and `"Key-authenticated zero-reset UDP"` (`line 169`) overstates (if the Dishy loses sky line-of-sight or drops a satellite beam entirely, packets still stall).
- **Mechanism Over Adjectives:** Explains TCP congestion control misreading beam-switch jitter as packet loss (`157`) reasonably well, though claiming WireGuard `"buffers socket identity"` (`158`) is slightly imprecise—WireGuard *decouples session identity from source IP* via roaming keys; it does not buffer lost RF packets.
- **AI Clichés Detected:** `2` em-dashes (`lines 141, 185`), redundant `"30s Wi-Fi scan"` tail in `<meta>` (`7, 13, 21`).
- **Cross-Page / Product Truth Inconsistencies (`protected-registry.json`):**
  - **`[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]`:** Listed in `protected-registry.json:26` & `sweeprvpn-master-seo-audit.html:2765` for `301` consolidation into `/solutions` once GSC `indexed > 47/94` unless a real Starlink Dishy RTT trace is captured.
  - **`line 175` `MTU = 1400`:** Non-standard vs `protected-registry.json` three presets (`1420/1412/1380`); needs explicit label as a custom Starlink framing setting.
  - **`line 25` JSON-LD `SoftwareApplication`:** Lists `"iOS"` without pre-launch qualifier (`#220/#240`) and legacy `/SWEEPRVPN.exe`.
  - **`line 236` Stale Asset Hash:** `nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)
| Principle | Verdict | Evidence & Line/Selector Notes |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`line 144`, 47w) puts `MTU = 1400` + `15s` keepalive first, while `<h1>` (`line 139`, 82c) uses generic `"How to Stop ... Speed Throttling & DPI Traffic Shaping"`. |
| **B2. Scannability** | **Needs Work** | `122ch` max prose (`1440px`); `.cta-strip` (`line 185`) compresses 4 prices + add-on + refund into 1 dense paragraph. |
| **B3. Plain Language for Jargon** | **Needs Work** | `TCP slow-start penalties` (`141`), `buffers socket identity` (`158`), and `Dishy CGNAT Flow` (`168`) assume deep networking literacy without plain-English explanation. |
| **B4. Action-Oriented Labels** | **Pass** | `"Stabilize Starlink Terminals"` (`188`), `"Setup OpenWrt Router"` (`189`), `"Measure Starlink Jitter →"` (`211`) are strong verb-driven labels. |
| **B5. Outcomes Over Features** | **Needs Work** | Bento (`lines 151–153`) uses engineering labels (`Satellite Ground Hops`, `Micro-Switch Mitigation`, `Ground-Station PoP`) instead of user outcomes. |
| **B6. Progressive Disclosure** | **Pass** | Flows cleanly from `#direct-answer` -> bento -> beam-handoff mechanics -> `mtr` check -> table -> `.conf`. |
| **B7. Helpful Microcopy at Friction** | **Fail** | **Two key hardware/OS friction gaps:** (1) `line 151` & `line 169` recommend `Bypass Mode` + `OpenWrt / UniFi gateway` without warning **Starlink Gen 2** owners that the Gen 2 router has **no Ethernet port** and requires Starlink's proprietary **Ethernet Adapter** (£25–£40) before connecting OpenWrt/UniFi/GL.iNet (whereas Gen 3 has two RJ45 LAN ports built in!); (2) `lines 162–164` (`mtr -n -c 60` and `ip -4 addr show dev eth0`) are **Linux-only** commands (`ip` and `eth0` don't exist on Windows or macOS!). |
| **B8. Consistent Voice & Tone** | **Needs Work** | Sharp satellite/networking tone clashes with promo-heavy `.cta-strip` (`185`). |
| **B9. Conversational "You/Your"** | **Needs Work** | Only one `"your terminal"` (`158`); `lines 139–157` remain third-person (`"routes subscribers..."`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `"1400 MTU"` 6 times (`7, 144, 152, 172, 175, 206`) and `"15-second"` 5 times (`141, 144, 152, 156, 169`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & AI Tells:** `inline-dark` shell with pill badge (`138`), 3-card `.grid-3` (`150–154`), and gradient `.cta-strip` (`59`).
- **Live M2 Visual Defects:**
  - Human-UA `<pre>` dual-SVG `39×39px` copy button (`nav.js:173-199`) on `lines 161, 173`.
  - Mobile human-UA `#mobileInstallHelperSheet` (`nav.js:652`) drops to `position: static` below `<footer>`.
  - `122ch` max prose (`1440px`); `768px` header wraps to `160.6px`; `<table>` (`167`) lacks `.edge-scroll-mask`.
  - Footer (`232`) has stray `|` and omits `/terms` and `/warrant-canary`.

### What to Delete / Cut
1. **Flag route for `P2-1` consolidation (`301` -> `/solutions`) post-GSC gate (`>47/94` indexed)** unless real Dishy `mtr` trace data is added (`sweeprvpn-master-seo-audit.html:2765`).
2. **Cut unverified `"tested"` claim (`lines 7, 13, 21`: `"Copy our tested 1400 MTU WireGuard config"`)** (`P3-3` honesty guardrail).
3. **Cut Linux-only `ip -4 addr show dev eth0` & `mtr` (`lines 162–164`)** unless paired with Windows/macOS equivalents (`pathping` / `/tools/isp-throttling-test`).
4. **Cut inaccurate `"buffers socket identity"` (`line 158`) and `"zero-reset"` (`line 169`)** — replace with accurate peer-key session preservation across ground-station CGNAT changes.
5. **Cut duplicated pricing prose (`line 185`), stray footer `|` (`line 232`), and un-qualified `iOS` JSON-LD (`line 25`)**.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology
| Category | Law | Status | Page-Specific Evidence |
|---|---|---|---|
| **Perception (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Unstyled dual-SVG `<pre>` copy button (`nav.js:173-199` on `161, 173`) weakens visual quality. |
| | 2. Common Region | **Pass** | `.card` (`157`), `#direct-answer` (`143`), `.cta-strip` (`183`), `<aside>` (`203`) cleanly separate groups. |
| | 3. Proximity | **Needs Work** | `768px` nav wraps to `160.6px`. |
| | 4. Prägnanz | **Needs Work** | `.cta-strip` (`183`) and `<aside>` (`203`) stack competing CTA banners. |
| | 5. Similarity | **Needs Work** | Link colors mix `#34d399` (`#direct-answer`) and `#38bdf8` (`<ul>` and `<footer>`). |
| | 6. Uniform Connectedness | **Pass** | `.grid-3` (`150–154`) stat cards share uniform borders. |
| | 7. Von Restorff | **Needs Work** | Three emerald `.btn` actions (`110, 188, 211`) + `Install Now` (`134`) compete for primary focus. |
| **Memory & Decision (14)** | 8. Choice Overload | **Needs Work** | `line 185` stacks 4 prices + add-on + 2 links (`188–189`) before 4 manuals (`196`) and 2 `<aside>` CTAs (`211–212`). |
| | 9. Chunking | **Needs Work** | `line 185` dense pricing block; Gen 2 vs Gen 3 bypass requirements aren't chunked cleanly. |
| | 10. Cognitive Bias | **Needs Work** | Calling an unverified config `"our tested 1400 MTU"` (`lines 7, 13, 21`) risks backfiring if Starlink power-users inspect the page and spot zero captured `mtr` evidence. |
| | 11. Cognitive Load | **Needs Work** | `122ch` prose (`1440px`) + Linux-only CLI (`162–164`) + missing Gen 2 Ethernet Adapter caveat (`151, 169`). |
| | 12. Flow | **Needs Work** | Nav `"Free 30s Wi-Fi Scanner"` (`107`) links to `/download` instead of `/tools/whats-on-my-wifi`. |
| | 13. Goal-Gradient | **Pass** | Logical sequence from 15s beam switch -> `mtr` check -> `.conf` -> OpenWrt/GL.iNet setup. |
| | 14. Hick's Law | **Needs Work** | Multiple router setup destinations (`/setup/openwrt-wireguard-router` at `189`, `/setup/ubiquiti-unifi-dream-machine-wireguard` at `199`, `/setup/gl-inet-travel-router` at `212`). |
| | 15. Mental Model | **Fail** | Overstates `"buffers socket identity"` (`158`) and misses the critical Starlink hardware mental model: **Starlink Gen 2 routers have no RJ45 LAN port**—Bypass Mode requires Starlink's Ethernet Adapter before connecting OpenWrt/UniFi/GL.iNet (`151, 169`). |
| | 16. Miller's Law | **Pass** | 3 bento cards (`150–154`), 3 table rows (`169`), 5 nav links (`107–111`). |
| | 17. Peak-End Rule | **Needs Work** | Ends with static `#mobileInstallHelperSheet` (`nav.js:652`) on mobile human UA and footer missing `/terms` (`219–234`). |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`143`) and `<pre>` (`173`) highlight the config clearly. |
| | 19. Serial Position | **Needs Work** | `<h1>` (`139`, 82c) opens with generic `"How to Stop Starlink LEO..."` and mentions DPI shaping even though Starlink primarily suffers CGNAT + beam-handoff jitter, not commercial DPI throttling! |
| | 20. Working Memory | **Needs Work** | Reader tracks `MTU 1400`, `15s` keepalive, Gen 2/3 Bypass Mode, and `mtr` separately. |
| | 21. Zeigarnik Effect | **Pass** | `"Measure Starlink Jitter →"` (`211`) prompts immediate browser RTT sampling. |
| **System (9)** | 22. Doherty Threshold | **Pass** | `22.9 KB` static HTML renders immediately. |
| | 23. Fitts's Law | **Fail** | `390px`: `2` targets `<24px` (`tap44: 3` — `140` byline `22px`, `146` `#direct-answer` link `18px`). `768/1440px`: `7` targets `<44px`. |
| | 24. Jakob's Law | **Fail** | Nav `"Free 30s Wi-Fi Scanner"` (`107`) links to `/download`; footer omits `/terms`. |
| | 25. Occam's Razor | **Needs Work** | Page itself is a P2-1 consolidation candidate into `/solutions`; duplicate `.cta-strip` (`183`) and `<aside>` (`203`). |
| | 26. Paradox of Active User | **Fail** | Windows/macOS Starlink users copying `mtr` or `ip -4 addr show dev eth0` (`162–164`) hit immediate command-not-found errors. |
| | 27. Pareto Principle | **Pass** | Correctly isolates `Keepalive 15` + Bypass Mode router setup as the primary Starlink levers. |
| | 28. Parkinson's Law | **Needs Work** | `122ch` prose and wordy pricing block (`185`) slow scan time. |
| | 29. Postel's Law | **Fail** | Diagnostic `<pre>` (`162–164`) assumes Linux `eth0`/`mtr` only; ignores Windows (`pathping`/`tracert`) and macOS. |
| | 30. Tesler's Law | **Needs Work** | Leaves `MTU = 1400` (`175`) unexplained relative to standard `1420/1380` presets and hides Gen 2 Ethernet Adapter hardware step. |
| **Interaction (4)** | 31. Information Scent | **Fail** | `line 107` (`/download` labeled as Scanner) and `lines 7, 13, 21` (`"Copy our tested 1400 MTU"` without real test logs) hurt scent/trust. |
| | 32. Visibility of System Status | **Fail** | Human-UA `<pre>` copy button (`nav.js:173-199`) displays both copy and checkmark SVGs (`39×39px`) simultaneously. |
| | 33. Error Prevention | **Fail** | Fails to warn Gen 2 Dishy owners that enabling Bypass Mode *without* the Starlink Ethernet Adapter + external router disables local Wi-Fi until a factory reset! |
| | 34. Fogg Behavior Model | **Needs Work** | Unverified `"tested"` claim + Linux-only CLI + missing Gen 2 Bypass warning reduce trust and ability. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle:** **Discovery** (`0` GSC impressions, `0` backlinks) is flagged `D-` for `P2-1` consolidation into `/solutions` post-gate; **Onboarding** creates severe hardware risk if Gen 2 Starlink users enable Bypass Mode without an Ethernet Adapter (`151, 169`).
- **4 SaaS Concepts:**
  - *Time to Value:* Harmed by Linux-only `mtr`/`ip -4 addr show dev eth0` CLI (`lines 162–164`) and `Bypass Mode` ambiguity for non-Linux Starlink dish owners (`lines 151, 169`).
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`line 230`) and `<aside>` links `/tools/isp-throttling-test` (`line 211`) + `/setup/gl-inet-travel-router` (`line 212`), **but** lacks a pre-flight handoff warning **Starlink Gen 2** owners that enabling Bypass Mode (`lines 151, 169`) without Starlink's proprietary Ethernet Adapter disables local Wi-Fi until a factory reset, and omits Windows `pathping` equivalents (`lines 162–164`).
  - *Lifecycle Messaging Alignment:* Matches canonical GBP prices & 3-device limit (`line 185`), except `iOS` JSON-LD (`line 25`) and unverified `"tested 1400 MTU"` meta claim (`lines 7, 13, 21`).
  - *Involuntary Churn Prevention:* `.cta-strip` (`line 185`) states `£1.99 month one (£12.49 regular monthly)` and `"14-day refund commitment"`, **but** omits `0% Year-2 renewal price-lock` and `1-click cancellation` reassurance; moreover, overclaiming `"tested 1400 MTU"` (`line 7`) and `"zero-reset UDP"` (`line 169`) without acknowledging physical Dishy sky-obstruction/satellite-gap dropouts risks immediate early refund churn.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, `122ch` max prose (`1440px`), `160.6px` wrapped header (`768px`), missing `.edge-scroll-mask` (`167`), static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony & Compliance:** `G-7D28EEMNXX` disclosed (`90–96`), `SWEEPR VPN (UK Sole Trader)` accurate (`98, 140, 219`), **missing `/terms` in `<footer>` (`220–234`)**. Ad-policy safe (`AGENTS.md` Principle 2).
- **CWV / SEO / WCAG 2.2 AA & CI Gate:** Title `52c`, Desc `156c`, `#direct-answer` `47w` (`40–60`), `0` `FAQPage`/`HowTo`. `2` `<24px` mobile tap targets (`140, 146`). **Outbound Held `P2-1` Link (`line 198`):** Cross-Cluster Engineering Manuals links directly to `/solutions/t-mobile-5g-home-internet-remote-dev-ssh` (`line 198`), a held `P2-1 CONSOLIDATE_301` candidate (`protected-registry.json:26`), requiring `#203` link-mesh review post-gate alongside Starlink's own `P2-1` disposition.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<meta description>` + `<h1>` + `.lead` (`lines 7, 139, 141`)
- **Before:**
  - `Meta (line 7)`: `"Stop Starlink LEO satellite (AS14593) speed throttling & DPI shaping. Copy our tested 1400 MTU WireGuard config with London 10Gbps routing & 30s Wi-Fi scan."` (`156c`)
  - `H1 (line 139)`: `"How to Stop Starlink LEO Satellite Internet Speed Throttling & DPI Traffic Shaping"` (`82c`)
  - `.lead (line 141)`: `"Low-earth-orbit Starlink terminals swap overhead satellites roughly every 15 seconds while routing subscribers behind strict CGNAT ground stations—triggering brief micro-dropouts and conservative TCP slow-start penalties without session encapsulation."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove unverified `"tested"` claim (`lines 7, 13, 21`), shorten H1 around Starlink 15s satellite handoffs & CGNAT (which is what Starlink actually exhibits), and rewrite `.lead` in `"you/your"` voice.
  - *Round 2 (Critique — Pillar A, B1, B9, P3-3):* Verify `meta` stays `<=160c` (`134c`) and keeps `AS14593`, `15s`, `CGNAT`, `MTU 1400`.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `Meta`: `"Stabilize Starlink (AS14593) 15-second satellite handoffs and CGNAT NAT state with a custom 1400-MTU WireGuard config via London Docklands."` (`135` chars)
  - `H1`: `"Stabilize Starlink 15-Second Handovers & CGNAT Drops"` (`52` chars)
  - `.lead`: `"Your Starlink dish hands off between overhead satellites roughly every 15 seconds behind strict CGNAT ground stations—triggering brief stalls that force standard TCP apps to slow down repeatedly."`

### Item 2: `#direct-answer` (`line 144`, `40–60` words)
- **Before (`47` words):** `"Running SWEEPR VPN (lon01.wg.sweeprvpn.com) at MTU = 1400 with PersistentKeepalive = 15 stabilizes Starlink CGNAT mappings across 15-second LEO satellite beam handovers. ChaCha20 encapsulation hides bulk transfer signatures from edge policers while 10.64.0.1 secures encrypted DNS lookups across three simultaneous devices and compatible home routers without buffering."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut absolute `"without buffering"` claim (`satellite sky obstructions still affect RF`), explain `1400 MTU` is a custom Starlink override, and stay within `40–60` words.
  - *Round 2 (Critique — Pillar A, B3, CI Gate 40–60w):* Confirm `40` words (`40–60`) and exact technical truth (`lon01.wg.sweeprvpn.com`, `10.64.0.1`, `3 devices`).
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`40` words):** `"Connecting SWEEPR VPN (lon01.wg.sweeprvpn.com) with custom MTU = 1400 and PersistentKeepalive = 15 holds Starlink AS14593 CGNAT NAT mappings steady across 15-second beam handoffs. Peer-key authentication preserves active sockets while 10.64.0.1 secures private DNS across three devices and bypassed routers."`

### Item 3: `.card` (`line 158`) + Diagnostic `<pre>` (`lines 161–164`) + Table (`line 169`)
- **Before:**
  - `line 158`: `"Encapsulating traffic into UDP WireGuard buffers socket identity across ground-station shifts..."`
  - `lines 161–164`: `# Observe beam-handover variance toward closest ground station PoP / mtr -n -c 60 lon01.wg.sweeprvpn.com / # Check Starlink WAN IPv4 CGNAT prefix / ip -4 addr show dev eth0`
  - `line 169`: `"15-Second Satellite Handoff | Visible stalls in VoIP/SSH | Key-authenticated zero-reset UDP"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix `"buffers socket identity"` -> `"decouples session identity from WAN IP shifts"`, add Windows `pathping` before Linux `mtr`/`ip` (`B7`), and soften `"zero-reset"` (`169`).
  - *Round 2 (Critique — Pillar A, B7, Error Prevention):* Add explicit Starlink Gen 2 Ethernet Adapter Bypass Mode warning right next to router integration (`169`).
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 158`: `"WireGuard decouples your tunnel session from Starlink CGNAT IP shifts using cryptographic peer keys, reducing mid-transfer TCP resets and replacing Dishy default DNS with private 10.64.0.1 lookups."`
  - `lines 161–164`:
    `# Windows CMD: measure 15s beam-switch packet loss to London PoP`
    `pathping -n lon01.wg.sweeprvpn.com`
    `# Linux CLI equivalent: mtr -n -c 60 lon01.wg.sweeprvpn.com`
  - `line 169`:
    `"15-Second Satellite Handoff | Source IP/NAT change resets sockets | Key-authenticated session persists"`
    `"Bypass Router Integration | Standard Starlink Wi-Fi DNS | OpenWrt/UniFi (Gen 2 needs Ethernet Adapter)"`

### Item 4: `.cta-strip` (`line 185`)
- **Before (`line 185`):** `"Flexible entry begins at £1.99 month one (£12.49 regular monthly), six months runs £48.99 (35% cheaper), and yearly membership is £74.99/yr (50% cut) with optional +£14.99/yr LAN Radar & Smart-TV ACR defense — valid across 3 devices with a 14-day refund commitment."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Trim redundant 4-tier pricing wall (`B2`, `Hick's Law`) while keeping canonical Month-1 intro (`£1.99` -> `£12.49/mo`), Annual (`£74.99/yr`, 50% off), 3 devices + router, and 14-day refund.
  - *Round 2 (Critique — B2, B9, Pillar D):* Use active `"you/your"` voice.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`line 185`):** `"Stabilize your Starlink connection from £1.99 for Month 1 (renews £12.49/mo) or lock £74.99/yr (50% off, 0% renewal hike) across 3 devices + bypassed router. Backed by a 14-day refund."`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` — `protected-registry.json:26` & `sweeprvpn-master-seo-audit.html:2765`: Held `CONSOLIDATE_301` -> `/solutions` (`0` GSC impr, `0` backlinks, unverified Starlink trace; locked until GSC `indexed > 47/94`).
- `[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` / `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — `line 198` links out to `/solutions/t-mobile-5g-home-internet-remote-dev-ssh`, a held `P2-1 CONSOLIDATE_301` target (`protected-registry.json:26`); if Starlink remains live post-gate, swapping or pruning `line 198` must respect `#203` internal link-equity invariants.
- `[TRIBUNAL_CANDIDATE: CRM_220_240_IOS_PRELAUNCH]` — `line 25` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier.
- `[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — `lines 7, 13, 21` claim `"Copy our tested 1400 MTU WireGuard config"` while real Dishy trace remains Pending Capture (`ACT#313`).
- `[TRIBUNAL_CANDIDATE: CI_GATE_DIRECT_ANSWER_40_60]` — `#direct-answer` rewrite (`40w`) stays strictly within `40–60` words.

---

## 9. Actionable Fixes
1. **[P2-Held] Execute P2-1 `301` Redirect to `/solutions` Post-Gate (Unless Real Dishy `mtr` Trace Captured)** (`Effort: Low`, `Impact: High`) — `protected-registry.json:26` & `website/server.mjs`: Consolidate after GSC `indexed > 47/94` or capture real Starlink `mtr` proof per `ACT#313`.
2. **[P1] Fix `inline-dark` `<pre>` dual-SVG copy button & static `#mobileInstallHelperSheet`** (`Effort: Low`, `Impact: High`) — `lines 26-82, 236` & `website/nav.js:173-199,652`: Style `.sweepr-pre-copy` & `#mobileInstallHelperSheet`, bump `nav.js?v=91af9eb5`.
3. **[P1] Remove Unverified `"tested"` Meta Claim & Add Starlink Gen 2 Ethernet Adapter Bypass Warning** (`Effort: Low`, `Impact: High`) — `lines 7, 13, 21, 151, 169`: Prevent Gen 2 Starlink users from locking out local Wi-Fi in Bypass Mode without the adapter.
4. **[P1] Fix Nav `"Free 30s Wi-Fi Scanner"` Scent, Windows `pathping` CLI Fallback, `122ch` Prose, `<24px` Taps, & Table Mask** (`Effort: Low`, `Impact: Med`) — `lines 35, 58, 60, 107, 140, 146, 162–164, 167`: Point `107` to `/tools/whats-on-my-wifi`, cap prose at `68ch`, wrap `<table>` in `.edge-scroll-mask`, enlarge mobile links `>=44px`, fix `768px` nav wrap.
5. **[P2] Apply Phase 3B rewrites, qualify `iOS` JSON-LD (`line 25`), swap/prune held `P2-1` link (`line 198`), & fix footer** (`Effort: Low`, `Impact: Med`) — `lines 25, 139, 141, 144, 158, 185, 198, 220–234`: If Starlink is retained post-gate, swap `line 198` (`/solutions/t-mobile-5g-home-internet-remote-dev-ssh`) to its canonical target or an active WireGuard guide, remove stray `|` (`232`), and add `/terms` + `/warrant-canary`.
