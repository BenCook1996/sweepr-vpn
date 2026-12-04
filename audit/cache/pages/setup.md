# Page Audit: `setup`

## 1. Header Metadata
- **Slug:** `setup`
- **URL Route:** `/setup`
- **File Path:** `website/setup.html` (`310` lines)
- **Category:** `landing-seo` (Knowledge Base Hub — Inline-Dark Template)
- **Overall Grade:** **C** *(Functional Setup Directory with Static Mobile Sheet Bug & SEO Suffix Bloat — clean 15-guide client-side search, zero overflow, and accurate `10.64.0.1` / `3-device + router` specs, but shares the inline-dark `#mobileInstallHelperSheet` static-flow failure below `<footer>`, bright-white `#mobileNavDrawer` flash, `"RAM-ONLY TMPFS"` & `"SWEEPR VPN Security Lab"` drift, repetitive `": High-Speed 10Gbps..."` card titles, a `CONSOLIDATE_301`-held Apple TV link, and no `#direct-answer` or `<aside>`)*
- **Pillar Grades:** Pillar A: **C** | Pillar B: **C** | Pillar C: **C-** | Pillar D: **C+** | Pillar E: **C**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), `0px` nav overlap (`header` `77px`), `3` prose blocks `>75ch` (**`max: 111ch`, `median: 91ch`**), typography `h1=34.4px / h2=23.2px / h3=16.8px`, `0` contrast failures, `8` non-prose targets `<44px` (`0` `<24px`), `0` tables.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), `0px` nav overlap (**`header` wraps to `160.6px`**), `1` prose block `>75ch` (`max: 82ch`, `median: 74ch`), `8` targets `<44px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), `0px` nav overlap (`header` `77px`), `0` prose blocks `>75ch` (`max: 37ch`), `0` targets `<24px`, `1` `<44px` (`a.brand` `97`). **Human-UA Mobile Defect (`nav.js:652`):** `#mobileInstallHelperSheet` lacks Tailwind CSS and falls into `position: static` below `<footer>`!

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Specific hardware/OS roster (`GL.iNet Beryl AX GL-MT3000`, `ASUSWRT-Merlin`, `FreeBSD 14.1 if_wg`, `OpenWrt 23.05+`, `SteamOS No Root Unlock`, `UniFi UDM-Pro`, `Synology DSM 7.2`), `10.64.0.1` router DNS (`234`), `~723 KB` Windows client (`106, 139, 156`), and `3 simultaneous devices + unlimited router .conf` (`233`).
  - **Fails Swap Test (Commodity Copy):** Repetitive pSEO card suffix `": High-Speed 10Gbps WireGuard VPN Setup Guide"` (`171, 175, 183, 223`) and generic `.cta-strip` (`155–160`).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Accurate hardware compatibility list (`233`) and exact `10.64.0.1` DNS recommendation (`234`).
  - **Gaps:** Cards (`170–229`) show zero Proof-of-Work metadata (e.g., whether the guide includes a downloadable `.conf` snippet, exact MTU preset `1420/1412/1380`, or native binary vs CLI `.conf` status). Notably, Linux (`191`) omits that no `.deb`/`.rpm` binary exists yet (`CLI .conf only` per `#220`/`#240`), and Apple TV (`175`) omits iOS/tvOS pre-launch App Store nuance. `.hub-telemetry` (`133–136`) is static HTML without `/api/proof/live-stats`.
- **Mechanism Over Adjectives:** Uses concrete hardware & protocol terms (`if_wg`, `pf firewall`, `DSM 7.2`, `10.64.0.1`), marred by `"RAM-ONLY TMPFS"` (`135`) and `"High-Speed 10Gbps WireGuard VPN Setup Guide"` repetition (`171, 175, 183, 223`).
- **Opinionated POV:** Appropriately highlights router-level `10.64.0.1` DNS to sink Smart-TV ACR across whole-home networks (`234`).
- **AI Clichés & Template Tells:**
  - Boilerplate pSEO title padding `": High-Speed 10Gbps WireGuard VPN Setup Guide"` repeated verbatim across 4 cards (`171, 175, 183, 223`).
  - Generic spec-dump `.cta-strip` (`155–160`) cloned identically from `/guides`, `/solutions`, and `/vs` ( pitches the *30s Wi-Fi Scanner* on a *Router Setup* page rather than `.conf` export / `/dashboard`!).
