# Page Audit: `setup--asuswrt-merlin-vpn-router`

## 1. Header Metadata
- **Slug:** `setup--asuswrt-merlin-vpn-router`
- **URL Route:** `/setup/asuswrt-merlin-vpn-router`
- **File Path:** `website/setup/asuswrt-merlin-vpn-router.html`
- **Category:** `landing-seo` (`glass-nav/TW` template)
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **C** | B: **C-** | C: **D+** | D: **C-** | E: **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`overflowPx: -15`), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`**, prose max **`105ch`** / median **`93ch`** (**`8 / 12`** prose blocks `>75ch`), `0` genuine contrast failures, `36` tap targets (`12 <24px`, `13 <44px`), table `782/782px`.
  - `768×1024`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`**, prose max `98ch` / median `75ch` (`5/12 >75ch`).
  - `390×844`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`**, prose max `43ch` / median `36ch` (`0 >75ch`, `12 <45ch`), tap targets `33` total (**`12 <24px`**, **`13 <44px`**), **table overflow `398px` vs `292px` parent (`+106px`) without `.edge-scroll-mask`**.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 299` (dark gradient CTA banner): *"Protect Every Living-Room Device Behind ASUSWRT-Merlin"* — could belong to NordVPN, ExpressVPN, or Mullvad; does not mention SWEEPR's unique `10.64.0.1` 65-domain Smart-TV ACR sinkhole or 1-of-3-seat router-unlimited advantage in the banner headline.
  - `line 213` (top snapshot CTA): *"Download Wi-Fi Diagnostic App"* (`-> /download`) — generic cross-sell unrelated to importing `.conf` into Merlin `wgc1`.
- **Proof of Work Gaps:**
  - `lines 228, 241–243` state `750–840 Mbps` (`GT-AX6000 / RT-AX88U Pro`), `740+ Mbps` (`RT-AX86U Pro`), and `460–520 Mbps` (`RT-AX86U`) as bare throughput rates with zero `Pending Capture` caveat (`protected-registry.json:2585`).
  - No actual Merlin `Tools -> Sysinfo` screenshot or `wgc1` `Status -> WireGuard` verification readout.
- **Mechanism Over Adjectives:**
  - Strong technical specificity (`Broadcom BCM4912/BCM4908`, `Flow Cache` `fcctl` vs `Runner`, `wgc1–wgc5`, `VPN Director` rule order `WAN` before `WGC1`, `LAN -> DNSFilter` `Router` mode, `AiMesh` L2 bridging).
- **AI Clichés Detected:**
  - `line 290`: `"receives encrypted routing seamlessly across mesh rooms"` (`"seamlessly"` AI tell).
  - `3` em-dashes (`209, 228, 278`).
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Pre-Launch `iOS` in JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` despite Apple App Store being `PRE-LAUNCH / NOT YET LIVE` (`protected-registry.json:2331-2335`).
  2. **Hardcoded GBP & Missing `rel="nofollow"` in `<aside>` (`line 371`):** `<aside data-journey-intent>` hardcodes `Unlock Router .conf (£74.99/yr) →` without a `data-price="annualStr"` span (`pricing-config.js` handles `209, 217, 278, 301` cleanly, leaving `371` stuck in GBP for USD/EUR/JPY visitors!) and omits `rel="nofollow"` (unlike `216, 308`).
  3. **Stale Asset Hashes (`lines 39–43`):** Loads `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), and `nav.js?v=e9ff01fc` (disk `91af9eb5`).
  4. **`<html lang="en">` vs `og:locale="en_GB"` (`lines 2, 18`):** Minor locale mismatch across `glass-nav/TW` template.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Pass** | `#direct-answer` (`193–199`) immediately gives the exact Merlin path (`VPN -> WireGuard Client (wgc1) -> VPN Director`). |
