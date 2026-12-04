# Page Audit: `setup--openwrt-wireguard-router`

## 1. Header Metadata
- **Slug:** `setup--openwrt-wireguard-router`
- **URL Route:** `/setup/openwrt-wireguard-router`
- **File Path:** `website/setup/openwrt-wireguard-router.html`
- **Category:** `landing-seo` (`glass-nav/TW` template)
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **C-** | B: **D+** | C: **D+** | D: **D+** | E: **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`overflowPx: -15`), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`**, prose max **`112ch`** / median **`80ch`** (**`9 / 13`** prose blocks `>75ch`), `0` genuine contrast failures, `36` tap targets (`12 <24px`, `13 <44px`), table `782/782px`.
  - `768×1024`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`**, prose max `92ch` / median `71ch` (`6/13 >75ch`).
  - `390×844`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`**, prose max `42ch` / median `34ch` (`0 >75ch`, `13 <45ch`), tap targets `33` total (**`12 <24px`**, **`13 <44px`**), **table overflow `319px` vs `292px` parent (`+27px`) without `.edge-scroll-mask`**.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 186` (H1): **`"WireGuard VPN Setup for OpenWrt 23.05+ Router WireGuard & Policy Routing"`** — Garbled template concatenation! The word `"WireGuard"` appears **twice** in the H1 (`"WireGuard VPN Setup for ... Router WireGuard"`), an unmistakable pSEO string-template artifact (`{prefix} {entity_name}`).
  - `line 190` (`<p class="lead">`): Contains **raw Markdown backticks** around `` `luci-proto-wireguard` `` and `` `10.64.0.1` ``!
  - `line 213` (`"Download Desktop Scanner"`) & `line 303` (`"Download Companion Scanner"`): Both primary `.btn-go` CTAs route OpenWrt admins to `/download` (Windows `.exe`) instead of OpenWrt `.conf` export.
- **Proof of Work Gaps:**
  - `lines 259–261` list `850–930 Mbps` (Filogic 830 `MT7986`), `940+ Mbps` (NanoPi `R4S/R5S`), and `130–160 Mbps` (`MT7621AT`) under `"Expected WireGuard Speed"` (`254`) without any `Pending Capture` caveat (`protected-registry.json:2585`).
  - Zero LuCI `Status -> WireGuard` handshake screenshot or `/etc/config/network` UCI snippet.
- **Mechanism Over Adjectives:**
  - Good OpenWrt mechanisms (`kmod-wireguard`, `luci-proto-wireguard`, `pbr`, `luci-app-pbr`, `option mtu_fix '1'`, `Packet Steering`, `IRQ affinity`, `dnsmasq` `DNS Forwardings` -> `10.64.0.1`, `Route Allowed IPs` toggle), **undercut** by garbled H1 (`186`), raw backticks (`190`), and seat-limit drift (`365`).
- **AI Clichés Detected:**
  - Duplicated template H1 (`186`) + literal Markdown backticks (`190`) + `"Zero-Telemetry OpenWrt Routing"` dark banner (`297`).
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Seat-Limit Framing Drift (`line 365`):** `<aside>` headline reads `"Provision OpenWrt Kernel Interfaces With Unlimited Household Seats"` — omits the canonical **`3` direct VPN seats + unlimited devices behind a WireGuard router** rule (`protected-registry.json:2484-2487`), risking `weekly-spec-privacy-guardrail.mjs` ambiguity or customer disputes when trying to pair 4 phones outside the router!
  2. **Hardcoded GBP & Missing `rel="nofollow"` in `<aside>` (`line 369`):** `Get Router License (£74.99/yr) →` lacks `<span data-price="annualStr">` and `rel="nofollow"` (unlike `216, 306`).
  3. **Pre-Launch `iOS` in JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` despite `apps/mobile-ios` being `PRE-LAUNCH / NOT YET LIVE`. Also `BreadcrumbList` item 3 (`line 33`) repeats the broken duplicated H1 string (`"WireGuard VPN Setup for OpenWrt 23.05+ Router WireGuard & Policy Routing"`).
  4. **Stale Asset Hashes (`lines 39–43`):** Loads `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Pass** | `#direct-answer` (`195`) immediately gives `opkg` packages + LuCI interface + masqueraded firewall zone + `pbr`. |