- **Cross-Page / Truth Inconsistencies:**
  1. **Footer Entity Drift (`line 237`):** `© 2026 SWEEPR VPN Security Lab` instead of canonical `SWEEPR VPN (UK Sole Trader)` (`#220`/`#240`).
  2. **Held `CONSOLIDATE_301` URL Listed (`line 175`):** Card 2 links to `/setup/apple-tv-tvos-17-wireguard`, which is flagged for `CONSOLIDATE_301` in `P2-1` (`stabilization_freeze_gate`).
  3. **Unlocalized GBP & Missing `pricing-config.js` (`lines 105, 156, 160`):** Hardcodes `£1.99 Trial`, `£74.99/yr`, `£6.25/mo` without `pricing-config.js`.
  4. **Missing `#direct-answer` & `<aside data-journey-intent>`:** Omits both `40–60`-word GEO summary (`ci_quality_gate_invariants`) and `<aside>` bridge (`#250` P2-4a).
  5. **Stale Cache-Buster (`line 29`):** `/nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `.lead` (`139`) front-loads `.conf` portability and `~723 KB` Windows client, but hits `111ch` on `1440px` and lacks a `#direct-answer` (`40–60`w) answer block or quick device-type filter chips (`Routers`, `Desktop/OS`, `NAS/Homelab`, `Consoles`). |
| **B2. Scannability** | **Needs Work** | `3` prose blocks exceed `75ch` (`111ch` max at `1440px`, `82ch` at `768px`); cards (`170–229`) print raw `/setup/...` URL slugs instead of platform type/MTU hints, and 4 cards carry the bloated `": High-Speed 10Gbps..."` suffix. |
| **B3. Plain Everyday Language** | **Needs Work** | `"RAM-ONLY TMPFS"` (`135`), `"if_wg & pf Firewall"` (`183`), and `"10.64.0.1"` (`234`) need brief plain-English framing for non-CLI router owners. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"View Plans (£6.25/mo Yearly)"` (`160`) and `"Install Now"` (`129`) are passive; `.cta-strip` (`155–160`) pitches `"Download Free Scanner"` on a page where visitors came for router `.conf` guides! |
| **B5. User Outcomes Over Features** | **Needs Work** | `.lead` (`139`) and `.cta-strip` (`156`) stack specs (`10Gbps`, `RAM-only`, `Authenticode-Signed ~723 KB`) instead of `"Protect every TV and console behind your router on one 3-seat plan"`. |
| **B6. Progressive Disclosure** | **Needs Work** | `9` `.hub-tabs` (`141–151`) + `.cta-strip` (`153–162`) sit above the `15` guide cards (`169–230`), pushing actual setup links down the screen on mobile. |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | FAQ (`233`) clarifies `3 simultaneous devices` vs routers, **but** omits how to actually download a `.conf` (`/dashboard` after signup), omits `£12.49/mo` post-trial renewal rate (`156`), and omits Linux binary status (`CLI .conf only`) / iOS pre-launch note. |
| **B8. Consistent Voice / Tone** | **Pass** | Consistent technical setup register, zero fluff. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Hero (`139`) and `.cta-strip` (`155–156`) use imperative/third-person phrasing; FAQs (`233–234`) use `"you/your"` cleanly. |
| **B10. Eliminate Redundancy** | **Needs Work** | Exact same `.cta-strip` (`153–162`) pasted verbatim from `/guides`; `171, 175, 183, 223` repeat `": High-Speed 10Gbps WireGuard VPN Setup Guide"`, and `<code>/setup/...</code>` slugs (`172–228`) repeat card titles. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:** Crisp `#111315` dark theme (`0` contrast errors, `0px` overflow), but shares the exact 4 structural defects of the inline-dark template:
  1. **`#mobileInstallHelperSheet` Static Flow Bug (`nav.js:652`):** Falls below `<footer>` on mobile human UAs because `tailwind.min.css` is absent.
  2. **Bright-White `#mobileNavDrawer` (`lines 61, 115`):** Pure white drawer contrasts harshly against `#111315`.
  3. **`768px` Sticky Header Wrap (`lines 48, 95–113`):** Wraps onto 2 lines (`160.6px` tall).
  4. **Prose Measure (`1440px` / `768px`):** `3` prose blocks `>75ch` (`max: 111ch`, `median: 91ch` at `1440px`; `82ch` at `768px`).

