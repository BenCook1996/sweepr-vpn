# Audit: `solutions--comcast-xfinity-broadband-isp-throttling`

## 1. Header Metadata
- **Slug:** `solutions--comcast-xfinity-broadband-isp-throttling`
- **URL Route:** `/solutions/comcast-xfinity-broadband-isp-throttling`
- **File Path:** `website/solutions/comcast-xfinity-broadband-isp-throttling.html` (`273` lines)
- **Category:** `landing-seo` (`inline-dark` template)
- **Overall Grade:** `D` (Severe US locale/GBP-only currency mismatch + broken CLI commands + unverified `640+ Mbps` benchmark + `inline-dark` human-UA `<pre>` & sheet bugs)
- **Pillar Grades:** Pillar A: `C-` | Pillar B: `D+` | Pillar C: `D` | Pillar D: `D` | Pillar E: `D-`
- **Viewport Status (`M2` Chrome 158 CDP):**
  - HTTP `200`, horizontal page overflow `0 / 0 / 0`, nav overlap `0 / 0 / 0` (`768px` `.nav-links` wraps to `~160.6px`)
  - **Desktop prose width (`1440px`):** `4` prose blocks exceed `75ch` (`max 114ch`, `median 87ch`)
  - **Mobile tap targets (`390px`):** `2` non-prose targets `< 24×24px` (`#eeat-author-byline` `277.3×22px` and `#direct-answer` link `283.5×18px`), `3 < 44×44px` (`a.brand` `116.2×30.9px`), `0` spacing collisions (`24` total interactive); at `1440/768px`, `7` nav/inline targets `< 44px` (`2` `< 24px`)
  - **Mobile table (`390px`):** `1` table (`167–170`), `scrollWidth: 348px` vs `350px` parent (`overflowsParent: false`, `withoutMaskCount: 1` — lacks `.edge-scroll-mask`)
  - **Live M2 Human-UA Bugs (`inline-dark` omits `style.css` & `tailwind.min.css`):**
    1. `nav.js:173-199` injects unstyled `.sweepr-pre-copy` button below BOTH `<pre>` blocks (`161–164`, `173–181`) rendering **both** `.icon-copy` and `.icon-check` SVGs visible at **`39×39px`** each
    2. `nav.js:652` `#mobileInstallHelperSheet` drops into `position: static` flow below `<footer>` on mobile iOS/Android UAs
  - **Asset hash drift:** `nav.js?v=e9ff01fc` (`line 236`) is stale vs disk `91af9eb5`; omits `pricing-config.js` and `style.css`

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 139` H1 (`How to Stop Comcast Xfinity Cable Broadband Speed Throttling & DPI Traffic Shaping`): generic cable-VPN headline; any VPN blog could use it unchanged.
  - `line 185` `.cta-strip` (`Start cleanly at £1.99 for your initial month...`): generic pricing copy—and **wrong currency (`GBP`) for a US Comcast Xfinity page**!
  - `lines 157–158` (`AS7922`, `XB7 / XB8 & Arris S33 DOCSIS 3.1`, `19:00–23:30`, `TLS SNI`): genuinely relevant Comcast Xfinity shaping mechanics.
- **Proof of Work Gaps:**
  - **Unverified `P3-3` table & prose claims (`lines 158, 169`):** Claims `"18 Mbps policed flatline"` -> **`"640+ Mbps line pace"`** and **`"140 ms queuing spike"`** -> `"fq_codel AQM stable pacing"` (`169`) without capture metadata or `Pending Capture` disclosure (`protected-registry.json:2585`).
  - Zero real `AS7922` traceroute or Cloudflare/iPerf3 log capture.
- **Mechanism Over Adjectives:** Good `DOCSIS 3.1/4.0`, `TLS SNI`, `US-NYC-01` / `US-LAX-01`, `MTU = 1420`, `10.64.0.1` details. **However:**
  - **Literal Markdown Backticks (`line 158`):** Renders `` (`US-NYC-01`) `` and `` (`US-LAX-01`) `` verbatim inside HTML `<p>`!
  - **Broken / Unrunnable CLI Commands (`lines 162–164`):**
    1. `line 162–163`: `curl -o /dev/null -w "speed=%{speed_download}\n"` has a **literal newline inside the double-quoted `-w` string** (works in bash, fails in Windows CMD/PowerShell where `curl` aliases `Invoke-WebRequest` or `/dev/null` doesn't exist!).
    2. `line 164`: `iperf3 -c nyc01.wg.sweeprvpn.com -P 1 -t 15` assumes `iperf3` is installed AND assumes `nyc01.wg.sweeprvpn.com` exposes an unauthenticated public `iperf3` daemon on port `5201` (which fails/times out for normal visitors!).
  - **West Coast Gap (`line 179`):** `#direct-answer` (`144`) and prose (`158`) cite both `US-NYC-01` and `US-LAX-01`, **but** `<pre>` (`179`) hardcodes only `Endpoint = nyc01.wg.sweeprvpn.com:51820` with no note telling California/Pacific Northwest Xfinity users to use `lax01.wg.sweeprvpn.com:51820`!