| B2 | Scannability | **Needs Work** | `1440px` prose hits **`112ch` max / `80ch` median** (`9/13 >75ch`); garbled H1 (`186`) and literal backticks (`190`) break immediate visual trust. |
| B3 | Plain language for networking jargon | **Needs Work** | `pbr` (`195, 209, 240`), `option mtu_fix '1'` (`247`), `Packet Steering` (`259`), `IRQ affinity` (`260`), and `flowtables` (`288`) lack plain-English outcomes for midrange OpenWrt users. |
| B4 | Action-oriented labels | **Fail** | `line 213` `"Download Desktop Scanner"` and `line 303` `"Download Companion Scanner"` send OpenWrt router admins to `/download` instead of `.conf` export (`/order` -> `/dashboard`). |
| B5 | User outcomes over features | **Needs Work** | Snapshot (`207–210`) emphasizes `OpenWrt 23.05 LuCI & Selective PBR Architecture` before clear outcomes (e.g., protect Smart TVs via `10.64.0.1` without throttling gaming consoles). |
| B6 | Progressive disclosure | **Needs Work** | 3 competing CTA boxes (`206–223`, `296–310`, `358–373`) + 10 related cards (`314–356`). |
| B7 | Helpful microcopy at friction points | **Fail** | **Critical Kill-Switch Outage Warning Missing (`line 247`):** Tells users `"remove wan from lan destination forwarding"` without warning that **all LAN internet & DNS will stop instantly** if `wg0` handshake fails or `Route Allowed IPs` is left unchecked with `pbr` off! Also lacks `/dashboard` provenance for `SWEEPR PrivateKey` (`238`) and 14-day refund / renewal lock microcopy (`216, 369`). |
| B8 | Consistent voice / context-adapted tone | **Needs Work** | H1 duplicate (`186`) and raw backticks (`190`) undermine otherwise knowledgeable OpenWrt prose. |
| B9 | Conversational "you/your" framing | **Pass** | Direct second-person address (`"your router"`, `"your new zone"`, `228, 247`). |
| B10 | Eliminate redundancy | **Fail** | H1 repeats `"WireGuard"` (`186`); dark banner (`296–310`) duplicates Snapshot (`206–223`) and `<aside>` (`358–373`); FAQ Q1 & Q3 (`283–293`) repeat `240` & `247`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - **Broken H1 (`186`) + Raw Backticks (`190`):** Two glaring visual/editorial bugs right in the hero fold.
  - **Fixed `.glass-nav` Overlap:** `9px` (`1440`), `13px` (`768`), `29px` (`390`).
  - **Unmasked `390px` Table (`250–263`):** Overflows **`319px` vs `292px` (`+27px`)** without `.edge-scroll-mask`.
  - **Dark Banner `.btn.btn-big` (`306`):** Renders as flat light slab on dark slate (`style.css:262`).
