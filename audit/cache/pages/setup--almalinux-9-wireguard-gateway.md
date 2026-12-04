# Page Audit: `setup--almalinux-9-wireguard-gateway`

## 1. Header Metadata
- **Slug:** `setup--almalinux-9-wireguard-gateway`
- **URL Route:** `/setup/almalinux-9-wireguard-gateway`
- **File Path:** `website/setup/almalinux-9-wireguard-gateway.html`
- **Category:** `landing-seo` (`inline-dark` template)
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **C** | B: **C-** | C: **D** | D: **D+** | E: **D**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`scrollWidth` `1425`, `overflowPx: -15`), nav overlap `0px` (`sticky` header `77px`), prose max **`132ch`** / median **`109ch`** (**`11 / 12`** prose blocks `>75ch`), min contrast `5.7:1` (`0` contrast failures), `43` interactive targets (`2 <24px`, `7 <44px`), table `978/980px` (`0` overflow).
  - `768×1024`: Horizontal overflow `0px`, nav overlap `0px` (header wraps to **`160.6px`** height because `.nav` uses `flex-wrap:wrap`), prose max `93ch` / median `78ch` (`8/12 >75ch`), table `711/713px`.
  - `390×844`: Horizontal overflow `0px`, nav overlap `0px` (`77px` sticky header), prose max `47ch` / median `39ch` (`0 >75ch`, `9 <45ch`), tap targets `39` total (**`1 <24px`** at `22px` height on `#eeat-author-byline` link, **`3 <44px`**), table `348/350px` (`0` overflow, lacks `.edge-scroll-mask`).
  - **Live Human-UA Bugs (M2):** Omits `style.css` and Tailwind CSS, triggering two broken `nav.js` interactions: (1) `nav.js:173-199` injects an unstyled `<button class="copy-spring-btn sweepr-pre-copy">` below all 3 `<pre>` blocks (`200–206`, `211–222`, `227–229`) with **both** `.icon-copy` and `.icon-check` rendered simultaneously at `39×39px` each; (2) `nav.js:652` renders `#mobileInstallHelperSheet` in `position: static` below `<footer>` on mobile iOS/Android taps.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 140` (`<p class="lead">`): *"Configure an enterprise-grade WireGuard gateway on RHEL 9 / AlmaLinux 9 / Rocky Linux 9 using native kernel modules, firewalld rich rules, and masquerading."* — Any WireGuard vendor (Mullvad, Proton, IVPN) could paste this unchanged; also inaccurately says `"firewalld rich rules"` when `line 221` uses a `firewall-cmd --direct` rule (`--direct` is deprecated in RHEL 9 `firewalld`!).
  - `line 171–172` (`.cta-strip`): *"Deploying Workstation Endpoints Alongside Your RHEL 9 Gateway?"* / `"Grab Desktop Client"` — generic cross-sell pitching Windows/macOS `.exe`/`.dmg` binaries (`~723 KB` / `~7.6 MB`) while failing to explain how the headless AlmaLinux admin actually obtains `~/sweepr-ams01.conf` (`line 202`).
- **Proof of Work Gaps:**
  - `line 191` claims `940+ Mbps (Line-Rate 1GbE)` on a `4-vCPU EPYC VM` without any `Pending Capture` caveat (`protected-registry.json:2585` specifies residential/real `iPerf3` captures remain `Pending Capture P2-1 / P3-3 / ACT#313`).
  - Zero verifiable live proof: no `wg show` sample handshake output, no SELinux `ausearch`/`ls -Z /etc/wireguard` verification output, and no link to `/api/proof/live-stats` for real 8-POP RTTs.
- **Mechanism Over Adjectives:**
  - Strong mechanisms present (`wireguard.ko` kernel `5.14`, `ChaCha20-Poly1305`, `NetworkManager_t`, `restorecon -Rv`, `rp_filter=2`, `TCPMSS --clamp-mss-to-pmtu`, `10.64.0.1`), **but** undermined by `"enterprise-grade"` (`140`) and `"Enterprise Gateway"` (`6, 94, 137`) buzzword framing that contrasts with `SWEEPR VPN (UK Sole Trader)` reality.
