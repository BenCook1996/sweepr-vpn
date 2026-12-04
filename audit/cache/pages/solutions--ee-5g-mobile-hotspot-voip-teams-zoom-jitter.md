# Page Audit: `solutions--ee-5g-mobile-hotspot-voip-teams-zoom-jitter`

## 1. Header Metadata
- **Slug:** `solutions--ee-5g-mobile-hotspot-voip-teams-zoom-jitter`
- **URL Route:** `/solutions/ee-5g-mobile-hotspot-voip-teams-zoom-jitter`
- **File Path:** `website/solutions/ee-5g-mobile-hotspot-voip-teams-zoom-jitter.html` (`272` lines, `22,828` B, `inline-dark` template)
- **Category:** `landing-seo`
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **C-** | B: **C-** | C: **D+** | D: **C** | E: **C-**
- **Viewport Status (M2 Chrome 158 CDP):**
  - `1440×900`: `overflowPx: -15` (`0px` overflow), `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 126ch` (`median: 93ch`, `4` prose blocks `>75ch`), `minContrast: 5.7:1` (`0` real failures), `tap<24: 2` (`tap<44: 7`), `table: 978/980 (ov:false, mask:false)`.
  - `768×1024`: `overflowPx: -15`, `navHeight: 160.6px` (header `.nav-links` wraps to 2 rows), `overlapPx: 0`, `maxCharsPerLine: 93ch` (`median: 84ch`, `4` `>75ch`), `tap<24: 2` (`tap<44: 7`), `table: 711/713 (ov:false, mask:false)`.
  - `390×844`: `overflowPx: 0`, `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 39ch` (`median: 37ch`), `tap<24: 2` (`tap<44: 3`), `table: 348/350 (ov:false, mask:false)`.
  - **Human-UA / Mobile-UA M2 Bugs:** `nav.js:173-199` injects unstyled `.sweepr-pre-copy` button below both `<pre>` blocks (`lines 161, 172`) with duplicate `39×39px` visible SVGs (`style.css` absent); `nav.js:652` `#mobileInstallHelperSheet` lacks Tailwind and falls into `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Headline (`line 139`):** `"How to Fix Microsoft Teams, Zoom & VoIP Jitter on EE 5G & Home Router UK Using Low-Latency WireGuard"` (`100` chars) follows an identical pSEO formula to `brsk`, `nhs`, and `toob` (`How to Fix Microsoft Teams, Zoom & VoIP Jitter on ... Using Low-Latency WireGuard`); swapping Mullvad or Proton into the suffix changes zero meaning.
  - **`.cta-strip` (`lines 184–188`):** `"Try on the move for £1.99 first month..."` reads like an unadorned pricing dump that any commodity VPN could paste.
  - **Stronger Specifics:** `.lead` (`line 141`) and `.card` (`lines 157–158`) earn genuine specificity by naming EE `AS12576`, `464XLAT (CLAT/PLAT)`, 46-byte encapsulation overhead, and `MTU = 1380` (`line 174`).
- **Proof of Work Gaps:**
  - Table (`line 168`) claims `"Drops Teams audio 4–12s"` vs `"Zero interruption (roaming key)"`, `"Consistent 30fps bitrate"`, and `"NAT64 eviction every 35s"` with zero test hardware, signal band (`n78`/`n28`), or sample methodology (`P3-3` unverified stats).
  - No live `/api/proof/live-stats` latency widget or downloadable `.conf` / packet-capture trace.
- **Mechanism Over Adjectives:** Good explanation of `1460-byte` TCP segments overflowing EE's 46-byte CLAT shim without ICMP Feedback (`line 157`) and WireGuard's peer-key roaming (`line 158`), but undercut by `"Seamless mast swap"` (`line 153`) and `"Zero interruption"` (`line 168`, physically impossible during a hard RF dead-zone).
- **AI Clichés Detected:**
  - **`"Seamless"`** at `line 153`: `"Seamless mast swap via Key Exchange"`.
  - Keyword-stuffed `"Using Low-Latency WireGuard"` title suffix (`line 139`).
- **Cross-Page / Product Truth Inconsistencies (`protected-registry.json`):**
  - **`line 25` JSON-LD `SoftwareApplication`:** Lists `"iOS"` in `operatingSystem` without pre-launch qualifier (`#220/#240` rule: Apple App Store is `PRE-LAUNCH / NOT YET LIVE`). Also sets `downloadUrl` to legacy `"https://sweeprvpn.com/SWEEPRVPN.exe"`.
  - **`line 211` `<aside>` Secondary CTA:** `"Install Mobile / Win App"` -> `/download` implies native iOS/mobile parity without noting iOS is Safari Web App + `.conf` QR only.
  - **`line 188` `.cta-strip` Secondary CTA:** Links to `/public-wifi` (held `P2-1 CONSOLIDATE_301` candidate in `protected-registry.json`).
  - **`line 235` Stale Asset Hash:** `nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)
| Principle | Verdict | Evidence & Line/Selector Notes |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`line 144`) front-loads `MTU = 1380` & `PersistentKeepalive = 15`, but `<h1>` (`line 139`, 100c) buries the primary outcome behind generic `"How to Fix..."` boilerplate. |
| **B2. Scannability** | **Needs Work** | Desktop max prose reaches `126ch` (`median 93ch`, `4` blocks `>75ch`). `.cta-strip` (`line 184`) packs 5 prices + device limit + refund into a dense 46-word paragraph. |
| **B3. Plain Language for Jargon** | **Fail** | Drops `464XLAT (CLAT/PLAT)` (`line 141`), `WebRTC DTLS` (`line 141`), `CLAT shim` (`line 157`), and `NAT64 eviction` (`line 168`) without a one-sentence plain-English translation for remote workers tethering a work laptop to an iPhone/Android phone. |
| **B4. Action-Oriented Labels** | **Needs Work** | Nav `"Pricing (£1.99 Trial)"` (`line 107`) and drawer `"Install Now"` (`line 133`) are generic; `"Fix EE 5G Tethering Calls"` (`line 187`) is good, whereas `"Install Mobile / Win App"` (`line 211`) is vague on OS. |
| **B5. Outcomes Over Features** | **Needs Work** | Bento (`lines 151–153`) leads with stack labels (`EE AS12576 IPv6 + NAT64`) rather than call stability outcomes; `.card` (`line 158`) focuses on socket mechanics before call clarity. |
| **B6. Progressive Disclosure** | **Pass** | Moves cleanly from `#direct-answer` (`144`) -> bento (`150`) -> explanation (`157`) -> diagnostic CLI (`161`) -> table (`166`) -> `.conf` (`172`). |
| **B7. Helpful Microcopy at Friction** | **Fail** | `lines 162–163` (`netsh interface ipv4 show subinterfaces` & `ping -f -l 1352 1.1.1.1`) are **Windows-only** commands (`-f -l` fails on macOS/Linux) with zero OS label or fallback (`ping -D -s 1352` on macOS). Also omits iPhone Personal Hotspot `"Maximize Compatibility"` vs 5G hotspot caveat and doesn't note iOS WireGuard uses `.conf` QR import rather than an App Store SWEEPR app. |
| **B8. Consistent Voice & Tone** | **Needs Work** | Sharp engineering tone in `.card` (`lines 157–158`) collides with promo-heavy `"Try on the move for £1.99..."` (`line 184`). |
| **B9. Conversational "You/Your"** | **Needs Work** | Entire article (`lines 139–180`) uses third-person passive/abstract framing (`"Laptops tethered..."`, `"Whenever macOS or Windows..."`) with zero `"you/your"` until `.cta-strip` (`line 184`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `MTU = 1380` 6 times (`lines 7, 139/141, 144, 152, 167, 174, 205, 207`) and pricing/device counts across nav (`line 107`), `#direct-answer` (`line 144`), and `.cta-strip` (`line 184`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & AI Tells:**
  - `inline-dark` palette (`#070b14` + `#0f172a` + `#10b981` + `#38bdf8`) uses a `rounded-full` pill badge (`line 138`), an even 3-card `.grid-3` bento (`lines 150–154`), and a `linear-gradient` `.cta-strip` (`line 59`).
  - **Tufte Data-Ink Ratio:** Low on the comparison table (`line 168`) where `"Consistent 30fps bitrate"` and `"Zero interruption"` act as qualitative marketing cells rather than measured traces.
- **Live M2 Visual Defects:**
  - Under human UA, `nav.js:173-199` injects an unstyled native `<button class="copy-spring-btn sweepr-pre-copy">` below both `<pre>` blocks (`lines 161, 172`), rendering **both** `.icon-copy` and `.icon-check` SVGs simultaneously (`39×39px` each).
  - Under mobile human UA, `#mobileInstallHelperSheet` (`nav.js:652`) falls into `position: static` below `<footer>` (`line 217`).
  - At `768×1024`, `.nav-links` wraps to `160.6px` height; at `1440×900`, prose spans `126ch` (`line 58` `.lead` allows `840px`, `.card` has no `max-width`).
  - `<table>` (`line 166`) lacks `.edge-scroll-mask` (`withoutMaskCount: 1`).
  - Footer (`line 231`) has a stray `|` before Google Preferred Sources and omits `/terms` and `/warrant-canary`.

### What to Delete / Cut
1. **Cut `"Using Low-Latency WireGuard"` tail from `<h1>` (`line 139`)** — trims 100-char H1 to crisp outcome-first headline.
2. **Delete `"Seamless mast swap via Key Exchange"` (`line 153`)** — removes AI cliché `"Seamless"` and replaces with factual key-authenticated socket survival.
3. **Cut unverified `"4–12s"` / `"Zero interruption"` / `"Consistent 30fps bitrate"` / `"every 35s"` claims (`line 168`)** — unverified `P3-3` numbers hurt credibility; replace with mechanism behaviour (`Session rebinds on peer key` vs `Source IP/NAT change drops socket`).
4. **Cut duplicated 4-tier pricing wall in `.cta-strip` (`line 184`)** — nav (`107`) and `/pricing` carry the full matrix; keep 1 clear anchor + intro offer line.
5. **Cut stray `|` formatting artifact in `<footer>` (`line 231`)** and remove `iOS` from un-qualified JSON-LD `operatingSystem` (`line 25`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology
| Category | Law | Status | Page-Specific Evidence |
|---|---|---|---|
| **Perception (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Broken dual-SVG `<pre>` copy button (`nav.js:173-199` on `lines 161, 172`) degrades perceived engineering quality. |
| | 2. Common Region | **Pass** | `.card` (`157`), `#direct-answer` (`142`), `.cta-strip` (`182`), and `<aside>` (`202`) clearly bound related blocks. |
| | 3. Proximity | **Needs Work** | Nav links wrap into two uneven rows at `768px` (`navHeight: 160.6px`), weakening header grouping. |
| | 4. Prägnanz | **Needs Work** | Both `.cta-strip` (`182`) and `<aside>` (`202`) act as competing high-contrast CTA cards within 20 lines of each other. |
| | 5. Similarity | **Needs Work** | In-page links in `.card` vs `#direct-answer` vs `<ul>` (`195–200`) vs footer (`219–232`) mix inline color overrides (`#34d399` vs `var(--accent2)` `#38bdf8`). |
| | 6. Uniform Connectedness | **Pass** | `.grid-3` stat boxes (`150–154`) share uniform `#0f172a` + `1px solid #1e293b` borders. |
| | 7. Von Restorff | **Needs Work** | Three emerald `.btn` CTAs (`line 110` nav, `line 187` `.cta-strip`, `line 210` `<aside>`) plus `Install Now` (`133`) compete for single primary focus. |
| **Memory & Decision (14)** | 8. Choice Overload | **Needs Work** | `.cta-strip` (`184`) presents 4 pricing options + add-on + 2 buttons simultaneously before `<aside>` adds 2 more CTAs (`210–211`). |
| | 9. Chunking | **Needs Work** | `line 184` unchunked 46-word run-on sentence listing all GBP plans inline. |
| | 10. Cognitive Bias | **Pass** | Anchor pricing (`£74.99` 50% off vs `£12.49` monthly) and 14-day refund reduce loss aversion (`line 184`). |
| | 11. Cognitive Load | **Fail** | `126ch` desktop prose (`1440px`) + unexplained `464XLAT/CLAT/PLAT/DTLS/TURN` jargon (`141, 157, 168`) + Windows-only CLI (`162–163`) spike extraneous load. |
| | 12. Flow | **Needs Work** | Clicking `"Free 30s Wi-Fi Scanner"` (`line 106`) routes to `/download` instead of `/tools/whats-on-my-wifi`, breaking diagnostic flow. |
| | 13. Goal-Gradient | **Pass** | Numbered diagnostic -> table -> `.conf` progression guides users toward working tunnel setup. |
| | 14. Hick's Law | **Needs Work** | `4` cross-cluster links (`195–200`) + `2` `.cta-strip` buttons (`187–188`) + `2` `<aside>` buttons (`210–211`) split next-step decisions. |
| | 15. Mental Model | **Fail** | Doesn't clarify that a tethered laptop runs WireGuard locally (or via travel router), while EE phone hotspot settings don't natively run `.conf` without Android/Windows/macOS client (`lines 141, 211`). |
| | 16. Miller's Law | **Pass** | Top nav has 5 links (`106–110`); bento has 3 cards (`150–154`); table has 3 rows (`168`). |
| | 17. Peak-End Rule | **Needs Work** | Page ends on `<aside>` (`202–214`) + sparse footer missing `/terms` (`217–234`) and broken static `#mobileInstallHelperSheet` (`nav.js:652`) on mobile. |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`142`) and `.cta-strip` (`182`) draw the eye cleanly on dark `#070b14` canvas. |
| | 19. Serial Position | **Needs Work** | Key user outcome (`keep Teams/Zoom calls stable`) is buried mid-H1 (`line 139`) after generic `"How to Fix..."`. |
| | 20. Working Memory | **Needs Work** | Forces readers to remember `MTU 1380` + `Keepalive 15` + `10.64.0.1` + `lon01.wg.sweeprvpn.com` across sections without a 1-click `.conf` download or clean copy button. |
| | 21. Zeigarnik Effect | **Pass** | Diagnostic prompt (`lines 146, 210`) creates open loop to test current EE hotspot jitter. |
| **System (9)** | 22. Doherty Threshold | **Pass** | Lightweight `22.8 KB` single-file HTML (`0` Tailwind/CSS blocking roundtrips) renders instantaneously. |
| | 23. Fitts's Law | **Fail** | `390px`: `2` non-prose targets `<24px` (`tap44: 3`), including `/warrant-canary` (`277.3×22px` at `line 140`) and `#direct-answer` test link (`283.5×18px` at `line 146`). `768/1440px`: `7` targets `<44px` (`nav` links `24.7px` high). |
| | 24. Jakob's Law | **Fail** | Nav link labeled `"Free 30s Wi-Fi Scanner"` (`line 106`) unexpectedly goes to `/download` instead of `/tools/whats-on-my-wifi`; footer omits expected `/terms` link (`219–233`). |
| | 25. Occam's Razor | **Needs Work** | Redundant `.cta-strip` (`182`) and `<aside>` (`202`) duplicate download/tool actions. |
| | 26. Paradox of Active User | **Needs Work** | Active users jump straight to `<pre>` (`161, 172`), hitting Windows-only `netsh` (`162`) and a broken dual-SVG copy button (`nav.js:173-199`). |
| | 27. Pareto Principle | **Pass** | Correctly prioritizes the `80%` EE tethering fix (`MTU 1380` + `Keepalive 15`) inside `#direct-answer` (`144`). |
| | 28. Parkinson's Law | **Needs Work** | Dense `126ch` text and multi-tier prose (`184`) slow scan-to-action time. |
| | 29. Postel's Law | **Needs Work** | Offers only Windows `netsh` / `ping -f -l` (`162–163`) without accommodating macOS (`ping -D -s 1352`) or Linux (`ping -M do -s 1352`) readers. |
| | 30. Tesler's Law | **Needs Work** | Pushes manual `.conf` parameter assembly onto non-technical Teams/Zoom callers instead of noting the Windows/Android client applies `MTU 1380` or linking a direct `.conf` guide. |
| **Interaction (4)** | 31. Information Scent | **Fail** | `line 106` `"Free 30s Wi-Fi Scanner"` -> `/download` is broken scent; `line 188` -> `/public-wifi` (P2-1 consolidation target); `line 211` `"Install Mobile / Win App"` -> `/download` hides iOS pre-launch status. |
| | 32. Visibility of System Status | **Fail** | Human-UA `<pre>` copy button (`nav.js:173-199`) shows both copy and check icons simultaneously (`39×39px`), breaking feedback state. |
| | 33. Error Prevention | **Needs Work** | Fails to warn macOS users that `ping -f -l 1352` (`line 163`) errors out, or warn iOS users that native App Store client isn't live yet. |
| | 34. Fogg Behavior Model | **Needs Work** | Motivation is high (broken Teams calls), but Ability drops when `netsh` fails on Mac, copy button looks broken, and iOS path isn't clear. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle:** Strong **Discovery & Evaluation** (`/tools/isp-throttling-test` & `/tools/leak-test` bridges at `lines 146, 210`), but **Signup/Trial** suffers from missing `pricing-config.js` (GBP-only hardcoded at `lines 107, 184`) and **Onboarding/Activation** lacks explicit Windows/Android client vs `.conf` QR handoff (`line 211`).
- **4 SaaS Concepts:**
  - *Time to Value:* High if user downloads Windows/Android client (`~723 KB`), degraded if user tries manual `.conf` on macOS/iOS without guidance.
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`line 229`), but no contextual troubleshooting link if EE carrier NAT still drops TURN UDP.
  - *Lifecycle Messaging Alignment:* Aligns `£1.99` intro / `£74.99/yr` flat pricing (`line 184`) and `3 devices` (`line 144`), though `line 211` drifts from iOS pre-launch truth.
  - *Involuntary Churn Prevention:* N/A on TOFU landing page (handled in portal/emails).
- **Responsiveness (`1440/768/390`):** Zero horizontal overflow (`0/-15/-15`), but `126ch` max prose (`1440px`), `160.6px` wrapped header (`768px`), missing `.edge-scroll-mask` on `<table>` (`line 166`), and static `#mobileInstallHelperSheet` (`nav.js:652`) under mobile human UA.
- **Privacy / Legal Irony & Compliance:** Discloses `G-7D28EEMNXX` (`lines 90–96`) and `SWEEPR VPN (UK Sole Trader)` (`lines 98, 140, 218`), **but `<footer>` (`lines 219–233`) omits `/terms`**. Ad-policy safe (`AGENTS.md` Principle 2: strictly Teams/Zoom/VoIP jitter framing, zero geo-unblock claims).
- **OS-Aware / Edge States:** `lines 162–163` assume Windows `netsh`/`ping -f -l` while `.card` (`line 157`) explicitly mentions `macOS or Windows`.
- **CWV / SEO / WCAG 2.2 AA & CI Gate:** Title `51c` (`<=60`), Desc `146c` (`<=160`), `#direct-answer` `50w` (`40–60`), `0` `FAQPage`/`HowTo`, `15.29%` 5-gram overlap vs `three-5g` (`<30%`). WCAG 2.2 Target Size fails on `2` `<24px` mobile links (`lines 140, 146`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<h1>` + Hero `.lead` (`lines 139, 141`)
- **Before:**
  - `H1 (line 139)`: `"How to Fix Microsoft Teams, Zoom & VoIP Jitter on EE 5G & Home Router UK Using Low-Latency WireGuard"` (`100` chars)
  - `.lead (line 141)`: `"Laptops tethered to EE 5G smartphones or Hub routers run behind IPv6-only cellular cores translated via 464XLAT (CLAT/PLAT). Without reducing MTU to 1380 bytes, large WebRTC DTLS and SIP packets silently drop between mast handovers."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Shorten H1 to front-load the Teams/Zoom outcome; translate `464XLAT` into plain English (`"EE's IPv6-to-IPv4 mobile translation"`).
  - *Round 2 (Critique — Pillar A, B1, B3, B9):* First draft still used passive `"Laptops tethered..."` (`B9`). Rewrote in direct `"you/your"` voice and kept technical nouns (`EE AS12576`, `MTU 1380`) so Swap Test stays pinned to EE.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `H1`: `"Stop Microsoft Teams & Zoom Dropouts on EE 5G Hotspots"` (`53` chars)
  - `.lead`: `"When you tether a laptop to an EE 5G phone or router, EE's IPv6 mobile translation (464XLAT) shrinks your safe packet limit. Unless your tunnel caps frames at 1380 bytes, screen-share and voice packets silently drop between masts."`

### Item 2: `#direct-answer` (`line 144`, must stay `40–60` words)
- **Before (`50` words):** `"Clamping WireGuard to MTU = 1380 with PersistentKeepalive = 15 over SWEEPR VPN (lon01.wg.sweeprvpn.com) prevents silent 464XLAT packet drops when tethering Microsoft Teams or Zoom over EE 5G. Cryptographic roaming keys maintain uninterrupted audio across mast handovers while 10.64.0.1 secures private DNS queries across three devices and compatible travel routers."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace `"uninterrupted audio"` (overclaim during dead zones) with honest key-roaming socket recovery, and add plain-English framing.
  - *Round 2 (Critique — Pillar A, B3, CI Gate 40–60w):* Verify word count stays between 40–60 words (`45` words) and retains `1380`, `15s`, `lon01.wg.sweeprvpn.com`, `10.64.0.1`, `3 devices`.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`45` words):** `"Set your WireGuard tunnel to MTU = 1380 and PersistentKeepalive = 15 on SWEEPR VPN (lon01.wg.sweeprvpn.com) to stop EE 5G tethering packet drops during Teams and Zoom calls. Peer-key roaming recovers sessions after mast handoffs while 10.64.0.1 encrypts DNS across three devices and travel routers."`

### Item 3: `.grid-3` Bento Card #3 & Table Benchmark Row (`lines 153, 168`)
- **Before:**
  - `line 153`: `"Roaming Resilience"` -> `"Seamless mast swap via Key Exchange"`
  - `line 168`: `"5G Mast Handover Dropout | Drops Teams audio 4–12s | Zero interruption (roaming key)"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut `"Seamless"` (`Pillar A`) and `"Zero interruption"` / unverified `"4–12s"` (`P3-3`).
  - *Round 2 (Critique — Pillar A, B3, B5):* Ensure outcome-first clarity without claiming magic zero-lag across RF tunnels/dead zones.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 153`: `"Mast Handoff Recovery"` -> `"Call stays bound by peer key, not changing 5G IP"`
  - `line 168`: `"5G Mast Tower Switch | Source IP change drops Teams socket | Session re-binds via cryptographic peer key"`

### Item 4: Diagnostic Microcopy (`lines 161–163`) + `.cta-strip` (`line 184`)
- **Before:**
  - `lines 161–163`: `# Verify 464XLAT interface limit on tethered laptop / netsh interface ipv4 show subinterfaces / ping -f -l 1352 1.1.1.1`
  - `line 184`: `"Try on the move for £1.99 first month (£12.49 regular monthly), lock in 6 months at £48.99 (35% lower), or pick our £74.99 annual tier (50% discount) — adding Wi-Fi Radar intrusion checks is +£14.99/yr across up to 3 laptops/phones under a 14-day refund promise."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add OS labels to `<pre>` (`Windows PowerShell/CMD` vs `macOS Terminal`) and trim `.cta-strip` pricing overload (`B2`, `B7`, `Hick's Law`).
  - *Round 2 (Critique — B7, B10, Pillar D):* Keep canonical pricing anchors (`£1.99` Month 1 -> `£12.49/mo`, or `£74.99/yr` Save 50%) and 14-day refund without repeating the full `/pricing` table.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `lines 161–163`:
    `# Windows CMD/PowerShell: check hotspot MTU (no fragmentation below 1380B)`
    `netsh interface ipv4 show subinterfaces`
    `ping -f -l 1352 1.1.1.1`
    `# macOS Terminal equivalent: ping -D -s 1352 1.1.1.1`
  - `line 184`: `"Stabilize your EE 5G Teams calls from £1.99 for Month 1 (renews £12.49/mo) or lock £74.99/yr (50% off, 0% renewal hike) across 3 devices + router. Backed by a 14-day refund guarantee."`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: CRM_220_240_IOS_PRELAUNCH]` — `line 25` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier; `line 211` `"Install Mobile / Win App"` -> `/download` omits iOS App Store pre-launch disclosure.
- `[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — `line 168` cites unverified `"Drops Teams audio 4–12s"`, `"Consistent 30fps bitrate"`, and `"NAT64 eviction every 35s"` without hardware/test trace.
- `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — `line 188` links to `/public-wifi` (held `P2-1 CONSOLIDATE_301` candidate in `protected-registry.json`).
- `[TRIBUNAL_CANDIDATE: CI_GATE_DIRECT_ANSWER_40_60]` — `#direct-answer` (`line 144`) rewrite must remain `40–60` words (`49w` above) and keep `<30%` 5-gram overlap vs `three-5g` (`15.29%`).

---

## 9. Actionable Fixes
1. **[P1] Fix `inline-dark` `<pre>` copy button & static `#mobileInstallHelperSheet`** (`Effort: Low`, `Impact: High`) — `website/solutions/ee-5g-mobile-hotspot-voip-teams-zoom-jitter.html:26-82,235` & `website/nav.js:173-199,652`: Add minimal CSS for `.sweepr-pre-copy` (hiding `.icon-check` until `.is-copied`) and `#mobileInstallHelperSheet` fixed bottom positioning, and bump `nav.js?v=91af9eb5`.
2. **[P1] Fix broken Information Scent on top nav & `<aside>`** (`Effort: Low`, `Impact: High`) — `lines 106, 188, 211`: Point `"Free 30s Wi-Fi Scanner"` (`line 106`) to `/tools/whats-on-my-wifi`, replace `/public-wifi` (`line 188`) with `/guides/public-hotel-airport-wifi-security`, and clarify `"Get Windows / Android App (iOS via .conf QR)"` at `line 211`.
3. **[P1] Fix mobile `<24px` WCAG 2.2 Target Size links & `768px` nav wrap** (`Effort: Low`, `Impact: Med`) — `lines 35, 140, 146`: Give `#eeat-author-byline a` (`line 140`) and `#direct-answer a` (`line 146`) `display:inline-flex; align-items:center; min-height:44px;` (or `py-2` padding) and tighten `.nav-links` gap/padding at `768px` so header doesn't wrap to `160.6px`.
4. **[P1] Enforce `65–72ch` prose measure & wrap `<table>` in `.edge-scroll-mask`** (`Effort: Low`, `Impact: Med`) — `lines 58, 60, 61, 166`: Constrain `.lead` and `.card p` to `max-width: 68ch` (`126ch` -> `<=68ch`), wrap `<table>` (`166`) in `.edge-scroll-mask`, and remove `iOS` from un-qualified JSON-LD `operatingSystem` (`line 25`).
5. **[P2] Apply Phase 3B copy rewrites, remove `"Seamless"` & unverified stats, and fix footer** (`Effort: Low`, `Impact: Med`) — `lines 139, 141, 144, 153, 161–163, 168, 184, 219–233`: Deploy approved rewrites, add macOS `ping -D -s 1352` fallback, remove stray `|` (`line 231`), and add `/terms` + `/warrant-canary` to `<footer>`.
