# Page Audit: `setup--pfsense-opnsense-router`

## 1. Header Metadata
- **Slug:** `setup--pfsense-opnsense-router`
- **URL Route:** `/setup/pfsense-opnsense-router`
- **File Path:** `website/setup/pfsense-opnsense-router.html`
- **Category:** `landing-seo` (`glass-nav/TW` template)
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **D+** | B: **D+** | C: **D+** | D: **D+** | E: **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`overflowPx: -15`), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`**, prose max **`122ch`** / median **`77ch`** (**`8 / 13`** prose blocks `>75ch`), `0` genuine contrast failures, `36` tap targets (`12 <24px`, `13 <44px`), tables: `0`.
  - `768×1024`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`**, prose max `101ch` / median `77ch` (`7/13 >75ch`).
  - `390×844`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`**, prose max `43ch` / median `37ch` (`0 >75ch`, `13 <45ch`), tap targets `33` total (**`11 <24px`**, **`13 <44px`**), tables: `0`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 290` (dark banner): *"Enterprise-Grade BSD Firewall Routing With Hardware Multi-Queue Speed"* — classic generic buzzword headline (`"Enterprise-Grade"`) that any VPN could paste.
  - `line 213` (`"Grab Desktop Wi-Fi Companion"`) & `line 296` (`"Download Desktop Scanner"`): Both primary `.btn-go` CTAs route BSD firewall administrators to `/download` (Windows `.exe` picker) instead of WireGuard `.conf` key generation!
- **Proof of Work Gaps:**
  - **Zero WireGuard Peer Field `<pre>` Config:** Unlike sibling router pages (`gl-inet:245`, `freebsd:208`), this page has **zero WireGuard `[Interface]`/`[Peer]` config values or field-mapping table** — only a 6-line `System Tunables` `<pre>` (`252–259`)!
  - Zero pfSense `Status -> WireGuard` or OPNsense `Lobby -> Dashboard` / `dpinger` green-gateway verification screenshot or readout.
- **Mechanism Over Adjectives:**
  - Strong BSD firewall concepts (`tun_wg0`, `Hybrid Outbound NAT`, `dpinger` Monitor IP `10.64.0.1`, `NO_WAN_EGRESS` floating reject rule, `net.inet.rss.enabled=1`, `Unbound Outgoing Network Interfaces`, `virtio` checksum offload warning), **but** factual errors in package names and MSS values undermine trust!
- **AI Clichés Detected:**
  - `line 290`: `"Enterprise-Grade"` buzzword.
  - `0` em-dashes.
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Wrong pfSense Package Name (`line 201`):** `<dd>` erroneously states `"pfSense Plus / CE (os-wireguard pkg)"` — **`os-wireguard` is ONLY the OPNsense plugin name!** On pfSense Plus / CE, the package in Package Manager is simply **`WireGuard`** (as `line 230` itself says!).
  2. **Internal MSS Contradiction (`line 203` vs `lines 230, 257`):**
     - `line 203` (`<dl>`): `"Set MSS 1380/1412 on WG_SWEEPR interface"` (confuses MTU `1380/1412` with MSS!).
     - `lines 230, 257`: `"MSS = 1352"` / `"(MSS: 1352 on PPPoE / 1380 Cable)"` (and canonical `protected-registry.json:2521` uses `tcpmss 1340` / MTU `1420` / `1412` PPPoE / `1380` CGNAT!). Writing `MSS 1412` on `line 203` will exceed 1452-byte payload and cause PPPoE fragmentation!
  3. **Confusing OPNsense Gateway IP vs Interface IP (`line 234` vs `230` & `246`):** `line 234` tells OPNsense users `"set Gateway IP to 10.64.0.1"` inside `VPN -> WireGuard -> Instances`, whereas in OPNsense `Instances` takes **Tunnel Address** (`10.64.0.2/32`) and `10.64.0.1` goes in **System -> Gateways -> Single -> IP address / Monitor IP** (`246`)! Conflating Tunnel Address with Gateway Monitor IP will break OPNsense setup!
  4. **Pre-Launch `iOS` in JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` despite `apps/mobile-ios` being `PRE-LAUNCH / NOT YET LIVE`.
  5. **Stale Asset Hashes (`lines 39–43`):** Loads `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Pass** | `#direct-answer` (`195`) immediately gives package names (`WireGuard` vs `os-wireguard`), `tun_wg0`, `10.64.0.1` Monitor IP, and `Hybrid Outbound NAT`. |