- **AI Clichés Detected:**
  - `"enterprise-grade"` (`line 140`), `"Enterprise"` repeated in `<title>` (`6`), badge (`137`), H2 (`245`).
  - Zero forbidden AI words (`delve`, `seamless`, `game-changer`, `unleash`, `supercharge`).
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Broken JSON-LD `downloadUrl` & Pre-Launch `iOS` (`line 25`):** Lists `"downloadUrl":"https://sweeprvpn.com/SWEEPRVPN.exe"` (missing `/download/`, whereas canonical URL is `https://sweeprvpn.com/download/SWEEPRVPN.exe`) and includes `iOS` in `operatingSystem` despite Apple App Store `apps/mobile-ios` being `PRE-LAUNCH / NOT YET LIVE` (`protected-registry.json:2331-2335`).
  2. **Hardcoded GBP & Missing `pricing-config.js` (`lines 106, 278`):** Omits `pricing-config.js` and `#currencySelectorMount`; hardcodes `Pricing (£1.99 Trial)` (`106`) and `Get Annual Key (£74.99/yr)` (`278`) instead of 7-currency `data-price` bindings. Also `line 278` `/order?plan=annual` lacks `rel="nofollow"` (present on `glass-nav/TW` pages).
  3. **Linux Binary & Device-Limit Drift (`lines 172, 175, 264, 274–280`):** Fails to state clearly that SWEEPR has **no hosted `.deb/.rpm/.AppImage` Linux binary** (`protected-registry.json:2361`), and fails to clarify the canonical **`3` simultaneous devices + unlimited downstream LAN clients behind a WireGuard gateway** rule (`protected-registry.json:2484-2487`).
  4. **Code Typo / Whitespace Bug (`line 221`):** `FORWARD 0   -p tcp` contains triple spaces where a `\` line-continuation was stripped, and `--direct` rules trigger deprecation warnings on EL9 `nftables`-backed `firewalld`.
  5. **Stale `nav.js` Cache-Buster & Missing Footer Legal Links (`lines 285–303`):** Loads `nav.js?v=e9ff01fc` (disk: `91af9eb5`); `<footer>` (`287–301`) omits `/terms` and `/warrant-canary` (while `#eeat-author-byline` at `139` links `/warrant-canary`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Needs Work** | `#direct-answer` (`141–147`) front-loads `dnf` + `nmcli` + `firewalld`, but `138–167` stacks badge, H1, byline, lead, `#direct-answer`, `<dl>`, AND a redundant `.grid-3` (`154–167`) before the first actionable step (`198`). |
| B2 | Scannability | **Needs Work** | `1440px` prose hits **`132ch` max / `109ch` median** (`11/12` blocks `>75ch` — e.g. `181`, `199`, `210`) because `<main>` is `1020px` wide with no `max-width: 68ch` prose cap. `247–267` dumps 19 ungrouped cross-links. |
| B3 | Plain language for networking jargon | **Needs Work** | `rp_filter = 2` (`213`), `TCPMSS --clamp-mss-to-pmtu` (`221`), `NetworkManager_t` (`193`), and `user_home_t` (`234`) appear in `180–224` without a plain-English "why this matters to your connection" one-liner until buried in the FAQ (`232–243`). |
| B4 | Action-oriented labels | **Needs Work** | `line 175` `"Grab Desktop Client"` and `line 109` `"Download (~723 KB)"` use Windows-binary labels on an AlmaLinux server page instead of `"Export EL9 .conf Key"` / `"Generate Gateway Keys"`. |
| B5 | User outcomes over features | **Needs Work** | `154–167` stat cards (`Built-in 5.14 kmod`, `nmcli + firewalld`, `Enforcing Ready`) describe OS internals rather than gateway outcomes (e.g., zero LAN leaks on reboot, full gigabit routing without disabling SELinux). |
| B6 | Progressive disclosure | **Fail** | `245–268` dumps **19 ungrouped links** (mixing EL9 with `Apple TV`, `SteamOS`, `Sony Bravia`, `Samsung TV`, and `Eduroam`) in one flat `<ul>` list, overwhelming post-setup scanning. |
| B7 | Helpful microcopy at friction points | **Fail** | `line 202` assumes `~/sweepr-ams01.conf` already exists on the server with zero microcopy explaining how to export it from `/dashboard` after `/order`; `278` gives zero 14-day refund, 3-seat+gateway, or auto-renewal microcopy. |
| B8 | Consistent voice / context-adapted tone | **Needs Work** | Shifts abruptly from dry RHEL sysadmin documentation (`198–243`) to generic marketing (`"Grab Desktop Client"` at `175`, `"enterprise-grade"` at `140`). |
| B9 | Conversational "you/your" framing | **Pass** | Uses direct imperative and second-person phrasing in steps (`199`, `210`, `226`, `275`). |
| B10 | Eliminate redundancy | **Fail** | `.grid-3` (`154–167`) repeats `<dl class="sweepr-geo-specs">` (`148–152`) immediately above it; both `.cta-strip` (`169–178`) and `<aside data-journey-intent>` (`270–282`) pitch account/plan actions without distinct roles. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - The dark `#070b14` surface and `#0f172a` cards (`27–64`) have clean contrast (`min 5.7:1`), **but** data-ink suffers severely from duplicate stat cards (`148–167`), `768px` header wrapping to **`160.6px`** tall (`M2 navHeight: 160.6` because `.nav-links` wraps below `.brand` before the `@media (max-width:767px)` breakpoint!), and `1020px`-wide unwrapped prose reaching `132ch`.
- **AI Template Tells:**
  - Generic 3-column stat card row (`.grid-3`, `154–167`) filled with labels (`Built-in 5.14 kmod`, `nmcli + firewalld`, `Enforcing Ready`) instead of genuine telemetry.
  - Linear emerald-to-slate gradient `.cta-strip` (`59`) right above the comparison table.
