# Page Audit: `solutions--toob-full-fibre-uk-voip-teams-zoom-jitter`

## 1. Header Metadata
- **Slug:** `solutions--toob-full-fibre-uk-voip-teams-zoom-jitter`
- **URL Route:** `/solutions/toob-full-fibre-uk-voip-teams-zoom-jitter`
- **File Path:** `website/solutions/toob-full-fibre-uk-voip-teams-zoom-jitter.html` (`272` lines, `22,798` bytes)
- **Category:** `landing-seo` (`/solutions/*` ISP / VoIP & CGNAT pSEO spoke)
- **Template Architecture:** Standalone dark `#070b14` CSS (`inline-dark`) without `tailwind.min.css`, `style.css`, or `pricing-config.js`; references outdated `nav.js?v=e9ff01fc` (on-disk hash `91af9eb5`).
- **Overall Grade:** **C-** (*Functional but Generic / Hardware & CLI Friction* — avoids fabricated `P3-3` table numbers and accurately explains toob CGNAT WebRTC ICE restarts, **but** suffers a `104`-char keyword-stuffed H1 (`line 139`), `60`-char `<title>` truncation (`line 6`), factually broken advice implying stock `Linksys Velop SPNMX42` runs a WireGuard WAN client (`line 172`), Linux-only `wg show` / `traceroute -n` CLI (`lines 162–163`), unrelated Wi-Fi scanner row inside a VoIP table (`line 168`), and `inline-dark` `<pre>` dual-SVG + `#mobileInstallHelperSheet` + `/download` nav bugs)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C-**
  - **Pillar B (Content Quality & UX Writing):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C-**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **Desktop `1440×900` (`200 OK`):** Width `1425px` (`-15px` delta, zero X-overflow); `77px` sticky header clears content (`0px` overlap); `3/6` paragraphs stretch past `75ch` (`115ch` max, `91ch` median); text contrast floor `5.7:1` (`0` fails); `7/28` controls under `44px` (`2` below `24px`); VoIP table measures `978px` in `980px` (`withoutMaskCount: 1`).
  - **Tablet `768×1024` (`200 OK`):** Width `753px` (`-15px` delta); wrapped sticky nav reaches `160.6px` tall (`0px` overlap); `3/6` prose containers breach `75ch` (`84ch` peak, `77ch` median); `5.7:1` contrast floor; `7/28` undersized controls (`2 <24px`); table `711px` inside `713px` (`withoutMaskCount: 1`).
  - **Mobile `390×844` (`200 OK`):** Exact `390px` scrollWidth (`0px` overflow); `77px` header (`0px` overlap); copy sits at `39ch` max (`37ch` median); `3/24` controls `<44px`, including `2` under `24px` (`#eeat-author-byline` at `277×22px` and `#direct-answer` link at `284×18px`); table `348/350px` (`overflowsParent: false`, `withoutMaskCount: 1`).
  - **Live Chrome & Mobile-UA Behavior:** Real Chrome (`nav.js:173-199`) draws unstyled `39×39px` copy buttons exposing `.icon-copy` beside `.icon-check` under both the `traceroute`/`wg show` (`160–163`) and `1420`-MTU `.conf` (`171–180`) boxes; emulated mobile UAs drop `#mobileInstallHelperSheet` (`nav.js:652`) statically below `217–234`, and viewport resizing leaks `#mobileNavDrawer` (`nav.js:530`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **H1 (`line 139`):** `"How to Fix Microsoft Teams, Zoom & VoIP Jitter on toob 900Mbps Full Fibre UK Using Low-Latency WireGuard"` (`104` chars) uses the exact same template formula as `brsk`, `ee`, and `nhs` (`17.10%` overlap with `youfibre`, `16.33%` with `brsk`) and passes the swap test poorly.
  - **`.cta-strip` (`lines 182–190`):** Boilerplate 4-tier pricing strip (`line 184`) interchangeable with any UK ISP spoke.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Correctly names `AS208294`, Southampton/South Coast CityFibre infrastructure, `Linksys Velop SPNMX42 / Adtran ONT` (`151`), `WebRTC ICE restarts` (`157`), `MTU = 1420`, `PersistentKeepalive = 20`, `10.64.0.1` DNS, and cleanly **avoids** unverified `P3-3` throughput numbers in the comparison table (`line 168`)!
  - **Gaps:** Zero real `AS208294` `mtr` / STUN keepalive trace; zero mention that `toob` sells a £8/mo static IPv4 add-on vs. solving CGNAT ICE churn across 3 devices + routers via WireGuard; zero Windows Authenticode / SHA-256 verification.
- **Mechanism Over Adjectives:** Strong explanation of CGNAT UDP tuple reclamation causing WebRTC ICE restarts (`lines 156–158`), though `"deterministic PersistentKeepalive = 20 heartbeats"` (`158`) and `"Clean prioritized UDP queue"` (`168`) lean slightly buzzwordy without mentioning `fq_codel`.
- **Opinionated POV:** Misses the golden toob-specific hardware insight: **you can unplug toob's `Linksys Velop SPNMX42` and plug a WireGuard-capable router (e.g. GL.iNet Flint 2 / OpenWrt) straight into the `Adtran ONT` via standard DHCP**—whereas `line 172` misleadingly labels the config `# toob 900Mbps FTTP Linksys WAN profile` as if the stock Linksys Velop imports WireGuard `.conf` files!
- **AI Clichés Detected:** `1` em-dash (`line 157`: `evenings—causing`), `rounded-full` pill (`138`), generic `.grid-3` (`150–153`), templated `"How to Fix Microsoft Teams, Zoom & VoIP Jitter on ... Using Low-Latency WireGuard"` H1 (`139`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Clean on POP/Pricing/Entity:** Uses `UK-LON-01` (`lon01.wg.sweeprvpn.com`), `10.64.0.1`, canonical GBP pricing (`184, 211`), and `SWEEPR VPN (UK Sole Trader)` (`98, 218`).
  - **`iOS` Pre-Launch & Legacy `.exe` (`line 25`):** Lists `iOS` unconditionally (`#220/#240`) and `https://sweeprvpn.com/SWEEPRVPN.exe`.
  - **Title At Exact CI Ceiling (`line 6`):** `toob 900Mbps Full Fibre UK: Fix Microsoft Teams | SWEEPR VPN` (`60` chars exact — drops `Zoom & VoIP`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Pass** | `#direct-answer` (`142–148`, 48w) clearly explains `lon01.wg.sweeprvpn.com`, `MTU 1420`, `20s` keepalive, and CGNAT exit IP anchoring. |
| **B2. Scannability** | **Needs Work** | `104`-char H1 (`139`) wraps across 3–4 lines on mobile; `3 / 6` prose blocks at `1440px` exceed `75ch` (`max: 115ch`, `med: 91ch`). |
| **B3. Plain Everyday Language** | **Needs Work** | `CGNAT Tuple Churn` (`156`), `WebRTC ICE restarts` (`157`), and `ICE / STUN Re-Negotiation` (`168`) lack a brief plain-English label (*"why Teams/Zoom drops audio for 3 seconds mid-sentence"*). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Smooth Out toob Video Calls` (`187`) is soft; `Compare Plans (£74.99/yr)` (`211`) is passive; nav `Free 30s Wi-Fi Scanner` (`106`) links to `/download`. |
| **B5. User Outcomes Over Features** | **Pass** | Stays tightly focused on Microsoft Teams, Zoom, and WebRTC work-from-home call stability (`141, 156, 187`). |
| **B6. Progressive Disclosure** | **Needs Work** | Table row 3 (`168`: `Home LAN Wi-Fi Safety -> Built-in 30s LAN discovery check`) randomly drops the Wi-Fi Scanner into a VoIP jitter table without explaining Wi-Fi channel/device interference first. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | `# toob 900Mbps FTTP Linksys WAN profile` (`172`) misleads users into hunting for WireGuard inside a **Linksys Velop SPNMX42** (which has none!); `traceroute -n ...` and `wg show | grep` (`162–163`) are **Linux-only** and fail inside Windows/macOS SWEEPR GUI apps. |
| **B8. Consistent Voice / Tone** | **Pass** | Consistent, calm engineering tone across Sections 1–2 (`141–180`), aside from templated H1 (`139`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Zero `"you/your"` in `.lead` (`141`), `#direct-answer` (`144`), or Section 1 (`157–158`), reading like a third-person whitepaper. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `900Mbps Full Fibre UK` / `AS208294` / `MTU 1420` across `title`, `meta`, `H1`, `#direct-answer`, Section 1, and `.conf`; `104c` H1 repeats `Using Low-Latency WireGuard` boilerplate. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **VoIP Table & Hero Clutter:**
  - `104`-char H1 (`139`) wraps into four tall lines on phones, topped by a generic `rounded-full` badge (`138`).
  - `South Coast FTTP Conference Call Profile` table (`165–169`) injects an off-topic `Home LAN Wi-Fi Safety` scanner row (`168`) and sits unmasked (`348/350px`, `withoutMaskCount: 1`).
- **Interactive & Responsive Breakage (M2):**
  - Real Chrome `nav.js:173-199` injects broken `39×39px` copy triggers exposing `.icon-copy` alongside `.icon-check` beneath `160–163` and `171–180`.
  - Mobile UAs render `#mobileInstallHelperSheet` (`nav.js:652`) in static flow after `<footer>`, while `768px` `.nav` doubles to `160.6px` and `1440px` prose hits `115ch` (`91ch` median).
  - Undersized `390px` inline links (`140` at `22px`, `146` at `18px`), blank rows (`192–193`), stray pipe (`231`), and missing `/terms` + `/warrant-canary` in `217–234`.

### What to Delete / Cut (Exact Line Ranges)
- **Trim `"How to ... Using Low-Latency WireGuard"` wrapper from `<h1>` (`line 139`)** — condense from `104` chars down to `~57` chars.
- **Remove `# toob 900Mbps FTTP Linksys WAN profile` (`line 172`)** — stock `Linksys Velop SPNMX42` lacks a WireGuard client; clarify *"Windows/macOS app or third-party router on Adtran ONT"*.
- **Drop unrelated `Home LAN Wi-Fi Safety` cell (`line 168`)** from the VoIP call table unless tied directly to local Teams airtime interference.
- **Retire `/download` target on `"Free 30s Wi-Fi Scanner"` (`line 106` -> `/tools/whats-on-my-wifi`)** and strip the orphan `|` delimiter (`line 231`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Four-line `104c` H1 (`139`), broken `39×39px` VoIP `<pre>` copy triggers (`160, 171`), and bright white drawer (`119`) break dark-slate visual polish. |
| | 2. Common Region | **Pass** | Distinct boundaries around `#direct-answer` (`142`), `AS208294` prose card (`157`), `.cta-strip` (`182`), and `<aside>` (`202`). |
| | 3. Proximity | **Needs Work** | Inline links `#eeat-author-byline` (`140`, `22px`) and `#direct-answer` (`146`, `18px`) sit too tight alongside `220–232` footer items on phones. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Dense `104`-char headline (`139`) paired with a multi-tier pricing sentence (`184`) forces extra scanning effort. |
| | 5. Similarity | **Needs Work** | Light `#mobileNavDrawer` (`119`) and dark `#070b14` page contrast sharply against Tailwind/Mineral Paper site pages. |
| | 6. Uniform Connectedness | **Pass** | `South Coast FTTP Conference Call Profile` rows (`165–169`) and `#direct-answer` hairline (`145`) visually link VoIP metrics. |
| | 7. Von Restorff Effect | **Needs Work** | Duplicate emerald `.btn` controls (`110`, `187` `"Smooth Out toob Video Calls"`, `210` `"Test Toob WebRTC"`) dilute focal priority. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | Header (`106–110`), `4` manuals (`Brsk`, `YouFibre`, `Raspberry Pi`, `WebRTC`, `196–199`), `.cta-strip` (`187–188`), `<aside>` (`210–211`), and `12` footer items compete at once. |
| | 9. Chunking | **Needs Work** | Desktop `<p>` lines stretch to `115ch` peak (`91ch` median at `1440px`), well beyond optimal `75ch` chunks. |
| | 10. Cognitive Bias (Trust/Honesty) | **Pass** | Wisely omits invented `P3-3` table percentages (`168`) and names CityFibre/`Adtran ONT` accurately (`151, 157`). |
| | 11. Cognitive Load | **Needs Work** | Unexplained `CGNAT Tuple Churn` (`156`), `WebRTC ICE restarts` (`157`), `traceroute -n`, and `wg show` burden WFH callers. |
| | 12. Flow | **Needs Work** | Remote workers chasing Teams stability stall at `172` upon learning `Linksys Velop SPNMX42` has no WireGuard UI. |
| | 13. Goal-Gradient Effect | **Pass** | `AS208294` probe (`160`) -> VoIP comparison (`165`) -> `.conf` (`171`) -> WebRTC leak test (`210`) steps smoothly forward. |
| | 14. Hick's Law | **Needs Work** | `Smooth Out toob Video Calls` (`/download`, `187`), `Check WebRTC IP Leaks` (`188`), and `Test Toob WebRTC` (`210`) split action clarity via duplicated `/tools/leak-test`. |
| | 15. Mental Model | **Fail** | Comment `# toob 900Mbps FTTP Linksys WAN profile` (`172`) plants a false mental model that stock `Linksys Velop SPNMX42` accepts WireGuard configs. |
| | 16. Miller's Law | **Needs Work** | Long manual titles (`Brsk`, `YouFibre`, `Raspberry Pi`, `WebRTC`, `196–199`) sit directly above `12` footer links (`220–232`). |
| | 17. Peak-End Rule | **Pass** | Closes with task-relevant `Test Toob WebRTC →` (`210`) tailored for Teams/Zoom WFH callers. |
| | 18. Selective Attention | **Pass** | Bordered `#direct-answer` callout (`142–148`) immediately pulls first-fold focus to `MTU 1420` + `20s` keepalive. |
| | 19. Serial Position Effect | **Pass** | Anchors early on `lon01.wg.sweeprvpn.com` + `20s` keepalive (`144`) and finishes on WebRTC verification (`210`). |
| | 20. Working Memory | **Needs Work** | Forces callers to hold `1420` MTU and `20s` keepalive in mind while reconciling desktop vs. `Adtran ONT` router swaps. |
| | 21. Zeigarnik Effect | **Pass** | Calling out mid-sentence `3`-second silent WebRTC ICE dropouts (`157`) builds curiosity to run the check (`210`). |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Lightweight `22.8 KB` static document backed by `speculationrules` (`236–270`) renders near-instantly. |
| | 23. Fitts's Law | **Fail** | Mobile links `#eeat-author-byline` (`277×22px`) and `#direct-answer` (`284×18px`) dip under `24px`, `7` controls sit `<44px` on larger screens, and copy buttons render twin SVGs. |
| | 24. Jakob's Law | **Needs Work** | Top-bar `Free 30s Wi-Fi Scanner` (`106`) routes to `/download` instead of `/tools/whats-on-my-wifi`, while tablet nav wraps to `160.6px`. |
| | 25. Occam's Razor | **Needs Work** | Repeats `/tools/leak-test` (`188` vs `210`) and repeats `£74.99` pricing (`184` vs `211`). |
| | 26. Paradox of the Active User | **Needs Work** | Windows callers pasting `wg show | grep` (`163`) straight into PowerShell hit an immediate unrecognized-cmdlet error. |
| | 27. Pareto Principle | **Pass** | Zeroes in on `PersistentKeepalive = 20` and `MTU = 1420` as the two key CGNAT VoIP levers. |
| | 28. Parkinson's Law | **Pass** | Tight `272`-line page keeps reading time proportional to a quick VoIP fix. |
| | 29. Postel's Law | **Needs Work** | Accepts only Linux `wg show`/`traceroute` (`162–163`) without Windows `tracert`/GUI guidance and omits `pricing-config.js`. |
| | 30. Tesler's Law | **Needs Work** | Shifts the burden onto `toob` subscribers to discover replacing `Linksys Velop` directly on the `Adtran ONT`. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `Linksys WAN profile` (`172`) misleads Velop owners, while `Free 30s Wi-Fi Scanner` (`106` -> `/download`) misdirects browser tool seekers. |
| | 32. Visibility of System Status | **Fail** | Live Chrome (`nav.js:173-199`) displays `.icon-copy` and `.icon-check` together on `<pre>` buttons (`160, 171`), masking copy feedback. |
| | 33. Error Prevention | **Needs Work** | Fails to warn that `Linksys Velop SPNMX42` has no WireGuard client and pins superseded `nav.js?v=e9ff01fc`. |
| | 34. Fogg Behavior Model | **Needs Work** | WFH Teams/Zoom pain creates high motivation, **yet** broken `Linksys WAN profile` (`172`) and Linux-only `wg show` (`163`) undercut ability. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 1 (WFH VoIP discovery on `toob`) leads cleanly to Stage 2 (`/download` or `/tools/leak-test`), though repeating `/tools/leak-test` in both `.cta-strip` (`188`) and `<aside>` (`210`) wastes one conversion slot.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast browser WebRTC probe (`210`) and `~723 KB` Windows installer, slowed whenever `Linksys Velop` owners hunt for non-existent router WireGuard menus.
  2. **Self-Serve to Support Handoffs:** Footer connects `/support` (`229`), yet the body skips linking `/setup/openwrt-wireguard-router` or `/setup/gl-inet-travel-router` for `Adtran ONT` DHCP replacement.
  3. **Lifecycle Messaging Alignment:** GBP figures (`£1.99 / £12.49 / £48.99 / £74.99 / +£14.99`) stay accurate (`184, 211`) even though `pricing-config.js` is omitted.
  4. **Involuntary Churn Prevention:** Not applicable directly on an acquisition spoke, though `£1.99` -> `£12.49/mo` needs 1-click cancel wording (`184`) to avoid early billing disputes.
- **Responsive Layout Telemetry (`1440 / 768 / 390`):** Zero X-overflow across viewports; `768px` nav wraps to `160.6px`; desktop `<p>` hits `115ch` max (`91ch` med); mobile hits `2` `<24px` links (`140, 146`) and an unmasked `348/350px` table (`166`).
- **Privacy & Legal Irony Check:** GA4 (`90–96`) is documented in `privacy.html` and `SWEEPR VPN (UK Sole Trader)` (`98, 218`) matches entity truth, **but** `217–234` omits `/terms` and `/warrant-canary` links while Adtran/Linksys router separation goes unmentioned.
- **OS & Hardware Edge States:** `SoftwareApplication` (`25`) exposes pre-launch `iOS` (`#220/#240`) and `/SWEEPRVPN.exe`; copy must fork `Windows/macOS desktop client` vs. `third-party router on Adtran ONT`.
- **Technical SEO, CWV & Accessibility:** `<title>` (`60c` exact limit), `<meta>` (`116c`), `#direct-answer` (`48w`), `og-solutions.png`, `speculationrules` (`236–270`), zero `FAQPage`/`HowTo`, zero heading skips; **outdated** `nav.js?v=e9ff01fc` (`91af9eb5` local); **WCAG 2.2 AA Fail** on SC 2.5.8 (`22px`/`18px` links at `390px`) and broken `<pre>` copy button icon state.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<title>`, `<h1>` & `.lead` (`website/solutions/toob-full-fibre-uk-voip-teams-zoom-jitter.html:6, 139, 141`)
- **Before (`lines 6, 139, 141`):**
  > `Title`: `toob 900Mbps Full Fibre UK: Fix Microsoft Teams | SWEEPR VPN` (60 chars — cuts off Zoom/VoIP)
  > `H1`: `How to Fix Microsoft Teams, Zoom & VoIP Jitter on toob 900Mbps Full Fibre UK Using Low-Latency WireGuard` (104 chars)
  > `.lead`: `Southampton and South Coast households on toob 900Mbps fibre pay low prices thanks to shared CGNAT IPv4 architecture, but carrier NAT translation timeouts disrupt Zoom, Teams, and WebRTC work calls during evening hours.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Shorten bloated 104-char H1 to `<65` chars, remove `"Using Low-Latency WireGuard"` template tail, and fit `Teams, Zoom & VoIP` into `<=60` char `<title>`.
  - *Round 2 (Critique — Pillar B3/B9):* Use `"you/your"` framing in `.lead` and translate `"CGNAT translation timeouts"` into the recognizable symptom (*"brief mid-call audio freezes on Teams and Zoom"*).
  - *Round 3 (Refine — Critic Sign-off):* Approved — `<title>` `56c <=60`, `H1` `57c`, unique vs `brsk`/`youfibre`.
- **A-grade Final Iterated Rewrite:**
  > `Title` (56 chars): `toob Fibre UK: Fix Teams, Zoom & VoIP Drops | SWEEPR VPN`
  > `H1` (57 chars): `Fix Teams, Zoom & VoIP Call Drops on toob Full Fibre (UK)`
  > `.lead`: `Your toob 900 Mbps full-fibre line shares public IPv4 addresses via CGNAT. When those shared NAT mappings time out during busy evenings, Microsoft Teams, Zoom, and WebRTC calls stall for seconds at a time.`

### Item 2: `#direct-answer` GEO Block (`website/solutions/toob-full-fibre-uk-voip-teams-zoom-jitter.html:144`)
- **Before (`line 144`, 48 words):**
  > `Tunneling toob 900 Mbps FTTP traffic through SWEEPR VPN (lon01.wg.sweeprvpn.com, MTU 1420, 20s keepalive) anchors Microsoft Teams and Zoom calls behind a steady Docklands exit IP despite shared carrier CGNAT. In-tunnel 10.64.0.1 DNS and ChaCha20 encryption preserve clear voice and video call quality across three remote work devices.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add the crucial hardware note that stock Linksys Velop SPNMX42 lacks WireGuard (run SWEEPR on your work laptop, or plug a WireGuard router straight into toob's Adtran ONT).
  - *Round 2 (Critique — Pillar B1/B6 + CI Gate):* Preserve `lon01.wg.sweeprvpn.com`, `MTU 1420`, `20s`, `10.64.0.1`, and `3` devices within `[40, 60]` words.
  - *Round 3 (Refine — Critic Sign-off):* Verified at **46 words** (`40–60`w CI compliant). Approved.
- **A-grade Final Iterated Rewrite (46 words):**
  > `toob's bundled Linksys Velop lacks WireGuard, so run SWEEPR on your work laptop or plug a WireGuard router into the Adtran ONT via lon01.wg.sweeprvpn.com (MTU 1420, 20s keepalive, 10.64.0.1 DNS). A steady Docklands exit IP prevents CGNAT ICE restarts on Teams and Zoom across three devices.`

### Item 3: Diagnostic CLI `<pre>` & Linksys Comment Fix (`website/solutions/toob-full-fibre-uk-voip-teams-zoom-jitter.html:162-163, 172`)
- **Before (`lines 162–163, 172`):**
  > `lines 162–163`: `traceroute -n lon01.wg.sweeprvpn.com` / `wg show | grep -E "transfer|handshake"`
  > `line 172`: `# toob 900Mbps FTTP Linksys WAN profile`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix false `# Linksys WAN profile` comment (`172`) and add Windows `tracert` / GUI app check beside Linux `wg show`.
  - *Round 2 (Critique — Pillar B3/B7):* Mention toob's £8/mo static-IP alternative transparently as an opinionated engineering note (*"or skip the £8/mo static IP add-on and keep 3 work laptops protected everywhere"*).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > *Pre-code microcopy:* `toob's Linksys Velop SPNMX42 does not support WireGuard natively. Run SWEEPR directly on your Windows/macOS work machine—or swap the Velop for an OpenWrt/GL.iNet router connected straight to toob's Adtran ONT.`
  > `# Check hops to London Docklands (Windows: tracert -d lon01.wg.sweeprvpn.com)`
  > `traceroute -n lon01.wg.sweeprvpn.com`
  > `# Linux/Router CLI only — confirm 20s keepalive handshake stays under 180s:`
  > `wg show | grep -E "transfer|handshake"`
  > `line 172`: `# toob 900Mbps FTTP — Work Laptop or Adtran ONT Router Profile`

### Item 4: `.cta-strip` & `<aside>` Deduplication (`website/solutions/toob-full-fibre-uk-voip-teams-zoom-jitter.html:184, 187-188`)
- **Before (`lines 184, 187–188`):**
  > `line 184`: `Test first month for £1.99 (£12.49 monthly), lock six months at £48.99 (35% lower), or pick £74.99 annual access (50% savings, plus +£14.99/yr optional Wi-Fi Radar defense) covering 3 home/work machines with a 14-day return guarantee.`
  > `CTAs`: `Smooth Out toob Video Calls` (`/download`) | `Check WebRTC IP Leaks` (`/tools/leak-test`)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove duplicate `/tools/leak-test` link (`188` duplicates `<aside>` `210`); point secondary button to `/setup/gl-inet-travel-router` or `/setup/raspberry-pi-home-gateway` for Adtran ONT router swaps.
  - *Round 2 (Critique — Pillar B4/B7/B10):* Disclose 1-click cancellation on `£1.99` -> `£12.49/mo` and use crisp action verb on primary download CTA.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `line 184`: `Lock £74.99/yr (£6.25/mo, 0% renewal hikes) or test Month 1 for £1.99 (renews at £12.49/mo, 1-click cancel) across 3 work machines plus routers—backed by a 14-day refund guarantee. Optional Wi-Fi Radar & Smart-TV Shield: +£14.99/yr.`
  > `CTAs`: `Download Windows App (~723 KB)` (`/download`) | `See Router ONT Setup` (`/setup/openwrt-wireguard-router`)

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `line 25` JSON-LD OS Array:** Exposes `iOS` prior to App Store release and points to legacy `/SWEEPRVPN.exe`.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`:** `line 6` sits at `60` chars; Phase 3B updates to `6`, `139`, and `144` keep `title <=60c`, `#direct-answer` at `46w` (`40–60w`), and pairwise overlap `<30%`.

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** **Fix `Linksys Velop SPNMX42` false WAN profile (`line 172`) & Linux-only `wg show`/`traceroute` (`162–163`).** State clearly that stock Velop lacks WireGuard (use desktop app or swap router onto `Adtran ONT`) and add Windows `tracert`.
2. **[P1 | Effort: Low | Impact: High]** **Style `.sweepr-pre-copy` & `#mobileInstallHelperSheet` (`lines 26–82, 235` via `nav.js:173-199, 652`), then update `nav.js?v=91af9eb5`.** Clears twin `39×39px` SVGs and static mobile sheet flow.
3. **[P1 | Effort: Low | Impact: High]** **Route header `"Free 30s Wi-Fi Scanner"` (`106`) to `/tools/whats-on-my-wifi`, restore `/terms` + `/warrant-canary` in `217–234`, drop stray pipe (`231`), and pad `140`/`146` mobile targets `>=24×24px`.**
4. **[P1 | Effort: Low | Impact: Med]** **Trim `104c` `<h1>` (`139`), expand truncated `60c` `<title>` (`6`) to cover Zoom & VoIP, wrap VoIP table (`166`) in `.edge-scroll-mask`, and drop/contextualize Wi-Fi scanner row (`168`).**
5. **[P2 | Effort: Low | Impact: Med]** **Mark `iOS` pre-launch in `line 25`, prevent `768px` header wrap (`160.6px`), cap desktop `<p>` at `68ch`, and replace duplicate `/tools/leak-test` (`188` vs `210`) with `/setup/openwrt-wireguard-router`.** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