| B2 | Scannability | **Needs Work** | `1440px` prose hits `105ch` max / `93ch` median (`8/12 >75ch`). Step 2 `<pre>` (`259–265`) is concise, **but** `316–357` dumps 10 related cards including `almalinux-9` and `freebsd-14`. |
| B3 | Plain language for networking jargon | **Needs Work** | `Flow Cache (fcctl)` vs `Runner` (`228`), `192.168.50.108/30` CIDR block (`264`), and `Layer-2 access bridges` (`290`) lack a quick plain-English explanation (e.g., explaining that `.108/30` covers `.108–.111` for 4 static TV/console IPs). |
| B4 | Action-oriented labels | **Needs Work** | `line 213` `"Download Wi-Fi Diagnostic App"` and `line 305` `"Download Desktop Scanner"` push `/download` desktop binaries instead of Merlin `.conf` export (`/order` -> `/dashboard`). |
| B5 | User outcomes over features | **Needs Work** | Hero/lead (`186–191`) focuses well on routing TVs/consoles while keeping work laptops on direct WAN, **but** Section 1 (`226–229`) leads with `Broadcom Runner vs. Flow Cache` internals before stating what it means for 4K TVs/gaming. |
| B6 | Progressive disclosure | **Needs Work** | Three competing CTA boxes (`206–223` snapshot, `298–312` dark banner, `360–375` journey aside) plus 10 related cards (`316–357`) crowd the bottom half. |
| B7 | Helpful microcopy at friction points | **Fail** | `line 252` says `"Import .conf file using your exported SWEEPR London or Amsterdam keypair"` without telling users *where* to export `.conf` (`/dashboard`), what happens to the `192.168.50.108/30` CIDR example if their LAN uses `192.168.1.x`, or 14-day refund / renewal price-lock rules near `/order` (`216, 308, 371`). |
| B8 | Consistent voice / context-adapted tone | **Pass** | Technical, precise ASUSWRT-Merlin vocabulary throughout (`wgc1`, `VPN Director`, `DNSFilter`), aside from `"seamlessly"` (`290`). |
| B9 | Conversational "you/your" framing | **Pass** | Consistent second-person framing (`"your Apple TV"`, `"your Synology NAS"`, `190, 255, 278`). |
| B10 | Eliminate redundancy | **Fail** | Page has **3 full-width CTA boxes** (`206–223`, `298–312`, `360–375`) all repeating `"1 router slot + 2 devices at £6.25/mo (£74.99/yr)"` and linking `/download` + `/order?plan=annual`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - **Fixed `.glass-nav` Overlap:** `style.css:119` (`position: fixed`) collides with `<main class="... py-12">` (`178`), clipping the top badge by **`9px` (`1440`), `13px` (`768`), and `29px` (`390`)**!
  - **Dark Banner Secondary Button Contrast/Polish (`line 308`):** `<a href="/order?plan=annual" class="btn btn-big">Activate Router License →</a>` inside `bg-gradient-to-r from-gray-900 to-gray-800` inherits `style.css:262` light `--bg-subtle` fill instead of a dark-surface outline button (`bg-white/10 text-white border-white/25`).
  - **Unmasked `390px` Table (`lines 231–245`):** Overflows **`398px` vs `292px` (`+106px`)** without `.edge-scroll-mask` in HTML (`nav.js` only adds it when `webdriver === false`).
  - **Centered Hero + 3-Card `<dl>`:** Standard centered hero (`181–192`) + 3 equal `<dl>` cards (`200–204`).
- **Mandatory "What to Delete / Cut" List:**
  - **Delete Dark Gradient CTA Banner (`lines 298–312`):** Completely redundant with the top Snapshot Card (`206–223`) and `<aside data-journey-intent>` (`360–375`); deleting it removes 15 lines, fixes the light-slab `.btn.btn-big` visual clash (`308`), and eliminates `"Download Desktop Scanner"` (`305`) duplication.
  - **Cut `6` Off-Topic Related Cards (`lines 316–357`, `10` -> `4` cards):** Remove `linux-cli` (`321`), `steam-deck` (`329`), `virgin-media` (`333`), `whats-on-my-wifi` (`341`), `almalinux-9` (`349`), `freebsd-14` (`353`); keep 4 relevant router/TV links (`gl-inet`, `pfsense-opnsense`, `raspberry-pi`, `tools/smart-tv-tracking-check`).
  - **Delete `"seamlessly"` (`line 290`):** Replace `"receives encrypted routing seamlessly"` with `"routes through wgc1 automatically"`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Needs Work** | `9/13/29px` fixed `.glass-nav` clips the top `"2026 WireGuard Setup Guide"` pill (`182`), and `.btn.btn-big` (`308`) sits as a flat light button on dark slate. |
