# Page Audit: `solutions--zen-internet-uk-isp-throttling`

## 1. Header Metadata
- **Slug:** `solutions--zen-internet-uk-isp-throttling`
- **URL Route:** `/solutions/zen-internet-uk-isp-throttling`
- **File Path:** `website/solutions/zen-internet-uk-isp-throttling.html` (`272` lines, `22,685` bytes)
- **Category:** `landing-seo` (`/solutions/*` ISP / PPPoE & Wholesale Transit pSEO spoke)
- **Template Architecture:** Custom inline-styled `#070b14` markup (`inline-dark` build); skips external `tailwind.min.css`, `style.css`, and `pricing-config.js`, and pins stale `nav.js?v=e9ff01fc` vs current `91af9eb5`.
- **Overall Grade:** **D+** (*Visibly AI-Generated / High Friction* — **brand-credibility mismatch** accusing unthrottled UK ISP Zen Internet (`AS13037`) of `"evening speed throttling"` & `"DPI traffic shaping"` in `<title>`/`<meta>`/`<h1>` (`lines 6–7, 139`) while body prose (`line 141`) rightly pivots to `PPPoE 1412 MTU limits`, `wholesale Openreach peering jitter`, and `DNS privacy`; **literal markdown backticks** `` (`uk-lon`) `` in HTML `<p>` (`line 158`); misses `FRITZ!Box 7530 AX` native FRITZ!OS 7.50+ WireGuard import Proof of Work; Linux-only `ping -M do`/`traceroute` (`lines 162–163`); and `inline-dark` `<pre>` dual-SVG + `#mobileInstallHelperSheet` + `/download` nav bugs)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D+**
  - **Pillar B (Content Quality & UX Writing):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **Desktop pass/fail (`1440×900`, `HTTP 200`):** Zero X-overflow (`-15px` on `1425px` scrollWidth), `0px` sticky-header collision (`77px`), and `5.7:1` minimum text contrast pass—yet `4/6` paragraphs exceed `75ch` (`112ch` peak, `93ch` median), `7/28` UI controls fall below `44px` (`2` below `24px`), and the PPPoE table sits at `978/980px` (`withoutMaskCount: 1`).
  - **Tablet pass/fail (`768×1024`, `HTTP 200`):** Width stays `753px` (`-15px` delta, `0px` collision), **but** the header wraps to `navHeight: 160.6px`, `3/6` blocks exceed `75ch` (`84ch` peak, `79ch` median), `5.7:1` contrast holds, `7/28` controls sit `<44px` (`2 <24px`), and the table runs `711/713px` (`withoutMaskCount: 1`).
  - **Mobile pass/fail (`390×844`, `HTTP 200`):** Clean `390px` fit (`0px` overflow, `77px` bar, `0px` overlap, `41ch` peak / `39ch` median), **but** `3/24` targets miss `44px` (`2 <24px`: `#eeat-author-byline` at `277×22px` and `#direct-answer` link at `284×18px`) while the `348/350px` table lacks `.edge-scroll-mask` (`overflowsParent: false`, `withoutMaskCount: 1`).
  - **Scripted UI defects (`nav.js`):** Real Chrome (`lines 173–199`) exposes duplicate `39×39px` SVG glyphs (`.icon-copy` and `.icon-check`) beneath both the PPPoE `ping`/`traceroute` (`160–163`) and `FRITZ!Box` stanza (`171–180`) boxes; mobile viewports place `#mobileInstallHelperSheet` inline after `<footer>` (`nav.js:652`), while `#mobileNavDrawer` stays open across resizes (`nav.js:530`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Title (`line 6`), Meta (`line 7`), H1 (`line 139`), & `.cta-strip` (`184`):** `"How to Stop Zen Internet UK Speed Throttling & DPI Traffic Shaping"` reads like a boilerplate ISP-throttling template copy-pasted onto Zen Internet without checking Zen's actual reputation.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Names `AS13037`, `FRITZ!Box 7530 AX` (`151`), `PPPoE 1492 limit`, `MTU = 1412`, `10.64.0.1` DNS, `lon01.wg.sweeprvpn.com`, and **avoids** unverified `P3-3` table numbers (`line 168`).
  - **Missed Proof of Work (`FRITZ!Box 7530 AX`):** Unlike BT Smart Hub 2 or Sky Max Hub, **AVM FRITZ!Box 7530 AX (FRITZ!OS 7.50+) natively supports WireGuard `.conf` import** right in the router UI (`Internet -> Permit Access -> VPN (WireGuard)`)! Yet the page omits this completely and instead links `"Inspect OpenWrt Setup"` (`line 188`)!
  - **Credibility Contradiction:** Zen Internet is widely known among UK technical buyers for *not* throttling retail broadband or running aggressive DPI. Accusing Zen of `"evening speed throttling & DPI traffic shaping"` (`7, 139`) makes informed readers distrust the page immediately, whereas the body prose (`line 141`: *"Zen Internet maintains strong support scores... yet evening bulk transfers and international routes still face PPPoE 1412 MTU limits and third-party wholesale peering congestion"*) is genuinely accurate and credible!
- **Mechanism Over Adjectives:** Good explanation of PPPoE `1492`-byte DF fragmentation (`lines 152, 168`) and plaintext `UDP/53` recursive DNS (`168`), marred by `"conceals traffic patterns from upstream QoS shapers"` (`144`).
- **AI Clichés Detected:** `1` em-dash (`line 184`), `rounded-full` pill (`138`), generic `.grid-3` (`150–153`), **literal markdown backticks** `` (`uk-lon`) `` inside HTML `<p>` (`line 158` — plus lowercase `uk-lon` vs canonical `UK-LON-01`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Literal Backticks & Non-Canonical POP Code (`line 158`):** `Docklands (`uk-lon`)` renders raw markdown backticks in browser DOM and uses `uk-lon` instead of `UK-LON-01`.
  - **Lowercase Acronym in Meta (`line 98`):** `TechArticle.description` has lowercase `"dpi traffic shaping"`.
  - **Unverified `"tested"` Claim (`lines 7, 13, 21, 98`):** Calls it `"our tested 1412 MTU WireGuard config"` without an AS13037 capture log.
  - **`iOS` Pre-Launch & Legacy `.exe` (`line 25`):** Lists `iOS` unconditionally (`#220/#240`) and `https://sweeprvpn.com/SWEEPRVPN.exe`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`142–148`, 46w) explains `MTU 1412` and `10.64.0.1` cleanly, **but** title/H1 (`6, 139`) lead with an inaccurate `"speed throttling"` accusation rather than PPPoE `1412` + `FRITZ!Box` WireGuard + wholesale peering. |
| **B2. Scannability** | **Needs Work** | `4 / 6` prose blocks at `1440px` exceed `75ch` (`max: 112ch`, `med: 93ch`); `3 / 6` at `768px` (`max: 84ch`). |
| **B3. Plain Everyday Language** | **Needs Work** | `AS13037`, `wholesale BT Openreach backhaul`, `DF Packet Fragmentation` (`168`), and `UDP/53` lack brief plain-English tags; accusing Zen of throttling (`139`) mismatches technical reality (`141`). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Optimize Zen Fibre Speeds` (`187`) is vague; `Inspect OpenWrt Setup` (`188`) misses `FRITZ!Box` WireGuard import; `View Price-Lock Plans` (`211`) is passive. |
| **B5. User Outcomes Over Features** | **Pass** | Keeps focus on consistent European route latency, unfragmented PPPoE transfers, and DNS privacy (`168`). |
| **B6. Progressive Disclosure** | **Needs Work** | Mentions `FRITZ!Box 7530 AX` (`151, 156, 172`) without showing the 2-step FRITZ!OS WireGuard `.conf` import path vs. desktop client. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | `ping -M do -s 1384` & `traceroute -n -w 2` (`162–163`) are **Linux-only** (`Windows`: `ping -f -l 1384`, `tracert -d`); fails to note `FRITZ!OS >= 7.50` native WireGuard support (`172`); no Authenticode/1-click cancel reassurance in `.cta-strip` (`184`). |
| **B8. Consistent Voice / Tone** | **Needs Work** | Respectful body prose (`141`: *"Zen Internet maintains strong support scores"*) directly contradicts aggressive `"Stop Zen Internet UK Speed Throttling"` headline (`139`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Zero `"you/your"` pronouns in `.lead` (`141`), `#direct-answer` (`144`), or Section 1 (`157–158`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `MTU 1412` / `1492` 8 times (`7, 141, 144, 152, 168, 171, 174`); repeats `/download` in `106, 110, 187`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Raw Markup Leak & Metadata Misalignment:**
  - Unrendered markdown backticks `` (`uk-lon`) `` sit directly inside HTML `<p>` (`line 158`), spoiling code hygiene on an engineering page.
  - Head metadata (`6, 7, 13, 21, 98`) and `<h1>` (`139`) frame Zen Internet around `"Speed Throttling & DPI"` despite clean `.lead` copy (`141`).
- **Chrome `nav.js` & Breakpoint Issues:**
  - Twin `39×39px` `.icon-copy`/`.icon-check` SVGs render together on PPPoE `ping` (`160–163`) and `FRITZ!Box` stanza (`171–180`) copy triggers (`nav.js:173-199`).
  - Mobile UA drops `#mobileInstallHelperSheet` statically beneath `<footer>` (`nav.js:652`); tablet `768px` doubles `.nav` to `160.6px`; desktop `<p>` hits `112ch` (`93ch` median across `4/6` wide blocks); `390px` exposes `2 <24px` links (`22px, 18px`) and unmasked `348/350px` table (`withoutMaskCount: 1`).
  - Visual noise from `rounded-full` eyebrow (`138`), two blank lines (`192–193`), stray `|` (`231`), and missing `/terms` + `/warrant-canary` links (`217–234`).

### What to Delete / Cut (Exact Line Ranges)
- **Strip literal markdown backticks `` (`uk-lon`) `` (`line 158`)** — swap for `(<code class="font-mono">UK-LON-01</code>)`.
- **Remove `"Speed Throttling & DPI"` copy-paste framing (`lines 6, 7, 13, 21, 98, 139`)** — align head tags with `PPPoE 1412 MTU`, EU wholesale peering, and `10.64.0.1` encrypted DNS (`line 141`).
- **Cut unverified `"our tested"` wording (`lines 7, 13, 21, 98`)** lacking an AS13037 packet log (`P3-3`).
- **Fix `"Free 30s Wi-Fi Scanner"` destination (`line 106`)** from `/download` to `/tools/whats-on-my-wifi` and drop the stray footer pipe (`line 231`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Raw `` (`uk-lon`) `` backticks (`158`), twin-SVG `ping`/`FRITZ!Box` copy buttons (`160, 171`), and `160.6px` wrapped tablet header erode polish. |
| | 2. Common Region | **Pass** | Clean card boxes enclose `#direct-answer` (`142`), PPPoE analysis (`157`), `.cta-strip` (`182`), and `<aside>` (`202`). |
| | 3. Proximity | **Needs Work** | Small mobile hit heights on `140` (`22px`) and `146` (`18px`) plus tight `220–232` footer rows raise tap errors. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | `112ch` wide prose (`1440px`) and packed 4-tier pricing sentence (`184`) reduce scannability. |
| | 5. Similarity | **Needs Work** | Dark `#070b14` inline stylesheet conflicts with light Tailwind pages and bright `#mobileNavDrawer` (`119`), plus missing `pricing-config.js`. |
| | 6. Uniform Connectedness | **Pass** | `Zen Broadband Path Efficiency Summary` rows (`165–169`) and `#direct-answer` border (`145`) visually tie path metrics together. |
| | 7. Von Restorff Effect | **Needs Work** | Three emerald `.btn` actions (`110`, `187` `"Optimize Zen Fibre Speeds"`, `210` `"Verify Zen Privacy"`) compete equally. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | Top bar (`106–110`), `4` cross-links (`TalkTalk`, `BT`, `FreeBSD`, `DNS Hijacking`, `196–199`), `.cta-strip` (`187–188`), `<aside>` (`210–211`), and `12` footer links crowd the viewport. |
| | 9. Chunking | **Needs Work** | Four of six desktop prose blocks (`1440px`) run to `112ch` (`93ch` median), breaking `45–75ch` chunking. |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | Telling savvy Zen subscribers their unthrottled ISP runs `"speed throttling & DPI"` (`6, 7, 139`) and calling the profile `"tested"` (`7`) damages technical credibility. |
| | 11. Cognitive Load | **Needs Work** | Unexplained `AS13037`, `DF Packet Fragmentation`, `UDP/53`, and Linux `ping -M do -s 1384` add unnecessary mental friction. |
| | 12. Flow | **Needs Work** | `FRITZ!Box 7530 AX` users get routed to `"Inspect OpenWrt Setup"` (`188`) instead of FRITZ!OS 7.50+ native WireGuard import steps. |
| | 13. Goal-Gradient Effect | **Pass** | Walks users sequentially through MTU probe (`160`) -> path table (`165`) -> `.conf` (`171`) -> leak test (`210`). |
| | 14. Hick's Law | **Needs Work** | Splits conversion focus across `Optimize Zen Fibre Speeds` (`/download`, `187`), `Inspect OpenWrt Setup` (`188`), and `Verify Zen Privacy` (`/tools/leak-test`, `210`). |
| | 15. Mental Model | **Fail** | Headline/meta accuse Zen of ISP throttling (`6, 139`), directly contradicting customer knowledge and `.lead` (`141`). |
| | 16. Miller's Law | **Needs Work** | Multi-tier pricing copy (`184`) and four verbose guide links (`196–199`) sit above `12` footer anchors (`220–232`). |
| | 17. Peak-End Rule | **Pass** | Finishes cleanly on task-matched `Verify Zen Privacy →` (`/tools/leak-test`, `210`). |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`142–148`) immediately surfaces `MTU 1412` and `10.64.0.1` above the fold. |
| | 19. Serial Position Effect | **Pass** | Leads with `MTU 1412` + `10.64.0.1` (`144`) and closes with leak verification (`210`). |
| | 20. Working Memory | **Needs Work** | `ping -M do -s 1384` (`162`) assumes users manually compute `1384 + 28 = 1412` MTU overhead. |
| | 21. Zeigarnik Effect | **Pass** | Highlighting evening EU wholesale jitter and unencrypted `UDP/53` DNS (`168, 210`) motivates running the probe. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static `22.7 KB` HTML paired with `speculationrules` (`236–270`) delivers sub-100ms navigation feel. |
| | 23. Fitts's Law | **Fail** | Mobile `#eeat-author-byline` (`277×22px`) and `#direct-answer` (`284×18px`) break `24px` minimums, `7` desktop/tablet controls fall `<44px`, and copy buttons stack twin SVGs. |
| | 24. Jakob's Law | **Needs Work** | Top nav `"Free 30s Wi-Fi Scanner"` (`106`) points to `/download` instead of `/tools/whats-on-my-wifi`, and `768px` nav wraps (`160.6px`). |
| | 25. Occam's Razor | **Needs Work** | Duplicates GBP pricing narrative (`184`) right above `<aside>` price-lock link (`211`). |
| | 26. Paradox of the Active User | **Needs Work** | Windows users pasting `ping -M do -s 1384` (`162`) immediately encounter `Bad option -M` (requires `-f -l 1384`). |
| | 27. Pareto Principle | **Pass** | Concentrates on the highest-leverage Zen settings: `MTU = 1412`, `UK-LON-01`, and `10.64.0.1` DNS. |
| | 28. Parkinson's Law | **Pass** | Concise `272`-line scope keeps setup tasks short. |
| | 29. Postel's Law | **Needs Work** | Omits Windows `-f -l 1384` / `tracert` syntax (`162–163`) and skips `pricing-config.js` currency handling. |
| | 30. Tesler's Law | **Needs Work** | Hides the built-in `FRITZ!Box 7530 AX` (`FRITZ!OS >= 7.50`) `.conf` import workflow (`172`). |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `"Stop Zen ... Speed Throttling"` (`139`) clashes with `.lead` (`141`), while nav `Free 30s Wi-Fi Scanner` (`106` -> `/download`) mis-scents. |
| | 32. Visibility of System Status | **Fail** | Real-browser `<pre>` triggers (`160, 171`) show `.icon-copy` and `.icon-check` together (`nav.js:173-199`), obscuring copied state. |
| | 33. Error Prevention | **Needs Work** | Unescaped backticks (`158`), Linux-only `ping` flags (`162`), and stale `nav.js?v=e9ff01fc` invite user error. |
| | 34. Fogg Behavior Model | **Needs Work** | Privacy/routing motivation is strong, **but** false throttling claims (`139`) and absent FRITZ!OS import steps lower credibility and ability. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 1 (Zen PPPoE/DNS privacy discovery) transitions into Stage 2 (`/tools/leak-test` `210`, `/download` `187`, `/pricing` `211`), preserving `<aside>` (`202–214`) without unverified `P3-3` table numbers (`168`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Could be near-instant for `FRITZ!Box 7530 AX` households via `FRITZ!OS 7.50+` `.conf` import, but currently loses minutes by routing readers to `/setup/openwrt-wireguard-router` (`188`).
  2. **Self-Serve to Support Handoffs:** Links `/guides/fix-isp-dns-hijacking-and-throttling` (`199`) and footer `/support` (`229`), needing a direct FRITZ!OS import pointer.
  3. **Lifecycle Messaging Alignment:** Matches GBP pricing (`184`) and Zen's no-hike ethos (`211` `"View Price-Lock Plans"`), yet `184` lacks 1-click cancel clarity on `£1.99` -> `£12.49` and omits `pricing-config.js`.
  4. **Involuntary Churn Prevention:** Acquisition spoke (N/A directly), though explicit `0% renewal hike` + `1-click cancel` copy in `184` prevents intro-offer chargeback risk.
- **Responsive Telemetry (`1440 / 768 / 390`):** Zero X-overflow; `768px` header wraps (`160.6px`); `1440px` prose reaches `112ch` peak / `93ch` med; `390px` fails two `<24px` targets (`140, 146`) and leaves `<table>` (`348/350px`) without `.edge-scroll-mask`.
- **Privacy & Legal Irony Check:** GA4 (`90–96`) disclosed in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`98, 218`) matches canonical entity; **omits** `/terms` and `/warrant-canary` in footer (`217–234`) while calling Zen an unverified throttler.
- **OS & Router Edge States:** `SoftwareApplication` (`25`) names pre-launch `iOS` (`#220/#240`) and `/SWEEPRVPN.exe`; needs explicit split between `FRITZ!OS >= 7.50` router import and desktop Windows/macOS installers.
- **Technical SEO, CWV & Accessibility:** `<title>` (`57c <=60`), `<meta>` (`158c <=160`), `#direct-answer` (`46w`), `og-solutions.png`, `speculationrules` (`236–270`), zero `FAQPage`/`HowTo`, zero heading skips; **outdated** `nav.js?v=e9ff01fc` (disk `91af9eb5`); **WCAG 2.2 AA Fail** on SC 2.5.8 (`22px`/`18px` links at `390px`) and broken `<pre>` copy button SVGs.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<title>`, `<meta description>` & `<h1>` Credibility Alignment (`website/solutions/zen-internet-uk-isp-throttling.html:6, 7, 139`)
- **Before (`lines 6, 7, 139`):**
  > `Title (6)`: `Zen Internet UK: Stop Evening ISP Throttling | SWEEPR VPN` (57 chars)
  > `Meta (7)`: `Stop Zen Internet UK (AS13037) evening speed throttling & DPI traffic shaping using our tested 1412 MTU WireGuard config, London IXP routing & 30s Wi-Fi scan.` (158 chars)
  > `H1 (139)`: `How to Stop Zen Internet UK Speed Throttling & DPI Traffic Shaping` (66 chars)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace inaccurate `"speed throttling & DPI"` accusation with Zen Internet's real technical bottleneck (`PPPoE 1412 MTU fragmentation`, `wholesale EU transit jitter`, and `encrypted DNS / FRITZ!Box WireGuard`), and drop unverified `"tested"` (`P3-3`).
  - *Round 2 (Critique — Pillar A + B3/B8 + CI Gate):* Keep `<title> <= 60c` (`54c`) and `<meta> <= 160c` (`146c`) targeting Zen + `AS13037` + `FRITZ!Box` + `1412 MTU`.
  - *Round 3 (Refine — Critic Sign-off):* Approved — credible to technical Zen users, SEO-aligned, zero AI tells.
- **A-grade Final Iterated Rewrite:**
  > `Title (6)` (54 chars): `Zen Internet UK: Fix PPPoE MTU & Route Jitter | SWEEPR`
  > `Meta (7)` (146 chars): `Fix PPPoE packet splitting and evening EU transit jitter on Zen Internet UK (AS13037) with a 1412 MTU WireGuard profile for FRITZ!Box and desktop.`
  > `H1 (139)` (62 chars): `Fix Zen Internet UK PPPoE Fragmentation & Evening Route Jitter`

### Item 2: `#direct-answer` GEO Block (`website/solutions/zen-internet-uk-isp-throttling.html:144`)
- **Before (`line 144`, 46 words):**
  > `Calibrating SWEEPR VPN (lon01.wg.sweeprvpn.com) to MTU = 1412 keeps ChaCha20 WireGuard packets safely under Zen Internet's 1492-byte PPPoE frame ceiling on FRITZ!Box and Asus routers. Encrypted 10.64.0.1 DNS conceals traffic patterns from upstream QoS shapers while keeping three simultaneous devices and home routers fast and protected.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Highlight native WireGuard `.conf` import on `FRITZ!Box 7530 AX` (FRITZ!OS >=7.50) and pivot `"upstream QoS shapers"` to `"wholesale transit jitter and plaintext DNS inspection"`.
  - *Round 2 (Critique — Pillar A + B1/B3 + CI Gate):* Keep `lon01.wg.sweeprvpn.com`, `MTU 1412`, `10.64.0.1`, `FRITZ!Box`, and `3` devices within `[40, 60]` words.
  - *Round 3 (Refine — Critic Sign-off):* Verified at **43 words** (`40–60`w CI compliant). Approved.
- **A-grade Final Iterated Rewrite (43 words):**
  > `Setting SWEEPR VPN (lon01.wg.sweeprvpn.com) to MTU = 1412 keeps WireGuard frames under Zen Internet's 1492-byte PPPoE ceiling on Windows, macOS, or FRITZ!OS 7.50+ routers. Encrypted 10.64.0.1 DNS stops plaintext query logging and smooths evening wholesale EU transit across three devices and home routers.`

### Item 3: Strip Backticks (`line 158`) & Multi-OS CLI + FRITZ!OS Tip (`website/solutions/zen-internet-uk-isp-throttling.html:158, 162-163, 172`)
- **Before (`lines 158, 162–163, 172`):**
  > `line 158`: `` Combining a calibrated 1412-byte WireGuard tunnel directly into Docklands (`uk-lon`) removes wholesale packet fragmentation and enforces strict encrypted DNS outside carrier inspection. ``
  > `lines 162–163`: `ping -M do -s 1384 lon01.wg.sweeprvpn.com` / `traceroute -n -w 2 lon01.wg.sweeprvpn.com`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Strip literal markdown backticks `` (`uk-lon`) ``, use canonical `UK-LON-01`, add Windows `ping -f -l 1384` / macOS `ping -D -s 1384` flags, and add 1-line FRITZ!OS 7.50+ WireGuard import path.
  - *Round 2 (Critique — Pillar B3/B7):* Explain `1384 + 28 = 1412` math concisely so users know what the test proves.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `line 158`: `Routing through a calibrated 1412-byte WireGuard tunnel into London Docklands (<code class="font-mono">UK-LON-01</code>) eliminates PPPoE packet splitting and keeps your DNS inside an encrypted tunnel.`
  > *Pre-code microcopy:* `Running FRITZ!Box 7530 AX on FRITZ!OS 7.50+? Import this .conf directly under Internet → Permit Access → VPN (WireGuard), or run the desktop app on Windows/macOS.`
  > `# Verify 1412-byte PPPoE ceiling (1384 payload + 28B IP/ICMP = 1412)`
  > `# Windows: ping -n 5 -f -l 1384 lon01.wg.sweeprvpn.com`
  > `# macOS:   ping -c 5 -D -s 1384 lon01.wg.sweeprvpn.com`
  > `# Linux:   ping -c 5 -M do -s 1384 lon01.wg.sweeprvpn.com`

### Item 4: `.cta-strip` Renewal Clarity & CTA Label (`website/solutions/zen-internet-uk-isp-throttling.html:184, 187`)
- **Before (`lines 184, 187`):**
  > `line 184`: `Trial month one for £1.99 (£12.49 regular monthly), drop 35% via £48.99 semi-annual billing, or lock £74.99 annual pricing (50% lower) plus +£14.99/yr optional Wi-Fi Radar & Smart-TV ACR protection across 3 hardware devices — 14-day refund covered.`
  > `CTA (187)`: `Optimize Zen Fibre Speeds`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace vague `"Optimize Zen Fibre Speeds"` with concrete `"Download Windows Client (~723 KB)"` and simplify pricing copy with 1-click cancel transparency.
  - *Round 2 (Critique — Pillar B4/B7/B10):* Lead with `£74.99/yr` (`0% renewal hike` — appeals strongly to Zen customers who hate intro-pricing traps!) alongside `£1.99` -> `£12.49/mo`.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `line 184`: `Lock £74.99/yr (£6.25/mo, 0% renewal hike forever) or test Month 1 for £1.99 (renews at £12.49/mo, 1-click cancel)—covering 3 devices plus FRITZ!Box or OpenWrt routers with a 14-day refund guarantee. Optional Wi-Fi Radar & Smart-TV Shield: +£14.99/yr.`
  > `CTA (187)`: `Download Signed App (~723 KB)`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `line 25` JSON-LD Client String:** Declares `iOS` ahead of App Store launch alongside legacy `/SWEEPRVPN.exe`.
- **`[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — Unsourced `"tested"` Wording (`lines 7, 13, 21, 98`):** Drop `"our tested"` unless an AS13037 trace is attached.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`:** Updated copy across `6`, `7`, `139`, and `144` maintains `title <=60c`, `meta <=160c`, `#direct-answer` at `43w` (`40–60w`), and `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** **Replace raw backticks `` (`uk-lon`) `` (`line 158` -> `<code class="font-mono">UK-LON-01</code>`) and rewrite inaccurate `"Speed Throttling & DPI"` metadata (`lines 6, 7, 13, 21, 98, 139`).** Re-anchors credibility around `AS13037` PPPoE `1412 MTU`, EU wholesale transit, and encrypted DNS.
2. **[P1 | Effort: Low | Impact: High]** **Fix `.sweepr-pre-copy` twin SVGs & `#mobileInstallHelperSheet` static drop (`lines 26–82, 235` / `nav.js:173-199, 652`), bumping `nav.js?v=91af9eb5`.**
3. **[P1 | Effort: Low | Impact: High]** **Point header `"Free 30s Wi-Fi Scanner"` (`106`) to `/tools/whats-on-my-wifi`, restore `/terms` and `/warrant-canary` (`217–234`), cut orphan `|` (`231`), and enlarge `140`/`146` mobile targets `>=24×24px`.**
4. **[P1 | Effort: Low | Impact: Med]** **Add native `FRITZ!OS >= 7.50` WireGuard import path (`151, 172`), supply Windows `-f -l 1384` / macOS `-D -s 1384` commands (`162–163`), and wrap `166` in `.edge-scroll-mask`.**
5. **[P2 | Effort: Low | Impact: Med]** **Limit desktop `<p>` width to `max-w-[68ch]`, prevent `768px` nav wrap (`160.6px`), remove `"our tested"` (`7, 13, 21, 98`), and flag `iOS` pre-launch in `line 25`.** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