- **Live M2 Visual Defects:**
  - **Broken `<pre>` Copy Buttons:** Under real human UA, `nav.js:173-199` injects `.copy-spring-btn.sweepr-pre-copy` below `<pre>` (`200`, `211`, `227`) with **both** `.icon-copy` and `.icon-check` visible at **`39×39px`** each because `style.css` is absent.
  - **Static `#mobileInstallHelperSheet`:** `nav.js:652` injects a Tailwind-classed bottom sheet that drops into static document flow below `<footer>` on mobile.
  - **768px Header Double-Row Bloat:** `nav` (`32, 102–115`) wraps at `768px` to `160.6px` height, eating `15.7%` of tablet viewport height before `<main>` starts.
- **Mandatory "What to Delete / Cut" List:**
  - **Delete `lines 154–167` (`.grid-3` stat boxes):** Purely duplicates `<dl class="sweepr-geo-specs">` (`148–152`); cutting it removes 14 lines of decorative boxed noise and brings the table/steps closer to the fold.
  - **Cut `14` off-topic links from `lines 248–266` (`19` -> `5` links):** Remove consumer living-room/handheld links (`stop-samsung-smart-tv-acr-tracking` `252`, `nvidia-shield` `254`, `steam-deck` `256`, `apple-tv` `258`, `sony-bravia` `262`, `whats-on-my-wifi` `265`, `vpn-renewal-price-checker` `266`, etc.), keeping only 5 EL9/Linux/router/diagnostics links (`/setup/linux-cli-wireguard`, `/setup/freebsd-14-wireguard-kmod`, `/setup/pfsense-opnsense-router`, `/guides/fix-wireguard-mtu-fragmentation-pppoe`, `/tools/isp-throttling-test`).
  - **Cut Windows/macOS binary pitch in `.cta-strip` (`lines 171–175`):** Replace `"Deploying Workstation Endpoints... Grab Desktop Client"` (`/download`) with Linux `.conf` portal export microcopy or delete the `.cta-strip` completely since `<aside>` (`270–282`) handles conversion.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Fail** | Unstyled `39×39px` dual-SVG copy buttons (`nav.js:173-199`) under `<pre>` and static `#mobileInstallHelperSheet` (`nav.js:652`) signal broken UI to sysadmins. |