### Mandatory "What to Delete / Cut" List
1. **Delete bloated `": High-Speed 10Gbps WireGuard VPN Setup Guide"` suffix on cards `171, 175, 183, 223`** — keep concise device-first labels matching cards `187, 191, 207, 215` (e.g., `"Ubiquiti UniFi Dream Machine (UDM-Pro / UDM-SE / UDR)"`).
2. **Delete raw `<code>/setup/...</code>` slug subtitles (`lines 172, 176, ..., 228`)** — replace with useful platform metadata (`Router · .conf`, `Console · Policy Routing`, `Desktop · ~723 KB`).
3. **Delete `"RAM-ONLY TMPFS"` (`line 135`)** -> `"DISK-FREE RAM SERVERS"`.
4. **Delete `"SWEEPR VPN Security Lab"` (`line 237`)** -> `"SWEEPR VPN (UK Sole Trader)"`.
5. **Cut off-context `"Run the Free 30-Second Home Wi-Fi & ISP Speed Diagnostic"` `.cta-strip` copy (`155–160`)** — replace with a Router/Device `.conf` & Client Setup CTA relevant to `/setup` visitors!

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Bright-white `#mobileNavDrawer` (`115`), `160.6px` wrapped header at `768px`, and static `#mobileInstallHelperSheet` (`nav.js:652`) degrade polish. |
| | Common Region | **Pass** | Distinct `#181b1f` surface cards and borders (`43, 77`). |
| | Proximity | **Pass** | Filter bar (`166`) sits directly above the 15-card grid (`169`). |
| | Prägnanz | **Pass** | Clean grid layout. |
| | Similarity | **Pass** | Consistent emerald `.btn` / `.btn-outline` hierarchy. |
| | Uniform Connectedness | **Pass** | `.hub-tabs` connect all 4 hubs + 5 free tools cleanly. |
| | Von Restorff Effect | **Pass** | `.hub-tab.active` (`143`) and primary `.btn` stand out clearly. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `9` tabs + `8` top nav links + `15` ungrouped cards + `14` footer links. |
| | Chunking | **Needs Work** | `15` alphabetical cards (`170–229`) mix AlmaLinux, Apple TV, ASUSWRT, FreeBSD, GL.iNet, Steam Deck, and Windows together with zero grouping (`Routers`, `Desktop/OS`, `NAS/Server`, `TV/Console`); `3` blocks `>75ch` (`111ch`). |
| | Cognitive Bias | **Pass** | Neutral, non-manipulative engineering tone. |
| | Cognitive Load | **Needs Work** | `"RAM-ONLY TMPFS"` (`135`), repetitive `": High-Speed 10Gbps..."` titles (`171, 175, 183, 223`), and `<code>/setup/...</code>` slugs add scanning clutter. |
| | Flow | **Needs Work** | Visitors looking for `.conf` files are pitched `"Download Free Scanner"` (`159`) in `.cta-strip`, and mobile clicks drop `#mobileInstallHelperSheet` below `<footer>` (`nav.js:652`). |
| | Goal-Gradient | **Pass** | Live `#hubFilterCount` (`"15 / 15 shown"`, `268`) tracks filter progress. |
| | Hick's Law | **Needs Work** | Alphabetical mix of 15 platforms slows locating your exact router/OS without category subheads. |
| | Mental Model | **Needs Work** | Lists `/setup/apple-tv-tvos-17-wireguard` (`175`) and `Linux CLI` (`191`) without clarifying which platforms use a native installer vs `.conf` import. |
| | Miller's Law | **Needs Work** | `15` ungrouped cards and `14` footer links (`239–252`) exceed `7±2`. |
| | Peak-End Rule | **Needs Work** | Ends with `"SWEEPR VPN Security Lab"` drift (`237`), missing `<aside>`, and broken mobile bottom sheet (`nav.js:652`). |
| | Selective Attention | **Pass** | Filter input and active tab focus attention effectively. |
| | Serial Position | **Needs Work** | Alphabetical order puts `AlmaLinux 9` (`171`) and `Apple TV` (`175`) ahead of high-demand `Windows 11` (`227`), `macOS` (`195`), and `GL.iNet` (`187`). |
| | Working Memory | **Pass** | Filter input (`166`) prevents memorizing list items. |
| | Zeigarnik Effect | **Needs Work** | Missing an `<aside>` prompt inviting users to verify their new router tunnel at `/tools/leak-test` after setup. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Instant static HTML + client-side filter + `speculationrules` (`274–308`). |
| | Fitts's Law | **Needs Work** | `390px` has `1` `<44px` (`a.brand` `97`), while desktop/tablet (`1440/768px`) have `8` nav/footer links `<44px`. |
| | Jakob's Law | **Needs Work** | White `#mobileNavDrawer` (`115`) clashes with dark theme and `nav.js:536` leaks `overflow: hidden` on resize. |
| | Occam's Razor | **Needs Work** | Repeating `<code>/setup/...</code>` under all 15 cards (`172–228`) adds visual noise. |
| | Paradox of the Active User | **Pass** | `#hubFilterInput` (`166`) gets users straight to their device. |
| | Pareto Principle | **Needs Work** | Alphabetical sort puts enterprise `AlmaLinux 9` and `FreeBSD 14.1` above `Windows 11`, `macOS`, `GL.iNet`, and `OpenWrt`. |
| | Parkinson's Law | **Pass** | Focused `310`-line hub. |
| | Postel's Law | **Pass** | Substring filter (`264`) tolerates partial device names (`"gl.inet"`, `"udm"`). |
| | Tesler's Law | **Pass** | Correctly surfaces `10.64.0.1` router DNS (`234`) and `3 seats vs router unlimited` rule (`233`). |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | Card URL slugs (`172–228`) lack setup-method scent (`Native App` vs `.conf Export`), and `.cta-strip` (`155`) pitches Wi-Fi Scanner instead of `.conf`/client setup. |
| | Visibility of System Status | **Needs Work** | Static `.hub-telemetry` (`133`), `nav.js:536` resize scroll lock, and `0`-match filter lacks guidance. |
| | Error Prevention | **Needs Work** | Filter `0 / 15 shown` gives no fallback link; `156` omits `£12.49/mo` renewal rate. |
| | Fogg Behavior Model | **Needs Work** | Static `#mobileInstallHelperSheet` (`nav.js:652`) breaks mobile download prompt. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Bridges **Stage 1 (Discovery)** and **Stage 3 (Onboarding & Activation)** — hardware/OS buyers checking compatibility (`GL.iNet`, `pfSense`, `Steam Deck`) before subscribing, AND active subscribers looking for `.conf` router setup. Missing `<aside data-journey-intent>` (`#250` P2-4a) misses both the `/dashboard` `.conf` onboarding handoff and `/tools/leak-test` verification handoff!
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast search (`166`), slowed by alphabetical ordering burying `Windows 11` at #15 (`227`) and missing `.conf` portal link (`/dashboard`) in `.cta-strip` (`153`).
  - *Self-Serve to Support Handoffs:* FAQ (`233–234`) answers router limits & `10.64.0.1` DNS, footer links `/support` (`251`), zero empty-state fallback on filter.
  - *Lifecycle Messaging Alignment:* Accurately states `3 simultaneous devices` + `unlimited router .conf` (`233`) and `10.64.0.1` (`234`). Fails entity (`"SWEEPR VPN Security Lab"` `237`), unlocalized GBP (`156, 160`), missing `£12.49/mo` post-trial rate (`156`), and omits `pre-launch` iOS / `CLI-only` Linux qualifiers.
  - *Involuntary Churn Prevention:* N/A on hub page.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, `0px` sticky nav overlap. Fails `1440px` prose measure (`3` blocks `>75ch`, max `111ch`), `768px` header double-row wrap (`160.6px`) + `1` block `>75ch` (`82ch`), mobile human-UA `#mobileInstallHelperSheet` (`position: static` below `<footer>`), and `#mobileNavDrawer` resize `overflow: hidden` (`nav.js:536`).
