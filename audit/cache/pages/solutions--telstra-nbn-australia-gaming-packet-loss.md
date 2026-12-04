# Page Audit: `solutions--telstra-nbn-australia-gaming-packet-loss`

## 1. Header Metadata
- **Slug:** `solutions--telstra-nbn-australia-gaming-packet-loss`
- **URL Route:** `/solutions/telstra-nbn-australia-gaming-packet-loss`
- **File Path:** `website/solutions/telstra-nbn-australia-gaming-packet-loss.html` (`272` lines, `22,966` bytes)
- **Category:** `landing-seo` (`/solutions/*` ISP / Gaming Packet Loss pSEO spoke)
- **Template Architecture:** Embedded dark-mode HTML (`inline-dark`, `#070b14`); omits `tailwind.min.css`, `style.css`, and `pricing-config.js` (causing GBP/AUD currency lock), while referencing stale `nav.js?v=e9ff01fc` (`91af9eb5` on disk).
- **Overall Grade:** **D** (*Visibly AI-Generated / High Friction* — Australian Telstra NBN page served as `en-GB` with GBP-primary `.cta-strip` (`£1.99 / £12.49 / £48.99 / £74.99` with partial `~A$24.99 AUD` vs `<aside>` `A$149.99/yr`), copy-paste **`"London 10Gbps RAM-only routing"`** inside Australian `TechArticle.description` (`line 98`), critical omission of domestic-vs-SEA latency physics (`SG-SIN-01`/`JP-TYO-01` *raises* Sydney/Melbourne local game ping), `Telstra Smart Modem Gen 3` no-WireGuard gap, broken human-UA `<pre>` dual-SVG copy buttons (`nav.js:173-199`), and static `#mobileInstallHelperSheet` (`nav.js:652`))
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **D**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440px` Desktop (`HTTP 200`, `1425px` width, `-15px` delta): `77px` sticky header clears content (`0px` overlap); `100ch` median prose (`110ch` max across `4/6` over-wide blocks); `5.7:1` contrast minimum (`0` fails); `7` of `28` controls `<44px` (`2 <24px`); NBN table `978px` of `980px` (`withoutMaskCount: 1`).
  - `768px` Tablet (`HTTP 200`, `753px` width, `-15px` delta): header wraps to `160.6px` (`0px` overlap); `3/6` prose zones `>75ch` (`80ch` max, `79ch` med); `5.7:1` floor; `7/28` controls `<44px` (`2 <24px`); table `711px` of `713px` (`withoutMaskCount: 1`).
  - `390px` Mobile (`HTTP 200`, `390px` width, `0px` delta): `77px` bar (`0px` overlap); prose `40ch` max (`37ch` med); `3/24` targets `<44px` with `2 <24px` (`#eeat-author-byline` `277×22px`, `#direct-answer` `284×18px`); table `348px` of `350px` (`overflowsParent: false`, `withoutMaskCount: 1`).
  - **Live-UA `nav.js` Defects:** On this Australian route, `lines 173–199` attach unstyled `39×39px` dual-SVG buttons (`.icon-copy` plus `.icon-check`) to the NBN `mtr` (`160–163`) and `sin01` (`171–180`) `<pre>` snippets; mobile UA renders `#mobileInstallHelperSheet` (`652`) statically beneath `<footer>`, and `#mobileNavDrawer` fails to close on resize (`530`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **H1 (`line 139`) & `.cta-strip` (`lines 182–190`):** `"How to Fix Telstra NBN Australia Gaming Packet Loss, High Ping & Rubberbanding"` and the GBP-heavy pricing paragraph (`line 184`) fail the swap test — identical to commodity VPN ISP templates.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Correctly respects the no-`AU-SYD` POP truth rule (`#212`) by citing `SG-SIN-01` (`sin01.wg.sweeprvpn.com`) and `JP-TYO-01` (`tyo01.wg.sweeprvpn.com`), `AS1221`, `NBN CVC`, `MTU = 1412`, `10.64.0.1`.
  - **Critical Physics & Honesty Gap:** Because SWEEPR has **no Australian POP** (`protected-registry.json:2527-2583`), routing an Australian gamer up to Singapore (~90–140 ms) or Tokyo (~110–150 ms) **only improves ping for SEA/East Asia game servers** (or Telstra subsea route detours) — it **adds ~80–120 ms of latency** if connected during Sydney/Melbourne domestic matches! Hiding this basic speed-of-light reality undermines gamer trust on sight.
  - **Gaps:** Zero real `mtr` capture from a Telstra NBN line; zero Authenticode / SHA-256 verification.
- **Mechanism Over Adjectives:** Uses real routing terms (`AS1221`, `NBN CVC congestion`, `BGP path selection`, `1492 PPPoE clip`), though `"streamlines BGP path selection onto direct subsea trunks"` (`158`) sounds inflated when `SG-SIN-01` is 4,000+ miles from Sydney.
- **Opinionated POV:** Missing — an honest independent VPN would state plainly: *"Use split-routing or connect to `SG-SIN-01` for Singapore/SEA lobbies—do not route Sydney domestic servers through Singapore."*
- **AI Clichés Detected:** `2` em-dashes (`line 144`), `rounded-full` pill (`138`), generic 3-box `.grid-3` (`150–153`), awkward mixed-currency phrasing (`£12.49 monthly standard; ~A$24.99 AUD`, `184`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Copy-Paste UK POP Leak in `TechArticle.description` (`line 98`):** Claims **`London 10Gbps RAM-only routing`** inside structured data on an Australian Telstra page (`SG-SIN-01`/`JP-TYO-01`)!
  - **Australian Currency & Locale Drift (`lines 2, 10, 25, 107, 184, 211`):** Sets `<html lang="en-GB">` (`2`), `og:locale="en_GB"` (`10`), `SoftwareApplication.offers.priceCurrency="GBP"` (`25`), nav `Pricing (£1.99 Trial)` (`107`), and `.cta-strip` (`184`) in GBP (`£1.99 / £12.49 / £48.99 / £74.99 / +£14.99/yr`) with only `(~A$24.99 AUD)` in parentheses—clashing directly with `<aside>` CTA `See AUD Pricing (A$149.99/yr)` (`211`)! Canonical AUD per `protected-registry.json:2434-2443` is `A$3.99` intro / `A$24.99/mo` / `A$97.99/6mo` / `A$149.99/yr` + `+A$29.99/yr` add-on.
  - **Unverified `P3-3` Stat (`line 168`):** Claims `"2.5–4.1% burst jitter"` -> `"< 0.1% steady flow"` without Telstra NBN test evidence.
  - **`iOS` Pre-Launch & Legacy `.exe` (`line 25`):** Lists `iOS` unconditionally (`#220/#240`) and `https://sweeprvpn.com/SWEEPRVPN.exe`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`142–148`, 48w) states `SG-SIN-01`/`JP-TYO-01` and `MTU = 1412`, **but** hides the critical *SEA-lobbies-only* constraint entirely. |
| **B2. Scannability** | **Needs Work** | `4 / 6` prose blocks at `1440px` exceed `75ch` (`max: 110ch`, `median: 100ch` — heavy wide lines). Section 1 (`157–158`) and `.cta-strip` (`184`) lack bulleted formatting. |
| **B3. Plain Everyday Language** | **Needs Work** | `NBN CVC congestion`, `Submarine Hairpinning` (`156`), `PPPoE`, and `UDP game port heuristics` (`158`) are left unexplained for console/PC gamers. |
| **B4. Action-Oriented Labels** | **Needs Work** | `Eliminate NBN Packet Loss` (`187`) links to `/download` (overpromise when SWEEPR cannot fix last-mile HFC/FTTP line loss or Sydney domestic ping!); `Browse Router Tutorials` (`188`) is vague. |
| **B5. User Outcomes Over Features** | **Needs Work** | Focuses on `BGP path selection` and `1412-byte safe ceiling` rather than clarifying which matchmaking regions (`Singapore / Tokyo`) actually see lower ping. |
| **B6. Progressive Disclosure** | **Needs Work** | Offers `asin` `Asus WAN` alongside `Telstra Smart Modem Gen 3` (`151`) without splitting the easy PC-app path from the Bridge-Mode + Asus router path. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Fails to warn that **Telstra Smart Modem Gen 3 cannot run a WireGuard client natively** (`151`); fails to disclose `SG-SIN-01`/`JP-TYO-01` latency tradeoff for AU domestic servers; gives **Linux-only** `mtr -ubwz` and `ping -M do -s 1384` (`162–163`) to Windows PC gamers. |
| **B8. Consistent Voice / Tone** | **Needs Work** | Engineering prose (`156–163`) jars with `"Sample month one at £1.99 ... 3 rigs"` (`184`) and GBP-vs-AUD split (`184` vs `211`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Zero `"you/your"` pronouns in `.lead` (`141`), `#direct-answer` (`144`), or Section 1 (`157–158`) — reads like an impersonal carrier memo. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `SG-SIN-01 / JP-TYO-01` and `MTU 1412` across `title`, `meta`, `badge`, `.lead`, `#direct-answer`, `grid-3`, Section 1, table, and `.conf`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **UK Copy-Paste Leaks & Currency Mismatch:**
  - `TechArticle.description` (`98`) injects `"London 10Gbps RAM-only routing"` on an Australian NBN page, while `2`, `10`, `25`, `107`, and `184` render `en-GB` / GBP (`£1.99 / £74.99`) against `A$149.99/yr` (`211`).
  - Peak-hour table (`168`) fabricates `"2.5–4.1% burst jitter"` -> `"< 0.1% steady flow"` (`P3-3`).
- **Desktop Reading Measure & `nav.js` UI Breakage:**
  - At `1440×900`, `4/6` prose blocks hit `100ch` median (`110ch` peak); at `768×1024`, `.nav-links` stacks to `160.6px`.
  - Real-UA Chrome (`nav.js:173-199`) draws twin `39×39px` copy/check icons below `mtr` (`160–163`) and `sin01` (`171–180`) code boxes; mobile UA puts `#mobileInstallHelperSheet` (`652`) inline under `<footer>`; `390px` leaves `140` (`22px`) and `146` (`18px`) undersized and `166` (`348/350px`) unmasked (`withoutMaskCount: 1`).
  - Decorative pill (`138`), empty lines (`192–193`), orphan `|` (`231`), and missing `/terms` + `/warrant-canary` (`217–234`) add template clutter.

### What to Delete / Cut (Exact Line Ranges)
- **Remove `"London 10Gbps RAM-only routing"` leak from `TechArticle.description` (`line 98`)** — rewrite as `Singapore (SG-SIN-01) & Tokyo (JP-TYO-01) 10Gbps RAM-only routing`.
- **Replace GBP figures across `.cta-strip` (`line 184`) and nav (`line 107`)** with canonical Australian dollars (`A$3.99` intro / `A$24.99/mo` / `A$97.99/6mo` / `A$149.99/yr` + `+A$29.99/yr`) aligned with `211`.
- **Strip unsourced `"2.5–4.1% burst jitter"` and `"< 0.1% steady flow"` figures (`line 168`)** (`P3-3`).
- **Cut `"Eliminate NBN Packet Loss"` overclaim on `/download` (`line 187`)** and delete the stray pipe (`line 231`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | GBP/AUD currency split (`184` vs `211`), broken `sin01` copy buttons (`160, 171`), and white drawer (`119`) break Australian dark-mode credibility. |
| | 2. Common Region | **Pass** | Clean dark cards separate `#direct-answer` (`142`), NBN CVC analysis (`157`), `.cta-strip` (`182`), and `<aside>` (`202`). |
| | 3. Proximity | **Needs Work** | Small mobile links at `140` (`22px`) and `146` (`18px`) plus tight `220–232` footer spacing risk mis-taps. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Mixing `£` and `~A$24.99 AUD` inside a single dense `.cta-strip` line (`184`) adds cognitive noise. |
| | 5. Similarity | **Fail** | `£` currency badges (`107, 184`) conflict directly with `A$` (`211`), alongside `inline-dark` vs Tailwind design split. |
| | 6. Uniform Connectedness | **Pass** | `Telstra NBN Peak-Hour Latency Summary` rows (`165–169`) and `#direct-answer` hairline (`145`) visually tie path metrics. |
| | 7. Von Restorff Effect | **Needs Work** | Competing emerald `.btn` actions (`110`, `187` `"Eliminate NBN Packet Loss"`, `210` `"Probe Telstra NBN"`) dilute primary focus. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | Header (`106–110`), `4` tutorials (`BT`, `Vodafone`, `Shield`, `MTU`, `196–199`), `.cta-strip` (`187–188`), `<aside>` (`210–211`), and `12` footer items stack up. |
| | 9. Chunking | **Needs Work** | `100ch` median prose (`110ch` max at `1440px`) exceeds comfortable `45–75ch` chunks across `4/6` blocks. |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | Omits that `SG-SIN-01`/`JP-TYO-01` raises Sydney/Melbourne ping, prints unsourced `2.5–4.1%` stats (`168`), and leaks `London 10Gbps` (`98`). |
| | 11. Cognitive Load | **Needs Work** | Dense `CVC`, `Submarine Hairpinning`, `BGP`, `mtr -ubwz`, and `ping -M do` jargon lacks plain-English glosses and Windows commands. |
| | 12. Flow | **Needs Work** | Australian players encounter GBP (`184`), then AUD (`211`), then Linux-only CLI (`162–163`) before any console guidance. |
| | 13. Goal-Gradient Effect | **Pass** | Steps logically through `mtr` probe (`160`) -> latency table (`165`) -> `sin01` `.conf` (`171`) -> browser probe (`210`). |
| | 14. Hick's Law | **Needs Work** | Three adjacent labels—`Eliminate NBN Packet Loss` (`187`), `Browse Router Tutorials` (`188`), and `Probe Telstra NBN` (`210`)—compete for attention. |
| | 15. Mental Model | **Fail** | Ignores domestic AU vs. SEA/Tokyo server distinction and leaves `Telstra Smart Modem Gen 3` owners assuming native router WireGuard exists. |
| | 16. Miller's Law | **Needs Work** | Mixed-currency CTA paragraph (`184`), four long links (`196–199`), and `12` footer items (`220–232`) exceed clean visual grouping. |
| | 17. Peak-End Rule | **Pass** | Closes cleanly with `Probe Telstra NBN →` and `See AUD Pricing (A$149.99/yr)` (`210–211`). |
| | 18. Selective Attention | **Pass** | Top `#direct-answer` box (`142–148`) immediately pulls first-fold attention onto `SG-SIN-01` / `JP-TYO-01`. |
| | 19. Serial Position Effect | **Pass** | Leads with `MTU 1412` + `SG-SIN-01` (`144`) and ends with localized AUD pricing (`211`). |
| | 20. Working Memory | **Needs Work** | Forces players to add `1384 + 28 = 1412` mentally from `ping -M do -s 1384` (`163`). |
| | 21. Zeigarnik Effect | **Pass** | Calling out `19:00–22:30 AEST` evening jitter (`157`) motivates running the browser latency probe (`210`). |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Compact `23.0 KB` single-HTML file with `speculationrules` (`236–270`) loads rapidly from APAC. |
| | 23. Fitts's Law | **Fail** | Mobile `#eeat-author-byline` (`277×22px`) and `#direct-answer` (`284×18px`) break `24px` minimums, `7` desktop/tablet controls sit `<44px`, and `<pre>` buttons stack twin SVGs. |
| | 24. Jakob's Law | **Needs Work** | `Free 30s Wi-Fi Scanner` (`106`) points to `/download` instead of `/tools/whats-on-my-wifi`, while `768px` nav stacks to `160.6px`. |
| | 25. Occam's Razor | **Needs Work** | Duplicates pricing details (`184`) directly above `<aside>` AUD button (`211`). |
| | 26. Paradox of the Active User | **Needs Work** | Windows PC gamers running `mtr -ubwz` (`162`) inside PowerShell hit immediate command-not-found errors. |
| | 27. Pareto Principle | **Pass** | Isolates `MTU = 1412` and `sin01` / `tyo01` routing as the highest-impact SEA/East Asia levers. |
| | 28. Parkinson's Law | **Pass** | Single-screen `272`-line layout keeps setup concise. |
| | 29. Postel's Law | **Fail** | Fails to localize GBP -> AUD (`107, 184` vs `211`) or accept Windows `ping -f -l 1384` alongside Linux `mtr`. |
| | 30. Tesler's Law | **Needs Work** | Leaves gamers to work out `Telstra Smart Modem Gen 3` bridge mode vs. desktop app installation unaided. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Fail** | `£1.99 Trial` (`107`) and `£74.99` (`184`) clash with `A$149.99/yr` (`211`), while `Free 30s Wi-Fi Scanner` (`106`) routes to `/download`. |
| | 32. Visibility of System Status | **Fail** | Real Chrome (`nav.js:173-199`) displays `.icon-copy` and `.icon-check` together on `160, 171` `<pre>` buttons, obscuring copy feedback. |
| | 33. Error Prevention | **Fail** | Omits warnings that `SG-SIN-01` raises Sydney local ping and that `Telstra Smart Modem Gen 3` lacks native WireGuard; stale `nav.js?v=e9ff01fc`. |
| | 34. Fogg Behavior Model | **Needs Work** | Gaming lag triggers strong motivation, **yet** `£` vs `A$` confusion and missing SEA-only caveats hurt trust at conversion. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 1 (Telstra NBN packet-loss discovery) funnels toward Stage 2 (`/tools/isp-throttling-test`, `/download`, `/pricing`), **but** risks high Stage 3 refund churn if domestic Sydney/Melbourne players subscribe expecting Singapore to cut local AU ping.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Instant browser hop check (`146, 210`) verifies SEA latency pre-checkout, while missing `Telstra Smart Modem Gen 3` bridge instructions slow console setup.
  2. **Self-Serve to Support Handoffs:** Footer points to `/support` (`229`), yet the page lacks a dedicated Telstra Gen 3 bridge-mode + downstream Asus/GL.iNet guide.
  3. **Lifecycle Messaging Alignment:** Broken GBP/AUD currency split (`107, 184` GBP vs `211` `A$149.99/yr`) caused by omitting `pricing-config.js`, plus `en-GB` locale tags (`2, 10`).
  4. **Involuntary Churn Prevention:** Acquisition spoke (N/A directly), though adding `1-click cancel` + SEA-only routing disclosure prevents Day-1 APAC refund disputes.
- **Responsive Telemetry (`1440 / 768 / 390`):** Zero X-overflow; `768px` header stacks (`160.6px`); `1440px` `4/6` blocks exceed `75ch` (`110ch` peak, `100ch` med); `390px` fails `2 <24px` links (`140, 146`) and omits `.edge-scroll-mask` on `348/350px` table (`166`).
- **Privacy & Legal Irony Check:** GA4 (`90–96`) disclosed in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`98, 218`) accurate; footer (`217–234`) omits `/terms` and `/warrant-canary` while structured data (`98`) leaks London copy.
- **OS & Console Edge States:** `SoftwareApplication` (`25`) names pre-launch `iOS` (`#220/#240`) and `/SWEEPRVPN.exe`; PS5/Xbox/Switch setups require clarifying `Telstra Smart Modem Gen 3` bridge mode ahead of an Asus/GL.iNet router.
- **Technical SEO, CWV & Accessibility:** `<title>` (`58c <=60`), `<meta>` (`154c <=160`), `#direct-answer` (`48w`), `og-solutions.png`, `speculationrules` (`236–270`), zero `FAQPage`/`HowTo`, zero heading skips; **Locale Drift** (`en-GB` / `en_GB` on `2, 10` instead of `en-AU`); **outdated** `nav.js?v=e9ff01fc` (`91af9eb5`); **WCAG 2.2 AA Fail** on SC 2.5.8 (`22px`/`18px` links at `390px`) and broken `<pre>` copy SVGs.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Headline & `.lead` With Honest APAC Routing Scope (`website/solutions/telstra-nbn-australia-gaming-packet-loss.html:139, 141`)
- **Before (`lines 139, 141`):**
  > `H1`: `How to Fix Telstra NBN Australia Gaming Packet Loss, High Ping & Rubberbanding` (78 chars)
  > `.lead`: `Telstra NBN evening circuits across Australia contend heavily on regional international transit toward Southeast Asia and Japan unless game packets ride direct high-capacity fiber peering through a calibrated 1412 MTU WireGuard profile.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Scope headline honestly to **SEA & Tokyo matchmaking** (`SG-SIN-01` / `JP-TYO-01`) so domestic Sydney/Melbourne players aren't misled.
  - *Round 2 (Critique — Pillar A + B3/B5/B9):* Use conversational `"you/your"` framing, Australian spelling (`fibre`), and plain-English explanation of why `MTU 1412` stops PPPoE drops.
  - *Round 3 (Refine — Critic Sign-off):* Approved — eliminates refund risk and reads like genuine network engineering.
- **A-grade Final Iterated Rewrite:**
  > `H1`: `Fix Telstra NBN SEA & Tokyo Gaming Packet Loss (AS1221)`
  > `.lead`: `If your Telstra NBN connection spikes or drops packets during evening matches on Singapore or Tokyo servers, congested international peering and 1492-byte PPPoE ceilings are usually to blame. Routing SEA/Asia traffic through SWEEPR at MTU 1412 keeps frames intact without touching domestic Sydney lobbies.`

### Item 2: `#direct-answer` GEO Block (`website/solutions/telstra-nbn-australia-gaming-packet-loss.html:144`)
- **Before (`line 144`, 48 words):**
  > `Routing Telstra NBN AS1221 connections onto SWEEPR VPN's nearest APAC 10 Gbps POPs—Singapore SG-SIN-01 (sin01.wg.sweeprvpn.com) or Tokyo JP-TYO-01 (tyo01.wg.sweeprvpn.com)—at MTU = 1412 clears PPPoE fragmentation and evening international transit congestion. ChaCha20 encryption and in-tunnel 10.64.0.1 DNS steady matchmaking ping across three concurrent gaming devices and compatible home routers.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add explicit domestic-AU caveat + note that Telstra Smart Modem Gen 3 requires desktop app or a downstream Asus/GL.iNet router.
  - *Round 2 (Critique — Pillar A + B1 + CI Gate):* Keep `AS1221`, `SG-SIN-01`, `JP-TYO-01`, `MTU 1412`, `10.64.0.1`, and `3` devices while checking word count (`40–60`w).
  - *Round 3 (Refine — Critic Sign-off):* Verified at **43 words** (`40–60`w CI compliant). Approved.
- **A-grade Final Iterated Rewrite (43 words):**
  > `For Telstra NBN AS1221 connections playing on SEA or East Asia servers (leave off for domestic Sydney/Melbourne servers), connect SWEEPR on your PC or a bridged Asus router to SG-SIN-01 (sin01.wg.sweeprvpn.com) or JP-TYO-01 (tyo01.wg.sweeprvpn.com) at MTU 1412 with 10.64.0.1 DNS across three devices.`

### Item 3: Diagnostic CLI `<pre>` & Table Honesty (`website/solutions/telstra-nbn-australia-gaming-packet-loss.html:162-163, 168`)
- **Before (`lines 162–163, 168`):**
  > `<pre>`: `mtr -ubwz -c 30 sin01.wg.sweeprvpn.com` / `ping -M do -s 1384 sin01.wg.sweeprvpn.com`
  > `Table (168)`: `Evening Peak Packet Loss | 2.5–4.1% burst jitter | < 0.1% steady flow`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add Windows `ping -n 10 -f -l 1384` + `pathping` alongside Linux/macOS commands, and remove unverified `2.5–4.1%` claim (`P3-3`).
  - *Round 2 (Critique — Pillar B3/B7):* Add 1-line note explaining `Telstra Smart Modem Gen 3` lacks native WireGuard and `1384 + 28 = 1412`.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > *Pre-code microcopy:* `Telstra Smart Modem Gen 3 lacks a built-in WireGuard client. For PC gaming, install the SWEEPR Windows (~723 KB) or macOS app; for consoles, switch the Telstra modem to bridge mode ahead of an Asus/GL.iNet router.`
  > `# Verify 1412-byte PPPoE ceiling (1384 payload + 28B IP/ICMP = 1412)`
  > `# Windows: ping -n 10 -f -l 1384 sin01.wg.sweeprvpn.com`
  > `# macOS:   ping -c 10 -D -s 1384 sin01.wg.sweeprvpn.com`
  > `# Linux:   mtr -ubwz -c 30 sin01.wg.sweeprvpn.com`
  > `Table Row 1`: `SEA / Tokyo Subsea Hop Loss` | `Evening wholesale transit drops & variance` | `Direct SG-SIN-01 / JP-TYO-01 WireGuard path`

### Item 4: AUD-Primary `.cta-strip` (`website/solutions/telstra-nbn-australia-gaming-packet-loss.html:184, 187`)
- **Before (`lines 184, 187`):**
  > `Body`: `Sample month one at £1.99 (£12.49 monthly standard; ~A$24.99 AUD), lock six months at £48.99 (35% lower), or cut pricing 50% at £74.99 yearly plus +£14.99/yr optional Wi-Fi Radar & Smart-TV ACR Shield for 3 rigs with a 14-day refund promise.`
  > `CTA`: `Eliminate NBN Packet Loss`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace GBP-first pricing with canonical AUD (`A$3.99` intro / `A$24.99/mo` / `A$97.99/6mo` / `A$149.99/yr` + `+A$29.99/yr`).
  - *Round 2 (Critique — Pillar A + B4/B7):* Disclose 1-click cancellation on `A$3.99` -> `A$24.99/mo` and tone down `"Eliminate NBN Packet Loss"` to honest `"Download Windows App (~723 KB)"`.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `Body`: `Try Month 1 for A$3.99 (renews at A$24.99/mo, 1-click cancel) or save 50% at A$149.99/yr (0% renewal hike)—covering 3 gaming PCs plus routers with a 14-day refund guarantee. Optional Wi-Fi Radar & Smart-TV Shield: +A$29.99/yr.`
  > `CTA`: `Download Gaming Client (~723 KB)`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — `2.5–4.1% burst jitter` (`line 168`) & `TechArticle` (`line 98`):** Drop unsourced packet-loss percentages and replace `"London 10Gbps"` leak (`98`).
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `line 25` SoftwareApplication OS Array:** Exposes `iOS` prior to launch and references `/SWEEPRVPN.exe`.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`:** Updated text across `6`, `7`, `139`, and `144` maintains `<=60c`, `<=160c`, `#direct-answer` at `43w` (`40–60w`), and `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Correct AUD pricing & `TechArticle` `"London 10Gbps"` leak (`lines 2, 10, 25, 98, 107, 184`).** Switch to `lang="en-AU"`, `og:locale="en_AU"`, canonical AUD (`A$3.99` / `A$24.99` / `A$97.99` / `A$149.99` + `+A$29.99/yr`), load `pricing-config.js?v=aa3a77f1`, and change `98` to `"Singapore SG-SIN-01 & Tokyo JP-TYO-01 10Gbps"`.
2. **[P0 | Effort: Low | Impact: High]** **State the domestic-AU vs. SEA/Tokyo latency caveat upfront (`lines 139–144, 157–158`).** Stops local Sydney/Melbourne gamers from expecting Singapore hops to lower domestic ping.
3. **[P1 | Effort: Low | Impact: High]** **Repair `.sweepr-pre-copy` dual SVGs & `#mobileInstallHelperSheet` static drop (`lines 26–82, 235` via `nav.js:173-199, 652`), bumping `nav.js?v=91af9eb5`.**
4. **[P1 | Effort: Low | Impact: High]** **Route `"Free 30s Wi-Fi Scanner"` (`106`) to `/tools/whats-on-my-wifi`, add `/terms` + `/warrant-canary` (`217–234`), cut orphan `|` (`231`), and enlarge `140`/`146` mobile targets `>=24×24px`.**
5. **[P1 | Effort: Low | Impact: Med]** **Split `Telstra Smart Modem Gen 3` bridge mode from PC app setup (`151`), add Windows/macOS `ping` flags (`162–163`), wrap `166` in `.edge-scroll-mask`, and drop `2.5–4.1%` (`168`).**
6. **[P2 | Effort: Low | Impact: Med]** **Cap desktop `<p>` width at `max-w-[68ch]`, fix `768px` nav wrap (`160.6px`), and qualify `iOS` pre-launch in `line 25`.** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
