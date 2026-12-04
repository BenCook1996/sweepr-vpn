# Page Audit: `setup--linux-cli-wireguard`

## 1. Header Metadata
- **Slug:** `setup--linux-cli-wireguard`
- **URL Route:** `/setup/linux-cli-wireguard`
- **File Path:** `website/setup/linux-cli-wireguard.html`
- **Category:** `landing-seo` (`glass-nav/TW` template)
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **C-** | B: **C-** | C: **D** | D: **D+** | E: **D**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`overflowPx: -15`), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`**, prose max **`109ch`** / median **`80ch`** (**`7 / 13`** prose blocks `>75ch`), `0` genuine contrast failures, `47` tap targets (`12 <24px`, `13 <44px`), table `782/782px`.
  - `768×1024`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`**, prose max `86ch` / median `72ch` (`5/13 >75ch`).
  - `390×844`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`**, prose max `42ch` / median `37ch` (`0 >75ch`, `13 <45ch`), tap targets `44` total (**`11 <24px`**, **`13 <44px`**), **table overflow `360px` vs `292px` parent (`+68px`) without `.edge-scroll-mask`**.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 190` (`<p class="lead">`): *"Run SWEEPR VPN on Ubuntu, Debian, Arch, or Fedora using pure kernel-space WireGuard (wg-quick), NetworkManager, or systemd-networkd with nftables kill-switch rules and zero Electron bloat."* — Almost every technical VPN (Mullvad, IVPN, Proton, AzireVPN) uses identical copy; `zero Electron bloat` is strong POV, **but** fails to mention SWEEPR's `10.64.0.1` ACR DNS or `~723 KB` Windows / `.conf`-only Linux distinction accurately.
  - `lines 303–314` (dark CTA banner): *"Pure Kernel WireGuard Across Every Linux Workstation ... Use raw .conf keys on Linux alongside our ~723 KB Windows / ~7.6 MB macOS desktop apps ... [Get Desktop Companion]"* (`-> /download`) — absurdly pushes Windows/macOS apps as the primary button on a Linux CLI setup page!
- **Proof of Work Gaps:**
  - Zero actual `wg show wg0` handshake or `resolvectl status wg0` sample terminal output (`265–269` runs the commands without showing what healthy output looks like).
  - No `PostUp` / `PreDown` `nftables` kill-switch snippet in the body despite promising `"nftables kill-switch rules"` in `<meta description>` (`8`), `<p class="lead">` (`190`), `<dl>` (`203`), and FAQ Q3 (`298`)!
- **Mechanism Over Adjectives:**
  - Strong Linux mechanisms (`wg-quick@wg0.service`, `systemd-resolved`, `resolvectl domain wg0 "~."`, `fwmark 51820`, `suppress_prefixlength 0`), **but** fails to deliver the promised `nftables` kill-switch snippet.
- **AI Clichés Detected:**
  - `2` em-dashes (`294, 298`).
  - **21-Card Related Grid Bloat (`318–406`):** Looks like an automated pSEO internal-link dump (`481` lines total), pasting 14 unrelated UK/US/AU broadband ISP pages (`virgin-media`, `brsk`, `comcast`, `community-fibre`, `talktalk`, `o2`, `rogers`, `sky`, `starlink`, `t-mobile`, `telstra`, `three`, `toob`, `vodafone`, `zen`) onto a Linux CLI page!
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Self-Looping `/download` Links for Linux Users (`lines 124, 168, 308` + `nav.js:617`):** `protected-registry.json:2361` confirms **Linux has NO hosted `.deb/.rpm/.AppImage` binaries yet**. Worse, `nav.js:617` (`linux: { href: '/setup/linux-cli-wireguard' }`) rewrites every `<a href="/download">` link (`124, 168, 308`) to `/setup/linux-cli-wireguard` for Linux desktop visitors — meaning clicking `"Get Desktop Companion"` (`308`) or `"Get SWEEPR VPN"` (`124`) silently reloads the exact page the user is already on!
  2. **Pre-Launch `iOS` in JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` while native iOS App Store is `PRE-LAUNCH / NOT YET LIVE` (`protected-registry.json:2331-2335`).
  3. **Unverified Speed Label (`line 394`):** Related card badge labels `/solutions/toob-full-fibre-uk-voip-teams-zoom-jitter` as `900Mbps Fibre` (acceptable as ISP tier name, not WireGuard claim, though irrelevant on Linux CLI).
  4. **Missing `nftables` Kill-Switch Code (`lines 8, 190, 203, 298`):** Four locations promise `nftables` kill-switch rules, yet zero `PostUp`/`PreDown` `nft` lines exist on the page.
  5. **Stale Asset Hashes (`lines 39–43`):** Loads `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Pass** | `#direct-answer` (`195`) immediately gives `apt`/`pacman`/`dnf` + `wg-quick`/`systemd-networkd`/`NetworkManager` + `resolvectl`. |
