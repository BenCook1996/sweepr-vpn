# Page Audit: `solutions--youfibre-uk-wifi-arp-spoofing-protection`

## 1. Header Metadata
- **Slug:** `solutions--youfibre-uk-wifi-arp-spoofing-protection`
- **URL Route:** `/solutions/youfibre-uk-wifi-arp-spoofing-protection`
- **File Path:** `website/solutions/youfibre-uk-wifi-arp-spoofing-protection.html` (`272` lines, `22,905` bytes)
- **Category:** `landing-seo` (`/solutions/*` ISP / Home Wi-Fi LAN Security pSEO spoke)
- **Template Architecture:** Embedded `#070b14` CSS shell (`inline-dark`); excludes `tailwind.min.css`, `style.css`, and `pricing-config.js`, and loads superseded `nav.js?v=e9ff01fc` (`91af9eb5` present locally).
- **Overall Grade:** **D+** (*Visibly AI-Generated / High Friction* — conflates **Layer-2 local Wi-Fi ARP spoofing** with **Layer-3 WAN WireGuard encryption** (`line 168`), recommends third-party `nmap -sn` (`line 163`) contradicting SWEEPR's own anti-nmap scanner positioning, carries a `106`-char keyword-stuffed H1 (`line 139`), lowercase `"arp spoofing"` in meta (`lines 7, 13, 21, 98`), `106ch` median desktop prose width (widest median in cluster), `351/350px` mobile table edge (`withoutMaskCount: 1`), and `inline-dark` `<pre>` dual-SVG + `#mobileInstallHelperSheet` + `/download` nav bugs)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D+**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - At `1440×900` (`HTTP 200`, `1425px` scrollWidth, `-15px` X-delta), `4` of `6` prose blocks breach `75ch` (**`106ch` median — widest in cluster**; `119ch` peak), the `77px` bar clears `<main>` (`0px` overlap), text contrast bottoms at `5.7:1` (`0` fails), `7/28` controls sit `<44px` (`2 <24px`), and the LAN security table measures `978/980px` (`withoutMaskCount: 1`).
  - At `768×1024` (`HTTP 200`, `753px` scrollWidth, `-15px` delta), the header wraps to `160.6px` (`0px` collision), `4/6` prose zones exceed `75ch` (`87ch` peak, `79ch` med), contrast maintains `5.7:1`, `7/28` targets sit `<44px` (`2 <24px`), and the table sits at `711/713px` (`withoutMaskCount: 1`).
  - At `390×844` (`HTTP 200`, `390px` scrollWidth, `0px` X-delta), the header holds `77px` (`0px` overlap), copy hits `40ch` max (`39ch` med), `3/24` targets miss `44px` (`2 <24px`: `#eeat-author-byline` `277×22px`, `#direct-answer` link `284×18px`), and the LAN table hits `351px` against its `350px` parent (`ov=0` within `1px` border tolerance, `withoutMaskCount: 1`).
  - **Client-side `nav.js` failures:** Live Chromium (`lines 173–199`) draws unstyled `39×39px` copy/check icons side by side beneath both the ARP (`160–163`) and multi-gig WAN (`171–180`) snippets; phone UAs push `#mobileInstallHelperSheet` (`652`) statically past `<footer>`, and `#mobileNavDrawer` leaks open across resizes (`530`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **H1 (`line 139`):** `"Protect Your Devices on YouFibre UK 1Gbps–8Gbps Full Fibre From ARP Spoofing, Sniffing & Unknown Intruders"` (`106` chars) reads like an AI keyword-stuffed headline, and `.cta-strip` (`184`) is generic pricing prose.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Names `AS209386`, `Arris NVG578LX / eero Pro 6E (1–8Gbps)` (`151`), Layer-2 broadcast domain, gratuitous ARP replies (`157`), MAC/OUI vendor fingerprinting (`152, 168`), Smart-TV ACR Shield, and links to `/tools/whats-on-my-wifi` (`210`) + `/guides/detect-unknown-devices-on-home-wifi` (`188`).
  - **Gaps:**
    1. **Layer-2 vs. Layer-3 Networking Boundary Blurred (`lines 168, 171–180`):** Table row 3 (`168`) says `Lateral ARP Cache Spoofing: Cleartext local traffic exposed -> End-to-end encrypted WireGuard`. Technically, WireGuard encrypts **internet/WAN payloads** leaving your laptop (so an ARP-spoofing neighbor cannot sniff your browser/SSH traffic), **but WireGuard does NOT prevent Layer-2 ARP cache poisoning itself or encrypt local LAN shares/printers** (`192.168.1.0/24` stays local unless `AllowedIPs` breaks LAN access). Meanwhile, **SWEEPR's 30s Wi-Fi Scanner + Wi-Fi Radar** detects unknown MACs/OUI changes on the subnet! Explaining that exact distinction turns commodity copy into standout Proof of Work.
    2. **Contradicts SWEEPR's Own Anti-`nmap` Positioning (`line 163`):** Tells readers to run `nmap -sn 192.168.1.0/24` (`163`) — requiring third-party `nmap`/`Npcap` installation — right after claiming SWEEPR is the built-in 30-second scanner (`144, 158`)!
    3. **8Gbps Throughput Caveat Missing:** Mentions `1Gbps–8Gbps` (`139, 151`) without noting that YouFibre's `8Gbps` symmetrical tier exceeds consumer `1Gbps` router CPUs (only high-end x86/NICs or direct desktop WireGuard sustain multi-gigabit ChaCha20).
- **Mechanism Over Adjectives:** Good L2 concepts (`gratuitous ARP`, `OUI tag`), undercut by `"Hardware AES/ChaCha20 at 1420 MTU"` (`153` — WireGuard uses **ChaCha20-Poly1305**, NOT AES! Mentioning `"Hardware AES"` in a WireGuard spec card is inaccurate).
- **AI Clichés Detected:** `3` em-dashes (`lines 141, 157, 184`), `rounded-full` pill (`138`), generic `.grid-3` (`150–153`), `17.10%` overlap vs `toob`.
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **WireGuard Cipher Error (`line 153`):** Bento card claims **`Hardware AES/ChaCha20`**. Standard Kernel WireGuard uses **ChaCha20-Poly1305** exclusively (`protected-registry.json:2514`), never AES.
  - **Lowercase Acronym in Meta (`lines 7, 13, 21, 98`):** `"from arp spoofing"` lowercase in `<meta description>`, `og:description`, `twitter:description`, and `TechArticle.description`.
  - **`iOS` Pre-Launch & Legacy `.exe` (`line 25`):** Lists `iOS` unconditionally (`#220/#240`) and `https://sweeprvpn.com/SWEEPRVPN.exe`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Pass** | `#direct-answer` (`142–148`, 48w) front-loads the free 30s LAN scanner (`OUI`/`ARP`) + Wi-Fi Radar + `1420`-MTU WireGuard cleanly. |
| **B2. Scannability** | **Needs Work** | `106`-char H1 (`139`) wraps heavily; desktop median prose is **`106ch`** (`max: 119ch`, `4 / 6` blocks `>75ch`); tablet has `4 / 6` blocks `>75ch` (`max: 87ch`). |
| **B3. Plain Everyday Language** | **Fail** | `XGS-PON`, `Layer-2 broadcast domain` (`141`), `gratuitous ARP replies` (`157`), `OUI tag` (`168`), and `Hardware AES/ChaCha20` (`153` — wrong cipher!) need plain-English labels + accurate L2 vs. L3 explanation. |
| **B4. Action-Oriented Labels** | **Needs Work** | `Scan Your Wi-Fi LAN Free` (`187` -> `/download`) and `Inspect YouFibre LAN →` (`210` -> `/tools/whats-on-my-wifi`) are good verbs, though nav `Free 30s Wi-Fi Scanner` (`106`) points to `/download` instead of `/tools/whats-on-my-wifi`! |
| **B5. User Outcomes Over Features** | **Needs Work** | Focuses heavily on `XGS-PON` and `ARP cache poisoning` instead of the everyday homeowner outcome: spotting unfamiliar phones/cameras on home Wi-Fi and keeping laptops encrypted. |
| **B6. Progressive Disclosure** | **Needs Work** | Pushes Windows `arp -a | findstr` + third-party `nmap -sn` (`162–163`) before surfacing the zero-install browser MAC checker (`/tools/whats-on-my-wifi`, buried in `<aside>` `210`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | `arp -a | findstr /R "dynamic static"` (`162`) is **Windows-only** (fails on macOS/Linux); `nmap -sn` (`163`) fails unless user installs Nmap; zero Authenticode/zero-admin reassurance near `/download` (`187, 211`); no clarification that `Wi-Fi Radar` is `+£14.99/yr` on top of Pro (`184`). |
| **B8. Consistent Voice / Tone** | **Needs Work** | Technical tone clashes with inaccurate `Hardware AES` (`153`) and `nmap` recommendation (`163`) while selling a no-nmap scanner. |
| **B9. Conversational "You/Your" Framing** | **Pass** | Strong `"Your Devices"` (`139`), `"your broadband router"` (`157`), `"Your Wi-Fi"` (`187`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `30-second` / `30s` 5 times (`144, 158, 168, 211`, nav `106`); repeats `/download` in `106, 110, 187, 211`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Widest-Median Prose & `351/350px` Table Flush:**
  - Desktop prose (`1440×900`) reaches a **`106ch` median** (`119ch` peak across `4/6` over-wide containers)—the widest reading measure in this cluster—paired with a `106`-char `<h1>` (`139`).
  - On `390×844`, `YouFibre Home LAN Security Posture` (`165–169`) stretches `351px` inside its `350px` wrapper (`withoutMaskCount: 1`), while `#eeat-author-byline` (`22px`) and `#direct-answer` (`18px`) drop under `24px`.
- **Technical Mislabeling & `nav.js` Render Defects:**
  - Bento card (`153`) prints `"Hardware AES/ChaCha20"`, and code block (`163`) tells homeowners to install `nmap -sn`.
  - Real-UA `nav.js:173-199` places twin `39×39px` copy/check icons below the ARP (`160–163`) and WAN (`171–180`) boxes; mobile UA pushes `#mobileInstallHelperSheet` (`652`) under `<footer>`; `768px` `.nav` wraps (`160.6px`); `rounded-full` chip (`138`), empty lines (`192–193`), stray `|` (`231`), and omitted `/terms` + `/warrant-canary` (`217–234`) add clutter.

### What to Delete / Cut (Exact Line Ranges)
- **Remove `"Hardware AES/"` from bento (`line 153`)** — WireGuard enforces `ChaCha20-Poly1305` only (`protected-registry.json:2514`).
- **Drop third-party `nmap -sn 192.168.1.0/24` (`line 163`)** — swap in built-in OS `ip -4 neigh show` / `arp -an` beside SWEEPR's local 30s scanner.
- **Trim `106`-char `<h1>` excess (`line 139`)** and fix lowercase `"arp spoofing"` metadata (`lines 7, 13, 21, 98`).
- **Fix `"Free 30s Wi-Fi Scanner"` nav href (`line 106` -> `/tools/whats-on-my-wifi`)** and delete orphan footer pipe (`line 231`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | `106ch` median desktop lines, flush `351/350px` mobile table edge (`166`), and twin-SVG ARP copy buttons (`160, 171`) erode craft. |
| | 2. Common Region | **Pass** | Contained dark panels clearly frame `#direct-answer` (`142`), XGS-PON breakdown (`157`), `.cta-strip` (`182`), and `<aside>` (`202`). |
| | 3. Proximity | **Needs Work** | Undersized mobile links at `140` (`22px`) and `146` (`18px`) plus tight `220–232` footer rows create accidental tap risk. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Long `106`-char `<h1>` (`139`) combined with `106ch` median prose (`1440px`) increases visual complexity. |
| | 5. Similarity | **Needs Work** | Three distinct button labels (`106`, `187` `"Scan Your Wi-Fi LAN Free"`, `211` `"Install Wi-Fi Scanner"`) all point to `/download`, while white `#mobileNavDrawer` (`119`) clashes with `#070b14`. |
| | 6. Uniform Connectedness | **Pass** | `YouFibre Home LAN Security Posture` rows (`165–169`) and `#direct-answer` accent border (`145`) visually tie security checks. |
| | 7. Von Restorff Effect | **Needs Work** | Three green `.btn` CTAs (`110`, `187`, `210` `"Inspect YouFibre LAN →"`) fight for top visual salience. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | Header (`106–110`), `4` manuals (`Gigaclear`, `toob`, `Raspberry Pi`, `Samsung`, `196–199`), `.cta-strip` (`187–188`), `<aside>` (`210–211`), and `12` footer links crowd decisions. |
| | 9. Chunking | **Fail** | `106ch` median (`119ch` max at `1440px`) breaks optimal `45–75ch` reading chunks across 4 of 6 paragraphs. |
| | 10. Cognitive Bias (Trust/Honesty) | **Needs Work** | Stating `Hardware AES/ChaCha20` (`153`) and implying WireGuard halts Layer-2 ARP spoofing itself (`168`) hurts security credibility. |
| | 11. Cognitive Load | **Needs Work** | Dense terms (`XGS-PON`, `gratuitous ARP`, `OUI tag`, `ACR Telemetry`, `findstr`, `nmap`) hit homeowners without plain-English cues. |
| | 12. Flow | **Needs Work** | Directing homeowners to install `nmap` (`163`) before surfacing SWEEPR's instant browser OUI lookup (`210`) derails flow. |
| | 13. Goal-Gradient Effect | **Pass** | Walks naturally from scanner hook (`144`) -> ARP command (`160`) -> WireGuard config (`171`) -> LAN inspector (`210`). |
| | 14. Hick's Law | **Needs Work** | Competing actions—`Scan Your Wi-Fi LAN Free` (`187`), `Check Unknown Devices Guide` (`188`), and `Inspect YouFibre LAN` (`210`)—blur next steps. |
| | 15. Mental Model | **Fail** | Mixes Layer-2 local ARP anomaly detection (`Wi-Fi Radar`) with Layer-3 WAN encryption (`WireGuard`, `168`) and claims `Hardware AES` (`153`). |
| | 16. Miller's Law | **Needs Work** | Multi-line guide titles (`Gigaclear`, `toob`, `Raspberry Pi`, `Samsung`, `196–199`) sit above `12` footer links (`220–232`). |
| | 17. Peak-End Rule | **Pass** | Finishes cleanly on task-matched `Inspect YouFibre LAN →` (`/tools/whats-on-my-wifi`, `210`). |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`142–148`) immediately pulls first-fold focus onto the 30s ARP/OUI scan. |
| | 19. Serial Position Effect | **Pass** | Opens on free 30s LAN discovery (`144`) and closes with browser MAC vendor inspection (`210`). |
| | 20. Working Memory | **Needs Work** | Forces readers to decode `arp -a` MAC hex strings manually when `/tools/whats-on-my-wifi` resolves OUI vendors automatically. |
| | 21. Zeigarnik Effect | **Pass** | Warning about hidden smart gadgets and Smart-TV ACR beacons (`141, 168`) sparks immediate scan curiosity. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Single `22.9 KB` static file plus `speculationrules` (`236–270`) renders with zero client bundle delay. |
| | 23. Fitts's Law | **Fail** | Tiny `#eeat-author-byline` (`277×22px`) and `#direct-answer` (`284×18px`) links fail `24px` phone rules, `7` desktop/tablet items sit `<44px`, and `<pre>` buttons duplicate SVGs. |
| | 24. Jakob's Law | **Needs Work** | `Free 30s Wi-Fi Scanner` (`106`) routes to `/download` instead of `/tools/whats-on-my-wifi`, while `768px` nav stacks to `160.6px`. |
| | 25. Occam's Razor | **Needs Work** | Prescribing `nmap -sn` (`163`) adds heavy third-party setup when SWEEPR's own tool eliminates `nmap` entirely. |
| | 26. Paradox of the Active User | **Needs Work** | macOS/Linux readers copying `arp -a | findstr` (`162`) immediately hit `findstr: command not found`. |
| | 27. Pareto Principle | **Pass** | Prioritizes ARP table inspection, OUI vendor matching, and WAN payload encryption. |
| | 28. Parkinson's Law | **Pass** | Bounded `272`-line layout keeps reading effort manageable. |
| | 29. Postel's Law | **Needs Work** | Accepts only Windows `findstr` syntax (`162`) and omits `pricing-config.js` currency switching. |
| | 30. Tesler's Law | **Needs Work** | Forces manual `nmap` installation (`163`) instead of surfacing SWEEPR's unprivileged scanner or zero-install browser tool first. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `Free 30s Wi-Fi Scanner` (`106`), `Scan Your Wi-Fi LAN Free` (`187`), and `Install Wi-Fi Scanner` (`211`) give three mismatched names to `/download`. |
| | 32. Visibility of System Status | **Fail** | Live Chrome (`nav.js:173-199`) paints `.icon-copy` alongside `.icon-check` on `<pre>` triggers (`160, 171`), breaking copy confirmation. |
| | 33. Error Prevention | **Needs Work** | Uncapitalized `arp spoofing` (`7`), wrong `Hardware AES` (`153`), unmasked `351/350px` table (`166`), and stale `nav.js?v=e9ff01fc`. |
| | 34. Fogg Behavior Model | **Needs Work** | Home-network security motivation is high, **but** prescribing `nmap` (`163`) drops ability relative to SWEEPR's zero-admin `~723 KB` scanner. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 1 (YouFibre LAN audit discovery) hands off to the free PLG hook (`/download` 30s scanner & `/tools/whats-on-my-wifi`) before Stage 2 (`+£14.99/yr` Wi-Fi Radar upgrade)—though `184` omits `£12.49/mo` 1-click cancel clarity and `187` blurs free scanner vs. full VPN trial.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Sub-minute via `/tools/whats-on-my-wifi` or the `~723 KB` unprivileged scanner, needlessly slowed when copy tells readers to install `nmap` (`163`).
  2. **Self-Serve to Support Handoffs:** Cross-links `/guides/detect-unknown-devices-on-home-wifi` (`188`) and footer `/support` (`229`), needing a clear browser-first vs. desktop-scanner fork.
  3. **Lifecycle Messaging Alignment:** Keeps canonical GBP numbers (`184`) across 3 devices + routers without loading `pricing-config.js`.
  4. **Involuntary Churn Prevention:** Acquisition spoke (N/A directly), though clearly separating the 100% free 30s scan from paid `£1.99` -> `£12.49/mo` renewal (`184`) prevents unwanted signups.
- **Responsive Telemetry (`1440 / 768 / 390`):** Zero X-overflow; `768px` header stacks (`160.6px`); `1440px` prose reaches `106ch` med / `119ch` max; `390px` carries `2 <24px` targets (`140, 146`) and a flush `351/350px` table (`withoutMaskCount: 1`).
- **Privacy & Legal Irony Check:** GA4 (`90–96`) documented in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`98, 218`) accurate; footer (`217–234`) drops `/terms` and `/warrant-canary`, and copy should state explicitly that 30s Wi-Fi scans stay 100% local.
- **OS & Multi-OS Edge States:** `SoftwareApplication` (`25`) names pre-launch `iOS` (`#220/#240`) and `/SWEEPRVPN.exe`; `nmap`/`findstr` (`162–163`) omit macOS/Linux native `arp -an`/`ip neigh` and phone `/tools/whats-on-my-wifi` flows.
- **Technical SEO, CWV & Accessibility:** `<title>` (`55c <=60`), `<meta>` (`118c <=160`), `#direct-answer` (`48w`), `og-solutions.png`, `speculationrules` (`236–270`), zero `FAQPage`/`HowTo`, zero heading skips; **outdated** `nav.js?v=e9ff01fc` (`91af9eb5` local); **WCAG 2.2 AA Fail** on SC 2.5.8 (`22px`/`18px` links at `390px`) and broken `<pre>` copy SVGs.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Meta Description, `<h1>` & Bento Cipher Accuracy (`website/solutions/youfibre-uk-wifi-arp-spoofing-protection.html:7, 139, 153`)
- **Before (`lines 7, 139, 153`):**
  > `Meta (7)`: `Protect Your Devices on YouFibre UK 1Gbps–8Gbps Full Fibre (AS209386) from arp spoofing, sniffing & unknown intruders.` (118 chars)
  > `H1 (139)`: `Protect Your Devices on YouFibre UK 1Gbps–8Gbps Full Fibre From ARP Spoofing, Sniffing & Unknown Intruders` (106 chars)
  > `Bento (153)`: `Hardware AES/ChaCha20 at 1420 MTU`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix lowercase `"arp spoofing"`, tighten `106`-char H1 to `<65` chars, and remove false `"Hardware AES/"` from WireGuard bento (`153`).
  - *Round 2 (Critique — Pillar A + B3/B5):* Expand meta cleanly (`<=160c`) to surface the free 30s local Wi-Fi scanner + L3 WireGuard payload encryption accurately.
  - *Round 3 (Refine — Critic Sign-off):* Approved — accurate cryptography, zero bloat.
- **A-grade Final Iterated Rewrite:**
  > `Meta (7)` (145 chars): `Spot unknown devices and guard YouFibre UK (AS209386) laptops against ARP-spoof sniffing using SWEEPR's free 30s LAN scan and 1420 MTU WireGuard.`
  > `H1 (139)` (57 chars): `Stop Wi-Fi Sniffing & Spot Unknown Devices on YouFibre UK`
  > `Bento (153)`: `ChaCha20-Poly1305 AEAD at 1420 MTU`

### Item 2: `#direct-answer` GEO Block (`website/solutions/youfibre-uk-wifi-arp-spoofing-protection.html:144`)
- **Before (`line 144`, 48 words):**
  > `Run SWEEPR's free 30-second LAN scanner to audit ARP tables and flag unknown MAC vendors on multi-gig YouFibre AS209386 networks before lateral spoofing occurs. Pairing live Wi-Fi Radar with 1420-MTU WireGuard (lon01.wg.sweeprvpn.com) and 10.64.0.1 DNS isolates laptops and Smart TVs safely across three simultaneous household devices and routers.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix the L2-vs-L3 claim (`"isolates laptops"` -> clearly separate **local ARP/OUI detection** from **WireGuard encrypting WAN traffic against LAN sniffers**).
  - *Round 2 (Critique — Pillar A + B1/B3 + CI Gate):* Keep `AS209386`, `lon01.wg.sweeprvpn.com`, `MTU 1420`, `10.64.0.1`, and `3` devices within `[40, 60]` words.
  - *Round 3 (Refine — Critic Sign-off):* Padded from `40` words to **44 words** (+4 meaningful YouFibre/Wi-Fi/ChaCha20 words for a 4-word buffer above the `40`-word CI minimum, `<30%` 5-gram overlap vs all 22 peers). Approved.
- **A-grade Final Iterated Rewrite (44 words):**
  > `On YouFibre AS209386, SWEEPR's free 30-second local Wi-Fi scanner reads home ARP tables to flag unfamiliar MAC vendors, while ChaCha20 WireGuard via lon01.wg.sweeprvpn.com (MTU 1420, 10.64.0.1 DNS) encrypts outbound internet traffic so ARP-spoofing neighbours cannot inspect your payloads across three devices and compatible routers.`

### Item 3: Replace `nmap` CLI & Fix Table L2/L3 Claim (`website/solutions/youfibre-uk-wifi-arp-spoofing-protection.html:162-163, 168`)
- **Before (`lines 162–163, 168`):**
  > `<pre>`: `arp -a | findstr /R "dynamic static"` / `nmap -sn 192.168.1.0/24`
  > `Table Row 3 (168)`: `Lateral ARP Cache Spoofing | Cleartext local traffic exposed | End-to-end encrypted WireGuard`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove third-party `nmap` (`163`) and Windows-only `findstr` ambiguity; replace with native Windows/macOS/Linux `arp`/`ip neigh` commands plus a pointer to SWEEPR's zero-admin scanner.
  - *Round 2 (Critique — Pillar A + B3/B7):* Rewrite Table Row 3 (`168`) honestly: WireGuard encrypts **internet-bound payloads** against LAN ARP sniffers, while Wi-Fi Radar watches for MAC/ARP changes.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > *Pre-code microcopy:* `You don't need to install Nmap or Npcap—SWEEPR's ~723 KB Windows scanner runs locally without admin rights, or run these built-in OS checks:`
  > `# Windows: arp -a`
  > `# macOS:   arp -an`
  > `# Linux:   ip -4 neigh show`
  > `Table Row 3 (168)`: `LAN ARP Sniffing Risk` | `Plaintext HTTP/DNS visible to local spoofers` | `Internet payloads encrypted via WireGuard + MAC alerts`

### Item 4: `.cta-strip` Pricing Clarity & Action Consistency (`website/solutions/youfibre-uk-wifi-arp-spoofing-protection.html:184, 187`)
- **Before (`lines 184, 187`):**
  > `line 184`: `Evaluate month one at £1.99 (£12.49 standard), choose £48.99 every six months (35% lower), or secure £74.99 annual service (50% cheaper) — adding full-time Wi-Fi Radar & Smart-TV ACR blocking is just +£14.99/yr for 3 endpoints with a 14-day refund commitment.`
  > `CTA (187)`: `Scan Your Wi-Fi LAN Free`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Clarify that the **30-second scanner is free** (zero account needed), while Pro WireGuard (`£74.99/yr` or `£1.99` -> `£12.49/mo` 1-click cancel) + `+£14.99/yr` Wi-Fi Radar adds continuous alerts & ACR blocking.
  - *Round 2 (Critique — Pillar B4/B7):* Add Windows Authenticode (`~723 KB, zero admin`) trust reassurance on CTA.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `line 184`: `The 30-second home Wi-Fi scan is 100% free and never leaves your PC. Add WireGuard across 3 devices plus routers for £74.99/yr (50% off, 0% hike) or £1.99 Month 1 (renews at £12.49/mo, 1-click cancel)—plus +£14.99/yr for real-time Wi-Fi Radar & Smart-TV ACR blocking (14-day refund).`
  > `CTA (187)`: `Download Free Scanner (~723 KB)`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `line 25` JSON-LD OS String:** Lists unreleased `iOS` client without pre-launch note and links legacy `/SWEEPRVPN.exe`.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`:** Updated text across `7`, `139`, and `144` preserves `meta <=160c`, `#direct-answer` at `44w` (`40–60w`), and `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** **Delete `"Hardware AES/"` cipher error (`line 153` -> `ChaCha20-Poly1305`), separate L2 ARP detection from L3 WireGuard WAN encryption (`168`), and cut `nmap -sn` (`163`) + Windows-only `findstr` (`162`).**
2. **[P1 | Effort: Low | Impact: High]** **Style `.sweepr-pre-copy` dual SVGs & `#mobileInstallHelperSheet` static drop (`lines 26–82, 235` via `nav.js:173-199, 652`), bumping `nav.js?v=91af9eb5`.**
3. **[P1 | Effort: Low | Impact: High]** **Fix header `"Free 30s Wi-Fi Scanner"` (`106` -> `/tools/whats-on-my-wifi`), restore `/terms` and `/warrant-canary` (`217–234`), cut orphan `|` (`231`), and expand `140`/`146` mobile targets `>=24×24px`.**
4. **[P1 | Effort: Low | Impact: Med]** **Trim `106`-char `<h1>` (`139`), capitalize `"ARP"` in meta (`7, 13, 21, 98`), and wrap `351/350px` LAN table (`166`) inside `.edge-scroll-mask`.**
5. **[P2 | Effort: Low | Impact: Med]** **Reduce desktop `<p>` measure from `106ch` median (`119ch` max) to `<=68ch`, fix `768px` header wrap (`160.6px`), and qualify `iOS` pre-launch in `line 25`.** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