- **Privacy / Legal Irony Check:** `gtag.js` (`33–39`) bot-gated and disclosed in `/privacy`; entity drift `"SWEEPR VPN Security Lab"` (`237`) vs canonical `SWEEPR VPN (UK Sole Trader)`.
- **OS / Desktop Edge States:** `nav.js:598-750` rewrites `/download` (`106, 129, 159`), but desktop nav (`106`) stays `"Download (~723 KB)"` for macOS/Linux users, and mobile sheet CSS is broken (`nav.js:652`).
- **CWV / SEO / OG / WCAG 2.2 AA:** `<title>` `57` ch (`<=60` PASS); `<meta desc>` `152` ch (`<=160` PASS); `CollectionPage` + `BreadcrumbList` (`40–41`, PASS); `og-setup.png` (`16`, PASS); `speculationrules` (`274–308`, PASS). Missing `#direct-answer` (`ci_quality_gate_invariants`), `0` contrast/heading-skip issues, `a.brand` (`97`) `<44px` on `390px`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Telemetry Strip & Lead Paragraph (`lines 135, 139`)
- **Before (`website/setup.html:135, 139`):**
  > `10GBPS WIREGUARD · RAM-ONLY TMPFS`
  > `Import standard SWEEPR VPN 10Gbps RAM-only WireGuard profiles (.conf) or run our ~723 KB native Windows desktop client across 15 routers, firewalls, NAS servers, and gaming devices.`
