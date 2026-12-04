# Page Audit: `setup--freebsd-14-wireguard-kmod`

## 1. Header Metadata
- **Slug:** `setup--freebsd-14-wireguard-kmod`
- **URL Route:** `/setup/freebsd-14-wireguard-kmod`
- **File Path:** `website/setup/freebsd-14-wireguard-kmod.html`
- **Category:** `landing-seo` (`inline-dark` template)
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **C-** | B: **C-** | C: **D** | D: **D+** | E: **D**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`overflowPx: -15`), nav overlap `0px` (`sticky` header `77px`), prose max **`129ch`** / median **`93ch`** (**`7 / 10`** prose blocks `>75ch`), min contrast `5.7:1` (`0` failures), `41` tap targets (`2 <24px`, `7 <44px`), table `978/980px`.
  - `768×1024`: Horizontal overflow `0px`, nav overlap `0px` (header wraps to **`160.6px`** height), prose max `93ch` / median `81ch` (`5/10 >75ch`), table `711/713px`.
  - `390×844`: Horizontal overflow `0px`, nav overlap `0px` (`77px`), prose max `43ch` / median `37ch` (`0 >75ch`, `10 <45ch`), tap targets `37` total (**`2 <24px`**, **`3 <44px`**), table `348/350px` (`0` overflow, lacks `.edge-scroll-mask`).
  - **Live Human-UA Bugs (M2):** `nav.js:173-199` injects unstyled `.sweepr-pre-copy` below `<pre>` blocks (`199–220`, `224–237`) with dual `39×39px` visible SVGs; `nav.js:652` renders `#mobileInstallHelperSheet` in `position: static` below `<footer>` on mobile taps.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 140` (`<p class="lead">`): *"...with pf packet filter NAT translation and in-tunnel DNS resolution for unmatched stability and throughput."* — `"for unmatched stability and throughput"` is generic VPN brochure filler any provider could paste.
  - `line 171–175` (`.cta-strip`): *"Add SWEEPR desktop apps (~723 KB Win / ~7.6 MB Mac) ... [Download Client Binaries]"* (`-> /download`) — irrelevant desktop-binary callout on a bare-metal FreeBSD `if_wg` router page.
- **Proof of Work Gaps:**
  - `line 191` claims `2.1+ Gbps bidirectional` (`Intel N100`, `2.5GbE Forwarding Rate`) vs `680–890 Mbps` (`wireguard-go`) with zero `Pending Capture` caveat (`protected-registry.json:2585`).
  - Zero verifiable FreeBSD command output (`kldstat | grep if_wg`, `wg show wg0`, `pfctl -si` state counters).
- **Mechanism Over Adjectives:**
  - Good BSD mechanisms (`if_wg(4)` in `/boot/kernel/if_wg.ko`, `sysrc`, `pf(4)` `nat on $wg_if`, `scrub max-mss`, `igc0`/`igc1`, `10.64.0.1`), **but** weakened by `"unmatched stability and throughput"` (`140`) and an internal MSS contradiction (`1352` vs `1340`).
- **AI Clichés Detected:**
  - `line 140`: `"for unmatched stability and throughput"` (textbook AI hype phrase).
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Internal MSS Contradiction (`line 143/161/231/243` vs `line 149`):** `#direct-answer` (`143`), `.grid-3` (`161`), `<pre>` (`231`), and FAQ (`243`) specify `scrub ... max-mss 1352`, whereas `<dl>` (`149`) specifies `scrub max-mss 1340` (`protected-registry.json:2521` canonical `tcpmss` is `1340` / PPPoE `1412` MTU).
  2. **Hardcoded Single POP IP (`line 228`):** `pf.conf` hardcodes `wg_endpoint = "78.141.205.68"` (`UK-LON-01`) without explaining that users picking any of the other 7 POPs (`protected-registry.json:2527-2583`) must swap that IP or risk `block drop out quick on $ext_if` (`234`) blocking their tunnel!
  3. **Wrong JSON-LD `downloadUrl` & Pre-Launch `iOS` (`line 25`):** Lists `https://sweeprvpn.com/SWEEPRVPN.exe` (missing `/download/`) and pre-launch `iOS` in `operatingSystem`.
  4. **Hardcoded GBP & Missing `pricing-config.js` (`line 106`):** Hardcodes `Pricing (£1.99 Trial)` without `pricing-config.js` or `#currencySelectorMount`; omits `3 direct seats + unlimited behind FreeBSD router` clarity in `<aside>` (`277–289`).
  5. **Stale `nav.js` & Incomplete Footer (`lines 292–310`):** Loads `nav.js?v=e9ff01fc` (disk `91af9eb5`); `<footer>` omits `/terms` and `/warrant-canary`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Needs Work** | `#direct-answer` (`143`) starts cleanly with `sysrc kld_list+="if_wg"`, **but** `<dl>` (`148–152`), `.grid-3` (`154–167`), `.cta-strip` (`169–178`), and a comparison table (`182–195`) delay Step 1 to `line 197`. |