| Perception | 2 | Common Region | **Pass** | `.card`, `.stat-box`, and `#direct-answer` border regions cleanly separate blocks (`59–60, 141`). |
| Perception | 3 | Proximity | **Needs Work** | `148–167` places `<dl>` and `.grid-3` back-to-back with nearly identical `.stat-box` styling, blurring group boundaries. |
| Perception | 4 | Prägnanz | **Needs Work** | Six `.stat-box` cards (`148–167`) + 19-link dump (`247–267`) add unnecessary visual boxes. |
| Perception | 5 | Similarity | **Needs Work** | `.btn` (`109, 175, 278`) routes to `/download` in header/strip but `/order` in `<aside>` (`278`), breaking visual action-role consistency. |
| Perception | 6 | Uniform Connectedness | **Pass** | `<pre>` blocks and numbered `<h2>` sections (`198, 209, 225`) preserve clear step continuity. |
| Perception | 7 | Von Restorff Effect | **Needs Work** | Three `.btn` fills compete (`109` nav, `175` strip, `278` aside) alongside bright `.stat-val` emerald headings (`157, 161, 165`). |
| Memory/Dec | 8 | Choice Overload | **Fail** | `247–267` presents **19 uncategorized links** in one `<ul>` without grouping or priority. |
| Memory/Dec | 9 | Chunking | **Needs Work** | `line 211–222` fuses `sysctl` config AND 5 `firewall-cmd` commands into one `<pre>` block; `247–267` lacks subheadings. |
| Memory/Dec | 10 | Cognitive Bias | **Needs Work** | Unverified `940+ Mbps` (`191`) without `Pending Capture` caveat risks skepticism among RHEL engineers. |
| Memory/Dec | 11 | Cognitive Load | **Needs Work** | `132ch` prose lines (`181, 199, 210`) + triple-space typo (`221`) + unexplained `rp_filter=2` (`213`) increase reading effort. |
| Memory/Dec | 12 | Flow | **Fail** | Step 1 (`202`) requires `~/sweepr-ams01.conf`, but `.cta-strip` (`175`) sends users to `/download` (Windows `.exe` picker) instead of `.conf` generation. |
| Memory/Dec | 13 | Goal-Gradient Effect | **Needs Work** | Steps 1–3 (`198, 209, 225`) lack an explicit step count (`Step 1 of 3`) or prerequisite checklist (`EPEL + Active Key`). |
| Memory/Dec | 14 | Hick's Law | **Fail** | `247–267` (19 links) + `287–301` (12 footer links) + 5 nav links dilute next-step clarity. |
| Memory/Dec | 15 | Mental Model | **Needs Work** | Header `"Download (~723 KB)"` (`109`) and `.cta-strip` (`175`) conflict with headless AlmaLinux CLI user mental model. |
| Memory/Dec | 16 | Miller's Law | **Needs Work** | 19 flat bullets (`247–267`) and 6 stacked spec boxes (`148–167`) exceed `5–7` working chunks. |
| Memory/Dec | 17 | Peak-End Rule | **Needs Work** | Guide ends on a flat 19-link directory (`245–268`) and hardcoded `£74.99/yr` `<aside>` (`278`) with no verification-complete state. |
| Memory/Dec | 18 | Selective Attention | **Needs Work** | Emerald `.stat-val` (`70`) pulls focus onto decorative `"Enforcing Ready"` (`165`) before Step 1 commands (`200`). |
| Memory/Dec | 19 | Serial Position Effect | **Needs Work** | First conversion touchpoint (`175`) pushes irrelevant Windows desktop binaries; real router `.conf` CTA sits at the very bottom (`278`). |
| Memory/Dec | 20 | Working Memory | **Needs Work** | Users must remember `sweepr-ams01` interface name (`202–206, 218, 227`) and `enp2s0`/`enp1s0` placeholder NICs across sections without an inline placeholder legend. |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | Numbered headings (`1.`, `2.`, `3.`) create clear open-to-closed setup progression. |
| System | 22 | Doherty Threshold | **Pass** | Static HTML (`0` render-blocking third-party JS; `speculationrules` prefetch `304–338`). |
| System | 23 | Fitts's Law | **Fail** | `390px`: `1` target `<24px` (`22px` height on `#eeat-author-byline` link `139`), `3 <44px` (`a.brand` `30.9px`, footer links); `768px/1440px`: `2 <24px`, `7 <44px`. |
| System | 24 | Jakob's Law | **Needs Work** | Copy buttons appear *below* `<pre>` with dual SVGs under human UA (`nav.js:173-199`) instead of top-right corner inside the code block. |
| System | 25 | Occam's Razor | **Fail** | `.grid-3` (`154–167`) + `.cta-strip` (`169–178`) + 14 unrelated links (`252–266`) add non-essential clutter. |
| System | 26 | Paradox of Active User | **Needs Work** | Users jumping straight to `<pre>` (`200–206`) hit `~/sweepr-ams01.conf` (`202`) without a 1-line link to where `.conf` is exported (`/order` -> `/dashboard`). |
| System | 27 | Pareto Principle | **Needs Work** | Equal visual weight given to 19 minor links (`247–267`) and desktop `.exe` downloads (`109, 175`) instead of the core `.conf` + `nmcli` flow. |
| System | 28 | Parkinson's Law | **Needs Work** | No time estimate stated in badge/lead (`137, 140`), unlike `glass-nav/TW` pages (`2–3 Minutes`). |
| System | 29 | Postel's Law | **Needs Work** | `line 221` has triple spaces `0   -p tcp` and `enp2s0` (`220`) isn't flagged as an interface placeholder to replace via `ip -br link`. |
| System | 30 | Tesler's Law | **Needs Work** | Omits `pricing-config.js`, forcing international users to convert hardcoded `£1.99` (`106`) and `£74.99/yr` (`278`) manually. |
| Interaction | 31 | Information Scent | **Fail** | Primary nav (`109`) and `.cta-strip` (`175`) lead to `/download` (Windows/macOS picker) instead of Linux `.conf` provisioning (`/order` / `/pricing`). |
| Interaction | 32 | Visibility of System Status | **Fail** | Unstyled `<pre>` copy button lacks CSS state swap (`.icon-copy` and `.icon-check` both stay visible simultaneously under human UA). |
| Interaction | 33 | Error Prevention | **Needs Work** | Missing warning before `firewalld` `--zone=external --add-interface=sweepr-ams01` (`218–222`) to verify `enp1s0`/`enp2s0` NIC names (`ip -br link`) and SSH return-path (`242`) so remote VPS admins don't lock themselves out. |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | Motivation is high for EL9 admins, but Ability drops when `~/sweepr-ams01.conf` origin (`202`) and currency pricing (`278`) are unclear. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery & Evaluation -> Signup/Checkout:* Weak bridge — `.cta-strip` (`175`) diverts headless Linux admins to `/download` (`~723 KB` Windows `.exe`) instead of `/order?plan=annual` + `/dashboard` `.conf` export.
  - *Onboarding & Activation -> Habit:* Good post-purchase command depth (`nmcli`, `restorecon`, `wg show`), though `~/sweepr-ams01.conf` acquisition (`202`) is undocumented.
