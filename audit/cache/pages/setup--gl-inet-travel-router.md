# Page Audit: `setup--gl-inet-travel-router`

## 1. Header Metadata
- **Slug:** `setup--gl-inet-travel-router`
- **URL Route:** `/setup/gl-inet-travel-router`
- **File Path:** `website/setup/gl-inet-travel-router.html`
- **Category:** `landing-seo` (`glass-nav/TW` template — **Cluster Proof-of-Work Exemplar**)
- **Overall Grade:** **C+**
- **Pillar Grades:** A: **B+** | B: **C** | C: **C-** | D: **C-** | E: **C+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`overflowPx: -15`), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`**, prose max **`103ch`** / median **`87ch`** (**`12 / 17`** prose blocks `>75ch`), `0` genuine contrast failures, `36` tap targets (`12 <24px`, `13 <44px`), table `782/782px`.
  - `768×1024`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`**, prose max `90ch` / median `77ch` (`10/17 >75ch`).
  - `390×844`: Horizontal overflow `0px`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`**, prose max `45ch` / median `39ch` (`0 >75ch`, `16 <45ch`), tap targets `33` total (**`11 <24px`**, **`13 <44px`**), **table overflow `305px` vs `292px` parent (`+13px`) without `.edge-scroll-mask`**.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 195` (`#direct-answer`): Opens with `"GL-MT3000 WireGuard speed optimization lets you run an encrypted 10 Gbps SWEEPR router tunnel..."` — awkward SEO keyword-stuffed opening clause before answering how to configure a GL.iNet travel router on hotel Wi-Fi.
  - `line 213` (`"Grab Desktop Wi-Fi Companion"`) & `line 348` (`"Get Companion App"`): Both primary `.btn-go` buttons point to `/download` instead of router `.conf` export, even though travel-router buyers are specifically trying to *avoid* installing VPN apps on every hotel device (`line 209`!).
- **Proof of Work (Benchmark Exemplar):**
  - **Strongest Proof of Work in `/setup/*`:** Only page with real `.webp` screenshots (`lines 290–313`: `desktop-home-light.webp` & `tool-leak-test.webp` with `aspect-ratio` containers and honest caption caveats on browser JS IPv6 limits) AND explicit `Honest Hardware & Benchmark Caveats` (`line 286`), disclosing chipset ceilings vs `iperf3`, real 8-POP RTTs (`2026-11-25T15:15:42Z` snapshot), no physical `192.168.8.1` GL-MT3000 photo yet, 3 seats + unlimited router, no port forwarding, and pre-launch iOS!
- **Mechanism Over Adjectives:**
  - Rich, accurate mechanisms (`192.168.8.1` admin UI, `Repeater` mode, disabling `Block Non-VPN Traffic` for captive portal clearance, smartphone MAC cloning without `Private Wi-Fi Address`, physical slide switch binding, `MTU = 1380` + `UDP 443`, `AdGuard Home` -> `10.64.0.1` leak prevention).