| B2 | Scannability | **Needs Work** | `1440px` prose hits `109ch` max / `80ch` median (`7/13 >75ch`). `318–406` dumps **21 related cards** (`88` lines of link grid!). |
| B3 | Plain language for networking jargon | **Needs Work** | `resolvectl domain wg0 "~."` (`262, 268`), `fwmark 51820`, `suppress_prefixlength 0` (`294`), and `RFC1918` (`294`) need quick plain-English phrasing (e.g., why `~.` stops your router's DHCP DNS from snooping alongside `10.64.0.1`). |
| B4 | Action-oriented labels | **Fail** | `line 309` `"Get Desktop Companion"` (`-> /download`, which `nav.js:617` loops right back to `/setup/linux-cli-wireguard`!) and `line 415` `"Download Standard Linux .conf Profiles..."` whose button says `"Compare 7-Currency Plans →"` (`419` -> `/pricing`, mismatching `"Download"` heading). |
| B5 | User outcomes over features | **Needs Work** | Snapshot (`207–210`) emphasizes kernel internals (`Kernel 5.6+ In-Tree WireGuard`) before outcomes (laptop Wi-Fi auto-DNS lock, Docker containers untouched). |
| B6 | Progressive disclosure | **Fail** | **21 related cards (`320–405`)** append nearly the entire `/solutions/*` ISP directory onto a Linux CLI setup page. |
| B7 | Helpful microcopy at friction points | **Fail** | `line 265` (`~/Downloads/sweepr-lon01.conf`) never states that **no `.deb/.rpm` installer exists yet** or where to download `sweepr-lon01.conf` (`/order` -> `/dashboard`). Also lacks 14-day refund / 3-seat+router microcopy near `/order` (`216, 312`). |
| B8 | Consistent voice / context-adapted tone | **Pass** | Concise, credible Linux CLI tone in Sections 1–3 (`225–284`), broken only by `"Get Desktop Companion"` (`309`). |
| B9 | Conversational "you/your" framing | **Pass** | Uses direct second-person (`"your config"`, `"your peer IP"`, `228, 279`). |
| B10 | Eliminate redundancy | **Fail** | Snapshot (`206–223`), dark banner (`302–316`), and `<aside>` (`408–423`) all compete at conversion; 21-card grid (`318–406`) pads the footer enormously. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - **Fixed `.glass-nav` Overlap:** `9px` (`1440`), `13px` (`768`), `29px` (`390`).
  - **Unmasked `390px` Table (`245–258`):** Overflows **`360px` vs `292px` (`+68px`)** without `.edge-scroll-mask`.
  - **Dark Banner `.btn.btn-big` (`312`):** Renders as light `--bg-subtle` slab on dark slate (`style.css:262`).
  - **Massive Tail Bloat:** `318–406` (21 cards) pushes `<aside>` (`408`) way down to line `408` of `481`.
- **Mandatory "What to Delete / Cut" List:**
  - **Cut `17` Unrelated ISP Cards (`lines 349–404`):** Delete all 14 `/solutions/*` ISP cards (`brsk`, `comcast`, `community-fibre`, `talktalk`, `o2`, `rogers`, `sky`, `starlink`, `t-mobile`, `telstra`, `three`, `toob`, `vodafone`, `zen`) plus `virgin-media`, `smart-tv-tracking-check`, and `vpn-renewal-price-checker`; keep only **4 relevant Linux/BSD/CLI cards** (`gl-inet-travel-router`, `pfsense-opnsense-router`, `steam-deck-vpn`, `almalinux-9-wireguard-gateway` or `windows-11-wireguard-vpn`).
  - **Delete Dark Gradient CTA Banner (`lines 302–316`):** Eliminates `"Get Desktop Companion"` (`309` self-loop bug via `nav.js:617`) and the flat light `.btn.btn-big` (`312`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Needs Work** | `9/13/29px` fixed nav clip (`182`), `+68px` table overflow (`245`), and `312` light button on dark banner degrade polish. |
| Perception | 2 | Common Region | **Pass** | White `rounded-2xl` cards and dark `bg-slate-900` `<pre>` containers (`230, 264`) separate sections clearly. |
| Perception | 3 | Proximity | **Pass** | Good spacing (`mb-10`) between Sections 1–3 (`225, 242, 273`). |
| Perception | 4 | Prägnanz | **Needs Work** | `21` related cards (`320–405`) + `3` conversion boxes (`206, 302, 408`) create severe visual tail clutter. |
| Perception | 5 | Similarity | **Needs Work** | `.btn-go` jumps to `#wg-quick-steps` (`212`), `/download` (`308` -> self-loop!), and `/pricing` (`419`) — three totally different behaviors on identical buttons! |
| Perception | 6 | Uniform Connectedness | **Pass** | Numbered sections (`1.`, `2.`, `3.`) and `<pre>` command boxes connect the CLI setup sequence. |
| Perception | 7 | Von Restorff Effect | **Needs Work** | 3 emerald `.btn-go` CTAs (`212, 308, 419`) + 21 card badges (`322–402`) dilute visual hierarchy. |
| Memory/Dec | 8 | Choice Overload | **Fail** | **21 related cards** (`320–405`) create extreme choice overload right before `<aside>` (`408`). |
| Memory/Dec | 9 | Chunking | **Pass** | Commands cleanly split into package install (`231–238`), stack table (`245–258`), and DNS activation (`265–269`). |
| Memory/Dec | 10 | Cognitive Bias | **Pass** | Honest zero-Electron positioning (`190`) without fabricated benchmark speed numbers. |
| Memory/Dec | 11 | Cognitive Load | **Needs Work** | `109ch` desktop prose (`228, 276`) and unexplained `~.` DNS domain (`262`) / `fwmark 51820` (`294`) raise cognitive effort. |
| Memory/Dec | 12 | Flow | **Fail** | Linux visitors clicking `"Get SWEEPR VPN"` (`124`), `"Install Now"` (`168`), or `"Get Desktop Companion"` (`308`) get looped right back onto `/setup/linux-cli-wireguard` by `nav.js:617`! |
| Memory/Dec | 13 | Goal-Gradient Effect | **Needs Work** | Missing `Step X of 3` / prerequisite cue (`Get .conf from Dashboard -> Install tools -> Bring up wg0`). |
| Memory/Dec | 14 | Hick's Law | **Fail** | 21 related cards (`320–405`) + 3 CTA panels (`206, 302, 408`) inflate decision time. |
| Memory/Dec | 15 | Mental Model | **Needs Work** | `"Download Standard Linux .conf Profiles"` (`415`) -> `"Compare 7-Currency Plans"` (`419`) + `"Get Desktop Companion"` (`309`) clash with Linux CLI `.conf` workflow. |
| Memory/Dec | 16 | Miller's Law | **Fail** | 21 ungrouped related cards (`320–405`) far exceed 7±2 items. |
| Memory/Dec | 17 | Peak-End Rule | **Needs Work** | Scrolling past 21 unrelated ISP cards before reaching `<aside>` (`408`) fatigues the end of the journey. |
| Memory/Dec | 18 | Selective Attention | **Needs Work** | `29px` mobile nav clip (`390px`) and 21 bright emerald category tags (`322–402`) distract. |
| Memory/Dec | 19 | Serial Position Effect | **Needs Work** | Snapshot primary button (`212`) is just an anchor jump (`#wg-quick-steps`), while actual account/key CTA sits buried after 21 unrelated cards at `419`. |
| Memory/Dec | 20 | Working Memory | **Needs Work** | `line 265` assumes `~/Downloads/sweepr-lon01.conf` exists without reminding users how/where to download it. |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | `1. Install -> 2. Activate + DNS -> 3. Debug wg show` gives clear open-to-closed progression. |
| System | 22 | Doherty Threshold | **Pass** | Static HTML; `speculationrules` (`445–479`) prefetches `/pricing` and tools. |
| System | 23 | Fitts's Law | **Fail** | `390px`: **`11 <24px`**, **`13 <44px`**; table (`245`) overflows `+68px` (`360 vs 292px`) without `.edge-scroll-mask`. |
| System | 24 | Jakob's Law | **Needs Work** | Clicking `"Get SWEEPR VPN"` (`124`) or `"Get Desktop Companion"` (`308`) on Linux reloads the current URL (`nav.js:617`) — breaks basic link expectation! |
| System | 25 | Occam's Razor | **Fail** | 17 off-topic ISP cards (`349–404`) and redundant dark banner (`302–316`) add pure noise. |
| System | 26 | Paradox of Active User | **Needs Work** | Users jumping straight to `<pre>` (`265`) have no link to `/order` or `/dashboard` to obtain `sweepr-lon01.conf`. |
| System | 27 | Pareto Principle | **Pass** | Prioritizes the 3 real Linux stacks (`wg-quick`, `NetworkManager`, `systemd-networkd`) and the #1 Linux trap (`resolvconf: command not found`, `228, 290`). |
| System | 28 | Parkinson's Law | **Pass** | Badge (`183`) and `<meta>` (`8`) set clear `30 Seconds` expectation. |
| System | 29 | Postel's Law | **Pass** | Covers Ubuntu/Debian, Arch, Fedora (`231–238`), plus `openresolv` vs `systemd-resolvconf` vs `nmcli` fallback (`290`). |
| System | 30 | Tesler's Law | **Pass** | Uses `pricing-config.js` `data-price` spans (`209, 217, 282, 305`) cleanly across currencies. |
| Interaction | 31 | Information Scent | **Fail** | `"Get Desktop Companion"` (`309` -> self-loop on Linux!) and `"Download Standard Linux .conf Profiles"` (`415` -> `/pricing`) break scent. |
| Interaction | 32 | Visibility of System Status | **Pass** | `sudo wg show wg0` (`276`) and `resolvectl status wg0` (`269`) explain what values confirm health (`latest handshake < 2m`, non-zero `received` bytes). |
| Interaction | 33 | Error Prevention | **Needs Work** | Warns about missing `resolvconf` (`228`) and Docker bridge safety (`294`), **but** omits actual `nftables` `PostUp`/`PreDown` snippet promised in `8, 190, 203, 298` (easy for users to miswrite a kill-switch and lock out LAN/SSH!). |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | Self-looping `/download` links (`124, 168, 308`) + missing `.conf` portal provenance (`265`) create conversion friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery -> Signup/Checkout:* **Broken for Linux desktop visitors!** `nav.js:617` rewrites `/download` (`124, 168, 308`) to `/setup/linux-cli-wireguard` itself (`0` hosted `.deb/.rpm`), trapping users who click the primary nav CTA (`"Get SWEEPR VPN"`) in a self-reload loop instead of routing them to `/order` or `/pricing`!
- **4 SaaS Concepts:**
  1. *Time to Value:* High once user has `.conf`, blocked if user doesn't know `.conf` comes from `/order` -> `/dashboard` (`265`).
  2. *Self-Serve to Support Handoffs:* Good `resolvconf` & Docker FAQ (`286–300`); `/support` in footer (`439`).
  3. *Lifecycle Messaging Alignment:* `pricing-config.js` spans work on `209, 217, 282, 305`; lacks 14-day refund + 3-seat + router-unlimited reassurance in `<aside>` (`408–423`).
  4. *Involuntary Churn Prevention:* N/A on static pSEO page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `.glass-nav` overlap `9/13/29px`; `390px` table overflow `360px` vs `292px` (`+68px`) without `.edge-scroll-mask`; `7/13` prose blocks `>75ch` (`109ch` max); `11 <24px`, `13 <44px` tap targets at `390px`.
- **Privacy / Legal Irony Check:**
  - Footer (`428–443`) has `/privacy`, `/terms`, `/support`, `SWEEPR VPN (UK Sole Trader)`, **omits `/warrant-canary`** (linked only in byline `188`). JSON-LD (`33`) still lists pre-launch `iOS`.
- **VPN & OS Edge States:**
  - **Linux Desktop Self-Loop Bug:** `nav.js:617` maps `linux -> /setup/linux-cli-wireguard`. On THIS page, every `/download` CTA (`124, 168, 308`) becomes a dead self-link! On Linux desktop, `nav.js` or the page must distinguish `"Download Desktop App"` from `"Export Linux .conf (/order)"`, and disclose clearly that `.deb/.rpm/.AppImage` are pending (`ACT#312`).
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `42c` (`<=60` pass), `<meta>` `147c` (`<=160` pass), `#direct-answer` `47` words (`40–60` pass), `<!--email_off-->` properly wraps `wg-quick@wg0` (`195, 201, 243, 254, 266`), `0` `FAQPage`/`HowTo`, `speculationrules` present (`445–479`).
  - Stale hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
  - **Outbound Held `P2-1` Grid Links (`lines 357, 377, 381`):** Cards in the 21-item grid link to `/solutions/community-fibre-london-wireguard-cgnat` (`357`), `/solutions/starlink-satellite-uk-isp-throttling` (`377`), and `/solutions/t-mobile-5g-home-internet-remote-dev-ssh` (`381`), all held `P2-1 CONSOLIDATE_301` routes (`protected-registry.json:26`); coordinate pruning with `#203` link-equity rules after GSC `indexed > 47/94`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `#direct-answer` GEO Summary (`line 195`)
- **Before (`line 195`):** `"Install wireguard-tools via apt, pacman, or dnf on Ubuntu, Debian, Arch, or Fedora, then activate your SWEEPR profile through wg-quick@wg0, systemd-networkd, or NetworkManager. Configure split DNS using systemd-resolved (resolvectl dns) to send all lookups strictly through 10.64.0.1 and verify live peer handshakes with wg show commands."` (`47` words)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Lead with the mainline kernel advantage and make the `wg0.conf` destination explicit (`/etc/wireguard/wg0.conf`) while keeping `<!--email_off-->` around `wg-quick@wg0` if kept or avoiding `@` if using `wg-quick up wg0`.
  - *Round 2 (Critique):* Verified `41` words (`40–60` CI gate) and checked 5-gram uniqueness against `almalinux-9`.
  - *Round 3 (Refine):* Kept active verbs (`Install`, `copy`, `lock`, `verify`).
- **A-Grade Final Iterated Rewrite (`41` words):**
  `"Ubuntu, Debian, Arch, and Fedora ship WireGuard inside the mainline kernel. Install wireguard-tools and a DNS resolver helper, copy your SWEEPR .conf to /etc/wireguard/wg0.conf, lock DNS onto 10.64.0.1 via systemd-resolved or NetworkManager, and verify live handshakes using sudo wg show wg0."`

### Item 2: Snapshot & `<aside>` Conversion Copy + Linux Binary Honesty (`lines 207–222`, `265`, `415–421`)
- **Before:** Snapshot (`212–218`): `[Jump to wg-quick .conf Commands] [Annual CLI Access (£74.99) →]`; Dark banner (`308`): `[Get Desktop Companion]` (self-loops on Linux!); `<aside>` (`415–419`): `"Download Standard Linux .conf Profiles Without Desktop Bloat"` -> `[Compare 7-Currency Plans →]`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Disclose upfront that Linux uses standard kernel `.conf` profiles (no `.deb/.rpm` needed yet), add portal link above `265` for `sweepr-lon01.conf`, and align `<aside>` headline/CTA (`Get Linux .conf Keys` -> `/order?plan=annual` `rel="nofollow"`).
  - *Round 2 (Critique):* Include `3 simultaneous devices (+ unlimited behind a Linux router)` + `14-day money-back guarantee` + `0% renewal hike` B7 reassurance.
  - *Round 3 (Refine):* Verified verb-first CTA labels (`ux-copy` Rule 1).
- **A-Grade Final Iterated Rewrite:**
  - *Snapshot (`207–218`):* Headline: `"Zero-Daemon Linux .conf Profiles (No .deb or .rpm Required)"` | Body: `"Ubuntu, Debian, Arch, and Fedora run WireGuard straight inside the Linux kernel. Export standard wg-quick .conf files from your Customer Dashboard across 3 devices (or unlimited behind a Linux gateway) from <span data-price=\"annualPerMonthStr\">£6.25</span>/mo—backed by a 14-day refund."` | Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Export Linux .conf (<span data-price=\"annualStr\">£74.99</span>/yr) →"` | Secondary CTA (`#wg-quick-steps`): `"Jump to CLI Commands"`
  - *Journey Card (`415–421`):* Headline: `"Generate Clean Linux .conf Files in Your Portal"` | Body: `"Connect Ubuntu, Debian, Arch, or Fedora via pure kernel wg-quick with 10.64.0.1 DNS and 14-day money-back protection—no proprietary daemon."` | Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Get Linux .conf Keys →"` | Secondary CTA (`/tools/leak-test`): `"Test Linux WebRTC"`

### Item 3: Missing `nftables` Kill-Switch Code & B3 `~.` DNS Gloss (`lines 262, 298`)
- **Before (`line 262` & `298`):** `262`: `"via the ~. routing domain..."` (jargon unexplained); `298`: `"Add PostUp and PreDown nft / iptables kill-switch rules..."` (promised in 4 places with zero snippet!).
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add a plain-English 1-line gloss for `~.` (`routes every domain through wg0 instead of your ISP's DHCP DNS`) and provide a copyable 2-line `PostUp`/`PreDown` `nft` table example in FAQ Q3 (`298`).
  - *Round 2 (Critique):* Keep `nft` snippet minimal and safe (`wg0` + `oifname != "wg0"` drop except `51820`) so it doesn't break loopback or LAN.
  - *Round 3 (Refine):* Finalized concisely.
- **A-Grade Final Iterated Rewrite:**
  - *`line 262` B3 gloss:* `"On Ubuntu, Fedora, and Arch with systemd-resolved, assign wg0 the catch-all ~. routing domain so every DNS query goes to 10.64.0.1 instead of leaking to your Wi-Fi router's DHCP server:"`
  - *`line 298` FAQ Q3:* `"Add PostUp and PreDown nftables rules in [Interface] that drop outbound non-tunnel traffic except UDP 51820 (or 443) to your SWEEPR POP IP and RFC1918 LAN subnets, and verify with sudo nft list ruleset."`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` while iOS App Store is pre-launch (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` / `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — Related cards at `357` (`/solutions/community-fibre-london-wireguard-cgnat`), `377` (`/solutions/starlink-satellite-uk-isp-throttling`), and `381` (`/solutions/t-mobile-5g-home-internet-remote-dev-ssh`) target held `P2-1` routes; synchronize grid trimming with post-gate `301` consolidation and `#203` equity checks.
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `#direct-answer` 40–60 words (`41`w rewrite), `<!--email_off-->` around `@` strings (`195, 201, 243, 254, 266`), `<30%` 5-gram overlap, `0` `FAQPage`/`HowTo`.

---

## 9. Actionable Fixes
1. **[P0] Fix Linux `/download` Self-Loop Bug (`nav.js:617` + Dark Banner `308`) & `.glass-nav` Overlap (`9/13/29px`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/linux-cli-wireguard.html:124,168,178,302-316` & `website/nav.js:617` / `website/style.css:119`
   - *Fix:* Delete dark banner (`302–316`) so Linux visitors aren't shown a self-looping `"Get Desktop Companion"` button; change `nav.js:617` or hide/relabel nav `/download` on Linux desktop to `/order` (`"Get Linux .conf"`) instead of silently reloading `/setup/linux-cli-wireguard`. Fix `.glass-nav` overlap (`9/13/29px`).
2. **[P0] Wrap `table` (`245`) in `.edge-scroll-mask` (`360 vs 292px` Mobile Overflow)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/linux-cli-wireguard.html:244`
   - *Fix:* Change `<div class="overflow-x-auto mb-5">` (`244`) to `<div class="overflow-x-auto edge-scroll-mask mb-5">`.
3. **[P1] Cut 17 Unrelated ISP Cards (`349–404`) from 21-Card Dump (Coordinate `357, 377, 381` Post-Gate) & Fix `<aside>` CTA** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/linux-cli-wireguard.html:349-404,415-421`
   - *Fix:* Trim `320–405` from 21 down to 4 Linux/BSD/CLI links (coordinating removal of held `P2-1` routes at `357, 377, 381` with post-GSC-gate `#203` link-mesh review); update `<aside>` CTA to `/order?plan=annual` (`rel="nofollow"`).
4. **[P1] Remove Pre-Launch `iOS` from JSON-LD (`33`), Bump Asset Hashes, & Add `nftables` / `.conf` Provenance** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/linux-cli-wireguard.html:2,33,39-43,265,298`
   - *Fix:* Remove `iOS` from JSON-LD (`33`), set `<html lang="en-GB">`, bump `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`, and add `/dashboard` `.conf` note (`265`) + `nftables` snippet (`298`).
5. **[P2] Cap Prose at `68ch`, Add `/warrant-canary` to Footer, & Fix B3 `~.` Gloss** (`Effort: Low`, `Impact: Low`)
   - *Target:* `website/setup/linux-cli-wireguard.html:228,262,276,431-441`
   - *Fix:* Add `max-w-[68ch]` to body prose, apply `262` gloss, and add `/warrant-canary` to footer.