- **Round 1 Critique (Editorial Critic):** Fails B3 (`RAM-ONLY TMPFS`), B2 (`111ch` on `1440px`), and B9 (impersonal phrasing; repeats `"10Gbps RAM-only WireGuard"` unnecessarily).
- **Round 2 Draft & Critique:** Translate telemetry strip to `"DISK-FREE RAM SERVERS · 3 SEATS + ROUTER"`, address `"your router, NAS, or desktop"` directly, and clarify `.conf` export vs native installers (`~723 KB Win / ~7.6 MB macOS / Android`).
- **Round 3 Critique:** Check `<=75ch` CSS measure and outcome clarity (`cover an entire household on one router`).
- **A-Grade Final Iterated Rewrite:**
  > **Telemetry (`135`):** `10GBPS WIREGUARD · DISK-FREE RAM SERVERS · 3 SEATS + ROUTERS`
  > **Lead (`139`):** `Download standard WireGuard .conf profiles for your router, NAS, or Linux box—or install our native desktop app (~723 KB Windows, ~7.6 MB macOS) to protect your whole household with 10.64.0.1 DNS.`

### Item 2 — Off-Context `.cta-strip` (`lines 155–160`)
- **Before (`website/setup.html:155-160`):**
  > `Run the Free 30-Second Home Wi-Fi & ISP Speed Diagnostic`
  > `Authenticode-Signed Native Desktop App (~723 KB Win) • Free 30s LAN Device Scanner • £1.99 1st-Month Pro Trial (Save 50% Yearly at £74.99/yr)`
  > Buttons: `Download Free Scanner` | `View Plans (£6.25/mo Yearly)`
- **Round 1 Critique:** Fails Pillar B5/B10 (cloned verbatim from `/guides`, pitching the Wi-Fi Scanner instead of router `.conf` portability) and B7 (`£1.99` omits `£12.49/mo` renewal rate).
- **Round 2 Draft & Critique:** Rewrite for `/setup` buyer & onboarder intent: foreground exporting standard WireGuard `.conf` profiles for unlimited router devices + `3` direct seats, disclose `£1.99` -> `£12.49/mo` / `£74.99/yr`, and offer `Download Client (~723 KB)` + `Get Router .conf Access`.
- **Round 3 Critique:** Keep clear action verbs (`B4`) and exact pricing truth (`14-day money-back guarantee`).
- **A-Grade Final Iterated Rewrite:**
  > **Headline:** `Protect Your Whole Network Behind One Router .conf File`
  > **Subcopy:** `Every SWEEPR Pro plan covers 3 direct devices plus unlimited router-level devices via standard WireGuard .conf export. Start for £1.99 month one (then £12.49/mo) or £74.99/yr flat.`
  > **Buttons:** `Get Router .conf Access` | `Download Desktop App (~723 KB)`

### Item 3 — Bloated Card Titles (`lines 171, 175, 183, 223`)
- **Before (`website/setup.html:171, 175, 183, 223`):**
  > `AlmaLinux 9 & Rocky Linux 9 Enterprise WireGuard Gateway: High-Speed 10Gbps WireGuard VPN Setup Guide`
  > `Apple TV 4K (tvOS 17 / tvOS 18) Native WireGuard Setup: High-Speed 10Gbps WireGuard VPN Setup Guide`
  > `FreeBSD 14.1 Kernel WireGuard (if_wg) & pf Firewall Setup: High-Speed 10Gbps WireGuard VPN Setup Guide`
  > `Ubiquiti UniFi Dream Machine (UDM-Pro / UDM-SE / UDR): High-Speed 10Gbps WireGuard VPN Setup Guide`
