# Page Audit: `solutions--o2-uk-mobile-tethering-uhd-streaming-buffering`

## 1. Header Metadata
- **Slug:** `solutions--o2-uk-mobile-tethering-uhd-streaming-buffering`
- **URL Route:** `/solutions/o2-uk-mobile-tethering-uhd-streaming-buffering`
- **File Path:** `website/solutions/o2-uk-mobile-tethering-uhd-streaming-buffering.html` (`273` lines, `22,758` B, `inline-dark` template)
- **Category:** `landing-seo`
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **C-** | B: **C-** | C: **D** | D: **D+** | E: **C-**
- **Viewport Status (M2 Chrome 158 CDP):**
  - `1440×900`: `overflowPx: -15` (`0px` overflow), `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 112ch` (`median: 78ch`, `3` prose blocks `>75ch`), `minContrast: 5.7:1` (`0` real failures), `tap<24: 2` (`tap<44: 7`), `table: 978/980 (ov:false, mask:false)`.
  - `768×1024`: `overflowPx: -15`, `navHeight: 160.6px` (header wraps to 2 rows), `overlapPx: 0`, `maxCharsPerLine: 81ch` (`median: 77ch`, `3` `>75ch`), `tap<24: 2` (`tap<44: 7`), `table: 711/713 (ov:false, mask:false)`.
  - `390×844`: `overflowPx: 0`, `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 41ch` (`median: 37ch`), `tap<24: 2` (`tap<44: 3`), **REAL MOBILE TABLE OVERFLOW:** `table: 368/350 (ov:true, mask:false)` — overflows parent by `18px` without `.edge-scroll-mask`!
  - **Human-UA / Mobile-UA M2 Bugs:** `nav.js:173-199` injects unstyled `.sweepr-pre-copy` button below `<pre>` (`lines 162, 173`) with duplicate `39×39px` SVGs; `nav.js:652` `#mobileInstallHelperSheet` falls into `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **`<h1>` (`line 140`):** `"Eliminate O2 UK 5G & Mobile Tethering 4K UHD Streaming Buffering & CDN Throttling"` (`81` chars) — shares `21.84%` 5-gram Dice overlap with `three-5g` (`"Eliminate Three 5G Home Broadband UK 4K UHD Streaming Buffering & CDN Throttling"`).
  - **`.card` (`line 159`) & `.cta-strip` (`line 185`):** Generic TLS SNI encryption + pricing wall any WireGuard provider could reuse.
  - **Stronger Specifics:** Identifies `O2 / Virgin Media O2` (`139`), `464XLAT` (`145`), `MTU = 1380` (`175`), and `VMO2/LINX` London peering (`154`).
- **Proof of Work Gaps:**
  - Unverified `P3-3` throughput figures: `"choke single connections down to 1.5–4 Mbps"` while `"standard speed-test apps report 80+ Mbps"` (`line 158`), and `"Capped ~3 Mbps heuristic floor"` (`line 169`) with zero live O2 SIM capture or test date.
- **Mechanism Over Adjectives:** Explains TLS SNI inspection vs UDP ciphertext well (`158–159`), though `"Unthrottled cellular headroom"` (`169`) slightly overstates (if O2 caps total SIM tethering allowance or cell tower congestion, a VPN cannot create headroom).
- **AI Clichés Detected:** `2` em-dashes (`lines 158, 185`), cloned H1 formula (`"Eliminate [ISP] ... 4K UHD Streaming Buffering & CDN Throttling"` matching `three-5g` at `21.84%` overlap), and promo filler `"maximize savings"` (`185`).
- **Cross-Page / Product Truth Inconsistencies (`protected-registry.json`):**
  - **`line 25` JSON-LD `SoftwareApplication`:** Lists `"iOS"` without pre-launch qualifier (`#220/#240`) and legacy `/SWEEPRVPN.exe`.
  - **`line 199` Cross-Cluster Link:** Links to `/setup/apple-tv-tvos-17-wireguard` (held `P2-1 CONSOLIDATE_301` candidate in `protected-registry.json`).
  - **`line 212` `<aside>` Secondary CTA:** `"Flat £6.25/mo Equivalent"` -> `/pricing` hides that `£6.25/mo` requires `£74.99` billed annually (`Hick's Law` / `B7` billing clarity).
  - **`AGENTS.md` Principle 2:** Copy focuses strictly on *CDN SNI bitrate shaping & 464XLAT stalls* (compliant, zero geo-unblock claims).
  - **`line 236` Stale Asset Hash:** `nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)
| Principle | Verdict | Evidence & Line/Selector Notes |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`line 145`, 45w) puts `MTU 1380` + SNI hiding first, but `<h1>` (`line 140`, 81c) stacks `"4K UHD Streaming Buffering & CDN Throttling"` after generic `"Eliminate..."`. |
| **B2. Scannability** | **Needs Work** | `112ch` max prose (`1440px`); `.cta-strip` (`line 185`) packs 4 GBP prices + add-on + refund into 1 paragraph; `<table>` (`167`) overflows `368/350px` at `390px`. |
| **B3. Plain Language for Jargon** | **Fail** | Uses `CDN SNI headers` (`142`), `464XLAT limits` (`145`), `TLS 1.3 bursts` (`169`), and `heuristic bitrate cap` (`152`) without translating them into *"O2 spots video domains and slows video while speed tests still look fast"*. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Stop Carrier Bitrate Throttling"` (`188`) and `"Test O2 Video Shaping →"` (`211`) are strong; `"Flat £6.25/mo Equivalent"` (`212`) is a static price label, not a verb CTA! |
| **B5. Outcomes Over Features** | **Needs Work** | Bento (`lines 152–154`) uses passive noun labels (`Mobile Traffic Policer`, `464XLAT Tethering MTU`) rather than user outcomes (`Keep 4K streams smooth on tethered laptops`). |
| **B6. Progressive Disclosure** | **Pass** | Progresses cleanly from `#direct-answer` -> bento -> SNI explanation -> CLI check -> table -> `.conf`. |
| **B7. Helpful Microcopy at Friction** | **Fail** | `line 163`: `ifconfig | grep -E "mtu|utun"` is **macOS/BSD-only** (`ifconfig` fails on Windows CMD/PowerShell and modern Linux distros lacking `net-tools`, and `utun` doesn't exist on Windows!), leaving Windows laptop tetherers stuck! Also fails to clarify that O2's *total tethering data cap* or RF congestion isn't bypassed by a VPN—only CDN SNI shaping is. |
| **B8. Consistent Voice & Tone** | **Needs Work** | Engineering explanation (`158–159`) clashes with `"maximize savings"` (`185`) promo language. |
| **B9. Conversational "You/Your"** | **Needs Work** | Zero `"you/your"` across `lines 140–191` (`"tethered laptops and tablets"`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `"1380 MTU"` 6 times (`7, 145, 153, 167, 169, 172, 175`) and duplicates `three` (`21.84%` 5-gram cluster peer). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & AI Tells:** `inline-dark` shell with pill badge (`139`), 3-card `.grid-3` (`151–155`), and gradient `.cta-strip` (`59`).
- **Live M2 Visual Defects:**
  - **Mobile Table Overflow (`390×844`):** `<table>` (`167`) measures **`368px` inside `350px` parent** (`overflowsParent: true`, `hasEdgeScrollMask: false`) — the ONLY page in our 9-page batch with real unmasked mobile table overflow!
  - Human-UA `<pre>` dual-SVG `39×39px` copy button (`nav.js:173-199`) on `lines 162, 173`.
  - Mobile human-UA `#mobileInstallHelperSheet` (`nav.js:652`) renders `position: static` below `<footer>`.
  - `768px` header wraps to `160.6px`; `1440px` prose reaches `112ch`. Footer (`232`) has stray `|` and omits `/terms` and `/warrant-canary`.

### What to Delete / Cut
1. **Cut unverified `P3-3` throughput figures (`"1.5–4 Mbps"`, `"80+ Mbps"` at `line 158`, `"~3 Mbps heuristic floor"` at `line 169`)** — replace with observable symptom (`4K streams drop to 480p while speed-test tools run full speed`).
2. **Cut macOS-only `ifconfig | grep -E "mtu|utun"` (`line 163`)** — replace with Windows `netsh` + macOS `ifconfig` clearly labeled, or SWEEPR `/tools/isp-throttling-test` link.
3. **Cut promo filler `"maximize savings"` & duplicated 4-tier pricing (`line 185`)**, and fix `"Flat £6.25/mo Equivalent"` non-verb button (`line 212`).
4. **Cut stray `|` (`line 232`) & un-qualified `iOS` JSON-LD (`line 25`)**, and replace held P2-1 link `/setup/apple-tv-tvos-17-wireguard` (`line 199`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology
| Category | Law | Status | Page-Specific Evidence |
|---|---|---|---|
| **Perception (7)** | 1. Aesthetic-Usability Effect | **Fail** | Mobile `368px/350px` table overflow (`167`) + broken dual-SVG `<pre>` copy button (`nav.js:173-199` on `162, 173`) visibly break layout/UI polish. |
| | 2. Common Region | **Pass** | `.card` (`158`), `.cta-strip` (`183`), and `<aside>` (`203`) clearly separate sections. |
| | 3. Proximity | **Needs Work** | `768px` header wraps to `160.6px`. |
| | 4. Prägnanz | **Needs Work** | `.cta-strip` (`183`) and `<aside>` (`203`) compete closely above footer. |
| | 5. Similarity | **Needs Work** | Mixed link hues (`#34d399` in `#direct-answer` vs `#38bdf8` in `<ul>`). |
| | 6. Uniform Connectedness | **Pass** | `.grid-3` (`151–155`) stat cards share uniform borders. |
| | 7. Von Restorff | **Needs Work** | Multiple emerald `.btn` links (`111, 188, 211`) + `Install Now` (`134`) dilute single focal CTA. |
| **Memory & Decision (14)** | 8. Choice Overload | **Needs Work** | `line 185` stacks 4 prices + add-on + 2 buttons (`188–189`) before 4 cross-links (`196`) and 2 `<aside>` buttons (`211–212`). |
| | 9. Chunking | **Needs Work** | `line 185` unchunked 42-word pricing paragraph. |
| | 10. Cognitive Bias | **Pass** | Calling out the `"speed-test apps fast, video buffering"` contrast (`158`) aligns with user experience. |
| | 11. Cognitive Load | **Needs Work** | `112ch` prose (`1440px`) + `464XLAT / SNI / utun` jargon (`142, 145, 163`) + macOS-only CLI. |
| | 12. Flow | **Needs Work** | Nav `"Free 30s Wi-Fi Scanner"` (`107`) goes to `/download` instead of `/tools/whats-on-my-wifi`. |
| | 13. Goal-Gradient | **Pass** | Logical sequence from shaping cause -> speed probe -> table -> `.conf`. |
| | 14. Hick's Law | **Needs Work** | Competing actions across `.cta-strip` (`188–189`) and `<aside>` (`211–212`). |
| | 15. Mental Model | **Needs Work** | Needs honest distinction: VPN hides **what** you stream (CDN SNI shaping), not your SIM's monthly tethering data cap or mast congestion (`169`). |
| | 16. Miller's Law | **Pass** | 3 bento cards (`151–155`), 3 table rows (`169`), 5 nav links (`107–111`). |
| | 17. Peak-End Rule | **Needs Work** | `<aside>` (`212`) shows `£6.25/mo Equivalent` without stating `£74.99/yr` upfront; mobile human UA hits static `#mobileInstallHelperSheet`. |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`143`) and `<table>` (`167`) draw attention immediately. |
| | 19. Serial Position | **Needs Work** | `<h1>` (`140`) starts with generic `"Eliminate O2 UK..."` cloned from `three-5g`. |
| | 20. Working Memory | **Needs Work** | User tracks `MTU 1380` + `Keepalive 20` + `ifconfig` across blocks. |
| | 21. Zeigarnik Effect | **Pass** | `"Test O2 Video Shaping →"` (`211`) creates an immediate diagnostic hook. |
| **System (9)** | 22. Doherty Threshold | **Pass** | `22.8 KB` static HTML loads rapidly. |
| | 23. Fitts's Law | **Fail** | `390px`: `2` targets `<24px` (`tap44: 3` — `141` byline `22px`, `147` `#direct-answer` link `18px`). `768/1440px`: `7` targets `<44px`. |
| | 24. Jakob's Law | **Fail** | Nav `"Free 30s Wi-Fi Scanner"` (`107`) links to `/download`; footer omits `/terms`; `390px` table (`167`) overflows `368/350px` without scroll affordance mask. |
| | 25. Occam's Razor | **Needs Work** | Redundant `.cta-strip` (`183`) and `<aside>` (`203`). |
| | 26. Paradox of Active User | **Fail** | Windows tetherers copying `ifconfig | grep -E "mtu|utun"` (`163`) hit immediate command failure. |
| | 27. Pareto Principle | **Pass** | Prioritizes `MTU 1380` + SNI encryption (`145`). |
| | 28. Parkinson's Law | **Needs Work** | `112ch` prose and wordy `.cta-strip` (`185`) slow scan time. |
| | 29. Postel's Law | **Fail** | Accepts only macOS/BSD `ifconfig`/`utun` (`163`) for a Windows-primary (~723 KB `.exe`) audience! |
| | 30. Tesler's Law | **Needs Work** | Leaves users unaware that the Windows/Android app applies `1380` MTU automatically when selected. |
| **Interaction (4)** | 31. Information Scent | **Fail** | `line 107` (`/download` as Scanner), `line 199` (P2-1 `/setup/apple-tv-*`), and `line 212` (`"Flat £6.25/mo Equivalent"` non-verb label) break scent. |
| | 32. Visibility of System Status | **Fail** | Human-UA `<pre>` copy button (`nav.js:173-199`) renders both copy and checkmark SVGs (`39×39px`) at once. |
| | 33. Error Prevention | **Needs Work** | Missing Windows `netsh` alternative (`163`) and missing caveat about O2 SIM tethering allowances (`169`). |
| | 34. Fogg Behavior Model | **Needs Work** | Strong streaming-buffering trigger, undermined by broken mobile table (`368/350`), macOS-only CLI, and non-verb price button (`212`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle:** **Discovery** has high intra-cluster overlap (`21.84%` vs `three-5g`), needing differentiated O2 tethering copy; **Signup/Trial** (`line 212` `"Flat £6.25/mo Equivalent"`) should pair with `"See Annual Plan (£74.99/yr)"` for transparent upfront billing.
- **4 SaaS Concepts:**
  - *Time to Value:* Slowed for Windows laptop tetherers by macOS/BSD-only `ifconfig | grep -E "mtu|utun"` (`line 163`) and lack of auto-applied `MTU 1380` guidance in the Windows client.
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`line 230`) and `<aside>` links `/tools/isp-throttling-test` (`line 211`), **but** provides no Windows `netsh` fallback (`line 163`) and omits an explicit boundary note explaining that WireGuard stops CDN SNI shaping—not O2's SIM monthly tethering data cap or mast congestion (`line 169`).
  - *Lifecycle Messaging Alignment:* Matches canonical GBP prices & 3-device limit (`line 185`), except `iOS` JSON-LD (`line 25`) and `<aside>` (`line 212`) `"Flat £6.25/mo Equivalent"` masking annual billing (`£74.99/yr`).
  - *Involuntary Churn Prevention:* `.cta-strip` (`line 185`) states `£1.99 month one (£12.49 standard)` and `"14-day refund policy"`, **but** omits `0% Year-2 renewal hike` and `1-click cancellation` reassurance, `<aside>` (`line 212`) promotes `"Flat £6.25/mo Equivalent"` without stating `£74.99/yr` upfront, and O2 SIM data-cap exhaustion (`line 169`) without expectation-setting invites avoidable post-purchase refund churn.
- **Responsiveness (`1440/768/390`):** **REAL `390px` table overflow (`368px` vs `350px` parent, `withoutMaskCount: 1`)** at `line 167`; `112ch` prose (`1440px`); `160.6px` wrapped header (`768px`); static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony & Compliance:** `G-7D28EEMNXX` disclosed (`90–96`), `SWEEPR VPN (UK Sole Trader)` accurate (`98, 141, 219`), **missing `/terms` in `<footer>` (`220–234`)**. Ad-policy safe (`AGENTS.md` Principle 2: CDN SNI bitrate shaping only, zero geo-unblock claims).
- **CWV / SEO / WCAG 2.2 AA & CI Gate:** Title `53c`, Desc `150c`, `#direct-answer` `45w` (`40–60`), `0` `FAQPage`/`HowTo`, `21.84%` 5-gram overlap vs `three-5g` (`<30%` pass, must keep `<30%` in rewrites!). `2` `<24px` mobile tap targets (`141, 147`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<h1>` + `.lead` (`lines 140, 142`)
- **Before:**
  - `H1 (line 140)`: `"Eliminate O2 UK 5G & Mobile Tethering 4K UHD Streaming Buffering & CDN Throttling"` (`81c`)
  - `.lead (line 142)`: `"O2 UK cellular contracts and tethered mobile hotspots inspect outbound CDN SNI headers during evening commuter hours, throttling adaptive media streams to low bitrates even when 5G signal bars read full."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Differentiate H1 phrasing sharply from `three-5g` (`21.84%` overlap) and translate `CDN SNI headers` into plain language (`B3`).
  - *Round 2 (Critique — Pillar A, B1, B9, CI Overlap):* Use active `"you/your"` voice and keep O2-specific tethering context.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `H1`: `"Stop 4K Buffering on O2 UK Mobile Hotspots & Tethering"` (`54` chars)
  - `.lead`: `"When your laptop tethers to an O2 4G or 5G phone, carrier middleboxes can spot video hostnames in your connection handshake and slow adaptive streams—even while standard speed tests still look fast."`

### Item 2: `#direct-answer` (`line 145`, `40–60` words)
- **Before (`45` words):** `"Routing O2 4G and 5G hotspot traffic through SWEEPR VPN (lon01.wg.sweeprvpn.com, MTU 1380, 10.64.0.1 DNS) hides CDN hostnames inside ChaCha20 UDP payloads so carrier video policers cannot throttle adaptive streams. Lowering MTU beneath 464XLAT limits eliminates silent TLS stalls across three tethered laptops and tablets."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Keep `40–60` words (`47w`), diverge phrasing from `three-5g`, and replace `"eliminates"` with clear mechanism (`avoids 464XLAT packet stalls`).
  - *Round 2 (Critique — Pillar A, B3, CI Gate):* Confirm `43` words and exact technical truth (`lon01.wg.sweeprvpn.com`, `MTU 1380`, `10.64.0.1`, `3 devices`).
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`43` words):** `"Send O2 UK hotspot traffic over SWEEPR VPN (lon01.wg.sweeprvpn.com, MTU 1380, 10.64.0.1 DNS) to wrap video hostnames inside encrypted ChaCha20 packets. Keeping frames at 1380 bytes fits beneath O2's 464XLAT cellular limit, preventing silent TLS playback stalls across three tethered laptops or tablets."`

### Item 3: Diagnostic `<pre>` (`lines 162–164`) + Table (`line 169`)
- **Before:**
  - `lines 162–164`: `# Check tethered interface MTU and CDN header visibility / ifconfig | grep -E "mtu|utun" / curl -sI https://speed.cloudflare.com/__down?bytes=1000000`
  - `line 169`: `"Sustained High-Bitrate Pull | Capped ~3 Mbps heuristic floor | Unthrottled cellular headroom"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add Windows `netsh` command before macOS `ifconfig` (`B7`, `Postel's Law`); cut unverified `"~3 Mbps"` (`P3-3`) and tighten table headers so width fits `<=350px` on mobile (`368/350px` fix!).
  - *Round 2 (Critique — Pillar A, C, Mobile Table):* Verify shorter table column labels (`Metric | Raw O2 Hotspot | 1380B Tunnel`) prevent `368px` overflow at `390px`.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `lines 162–164`:
    `# Windows CMD: inspect tethered Wi-Fi/USB interface MTU`
    `netsh interface ipv4 show subinterfaces`
    `# macOS Terminal: ifconfig | grep -E "mtu|utun"`
  - `lines 168–169`:
    Headers: `Condition | Raw O2 Hotspot | 1380B Tunnel`
    Row 1: `"Video CDN Shaping | Visible SNI throttled down | Encrypted UDP hides CDN host"`

### Item 4: `.cta-strip` (`line 185`) + `<aside>` CTA (`line 212`)
- **Before:**
  - `line 185`: `"Try £1.99 month one (£12.49 standard), choose £48.99 every six months (35% saved), or maximize savings at £74.99 yearly (50% cut) plus optional +£14.99/yr LAN Radar & Smart-TV Shield — valid on 3 devices with a 14-day refund policy."`
  - `line 212`: `"Flat £6.25/mo Equivalent"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut `"maximize savings"` and pricing wall (`185`), and turn `"Flat £6.25/mo Equivalent"` (`212`) into a verb CTA with honest annual billing clarity.
  - *Round 2 (Critique — B2, B4, B7):* Confirm `£1.99` intro / `£74.99/yr` annual / `14-day refund` remain accurate.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 185`: `"Stop O2 hotspot video buffering from £1.99 for Month 1 (renews £12.49/mo) or £74.99/yr (50% off, 0% renewal hike) across 3 tethered devices. Backed by a 14-day refund."`
  - `line 212`: `"See Annual Plan (£74.99/yr)"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: CRM_220_240_IOS_PRELAUNCH]` — `line 25` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier.
- `[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — `lines 158, 169` cite unverified `"1.5–4 Mbps"`, `"80+ Mbps"`, and `"~3 Mbps heuristic floor"`.
- `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — `line 199` cross-links to `/setup/apple-tv-tvos-17-wireguard` (held `P2-1 CONSOLIDATE_301` candidate).
- `[TRIBUNAL_CANDIDATE: CI_GATE_5GRAM_UNDER_30]` — `21.84%` 5-gram overlap vs `three-5g`; Phase 3B rewrites intentionally diverge phrasing to lower cluster overlap well below `30%`.

---

## 9. Actionable Fixes
1. **[P1] Fix `390px` Mobile Table Overflow (`368px` vs `350px`)** (`Effort: Low`, `Impact: High`) — `website/solutions/o2-uk-mobile-tethering-uhd-streaming-buffering.html:167-170`: Wrap `<table>` in `.edge-scroll-mask` and shorten column headers (`Condition | Raw O2 Hotspot | 1380B Tunnel`).
2. **[P1] Fix `inline-dark` `<pre>` dual-SVG copy button & static `#mobileInstallHelperSheet`** (`Effort: Low`, `Impact: High`) — `lines 26-82, 236` & `website/nav.js:173-199,652`: Style `.sweepr-pre-copy` & `#mobileInstallHelperSheet`, bump `nav.js?v=91af9eb5`.
3. **[P1] Fix Nav `"Free 30s Wi-Fi Scanner"` scent & `<aside>` non-verb CTA** (`Effort: Low`, `Impact: High`) — `lines 107, 199, 212`: Point `107` to `/tools/whats-on-my-wifi`, swap `/setup/apple-tv-tvos-17-wireguard` (`199`) for `/setup/gl-inet-travel-router`, and update `212` to `"See Annual Plan (£74.99/yr)"`.
4. **[P1] Add Windows `netsh` before `ifconfig`, cap prose at `68ch`, fix `<24px` taps & `768px` nav wrap** (`Effort: Low`, `Impact: Med`) — `lines 35, 58, 60, 141, 147, 162–164`: Enlarge mobile links to `>=44px` and fix OS mismatch.
5. **[P2] Apply Phase 3B rewrites, purge unverified `Mbps` stats, qualify `iOS` JSON-LD (`line 25`), & fix footer** (`Effort: Low`, `Impact: Med`) — `lines 25, 140, 142, 145, 158, 169, 185, 220–234`: Remove stray `|` (`232`) and add `/terms` + `/warrant-canary`.