- **AI Clichés Detected:**
  - `5` em-dashes (`209, 241, 286, 337, 405`).
  - Zero hype words (`delve`, `seamless`, `game-changer`, `supercharge`), **but** `line 403–412` contains two bolted-on dark `#enriched-*` SEO blocks (`#enriched-gl-inet-nordvpn-wireguard-setup` & `#enriched-gl-inet-wireguard-setup`) that read like post-hoc keyword injection.
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Pre-Launch `iOS` in JSON-LD (`line 33`):** `line 286` honestly states `"native iOS App Store client pre-launch"`, **but** `line 33` JSON-LD `SoftwareApplication.operatingSystem` still lists `iOS` (`protected-registry.json:2331-2335`).
  2. **Hardcoded GBP & Missing `rel="nofollow"` in `<aside>` (`line 425`):** `<aside>` CTA hardcodes `Start Travel Trial (£1.99) →` without `data-price="introStr"` (leaving USD/EUR/JPY visitors seeing `£1.99`!) and omits `rel="nofollow"` (unlike `216, 351`).
  3. **Title Length Zero Headroom (`line 7`):** `GL-MT3000 WireGuard Speed & Travel Router Setup | SWEEPR VPN` is **exactly `60` characters** (at the hard `<=60` CI limit).
  4. **Related Card Fact Drift (`line 366`):** Links to `/setup/pfsense-opnsense-router` with `"OPNsense os-wireguard deployment"` (accurate for OPNsense, good, unlike `pfsense`'s own page).
  5. **Stale Asset Hashes (`lines 39–43`):** Loads `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), and `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Needs Work** | `#direct-answer` (`195`) opens with awkward SEO keyword phrase `"GL-MT3000 WireGuard speed optimization lets you run..."` instead of front-loading the hotel Repeater + captive portal workflow. |
| B2 | Scannability | **Needs Work** | `1440px` prose hits `103ch` max / `87ch` median (`12/17 >75ch`). `line 286` `Honest Hardware & Benchmark Caveats` is a **180-word dense wall of text** that would be 3× easier to scan as 4 concise bullets. |
| B3 | Plain language for networking jargon | **Pass** | Explains *why* captive portals fail when WireGuard is on (`228, 329`), why `MTU = 1380` helps (`258`), and what `AdGuard Home` upstream DNS (`333`) avoids. |
| B4 | Action-oriented labels | **Needs Work** | `line 213` `"Grab Desktop Wi-Fi Companion"` and `line 348` `"Get Companion App"` route to `/download` instead of router `.conf` generation (`/order` -> `/dashboard`). |
| B5 | User outcomes over features | **Pass** | `209` clearly frames the core travel outcome (*shield every hotel laptop, iPad, and Fire TV behind one SSID without installing apps on each device*). |
| B6 | Progressive disclosure | **Fail** | **6 stacked conversion/CTA & promo blocks** (`206` snapshot, `315` pricing prose, `341` dark banner, `359` 10-card grid, `403–412` two dark `#enriched-*` boxes, `414` journey aside) bloat the page to `487` lines. |
| B7 | Helpful microcopy at friction points | **Needs Work** | Great captive-portal & `Private Wi-Fi Address` warning (`233`), **but** missing microcopy before `<pre>` (`245`) on where `<TRAVEL_ROUTER_PRIVATE_KEY>` is generated (`/dashboard`), and `<aside>` (`425`) omits the `£12.49/mo` renewal rate + 14-day refund terms on `"Start Travel Trial (£1.99)"`! |
| B8 | Consistent voice / context-adapted tone | **Pass** | Practical, transparent engineering voice (`231–235, 286`). |
| B9 | Conversational "you/your" framing | **Pass** | Clear direct address (`"your hotel room"`, `"your phone's MAC address"`, `209, 233`). |
| B10 | Eliminate redundancy | **Fail** | Dark banner (`341–355`) duplicates snapshot (`206–223`) and `<aside>` (`414–429`); `#enriched-gl-inet-nordvpn-wireguard-setup` (`403–408`) repeats `<pre>` (`245–255`) MTU `1380/1420` notes (`258`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - Real `.webp` screenshots (`290–313`) with `aspect-ratio` containers (`0` CLS) elevate visual authenticity far above sibling `/setup/*` pages.
  - **Visual Whiplash (`lines 403–412`):** Two dark `rgba(15,23,42,0.88)` `#enriched-*` sections sit *between* the light Related Guides grid (`357–401`) and the light emerald `<aside>` (`414–429`), creating jarring light -> dark -> light -> dark -> light contrast flips.
  - **Fixed `.glass-nav` Overlap:** `9px` (`1440`), `13px` (`768`), `29px` (`390`).
  - **Unmasked `390px` Table (`267–284`):** Overflows **`305px` vs `292px` (`+13px`)** without `.edge-scroll-mask`.
  - **Dark Banner `.btn.btn-big` (`351`):** Renders as flat light slab on dark gradient (`style.css:262`).
- **Mandatory "What to Delete / Cut" List:**
  - **Delete `#enriched-gl-inet-nordvpn-wireguard-setup` (`403–408`) & `#enriched-gl-inet-wireguard-setup` (`409–412`):** Removes jarring dark-on-light visual whiplash and redundant `MTU = 1380/1420` `<pre>` (`406`); fold the 1-sentence permanent `wg0.conf` export benefit into Snapshot (`209`) or Step 2 (`241`).
  - **Delete Dark Gradient CTA Banner (`lines 341–355`):** Eliminates 1 of 6 competing conversion boxes and removes the flat light `.btn.btn-big` (`351`) + irrelevant `"Get Companion App"` (`348`).
  - **Cut `6` Off-Topic Related Cards (`lines 359–400`, `10` -> `4` cards):** Remove `virgin-media`, `almalinux-9`, `freebsd-14`, `raspberry-pi`, `pfsense-opnsense`, `windows-11` (or keep 4 travel/portable cards: `steam-deck`, `linux-cli`, `tools/smart-tv-tracking-check`, `tools/whats-on-my-wifi`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Needs Work** | Clean `.webp` proofs (`296–311`) marred by `9/13/29px` fixed nav clip and jarring dark `#enriched-*` blocks (`403–412`) sandwiched in light page. |
| Perception | 2 | Common Region | **Pass** | Distinct white `rounded-2xl` cards, amber caveat box (`285`), and screenshot figures (`296, 304`). |
| Perception | 3 | Proximity | **Pass** | Good vertical spacing (`mb-10`) between steps and cards. |
| Perception | 4 | Prägnanz | **Needs Work** | `487` lines with 6 CTA/promo blocks (`206, 315, 341, 359, 403, 414`) feels over-stacked. |
| Perception | 5 | Similarity | **Needs Work** | Primary `.btn-go` points to `/download` (`212, 347`) vs `/order` (`425`), and `#enriched-*` breaks the light card visual language (`403–412`). |
| Perception | 6 | Uniform Connectedness | **Pass** | Numbered sections (`1.`–`4.`) + `aspect-ratio` figure frames (`296–311`) hold structure cleanly. |
| Perception | 7 | Von Restorff Effect | **Needs Work** | Three `.btn-go` buttons (`212, 347, 425`) + two dark `#enriched-*` boxes (`403, 409`) compete for attention. |
| Memory/Dec | 8 | Choice Overload | **Needs Work** | 10 related cards (`359–400`) + 3 separate CTA boxes (`206, 341, 414`) overwhelm post-read choices. |
| Memory/Dec | 9 | Chunking | **Needs Work** | `line 286` caveat paragraph is `~180` words of unchunked dense prose (8 RTTs + caveats + limits in one `<div class="... text-xs">`). |
| Memory/Dec | 10 | Cognitive Bias | **Pass** | `line 286` & `line 309` turn extreme radical transparency (explicitly stating no physical `192.168.8.1` screenshot yet & browser JS IPv6 limits) into a major trust asset! |
| Memory/Dec | 11 | Cognitive Load | **Needs Work** | `12/17` prose blocks exceed `75ch` (`103ch` max), plus dense `180`-word caveat block (`286`). |
| Memory/Dec | 12 | Flow | **Needs Work** | Snapshot (`213`) and dark banner (`348`) route travelers to `/download` instead of portal `.conf` export (`/order?plan=monthly&offer=intro` or `annual`). |
| Memory/Dec | 13 | Goal-Gradient Effect | **Pass** | Clear 4-step numbered walkthrough (`1.` Captive Portal -> `2.` Toggle & MTU -> `3.` Speed Matrix -> `4.` Leak Check). |
| Memory/Dec | 14 | Hick's Law | **Needs Work** | 10 related cards (`359–400`) + 6 CTA/promo blocks (`206–429`). |
| Memory/Dec | 15 | Mental Model | **Needs Work** | Travel router owners want `.conf` download + hotel captive-portal sequence, not `"Grab Desktop Wi-Fi Companion"` (`213`). |
| Memory/Dec | 16 | Miller's Law | **Needs Work** | 10 related cards (`359–400`) and 8 inline RTTs (`286`) exceed working chunk limit when unformatted. |
| Memory/Dec | 17 | Peak-End Rule | **Needs Work** | Bolted-on `#enriched-*` sections (`403–412`) create a messy visual valley right before `<aside>` (`414`). |
| Memory/Dec | 18 | Selective Attention | **Needs Work** | `29px` mobile nav clip (`390px`) and dark `#enriched-*` contrast (`403–412`) pull focus away from `<aside>` (`414`). |
| Memory/Dec | 19 | Serial Position Effect | **Needs Work** | Top primary button (`212`) is desktop companion; actual travel-router trial/keys CTA (`425`) sits at line `425`. |
| Memory/Dec | 20 | Working Memory | **Pass** | Clear inline step-by-step instructions (`Disable Block Non-VPN Traffic -> Authenticate -> Flip Toggle -> Re-enable`, `231–234`). |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | Captive portal -> physical toggle -> leak check creates natural completion loop. |
| System | 22 | Doherty Threshold | **Pass** | Fast static HTML; lazy-loaded `.webp` screenshots with fixed `aspect-ratio` (`297, 305`). |
| System | 23 | Fitts's Law | **Fail** | `390px`: `11 <24px`, `13 <44px`; table (`268`) overflows `+13px` (`305 vs 292px`) without `.edge-scroll-mask`. |
| System | 24 | Jakob's Law | **Needs Work** | Fixed `.glass-nav` clips top (`9/13/29px`); dark `#enriched-*` blocks (`403–412`) appear below Related Guides. |
| System | 25 | Occam's Razor | **Fail** | Two `#enriched-*` blocks (`403–412`), dark banner (`341–355`), and 6 unrelated cards (`359–400`) add pure bloat. |
| System | 26 | Paradox of Active User | **Needs Work** | Users jumping straight to `<pre>` (`245–255`) see `<TRAVEL_ROUTER_PRIVATE_KEY>` without a direct link to `/order` or `/dashboard`. |
| System | 27 | Pareto Principle | **Pass** | Gives prime Section 1 & 2 spots to the #1 travel router failure mode (captive portals + `MTU 1380` + `UDP 443`). |
| System | 28 | Parkinson's Law | **Pass** | States `45 Seconds` (`183`) and `Under 60 Seconds` (`421`). |
| System | 29 | Postel's Law | **Pass** | Handles hotel captive portals, MAC cloning, home `1420` vs PPPoE `1412` vs hotel `1380`, and `UDP 443` fallback (`233, 258`). |
| System | 30 | Tesler's Law | **Needs Work** | `<aside>` (`425`) hardcodes `£1.99` without `data-price="introStr"`, breaking `pricing-config.js` currency switching. |
| Interaction | 31 | Information Scent | **Needs Work** | `"Grab Desktop Wi-Fi Companion"` (`213`) & `"Get Companion App"` (`348`) conflict with router-first intent. |
| Interaction | 32 | Visibility of System Status | **Pass** | Hardware toggle feedback (`241`) + `/tools/leak-test` screenshot (`306`) show concrete verification states. |
| Interaction | 33 | Error Prevention | **Pass** | Explicitly instructs disabling `Block Non-VPN Traffic` *before* hotel login (`231`), disabling iPhone `Private Wi-Fi Address` before MAC clone (`233`), and routing `AdGuard Home` to `10.64.0.1` (`333`). |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | High motivation and clear trigger (`£1.99` trial at `425`), but missing `£12.49/mo` renewal disclosure (`425`) and `/download` detour (`213`) create friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery -> Signup/Checkout:* `<aside>` (`425`) cleanly offers the `/order?plan=monthly&offer=intro` (`£1.99` travel trial) path for short-trip buyers, alongside `/order?plan=annual` (`216`) for frequent travelers — great lifecycle fit, marred only by `/download` primary CTAs (`212, 347`).
- **4 SaaS Concepts:**
  1. *Time to Value:* Fast (`45 seconds` once `.conf` is exported), could be even faster with a direct portal link right above `<pre>` (`245`).
  2. *Self-Serve to Support Handoffs:* Captive portal & AdGuard Home FAQs (`326–339`) preempt top support tickets.
  3. *Lifecycle Messaging Alignment:* **`line 425` offers `"Start Travel Trial (£1.99)"` without disclosing the `£12.49/mo` standard renewal rate** (required by UK consumer transparency & B7) and lacks `data-price="introStr"`.
  4. *Involuntary Churn Prevention:* Missing 14-day money-back & 1-click cancellation reassurance in `<aside>` (`414–429`).
- **Responsiveness (`1440 / 768 / 390`):**
  - `.glass-nav` overlap `9/13/29px`; `390px` table overflow `305px` vs `292px` (`+13px`) without `.edge-scroll-mask`; `12/17` prose blocks `>75ch` (`103ch` max); `11 <24px`, `13 <44px` tap targets at `390px`.
- **Privacy / Legal Irony Check:**
  - Strongest honesty on `/setup/*` (`line 286` explicit caveats + `309` browser JS limitation). Still lists `iOS` in JSON-LD (`33`) and omits `/warrant-canary` from footer (`437–447`).
- **VPN & OS Edge States:**
  - Smartphone users in a hotel configuring their GL.iNet router who tap `Grab Desktop Wi-Fi Companion` (`212`) get bounced by `nav.js:614,616` to Google Play or iOS `.mobileconfig` instead of router `.conf` generation.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `60c` (at exact `<=60` limit), `<meta>` `146c` (`<=160` pass), `#direct-answer` `50` words (`40–60` pass), `0` `FAQPage`/`HowTo`, `speculationrules` present (`451–485`), real `aspect-ratio` prevents CLS on `.webp` images (`297, 305`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `#direct-answer` GEO Summary (`line 195`)
- **Before (`line 195`):** `"GL-MT3000 WireGuard speed optimization lets you run an encrypted 10 Gbps SWEEPR router tunnel without MTU fragmentation across hotel Wi-Fi or fiber. Switch your GL.iNet Beryl AX or Slate AX into Repeater Wi-Fi mode, clone your phone's MAC address if a captive portal requires login, and set MTU = 1380."` (`50` words)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut unnatural SEO lead-in (`"GL-MT3000 WireGuard speed optimization lets you..."`) and front-load the critical sequence: Repeater mode with WireGuard OFF first -> captive portal / MAC clone -> upload SWEEPR `.conf` at `MTU 1380` -> flip hardware kill-switch.
  - *Round 2 (Critique):* Verified `45` words (`40–60` CI gate) and distinct 5-grams.
  - *Round 3 (Refine):* Kept `GL.iNet Beryl AX`, `Slate AX`, `MTU 1380`, and `Repeater` cleanly in natural prose.
- **A-Grade Final Iterated Rewrite (`45` words):**
  `"Connect your GL.iNet Beryl AX or Slate AX to hotel Wi-Fi in Repeater mode with WireGuard off first so the captive splash portal loads. Clone your phone's MAC if blocked, then upload your SWEEPR .conf at MTU 1380 and flip the physical kill-switch toggle on."`

### Item 2: Snapshot Card & `<aside>` Trial Transparency (`lines 207–222`, `421–427`)
- **Before:** Snapshot CTA (`213`): `"Grab Desktop Wi-Fi Companion"` (`-> /download`); `<aside>` (`425`): `"Start Travel Trial (£1.99) →"` (no `data-price`, no renewal/refund disclosure).
- **Rounds (1–3):**
  - *Round 1 (Draft):* Change Snapshot primary CTA to `"Export Travel .conf (<span data-price=\"annualStr\">£74.99</span>/yr) →"` (`/order?plan=annual` `rel="nofollow"`), keeping `30s Wi-Fi Scanner` secondary or optional.
  - *Round 2 (Critique):* On `<aside>` (`422–425`), add explicit B7 pricing transparency (`£1.99 first month, renews at £12.49/mo unless canceled in 1 click; 14-day refund`) with `data-price` spans + `rel="nofollow"`.
  - *Round 3 (Refine):* Tightened for mobile scannability.
- **A-Grade Final Iterated Rewrite:**
  - *Snapshot (`212–218`):* Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Export Travel .conf (<span data-price=\"annualStr\">£74.99</span>/yr) →"` | Secondary CTA (`/order?plan=monthly&offer=intro` `rel="nofollow"`): `"Try 1 Month (<span data-price=\"introStr\">£1.99</span>)"`
  - *Journey Card (`421–427`):* Headline: `"Export a Hotel-Ready GL.iNet .conf Profile"` | Body: `"Shield every laptop, phone, and Fire TV behind one travel router slot (plus 2 direct seats). Month-1 intro renews at <span data-price=\"monthlyStr\">£12.49</span>/mo unless canceled in 1 click; 14-day refund included."` | Primary CTA (`/order?plan=monthly&offer=intro` `rel="nofollow"`): `"Start Travel Month (<span data-price=\"introStr\">£1.99</span>) →"` | Secondary CTA (`/tools/leak-test`): `"Test Hotel Router Leak"`

### Item 3: Chunk `Honest Hardware & Benchmark Caveats` (`line 286`)
- **Before (`line 286`):** Single 180-word `<div class="... text-xs">` wall of prose mixing chipset ceilings, 8 RTTs, control-plane probes, portal caveats, seat limits, and iOS pre-launch status.
- **Rounds (1–3):**
  - *Round 1 (Draft):* Break into 4 short `<ul>` bullets (`Chipset Ceilings vs Capture Status`, `2026-11-25 POP RTT Snapshot`, `Hotel Captive & Exit IP Caveats`, `Seat & Platform Scope`) while preserving 100% of factual numbers and caveats.
  - *Round 2 (Critique):* Verified zero loss of `protected-registry.json` proof details (`8/8` POPs, exact ms latencies, `Pending Capture`, `3 seats + unlimited router`, pre-launch iOS).
  - *Round 3 (Refine):* Tightened bullet labels for instant F-pattern scanning (B2).
- **A-Grade Final Iterated Rewrite:**
  - `<ul>` inside `line 285` amber box:
    - **Chipset ceilings (Pending Capture):** `300 / 550 / 355 / 900 Mbps` reflect SoC WireGuard limits, not residential ISP `iperf3` runs; no `192.168.8.1` router photo is claimed here.
    - **Verified 8-POP RTTs (`2026-11-25T15:15:42Z`):** All 8 10Gbps POPs online (`fq_codel`, MTU `1420/1412/1380`). UK baseline: `UK-LON-01` `4.1 ms`, `NL-AMS-01` `8.4 ms`, `DE-FRA-01` `11.2 ms`, `SE-STO-01` `14.1 ms`, `US-NYC-01` `68.4 ms`, `US-LAX-01` `128 ms`, `SG-SIN-01` `152 ms`, `JP-TYO-01` `198.5 ms` (US-East health probes: `14 ms` NYC / `157 ms` LON / `357 ms` TYO).
    - **Real-world travel caveats:** Hotel portals require pausing WireGuard or cloning a phone MAC; intercontinental hops add physical latency; shared exit IPs may trigger CAPTCHAs.
    - **Account scope:** `3` direct VPN seats + unlimited clients behind one router `.conf` (WireGuard-only, no port forwarding; native iOS app pre-launch).

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` despite `line 286` explicitly disclosing iOS is pre-launch (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — Keep `line 286` `Pending Capture` caveats intact when reformatting into scannable bullets (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Deleting `#enriched-*` (`403–412`) and editing `#direct-answer` (`195`, `45`w rewrite) requires re-running `ci-seo-quality-gate.mjs` (`<30%` 5-gram overlap, `<title>` `<=60c`, `#direct-answer` `40–60`w).

---

## 9. Actionable Fixes
1. **[P0] Fix `.glass-nav` Overlap (`9/13/29px`) & `390px` Table Overflow (`+13px`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/style.css:119` & `website/setup/gl-inet-travel-router.html:178,267`
   - *Fix:* Fix `.glass-nav` sticky/padding collision and add `.edge-scroll-mask` to `div.overflow-x-auto` (`267`).
2. **[P0] Delete Bolted-On Dark `#enriched-*` Sections (`403–412`) & Fix `<aside>` Currency + Renewal Disclosure (`425`)** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/gl-inet-travel-router.html:403-412,422-425`
   - *Fix:* Remove `#enriched-gl-inet-nordvpn-wireguard-setup` (`403–408`) and `#enriched-gl-inet-wireguard-setup` (`409–412`), fold the permanent `wg0.conf` sentence into `209`, add `data-price="introStr"` + `£12.49/mo` renewal disclosure + `rel="nofollow"` to `425`.
3. **[P1] Remove Pre-Launch `iOS` from JSON-LD (`33`) & Bump Stale Asset Hashes (`39–43`)** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/gl-inet-travel-router.html:2,33,39-43`
   - *Fix:* Remove `iOS` from JSON-LD (`33`), set `<html lang="en-GB">`, bump `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
4. **[P1] Realign Snapshot Primary CTA to `.conf` Export & Chunk `line 286` Caveats** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/gl-inet-travel-router.html:195,212-218,285-287`
   - *Fix:* Apply Phase 3B rewrites to `#direct-answer` (`195`), Snapshot CTAs (`212–218`), and 4-bullet `Honest Hardware & Benchmark Caveats` (`286`).
5. **[P2] Delete Duplicate Dark Banner (`341–355`), Trim 10-Card Grid to 4, & Cap Prose at `68ch`** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/gl-inet-travel-router.html:341-355,359-400,437-447`
   - *Fix:* Delete dark banner (`341–355`), trim related grid (`359–400`) to 4 travel/privacy cards, cap prose at `68ch`, and add `/warrant-canary` to `<footer>`.