| B2 | Scannability | **Needs Work** | `1440px` prose hits **`122ch` max / `77ch` median** (`8/13 >75ch`). Step 1 (`230, 234`) packs 6–7 dense GUI menu steps into uninterrupted wall-of-text paragraphs instead of scannable numbered steps or a pfSense-vs-OPNsense field table. |
| B3 | Plain language for networking jargon | **Needs Work** | `dpinger` (`203, 246, 276`), `NO_WAN_EGRESS` floating rule (`202, 247`), `QAT / AES-NI` vs `ChaCha20` (`248`), and `virtio checksum offloading` (`285`) lack quick plain-English explanations for homelab builders moving off ISP routers. |
| B4 | Action-oriented labels | **Fail** | `line 213` `"Grab Desktop Wi-Fi Companion"` and `line 296` `"Download Desktop Scanner"` misroute firewall admins to `/download`; `<aside>` (`362`) says `"View Annual Price Lock"` (`-> /pricing`) while headline (`358`) says `"Bind Multi-Region WireGuard Peers..."`. |
| B5 | User outcomes over features | **Needs Work** | `290` uses empty `"Enterprise-Grade BSD Firewall Routing With Hardware Multi-Queue Speed"` instead of concrete outcomes (VLAN isolation for Smart TVs + IoT without losing gaming latency). |
| B6 | Progressive disclosure | **Needs Work** | Zero comparison/field table (0 tables on page!) despite covering **two distinct GUIs** (pfSense vs OPNsense), yet dumps 10 related cards (`307–349`) + 3 CTA boxes (`206, 289, 351`). |
| B7 | Helpful microcopy at friction points | **Fail** | Zero microcopy explaining where to get SWEEPR PrivateKey / POP PublicKey (`230`, `/order` -> `/dashboard`), what happens if `NO_WAN_EGRESS` (`247`) is applied before `SWEEPR_GW` is online (total LAN outage!), or 14-day refund / 3-seat+router limits near `/order` (`216, 299`). |
| B8 | Consistent voice / context-adapted tone | **Needs Work** | Strong technical depth in `245–286`, broken by `"Enterprise-Grade"` (`290`) and `"Grab Desktop Wi-Fi Companion"` (`213`). |
| B9 | Conversational "you/your" framing | **Pass** | Direct second-person framing (`"your LAN/VLAN pass rule"`, `"your SWEEPR PrivateKey"`, `230, 247`). |
| B10 | Eliminate redundancy | **Fail** | Dark banner (`289–303`) duplicates Snapshot (`206–223`) and `<aside>` (`351–366`); FAQ Q1 & Q2 (`276–282`) repeat bullets already detailed in `246` & `259`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - **Missing High-Value Table:** Has `0` tables (`M2 tables: 0`), missing the single most helpful Tufte artifact for a dual-platform page: a concise **pfSense vs OPNsense Field Mapping Table** (`Package`, `Tunnel Interface`, `Tunnel IP`, `Gateway Monitor IP`, `MSS Clamp`).
  - **Fixed `.glass-nav` Overlap:** `9px` (`1440`), `13px` (`768`), `29px` (`390`).
  - **Dark Banner `.btn.btn-big` (`299`):** Renders as light `--bg-subtle` slab on dark gradient (`style.css:262`).
  - **122ch Prose Width (`230, 234, 245–248`):** Dense GUI paragraphs stretch far past `75ch`.