- **4 SaaS Concepts:**
  1. *Time to Value:* Delayed by missing `.conf` portal provenance microcopy (`202`) and `/download` detour (`175`).
  2. *Self-Serve to Support Handoffs:* Footer links `/support` (`297`), but troubleshooting FAQ (`231–243`) lacks direct support link if `firewalld` drops SSH.
  3. *Lifecycle Messaging Alignment:* Hardcoded `£74.99/yr` (`278`) and `£1.99` (`106`) clash with 7-currency CRM/pricing-config (`USD/EUR/CAD/AUD/CHF/JPY`).
  4. *Involuntary Churn Prevention:* N/A on static pSEO page; missing 14-day refund & flat price-lock reassurance near `<aside>` (`278`).
- **Responsiveness (`1440 / 768 / 390`):**
  - `1440px`: `11/12` prose blocks exceed `75ch` (max `132ch`, med `109ch`).
  - `768px`: `.nav` wraps to `160.6px` height; `8/12` prose blocks `>75ch`.
  - `390px`: `1` tap target `<24px` (`#eeat-author-byline` link `22px` height), `3 <44px`; table (`348/350px`) fits by `2px` but has no `.edge-scroll-mask` wrapper.
- **Privacy / Legal Irony Check:**
  - Footer (`286`) correctly states `SWEEPR VPN (UK Sole Trader)`, **but omits `/terms` and `/warrant-canary`**. GA4 (`G-7D28EEMNXX`, `86–91`) is intentionally disclosed on `/privacy`. Zero forbidden legacy names (`SWEEPR VPN Inc.`, founder name).
- **VPN & OS Edge States:**
  - Headless Linux / EL9 server visitors clicking `Download (~723 KB)` (`109`) or `Grab Desktop Client` (`175`) get redirected by `nav.js:617` to `/setup/linux-cli-wireguard` (no hosted `.rpm` exists!) — confusing loop. No SHA-256 or `.rpm` status disclosure.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `59c` (`<=60` pass), `<meta description>` `157c` (`<=160` pass), `#direct-answer` `47` words (`40–60` pass), `<!--email_off-->` around `wg-quick@wg0.service` (`207` pass), `0` `FAQPage`/`HowTo` (pass), `speculationrules` present (`304–338`).
  - **Failures:** `line 25` JSON-LD `downloadUrl` missing `/download/` and lists pre-launch `iOS`; `line 278` `/order?plan=annual` lacks `rel="nofollow"`; `nav.js?v=e9ff01fc` stale (disk `91af9eb5`).
  - **Outbound Held `P2-1` Mesh Link (`line 258`):** `.sweepr-mesh-link` at `line 258` points to `/setup/apple-tv-tvos-17-wireguard`, a held `P2-1 CONSOLIDATE_301` route (`protected-registry.json:26`); pruning or repointing requires `#203` link-mesh clearance after GSC `indexed > 47/94`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Lead Paragraph (`line 140`)