| B2 | Scannability | **Needs Work** | `1440px` prose hits **`129ch` max / `93ch` median** (`7/10 >75ch`). `256–274` dumps 17 ungrouped links. |
| B3 | Plain language for networking jargon | **Needs Work** | `taskqueues` (`181`), `no-df random-id` (`231`), `PMTU blackholes` (`243`), and `igc0`/`igc1` (`224–225`) lack quick plain-English explanations for users migrating from consumer routers. |
| B4 | Action-oriented labels | **Needs Work** | `line 175` `"Download Client Binaries"` (`-> /download`) implies FreeBSD binaries exist on `/download` (they do not!). `<aside>` (`285`) leads to `/tools/leak-test` (`"Test FreeBSD Egress"`) rather than `.conf` provisioning. |
| B5 | User outcomes over features | **Needs Work** | `.grid-3` (`155–167`) lists raw labels (`if_wg(4) Native C`, `pf NAT + max-mss 1352`, `/usr/local/etc/wireguard`) instead of clear outcomes; `140` uses vague `"unmatched stability"`. |
| B6 | Progressive disclosure | **Fail** | `256–274` dumps **17 uncategorized links** mixing BSD with `Samsung ACR`, `SteamOS`, `Windows 11 SMHNR`, and `Shield TV Pro`. |
| B7 | Helpful microcopy at friction points | **Fail** | **Critical SSH Lockout Hazard (`line 234`):** `block drop out quick on $ext_if from $lan_net to any` + `wg_endpoint = "78.141.205.68"` (`228`) has zero warning to verify WAN NIC names (`ifconfig`), match the chosen POP IP, or exclude SSH management traffic before running `service pf reload` (`238`). Also zero microcopy on where to get `<BSD_GATEWAY_PRIVATE_KEY>` (`209`). |
| B8 | Consistent voice / context-adapted tone | **Needs Work** | Strong BSD tone in `180–252`, undercut by `"unmatched stability and throughput"` (`140`) and `"Download Client Binaries"` (`175`). |
| B9 | Conversational "you/your" framing | **Pass** | Direct second-person framing (`"your home BSD box"`, `"your interface definition"`, `172, 198, 223`). |
| B10 | Eliminate redundancy | **Fail** | `.grid-3` (`154–167`) duplicates `<dl>` (`148–152`) and repeats `1352` vs `1340` inconsistency. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - `129ch` desktop prose (`1440px`) and `160.6px` wrapped header (`768px`) hurt visual balance.
  - Table (`182–195`) fits `390px` (`348/350px`) with only `2px` margin and zero `.edge-scroll-mask`.
- **AI Template Tells:**
  - Redundant `.grid-3` stat strip (`154–167`) + `"unmatched stability and throughput"` (`140`).
- **Live M2 Visual Defects:**
  - Unstyled `.sweepr-pre-copy` button below `<pre>` (`199–220`, `224–237`) with dual `39×39px` SVGs under human UA (`nav.js:173-199`).
  - Static `#mobileInstallHelperSheet` below `<footer>` on mobile (`nav.js:652`).