| Perception | 2 | Common Region | **Pass** | Clean white `rounded-2xl` cards (`206, 225, 249, 269, 282`) clearly separate each section. |
| Perception | 3 | Proximity | **Pass** | Card gaps (`mb-10`) cleanly exceed internal paragraph spacing (`mb-3`). |
| Perception | 4 | Prägnanz | **Needs Work** | Three separate CTA containers (`206, 298, 360`) + 10 related cards (`316–357`) add unnecessary structural weight. |
| Perception | 5 | Similarity | **Needs Work** | Primary `.btn-go` alternates between `/download` (`212, 304`) and `/order` (`371`), breaking predictable primary-action semantics. |
| Perception | 6 | Uniform Connectedness | **Pass** | Numbered `<ol>` (`251–256`) and `#direct-answer` border (`193`) bind sequential steps. |
| Perception | 7 | Von Restorff Effect | **Needs Work** | Three `.btn-go` primary emerald buttons (`212, 304, 371`) across the page compete instead of one clear primary conversion focal point. |
| Memory/Dec | 8 | Choice Overload | **Needs Work** | `10` related cards (`316–357`) + `3` CTA boxes (`206, 298, 360`) offer too many competing exits. |
| Memory/Dec | 9 | Chunking | **Pass** | 3-step numbered structure (`225, 249, 269`) and policy table example (`259–265`) chunk cleanly. |
| Memory/Dec | 10 | Cognitive Bias | **Needs Work** | Unverified `750–840 Mbps` (`241–243`) omits `Pending Capture` disclosure (`protected-registry.json:2585`). |
| Memory/Dec | 11 | Cognitive Load | **Needs Work** | `192.168.50.108/30` CIDR notation (`264`) and `Flow Cache`/`Runner` (`228`) assume networking expertise without a 1-line gloss. |
| Memory/Dec | 12 | Flow | **Needs Work** | Snapshot (`213`) and banner (`305`) send router owners to `/download` (Windows `.exe`) before they have exported `.conf` keys from `/dashboard`. |
| Memory/Dec | 13 | Goal-Gradient Effect | **Needs Work** | Missing `"Step X of 3"` progress cues and prerequisite (`Export .conf from Portal`) check. |
| Memory/Dec | 14 | Hick's Law | **Needs Work** | Snapshot (`212–221`) offers 3 different links (`/download`, `/order`, `/tools/isp-throttling-test`); related grid offers 10 more (`316–357`). |
| Memory/Dec | 15 | Mental Model | **Needs Work** | Router buyers expect `"Export Merlin .conf"` (`dashboard`), not `"Download Wi-Fi Diagnostic App"` (`213`). |
| Memory/Dec | 16 | Miller's Law | **Needs Work** | `10` related cards (`316–357`) exceed `5–7` chunk limit. |
| Memory/Dec | 17 | Peak-End Rule | **Pass** | Ends with `<aside data-journey-intent="router_provisioning">` (`360–375`) matching Merlin policy routing + IPv6 leak check. |
| Memory/Dec | 18 | Selective Attention | **Needs Work** | Top `29px` nav clip on mobile (`390px`) distracts right at first paint. |
| Memory/Dec | 19 | Serial Position Effect | **Needs Work** | First primary button (`212`) is desktop app download; actual `.conf` plan unlock sits at the end (`371`). |
| Memory/Dec | 20 | Working Memory | **Needs Work** | Users must remember which ASUS subnet their router uses (`192.168.50.x` vs `192.168.1.x`) when adapting `260–264`. |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | Numbered workflow (`1.` Hardware accel -> `2.` wgc1/Director -> `3.` DNSFilter verification). |
| System | 22 | Doherty Threshold | **Pass** | Zero render-blocking JS; `speculationrules` (`397–431`) prefetches `/pricing` and tools. |
| System | 23 | Fitts's Law | **Fail** | `390px`: **`12 <24px`**, **`13 <44px`** (byline, inline leak-test link `219`, footer links); table (`231`) overflows `+106px` horizontally. |
| System | 24 | Jakob's Law | **Needs Work** | Fixed navbar overlaps page top (`9/13/29px`), and secondary CTA (`308`) looks like a light button on a dark banner. |
| System | 25 | Occam's Razor | **Needs Work** | Dark banner (`298–312`) and 6 off-topic related cards (`316–357`) add redundant chrome. |
| System | 26 | Paradox of Active User | **Needs Work** | Users jumping to Step 2 (`252`) hit `"Import .conf file using your exported SWEEPR... keypair"` without a link to `/order` or `/dashboard`. |
| System | 27 | Pareto Principle | **Needs Work** | Gives prime above-the-fold button (`212`) to Windows desktop app instead of Merlin `.conf` export. |
| System | 28 | Parkinson's Law | **Pass** | Explicitly sets `2 Minutes` expectation in badge (`183`) and meta (`8`). |
| System | 29 | Postel's Law | **Pass** | Explains both `192.168.50.0/24` and `/32` exemptions (`260–264, 286`) plus PPPoE `1412` vs DOCSIS `1420` (`202, 272`). |
| System | 30 | Tesler's Law | **Needs Work** | `<aside>` (`371`) hardcodes `£74.99/yr` without `data-price`, breaking automatic 7-currency localization from `pricing-config.js`. |
| Interaction | 31 | Information Scent | **Needs Work** | `"Download Wi-Fi Diagnostic App"` (`213`) and `"Download Desktop Scanner"` (`305`) send router admins off-scent to `/download`. |
| Interaction | 32 | Visibility of System Status | **Pass** | Explains `Tools -> Sysinfo` HW accel check (`242`) and `/tools/leak-test` verification (`275`). |
| Interaction | 33 | Error Prevention | **Needs Work** | Good `Kill Switch` note (`265`) and `DNSFilter -> Router` warning (`272`), **but** lacks a warning to check the router's actual LAN IP (`192.168.50.x` vs `192.168.1.x`) before applying `/30` CIDR rule (`264`) and omits `Pending Capture` note (`241–243`). |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | High motivation for Merlin owners, but missing `.conf` export link in Step 2 (`252`) and hardcoded GBP in `<aside>` (`371`) dampen prompt action. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery -> Signup/Checkout:* Solid SEO capture, **but** snapshot (`212`) and dark banner (`304`) push `/download` before `/order`, delaying router `.conf` purchase.
  - *Onboarding -> Habit:* Strong Merlin-specific depth (`wgc1`, `VPN Director`, `DNSFilter`, `AiMesh`).
