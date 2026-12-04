# Page Audit: `guides--disable-ipv6-leak-windows-linux`

## 1. Header Metadata
- **Slug:** `guides--disable-ipv6-leak-windows-linux`
- **URL Route:** `/guides/disable-ipv6-leak-windows-linux`
- **File Path:** `website/guides/disable-ipv6-leak-windows-linux.html` (`333` lines)
- **Category:** `landing-seo` (`/guides/*` pSEO cluster)
- **Template Architecture:** `inline-dark` (`<html lang="en-GB">`, `#070b14` inline `<style>`, omits `tailwind.min.css`, `style.css`, and `pricing-config.js`; loads `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **C+** *(Functional with Strong Mechanism — includes canonical `UK-LON-01` POP IP `78.141.205.68:51820`, `10.64.0.1` DNS, working `nftables` kill-switch, and PowerShell `ms_tcpip6` hardening, but penalized by unstyled human-UA `<pre>` copy/mobile-sheet bugs across two `<pre>` blocks, `127ch` desktop lines, Linux GUI overstatement, AI cliché `"cheerfully"`, and `iOS` pre-launch JSON-LD conflict)*
- **Pillar Grades:** Pillar A: **C+** | Pillar B: **C+** | Pillar C: **C-** | Pillar D: **C** | Pillar E: **C+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`), `0px` nav overlap (`header` sticky `77px`, `article` top `119px`), `11 / 12` prose blocks `>75ch` (`max: 127ch`, `median: 98ch`), `0` contrast failures (`min: 5.7:1`), `2` non-prose tap targets `<24px`, `7` `<44px`.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), `0px` nav overlap (`header` wraps to `160.6px`, `article` top `202.6px`), `8 / 12` prose blocks `>75ch` (`max: 94ch`, `median: 84ch`), `2` targets `<24px`, `7` `<44px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), `0px` nav overlap (`header` `77px`), `1 / 1` table overflows parent without `.edge-scroll-mask` (`427px` vs `350px`), `2` non-prose tap targets `<24px` (`a` Canary `277.3×22px` line `139`; `a` `#direct-answer` `250.8×18px` line `145`), `3` `<44px`. Human-UA defects (masked under `webdriver`): **two** `<pre>` blocks (`166–177`, `182–195`) inject unstyled `.sweepr-pre-copy` buttons with dual `39×39px` visible SVGs (`nav.js:173-199`), and `#mobileInstallHelperSheet` (`nav.js:652`) drops to `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Concrete `wg0.conf` kill-switch (`166–177`) using SWEEPR's real `UK-LON-01` IP (`Endpoint = 78.141.205.68:51820`) and `10.64.0.1` DNS, paired with `nftables` `wgkill` table rules and WFP kill-switch reference (`218`).
  - **Fails Swap Test (Commodity Copy):** `"Most VPNs only tunnel IPv4..."` (`140`), pill badge (`137`), `"Explore Pro Plans"` (`156`), `"the pricing breakdown"` (`234`), and generic TechArticle suffix `"Free 30-second Home Wi-Fi scanner and 10Gbps WireGuard telemetry blocklist guide."` (`94`).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Live canonical `UK-LON-01` IP (`78.141.205.68:51820`, `176`), `fd00:64::2/128` ULA client addressing (`169`), `nftables` output-chain IPv6 drop rule (`171`), and PowerShell `ms_tcpip6` + `teredo` verification (`192–195`).
  - **Gaps:**
    1. **No Live Proof Capture:** Shows no `curl -6` or `wg show` output from a real dual-stack UK broadband line (e.g., BT/Hyperoptic) proving zero `AAAA`/`::/0` egress.
    2. **Installer Trust Proof Missing:** Mentions `"Download Native Client"` (`155`) without the `~723 KB` Windows WinForms+WebView2 / `~7.6 MB` macOS Tauri v2 footprint, Authenticode signature, or SHA-256 (`B2D1A295...`) inside the `.cta-strip`.