- **Mandatory "What to Delete / Cut" List:**
  - **Delete `lines 154–167` (`.grid-3`):** Duplicates `<dl>` (`148–152`) and introduces `1352` vs `1340` conflict.
  - **Cut `13` off-topic links from `lines 256–274` (`17` -> `4` links):** Remove `samsung-smart-tv` (`261`), `eduroam` (`262`), `nvidia-shield` (`263`), `steam-deck` (`265`), `windows-11` (`266, 269`), `synology` (`268`), `download` (`271`), `whats-on-my-wifi` (`272`), `vpn-renewal` (`273`), keeping only 4 BSD/kernel/MTU links (`pfsense-opnsense-router`, `almalinux-9-wireguard-gateway`, `openwrt-wireguard-router`, `guides/fix-wireguard-mtu-fragmentation-pppoe`).
  - **Delete `"Download Client Binaries"` pitch in `.cta-strip` (`lines 169–178`):** FreeBSD has no desktop binary on `/download`; replace with portal `.conf` export or delete strip in favor of `<aside>` (`277–289`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Fail** | Broken `<pre>` dual-SVG copy button (`nav.js:173-199`) and static `#mobileInstallHelperSheet` (`nav.js:652`) under human UA. |
| Perception | 2 | Common Region | **Pass** | `.card`, `.stat-box`, and `#direct-answer` cards group content clearly (`141, 241`). |
| Perception | 3 | Proximity | **Needs Work** | `<dl>` (`148–152`) and `.grid-3` (`154–167`) sit adjacent with identical `.stat-box` borders. |
| Perception | 4 | Prägnanz | **Needs Work** | 6 `.stat-box` panels (`148–167`) + 17-link list (`256–274`) add visual clutter. |
| Perception | 5 | Similarity | **Needs Work** | Green `.btn` routes to `/download` (`109, 175`) vs `/tools/leak-test` (`285`) vs `/order` on siblings. |
| Perception | 6 | Uniform Connectedness | **Pass** | Numbered headings (`197, 222`) and two clear `<pre>` code blocks (`199, 224`) keep sequence connected. |
| Perception | 7 | Von Restorff Effect | **Needs Work** | `.cta-strip` `.btn` (`175`) highlights irrelevant `/download` Windows/Mac binaries over the BSD `.conf` goal. |
| Memory/Dec | 8 | Choice Overload | **Fail** | `256–274` dumps 17 ungrouped cross-links in one `<ul>`. |
| Memory/Dec | 9 | Chunking | **Needs Work** | `<pre>` at `199–220` mixes `pkg install`, `sysrc`, `kldload`, `install -d`, and `cat <<'EOF' > wg0.conf` in one 22-line block. |
| Memory/Dec | 10 | Cognitive Bias | **Needs Work** | Unverified `2.1+ Gbps bidirectional` (`191`) lacks `Pending Capture` caveat (`protected-registry.json:2585`). |
| Memory/Dec | 11 | Cognitive Load | **Needs Work** | `129ch` max prose (`181, 223`) + `1352` vs `1340` MSS contradiction (`143` vs `149`). |
| Memory/Dec | 12 | Flow | **Fail** | `"Download Client Binaries"` (`175`) sends FreeBSD users to `/download` (Windows/Mac picker), interrupting `.conf` provisioning. |
| Memory/Dec | 13 | Goal-Gradient Effect | **Needs Work** | Missing `Step 1 of 2` / verification state checklist. |
| Memory/Dec | 14 | Hick's Law | **Fail** | 17 ungrouped links (`256–274`) + 12 footer links (`294–308`) compete at page end. |
| Memory/Dec | 15 | Mental Model | **Needs Work** | FreeBSD firewall admins expect `/order` -> `/dashboard` `.conf` keys, not `"Download Client Binaries"` (`175`). |
| Memory/Dec | 16 | Miller's Law | **Needs Work** | 17 flat bullets (`256–274`) exceed `5–7` chunk limit. |
| Memory/Dec | 17 | Peak-End Rule | **Needs Work** | Ends without confirming `wg show wg0` handshake success or router-unlimited licensing clarity. |
| Memory/Dec | 18 | Selective Attention | **Needs Work** | `148–167` stat cards delay the real `if_wg` vs `wireguard-go` proof and commands (`180`). |
| Memory/Dec | 19 | Serial Position Effect | **Needs Work** | First CTA (`175`) pushes `/download` binaries; `pricing` sits at the bottom (`286`) behind `/tools/leak-test` (`285`). |
| Memory/Dec | 20 | Working Memory | **Needs Work** | Users must remember to match `78.141.205.68` (`228`) with `lon01.wg.sweeprvpn.com` (`216`) and swap `igc0`/`igc1` (`224–225`). |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | Clear numbered setup steps (`1.` -> `2.`). |
| System | 22 | Doherty Threshold | **Pass** | Fast static HTML + `speculationrules` (`311–345`). |
| System | 23 | Fitts's Law | **Fail** | `390px`: `2 <24px`, `3 <44px`; `768px/1440px`: `2 <24px`, `7 <44px`. |
| System | 24 | Jakob's Law | **Needs Work** | `<pre>` copy button sits below block with dual `39×39px` SVGs (`nav.js:173-199`). |
| System | 25 | Occam's Razor | **Fail** | Duplicate `.grid-3` (`154–167`) + 13 off-topic links (`260–273`). |
| System | 26 | Paradox of Active User | **Needs Work** | Users copying `<pre>` (`199–220`) hit `<BSD_GATEWAY_PRIVATE_KEY>` with no link to `/order` or `/dashboard`. |
| System | 27 | Pareto Principle | **Needs Work** | Over-indexes on Windows/Mac binaries (`109, 175`) instead of `.conf` key generation + `pf.conf` safety. |
| System | 28 | Parkinson's Law | **Needs Work** | Omits estimated setup duration (`~3 minutes`) in badge/lead (`137, 140`). |
| System | 29 | Postel's Law | **Needs Work** | Hardcodes `78.141.205.68` (`228`) and `igc0`/`igc1` (`224–225`) without noting how to look up other POP IPs or NIC names (`ifconfig -l`). |
| System | 30 | Tesler's Law | **Needs Work** | Omits `pricing-config.js`, leaving `£1.99` (`106`) hardcoded in GBP. |
| Interaction | 31 | Information Scent | **Fail** | `"Download Client Binaries"` (`175`) creates false scent that a FreeBSD binary exists on `/download`. |
| Interaction | 32 | Visibility of System Status | **Fail** | Dual `.icon-copy`/`.icon-check` SVGs remain simultaneously visible on `<pre>` copy buttons (`nav.js:173-199`). |
| Interaction | 33 | Error Prevention | **Fail** | Running `service pf reload` (`238`) with hardcoded `wg_endpoint = "78.141.205.68"` (`228`) and `block drop out quick on $ext_if` (`234`) will drop LAN/tunnel packets or break multi-POP selection if user chose `NL-AMS-01` or `US-NYC-01`! |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | Missing `.conf` export link and `pf` lockout safeguard reduce user confidence to run commands. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery -> Signup/Checkout:* `<aside>` (`277–289`) routes to `/tools/leak-test` and `/pricing`, while `.cta-strip` (`175`) misroutes to `/download`. Direct `/order?plan=annual` `.conf` export link is missing.
- **4 SaaS Concepts:**
  1. *Time to Value:* Slowed by missing `/dashboard` `.conf` source instructions (`209`) and hardcoded `78.141.205.68` mismatch risk (`228`).
  2. *Self-Serve to Support Handoffs:* Footer `/support` (`304`), no inline `pfctl -d` emergency recovery tip if firewall rules block remote SSH.
  3. *Lifecycle Messaging Alignment:* Hardcoded `£1.99` (`106`), no `pricing-config.js`, no 3-seat + router-unlimited or 14-day refund framing.
  4. *Involuntary Churn Prevention:* N/A on static pSEO page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `1440px`: `7/10` prose blocks `>75ch` (max `129ch`, med `93ch`).
  - `768px`: Header wraps to `160.6px` height.
  - `390px`: `2 <24px`, `3 <44px`; table (`348/350px`) lacks `.edge-scroll-mask`.
- **Privacy / Legal Irony Check:**
  - Footer (`293–308`) has `SWEEPR VPN (UK Sole Trader)` and `/privacy`, **omits `/terms` and `/warrant-canary`**. GA4 (`86–91`) disclosed in `/privacy`.
- **VPN & OS Edge States:**
  - `nav.js:617` redirects FreeBSD/Linux browsers clicking `/download` (`109, 175`) to `/setup/linux-cli-wireguard` instead of keeping them on FreeBSD or opening `/order` for `.conf` provisioning.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `53c` (`<=60` pass), `<meta>` `158c` (`<=160` pass), `#direct-answer` `47` words (`40–60` pass), `0` `FAQPage`/`HowTo`, `speculationrules` present (`311–345`).
  - Fix JSON-LD `downloadUrl` + pre-launch `iOS` (`25`), `1352` vs `1340` MSS (`143` vs `149`), and `nav.js?v=91af9eb5`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Lead Paragraph (`line 140`)
- **Before (`line 140`):** `"Configure kernel-mode WireGuard (if_wg) on FreeBSD 14.1 with pf packet filter NAT translation and in-tunnel DNS resolution for unmatched stability and throughput."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut `"for unmatched stability and throughput"` (AI cliché) and replace with concrete SWEEPR outcomes (`10.64.0.1` ACR DNS + `pf` egress drop kill-switch).
  - *Round 2 (Critique):* Checked Competitor Swap Test — adding `10.64.0.1` DNS filtering and `pf` leak block ties directly to SWEEPR's architecture.
  - *Round 3 (Refine):* Kept active, concise sysadmin phrasing (`22` words).
- **A-Grade Final Iterated Rewrite:**
  `"Configure FreeBSD 14.1 kernel WireGuard (if_wg) with pf outbound NAT, WAN leak blocking, and 10.64.0.1 encrypted tunnel DNS across your LAN."`

### Item 2: `#direct-answer` GEO Summary (`line 143`)
- **Before (`line 143`):** `"Enable FreeBSD 14 native kernel WireGuard by loading if_wg via sysrc kld_list+=\"if_wg\" and setting wireguard_enable=\"YES\". Store your peer keys in /usr/local/etc/wireguard/wg0.conf, then combine pf.conf outbound NAT with scrub max-mss 1352 and explicit WAN egress block rules for leak-free multi-gigabit packet forwarding using 10.64.0.1 encrypted tunnel DNS resolution."` (`47` words)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Resolve the `1352` vs `1340` internal MSS contradiction (`protected-registry.json:2521` sets `tcpmss 1340`) and keep `sysrc`, `wg0.conf`, and `pf.conf` front-loaded.
  - *Round 2 (Critique):* Counted `44` words (`40–60` CI gate) and confirmed unique 5-grams vs `almalinux-9` and `pfsense-opnsense`.
  - *Round 3 (Refine):* Added `chmod 600` key hygiene step explicitly.
- **A-Grade Final Iterated Rewrite (`44` words):**
  `"FreeBSD 14.1 ships if_wg inside the base kernel. Load it via sysrc kld_list+=\"if_wg\", save your SWEEPR wg0.conf with chmod 600, and apply pf.conf outbound NAT with scrub max-mss 1340 and an explicit WAN egress drop rule so LAN clients route through 10.64.0.1 without leaking."`

### Item 3: `.cta-strip`, `pf.conf` Safety Microcopy & `<aside>` (`lines 170–178, 223, 277–289`)
- **Before (`lines 171–177` & `281–287`):** `"Running FreeBSD on Your Edge Router With Laptops & Phones Downstream? Add SWEEPR desktop apps (~723 KB Win / ~7.6 MB Mac) ... [Download Client Binaries]"` + `<aside>` `[Test FreeBSD Egress →] [Flat Annual Licensing]`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace misleading `"Download Client Binaries"` (`/download`) with `.conf` portal export (`/order?plan=annual`) + `3 direct seats + unlimited LAN devices behind wg0`, and add B7 warning above `224` for `wg_endpoint` POP IP + SSH bypass.
  - *Round 2 (Critique):* Verified 14-day refund + `data-price` multi-currency readiness + `rel="nofollow"` on `/order`.
  - *Round 3 (Refine):* Tightened `<aside>` CTA to match BSD key-export intent.
- **A-Grade Final Iterated Rewrite:**
  - *Step 2 B7 Safety Note (`before 224`):* `"Before reloading pf: run ifconfig -l to verify igc0/igc1 names, update wg_endpoint to match the POP IP inside your SWEEPR .conf (78.141.205.68 is UK-LON-01), and add a pass rule for your SSH management IP so you don't lock out remote shells."`
  - *Journey Card (`281–287`):* Headline: `"Export FreeBSD wg0.conf Keys From Your Portal"` | Body: `"Use 1 of 3 simultaneous seats for your FreeBSD gateway (covering unlimited LAN clients behind pf), backed by a 14-day refund guarantee and flat pricing."` | Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Get FreeBSD .conf (<span data-price=\"annualStr\">£74.99</span>/yr) →"` | Secondary CTA (`/tools/leak-test`): `"Verify FreeBSD Egress"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 25` JSON-LD `SoftwareApplication.operatingSystem` includes pre-launch `iOS` (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `line 191` claims `2.1+ Gbps bidirectional` without `Pending Capture` caveat (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `#direct-answer` 40–60 words (`44`w rewrite), `<title>` `<=60c`, `<meta>` `<=160c`, `0` `FAQPage`/`HowTo`, `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P0] Fix Inline-Dark `<pre>` Dual-SVG Copy Bug & `#mobileInstallHelperSheet` Static Flow** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/freebsd-14-wireguard-kmod.html:26-82,310`
   - *Fix:* Add `.copy-spring-btn`/`.sweepr-pre-wrap` CSS + fixed `#mobileInstallHelperSheet` styling (or load `style.css?v=a9a7265c`) and bump `nav.js?v=91af9eb5`.
2. **[P0] Resolve `1352` vs `1340` MSS Contradiction & Add `pf` Lockout / POP IP Warning** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/freebsd-14-wireguard-kmod.html:143,149,161,223-238,243`
   - *Fix:* Standardize `max-mss 1340` (`protected-registry.json:2521`), add B7 warning before `224` about matching `wg_endpoint` (`228`) to the chosen POP IP and preserving SSH egress, and split `199–220` into two `<pre>` blocks (package/sysrc vs `wg0.conf`).
3. **[P0] Fix JSON-LD `downloadUrl`, Remove Pre-Launch `iOS`, & Add `pricing-config.js`** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/freebsd-14-wireguard-kmod.html:25,106,277-289`
   - *Fix:* Change `downloadUrl` to `https://sweeprvpn.com/download/SWEEPRVPN.exe`, remove `iOS`, add `pricing-config.js?v=aa3a77f1` + `#currencySelectorMount`, and update `<aside>` CTA to `/order?plan=annual` (`rel="nofollow"`).
4. **[P1] Add `Pending Capture` Caveat (`2.1+ Gbps`) & Remove `"unmatched stability"` AI Cliché** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/freebsd-14-wireguard-kmod.html:140,191`
   - *Fix:* Apply Phase 3B lead rewrite (`140`) and label `191` throughput as N100 hardware ceiling `(Pending Capture)`.
5. **[P2] Delete `.grid-3`, Cut `.cta-strip` Binary Pitch, Trim 17 Links to 4, Fix `768px` Wrap & Prose Width** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/freebsd-14-wireguard-kmod.html:32,51,58,154-178,256-274,294-308`
   - *Fix:* Delete `.grid-3` (`154–167`), cut `"Download Client Binaries"` strip (`169–178`), trim `256–274` to 4 BSD/MTU links, wrap `table` (`182`) in `.edge-scroll-mask`, cap prose at `68ch`, fix `768px` nav wrap, and add `/terms` + `/warrant-canary` to `<footer>`.