- **Before (`line 140`):** `"Configure an enterprise-grade WireGuard gateway on RHEL 9 / AlmaLinux 9 / Rocky Linux 9 using native kernel modules, firewalld rich rules, and masquerading."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut `"enterprise-grade"` (Pillar A cliché) and replace inaccurate `"firewalld rich rules"` with actual `firewalld` masquerading + `TCPMSS` used in Section 2 (`218–221`), adding clear user outcome (B5).
  - *Round 2 (Critique):* Checked Competitor Swap Test — adding `SELinux enforcing` and `10.64.0.1` ACR DNS makes it SWEEPR-specific rather than generic RHEL boilerplate.
  - *Round 3 (Refine):* Tightened to conversational, active phrasing under 25 words (B2/B9).
- **A-Grade Final Iterated Rewrite:**
  `"Turn AlmaLinux 9 or Rocky Linux 9 into a zero-leak WireGuard subnet gateway under SELinux enforcing with firewalld masquerading and 10.64.0.1 DNS."`

### Item 2: `#direct-answer` GEO Summary (`line 143`)
- **Before (`line 143`):** `"Deploy SWEEPR on AlmaLinux 9 or Rocky Linux 9 by installing wireguard-tools from EPEL, importing your profile via nmcli, enabling net.ipv4.ip_forward, and configuring firewalld masquerading plus TCP MSS clamping. Enterprise Linux 9 ships the wireguard kernel module natively inside kernel 5.14, saturating gigabit links under SELinux enforcing."` (`47` words)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Front-load the native kernel 5.14 capability and add `restorecon` + `rp_filter=2` + `10.64.0.1` from Steps 1–2 so the answer is complete and non-generic.
  - *Round 2 (Critique):* Verified word count (`46` words — strictly within `40–60` CI gate) and checked 5-gram uniqueness against cluster peers.
  - *Round 3 (Refine):* Kept exact `wireguard-tools`, `nmcli`, and `firewalld` verbs in active voice (B1/B4).
- **A-Grade Final Iterated Rewrite (`46` words):**
  `"AlmaLinux 9 and Rocky Linux 9 include the WireGuard module inside kernel 5.14. Install wireguard-tools from EPEL, restore SELinux contexts on /etc/wireguard/, import your SWEEPR .conf via nmcli, enable IPv4 forwarding with rp_filter=2, and clamp TCP MSS in firewalld so LAN traffic routes through 10.64.0.1 DNS."`

### Item 3: `.cta-strip` & `<aside>` Conversion Copy + B7 Microcopy (`lines 170–178`, `202`, `274–280`)
- **Before (`lines 171–176` & `274–279`):** `"Deploying Workstation Endpoints Alongside Your RHEL 9 Gateway? Pair headless Linux gateways with our ~723 KB Windows (~7.6 MB macOS) desktop client or export raw peer keys from any active subscription. [Grab Desktop Client] [Compare Multi-Peer Tiers]"` + `"Get Annual Key (£74.99/yr) →"` (no `.conf` source or refund/seat microcopy).
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replaced mismatched desktop `.exe` CTA with EL9 `.conf` portal export, clarifying `no .rpm required` and `3 direct seats + unlimited LAN hosts behind your gateway`.
  - *Round 2 (Critique):* B7 requires explaining where `~/sweepr-ams01.conf` (`202`) comes from + 14-day refund + price-lock microcopy + `data-price` multi-currency readiness.
  - *Round 3 (Refine):* Made button verb-first (`ux-copy` Rule 1: `Export EL9 .conf Key`), removed redundant top strip CTA collision.