- **Mechanism Over Adjectives:** Strong RFC 8305 *Happy Eyeballs* `AAAA`-vs-`A` race explanation (`161`) and ICMPv6 Type 134 RA description (`162`). Weakened by `"cheerfully routes"` (`161`).
- **Opinionated POV:** Clear stance (`237`) preferring full `::/0` tunneling with kill-switch over blind host IPv6 disabling (`sysctl`/`ms_tcpip6`), preserving developer IPv6 endpoints safely.
- **AI Clichés Detected:**
  - Personification cliché `"your operating system cheerfully routes IPv4 traffic"` (`161`).
  - Generic opener `"Most VPNs only tunnel IPv4..."` (`7, 140` — `.lead` repeats `<meta description>` verbatim before appending one SWEEPR sentence).
  - `2` em-dashes (`165, 178`).
- **Cross-Page / Product Truth Inconsistencies:**
  1. **Linux & OS Architecture Overstatement (`lines 152, 234`):** Line `152` says `"SWEEPR VPN's native kernel driver tunnels both 0.0.0.0/0 and ::/0 while blocking stray SLAAC routes via WFP and nftables"`, and `234` says `"across Windows, macOS, Linux, and routers"`—implying SWEEPR ships a native Linux GUI/driver, whereas `protected-registry.json:2511` specifies Linux has **no hosted GUI binary yet** (standard WireGuard `.conf` CLI + `nftables` `PostUp`/`PostDown` only).
  2. **Pre-Launch `iOS` Conflict (`line 25`):** `SoftwareApplication.operatingSystem` lists `iOS` unconditionally (`#220`/`#240` pre-launch rule).
  3. **Mismatched Related-Link Anchor (`line 253`):** `/guides/fix-wireguard-mtu-fragmentation-pppoe` uses off-topic gaming anchor `"How to Eliminate UDP Bufferbloat & Jitter Spikes on FTTP Fibre for Gaming"`.
  4. **Pricing & Spec Compliance (Verified Clean):** `78.141.205.68:51820` (`176`), `10.64.0.1` (`170`), `~723 KB Win` (`25, 109, 259`), `3 simultaneous devices plus router`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee` (`234`), `£1.99 Trial` (`106`), `SWEEPR VPN (UK Sole Trader)` (`94, 279`). Omits `pricing-config.js`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`141–147`) front-loads `AllowedIPs = 0.0.0.0/0, ::/0` and `sysctl`/`ms_tcpip6`, but `.lead` (`140`) starts with a generic `"Most VPNs..."` competitor trope before mentioning SWEEPR. |
| **B2. Scannability** | **Needs Work** | `11 / 12` prose blocks at `1440px` exceed `75ch` (`max: 127ch`, `median: 98ch`), and the 16-item Related Guides box (`243–260`) is an ungrouped list. |
| **B3. Plain Everyday Language** | **Needs Work** | `SLAAC Router Advertisements` (`143, 160`), `Teredo (2001::/32)` (`162`), `RFC 8305 Happy Eyeballs` (`161`), and `ULA tunnel address` (`212`) need brief plain-English summaries for non-network-engineers. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Explore Pro Plans"` (`156`) and `"the pricing breakdown"` (`234`) are weak/generic; `"Run 5s Leak Check →"` (`271`) and `"Test Public IPv4 & IPv6 Exposure Live →"` (`145`) are strong. |
| **B5. User Outcomes Over Features** | **Needs Work** | `151–152` leads with `"Verify Dual-Stack IPv6 Tunneling & Kill-Switch Isolation"` and `"WFP and nftables"` instead of `"Stop your browser from leaking your real UK broadband IPv6 address"`. |
| **B6. Progressive Disclosure** | **Pass** | Flows cleanly from mechanism (`160–162`), WireGuard `.conf` (`164–178`), OS sysctl/PowerShell (`180–195`), vector matrix (`197–233`), to FAQs (`236–239`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | `193–195` disables IPv6 on `"Wi-Fi"` and `"Ethernet"` and disables `teredo` without warning that adapter names vary (`"Ethernet 2"`, `"Wi-Fi 2"`) or showing the 1-line `Enable-NetAdapterBinding` undo command (`Error Prevention`). |
| **B8. Consistent Voice / Tone** | **Needs Work** | Generally crisp UK engineering voice, marred by `"cheerfully"` (`161`, conversational fluff) and generic `"Most VPNs..."` (`140`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `.lead` (`140`) and Section 1 (`161–162`) use `"your ISP"`/`"your physical NIC"`, but `151–152` and `234` shift back to third-person product copy. |
| **B10. Eliminate Redundancy** | **Needs Work** | `.lead` (`140`) repeats `<meta description>` (`7`) word-for-word in its first sentence; `16` Related Guides (`244–259`) include 7 unrelated Smart-TV/gaming articles (`244, 245, 248, 249, 250, 251, 255`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Data-Ink:** High-contrast dark aesthetic (`minContrast: 5.7:1`), clean monospace `wg0.conf` and matrix layout, zero visual fluff. Desktop measure is far too wide (`11 / 12 >75ch`, `max: 127ch` at `1440px`; `8 / 12` at `768px`).
- **Systemic `inline-dark` Rendering Bugs (M2 Verified):**
  - **Double `<pre>` Copy-Button Bug (`lines 166–177`, `182–195`):** Because `style.css` is absent, `nav.js:173-199` injects **two** unstyled native gray `.sweepr-pre-copy` buttons below the two `<pre>` blocks on human browsers, each showing duplicate `39×39px` SVGs simultaneously.
  - **Static `#mobileInstallHelperSheet` (`nav.js:652`):** Falls below `<footer>` on mobile iOS/Android UAs.
  - **390px Table Overflow (`lines 198–233`):** `427px` vs `350px` parent without `.edge-scroll-mask` (`withoutMaskCount: 1`).
  - **Tap Targets (`lines 139, 145`):** `2` targets `<24px` (`22px`h Canary link, `18px`h `#direct-answer` link), `3` `<44px` at `390px`.
  - **768px Nav Wrap:** `.nav` wraps to `160.6px` height.
  - **Stale Asset Hash:** `nav.js?v=e9ff01fc` (`296`) vs disk `91af9eb5`.

### Mandatory "What to Delete / Cut" List
1. **Delete AI cliché `"cheerfully"`** (`line 161`) and the generic `"Most VPNs only tunnel IPv4..."` opener in `.lead` (`line 140`).
2. **Cut 7 off-topic Smart-TV & gaming links** (`lines 244, 245, 248, 249, 250, 251, 255`) from the 16-link Related Technical Guides dump (`241–261`) and fix mismatched anchor `253` (subject to Tribunal `#203`).
3. **Cut unsubstantiated `"native kernel driver... across Windows, macOS, Linux"` GUI implication** (`lines 152, 234`) so Linux is accurately scoped to WireGuard `.conf` CLI + `nftables`.
4. **Cut trailing orphaned pipe & crowded 12-link flat footer** (`lines 281–294`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Clean dark technical layout undermined by two unstyled dual-SVG `<pre>` copy buttons (`166–195`) on human UAs. |
| | Common Region | **Pass** | `#direct-answer` (`141`), `.cta-strip` (`149`), `<pre>` blocks, `.card` FAQs (`237–239`), and `.journey-card` (`263`) create strong visual grouping. |
| | Proximity | **Needs Work** | `16` unrelated links (`244–259`) sit in one undifferentiated bullet block. |
| | Prägnanz | **Needs Work** | `427px` table (`198–233`) overflows `350px` mobile width without scroll mask cues. |
| | Similarity | **Pass** | Consistent `--accent` / `--accent2` interactive roles (`27, 40–41`). |
| | Uniform Connectedness | **Pass** | `wg0.conf` (`166–177`) and OS commands (`182–195`) are cleanly enclosed in bordered monospace blocks. |
| | Von Restorff Effect | **Needs Work** | `.cta-strip` (`149`) and `.journey-card` (`263`) share nearly identical card/button visual weight. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `38` interactive elements at `390px` (`16` related links + `12` footer links + dual CTA boxes). |
| | Chunking | **Needs Work** | `11 / 12` prose blocks at `1440px` exceed `75ch` (`max: 127ch`), and Linux/Windows commands share a single `<pre>` (`182–195`) forcing a vertical scroll inside one copy block. |
| | Cognitive Bias | **Pass** | Grounded explanation of Happy Eyeballs (`RFC 8305`) racing (`161`) builds rational urgency without FUD. |
| | Cognitive Load | **Needs Work** | Mixing Linux `sysctl`/`nftables` (`166–189`) and Windows PowerShell (`191–195`) in the same `<pre>` block (`182–195`) increases parsing load. |
| | Flow | **Needs Work** | A Windows user copying `<pre>` (`182–195`) gets Linux `sudo sysctl` and `tcpdump` commands mixed into the same clipboard snippet! |
| | Goal-Gradient | **Pass** | Logical progression: Understand leak -> Config WireGuard -> Harden OS -> Verify via `curl -6` & `/tools/leak-test`. |
| | Hick's Law | **Needs Work** | `16` mixed-topic Related Guides links (`244–259`) dilute the primary diagnostic next step. |
| | Mental Model | **Needs Work** | `152` & `234` conflate Windows WFP with Linux `nftables` under `"native kernel driver"` across all OSes, blurring what SWEEPR's app automates vs. manual `.conf` CLI on Linux. |
| | Miller's Law | **Needs Work** | `16` related links (`244–259`) and `12` footer links (`281–293`) exceed `7±2` items. |
| | Peak-End Rule | **Needs Work** | Ends with dense unrelated Smart-TV links before `<aside>` (`263–275`). |
| | Selective Attention | **Pass** | `#direct-answer` (`141–147`) and `AllowedIPs = 0.0.0.0/0, ::/0` in H2 (`164`) draw immediate scan focus. |
| | Serial Position | **Needs Work** | Most relevant IPv6/DNS peers (`252–254`) are pushed to rows #9–11 below Smart-TV links (`244–245`). |
| | Working Memory | **Needs Work** | Tracking IPv6 prefix terms (`SLAAC`, `DHCPv6`, `Teredo`, `ULA`, `fe80::/10`) across `127ch` lines strains working memory. |
| | Zeigarnik Effect | **Pass** | `<aside>` (`267`) challenges users to verify zero `::/0` leakage on `/tools/leak-test`. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Lightweight inline HTML + `speculationrules` (`297–331`) renders instantaneously. |
| | Fitts's Law | **Needs Work** | `2` targets `<24px` (`139`: `22px`h; `145`: `18px`h) and `3` `<44px` at `390px`; `7` `<44px` at `768px`/`1440px`. |
| | Jakob's Law | **Needs Work** | Unstyled `<pre>` copy button below code (`nav.js:173-199`) breaks expected top-right code-block UI. |
| | Occam's Razor | **Needs Work** | Splitting Linux & Windows into separate `<pre>` blocks would be simpler than one hybrid snippet (`182–195`). |
| | Paradox of the Active User | **Fail** | A Windows user clicking "Copy" on `<pre>` (`182–195`) copies Linux `sudo sysctl` + `tcpdump` + Windows PowerShell in one paste! |
| | Pareto Principle | **Pass** | Highlights the 20% fix (`AllowedIPs = 0.0.0.0/0, ::/0` + kill-switch) solving 80% of dual-stack leaks. |
| | Parkinson's Law | **Pass** | Concise `333`-line guide stays tightly on-topic. |
| | Postel's Law | **Needs Work** | `Disable-NetAdapterBinding -Name "Wi-Fi"` (`193`) assumes exact adapter name `"Wi-Fi"`/`"Ethernet"`, which fails on `"Wi-Fi 2"` or localised Windows builds; missing `Enable-NetAdapterBinding` undo. |
| | Tesler's Law | **Pass** | Preserves real protocol nuance (`fe80::/10` link-local vs `2000::/3` global unicast, `238`). |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | Line `253` anchor mentions UDP gaming bufferbloat for `/guides/fix-wireguard-mtu-fragmentation-pppoe`; `"the pricing breakdown"` (`234`) is generic. |
| | Visibility of System Status | **Fail** | `.sweepr-pre-copy` (`nav.js:173-199`) displays both `.icon-copy` and `.icon-check` (`39×39px`) simultaneously on human browsers. |
| | Error Prevention | **Needs Work** | Missing `Enable-NetAdapterBinding` / `sysctl ...=0` rollback microcopy (`182–195`) and adapter-name check note before disabling `"Wi-Fi"`/`"Ethernet"`. |
| | Fogg Behavior Model | **Needs Work** | High motivation, but hybrid Linux+Windows `<pre>` (`182–195`) and static `#mobileInstallHelperSheet` (`nav.js:652`) add execution friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 (Discovery)** & **Stage 2 (Signup/Trial)** with direct handoff to `/tools/leak-test` (`145, 239, 271`) and `/download` (`109, 155, 259`).
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast 5-second browser verification via `/tools/leak-test` (`145, 271`) and copyable `wg0.conf` (`166–177`), slowed only by the hybrid Linux+Windows `<pre>` block (`182–195`).
  - *Self-Serve to Support Handoffs:* Footer `/support` (`290`) + `/setup/linux-cli-wireguard` (`272`); adding `Enable-NetAdapterBinding` rollback prevents support tickets from broken local IPv6 setups.
  - *Lifecycle Messaging Alignment:* Consistent `£6.25/mo`, `£74.99/yr`, `3 simultaneous devices plus router`, `14-day money-back guarantee` (`234`), `£1.99 Trial` (`106`), `~723 KB Win` (`25, 109, 259`).
  - *Involuntary Churn Prevention:* N/A on acquisition guide.
- **Responsiveness (`1440/768/390`):** `0px` viewport overflow, `0px` nav overlap. Desktop `11/12 >75ch` (`max: 127ch`); `390px` table overflow (`427px` vs `350px`, `withoutMaskCount: 1`); `2` targets `<24px` (`139, 145`).
- **Privacy / Legal Irony Check:** `G-7D28EEMNXX` disclosed (`86–91` + `privacy.html`); canonical `SWEEPR VPN (UK Sole Trader)` (`94, 279`); zero unconsented ad pixels or founder names.
- **OS / Desktop Edge States:** Linux CLI-only architecture (`protected-registry.json:2511`) needs explicit framing at `152, 234`; `<aside>` (`272`) already links cleanly to `/setup/linux-cli-wireguard`.
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `title`: `57` chars (`<=60` PASS); `meta description`: `116` chars (`<=160` PASS); `#direct-answer`: `52` words (`40–60` PASS); `0` `FAQPage`/`HowTo` JSON-LD (PASS); `og:image`: `og-guides.png` (PASS); `speculationrules` (`297–331`, PASS).
  - **JSON-LD Conflict:** `SoftwareApplication.operatingSystem` (`25`) unconditionally lists `iOS` (pre-launch `#220`/`#240`).
  - **WCAG 2.2 AA:** Contrast passes (`>=5.7:1`); `2` targets `<24×24px` (`139, 145`) violate WCAG 2.5.8 Target Size (Minimum).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — `.lead` Subhead (`line 140`) — Duplicated Opener & Generic Competitor Framing
- **Before (`website/guides/disable-ipv6-leak-windows-linux.html:140`):**
  > `Most VPNs only tunnel IPv4, leaving dual-stack IPv6 traffic completely exposed to your ISP and third-party trackers. SWEEPR VPN secures both IPv4 and IPv6 over native WireGuard.`
- **Round 1 Critique:** Repeats `<meta description>` (`7`) verbatim (B10), opens with a generic `"Most VPNs..."` trope (Pillar A), and lacks direct "you/your" outcome framing (B5, B9).
- **Round 2 Draft & Critique:** *"Your UK broadband probably has dual-stack IPv6 enabled, which can bypass IPv4-only VPN tunnels silently. Fix it in WireGuard with ::/0 routing and an nftables or WFP kill-switch."* -> Stronger, tighten phrasing.
- **Round 3 Critique:** Lead with the user's real risk (ISP prefix leaking out of an IPv4-only tunnel) and specific mechanism (`0.0.0.0/0, ::/0` + kernel kill-switch).
- **A-Grade Final Iterated Rewrite:**
  > `If your broadband runs dual-stack IPv6, an IPv4-only VPN tunnel lets your browser leak your real ISP prefix via AAAA lookups. Lock down both 0.0.0.0/0 and ::/0 with WireGuard policy routing and a firewall kill-switch.`

### Item 2 — `.cta-strip` Copy & Linux Accuracy (`lines 151–156`)
- **Before (`website/guides/disable-ipv6-leak-windows-linux.html:151-156`):**
  > `Verify Dual-Stack IPv6 Tunneling & Kill-Switch Isolation`
  > `SWEEPR VPN's native kernel driver tunnels both 0.0.0.0/0 and ::/0 while blocking stray SLAAC routes via WFP and nftables.`
  > Buttons: `Download Native Client` | `Explore Pro Plans`
- **Round 1 Critique:** Conflates Windows WFP and Linux `nftables` inside `"native kernel driver"` (`Pillar A` truth gap), leads with internal driver terms (`B5`), and uses generic CTAs (`B4`: `"Download Native Client"`, `"Explore Pro Plans"`).
- **Round 2 Draft & Critique:** *"Stop Silent IPv6 Broadband Leaks on Windows & Linux"* / *"SWEEPR's ~723 KB Windows app enforces dual-stack 0.0.0.0/0 and ::/0 via Windows Filtering Platform (WFP), while Linux & routers get ready-to-paste nftables WireGuard .conf profiles."*
- **Round 3 Critique:** Sharpen secondary CTA to a concrete price/plan action and verify ~723 KB Windows accuracy.
- **A-Grade Final Iterated Rewrite:**
  > **Headline:** `Seal Both IPv4 & IPv6 Traffic Inside One WireGuard Tunnel`
  > **Subcopy:** `SWEEPR's ~723 KB Windows client enforces 0.0.0.0/0 and ::/0 via Windows Filtering Platform (WFP), while Linux CLI and routers use standard WireGuard .conf profiles with nftables kill-switch rules.`
  > **CTAs:** `Get Windows Client (~723 KB)` | `Compare Annual Plans (£6.25/mo)`

### Item 3 — Section 1 AI Cliché & Jargon Polish (`line 161`)
- **Before (`website/guides/disable-ipv6-leak-windows-linux.html:161`):**
  > `Modern UK and European broadband lines (BT, Sky, Virgin Media, Hyperoptic, Comcast) provision a native global IPv6 prefix alongside IPv4. Under RFC 8305 (Happy Eyeballs), browsers and OS networking libraries race IPv6 AAAA sockets ahead of IPv4 A connections. When a legacy VPN configuration sets only AllowedIPs = 0.0.0.0/0, your operating system cheerfully routes IPv4 traffic inside the tunnel while sending IPv6 packets straight out through your physical NIC to your ISP's router.`
- **Round 1 Critique:** `"cheerfully routes"` is a textbook AI personification cliché (Pillar A); `"RFC 8305 (Happy Eyeballs)"` and `"AAAA sockets"` need quick plain-language clarity (B3) and shorter sentence length (`>120ch` line).
- **Round 2 Draft & Critique:** Cut `"cheerfully"`, break into crisp sentences, and explain Happy Eyeballs in plain English (`"browsers try IPv6 first because it often connects faster"`).
- **Round 3 Critique:** Preserve BT/Sky/Virgin/Hyperoptic/Comcast technical specificity while cutting fluff.
- **A-Grade Final Iterated Rewrite:**
  > `UK and European broadband lines (BT, Sky, Hyperoptic, Comcast) now assign a public IPv6 prefix alongside IPv4. Under Happy Eyeballs (RFC 8305), your browser races IPv6 (AAAA) connections ahead of IPv4 (A) to load pages faster. If your VPN config only sets AllowedIPs = 0.0.0.0/0, your OS sends IPv4 inside the tunnel while routing IPv6 packets straight out of your physical network card to your ISP router.`

### Item 4 — Truthful OS Matrix Summary & Pricing CTA (`line 234`)
- **Before (`website/guides/disable-ipv6-leak-windows-linux.html:234`):**
  > `SWEEPR VPN handles dual-stack 0.0.0.0/0, ::/0 enforcement automatically across Windows, macOS, Linux, and routers (3 simultaneous devices plus router, starting at £6.25/mo on the £74.99/yr Annual Plan with a 14-day money-back guarantee); review full specs on the pricing breakdown.`
- **Round 1 Critique:** Implies a Linux GUI client (`protected-registry.json:2511`: Linux is CLI `.conf` only), uses semicolon + long parenthetical (`>120ch`), and generic `"the pricing breakdown"` link (`B4`).
- **Round 2 Draft & Critique:** Distinguish desktop apps (Windows ~723 KB, macOS ~7.6 MB) from WireGuard `.conf` exports (Linux CLI & routers), remove semicolon clutter, and write an action-oriented pricing CTA.
- **Round 3 Critique:** Check canonical pricing (`£74.99/yr`, `£6.25/mo`, `3 devices + router`, `14-day money-back guarantee`).
- **A-Grade Final Iterated Rewrite:**
  > `SWEEPR VPN enforces dual-stack 0.0.0.0/0 and ::/0 automatically in the Windows (~723 KB) and macOS (~7.6 MB) apps, and ships standard WireGuard .conf profiles for Linux CLI and routers. Protect 3 devices plus unlimited router clients for £6.25/mo (£74.99/yr Annual Plan, 14-day money-back guarantee). ` `<a href="/pricing">Compare Annual &amp; Router Plans →</a>`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Any edits touching `<title>` (`6`), `<meta description>` (`7`), `H1` (`138`), `#direct-answer` (`141–147`, 52w), `#eeat-author-byline` (`139`), `speculationrules` (`297–331`), or `<aside data-journey-intent>` (`263–275`).
- `[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`25`) unconditionally listing `iOS` (pre-launch).
- `[TRIBUNAL_CANDIDATE: #203]` — Pruning 7 off-topic Smart-TV/gaming links (`244, 245, 248, 249, 250, 251, 255`) and updating anchor `253` in the 16-link Related Guides mesh (`244–259`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Inline or import `.copy-spring-btn`, `.sweepr-pre-wrap`, `.edge-scroll-mask`, and `#mobileInstallHelperSheet` CSS into `website/guides/disable-ipv6-leak-windows-linux.html` (`26–82`) to resolve the dual-SVG `<pre>` copy button bug across both `<pre>` blocks (`166–177`, `182–195`) and the static `#mobileInstallHelperSheet` bug (`nav.js:652`).
2. **[P1 | Effort: Low | Impact: High]** Split the hybrid Linux/Windows `<pre>` (`182–195`) into two separate `<pre>` blocks (Linux `sysctl`/`tcpdump` + Windows PowerShell with `Get-NetAdapter` check & `Enable-NetAdapterBinding` undo note) so one-click copy doesn't paste Linux commands into PowerShell.
3. **[P1 | Effort: Low | Impact: High]** Wrap `<table>` (`198–233`) in `<div class="edge-scroll-mask">` (`390px`: `427px` vs `350px`, `withoutMaskCount: 1`).
4. **[P1 | Effort: Low | Impact: Med]** Add `article p, article li { max-width: 68ch; }` (`53`) to fix `11 / 12` desktop prose blocks `>75ch` (`max: 127ch`) and resize `<24px` tap targets (`139, 145`) to `min-height: 44px`.
5. **[P1 | Effort: Low | Impact: Med]** Qualify `iOS` (pre-launch) and `Linux` (CLI `.conf`) in `SoftwareApplication.operatingSystem` (`25`) `[TRIBUNAL_CANDIDATE: #220 / #240]`, and bump `nav.js?v=e9ff01fc` (`296`) to `?v=91af9eb5`.
6. **[P2 | Effort: Low | Impact: Med]** Apply Phase 3B rewrites (`.lead` `140`, `.cta-strip` `151–156`, `"cheerfully"` removal `161`, OS/pricing truth `234`) and prune unrelated Smart-TV/gaming links (`244, 245, 248, 249, 250, 251, 255`) pending Tribunal `#203`.