- **Mandatory "What to Delete / Cut" List:**
  - **Delete Dark Gradient CTA Banner (`lines 289–303`):** Removes `"Enterprise-Grade"` cliché (`290`), removes `"Download Desktop Scanner"` (`296` -> `/download`), and eliminates the flat light `.btn.btn-big` (`299`).
  - **Cut `6` Off-Topic Related Cards (`lines 307–349`, `10` -> `4` cards):** Remove `steam-deck` (`316`), `windows-11` (`320`), `virgin-media` (`324`), `whats-on-my-wifi` (`332`), `raspberry-pi` (`336`), `linux-cli` (`312`); keep 4 BSD/firewall/TV-VLAN cards (`gl-inet-travel-router`, `freebsd-14-wireguard-kmod`, `almalinux-9-wireguard-gateway`, `tools/smart-tv-tracking-check`).
  - **Cut redundant `"Grab Desktop Wi-Fi Companion"` primary CTA (`lines 212–215`):** Make `/order?plan=annual` (`Export Firewall .conf Keys`) primary in Snapshot (`206–223`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Needs Work** | `9/13/29px` fixed nav overlap (`182`), `299` light button on dark banner, and `122ch` unchunked blocks (`230, 234`) degrade polish. |
| Perception | 2 | Common Region | **Pass** | Side-by-side pfSense/OPNsense gray cards (`228–235`) and white section cards clearly group content. |
| Perception | 3 | Proximity | **Pass** | Clean card spacing (`mb-10`) separates Steps 1–3 and FAQ. |
| Perception | 4 | Prägnanz | **Needs Work** | 3 conversion containers (`206, 289, 351`) + 10 related cards (`307–349`) add structural clutter while omitting a clean field-mapping table. |
| Perception | 5 | Similarity | **Needs Work** | `.btn-go` routes to `/download` (`212, 295`) vs `/pricing` (`362`) instead of consistent `.conf` provisioning. |
| Perception | 6 | Uniform Connectedness | **Pass** | Numbered sections (`1.`, `2.`, `3.`) + bullet list (`244–249`) connect setup flow. |
| Perception | 7 | Von Restorff Effect | **Needs Work** | 3 green `.btn-go` CTAs (`212, 295, 362`) compete across the scroll depth. |
| Memory/Dec | 8 | Choice Overload | **Needs Work** | 10 related cards (`307–349`) + 3 CTA panels (`206, 289, 351`). |
| Memory/Dec | 9 | Chunking | **Needs Work** | `230` and `234` compress 6+ pfSense/OPNsense GUI paths into dense 4-line wall-of-text paragraphs instead of numbered steps + parameter table. |
| Memory/Dec | 10 | Cognitive Bias | **Pass** | Zero fabricated `iPerf3` speed claims (honestly notes QAT/AES-NI doesn't offload ChaCha20 at `248`). |
| Memory/Dec | 11 | Cognitive Load | **Fail** | **Conflicting MSS values** (`1380/1412` at `203` vs `1352/1380` at `230, 257`), **wrong pfSense package name** (`os-wireguard` at `201`), and **OPNsense Gateway IP vs Tunnel IP conflation** (`234`) cause real configuration confusion! |
| Memory/Dec | 12 | Flow | **Needs Work** | Snapshot (`213`) and banner (`296`) send BSD firewall admins to `/download` (Windows `.exe`) instead of `/order` -> `/dashboard` `.conf` export. |
| Memory/Dec | 13 | Goal-Gradient Effect | **Needs Work** | Missing `"Step X of 3"` progress markers (`Install Pkg -> Interface/NAT -> Unbound/Verify`). |
| Memory/Dec | 14 | Hick's Law | **Needs Work** | 10 related cards (`307–349`) + 3 conversion boxes (`206, 289, 351`). |
| Memory/Dec | 15 | Mental Model | **Needs Work** | Firewall admins expect exact field values (`Tunnel Address: 10.64.0.2/32`, `Monitor IP: 10.64.0.1`, `Endpoint Port: 51820`), not `"Grab Desktop Wi-Fi Companion"` (`213`). |
| Memory/Dec | 16 | Miller's Law | **Needs Work** | 10 related cards (`307–349`) exceed `5–7` items. |
| Memory/Dec | 17 | Peak-End Rule | **Pass** | `<aside>` (`351–366`) focuses cleanly on VLAN key binding + Wi-Fi MAC auditing. |
| Memory/Dec | 18 | Selective Attention | **Needs Work** | `29px` mobile nav clip (`390px`) distracts right at the top badge (`182`). |
| Memory/Dec | 19 | Serial Position Effect | **Needs Work** | Top primary button (`212`) is irrelevant desktop companion; pricing/key CTA sits at `362`. |
| Memory/Dec | 20 | Working Memory | **Needs Work** | Users must remember which interface name belongs to which platform (`tun_wg0` pfSense vs `wg0` OPNsense vs `SWEEPR_WG` Gateway name) across `230–281` without a unified mapping table. |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | `1. Pkg/Interface -> 2. NAT/Monitor/RSS -> 3. Unbound Verify` reads sequentially. |
| System | 22 | Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`388–422`). |
| System | 23 | Fitts's Law | **Fail** | `390px`: **`11 <24px`**, **`13 <44px`** (`1440px`: `12 <24px`, `13 <44px` across footer, byline, and inline links `219`). |
| System | 24 | Jakob's Law | **Needs Work** | Fixed `.glass-nav` overlaps top (`9/13/29px`). |
| System | 25 | Occam's Razor | **Needs Work** | Duplicate dark banner (`289–303`) + 6 off-topic cards (`307–349`). |
| System | 26 | Paradox of Active User | **Needs Work** | Users jumping to `<pre>` (`252–259`) see `System Tunables` only — zero WireGuard Peer/Interface parameter block to copy-paste! |
| System | 27 | Pareto Principle | **Needs Work** | Gives prime snapshot slot (`212`) to `/download` instead of a pfSense/OPNsense WireGuard field cheatsheet + `.conf` export. |
| System | 28 | Parkinson's Law | **Pass** | Explicitly states `3 Minutes` (`8, 183`). |
| System | 29 | Postel's Law | **Pass** | Covers both pfSense Plus/CE and OPNsense 24.x (`228–235`) + Proxmox/ESXi `virtio` VMs (`285`). |
| System | 30 | Tesler's Law | **Pass** | `pricing-config.js` updates `209, 217, 269, 292` cleanly across 7 currencies. |
| Interaction | 31 | Information Scent | **Needs Work** | `"Grab Desktop Wi-Fi Companion"` (`213`) & `"Download Desktop Scanner"` (`296`) conflict with BSD firewall intent. |
| Interaction | 32 | Visibility of System Status | **Pass** | Explains `dpinger` `10.64.0.1` monitoring (`246, 277`) and `/tools/leak-test` Unbound verification (`266`). |
| Interaction | 33 | Error Prevention | **Fail** | Three technical landmines: (1) `line 201` wrong pfSense package `os-wireguard`; (2) `line 203` `MSS 1412` (causes PPPoE fragmentation if typed into MSS field instead of `1352`!); (3) `line 234` telling OPNsense users to put `10.64.0.1` as Gateway IP inside `Instances` instead of `Tunnel Address = 10.64.0.2/32`! Also missing warning not to enable `NO_WAN_EGRESS` (`247`) before `SWEEPR_GW` shows green. |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | Technical contradictions (`201, 203, 234`), missing WireGuard field table, and `/download` CTAs (`213, 296`) reduce confidence. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery -> Signup/Checkout:* Snapshot (`212`) & dark banner (`295`) divert firewall builders to `/download` instead of `/order?plan=annual` `.conf` keys; `<aside>` (`362`) links `/pricing`.
  - *Onboarding -> Activation:* Great coverage of `dpinger`, `NO_WAN_EGRESS`, `Unbound`, and `virtio`, **but** factual bugs (`201, 203, 234`) can cause failed first handshakes (`0` handshake rescue trigger in CRM!).
- **4 SaaS Concepts:**
  1. *Time to Value:* Hurt by missing WireGuard parameter cheatsheet (`Endpoint`, `PublicKey`, `Tunnel IP`, `Keepalive 25`) and `201/203/234` errors.
  2. *Self-Serve to Support Handoffs:* Good `dpinger`/`Unbound`/`virtio` FAQs (`275–286`); `/support` in footer (`382`).
  3. *Lifecycle Messaging Alignment:* `pricing-config.js` works on `209, 217, 269, 292`; omits 14-day refund + `3 direct seats + unlimited VLANs behind firewall` clarity in `<aside>` (`351–366`).
  4. *Involuntary Churn Prevention:* N/A on static pSEO page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `.glass-nav` overlap `9/13/29px`; `8/13` prose blocks `>75ch` (`122ch` max); `11 <24px`, `13 <44px` tap targets at `390px`. (`0` tables currently — if adding a pfSense-vs-OPNsense table, wrap in `.edge-scroll-mask`!).
- **Privacy / Legal Irony Check:**
  - Footer (`371–386`) has `/privacy`, `/terms`, `/support`, `SWEEPR VPN (UK Sole Trader)`, **omits `/warrant-canary`** (linked in byline `188`). JSON-LD (`33`) lists pre-launch `iOS`.
- **VPN & OS Edge States:**
  - Firewall admins browsing from Windows/Mac/Linux get `/download` CTAs (`212, 295`) instead of `/order` -> `/dashboard` Curve25519 `.conf` key generation.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `51c` (`<=60` pass), `<meta>` `137c` (`<=160` pass), `#direct-answer` `46` words (`40–60` pass), `0` `FAQPage`/`HowTo`, `speculationrules` present (`388–422`).
  - Fix technical bugs (`201, 203, 234`), remove pre-launch `iOS` (`33`), `<html lang="en-GB">` (`2`), bump asset hashes (`39–43`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Technical Accuracy Fixes (`lines 201, 203, 234`) & `#direct-answer` (`line 195`)
- **Before:** `195` (`#direct-answer`): `"Install the WireGuard package on pfSense Plus or os-wireguard on OPNsense..."` (`46` words); `201`: `"pfSense Plus / CE (os-wireguard pkg)"`; `203`: `"Set MSS 1380/1412 on WG_SWEEPR interface"`; `234`: `"tick Disable Routes ... and set Gateway IP to 10.64.0.1"`.
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix `201` (`WireGuard` pkg on pfSense vs `os-wireguard` plugin on OPNsense), fix `203` MSS (`1352` PPPoE / `1380` Cable vs MTU `1412/1420`), fix `234` (`Tunnel Address = 10.64.0.2/32` in OPNsense Instances, `10.64.0.1` in `System -> Gateways -> Monitor IP`), and sharpen `#direct-answer` (`195`) with MSS numbers.
  - *Round 2 (Critique):* Verified `43` words (`40–60` CI gate) and distinct 5-grams vs `freebsd-14` & `openwrt`.
  - *Round 3 (Refine):* Verified factual accuracy for both pfSense 2.7/Plus and OPNsense 24.x GUIs.
- **A-Grade Final Iterated Rewrite:**
  - *`#direct-answer` (`195`, `43` words):* `"Install WireGuard on pfSense Plus or os-wireguard on OPNsense 24.x, assign tun_wg0 as an interface, and set 10.64.0.1 as its Gateway Monitor IP for dpinger health checks. Configure Hybrid Outbound NAT, MSS clamping (1352 PPPoE / 1380 Cable), and NO_WAN_EGRESS floating block rules."`
  - *`<dl>` (`201, 203`):* `201`: `"pfSense Plus / CE (WireGuard pkg) and OPNsense 24.x (os-wireguard plugin) with Hybrid Outbound NAT."` | `203`: `"Set MSS 1352 (PPPoE) or 1380 (Cable) on WG_SWEEPR and monitor handshake health via dpinger on 10.64.0.1."`
  - *OPNsense (`234`):* `"...tick Disable Routes (so policy rules dictate egress) and set Tunnel Address to 10.64.0.2/32. Bind your peer, assign wg0 in Interfaces → Assignments, then add Gateway + Monitor IP 10.64.0.1 under System → Gateways."`

### Item 2: Snapshot & `<aside>` Conversion Copy + B7 Outage Guard (`lines 212–218, 247, 358–364`)
- **Before:** Snapshot (`213`): `"Grab Desktop Wi-Fi Companion"` (`-> /download`); Dark banner (`290, 296`): `"Enterprise-Grade BSD Firewall Routing..."` + `"Download Desktop Scanner"`; `<aside>` (`362`): `"View Annual Price Lock →"` (`-> /pricing`).
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace `/download` primary CTAs with `/order?plan=annual` (`Export Firewall .conf Keys`), add B7 safety tip on `NO_WAN_EGRESS` (`247`), and clarify `1 of 3 seats + unlimited VLAN clients behind pfSense/OPNsense` + `14-day refund`.
  - *Round 2 (Critique):* Ensure Snapshot + `<aside>` offer direct `/order` + `/pricing` + `/tools/leak-test` paths without duplicating desktop `.exe` links.
  - *Round 3 (Refine):* Verb-led CTA labels (`Export Firewall Keys`, `Audit IoT MAC Vendors`).
- **A-Grade Final Iterated Rewrite:**
  - *Snapshot (`212–218`):* Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Export Firewall .conf Keys (<span data-price=\"annualStr\">£74.99</span>/yr) →"` | Secondary CTA (`/tools/isp-throttling-test`): `"Compare ISP vs. Tunnel Jitter"`
  - *Step 2 Kill-Switch B7 Warning (`after 247`):* `"Wait until Status → Gateways shows SWEEPR_GW online (green dpinger RTT on 10.64.0.1) before enabling the NO_WAN_EGRESS floating block rule, so you never cut off LAN internet mid-setup."`
  - *Journey Card (`358–363`):* Headline: `"Export Curve25519 Keys for pfSense & OPNsense"` | Body: `"Reserve 1 of 3 seats for your BSD firewall (shielding unlimited VLAN devices) with 14-day money-back protection and 0% renewal hikes."` | Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Get Firewall .conf (<span data-price=\"annualStr\">£74.99</span>/yr) →"` | Secondary CTA (`/tools/whats-on-my-wifi`): `"Audit IoT MAC Vendors"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` while native iOS is pre-launch (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Editing `#direct-answer` (`195`, `43`w rewrite) and `<aside>` (`358–363`) must pass `ci-seo-quality-gate.mjs` (`<30%` 5-gram overlap, `<=60c` title, `40–60`w `#direct-answer`).

---

## 9. Actionable Fixes
1. **[P0] Fix Three Technical Errors (`os-wireguard` pfSense `201`, `MSS 1412` `203`, OPNsense `Gateway IP` `234`) & Add `NO_WAN_EGRESS` Safety Note** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/pfsense-opnsense-router.html:195,201,203,230,234,247`
   - *Fix:* Apply Phase 3B technical corrections across `195, 201, 203, 234`, add `NO_WAN_EGRESS` activation-order warning (`247`), and add a concise WireGuard Peer Parameter `<pre>` / field table (`Tunnel Address: 10.64.0.2/32`, `Monitor IP: 10.64.0.1`, `Port: 51820`, `Keepalive: 25`, wrapped in `.edge-scroll-mask`).
2. **[P0] Fix `.glass-nav` Overlap (`9/13/29px`), Remove Pre-Launch `iOS` (`33`), & Bump Stale Asset Hashes (`39–43`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/style.css:119` & `website/setup/pfsense-opnsense-router.html:2,33,39-43,178`
   - *Fix:* Fix `.glass-nav` collision, remove `iOS` (`33`), set `<html lang="en-GB">`, bump `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
3. **[P1] Realign Snapshot & `<aside>` Primary CTAs to `.conf` Export (`212–218`, `358–364`)** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/pfsense-opnsense-router.html:212-218,230,358-364`
   - *Fix:* Replace `"Grab Desktop Wi-Fi Companion"` (`213`) with `/order?plan=annual` (`Export Firewall .conf Keys`, `rel="nofollow"`), link `/dashboard` in Step 1 (`230`), and align `<aside>` CTA (`362`) with `rel="nofollow"`.
4. **[P2] Delete Duplicate Dark Banner (`289–303`), Cut 6 Off-Topic Related Cards (`307–349`), Cap Prose at `68ch`, & Add `/warrant-canary` to Footer** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/pfsense-opnsense-router.html:289-303,307-349,374-384`
   - *Fix:* Delete dark banner (`289–303`), trim `307–349` to 4 BSD/router/TV-VLAN cards, cap prose at `68ch`, and add `/warrant-canary` to `<footer>`.
