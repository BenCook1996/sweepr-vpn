# Page Audit: `solutions--gigaclear-rural-fibre-gaming-packet-loss`

## 1. Header Metadata
- **Slug:** `solutions--gigaclear-rural-fibre-gaming-packet-loss`
- **URL Route:** `/solutions/gigaclear-rural-fibre-gaming-packet-loss`
- **File Path:** `website/solutions/gigaclear-rural-fibre-gaming-packet-loss.html` (`280` lines, `23,580` B, `inline-dark` template with unique `#gigaclear-faq`)
- **Category:** `landing-seo`
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **C-** | B: **C-** | C: **D+** | D: **C** | E: **C-**
- **Viewport Status (M2 Chrome 158 CDP):**
  - `1440×900`: `overflowPx: -15` (`0px` overflow), `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 118ch` (`median: 98ch`, `7` prose blocks `>75ch`), `minContrast: 5.7:1` (`0` real failures), `tap<24: 2` (`tap<44: 7`), `table: 978/980 (ov:false, mask:false)`.
  - `768×1024`: `overflowPx: -15`, `navHeight: 160.6px` (header wraps to 2 rows), `overlapPx: 0`, `maxCharsPerLine: 90ch` (`median: 77ch`, `6` `>75ch`), `tap<24: 2` (`tap<44: 7`), `table: 711/713 (ov:false, mask:false)`.
  - `390×844`: `overflowPx: 0`, `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 40ch` (`median: 38ch`), `tap<24: 2` (`tap<44: 3`), `table: 348/350 (ov:false, mask:false)`.
  - **Human-UA / Mobile-UA M2 Bugs:** `nav.js:173-199` injects unstyled `.sweepr-pre-copy` button below both `<pre>` blocks (`lines 161, 172`) with duplicate `39×39px` visible SVGs; `nav.js:652` `#mobileInstallHelperSheet` drops into static flow below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **`.card` (`line 158`):** `"Routing via SWEEPR's bare-metal Docklands PoP collapses multi-hop transit variance into one predictable high-capacity path straight onto Tier-1 European gaming exchanges."` — generic tier-1 PoP phrasing any London VPN can copy.
  - **`.cta-strip` (`line 184`):** Pure pricing prose interchangeable across all `inline-dark` pages.
  - **Stronger Specifics:** Correctly identifies `AS51048`, `Linksys SPNMX56 Velop / Genexis ONT`, `IPv4 DHCP` (`MTU = 1420` vs Openreach PPPoE `1412`), `fq_codel`, and `TCPMSS 1340` (`lines 144, 151, 153, 198`).
- **Proof of Work Gaps:**
  - Unverified `P3-3` benchmark figures: `"18–35ms jitter spikes"` (`line 157`), `"26.4 ms tail deviation"` (`line 168`), and `"< 1.2% ChaCha20 SIMD"` (`line 168`) lack test machine specs, date, or `mtr` log output.
  - Table cell `"CPU Overhead on Desktop: N/A | < 1.2% ChaCha20 SIMD"` (`line 168`) uses `"N/A"` as a lazy non-comparison placeholder.