- **AI Clichés & Formatting Tells:**
  - `0` em-dashes, `0` `"seamless"`, **but** AI-formulaic `.cta-strip` copy (`185`: `"Start cleanly at..."`, `"step down 35%"`) and `line 138` `rounded-full` badge.
- **Cross-Page & Product Truth Inconsistencies (`protected-registry.json`):**
  1. **Severe US Currency & Locale Drift (`lines 2, 11, 25, 107, 185`):** Page targets **US Comcast Xfinity (`AS7922`, `21:00 EST`)**, yet sets `<html lang="en-GB">` (`2`), `og:locale="en_GB"` (`11`), JSON-LD `priceCurrency: "GBP"` (`25`), nav `Pricing (£1.99 Trial)` (`107`), and `.cta-strip` (`185`) **100% in GBP (`£1.99 / £12.49 / £48.99 / £74.99 / +£14.99`) with ZERO USD pricing (`$2.99 / $15.99 / $61.99 / $95.99 / +$19.99`)**! Even `rogers` (`CAD`) and `telstra` (`AUD`) included parenthetical local prices; Comcast has ZERO USD!
  2. **Wrong JSON-LD Download URL & Pre-launch `iOS` (`line 25`):** Legacy root `https://sweeprvpn.com/SWEEPRVPN.exe` + `iOS` without pre-launch qualifier (`#220/#240`).
  3. **Broken Nav Scent (`line 106`):** `"Free 30s Wi-Fi Scanner"` links to `/download` instead of `/tools/whats-on-my-wifi`.
  4. **3-Seat + Unlimited Router omission (`line 185`):** `"Three installations"` omits unlimited devices behind a WireGuard router (especially important because Xfinity XB7/XB8 gateways cannot run WireGuard natively!).
  5. **Footer omits `/terms` and `/warrant-canary` (`lines 220–234`)** and has stray `|` (`232`).
  6. **Outbound Link to Held `P2-1` Target (`line 198`):** Cross-Cluster Engineering Manuals links to `/solutions/t-mobile-5g-home-internet-remote-dev-ssh` (`line 198`), a held `P2-1 CONSOLIDATE_301` target (`protected-registry.json:26`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence (`website/solutions/comcast-xfinity-broadband-isp-throttling.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | `Pass` | `#direct-answer` (`142–148`) summarizes `US-NYC-01` / `US-LAX-01`, `MTU 1420`, `UDP 51820`, and `10.64.0.1` right under the lead. |
| **B2. Scannability** | `Needs Work` | `1440px` prose reaches `114ch` (`4` blocks `>75ch`, `median 87ch`); `line 185` `.cta-strip` is a dense 42-word GBP pricing paragraph. |
| **B3. Plain Language for Jargon** | `Needs Work` | Drops `DOCSIS 3.1/4.0`, `TLS Server Name Indication (SNI)`, `policed flatline`, and `fq_codel AQM` without explaining in plain English why Netflix/YouTube/cloud backups slow down while Speedtest.net looks fast (`157`). |
| **B4. Action-Oriented Labels** | `Needs Work` | `"Encrypt Xfinity Traffic Today"` (`188`) and `"Test Xfinity Throttling →"` (`211`) are strong, **but** `"Free 30s Wi-Fi Scanner"` (`106` -> `/download`) and `"Get SWEEPR App"` (`212` -> `/download` without USD pricing context) misalign. |
| **B5. User Outcomes Over Features** | `Pass` | `line 157` captures the exact Comcast frustration (`"transfer throughput collapses while short browser speed tests appear healthy"`). |
| **B6. Progressive Disclosure** | `Needs Work` | Shows broken Linux `curl`/`iperf3` CLI (`161–164`) before telling XB7/XB8 gateway owners whether to install on their Windows/Mac laptop or bridge XB7/XB8 to an OpenWrt/GL.iNet router. |
| **B7. Helpful Friction Microcopy** | `Fail` | Critical omissions: (1) zero mention that Comcast `XB7`/`XB8` gateways lack native WireGuard client support (must use app on PC/Mac or Bridge Mode + downstream router); (2) `iperf3 -c nyc01...` (`164`) & `/dev/null` `curl` (`162`) fail on Windows/typical user setups; (3) no `lax01` note inside `<pre>` (`179`) for West Coast Xfinity users; (4) **100% GBP pricing (`185`)** forces US Comcast customers to mentally convert pounds! |
| **B8. Consistent Voice / Tone** | `Needs Work` | UK-centric GBP & `en-GB` (`2, 11, 107, 185`) jarring on a US Comcast Xfinity (`EST`) page. |
| **B9. Conversational "You/Your" Framing** | `Pass` | Uses `"your initial month"`, `"Your Browser"` (`185, 207`). |
| **B10. Eliminate Redundancy** | `Needs Work` | Repeats `MTU 1420` across meta (`7`), `#direct-answer` (`144`), `.grid-3` (`153`), and `<pre>` (`175`); `.cta-strip` (`183–191`) & `<aside>` (`203–215`) sit 12 lines apart. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio:** Table (`167–170`) is concise (`3` rows, `0px` mobile overflow), **but** pairs an unverified `640+ Mbps line pace` (`169`) and `140 ms` vs qualitative `fq_codel AQM stable pacing` (non-comparable rows!).
- **AI Template Tells:**
  - `rounded-full` badge (`138`).
  - Legacy `inline-dark` shell omitting `style.css` and `tailwind.min.css`.
  - Literal backticks `` `US-NYC-01` `` / `` `US-LAX-01` `` (`158`).
- **Live M2 Visual Defects:**
  - **Broken `<pre>` copy buttons (`nav.js:173-199`):** Both `<pre>` blocks (`161–164`, `173–181`) render unstyled native buttons with dual `39×39px` SVGs under human UA.
  - **Broken `#mobileInstallHelperSheet` (`nav.js:652`):** Renders `position: static` below `<footer>` on mobile UAs.
  - **Literal newline inside `<pre>` (`162–163`)** splits `-w "speed=%{speed_download}\n"` visibly across two lines.

### Mandatory: What to Delete / Cut
1. **Cut GBP-only pricing in `.cta-strip` (`line 185`):** Replace with USD canonical pricing (`$2.99` 1st month -> `$15.99/mo`, `$61.99/6mo`, `$95.99/yr`, `+$19.99/yr` add-on) AND load `pricing-config.js` + `#currencySelectorMount`!
2. **Delete literal backticks (`line 158`):** Replace `` `US-NYC-01` `` / `` `US-LAX-01` `` with `<code>US-NYC-01</code>` / `<code>US-LAX-01</code>`.
3. **Cut broken `iperf3 -c nyc01.wg.sweeprvpn.com` & `/dev/null` multi-line `curl` (`lines 162–164`):** Replace with our real browser-based `/tools/isp-throttling-test` or cross-platform PowerShell/macOS `curl.exe` single-line command.
4. **Cut unverified `640+ Mbps line pace`, `18 Mbps`, and `140 ms` cells (`lines 158, 169`)** until real residential `AS7922` iPerf3 captures exist (`Pending Capture`, `protected-registry.json:2585`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | Law | Verdict | Evidence & Notes (`comcast-xfinity-broadband-isp-throttling.html`) |
|---|---|---|---|---|
| 1 | Perception | Aesthetic-Usability Effect | `Fail` | Human-UA `<pre>` dual-SVG `39×39px` copy bug (`nav.js:173-199`), static `#mobileInstallHelperSheet`, broken line-wrap inside `curl -w` (`162–163`), literal backticks (`158`). |
| 2 | Perception | Common Region | `Pass` | Clean `.card`, `.stat-box`, `.cta-strip`, and `.journey-card` containers. |
| 3 | Perception | Proximity | `Pass` | Logical vertical rhythm between prose, CLI probe, table, and `.conf`. |
| 4 | Perception | Prägnanz | `Pass` | Minimal `273`-line structure with clear visual hierarchy. |
| 5 | Perception | Similarity | `Fail` | Nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download` instead of scanner tool; `US` page uses `GBP` (`107, 185`). |
| 6 | Perception | Uniform Connectedness | `Pass` | Coherent dark-mode surface tokens across cards and `<aside>`. |
| 7 | Perception | Von Restorff Effect | `Needs Work` | `.cta-strip` (`183–191`) and `.journey-card` (`203–215`) place two bright emerald `.btn` actions close together (`188, 211`). |
| 8 | Memory/Dec | Choice Overload | `Pass` | Clean 4-link cross-cluster list (`196–201`) and 2-button CTA strips. |
| 9 | Memory/Dec | Chunking | `Needs Work` | `1440px` prose reaches `114ch` (`4 >75ch`, `median 87ch`); `.cta-strip` (`185`) packs 5 GBP prices into one dense sentence. |
| 10 | Memory/Dec | Cognitive Bias | `Fail` | Table (`169`) presents unverified `18 Mbps -> 640+ Mbps` and `140 ms -> fq_codel` (`Pending Capture`). |
| 11 | Memory/Dec | Cognitive Load | `Needs Work` | US visitors have to mentally convert `£1.99 / £12.49 / £48.99 / £74.99` (`185`) into USD and guess whether XB7/XB8 supports WireGuard natively. |
| 12 | Memory/Dec | Flow | `Needs Work` | Clicking `Copy` on `161–164` copies a Windows-broken `/dev/null` `curl` command and an unhosted `iperf3` command; clicking nav `Pricing (£1.99 Trial)` (`107`) triggers currency friction for US visitors. |
| 13 | Memory/Dec | Goal-Gradient | `Pass` | Flows cleanly from problem -> probe -> `.conf` -> `/tools/isp-throttling-test` (`211`). |
| 14 | Memory/Dec | Hick's Law | `Pass` | Minimal choices (`2` CTAs per strip, `4` cross-links). |
| 15 | Memory/Dec | Mental Model | `Fail` | Lists `XB7 / XB8 & Arris S33` (`151`) without noting that Xfinity XB7/XB8 gateways cannot run WireGuard natively (must run client on PC/Mac or put XB7/XB8 in Bridge Mode + OpenWrt/GL.iNet router!). |
| 16 | Memory/Dec | Miller's Law | `Needs Work` | `5` unfamiliar GBP numbers in `line 185` plus `12` footer links (`221–233`). |
| 17 | Memory/Dec | Peak-End Rule | `Pass` | `<aside>` (`203–215`) ends on a localized Comcast probe CTA (`"Test Xfinity Throttling →"`). |
| 18 | Memory/Dec | Selective Attention | `Pass` | `#direct-answer` (`142`) and `.stat-val` (`150–154`) highlight US East/West ingress clearly. |
| 19 | Memory/Dec | Serial Position | `Needs Work` | Top nav (`107`) shows `£1.99 Trial` to a US Comcast user immediately on landing. |
| 20 | Memory/Dec | Working Memory | `Pass` | Keeps `MTU = 1420`, `DNS = 10.64.0.1`, and `PersistentKeepalive = 25` grouped in `<pre>` (`173–181`). |
| 21 | Memory/Dec | Zeigarnik Effect | `Pass` | `"Run Shaping Audit"` (`189`) and `"Test Xfinity Throttling →"` (`211`) drive diagnostic action. |
| 22 | System | Doherty Threshold | `Pass` | Fast static HTML + `speculationrules` (`237–271`). |
| 23 | System | Fitts's Law | `Needs Work` | `2` mobile targets `< 24px` (`140` `22px`, `146` `18px`), `3 < 44px` (`390px`); `7 < 44px` at `1440/768px`; broken `39×39px` human-UA `<pre>` button. |
| 24 | System | Jakob's Law | `Fail` | Showing GBP-only pricing (`107, 185`) on a US ISP page violates regional e-commerce conventions. |
| 25 | System | Occam's Razor | `Needs Work` | `.cta-strip` (`183–191`) and `<aside>` (`203–215`) duplicate CTA panels 12 lines apart. |
| 26 | System | Paradox of Active User | `Fail` | Users copying `<pre>` (`162–164`) hit `/dev/null` on Windows and an unreachable/uninstalled `iperf3` server; West Coast users copying `179` get `nyc01` instead of `lax01`! |
| 27 | System | Pareto Principle | `Pass` | Focuses on TLS SNI shaping (`157`) during `19:00–23:30` peak windows, the core Xfinity complaint. |
| 28 | System | Parkinson's Law | `Pass` | `"10s ISP Throttling & Latency Test"` (`146`) sets a quick action expectation. |
| 29 | System | Postel's Law | `Fail` | Zero `pricing-config.js` / `#currencySelectorMount` currency adaptation for US visitors. |
| 30 | System | Tesler's Law | `Needs Work` | Leaves West Coast endpoint substitution (`nyc01` -> `lax01`) and XB7/XB8 Bridge Mode reality unstated. |
| 31 | Interaction | Information Scent | `Fail` | Nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download`; `"Pricing (£1.99 Trial)"` (`107`) signals UK-only product to a US Xfinity customer. |
| 32 | Interaction | Visibility of System Status | `Pass` | Links to `/tools/isp-throttling-test` (`146, 189, 211`) for live shaping confirmation. |
| 33 | Interaction | Error Prevention | `Fail` | Broken newline in `curl -w` (`162–163`), unusable `iperf3` test (`164`), missing XB7/XB8 Bridge Mode note (`151`), and missing `lax01` comment in `<pre>` (`179`). |
| 34 | Interaction | Fogg Behavior Model | `Needs Work` | US buyer motivation drops sharply at `£1.99 / £74.99` GBP-only pricing (`107, 185`) and failed CLI commands (`162–164`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery:* Captures high-intent US Comcast Xfinity (`AS7922`) searchers.
  - *Signup & Trial/Checkout:* **Severe Currency Friction** — 100% GBP pricing (`107, 185`) with zero USD (`$2.99 / $15.99 / $61.99 / $95.99`), zero `/order` links on page, and no `pricing-config.js`.
  - *Onboarding & Activation:* Broken `curl`/`iperf3` CLI (`162–164`) and missing `XB7`/`XB8` Bridge Mode clarification (`151`).
  - *Habit/Retention:* Strong `/tools/isp-throttling-test` handoff (`146, 189, 211`).
- **4 SaaS Concepts:**
  - *TTV:* Delayed by broken CLI commands and missing West Coast `lax01` prompt in `<pre>`.
  - *Self-Serve to Support Handoffs:* Needs clear XB7/XB8 Bridge Mode + OpenWrt link (`199`) explanation.
  - *Lifecycle Messaging Alignment:* **Fails** US localization (`en_GB` `11`, `GBP` `25, 107, 185` on a `21:00 EST` US Comcast page!).
  - *Involuntary Churn Prevention:* `185` mentions 14-day refund (`"14-day cancellation protection"`), lacks 0% Year-2 renewal lock wording.
- **`1440 / 768 / 390` Responsiveness:**
  - `0px` nav overlap & page overflow, `768px` nav wraps to `160.6px`.
  - `1440px` prose `max 114ch` (`median 87ch`).
  - Human-UA `<pre>` dual-SVG `39×39px` bug (`nav.js:173-199`) and static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony Check:** Canonical `SWEEPR VPN (UK Sole Trader)` (`98, 219`), GA4 `G-7D28EEMNXX` (`90–95`), **footer (`221–233`) omits `/terms` and `/warrant-canary`**, stray `|` (`232`). Note `AGENTS.md` Principle 2: copy cleanly frames around *ISP DPI traffic shaping & SNI privacy* (zero copyright/geo-unblock claims).
- **OS-Aware Edge States:** `line 106` `/download` mismatch for Wi-Fi Scanner; `line 25` JSON-LD `/SWEEPRVPN.exe` + `iOS`.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` (`57c`), `<meta description>` (`145c`), `#direct-answer` (`45` words), `0` `FAQPage`/`HowTo`.
  - **Outbound Held `P2-1` Link (`line 198`):** Links to `/solutions/t-mobile-5g-home-internet-remote-dev-ssh` (`line 198`), a held `P2-1 CONSOLIDATE_301` candidate (`protected-registry.json:26`); requires `#203` link-mesh review post-gate.
  - `nav.js?v=e9ff01fc` (`236`) stale vs `91af9eb5`.
  - WCAG 2.2 AA: `2` mobile targets `< 24×24px` (`140` `22px`, `146` `18px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: H1 & Literal Backticks Cleanup (`lines 139, 158`)
- **Before:**
  - H1 (`139`): `How to Stop Comcast Xfinity Cable Broadband Speed Throttling & DPI Traffic Shaping`
  - Prose (`158`): ``SWEEPR replaces inspectable cleartext metadata with constant-signature WireGuard handshakes directed toward our New York (`US-NYC-01`) or Los Angeles (`US-LAX-01`) clusters.``
- **Rounds (1–3):**
  - *Round 1 (Draft):* Tighten H1 from 82 chars to ~56 chars with `AS7922` + `US-NYC-01 / US-LAX-01` context; strip literal backticks in `158` and explain Xfinity XB7/XB8 gateway reality (`B7`).
  - *Round 2 (Critique — Pillar A + B2):* Keep primary SEO terms (`Comcast Xfinity`, `ISP Throttling`, `DPI`) without fluff; avoid `"obfuscated"` (`141`) which can imply stealth/AmneziaWG (not shipped! SWEEPR uses standard WireGuard encryption hiding TLS SNI).
  - *Round 3 (Refine — Critic Approved):* Clean, mechanism-accurate (`ChaCha20 payload encryption`, not obfuscation).
- **A-Grade Final Iterated Rewrite:**
  - **H1 (`139`):** `Stop Comcast Xfinity (AS7922) Evening Throttling & DPI Shaping`
  - **Prose (`158`):** `SWEEPR replaces readable TLS SNI metadata with encrypted ChaCha20 WireGuard tunnels to New York (<code>US-NYC-01</code>) or Los Angeles (<code>US-LAX-01</code>). Because Xfinity XB7/XB8 gateways lack native WireGuard menus, run the SWEEPR app on your PC/Mac or enable Bridge Mode with a downstream OpenWrt router.`

### Item 2: `#direct-answer` (`line 144`) — *Word-Count Locked (`40–60` words)*
- **Before (`45` words):**
  `Wrapping Comcast Xfinity AS7922 traffic inside SWEEPR VPN's 10 Gbps WireGuard tunnel (US-NYC-01 nyc01.wg.sweeprvpn.com or US-LAX-01 lax01.wg.sweeprvpn.com, MTU 1420, UDP 51820) conceals TLS SNI headers from DOCSIS deep packet inspection. ChaCha20 encryption and 10.64.0.1 DNS keep evening downloads and cloud syncs steady across three devices.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add XB7/XB8 client/Bridge Mode note and keep exact endpoints (`US-NYC-01` / `US-LAX-01`), `MTU 1420`, and `10.64.0.1` inside `40–60` words.
  - *Round 2 (Critique — CI Gate + B3):* Verify `40–60` word window and `<30%` 5-gram overlap vs `rogers` (`currently 15.18%`).
  - *Round 3 (Refine — Critic Approved):* Exact `45` words; crystal-clear US routing and device limit.
- **A-Grade Final Iterated Rewrite (`45` words):**
  `Encrypt Comcast Xfinity AS7922 traffic over SWEEPR's US-NYC-01 or US-LAX-01 WireGuard nodes (MTU 1420, UDP 51820) via our desktop/Android apps—or a downstream router if your XB7/XB8 is bridged. ChaCha20 framing hides TLS SNI headers from DOCSIS DPI while 10.64.0.1 DNS covers three devices and routers.`

### Item 3: `.cta-strip` USD Localization & Conversion Microcopy (`lines 185–190`)
- **Before (`line 185`):**
  `Start cleanly at £1.99 for your initial month (£12.49 thereafter), step down 35% with six-month coverage at £48.99, or secure full annual service at £74.99 (saving half, plus optional +£14.99/yr Wi-Fi Radar defense). Three installations included with 14-day cancellation protection.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Switch primary pricing on this US Comcast page to canonical USD (`$2.99` 1st month -> `$15.99/mo`, `$61.99/6mo`, `$95.99/yr`, `+$19.99/yr` add-on, `protected-registry.json:2401-2410`), and add `/order?plan=annual` CTA alongside `/download` or `/tools/isp-throttling-test`.
  - *Round 2 (Critique — B4, B7, Pillar E):* Replace vague `"Three installations"` + `"14-day cancellation protection"` with exact `3 simultaneous devices + unlimited behind a bridged router`, `14-day money-back guarantee`, and `0% Year-2 renewal hike`.
  - *Round 3 (Refine — Critic Approved):* Immediate USD resonance for US Xfinity visitors.
- **A-Grade Final Iterated Rewrite:**
  - **Body (`185`):** `Try Month 1 for $2.99 ($15.99/mo thereafter), choose 6 months at $61.99, or lock the Annual Plan at $95.99/yr ($8/mo eq — 0% Year-2 renewal hikes; optional +$19.99/yr Smart-TV Shield). Includes 3 simultaneous devices plus unlimited hosts on a bridged router, backed by a 14-day refund guarantee.`
  - **Primary CTA (`188`):** `Get US WireGuard Plans ($95.99/yr)` (`-> /order?plan=annual`, `rel="nofollow"`)
  - **Secondary CTA (`189`):** `Run Free Shaping Test` (`-> /tools/isp-throttling-test`)

### Item 4: CLI Verification Fix & `<pre>` West Coast Note (`lines 160–164, 173–181`)
- **Before:**
  - `162–164`: multi-line `curl -o /dev/null` + unhosted `iperf3 -c nyc01.wg.sweeprvpn.com`
  - `179`: `Endpoint = nyc01.wg.sweeprvpn.com:51820` (no West Coast option)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace broken `curl`/`iperf3` with OS-clean browser `/tools/isp-throttling-test` + single-line `curl` (`--output /dev/null` or `NUL`), and add `# West Coast Xfinity: lax01.wg.sweeprvpn.com:51820` above `<pre>` (or as comment inside `.conf` preview).
  - *Round 2 (Critique — B3, B7, Error Prevention):* Keep commands genuinely runnable by a Comcast customer without needing a private `iperf3` daemon.
  - *Round 3 (Refine — Critic Approved):* Eliminates broken newline and unreachable `iperf3` error.
- **A-Grade Final Iterated Rewrite:**
  - **160–164 (`<pre>`):**
    `# Measure single-stream Cloudflare pull before vs. after WireGuard (macOS / Linux):`
    `curl -s -o /dev/null -w "Throughput: %{speed_download} B/s | TTFB: %{time_starttransfer}s\n" https://speed.cloudflare.com/__down?bytes=50000000`
    `# Or run our 10-second browser probe at /tools/isp-throttling-test (no CLI needed).`
  - **173 note:** `# East Coast: nyc01.wg.sweeprvpn.com:51820 | West Coast: lax01.wg.sweeprvpn.com:51820`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 25` `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `lines 158, 169` assert `18 Mbps -> 640+ Mbps` and `140 ms` without `Pending Capture` disclosure (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` / `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — `line 198` links to `/solutions/t-mobile-5g-home-internet-remote-dev-ssh`, a held `P2-1 CONSOLIDATE_301` target (`protected-registry.json:26`); swapping or pruning post-gate must preserve `#203` internal link-equity invariants.
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Switching JSON-LD/meta/CTA pricing to USD (`$2.99/$15.99/$61.99/$95.99`) and editing `#direct-answer` (`144`, `45w` -> `45w`) requires `node scripts/ci-seo-quality-gate.mjs` check.

---

## 9. Actionable Fixes
1. **[P0] Fix severe US/GBP currency mismatch (`lines 25, 107, 185`) & add `pricing-config.js` + `#currencySelectorMount` defaulting/showing USD (`$2.99 / $15.99 / $61.99 / $95.99 / +$19.99`)** — `Effort: Med` | `Impact: High` — `website/solutions/comcast-xfinity-broadband-isp-throttling.html:2, 11, 25, 107, 185`. Also note `XB7`/`XB8` Bridge Mode requirement (`151`) and `lax01.wg.sweeprvpn.com` (`179`).
2. **[P0] Fix broken multi-line `curl` & unreachable `iperf3` CLI (`162–164`) + strip literal backticks (`158`)** — `Effort: Low` | `Impact: High` — `website/solutions/comcast-xfinity-broadband-isp-throttling.html:158, 160–164`.
3. **[P1] Fix live human-UA `<pre>` dual-SVG `39×39px` copy buttons & static `#mobileInstallHelperSheet` (`inline-dark` CSS parity) + `768px` nav wrapping** — `Effort: Med` | `Impact: High` — `website/solutions/comcast-xfinity-broadband-isp-throttling.html:26–82, 102–117, 236` (`nav.js:173-199, 652`).
4. **[P1] Fix JSON-LD `/SWEEPRVPN.exe` -> `/download/SWEEPRVPN.exe` + `iOS` pre-launch (`25`), fix nav `"Free 30s Wi-Fi Scanner"` (`106`) -> `/tools/whats-on-my-wifi`, and remove/qualify unverified `640+ Mbps` (`169`)** — `Effort: Low` | `Impact: Med` — `website/solutions/comcast-xfinity-broadband-isp-throttling.html:25, 106, 158, 169`.
5. **[P2] Shorten H1 (`139`), soften `"obfuscated"` (`141`) -> `"encrypted"`, add `/terms` & `/warrant-canary` to footer (`220–234`), sync `nav.js?v=91af9eb5`, and cap prose at `70ch`** — `Effort: Low` | `Impact: Med` — `website/solutions/comcast-xfinity-broadband-isp-throttling.html:139, 141, 220–236`.
6. **[P2] Swap/Prune Outbound Link to Held `P2-1` Target (`/solutions/t-mobile-5g-home-internet-remote-dev-ssh`) Post-Gate** — `Effort: Low` | `Impact: Low` — `website/solutions/comcast-xfinity-broadband-isp-throttling.html:198`. Once GSC `indexed > 47/94` unlocks `P2-1` consolidation, replace `line 198` with the canonical consolidation target or an active remote-dev guide (e.g., `/solutions/virgin-media-remote-dev-ssh`) without breaching `#203` link-equity invariants.