- **4 SaaS Concepts:**
  1. *Time to Value:* Fast `2-minute` path once `.conf` is in hand, slowed if user gets sidetracked into `/download`.
  2. *Self-Serve to Support Handoffs:* FAQ covers rule precedence & `Flow Cache` (`285–295`), footer links `/support` (`391`).
  3. *Lifecycle Messaging Alignment:* `pricing-config.js` updates `209, 217, 278, 301`, **but `line 371` (`£74.99/yr`) is hardcoded** and misses multi-currency sync.
  4. *Involuntary Churn Prevention:* Mentions 14-day guarantee in JSON-LD (`33`), **not** visible in body CTA microcopy (`217, 371`).
- **Responsiveness (`1440 / 768 / 390`):**
  - **Fixed `.glass-nav` overlap:** `9px` (`1440`), `13px` (`768`), `29px` (`390`).
  - **Mobile table overflow (`390px`):** `398px` vs `292px` (`+106px`) without `.edge-scroll-mask` in static HTML (`230`).
  - **Desktop prose length:** `8/12` blocks `>75ch` (`105ch` max, `93ch` med).
  - **Tap targets (`390px`):** `12 <24px`, `13 <44px`.
- **Privacy / Legal Irony Check:**
  - Footer (`380–394`) includes `/privacy`, `/terms`, `/support`, and `SWEEPR VPN (UK Sole Trader)`, **but omits `/warrant-canary`** (only linked in byline `188`). GA4 disclosed in `/privacy`.