- **Mechanism Over Adjectives:** Good explanation of rural county-level CGNAT optical hairpins (`line 157`) and DHCP vs PPPoE framing (`line 198`), though `#gigaclear-faq` (`line 199`) blurs whether a Linksys SPNMX56 Velop can run `.conf` natively (stock Linksys Velop firmware does **not** support WireGuard client `.conf` import — users need Windows/macOS client or a downstream OpenWrt/GL.iNet/Asus router!).
- **AI Clichés Detected:** Minimal lexical clichés (`0` `"seamless"`/`"elevate"`), `1` redundant H1 tail (`"Packet Loss, High Ping & Rubberbanding"`), and template phrasing `"collapses multi-hop transit variance"` (`line 158`).
- **Cross-Page / Product Truth Inconsistencies (`protected-registry.json`):**
  - **`line 25` JSON-LD `SoftwareApplication`:** Lists `"iOS"` without pre-launch qualifier (`#220/#240`) and legacy `downloadUrl` `/SWEEPRVPN.exe`.
  - **`lines 7, 13, 21` `<meta description>`:** `"bypass peering congestion"` — while routing-benign, `AGENTS.md` Principle 2 advises avoiding `"bypass"` in ad-facing/meta copy (`"route around peering congestion"` is safer).
  - **`line 243` Stale Asset Hash:** `nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)
| Principle | Verdict | Evidence & Line/Selector Notes |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`line 144`, 50w) puts the fix first, but `<h1>` (`line 139`, 86c) stacks 3 symptoms (`Packet Loss, High Ping & Rubberbanding`) before the fix. |
| **B2. Scannability** | **Needs Work** | `7` prose blocks exceed `75ch` at `1440px` (`max 118ch`, `median 98ch` — highest count in worker batch due to `#gigaclear-faq`). `.cta-strip` (`line 184`) is a dense 42-word pricing paragraph. |
| **B3. Plain Language for Jargon** | **Fail** | Uses `AS51048 LINX London peering`, `fq_codel queue discipline`, `TCPMSS 1340 clamping` (`line 144`), and `99th Percentile RTT Jitter` (`line 168`) without plain-English explanation of what CGNAT hairpins or `fq_codel` actually fix in-game. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Stabilize Rural Fibre Ping"` (`line 187`) and `"Measure Gigaclear RTT →"` (`line 218`) are strong; `"Explore Flat Plans"` (`line 219`) and `"Compare Router Guides"` (`line 188`) are passive. |
| **B5. Outcomes Over Features** | **Needs Work** | Bento (`lines 151–153`) lists raw hardware/protocol tags (`1420-byte IPv4 DHCP tunnel`) with zero gaming outcome framing. |
| **B6. Progressive Disclosure** | **Pass** | Unique `#gigaclear-faq` (`lines 195–200`, zero `FAQPage` JSON-LD) handles follow-up questions well without bloating top sections. |
| **B7. Helpful Microcopy at Friction** | **Fail** | `lines 162–163`: `traceroute -n -w 2 185.40.64.1` drops an unlabeled IP (`185.40.64.1` is Riot EU without telling the reader, and `traceroute` doesn't exist on Windows CMD — Windows needs `tracert -d`), and `wg show all transfer` only works on Linux/CLI WireGuard, **not** inside the SWEEPR Windows GUI app! Also fails to warn that stock `Linksys SPNMX56 Velop` lacks a WireGuard client UI (`line 198–199`). |
| **B8. Consistent Voice & Tone** | **Needs Work** | Sharp network-engineering voice in `lines 157–199` shifts abruptly to promo copy (`"50% cut"`, `"Protected by a 14-day return guarantee"`, `line 184`). |
| **B9. Conversational "You/Your"** | **Needs Work** | Only `#gigaclear-faq` (`line 199` `"Should I..."`) speaks directly; `lines 139–190` never address `"you/your"`. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `MTU 1420` 6 times (`lines 7, 144, 153, 171, 174, 198`) and repeats `3 devices` across `#direct-answer` (`144`), `.cta-strip` (`184`), and FAQ (`199`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & AI Tells:** `inline-dark` dark-mode template with pill badge (`138`), symmetric 3-card `.grid-3` (`150–154`), and gradient `.cta-strip` (`59`). Table row `"CPU Overhead on Desktop: N/A"` (`168`) hurts Tufte data-ink ratio by adding an empty non-comparable cell.
- **Live M2 Visual Defects:**
  - Human-UA `<pre>` dual-SVG `39×39px` unstyled copy button (`nav.js:173-199`) appears below both `<pre>` blocks (`161, 172`).
  - Mobile human-UA `#mobileInstallHelperSheet` (`nav.js:652`) renders `position: static` below `<footer>`.
  - `7` prose blocks exceed `75ch` (`max 118ch`, `median 98ch`) at `1440px`; `.nav-links` wraps to `160.6px` at `768px`.
  - `<table>` (`166`) lacks `.edge-scroll-mask`. Footer (`239`) has stray `|` and omits `/terms` and `/warrant-canary`.

### What to Delete / Cut
1. **Cut `"CPU Overhead on Desktop: N/A | < 1.2% ChaCha20 SIMD"` row (`line 168`)** — `"N/A"` is fake symmetry; replace with real product spec (`~723 KB Windows installer / 10 Gbps bare-metal tunnel`) or delete the row.
2. **Cut unverified `"26.4 ms tail deviation"` (`line 168`) and `"18–35ms jitter spikes"` (`line 157`)** until real `P3-3` rural fibre `mtr` traces are captured.
3. **Cut `"bypass"` from `<meta description>` (`lines 7, 13, 21`)** — swap for `"route around peering congestion"` (`AGENTS.md` Principle 2 safety).
4. **Cut unlabeled `185.40.64.1` and inapplicable `wg show all transfer` (`lines 162–163`)** — replace with labeled OS-aware commands (`tracert -d` / `traceroute` to `lon01.wg.sweeprvpn.com`).
5. **Cut stray `|` (`line 239`) & un-qualified `iOS` JSON-LD (`line 25`)**, and trim redundant pricing prose (`line 184`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology
| Category | Law | Status | Page-Specific Evidence |
|---|---|---|---|
| **Perception (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Broken dual-SVG `<pre>` copy button (`nav.js:173-199` on `161, 172`) undermines polish. |
| | 2. Common Region | **Pass** | `.card` (`157`), `#gigaclear-faq` (`195`), `.cta-strip` (`182`), `<aside>` (`210`) are cleanly grouped. |
| | 3. Proximity | **Needs Work** | `768px` nav wraps to `160.6px`, loosening header bar alignment; `#gigaclear-faq` Q&As (`197–199`) sit in plain `<p>` tags without Q/A spacing separation. |
| | 4. Prägnanz | **Needs Work** | `.cta-strip` (`182`) and `<aside>` (`210`) stack back-to-back around `#gigaclear-faq` and `<ul>`, creating 2 competing action cards. |
| | 5. Similarity | **Needs Work** | `#direct-answer` links use `#34d399` while `<ul>` (`204–207`) and footer (`228–240`) use `#38bdf8`. |
| | 6. Uniform Connectedness | **Pass** | `.grid-3` stat boxes (`150–154`) and FAQ card (`195`) share clear card borders. |
| | 7. Von Restorff | **Needs Work** | Multiple solid emerald `.btn` actions (`110, 187, 218`) dilute single primary focal CTA. |
| **Memory & Decision (14)** | 8. Choice Overload | **Needs Work** | `4` pricing tiers packed into `line 184` + `2` CTA buttons (`187–188`) + `4` manual links (`204–207`) + `2` aside buttons (`218–219`). |
| | 9. Chunking | **Needs Work** | `#gigaclear-faq` (`197–199`) and `.cta-strip` (`184`) cram dense technical/pricing details without bulleting or visual chunks. |
| | 10. Cognitive Bias | **Pass** | Loss-aversion & flat-rate framing (`£74.99/yr`, `14-day return guarantee`, `line 184`) works well against Gigaclear evening lag. |
| | 11. Cognitive Load | **Fail** | `7` prose blocks `>75ch` (`118ch` max) + unexplained `AS51048 / fq_codel / TCPMSS 1340 / SIMD` jargon (`144, 168`) + OS-mismatched CLI (`162–163`). |
| | 12. Flow | **Needs Work** | Nav `"Free 30s Wi-Fi Scanner"` (`line 106`) redirects user expectation to `/download` instead of `/tools/whats-on-my-wifi`. |
| | 13. Goal-Gradient | **Pass** | Diagnosis -> table -> `.conf` -> FAQ -> RTT test (`218`) moves logically toward action. |
| | 14. Hick's Law | **Needs Work** | `.cta-strip` (`187–188`) + `<aside>` (`218–219`) offer 4 different next-step destinations (`/download`, `/setup/asuswrt-merlin-vpn-router`, `/tools/isp-throttling-test`, `/pricing`). |
| | 15. Mental Model | **Fail** | FAQ (`199`) implies Linksys `SPNMX56 Velop` covers consoles via router `.conf`, omitting that Gigaclear's supplied Velop router lacks native WireGuard client support and needs a downstream WireGuard router (`Asuswrt-Merlin`/`GL.iNet`/`pfSense`)! |
| | 16. Miller's Law | **Pass** | 3 bento items (`150–154`), 3 table rows (`168`), 3 FAQ items (`197–199`). |
| | 17. Peak-End Rule | **Needs Work** | Ends with static `#mobileInstallHelperSheet` bug on mobile human UA and footer missing `/terms` (`227–241`). |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`142`) and `<pre>` (`172`) stand out clearly. |
| | 19. Serial Position | **Needs Work** | `<h1>` (`139`) opens with generic `"How to Fix Gigaclear Rural Full Fibre UK..."` before naming gaming packet loss. |
| | 20. Working Memory | **Needs Work** | Readers must keep `1420`, `TCPMSS 1340`, `lon01.wg.sweeprvpn.com`, and `25s` keepalive in mind while troubleshooting `185.40.64.1` (`162`). |
| | 21. Zeigarnik Effect | **Pass** | `<aside>` (`214–218`) invites user to measure Gigaclear CGNAT RTT live. |
| **System (9)** | 22. Doherty Threshold | **Pass** | `23.5 KB` single-HTML payload renders rapidly. |
| | 23. Fitts's Law | **Fail** | `390px`: `2` targets `<24px` (`tap44: 3` — `/warrant-canary` `22px` at `140`, `#direct-answer` link `18px` at `146`). `768/1440px`: `7` targets `<44px`. |
| | 24. Jakob's Law | **Fail** | Nav `"Free 30s Wi-Fi Scanner"` (`line 106`) links to `/download` instead of `/tools/whats-on-my-wifi`; footer omits `/terms` (`227–241`). |
| | 25. Occam's Razor | **Needs Work** | Redundant `"N/A"` table row (`168`) and dual CTA cards (`182, 210`) add visual weight without unique value. |
| | 26. Paradox of Active User | **Needs Work** | Gamers who immediately copy `traceroute` (`162`) on Windows PCs get `"command not found"`, and `wg show` (`163`) fails in GUI client. |
| | 27. Pareto Principle | **Pass** | Prioritizes `MTU 1420` + `UK-LON-01` directly in `#direct-answer` (`144`). |
| | 28. Parkinson's Law | **Needs Work** | Long `118ch` prose and wordy pricing block (`184`) increase read time. |
| | 29. Postel's Law | **Needs Work** | Diagnostic `<pre>` (`162–163`) assumes Linux CLI only; no Windows `tracert` equivalent. |
| | 30. Tesler's Law | **Needs Work** | Leaves gamers wondering how to get WireGuard onto a console when their Linksys Velop doesn't accept `.conf` files (`198–199`). |
| **Interaction (4)** | 31. Information Scent | **Fail** | `line 106` `"Free 30s Wi-Fi Scanner"` -> `/download` misleads; `line 188` `"Compare Router Guides"` links specifically to `/setup/asuswrt-merlin-vpn-router` rather than `/setup` hub. |
| | 32. Visibility of System Status | **Fail** | Unstyled `<pre>` copy button (`nav.js:173-199`) displays both copy and checkmark icons simultaneously (`39×39px`). |
| | 33. Error Prevention | **Needs Work** | Doesn't warn Windows gamers that `traceroute`/`wg show` (`162–163`) are Linux-only, nor warn Linksys Velop owners that bridge/downstream router is needed for console coverage. |
| | 34. Fogg Behavior Model | **Needs Work** | Clear trigger (`evening ping spikes`), but friction in router mental model (`198–199`) and CLI mismatch (`162–163`) lowers ability. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle:** Strong **Discovery** (`/tools/isp-throttling-test` at `146, 218`), weak **Onboarding** handoff for console gamers on Linksys Velop (`198–199`) and Windows GUI users seeing Linux-only `wg show` (`163`).
- **4 SaaS Concepts:**
  - *Time to Value:* Fast for Windows PC gamers (`~723 KB`), slower for PS5/Xbox gamers needing a GL.iNet/Asuswrt router behind their Linksys Velop (`lines 198–199`).
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`line 237`), though `#gigaclear-faq` (`lines 198–199`) lacks a Velop bridge-mode note explaining how to attach a downstream WireGuard router.
  - *Lifecycle Messaging Alignment:* Matches canonical GBP prices & 3-device + router truth (`184, 199`), except `iOS` JSON-LD (`25`).
  - *Involuntary Churn Prevention:* `.cta-strip` (`line 184`) discloses `£1.99` Month-1 -> `£12.49/mo` renewal and a `14-day return guarantee`, and `<aside>` (`line 219`) labels `/pricing` `"Explore Flat Plans"`, **but** omits explicit `0% Year-2 renewal hike` and `1-click cancellation` assurance—plus rural console owners buying on `line 199`'s promise before discovering `Linksys SPNMX56 Velop` lacks native `.conf` import face preventable early-refund churn.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, but `118ch` max prose (`7` blocks `>75ch`), `160.6px` wrapped header at `768px`, missing `.edge-scroll-mask` on `<table>` (`166`), and static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony & Compliance:** `G-7D28EEMNXX` disclosed, `SWEEPR VPN (UK Sole Trader)` entity accurate (`98, 140, 226`), **missing `/terms` in `<footer>` (`227–241`)**. `meta description` (`7, 13, 21`) uses `"bypass peering congestion"` — soften to `"route around"` per `AGENTS.md` Principle 2.
- **CWV / SEO / WCAG 2.2 AA & CI Gate:** Title `50c`, Desc `123c`, `#direct-answer` `50w`, `0` `FAQPage`/`HowTo` JSON-LD (keeps `#gigaclear-faq` compliant!). `2` `<24px` tap targets at `390px` (`lines 140, 146`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<meta description>` + `<h1>` + `.lead` (`lines 7, 139, 141`)
- **Before:**
  - `Meta (line 7)`: `"Stabilize Gigaclear rural FTTP gaming latency and bypass peering congestion using WireGuard (MTU 1420) to London UK-LON-01."` (`123c`)
  - `H1 (line 139)`: `"How to Fix Gigaclear Rural Full Fibre UK Gaming Packet Loss, High Ping & Rubberbanding"` (`86c`)
  - `.lead (line 141)`: `"Gigaclear supplies rapid symmetrical fibre across rural English villages, yet standard residential addresses sit inside CGNAT pools routed out via congested regional aggregators that cause erratic tick-rate hiccups in competitive shooters."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace `"bypass"` (`AGENTS.md` Principle 2), tighten H1 around rural FTTP gaming packet loss, and rewrite `.lead` in active `"you/your"` language.
  - *Round 2 (Critique — Pillar A, B1, B3, B9):* Verify `meta` stays `<=160c` (`128c`) and `H1` stays punchy while retaining `Gigaclear` + `AS51048` + `CGNAT` specificity.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `Meta`: `"Cut Gigaclear rural FTTP gaming packet loss and route around CGNAT evening congestion with 10Gbps London WireGuard (MTU 1420)."` (`127` chars)
  - `H1`: `"Cut Gigaclear Rural Fibre Packet Loss & CGNAT Ping Spikes"` (`57` chars)
  - `.lead`: `"Your Gigaclear fibre line may sync at 900 Mbps, but shared CGNAT routing often sends rural village game traffic through busy regional exchanges. Wrapping sessions to London Docklands locks a direct path."`

### Item 2: `#direct-answer` (`line 144`, `40–60` words)
- **Before (`50` words):** `"Eliminate Gigaclear rural full-fibre CGNAT packet loss and evening tick-rate jitter by wrapping traffic in SWEEPR VPN's 10 Gbps RAM-only WireGuard tunnel over AS51048 LINX London peering. Using fq_codel queue discipline, MTU 1420, and explicit TCPMSS 1340 clamping prevents fragmentation while protecting up to 3 simultaneous devices and routers cleanly."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Explain *why* `fq_codel` and `MTU 1420` help (`fair packet queuing` and `avoiding split packets`) in plain language (`B3`).
  - *Round 2 (Critique — B3, CI Gate 40–60w):* Confirm `41` words (`40–60` compliant) and zero overlap with other `/solutions/*` `#direct-answer` blocks.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`41` words):** `"Stop Gigaclear AS51048 CGNAT ping spikes by routing game traffic through SWEEPR VPN's 10 Gbps London Docklands tunnel (UK-LON-01). Setting MTU = 1420 with server-side fq_codel fair queuing prevents packet fragmentation and bufferbloat across three PCs or a downstream WireGuard router."`

### Item 3: Diagnostic `<pre>` (`lines 161–163`) + Table (`line 168`)
- **Before:**
  - `lines 161–163`: `# Check rural transit hops toward Frankfurt game cluster / traceroute -n -w 2 185.40.64.1 / wg show all transfer`
  - `line 168`: `"99th Percentile RTT Jitter | 26.4 ms tail deviation | fq_codel bounded"` + `"CPU Overhead on Desktop | N/A | < 1.2% ChaCha20 SIMD"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace unlabeled `185.40.64.1` and Linux-only `wg show` (`B7`) with labeled Windows `tracert` + macOS/Linux `traceroute` to `lon01.wg.sweeprvpn.com`; purge unverified `26.4 ms`, `< 1.2%`, and `"N/A"` (`P3-3`).
  - *Round 2 (Critique — Pillar A, C, B7):* Ensure remaining table rows compare genuine architectural states without fabricated numbers.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `lines 161–163`:
    `# Windows CMD: trace rural Gigaclear hops to London PoP`
    `tracert -d lon01.wg.sweeprvpn.com`
    `# macOS / Linux equivalent: traceroute -n -w 2 lon01.wg.sweeprvpn.com`
  - `line 168`:
    `"Peak Queue Stability | Shared CGNAT tail spikes | Server-side fq_codel active queuing"`
    `"Desktop App Footprint | No tunnel routing control | ~723 KB Windows native client"`

### Item 4: `#gigaclear-faq` Console/Router Clarification (`line 199`) + `.cta-strip` (`line 184`)
- **Before:**
  - `line 199`: `"Does SWEEPR cover consoles on Gigaclear? Every subscription includes native clients for 3 devices plus router .conf exports covering PlayStation, Xbox, and Nintendo Switch hardware simultaneously."`
  - `line 184`: `"Monthly access introduces at £1.99 (£12.49/mo thereafter), six-month pricing runs £48.99 (saving 35%), while annual membership totals £74.99/yr (50% cut) with optional +£14.99/yr Wi-Fi Radar & Smart-TV filtering. Protected by a 14-day return guarantee covering 3 devices."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Explicitly warn that stock Linksys SPNMX56 Velop lacks native WireGuard client import (`Mental Model`, `B7`), so console users need a downstream Asuswrt/GL.iNet/OpenWrt router.
  - *Round 2 (Critique — B2, B7, Hick's Law):* Condense `.cta-strip` (`184`) to clear intro + annual anchor without duplicating `/pricing`.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 199`: `"Does SWEEPR cover consoles on Gigaclear? Yes—exported WireGuard .conf files protect unlimited PlayStation, Xbox, and Switch consoles behind a compatible router (GL.iNet, Asuswrt-Merlin, or OpenWrt). Note: Gigaclear's supplied Linksys Velop cannot import .conf directly, so place a WireGuard router downstream or run our native app on 3 PCs/phones."`
  - `line 184`: `"Test Gigaclear routing from £1.99 for Month 1 (renews £12.49/mo) or save 50% at £74.99/yr (price-locked forever) across 3 devices + unlimited router .conf. Covered by our 14-day refund policy."`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: CRM_220_240_IOS_PRELAUNCH]` — `line 25` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier.
- `[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — `lines 157, 168` include unverified `18–35ms`, `26.4 ms`, and `< 1.2%` benchmark figures pending real capture (`ACT#313`).
- `[TRIBUNAL_CANDIDATE: AGENTS_MD_AD_POLICY]` — `lines 7, 13, 21` use `"bypass peering congestion"`; replace `"bypass"` with `"route around"` for strict ad-network compliance.
- `[TRIBUNAL_CANDIDATE: CI_GATE_DIRECT_ANSWER_40_60]` — `#direct-answer` (`line 144`, `50w -> 41w`) and `#gigaclear-faq` (must stay free of `FAQPage` JSON-LD).

---

## 9. Actionable Fixes
1. **[P1] Fix `inline-dark` `<pre>` dual-SVG copy button & static `#mobileInstallHelperSheet`** (`Effort: Low`, `Impact: High`) — `website/solutions/gigaclear-rural-fibre-gaming-packet-loss.html:26-82,243` & `website/nav.js:173-199,652`: Style `.sweepr-pre-copy` & `#mobileInstallHelperSheet` inline or load `style.css`, and update `nav.js?v=91af9eb5`.
2. **[P1] Fix Nav `"Free 30s Wi-Fi Scanner"` scent & `.cta-strip` router link** (`Effort: Low`, `Impact: High`) — `lines 106, 188`: Point `line 106` to `/tools/whats-on-my-wifi` and `line 188` (`"Compare Router Guides"`) to `/setup`.
3. **[P1] Fix `<24px` mobile tap targets & `768px` header wrap** (`Effort: Low`, `Impact: Med`) — `lines 35, 140, 146`: Add `min-height:44px` hit areas to byline and `#direct-answer` links; adjust `.nav-links` at `768px`.
4. **[P1] Cap desktop prose at `68ch`, mask `<table>`, & fix `iOS` JSON-LD** (`Effort: Low`, `Impact: Med`) — `lines 25, 58, 60, 166`: Constrain `.lead`, `.card p`, and `#gigaclear-faq p` to `max-width:68ch`; wrap `<table>` in `.edge-scroll-mask`; qualify `iOS` pre-launch in `line 25`.
5. **[P2] Apply Phase 3B rewrites, purge `"N/A"`/`P3-3` claims, and fix footer** (`Effort: Low`, `Impact: Med`) — `lines 7, 13, 21, 139, 141, 144, 157, 161–163, 168, 184, 199, 227–241`: Deploy rewrites, add Velop router clarification, remove stray `|` (`239`), and add `/terms` + `/warrant-canary`.