- **Mandatory "What to Delete / Cut" List:**
  - **Cut duplicated `"WireGuard"` from H1 (`line 186`) & JSON-LD Breadcrumb (`line 33`):** `"WireGuard VPN Setup for OpenWrt 23.05+ Routers & Policy Routing"`.
  - **Delete Dark Gradient CTA Banner (`lines 296–310`):** Eliminates `"Download Companion Scanner"` (`303`) and the flat light `.btn.btn-big` (`306`).
  - **Cut `6` Off-Topic Related Cards (`lines 314–356`, `10` -> `4` cards):** Remove `steam-deck` (`327`), `virgin-media` (`331`), `whats-on-my-wifi` (`339`), `almalinux-9` (`347`), `freebsd-14` (`351`), `linux-cli` (`319`); keep 4 router/firewall cards (`gl-inet-travel-router`, `pfsense-opnsense-router`, `raspberry-pi-home-gateway`, `tools/smart-tv-tracking-check`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Fail** | Duplicate `"WireGuard"` in H1 (`186`), literal backticks in lead (`190`), `9/13/29px` nav overlap, and `+27px` unmasked table overflow (`250`) signal unreviewed AI output. |
| Perception | 2 | Common Region | **Pass** | Clean white cards and dark `bg-slate-900` `<pre>` (`230`). |
| Perception | 3 | Proximity | **Pass** | Good vertical rhythm (`mb-10`) between numbered sections. |
| Perception | 4 | Prägnanz | **Needs Work** | 3 conversion containers (`206, 296, 358`) + 10 related cards (`314–356`) add unnecessary boxes. |
| Perception | 5 | Similarity | **Needs Work** | Primary `.btn-go` switches between `/download` (`212, 302`) and `/order` (`369`). |
| Perception | 6 | Uniform Connectedness | **Pass** | Numbered steps (`1.`, `2.`, `3.`) + LuCI `<ol>` (`237–241`) connect clearly. |
| Perception | 7 | Von Restorff Effect | **Needs Work** | 3 emerald `.btn-go` buttons (`212, 302, 369`) compete across the page. |
| Memory/Dec | 8 | Choice Overload | **Needs Work** | 10 related cards (`314–356`) + 3 CTA panels (`206, 296, 358`). |
| Memory/Dec | 9 | Chunking | **Pass** | Clean `opkg` block (`231–235`), 3-step LuCI list (`238–240`), and SoC table (`250–263`). |
| Memory/Dec | 10 | Cognitive Bias | **Needs Work** | `850–930` / `940+ Mbps` (`259–260`) lack `Pending Capture` caveat (`protected-registry.json:2585`). |
| Memory/Dec | 11 | Cognitive Load | **Needs Work** | `112ch` max prose (`247`), raw backticks (`190`), and unexplained `pbr` / `Packet Steering` / `IRQ affinity` (`259–260`). |
| Memory/Dec | 12 | Flow | **Needs Work** | Snapshot (`213`) & banner (`303`) push `/download` desktop scanner before explaining where OpenWrt `.conf` keys come from (`238`). |
| Memory/Dec | 13 | Goal-Gradient Effect | **Needs Work** | Missing `"Step X of 3"` progress cue and prerequisite check (`Export .conf -> Install opkg -> Configure Firewall Zone`). |
| Memory/Dec | 14 | Hick's Law | **Needs Work** | 10 related cards (`314–356`) + 3 conversion boxes (`206, 296, 358`). |
| Memory/Dec | 15 | Mental Model | **Needs Work** | OpenWrt users expect `"Export OpenWrt .conf"` + `Import configuration` steps (`239`), not `"Download Desktop Scanner"` (`213`). |
| Memory/Dec | 16 | Miller's Law | **Needs Work** | 10 related cards (`314–356`) exceed `5–7` items. |
| Memory/Dec | 17 | Peak-End Rule | **Pass** | `<aside>` (`358–373`) closes with router license + DNS verification, though `"Unlimited Household Seats"` (`365`) needs 3-seat clarity. |
| Memory/Dec | 18 | Selective Attention | **Fail** | `29px` mobile nav clip (`390px`), duplicated `"WireGuard"` H1 (`186`), and raw backticks (`190`) disrupt first-screen reading. |
| Memory/Dec | 19 | Serial Position Effect | **Needs Work** | First primary CTA (`212`) is desktop scanner; actual OpenWrt `.conf` license sits at `369`. |
| Memory/Dec | 20 | Working Memory | **Needs Work** | Step 1 (`239`) mentions `Import configuration` in OpenWrt 23.05+ *after* manual `PrivateKey` paste (`238`) — users have to track which fields `Import configuration` fills automatically! |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | `1. Packages/LuCI -> 2. Firewall/DNS -> 3. Verify` creates clear completion path. |
| System | 22 | Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`395–429`). |
| System | 23 | Fitts's Law | **Fail** | `390px`: **`12 <24px`**, **`13 <44px`**; table (`250`) overflows `+27px` (`319 vs 292px`) without `.edge-scroll-mask`. |
| System | 24 | Jakob's Law | **Needs Work** | Fixed `.glass-nav` clips top (`9/13/29px`). |
| System | 25 | Occam's Razor | **Needs Work** | Duplicate dark banner (`296–310`) + 6 off-topic cards (`314–356`). |
| System | 26 | Paradox of Active User | **Needs Work** | Users scanning to Step 1 (`238`) hit `"paste your SWEEPR PrivateKey"` with zero link to `/order` or `/dashboard`. |
| System | 27 | Pareto Principle | **Needs Work** | OpenWrt 23.05+ has a 1-click **`Import configuration`** button (`239`) that parses `.conf` files automatically — it should lead Step 1 instead of manual field entry (`238`)! |
| System | 28 | Parkinson's Law | **Pass** | States `2 Minutes` in badge (`183`) and meta (`8`). |
| System | 29 | Postel's Law | **Pass** | Covers both whole-LAN (`Route Allowed IPs`) and selective `pbr` routing + PPPoE `1412` (`240, 292`). |
| System | 30 | Tesler's Law | **Needs Work** | `<aside>` (`369`) hardcodes `£74.99/yr` without `data-price="annualStr"`. |
| Interaction | 31 | Information Scent | **Needs Work** | `"Download Desktop Scanner"` (`213`) and `"Download Companion Scanner"` (`303`) break OpenWrt router scent. |
| Interaction | 32 | Visibility of System Status | **Pass** | `Status -> WireGuard` handshake timestamp & byte counters (`273`) + `/tools/leak-test` verify state cleanly. |
| Interaction | 33 | Error Prevention | **Fail** | `line 247` tells users to remove `wan` from `lan` destination forwarding (strict kill-switch) without warning that **if `wg0` isn't up yet, removing `wan` cuts off LuCI/internet recovery** until `wg0` connects or `wan` is temporarily restored! |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | Missing `/dashboard` `.conf` link in Step 1 (`238`), hardcoded GBP (`369`), and `/download` detour (`213`) lower completion momentum. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery -> Signup/Checkout:* Snapshot (`212`) and dark banner (`302`) divert OpenWrt users to `/download` instead of `/order?plan=annual` `.conf` export.
  - *Onboarding -> Activation:* Strong LuCI + `dnsmasq` + `pbr` walkthrough, improved dramatically by leading with `Import configuration` (`239`) + kill-switch ordering safety (`247`).