- **Round 1 Critique:** Fails Pillar A (keyword-stuffed SEO template suffix) and B2/B10 (bloats 2-line cards into 3-line walls).
- **Round 2 Draft & Critique:** Strip `": High-Speed 10Gbps WireGuard VPN Setup Guide"` so titles read cleanly like peer cards `187, 191, 207, 215` (flagging `175` Apple TV as held for `CONSOLIDATE_301` under `P2-1`).
- **Round 3 Critique:** Verify concise, scannable hardware names.
- **A-Grade Final Iterated Rewrite:**
  > `AlmaLinux 9 & Rocky Linux 9 WireGuard Gateway Setup`
  > `Apple TV 4K (tvOS 17 / tvOS 18) WireGuard Setup` *(subject to P2-1 301 consolidation)*
  > `FreeBSD 14.1 Kernel WireGuard (if_wg) & pf Firewall Setup`
  > `Ubiquiti UniFi Dream Machine (UDM-Pro / UDM-SE / UDR) WireGuard Setup`

### Item 4 — Footer Entity Drift (`line 237`)
- **Before (`website/setup.html:237`):**
  > `© 2026 SWEEPR VPN Security Lab. Open-Source Kernel WireGuard & RAM-Only Servers.`
- **Round 1 Critique:** Violates Protected Registry `#220`/`#240` (`SWEEPR VPN (UK Sole Trader)` canonical).
- **Round 2 Draft & Critique:** Replace `SWEEPR VPN Security Lab` with `SWEEPR VPN (UK Sole Trader)`.
- **Round 3 Critique:** Exact match with canonical footer pattern.
- **A-Grade Final Iterated Rewrite:**
  > `© 2026 SWEEPR VPN (UK Sole Trader). Kernel WireGuard & Diskless RAM-Only Servers.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate (P2-1)]` — Card 2 (`line 175`, `/setup/apple-tv-tvos-17-wireguard`) is slated for `CONSOLIDATE_301` in `P2-1` (remain live until GSC indexed > `47/94`). Also stripping `(2026)` from card 8 (`line 199`) falls under `P2-1`.
- `[TRIBUNAL_CANDIDATE: entity_and_compliance_decisions (#220, #240)]` — Aligning `"SWEEPR VPN Security Lab"` (`237`) to `"SWEEPR VPN (UK Sole Trader)"`.
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Adding a `40–60`-word `#direct-answer` block + E-E-A-T byline and `<aside data-journey-intent>` (`P2-4a`) must preserve `<25%/<30%` 5-gram Dice uniqueness.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** Fix `#mobileInstallHelperSheet` (`nav.js:652`) on `website/setup.html` by adding scoped fixed bottom-sheet styles into `nav.js` or inline `<style>` (`42–92`) so mobile visitors do not see it dumped statically below `<footer>`.
2. **[P1 | Effort: Low | Impact: High]** Replace `"SWEEPR VPN Security Lab"` (`237`) with `"SWEEPR VPN (UK Sole Trader)"` `[TRIBUNAL_CANDIDATE: entity_and_compliance_decisions]` and `"RAM-ONLY TMPFS"` (`135`) with `"DISK-FREE RAM SERVERS"`.
3. **[P1 | Effort: Low | Impact: Med]** Tailor `.cta-strip` (`153–162`) to router `.conf` + multi-device onboarding, load `pricing-config.js?v=aa3a77f1` with `<span data-price="...">` + `£12.49/mo` post-trial disclosure, and update `nav.js?v=e9ff01fc` (`29`) -> `?v=91af9eb5`.
4. **[P1 | Effort: Low | Impact: Med]** Dark-theme `#mobileNavDrawer` (`61, 115`), fix `nav.js:536` resize scroll lock, eliminate `768px` header 2-row wrapping (`160.6px`), and constrain `.lead, main p` to `max-width: 65ch` (`111ch` -> `<=75ch`).
5. **[P2 | Effort: Low | Impact: Med]** Strip repetitive `": High-Speed 10Gbps WireGuard VPN Setup Guide"` suffixes (`171, 175, 183, 223`), replace `<code>/setup/...</code>` slugs (`172–228`) with setup-method tags (`Native App` vs `.conf Export`), group the 15 cards by **Desktop/Mobile (`Windows, macOS, Linux, SteamOS`)**, **Routers/Firewalls (`GL.iNet, OpenWrt, ASUSWRT, UniFi, pfSense, RPi`)**, and **NAS/TV (`Synology, Shield, AlmaLinux, FreeBSD`)** so popular targets sit first, and add an empty-state filter message (`255–273`).
6. **[P2 | Effort: Low | Impact: Med]** Add `40–60`-word `#direct-answer` + `<aside data-journey-intent="hub_to_leak_test">` (`"Verify your router tunnel at /tools/leak-test"`) `[TRIBUNAL_CANDIDATE: #250]`, and raise `a.brand` (`97`) / footer targets to `min-height: 44px`.