- **VPN & OS Edge States:**
  - Desktop/mobile OS users browsing for their ASUS router get desktop-app `/download` buttons (`212, 304`) which `nav.js:628` rewrites to `.exe`/`.dmg`/Play Store/iOS `.mobileconfig` — distracting from router `.conf` setup.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `56c` (`<=60` pass), `<meta>` `149c` (`<=160` pass), `#direct-answer` `49` words (`40–60` pass), `0` `FAQPage`/`HowTo`, `speculationrules` present (`397–431`).
  - **Fixes needed:** Remove `iOS` from JSON-LD (`33`), bump stale `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`, add `rel="nofollow"` to `line 371`, fix `lang="en-GB"` (`2`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `#direct-answer` GEO Summary (`line 195`)
- **Before (`line 195`):** `"Upload your SWEEPR profile inside ASUSWRT-Merlin under VPN, WireGuard Client (wgc1), then map living-room devices in VPN Director such as 192.168.50.x/32 to WGC1. Hardware-assisted Broadcom Flow Cache on RT-AX86U and GT-AX6000 routers sustains high speeds while exempting NAS boxes and work laptops directly out WAN with 10.64.0.1 DNS enabled."` (`49` words)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace placeholder `"192.168.50.x/32"` with valid CIDR syntax (`192.168.50.0/24` or `/32` per device) and mention `DNSFilter -> Router` so hardcoded Smart-TV DNS can't bypass `10.64.0.1`.
  - *Round 2 (Critique):* Verified `43` words (`40–60` CI gate) and distinct 5-grams from sibling pages.
  - *Round 3 (Refine):* Tightened active verbs (`Upload`, `assign`, `exempting`) and cleared `Broadcom Flow Cache` outcome.
- **A-Grade Final Iterated Rewrite (`43` words):**
  `"Upload a SWEEPR .conf file into ASUSWRT-Merlin under VPN, WireGuard Client (wgc1), then assign TVs or consoles to WGC1 inside VPN Director while exempting work laptops to WAN. Broadcom Flow Cache accelerates local LAN NAT, and DNSFilter Router mode locks devices onto 10.64.0.1."`

### Item 2: Snapshot Card & Primary CTA (`lines 207–222`) + `line 290` AI Cliché
- **Before (`lines 207–218`):** `"ASUSWRT-Merlin WGC1 & VPN Director Snapshot ... Pair your router tunnel with workstation clients via £6.25/mo annual billing. [Download Wi-Fi Diagnostic App] [Annual Router Bundle (£74.99) →]"` | `line 290`: `"...receives encrypted routing seamlessly across mesh rooms."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Flip primary CTA from `/download` (`Download Wi-Fi Diagnostic App`) to `/order?plan=annual` (`Export Merlin .conf Keys`), putting `Download Desktop Scanner` as optional text/secondary link only if user wants Windows/Mac LAN discovery.
  - *Round 2 (Critique):* Add B7 microcopy clarifying `1 router slot + 2 direct seats (unlimited TVs/consoles behind wgc1)`, `14-day refund`, and `0% renewal hike`; cut `"seamlessly"` at `290`.
  - *Round 3 (Refine):* Verified `data-price` attributes stay intact for `pricing-config.js` currency switching.
- **A-Grade Final Iterated Rewrite:**
  - *Snapshot (`207–222`):* Headline: `"Export Your Merlin wgc1 Config (1 Slot Covers Unlimited LAN Devices)"` | Body: `"Reserve 1 of your 3 SWEEPR seats for ASUSWRT-Merlin's wgc1 interface to shield every TV and console via VPN Director, keeping 2 seats free for laptops—backed by a 14-day money-back guarantee and 0% renewal hikes."` | Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Export Merlin .conf (<span data-price=\"annualStr\">£74.99</span>/yr) →"` | Secondary CTA (`/tools/isp-throttling-test`): `"Check WAN vs. WGC1 Latency"`
  - *`line 290` FAQ fix:* `"Yes. AiMesh satellites act as Layer-2 bridges back to your main Merlin router, so any client IP matched by VPN Director routes through wgc1 automatically across mesh rooms."`

### Item 3: Step 2 CIDR & Portal B7 Microcopy + `<aside>` Currency Fix (`lines 252, 264, 371`)
- **Before:** `line 252` (`"using your exported SWEEPR London or Amsterdam keypair"` — no link); `line 264` (`192.168.50.108/30` unexplained); `line 371` (`"Unlock Router .conf (£74.99/yr) →"` hardcoded GBP).
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add explicit `/dashboard` portal link (`252`), explain `/30` (`192.168.50.108–.111` 4-IP block) and remind users to match their router's LAN subnet (`264`), and wrap `371` price in `data-price="annualStr"` + `rel="nofollow"`.
  - *Round 2 (Critique):* Confirm concise 1-line B3/B7 scannability.
  - *Round 3 (Refine):* Finalized.
- **A-Grade Final Iterated Rewrite:**
  - *Step 2 B7 Note (`after 256`):* `"Need your .conf file first? Export UK/EU/US/APAC peer configs inside your SWEEPR Dashboard after checkout. Replace 192.168.50.x below with your router's LAN subnet; 192.168.50.108/30 targets four consecutive static IPs (.108–.111)."`
  - *`<aside>` CTA (`371`):* `<a rel="nofollow" href="/order?plan=annual" class="..."><span>Unlock Router .conf (<span data-price="annualStr">£74.99</span>/yr) →</span></a>`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` while native iOS App Store build is pre-launch (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `lines 228, 241–243` present `750–840 / 740+ / 460–520 Mbps` without `Pending Capture` caveat (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `#direct-answer` at 40–60 words (`43`w rewrite), `<title>` `<=60c`, `<meta>` `<=160c`, `0` `FAQPage`/`HowTo`, `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P0] Fix `.glass-nav` Fixed Overlap (`9/13/29px`) & `390px` Table Overflow (`+106px`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/style.css:119` or `website/setup/asuswrt-merlin-vpn-router.html:178,230`
   - *Fix:* Add `pt-24 md:pt-28` on `<main>` (`178`) or revert `.glass-nav` to `sticky` (`style.css:119`) so the navbar never clips `<article>`; wrap `table` (`231`) parent `<div class="overflow-x-auto edge-scroll-mask mt-4">` (`230`).
2. **[P0] Remove Pre-Launch `iOS` from JSON-LD & Fix Hardcoded `<aside>` GBP (`line 371`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/asuswrt-merlin-vpn-router.html:33,39-43,371`
   - *Fix:* Remove `iOS` from `operatingSystem` (`33`), wrap `£74.99` at `371` in `<span data-price="annualStr">£74.99</span>` with `rel="nofollow"`, and bump asset hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`).
3. **[P1] Add `Pending Capture` Caveat to Merlin Speed Table & Remove `"seamlessly"`** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/asuswrt-merlin-vpn-router.html:236,241-243,290`
   - *Fix:* Add `Pending Capture` chipset-ceiling note under `246` (modeled on `gl-inet-travel-router.html:286`) and replace `"seamlessly"` (`290`) with `"automatically"`.
4. **[P1] Realign Snapshot Primary CTA to `.conf` Export + Add B7 Portal/CIDR Microcopy** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/asuswrt-merlin-vpn-router.html:206-223,252,264`
   - *Fix:* Make `/order?plan=annual` (`Export Merlin .conf`) the primary `.btn-go` in the snapshot card (`212–218`) with 14-day refund + 3-seat/unlimited-router copy, and add Step 2 portal/CIDR microcopy.
5. **[P2] Delete Redundant Dark Banner (`298–312`), Trim Related Grid to 4, & Cap Prose at `68ch`** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/asuswrt-merlin-vpn-router.html:298-312,316-357,383-393`
   - *Fix:* Remove duplicate dark banner (`298–312`), trim `316–357` from 10 to 4 router/TV cards, cap `<article> p` at `max-w-[68ch]`, fix `<html lang="en-GB">`, and add `/warrant-canary` to footer.