- **4 SaaS Concepts:**
  1. *Time to Value:* Faster when `Import configuration` (`239`) + `/dashboard` `.conf` export link lead Step 1.
  2. *Self-Serve to Support Handoffs:* PPPoE `mtu_fix` & `pbr` FAQs (`281–293`); `/support` in footer (`389`).
  3. *Lifecycle Messaging Alignment:* **`line 365` `"Unlimited Household Seats"` risks drifting from canonical `3 simultaneous devices + unlimited behind a WireGuard router`** (`protected-registry.json:2484-2487`); `line 369` hardcodes `£74.99/yr` without `data-price`.
  4. *Involuntary Churn Prevention:* N/A on static pSEO page; missing 14-day refund + flat price-lock near `/order` (`216, 369`).
- **Responsiveness (`1440 / 768 / 390`):**
  - `.glass-nav` overlap `9/13/29px`; `390px` table overflow `319px` vs `292px` (`+27px`) without `.edge-scroll-mask`; `9/13` prose blocks `>75ch` (`112ch` max); `12 <24px`, `13 <44px` tap targets at `390px`.
- **Privacy / Legal Irony Check:**
  - Footer (`378–393`) has `/privacy`, `/terms`, `/support`, `SWEEPR VPN (UK Sole Trader)`, **omits `/warrant-canary`** (linked in byline `188`). JSON-LD (`33`) lists pre-launch `iOS`.
