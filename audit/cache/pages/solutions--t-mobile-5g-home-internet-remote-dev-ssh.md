# Page Audit: `solutions--t-mobile-5g-home-internet-remote-dev-ssh`

## 1. Header Metadata
- **Slug:** `solutions--t-mobile-5g-home-internet-remote-dev-ssh`
- **URL Route:** `/solutions/t-mobile-5g-home-internet-remote-dev-ssh`
- **File Path:** `website/solutions/t-mobile-5g-home-internet-remote-dev-ssh.html` (`272` lines, `22,888` bytes)
- **Category:** `landing-seo` (`/solutions/*` ISP / CGNAT pSEO spoke — **P2-1 Held `CONSOLIDATE_301` Candidate**)
- **Template Architecture:** `inline-dark` (`#070b14` dark slate inline CSS; omits `tailwind.min.css`, `style.css`, and `pricing-config.js`; loads stale `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **D** (*Visibly AI-Generated / High Friction* — US T-Mobile 5G page served in `en-GB` with GBP-only pricing CTAs including `"Lock £74.99/yr Rate"` (`line 211`), copy-paste `"London 10Gbps RAM-only routing"` leak inside US `TechArticle.description` (`line 94`), P2-1 held `CONSOLIDATE_301` doorway status (`#129/#310`), broken human-UA `<pre>` dual-SVG copy buttons (`nav.js:173-199`), static `#mobileInstallHelperSheet` (`nav.js:652`), and missing `Arcadyan/Sagemcom` no-native-WireGuard hardware guidance)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **D**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), `header` sticky (`77px`, `overlapPx: 0`), `2 / 6` prose blocks `>75ch` (`max: 124ch`, `median: 75ch`), `minContrast: 5.7:1` (`0` contrast failures), `7 / 28` non-prose targets `<44px` (`2 <24px`), table `978px` vs `980px` (`withoutMaskCount: 1`).
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, sticky `header` wraps onto multiple rows (`navHeight: 160.6px`, `overlapPx: 0`), `3 / 6` prose blocks `>75ch` (`max: 93ch`, `median: 79ch`), `minContrast: 5.7:1`, `7 / 28` targets `<44px` (`2 <24px`), table `711px` vs `713px` (`withoutMaskCount: 1`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, sticky `header` (`77px`, `overlapPx: 0`), prose `max: 40ch` (`median: 38ch`), `3 / 24` non-prose targets `<44px` (`2 <24px`: `#eeat-author-byline` Canary link `277×22px` and `#direct-answer` test link `284×18px`), table `348px` vs `350px` (`overflowsParent: false`, `withoutMaskCount: 1`).
  - **Human-UA & Mobile-UA M2 Bugs (Inline-Dark Systemic):** Under non-webdriver Chrome (`nav.js:173-199`), both `<pre>` blocks (`lines 160–163`, `172–180`) render unstyled gray native copy buttons showing `.icon-copy` and `.icon-check` simultaneously (`39×39px` each); under mobile iOS/Android UA (`nav.js:652`), `#mobileInstallHelperSheet` lacks Tailwind CSS and renders `position: static` below `<footer>`; `#mobileNavDrawer` resize leak (`nav.js:530`) leaves `body.style.overflow = "hidden"`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Hero `<h1>` (`line 138`) & `.cta-strip` (`lines 182–190`):** `"Fix Dropping SSH, Kubernetes & Git Sessions on T-Mobile 5G Home Internet With Persistent WireGuard"` and the generic pricing paragraph (`line 184`) could be pasted onto Mullvad, ProtonVPN, or IVPN with zero product differentiation beyond `nyc01.wg.sweeprvpn.com` and `~723 KB` in the nav.
  - **`.lead` (`line 140`):** Names 464XLAT and NAT state timeouts accurately, **but** ends with generic `"every 90 seconds"` without proving a real T-Mobile AS21928 capture.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Names `AS21928`, `464XLAT`, `Arcadyan KVD21 / Sagemcom Fast 5688W` (`150`), `MTU = 1380`, `PersistentKeepalive = 15`, `US-NYC-01` (`nyc01.wg.sweeprvpn.com`), `US-LAX-01` (`143, 168`).
  - **Gaps:** Zero actual T-Mobile 5G `mtr` / `ping -M do` output trace (reason `sweeprvpn-master-seo-audit.html:2779` flags this page `D-`, `0` GSC impressions, `P2-1` consolidation candidate); no Windows Authenticode / SHA-256 (`B2D1A295...`) proof; no explanation of `us-lax` endpoint (`lax01.wg.sweeprvpn.com`) inside the `.conf` snippet (`line 178` hardcodes `nyc01`) for West Coast US users.
- **Mechanism Over Adjectives:** Strong protocol nouns (`464XLAT`, `CLAT`, `MTU 1380`, `PersistentKeepalive = 15`), undercut by unsubstantiated absolutes (`"Persists indefinitely"`, `line 168`; `"wide open 24/7"`, `line 157` — a 5G cell handoff or IPv6 prefix rotation on T-Mobile can still briefly stall or drop TCP sockets).
- **Opinionated POV:** Weak — omits the obvious engineering truth that T-Mobile's `Arcadyan KVD21` and `Sagemcom Fast 5688W` lack bridge mode and native WireGuard, so router-level WireGuard creates double-NAT unless installed per-workstation.
- **AI Clichés Detected:** `1` em-dash (`line 156`: `rapidly—leaving`), `rounded-full` pill badge (`line 137`), formulaic 3-card `.grid-3` bento (`149–153`), unformatted parenthetical USD fragment (`~$15.99 USD`, `line 184`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Severe US Currency & Locale Drift (`lines 2, 11, 25, 94, 106, 184, 211`):** Page targets **US T-Mobile 5G Home Internet (`AS21928`)**, yet sets `<html lang="en-GB">` (`2`), `og:locale="en_GB"` (`11`), `SoftwareApplication.offers.priceCurrency="GBP"` (`25`), nav `Pricing (£1.99 Trial)` (`106`), `.cta-strip` GBP-primary (`£1.99 / £12.49 / £48.99 / £74.99 / +£14.99/yr` with only `~$15.99 USD` parenthetical at `184`), and `<aside>` CTA **`Lock £74.99/yr Rate`** (`211`)! Canonical USD prices per `protected-registry.json:2401-2410` (`$2.99` intro / `$15.99/mo` / `$61.99/6mo` / `$95.99/yr` + `+$19.99/yr` add-on) are missing, and `pricing-config.js` is not even loaded.
  - **Copy-Paste UK POP Error in `TechArticle.description` (`line 94`):** Claims `"London 10Gbps RAM-only routing"` inside structured data for a US T-Mobile page!
  - **`iOS` Pre-Launch & Legacy `.exe` Path (`line 25`):** `SoftwareApplication.operatingSystem` lists `iOS` unconditionally (`#220/#240` conflict) and `downloadUrl` points to legacy root `/SWEEPRVPN.exe` instead of `/download/SWEEPRVPN.exe` or `/download`.
  - **Unverified `P3-3` Claim (`lines 140, 168`):** `"Evicted after 60–90s silence"` / `"every 90 seconds"` lacks captured trace evidence.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`141–147`, 48w) summarizes `464XLAT`, `MTU 1380`, and `15s` keepalive cleanly, **but** the page waits until `line 172` for the WireGuard config and never leads with *"Install on your dev laptop (not the T-Mobile gateway)"*. |
| **B2. Scannability** | **Needs Work** | At `1440px`, `2 / 6` prose blocks exceed `75ch` (`max: 124ch`); at `768px`, `3 / 6` exceed `75ch` (`max: 93ch`). Section 1 (`156–157`) and `.cta-strip` (`184`) are unchunked prose walls. |
| **B3. Plain Everyday Language** | **Needs Work** | `464XLAT`, `CLAT`, `AS21928` (`137–157`) lack a 1-phrase plain-English gloss (*"T-Mobile's IPv6-to-IPv4 translation layer"*). `ssh -o TCPKeepAlive=yes` (`163`) misleads developers because OpenSSH `ServerAliveInterval 15` (not `TCPKeepAlive`) is what actually sends encrypted application-layer keepalives inside idle tunnels. |
| **B4. Action-Oriented Labels** | **Needs Work** | `Inspect Linux CLI Setup` (`188`) is passive; `Lock £74.99/yr Rate` (`211`) uses GBP for a US developer; nav `Free 30s Wi-Fi Scanner` (`105`) links to `/download` instead of `/tools/whats-on-my-wifi`. |
| **B5. User Outcomes Over Features** | **Pass** | Hero and `#direct-answer` stay anchored on keeping `SSH`, `kubectl`, and `Git` alive without `Broken pipe` disconnects. |
| **B6. Progressive Disclosure** | **Needs Work** | Presents `US-NYC-01` only in `<pre>` (`178`) without mentioning West Coast `us-lax` (`lax01.wg.sweeprvpn.com`) or explaining workstation-client vs. downstream-router topology before showing CLI commands. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero guidance that `Arcadyan KVD21` and `Sagemcom Fast 5688W` (`150`) have **no WireGuard client and no bridge mode** (so developers should install SWEEPR on macOS/Windows/Linux directly, or expect double-NAT on a downstream GL.iNet router). Zero Windows/macOS equivalents for Linux-only `ping -c 5 -M do -s 1352` (`161`). |
| **B8. Consistent Voice / Tone** | **Needs Work** | Technical engineering tone (`140–180`) clashes with UK-priced boilerplate `.cta-strip` (`184`) and `London 10Gbps` schema error (`94`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Line `156` uses `"your developer laptop"`, while `.lead` (`140`), `#direct-answer` (`143`), and `line 157` revert to impersonal third-person. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `MTU 1380` + `15s keepalive` across `title`, `meta`, `badge`, `#direct-answer`, `grid-3`, Section 1, table, and `.conf`; repeats `/download` in nav (`105, 109`), `.cta-strip` (`187`), and drawer (`132`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Split Design System:** Uses the legacy `inline-dark` `#070b14` stylesheet (`lines 26–82`) while `style.css` / core pages use Warm Mineral Paper light mode, and `#mobileNavDrawer` (`line 118`) pops open as bright `#ffffff` over a dark page.
- **Live M2 Human-UA Bugs (`viewport-inspection.md` §2):**
  - **`<pre>` Copy Button Dual-SVG Bug (`nav.js:173-199`):** Because `style.css` is omitted, both `<pre>` blocks (`lines 160–163`, `172–180`) inject an unstyled gray native button under real Chrome UAs with **both** `.icon-copy` and `.icon-check` visible simultaneously (`39×39px` each).
  - **`#mobileInstallHelperSheet` Static Flow (`nav.js:652`):** Without `tailwind.min.css`, mobile iOS/Android UAs render the install sheet statically below `<footer>` instead of fixed at viewport bottom.
- **Tablet & Mobile Layout Friction:**
  - At `768×1024`, `.nav` (`line 32`) wraps `.nav-links` onto multiple rows, inflating sticky `<header>` to **`160.6px`** (`>15%` of screen height).
  - At `390×844`, `table` (`lines 166–169`, `348px` vs `350px`) lacks `.edge-scroll-mask` (`withoutMaskCount: 1`); `#eeat-author-byline` link (`277×22px`) and `#direct-answer` link (`284×18px`) fail WCAG `24×24px` target height.
  - At `1440×900`, `max: 124ch` prose lines (`lines 140, 143, 156, 184`) exceed the `45–75ch` readability ceiling.
- **AI Tells & Visual Clutter:**
  - `rounded-full` pill badge (`line 137`), empty whitespace lines (`lines 192–193`), stray `|` separator before `Google Preferred Sources` (`line 231`), and missing `/terms` + `/warrant-canary` links in `<footer>` (`lines 217–234`).

### What to Delete / Cut (Exact Line Ranges)
- **Delete GBP-only pricing & `"Lock £74.99/yr Rate"` on this US page (`lines 106, 184, 211`)** — replace with canonical USD (`$2.99` intro / `$15.99/mo` / `$61.99/6mo` / `$95.99/yr` + `+$19.99/yr` add-on) or load `pricing-config.js` with `USD` default.
- **Delete `"London 10Gbps RAM-only routing"` copy-paste leak in `TechArticle.description` (`line 94`)** — replace with `US-NYC-01 / US-LAX-01 10Gbps RAM-only routing`.
- **Delete broken `ssh -o TCPKeepAlive=yes dev-box` snippet (`line 163`)** — replace with real OpenSSH `ServerAliveInterval 15` / `ServerAliveCountMax 10` + Windows/macOS `ping` flags.
- **Delete misleading `/download` href on `"Free 30s Wi-Fi Scanner"` (`line 105`)** — point to `/tools/whats-on-my-wifi`, and remove stray `|` (`line 231`).
- **Delete or consolidate the entire doorway page post-stabilization (`[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]`)** unless real AS21928 `mtr` packet captures are published.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Broken unstyled `<pre>` dual-SVG copy buttons under human UA (`160, 172`), `160.6px` wrapped tablet header (`768px`), and white mobile drawer (`118`) on dark `#070b14` page. |
| | 2. Common Region | **Pass** | `.card`, `#direct-answer`, `.cta-strip`, and `.journey-card` (`141, 156, 182, 202`) cleanly enclose distinct sections. |
| | 3. Proximity | **Needs Work** | Footer links (`220–232`) and inline links (`139, 145`) lack adequate mobile vertical tap spacing (`22px`/`18px` height). |
| | 4. Prägnanz (Simplicity) | **Needs Work** | `.cta-strip` (`184`) packs 4 GBP prices + 1 USD parenthetical + add-on + device limit + refund into one dense sentence. |
| | 5. Similarity | **Fail** | `inline-dark` theme (`#070b14`) clashes with `glass-nav/TW` light pages and `#mobileNavDrawer` white surface (`118`); nav `Pricing (£1.99)` contradicts US T-Mobile audience. |
| | 6. Uniform Connectedness | **Pass** | Table rows (`166–169`) and `#direct-answer` action border (`144`) tie related items together. |
| | 7. Von Restorff Effect | **Needs Work** | Two `.btn` + `.btn-outline` pairs (`187–188`, `210–211`) plus nav `.btn` (`109`) compete for primary emerald accent attention. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `5` nav links + `4` cross-cluster links + `2` `.cta-strip` CTAs + `2` `<aside>` CTAs + `12` footer links, plus 4 pricing tiers jammed into `line 184`. |
| | 9. Chunking | **Needs Work** | `max: 124ch` prose lines (`140, 143, 184`) and unchunked pricing prose (`184`). |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | Quotes GBP (`£1.99 / £74.99`) alongside `~$15.99 USD` (`184`) while hiding USD intro (`$2.99`) and USD annual (`$95.99`), and claims `"London 10Gbps"` in US `TechArticle` (`94`) and `"Persists indefinitely"` (`168`). |
| | 11. Cognitive Load | **Needs Work** | `464XLAT`, `CLAT`, `AS21928`, `-M do -s 1352` hit users without OS-specific or plain-English cues. |
| | 12. Flow | **Needs Work** | US developer hits GBP pricing (`106, 184, 211`), Linux-only `ping` (`161`), and no guidance on Arcadyan/Sagemcom lack of WireGuard UI. |
| | 13. Goal-Gradient Effect | **Pass** | Diagnostic (`160`) -> comparison (`166`) -> WireGuard `.conf` (`172`) -> leak check (`210`) forms a logical progression. |
| | 14. Hick's Law | **Needs Work** | `.cta-strip` pushes `/download` vs `/setup/linux-cli-wireguard` (`187–188`), then `<aside>` immediately pushes `/tools/leak-test` vs `/pricing` (`210–211`). |
| | 15. Mental Model | **Needs Work** | Omits that `Arcadyan KVD21 / Sagemcom Fast 5688W` cannot import `.conf` files, leaving users unsure *where* to paste lines `172–180`. |
| | 16. Miller's Law | **Needs Work** | `12` footer links (`220–232`) and `5`-tier pricing string (`184`) exceed `7 ± 2` chunk comfort. |
| | 17. Peak-End Rule | **Needs Work** | Ends on `Lock £74.99/yr Rate` (`211`) in GBP on a US carrier page, creating currency friction at the end of the flow. |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`141–147`) captures top-of-page focus cleanly (`0px` nav overlap). |
| | 19. Serial Position Effect | **Pass** | Key `1380 MTU` + `15s keepalive` answer sits first (`141–147`), action card sits last (`202–214`). |
| | 20. Working Memory | **Needs Work** | Gives `1352` ICMP payload (`161`) without explaining `1352 + 28 (IP/ICMP) = 1380` math, and hardcodes `nyc01` without West Coast `lax01`. |
| | 21. Zeigarnik Effect | **Pass** | Framing the 90-second silent SSH pipe drop triggers strong curiosity to test and fix. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static HTML (`22.9 KB`) + `speculationrules` (`236–269`) renders fast. |
| | 23. Fitts's Law | **Fail** | `2` targets `<24px` (`18px`, `22px` at `390px`) and `7` targets `<44px` at `768/1440px`; human-UA `<pre>` copy icons render `39×39px` side-by-side in an unstyled native button. |
| | 24. Jakob's Law | **Needs Work** | Nav `"Free 30s Wi-Fi Scanner"` (`105`) routes to `/download` instead of `/tools/whats-on-my-wifi`; `160.6px` wrapped tablet header breaks nav expectations. |
| | 25. Occam's Razor | **Needs Work** | `.cta-strip` (`184`) + `<aside>` (`202–214`) duplicate conversion blocks just 12 lines apart. |
| | 26. Paradox of the Active User | **Needs Work** | Developers jump straight to `<pre>` (`160–180`) and hit Linux-only `ping -M do` (`161`) and incomplete `TCPKeepAlive=yes` (`163`). |
| | 27. Pareto Principle | **Pass** | Focuses cleanly on the 2 settings that matter on 5G (`MTU = 1380`, `PersistentKeepalive = 15`). |
| | 28. Parkinson's Law | **Pass** | Concise `272`-line layout keeps reading time short. |
| | 29. Postel's Law | **Needs Work** | Lacks Windows/macOS equivalents for `ping -c 5 -M do -s 1352` (`161`) and fails to auto-localise GBP -> USD for US visitors. |
| | 30. Tesler's Law | **Needs Work** | Forces users to guess whether to configure the `Arcadyan KVD21` (impossible) or install the Windows/macOS client. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Fail** | Nav `Free 30s Wi-Fi Scanner` (`105`) goes to `/download`; `Lock £74.99/yr Rate` (`211`) contradicts US audience expectations. |
| | 32. Visibility of System Status | **Fail** | Broken human-UA `<pre>` copy button shows both Copy and Check SVGs simultaneously before clicking (`nav.js:173-199`); `#mobileNavDrawer` resize leaves `overflow: hidden`. |
| | 33. Error Prevention | **Fail** | Omits `ServerAliveInterval 15` (`163`); fails to warn that `Arcadyan/Sagemcom` gateways cannot import WireGuard `.conf`; uses `lang="en-GB"` (`2`) on a US page. |
| | 34. Fogg Behavior Model | **Needs Work** | High developer motivation (SSH drops), **but** Ability & Trust suffer from GBP-only CTAs (`211`), broken copy buttons, and missing Windows/macOS client clarity. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 1 (Discovery via US T-Mobile SSH search) -> Stage 2 (Checkout / Download). Severe drop-off risk between Stage 1 and Stage 2 because US visitors see `£1.99 / £74.99` (`106, 184, 211`) and `London 10Gbps` (`94`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Could offer instant Windows/macOS/Linux `.conf` download or `/tools/leak-test` up front, currently delayed by missing OS clarity (`Arcadyan` vs workstation).
  2. **Self-Serve to Support Handoffs:** Footer-only `/support` (`229`), no `/uninstall` or IPv6-leak troubleshooting handoff if 464XLAT leaks IPv6 outside tunnel.
  3. **Lifecycle Messaging Alignment:** Completely misaligned for US currency (`GBP` hardcoded without `pricing-config.js`).
  4. **Involuntary Churn Prevention:** N/A (acquisition spoke).
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow across all 3 breakpoints; `768px` header wraps to `160.6px`; `1440px` `max: 124ch` (`2` blocks `>75ch`); `390px` `2` tap targets `<24px`, table lacks `.edge-scroll-mask`.
- **Privacy & Legal Irony Check:** Discloses GA4 (`lines 86–92`) per `privacy.html` (`#220/#240`), entity `SWEEPR VPN (UK Sole Trader)` (`94, 218`) is canonical, **but** footer omits `/terms` and `/warrant-canary` (`lines 217–234`).
- **OS/Desktop Edge States:** `SoftwareApplication` (`25`) lists `iOS` unconditionally (pre-launch `#220/#240`) and points `downloadUrl` to legacy `/SWEEPRVPN.exe`; no guidance for macOS/Linux/Windows T-Mobile devs vs. travel-router users.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`56c <=60` ✅), `<meta description>` (`156c <=160` ✅), `#direct-answer` (`48w` in `40–60`w ✅), `og:image` (`og-solutions.png` ✅), `speculationrules` (`236–269` ✅), `0` `FAQPage`/`HowTo` ✅, `0` heading skips ✅.
  - **Locale Drift:** `<html lang="en-GB">` (`2`) and `og:locale="en_GB"` (`11`) on a US ISP page (`en-US` expected).
  - **Stale Hash:** `nav.js?v=e9ff01fc` (disk `91af9eb5`).
  - **WCAG 2.2 AA:** **Fail** on SC 2.5.8 Target Size (`2` targets `<24px` at `390px`, `18px`/`22px`) and **Fail** on human-UA `<pre>` button icon state clarity (`nav.js:173-199`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Headline & `.lead` (`website/solutions/t-mobile-5g-home-internet-remote-dev-ssh.html:138-140`)
- **Before (`lines 138, 140`):**
  > `H1`: `Fix Dropping SSH, Kubernetes & Git Sessions on T-Mobile 5G Home Internet With Persistent WireGuard` (98 chars)
  > `.lead`: `T-Mobile 5G Home Internet gateways operate exclusively over IPv6-to-IPv4 464XLAT translation with aggressive NAT state timeouts, breaking long-running SSH terminals, Docker builds, and VPN-less developer work every 90 seconds.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Tighten 98-char H1 to `<70` chars, cut unverified `"every 90 seconds"` (`P3-3`), and clarify upfront that the fix runs on the developer workstation (not inside the Arcadyan/Sagemcom gateway).
  - *Round 2 (Critique — Pillar A + B3/B5/B9):* Add plain-English gloss for `464XLAT` (*"IPv6-to-IPv4 carrier translation"*) and frame in second-person `"your"` so remote devs immediately know why their terminal freezes.
  - *Round 3 (Refine — Critic Sign-off):* Approved — concise, verifiable, zero AI tells, `<30%` overlap with `virgin-media`/`national-rail`.
- **A-grade Final Iterated Rewrite:**
  > `H1`: `Keep SSH, Docker & Kubernetes Alive on T-Mobile 5G Home Internet`
  > `.lead`: `T-Mobile's 5G gateways route all IPv4 traffic through 464XLAT (carrier IPv6-to-IPv4 translation) and drop idle NAT mappings aggressively. Installing SWEEPR on your workstation shields quiet SSH pipes and container pushes from silent carrier timeouts.`

### Item 2: `#direct-answer` GEO Block (`website/solutions/t-mobile-5g-home-internet-remote-dev-ssh.html:143`)
- **Before (`line 143`, 48 words):**
  > `T-Mobile 5G Home Internet gateways drop idle developer connections via 464XLAT translation and aggressive carrier NAT timeouts. Tunneling through SWEEPR VPN's US-NYC-01 or US-LAX-01 WireGuard nodes (nyc01.wg.sweeprvpn.com, MTU 1380, 15s keepalive, 10.64.0.1 DNS) prevents silent packet clipping and keeps SSH, Git, and Kubernetes sessions alive across three workstations.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Keep 40–60 words (`ci-seo-quality-gate.mjs`), include `lax01.wg.sweeprvpn.com` alongside `nyc01`, and state that Arcadyan/Sagemcom gateways require workstation or downstream router installation.
  - *Round 2 (Critique — Pillar A + B1/B3):* Ensure `10.64.0.1`, `MTU = 1380`, `15s` keepalive, `US-NYC-01`/`US-LAX-01`, and `3` workstations stay intact while keeping word count strictly within `[40, 60]` words.
  - *Round 3 (Refine — Critic Sign-off):* Verified at **44 words** (`40–60`w CI compliant). Approved.
- **A-grade Final Iterated Rewrite (44 words):**
  > `Arcadyan and Sagemcom T-Mobile 5G gateways lack native WireGuard, so run SWEEPR on your workstation or downstream router toward US-NYC-01 (nyc01.wg.sweeprvpn.com) or US-LAX-01 (lax01.wg.sweeprvpn.com). Setting MTU 1380, 15s keepalive, and 10.64.0.1 DNS stops 464XLAT fragmentation and keeps SSH and kubectl alive across three devices.`

### Item 3: Diagnostic CLI `<pre>` & Hardware Friction Note (`website/solutions/t-mobile-5g-home-internet-remote-dev-ssh.html:160-163`)
- **Before (`lines 160–163`):**
  > `# Probe path MTU threshold through Arcadyan/Sagemcom gateway`
  > `ping -c 5 -M do -s 1352 nyc01.wg.sweeprvpn.com`
  > `# Confirm zero stale SSH hang on idle tunnel`
  > `ssh -o TCPKeepAlive=yes dev-box`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix inaccurate `TCPKeepAlive=yes` (replace with OpenSSH `ServerAliveInterval 15` + `ServerAliveCountMax 10`) and add Windows/macOS `ping` flags.
  - *Round 2 (Critique — Pillar B3/B7):* Add 1-line note explaining *why* `1352 + 28 = 1380` and clarifying that `KVD21`/`5688W` cannot load `.conf` directly.
  - *Round 3 (Refine — Critic Sign-off):* Approved — eliminates OS-mismatch and broken SSH advice.
- **A-grade Final Iterated Rewrite:**
  > *Pre-code microcopy:* `T-Mobile's Arcadyan KVD21 and Sagemcom Fast 5688W gateways do not support WireGuard firmware or true bridge mode—install SWEEPR directly on your Windows, macOS, or Linux workstation (or on a downstream GL.iNet router).`
  > `# Verify 1380-byte path ceiling (1352 payload + 28B IP/ICMP = 1380)`
  > `# Linux:   ping -c 5 -M do -s 1352 nyc01.wg.sweeprvpn.com`
  > `# macOS:   ping -c 5 -D -s 1352 nyc01.wg.sweeprvpn.com`
  > `# Windows: ping -n 5 -f -l 1352 nyc01.wg.sweeprvpn.com`
  > `# Pair WireGuard PersistentKeepalive=15 with OpenSSH keepalives:`
  > `ssh -o ServerAliveInterval=15 -o ServerAliveCountMax=10 dev-box`

### Item 4: US Pricing `.cta-strip` & `<aside>` CTA (`website/solutions/t-mobile-5g-home-internet-remote-dev-ssh.html:184, 211`)
- **Before (`lines 184, 211`):**
  > `line 184`: `Try £1.99 first month (£12.49 regular; ~$15.99 USD), cut 35% via £48.99 six-month access, or choose £74.99 annually (50% savings) plus +£14.99/yr optional Wi-Fi Radar & Smart-TV protection across 3 workstations under a 14-day guarantee.`
  > `line 211`: `Lock £74.99/yr Rate`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Convert US page primary pricing to canonical USD (`$2.99` first month / `$15.99/mo` / `$61.99/6mo` / `$95.99/yr` + `+$19.99/yr` add-on) per `protected-registry.json:2401-2410`.
  - *Round 2 (Critique — Pillar A + B4/B10):* Remove redundant 4-tier prose repetition; anchor on the cash-cow `$95.99/yr` ($8.00/mo eq, 50% off) + `$2.99` Month-1 test (`renews at $15.99/mo, 1-click cancel`) with `data-price` hooks if `pricing-config.js` is added.
  - *Round 3 (Refine — Critic Sign-off):* Approved — accurate US currency, transparent renewal disclosure, strong action label.
- **A-grade Final Iterated Rewrite:**
  > `line 184`: `Start with a $2.99 first month (renews at $15.99/mo, cancel in 1 click) or lock $95.99/yr (50% off) with 0% renewal hikes—covering 3 workstations plus routers, backed by a 14-day refund guarantee. Optional Wi-Fi Radar & Smart-TV Shield: +$19.99/yr.`
  > `line 211 CTA`: `Compare USD Plans ($95.99/yr)`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` — Entire Route (`/solutions/t-mobile-5g-home-internet-remote-dev-ssh`):** Listed in `protected-registry.json:26` (`stabilization_freeze_gate.held_workstream`) and `sweeprvpn-master-seo-audit.html:2779` (`D-`, `0` GSC impr, `0` backlinks, `6` inlinks, generic doorway copy) for 301 consolidation into `/solutions` once GSC `indexed > 47/94`.
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 25`):** Unconditionally lists `iOS` while Apple App Store is pre-launch.
- **`[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — Unverified `60–90s` eviction (`lines 140, 168`) & `TechArticle` (`line 94`):** Remove `"every 90 seconds"` / `"Evicted after 60–90s"` unless backed by real AS21928 capture, and fix copy-pasted `"London 10Gbps"` in `line 94`.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`:** Any edit to `#direct-answer` (`143`) must remain `40–60` words (`44w` in rewrite) and `<30%` 5-gram Dice overlap.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix US currency & copy-paste `London 10Gbps` drift (`lines 2, 11, 25, 94, 106, 184, 211`).** Set `lang="en-US"`, `og:locale="en_US"`, canonical USD pricing (`$2.99` / `$15.99` / `$61.99` / `$95.99` + `+$19.99/yr`), load `pricing-config.js?v=aa3a77f1`, and replace `"London 10Gbps"` in `line 94` with `"US-NYC-01 & US-LAX-01 10Gbps"`.
2. **[P1 | Effort: Low | Impact: High]** **Fix `inline-dark` `<pre>` dual-SVG copy button & `#mobileInstallHelperSheet` static flow (`lines 26–82`, `235` / `nav.js:173-199, 652`).** Inline `.sweepr-pre-wrap`, `.sweepr-pre-copy`, `.icon-copy`/`.icon-check` visibility rules and `.fixed.inset-x-0.bottom-0` styles (or migrate to `style.css?v=a9a7265c`) and bump `nav.js?v=91af9eb5`.
3. **[P1 | Effort: Low | Impact: High]** **Fix broken nav `"Free 30s Wi-Fi Scanner"` scent trap (`line 105`) & missing footer `/terms` + `/warrant-canary` (`lines 217–234`).** Point line `105` to `/tools/whats-on-my-wifi`, remove stray `|` at line `231`, and add `/terms` + `/warrant-canary`.
4. **[P1 | Effort: Low | Impact: Med]** **Correct OpenSSH keepalive (`ServerAliveInterval 15`), add Windows/macOS `ping` flags, and add Arcadyan/Sagemcom no-WireGuard note (`lines 150–163`).**
5. **[P1 | Effort: Low | Impact: Med]** **Wrap `<table>` (`166–169`) in `.edge-scroll-mask`, expand `390px` tap targets (`lines 139, 145`) to `>=24×24px` (`min-height: 44px`), and fix `768px` nav wrapping (`160.6px`).**
6. **[P2 | Effort: Low | Impact: Med]** **Flag for P2-1 `301 -> /solutions` post-stabilization gate (`[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]`)** unless real AS21928 trace is captured; qualify `iOS` pre-launch and replace `/SWEEPRVPN.exe` (`line 25`).
