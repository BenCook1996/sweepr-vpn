# Page Audit: `vs`

## 1. Header Metadata
- **Slug:** `vs`
- **URL Route:** `/vs`
- **File Path:** `website/vs.html` (`298` lines)
- **Category:** `landing-seo` (Knowledge Base Hub — Inline-Dark Template)
- **Overall Grade:** **C-** *(Broken `<h2>` Grammar, Taxonomy Drift & Split Mobile Sheet — showcases accurate `~723 KB` footprint & canonical pricing truth in FAQ (`222`), but concatenates `"All 12 Verified SWEEPR VPN vs Legacy VPN Providers: 2026 Technical Comparisons"` at `line 164`, lumps `/alternatives/totalvpn` + `Cloudflare WARP+` under `"Legacy VPN Providers"`, breaks `#mobileInstallHelperSheet` below `<footer>`, flashes a bright-white `#mobileNavDrawer`, exposes `"RAM-ONLY TMPFS"` & `"SWEEPR VPN Security Lab"`, and omits `pricing-config.js`, `#direct-answer`, and `<aside>`)*
- **Pillar Grades:** Pillar A: **C-** | Pillar B: **C** | Pillar C: **C-** | Pillar D: **C+** | Pillar E: **C**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), `0px` nav overlap (`header` `77px`), `3` prose blocks `>75ch` (**`max: 107ch`, `median: 98ch`**), typography `h1=34.4px / h2=23.2px / h3=16.8px`, `0` contrast failures, `8` non-prose targets `<44px` (`0` `<24px`), `0` tables.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), `0px` nav overlap (**`header` wraps to `160.6px`**), `0` prose blocks `>75ch` (`max: 71ch`, `median: 65ch`), `8` targets `<44px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), `0px` nav overlap (`header` `77px`), `0` prose blocks `>75ch` (`max: 36ch`), `0` targets `<24px`, `1` `<44px` (`a.brand` `97`). **Human-UA Mobile Defect (`nav.js:652`):** `#mobileInstallHelperSheet` lacks Tailwind CSS and falls into `position: static` below `<footer>`!

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Exact canonical pricing tier disclosure (`£1.99 1st-Month Trial (then £12.49/mo), £48.99 / 6 months (£8.17/mo — Save 35%), or £74.99 / year (£6.25/mo — Save 50%)` + `14-day money-back guarantee` at `222`), `~723 KB` Windows installer (`106, 156, 221`), and Smart-TV ACR blocking (`221`).
  - **Fails Swap Test (Commodity Copy):** `"traditional 200 MB VPN apps"` (`221` — imprecise blanket generalization when Mullvad/WARP+ aren't 200 MB AV suites), cloned `.cta-strip` (`155–160`), and broken `<h2>` (`164`).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Links to 11 individual `/vs/*` comparisons + `/alternatives/totalvpn`, plus exact pricing transparency in `222`.
  - **Gaps:** None of the `12` cards (`170–217`) display a quick comparison datapoint (e.g., `Year-2 Renewal Hike`, `Installer Size`, or `Wi-Fi Scanner` status)—just raw `/vs/...` slugs (`172–216`). `.hub-telemetry` (`133–136`) is static HTML without `/api/proof/live-stats`.
- **Mechanism Over Adjectives:** Mentions `LINX/AMS-IX WireGuard throughput` (`139`) and `RAM-only WireGuard tunnels` (`221`), while `135` drops raw `"RAM-ONLY TMPFS"` jargon.
- **Opinionated POV:** Appropriately differentiates SWEEPR on renewal price-lock transparency (`222`) and `~723 KB` native Windows footprint (`221`).
- **AI Clichés & Template Defects:**
  - **Broken Template Concatenation (`line 164`):** `<h2>All 12 Verified SWEEPR VPN vs Legacy VPN Providers: 2026 Technical Comparisons</h2>` — concatenating `"All 12 Verified "` onto the `<h1>` string produces clunky, ungrammatical copy (`"All 12 Verified SWEEPR VPN vs ... Comparisons"`).
  - **Taxonomy Drift (`lines 138, 171, 175, 211`):**
    1. Labels **`Cloudflare WARP+`** (`175`) under `"Legacy VPN Providers"` (`138, 164`)—WARP+ is a consumer WireGuard/MASQUE edge proxy, not a legacy VPN!
    2. Bundles **`/alternatives/totalvpn`** (`171` item #1) alongside **`/vs/totalvpn`** (`211` item #11) in the same 12-card grid without labeling `/alternatives/totalvpn` as a multi-provider roundup vs 1-on-1 comparison.
  - **`2026` in `<h1>`, `<h2>`, `.badge`, and 12 card titles (`6` / `137` / `138` / `164` / `171–215`):** Held under `stabilization_freeze_gate` (`P2-1`) where applicable.
- **Cross-Page / Truth Inconsistencies:**
  1. **Footer Entity Drift (`line 225`):** `© 2026 SWEEPR VPN Security Lab` instead of canonical `SWEEPR VPN (UK Sole Trader)` (`#220`/`#240`).
  2. **Unlocalized GBP & Missing `pricing-config.js` (`lines 105, 156, 160, 222`):** Hardcodes `£1.99`, `£12.49/mo`, `£48.99`, `£74.99/yr`, `£6.25/mo` without `pricing-config.js`.
  3. **Missing `#direct-answer` & `<aside data-journey-intent>`:** Omits `40–60`-word GEO summary (`ci_quality_gate_invariants`) and `<aside>` bridge (`#250` P2-4a).
  4. **Stale Cache-Buster (`line 29`):** `/nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `.lead` (`139`) states the comparison axes (`installer footprint, background RAM, throughput, ACR blocking, renewal transparency`), **but** hits `107ch` on `1440px`, lacks `#direct-answer` (`40–60`w), and pushes the 12 cards below 9 tabs + `.cta-strip` (`141–162`). |
| **B2. Scannability** | **Needs Work** | `3` prose blocks exceed `75ch` (`107ch` max at `1440px`, `median: 98ch`); cards (`170–217`) display raw `/vs/...` slugs (`172–216`) instead of competitor differentiators (`e.g., "+240% Year-2 Hike"`, `"No Wi-Fi Scanner"`), and `<h2>` (`164`) has broken grammar. |
| **B3. Plain Everyday Language** | **Needs Work** | `"RAM-ONLY TMPFS"` (`135`) and `"10Gbps LINX/AMS-IX WireGuard throughput"` (`139`) need plain-English context for buyers comparing TotalVPN/NordVPN. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"View Plans (£6.25/mo Yearly)"` (`160`) and `"Install Now"` (`129`) are passive; `.cta-strip` (`155–160`) pitches `"Download Free Scanner"` instead of linking `/tools/vpn-renewal-price-checker` (the #1 companion tool for `/vs` comparison shoppers!). |
| **B5. User Outcomes Over Features** | **Needs Work** | `.cta-strip` (`156`) dumps specs (`Authenticode-Signed ~723 KB Win...`) instead of `"Check how much your current VPN's Year-2 renewal jump costs over 3 years"`. |
| **B6. Progressive Disclosure** | **Needs Work** | `9` `.hub-tabs` + `.cta-strip` sit above the 12 comparison cards (`169–218`); no quick summary comparison table above the cards (`SWEEPR` vs `TotalVPN / NordVPN / Mullvad / Proton / Surfshark`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | FAQ (`222`) gives exact renewal truth (`£1.99` -> `£12.49/mo`), **but** `.cta-strip` (`156`) above omits `£12.49/mo` next to `£1.99 1st-Month Pro Trial`. |
| **B8. Consistent Voice / Tone** | **Needs Work** | Solid engineering register, broken by ungrammatical `<h2>` (`164`) and imprecise `"traditional 200 MB VPN apps"` (`221`) on a page that also compares `Cloudflare WARP+` and `Mullvad`. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Hero (`139`) and `.cta-strip` (`155–156`) avoid `"you/your"`, unlike FAQ (`222`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Identical `.cta-strip` (`153–162`) cloned from `/guides`; `11` of `12` cards repeat `"SWEEPR VPN vs ... (2026 Comparison)"` alongside raw `<code>/vs/...</code>` URL slugs (`172–216`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:** Crisp `#111315` dark theme (`0` contrast errors, `0px` overflow), sharing the 4 inline-dark template defects:
  1. **`#mobileInstallHelperSheet` Static Flow Bug (`nav.js:652`):** Falls below `<footer>` on mobile human UAs (`tailwind.min.css` absent).
  2. **Bright-White `#mobileNavDrawer` (`lines 61, 115`):** Harsh white drawer over dark UI.
  3. **`768px` Sticky Header Wrap (`lines 48, 95–113`):** Wraps onto 2 rows (`160.6px` tall).
  4. **Prose Measure (`1440px`):** `3` prose blocks `>75ch` (`max: 107ch`, `median: 98ch`).

### Mandatory "What to Delete / Cut" List
1. **Delete broken `"All 12 Verified SWEEPR VPN vs Legacy VPN Providers: 2026 Technical Comparisons"` grammar (`line 164`)** — replace with `"12 Head-to-Head VPN Benchmarks &amp; Alternative Roundups"`.
2. **Delete `"Legacy VPN Providers"` misnomer (`lines 138, 164`)** where `Cloudflare WARP+` (`175`) and `Mullvad` (`191`) appear — use `"Major VPNs &amp; Edge Proxies"` or `"VPN Providers"`.
3. **Delete raw `<code>/vs/...</code>` URL slug subtitles (`lines 172, 176, ..., 216`)** — replace with 1-line comparison takeaways (e.g., `"Roundup: 5 Renewal-Free Picks"`, `"vs +240% Year-2 Hike & 250 MB AV"`).
4. **Delete `"RAM-ONLY TMPFS"` (`line 135`) and `"SWEEPR VPN Security Lab"` (`line 225`)** -> `"DISK-FREE RAM SERVERS"` and `"SWEEPR VPN (UK Sole Trader)"`.
5. **Cut off-context `.cta-strip` (`155–160`)** — orient toward `/tools/vpn-renewal-price-checker` (`Calculate Your 3-Year VPN Cost`) + `/download`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Broken `<h2>` (`164`), white `#mobileNavDrawer` (`115`), `160.6px` wrapped `768px` header, and static `#mobileInstallHelperSheet` (`nav.js:652`) degrade craft. |
| | Common Region | **Pass** | Clean `#181b1f` card boundaries (`43, 77`). |
| | Proximity | **Pass** | Filter bar (`166`) sits directly above `.grid-cards` (`169`). |
| | Prägnanz | **Pass** | Clean auto-fill card layout. |
| | Similarity | **Pass** | Consistent emerald `.btn` / `.btn-outline` hierarchy. |
| | Uniform Connectedness | **Pass** | `.hub-tabs` connect all hubs + tools cleanly. |
| | Von Restorff Effect | **Pass** | Active `.hub-tab` (`145`) and `.btn` stand out cleanly. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `9` tabs + `8` nav links + `12` cards + `14` footer links. |
| | Chunking | **Needs Work** | `3` prose blocks exceed `75ch` (`107ch` max at `1440px`, `median: 98ch`); `/alternatives/totalvpn` (`171`) isn't separated from `11` 1-on-1 `/vs/*` benchmarks. |
| | Cognitive Bias | **Pass** | Transparent pricing comparison (`222`) with zero fake urgency. |
| | Cognitive Load | **Needs Work** | `"RAM-ONLY TMPFS"` (`135`), `"LINX/AMS-IX"` (`139`), raw `/vs/...` slugs (`172–216`), and `"All 12 Verified SWEEPR VPN vs..."` (`164`) add friction. |
| | Flow | **Needs Work** | Comparison shoppers in `.cta-strip` (`155`) are pitched the Wi-Fi Scanner rather than the 3-Year Renewal Price Checker (`/tools/vpn-renewal-price-checker`), and mobile clicks break `#mobileInstallHelperSheet` (`nav.js:652`). |
| | Goal-Gradient | **Pass** | Live `#hubFilterCount` (`"12 / 12 shown"`, `256`) provides instant filter feedback. |
| | Hick's Law | **Needs Work** | `12` cards lack quick differentiating tags (`"No Renewal Hike"`, `"Flat-Rate Privacy"`, `"Bundle Bloat"`), making choice slower. |
| | Mental Model | **Needs Work** | Grouping `Cloudflare WARP+` (`175`) under `"Legacy VPN Providers"` (`138, 164`) and mixing `/alternatives/totalvpn` (`171`) with `/vs/totalvpn` (`211`) blurs taxonomy. |
| | Miller's Law | **Needs Work** | `12` cards and `14` footer links exceed `7±2`. |
| | Peak-End Rule | **Needs Work** | Strong FAQ pricing truth (`222`), followed by `"SWEEPR VPN Security Lab"` drift (`225`), missing `<aside>`, and broken mobile sheet (`nav.js:652`). |
| | Selective Attention | **Pass** | Filter bar and `.cta-strip` guide initial attention. |
| | Serial Position | **Needs Work** | `/alternatives/totalvpn` (`171`) sits #1 (good for BOFU), while `TotalVPN` vs `TotalVPN` (`211`) sits #11 and `NordVPN` (`195`) sits #7 due to alphabetical sorting. |
| | Working Memory | **Pass** | `#hubFilterInput` (`166`) speeds provider lookup. |
| | Zeigarnik Effect | **Needs Work** | Missing `<aside data-journey-intent>` inviting users to calculate their exact Year-2 renewal spike on `/tools/vpn-renewal-price-checker`. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Fast static HTML + client-side filter + `speculationrules` (`262–296`). |
| | Fitts's Law | **Needs Work** | `390px` has `1` `<44px` (`a.brand` `97`), while desktop/tablet have `8` nav/footer links `<44px`. |
| | Jakob's Law | **Needs Work** | White `#mobileNavDrawer` (`115`) clashes with dark theme; `nav.js:536` resize overflow lock. |
| | Occam's Razor | **Needs Work** | `12` redundant `<code>/vs/...</code>` lines (`172–216`). |
| | Paradox of the Active User | **Pass** | `#hubFilterInput` (`166`) lets users type `"nord"` or `"mullvad"` immediately. |
| | Pareto Principle | **Needs Work** | Alphabetical order pushes `TotalVPN` (`211`), `Proton` (`203`), and `Surfshark` (`207`) to the bottom behind `Cloudflare WARP+`, `CyberGhost`, and `IPVanish`. |
| | Parkinson's Law | **Pass** | Compact `298`-line hub. |
| | Postel's Law | **Pass** | Filter handles `"totalvpn"` and `"total vpn"` (`171, 211`). |
| | Tesler's Law | **Pass** | FAQ (`222`) distills all 3 billing tiers cleanly. |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | Both `"5 Best TotalVPN Alternatives"` (`171`) and `"SWEEPR VPN vs Total VPN"` (`211`) lack clear badge differentiation (`Roundup` vs `1v1 Benchmark`). |
| | Visibility of System Status | **Needs Work** | Static `.hub-telemetry` (`133`), `nav.js:536` resize scroll lock, and `0`-match filter lacks fallback. |
| | Error Prevention | **Needs Work** | `0 / 12 shown` offers no fallback link to `/tools/vpn-renewal-price-checker`; `156` omits `£12.49/mo` renewal rate (unlike `222`). |
| | Fogg Behavior Model | **Needs Work** | Static `#mobileInstallHelperSheet` (`nav.js:652`) weakens mobile download conversion. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 (Evaluation / Comparison)** hub -> bridges to 12 comparison pages, `/pricing`, and `/download`, but omits `<aside data-journey-intent>` (`#250` P2-4a) linking to `/tools/vpn-renewal-price-checker`.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast `#hubFilterInput` (`166`), slowed by alphabetical sorting and missing 1-line comparison takeaways on cards (`170–217`).
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`239`); FAQ (`222`) clearly discloses `14-day money-back guarantee` and all 3 billing tiers.
  - *Lifecycle Messaging Alignment:* FAQ (`222`) matches canonical pricing truth 100% (`£1.99` -> `£12.49/mo`, `£48.99/6mo`, `£74.99/yr`, `14-day refund`), **but** omits `pricing-config.js` (GBP only), omits `£12.49/mo` in `.cta-strip` (`156`), and prints `"SWEEPR VPN Security Lab"` (`225`).
  - *Involuntary Churn Prevention:* N/A on hub (sets clear flat-renewal expectation at `222`).
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, `0px` nav overlap. Fails `1440px` prose measure (`3` blocks `>75ch`, max `107ch`), `768px` header wrap (`160.6px`), mobile human-UA `#mobileInstallHelperSheet` (`nav.js:652`), and `#mobileNavDrawer` resize lock (`nav.js:536`).
- **Privacy / Legal Irony Check:** `gtag.js` (`33–39`) bot-gated and disclosed in `/privacy`; entity drift `"SWEEPR VPN Security Lab"` (`225`).
- **OS / Desktop Edge States:** `nav.js:598-750` rewrites `/download` (`106, 129, 159`), but desktop nav (`106`) stays Windows-centric (`~723 KB`) and mobile sheet CSS is broken (`nav.js:652`).
- **CWV / SEO / OG / WCAG 2.2 AA:** `<title>` `54` ch (`<=60` PASS); `<meta desc>` `154` ch (`<=160` PASS); `CollectionPage` + `BreadcrumbList` (`40–41`, PASS); `og-vs.png` (`16`, PASS); `speculationrules` (`262–296`, PASS). Missing `#direct-answer`, `0` contrast/heading-skip issues, `a.brand` (`97`) `<44px` on `390px`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Broken Grammar `<h2>` & Taxonomy Drift (`lines 138, 164`)
- **Before (`website/vs.html:138, 164`):**
  > `<h1>SWEEPR VPN vs Legacy VPN Providers: 2026 Technical Comparisons</h1>`
  > `<h2>All 12 Verified SWEEPR VPN vs Legacy VPN Providers: 2026 Technical Comparisons</h2>`
- **Round 1 Critique (Editorial Critic):** Fails Pillar B8/A (`"All 12 Verified SWEEPR VPN vs ... Comparisons"` is ungrammatical template concatenation) and Pillar D Mental Model (`Cloudflare WARP+` and `Mullvad` are not `"Legacy VPN Providers"`).
- **Round 2 Draft & Critique:** Fix `<h2>` to distinguish the `11` 1-on-1 provider benchmarks from the `TotalVPN` alternatives roundup, and refine `<h1>` taxonomy from `"Legacy VPN Providers"` to `"Major VPNs &amp; Edge Proxies"` (respecting `P2-1` freeze on `(2026)` title tags).
- **Round 3 Critique:** Clear, accurate, zero repetition between `<h1>` and `<h2>`.
- **A-Grade Final Iterated Rewrite:**
  > `<h1>SWEEPR VPN vs Major VPNs &amp; Edge Proxies: 2026 Benchmarks</h1>`
  > `<h2>11 Head-to-Head Provider Benchmarks &amp; 1 Alternatives Roundup</h2>`

### Item 2 — Telemetry Strip & Off-Context `.cta-strip` (`lines 135, 155–160`)
- **Before (`website/vs.html:135, 155-160`):**
  > `10GBPS WIREGUARD · RAM-ONLY TMPFS`
  > `Run the Free 30-Second Home Wi-Fi & ISP Speed Diagnostic` / `Authenticode-Signed Native Desktop App (~723 KB Win) • Free 30s LAN Device Scanner • £1.99 1st-Month Pro Trial (Save 50% Yearly at £74.99/yr)`
  > Buttons: `Download Free Scanner` | `View Plans (£6.25/mo Yearly)`
- **Round 1 Critique:** Fails B3 (`RAM-ONLY TMPFS`), B5/B10 (cloned Wi-Fi Scanner strip on a pricing/VPN comparison hub), and B7 (`156` omits `£12.49/mo` post-trial rate).
- **Round 2 Draft & Critique:** Update telemetry to `"DISK-FREE RAM SERVERS · 0% RENEWAL HIKE"`, orient `.cta-strip` to renewal-hike checking (`/tools/vpn-renewal-price-checker`) + `/download`, and disclose `£1.99` -> `£12.49/mo` / `£74.99/yr`.
- **Round 3 Critique:** Exact canonical pricing truth, action-oriented CTAs.
- **A-Grade Final Iterated Rewrite:**
  > **Telemetry (`135`):** `10GBPS WIREGUARD · DISK-FREE RAM SERVERS · 0% RENEWAL HIKE`
  > **CTA Headline (`155`):** `Check Your Current VPN's 3-Year Renewal Cost Before Switching`
  > **CTA Subcopy (`156`):** `Compare Year-2 price spikes against SWEEPR Pro (£1.99 month one, then £12.49/mo, or £74.99/yr flat—14-day refund) and our ~723 KB Windows app.`
  > **Buttons:** `Open 3-Yr Cost Calculator` (`/tools/vpn-renewal-price-checker`) | `Download App (~723 KB)` (`/download`)

### Item 3 — Imprecise `"200 MB VPN apps"` FAQ (`line 221`)
- **Before (`website/vs.html:221`):**
  > `What makes SWEEPR VPN different from traditional 200 MB VPN apps?`
  > `SWEEPR VPN ships as a lightweight (~723 KB) native Windows installer combining 10Gbps RAM-only WireGuard tunnels with a Free 30-Second Home Wi-Fi Device Scanner and Smart-TV ACR telemetry blocker.`
- **Round 1 Critique:** Calling competitors `"traditional 200 MB VPN apps"` is imprecise when this hub covers `Cloudflare WARP+` and `Mullvad` (not all 200 MB suites), and fails B9 (`"your"`).
- **Round 2 Draft & Critique:** Frame around bundled antivirus/Electron suites (`~200–250 MB+`) vs SWEEPR's `~723 KB` Windows binary (`740,112` bytes) + built-in 30s Wi-Fi scanner & ACR shield.
- **Round 3 Critique:** Accurate, non-exaggerated, passes Competitor Swap Test.
- **A-Grade Final Iterated Rewrite:**
  > **Q (`221`):** `How does SWEEPR VPN differ from bundled 200 MB+ antivirus-VPN suites?`
  > **A (`221`):** `On Windows, SWEEPR VPN ships as a ~723 KB native binary (instead of heavy Electron or bundled AV installers) while giving you 10 Gbps disk-free WireGuard, a 30-second local Wi-Fi scanner, and a 65-domain Smart-TV ACR shield.`

### Item 4 — Footer Entity Drift (`line 225`)
- **Before (`website/vs.html:225`):**
  > `© 2026 SWEEPR VPN Security Lab. Open-Source Kernel WireGuard & RAM-Only Servers.`
- **Round 1 Critique:** Violates Protected Registry `#220`/`#240` (`SWEEPR VPN (UK Sole Trader)`).
- **Round 2 Draft & Critique:** Align to canonical entity.
- **Round 3 Critique:** Exact match verified.
- **A-Grade Final Iterated Rewrite:**
  > `© 2026 SWEEPR VPN (UK Sole Trader). Kernel WireGuard & Diskless RAM-Only Servers.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate (P2-1)]` — Removing `2026` from `<title>`/`<h1>`/cards (`lines 6, 137, 138, 171–215`) falls under the held `P2-1` workstream.
- `[TRIBUNAL_CANDIDATE: entity_and_compliance_decisions (#220, #240)]` — Aligning `"SWEEPR VPN Security Lab"` (`225`) to `"SWEEPR VPN (UK Sole Trader)"`.
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Adding `#direct-answer` (`40–60`w) + E-E-A-T byline and `<aside data-journey-intent>` (`P2-4a`) must preserve `<25%/<30%` 5-gram Dice overlap.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** Fix `#mobileInstallHelperSheet` (`nav.js:652`) on `website/vs.html` with scoped fixed bottom-sheet CSS so mobile human visitors do not see it statically below `<footer>`.
2. **[P0 | Effort: Low | Impact: High]** Fix broken `<h2>` grammar at `website/vs.html:164` (`"All 12 Verified SWEEPR VPN vs..."` -> `"11 Head-to-Head Provider Benchmarks & 1 Alternatives Roundup"`), and replace `"Legacy VPN Providers"` (`138, 164`) so `Cloudflare WARP+` (`175`) and `Mullvad` (`191`) are accurately categorized.
3. **[P1 | Effort: Low | Impact: High]** Align footer entity (`225`) from `"SWEEPR VPN Security Lab"` to `"SWEEPR VPN (UK Sole Trader)"` `[TRIBUNAL_CANDIDATE: entity_and_compliance_decisions]`, and replace `"RAM-ONLY TMPFS"` (`135`) with `"DISK-FREE RAM SERVERS"`.
4. **[P1 | Effort: Low | Impact: Med]** Tailor `.cta-strip` (`153–162`) to `/tools/vpn-renewal-price-checker` + `/download`, load `pricing-config.js?v=aa3a77f1` with `<span data-price="...">` (`156, 160, 222`), add `£12.49/mo` disclosure to `156`, and update `nav.js?v=e9ff01fc` (`29`) -> `?v=91af9eb5`.
5. **[P1 | Effort: Low | Impact: Med]** Dark-theme `#mobileNavDrawer` (`61, 115`), fix `nav.js:536` resize scroll lock, fix `768px` header double-row wrap (`160.6px`), and constrain `.lead, main p` to `max-width: 65ch` (`107ch` -> `<=75ch`).
6. **[P2 | Effort: Low | Impact: Med]** Replace raw `/vs/...` slugs (`172–216`) with 1-line comparison badges (`Roundup` vs `1v1 · +240% Yr-2 Hike`), reorder top comparisons (`TotalVPN, NordVPN, Mullvad, Proton, Surfshark`) ahead of niche tools, add filter empty-state fallback (`244–260`), and add `#direct-answer` + `<aside data-journey-intent>` `[TRIBUNAL_CANDIDATE: #250]`.