- **VPN & OS Edge States:**
  - Desktop/mobile browsers on `/setup/openwrt-wireguard-router` clicking `Download Desktop Scanner` (`212, 302`) get routed to `.exe`/`.dmg`/Play Store/iOS `.mobileconfig` via `nav.js:628`, completely irrelevant to flashing/configuring OpenWrt LuCI.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `50c` (`<=60` pass), `<meta>` `150c` (`<=160` pass), `#direct-answer` `47` words (`40–60` pass), `0` `FAQPage`/`HowTo`, `speculationrules` present (`395–429`).
  - Fix H1 duplicate (`186`), raw backticks (`190`), pre-launch `iOS` (`33`), `<html lang="en-GB">` (`2`), stale hashes (`39–43`), `rel="nofollow"` (`369`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: H1 & Lead Paragraph (`lines 186, 190`) — Fix Duplicated Word & Raw Backticks
- **Before:** H1 (`186`): `"WireGuard VPN Setup for OpenWrt 23.05+ Router WireGuard & Policy Routing"` | Lead (`190`): `"Configure OpenWrt 23.05+ with \`luci-proto-wireguard\` to encrypt your home network with ChaCha20-Poly1305 and enforce strict DNS forwarding through SWEEPR’s anti-throttling \`10.64.0.1\` resolver."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove duplicated `"WireGuard"` in H1 (`186` + JSON-LD `33`) and convert literal backticks in `190` into `<code>` tags, highlighting the `1-seat router` + `65-domain Smart-TV ACR` benefit.
  - *Round 2 (Critique):* Verified Competitor Swap Test (`10.64.0.1` ACR DNS + 1-of-3 router seat framing) and clean semantic HTML.
  - *Round 3 (Refine):* Tightened lead to active, outcome-first prose.
- **A-Grade Final Iterated Rewrite:**
  - *H1:* `"WireGuard VPN Setup for OpenWrt 23.05+ Routers & Policy Routing"`
  - *Lead:* `"Configure OpenWrt 23.05+ with <code>luci-proto-wireguard</code> to encrypt your home LAN using 1 of 3 SWEEPR seats, enforce <code>10.64.0.1</code> Smart-TV ACR filtering, and bypass ISP throttling."`

### Item 2: `#direct-answer` GEO Summary (`line 195`)
- **Before (`line 195`):** `"Install luci-proto-wireguard and kmod-wireguard on OpenWrt 23.05 using opkg, create a WireGuard VPN interface inside LuCI, and attach a masqueraded firewall zone with MSS clamping enabled. Deploy the pbr package whenever you want specific LAN hosts routed via SWEEPR 10.64.0.1 while keeping trusted devices direct on WAN."` (`47` words)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add `dnsmasq` `10.64.0.1` forwarding explicitly (since LuCI firewall zone alone doesn't forward DNS) and tighten `pbr` phrasing.
  - *Round 2 (Critique):* Verified `41` words (`40–60` CI gate) and distinct 5-grams vs `asuswrt-merlin` & `gl-inet`.
  - *Round 3 (Refine):* Active imperative verbs throughout.
- **A-Grade Final Iterated Rewrite (`41` words):**
  `"Install kmod-wireguard, wireguard-tools, and luci-proto-wireguard via opkg on OpenWrt 23.05+, create your wg0 peer interface, and attach a masqueraded firewall zone with MSS clamping turned on. Forward dnsmasq queries to 10.64.0.1 for router-wide ACR filtering, or add pbr for per-device rules."`

### Item 3: Snapshot CTA + Step 2 Kill-Switch Warning + `<aside>` Seat & Currency Fix (`lines 212–218, 247, 365–370`)
- **Before:** Snapshot (`213`): `"Download Desktop Scanner"` (`-> /download`); Step 2 (`247`): `"remove wan from lan destination forwarding"` (no outage warning); `<aside>` (`365–369`): `"Provision OpenWrt Kernel Interfaces With Unlimited Household Seats"` + `"Get Router License (£74.99/yr) →"` (hardcoded GBP, no `rel="nofollow"`).
- **Rounds (1–3):**
  - *Round 1 (Draft):* Switch Snapshot primary CTA to `/order?plan=annual` (`Export OpenWrt .conf`), add B7 warning before removing `lan => wan` (`247`), and fix `<aside>` (`365`) to state **`3 direct seats + unlimited LAN devices behind your OpenWrt router`** with `data-price="annualStr"` + `rel="nofollow"` + 14-day refund.
  - *Round 2 (Critique):* Verified `protected-registry.json:2484-2487` seat compliance and `pricing-config.js` currency binding.
  - *Round 3 (Refine):* Finalized concise labels.
- **A-Grade Final Iterated Rewrite:**
  - *Snapshot (`212–218`):* Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Export OpenWrt .conf (<span data-price=\"annualStr\">£74.99</span>/yr) →"` | Secondary CTA (`/tools/isp-throttling-test`): `"Verify Fibre Throughput"`
  - *Step 2 Kill-Switch B7 Warning (`247`):* `"Safety tip: confirm Status → WireGuard shows an active handshake before removing wan from lan destination forwarding—otherwise LAN internet stops until wg0 comes up (or restore wan temporarily in LuCI if needed)."`
  - *Journey Card (`365–370`):* Headline: `"Cover Unlimited Home Devices Behind One OpenWrt Key"` | Body: `"Use 1 of 3 direct seats on your OpenWrt router (protecting unlimited Smart TVs and LAN hosts) with 14-day refund protection and flat renewal pricing."` | Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Get OpenWrt .conf (<span data-price=\"annualStr\">£74.99</span>/yr) →"` | Secondary CTA (`/tools/leak-test`): `"Confirm Gateway DNS"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` while native iOS is pre-launch (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `lines 254, 259–261` present `850–930` / `940+ Mbps` without `Pending Capture` caveat (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Fixing H1 (`186`), `#direct-answer` (`195`, `41`w rewrite), and `<aside>` (`365`) requires `ci-seo-quality-gate.mjs` check (`<30%` 5-gram overlap, `<=60c` title, `40–60`w `#direct-answer`).

---

## 9. Actionable Fixes
1. **[P0] Fix Duplicated `"WireGuard"` in H1 (`186`) & JSON-LD (`33`), plus Raw Backticks (`190`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/openwrt-wireguard-router.html:33,186,190`
   - *Fix:* Apply Phase 3B H1 & Lead rewrites (fixing `BreadcrumbList` item 3 at `33` too), and replace raw `` `...` `` with `<code>...</code>`.
2. **[P0] Fix `.glass-nav` Overlap (`9/13/29px`), `390px` Table Overflow (`+27px`), & `<aside>` Seat/Currency Drift (`365, 369`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/style.css:119` & `website/setup/openwrt-wireguard-router.html:178,249,365,369`
   - *Fix:* Fix `.glass-nav` collision, add `.edge-scroll-mask` to `div.overflow-x-auto` (`249`), clarify `1 of 3 seats + unlimited behind OpenWrt` (`365`), wrap `£74.99` in `<span data-price="annualStr">` (`369`) + `rel="nofollow"`.
3. **[P1] Add `Pending Capture` Caveat (`259–261`), Remove `iOS` from JSON-LD (`33`), & Add Kill-Switch Safety Note (`247`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/openwrt-wireguard-router.html:2,33,39-43,238-240,247,264`
   - *Fix:* Remove `iOS` (`33`), set `<html lang="en-GB">`, bump asset hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`), lead Step 1 with OpenWrt 23.05+ `Import configuration` + `/dashboard` link, add kill-switch safety note (`247`), and add `Pending Capture` note under `264`.
4. **[P1] Realign Snapshot Primary CTA from `/download` to `.conf` Export (`212–218`)** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/openwrt-wireguard-router.html:212-218`
   - *Fix:* Replace `"Download Desktop Scanner"` with `"Export OpenWrt .conf"` -> `/order?plan=annual` (`rel="nofollow"`).
5. **[P2] Delete Duplicate Dark Banner (`296–310`), Trim Related Grid to 4, Cap Prose at `68ch`, & Add `/warrant-canary` to Footer** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/openwrt-wireguard-router.html:296-310,314-356,381-391`
   - *Fix:* Delete dark banner (`296–310`), cut 6 off-topic cards from `314–356`, cap prose at `68ch`, and add `/warrant-canary` to `<footer>`.