- **A-Grade Final Iterated Rewrite:**
  - *Step 1 B7 Helper (`before line 200`):* `"No SWEEPR .rpm binary is needed: after activating a plan, download sweepr-ams01.conf from your Customer Dashboard (uses 1 of 3 direct seats while covering unlimited LAN devices behind this gateway)."`
  - *Journey Card CTA (`274–280`):* Headline: `"Export Your AlmaLinux 9 WireGuard .conf Profile"` | Body: `"Generate portal peer keys for EL9 without proprietary daemons, backed by a 14-day money-back guarantee and 0% renewal hikes."` | Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Export EL9 .conf (<span data-price=\"annualStr\">£74.99</span>/yr) →"` | Secondary CTA (`/tools/leak-test`): `"Check Gateway Egress"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 25` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` while Apple App Store is pre-launch (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `line 191` claims `"940+ Mbps (Line-Rate 1GbE)"` without the `Pending Capture` caveat (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` / `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — `line 258` (`.sweepr-mesh-link`) links to `/setup/apple-tv-tvos-17-wireguard` (held `P2-1` consolidation candidate, `protected-registry.json:26`); defer deletion or swapping until post-GSC-gate `#203` link-mesh verification.
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Any updates to `<title>`, `<meta>`, `#direct-answer` (must remain 40–60 words), `<aside>`, or `nav.js` hash bumps must pass `scripts/ci-seo-quality-gate.mjs` (`<30%` 5-gram Dice overlap).

---

## 9. Actionable Fixes
1. **[P0] Fix Inline-Dark `<pre>` Dual-SVG Copy Bug & `#mobileInstallHelperSheet` Static Flow** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/almalinux-9-wireguard-gateway.html:26-82,303` + `website/style.css` / `website/nav.js:173-199,652`
   - *Fix:* Either link `style.css?v=a9a7265c` (or include `.copy-spring-btn`, `.sweepr-pre-wrap`, and fixed `#mobileInstallHelperSheet` rules in `<style>` lines `26–82`), and bump `nav.js?v=91af9eb5`.
2. **[P0] Fix JSON-LD `downloadUrl`, Remove Pre-Launch `iOS`, & Add `pricing-config.js` Multi-Currency** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/almalinux-9-wireguard-gateway.html:25,106,278`
   - *Fix:* Change `downloadUrl` to `"https://sweeprvpn.com/download/SWEEPRVPN.exe"`, remove `iOS` (or label `iOS (Web/.mobileconfig)`), load `pricing-config.js?v=aa3a77f1` with `data-price` spans on `106, 278`, and add `rel="nofollow"` to `line 278` `/order?plan=annual`.
3. **[P1] Fix Broken `firewall-cmd` Spacing, Add `Pending Capture` Caveat & Clarify `.conf` + NIC Verification** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/almalinux-9-wireguard-gateway.html:191,202,220-221`
   - *Fix:* Collapse `0   -p tcp` at `221` to `0 -p tcp` (or use modern `firewalld` policy object), add an inline note above `200` showing `ip -br link` to replace `enp2s0` and where to export `sweepr-ams01.conf` from `/dashboard`, and add `Pending Capture` caveat below `196` per `gl-inet-travel-router.html:286`.
4. **[P1] Fix `768px` Header Double-Row Wrap, `132ch` Prose Measure, & `390px` Tap Target `<24px`** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/almalinux-9-wireguard-gateway.html:32,51,58,139,182`
   - *Fix:* Constrain `.lead, p, li` to `max-width: 68ch`, wrap `table` (`182–196`) in `.edge-scroll-mask`, raise `.nav` mobile breakpoint or tighten `768px` nav padding so header stays single-row (`~77px` not `160.6px`), and give `#eeat-author-byline a` (`139`) `min-height: 28px; display: inline-flex; align-items: center;`.
5. **[P2] Delete Duplicate `.grid-3`, Trim 19-Link Dump to 5 (Coordinate Held `P2-1` Link `258` Post-Gate), & Add Footer Legal Links** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/almalinux-9-wireguard-gateway.html:154-178,248-266,287-301`
   - *Fix:* Delete `.grid-3` (`154–167`), cut desktop binary `.cta-strip` (`169–178`), trim `248–266` to 5 EL9/router links—removing `line 258` (`/setup/apple-tv-tvos-17-wireguard`) only alongside post-GSC-gate `P2-1` consolidation and `#203` mesh sign-off—and add `/terms` + `/warrant-canary` to `<footer>` (`287–301`).
