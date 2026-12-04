# Page Audit: `tools--vpn-renewal-price-checker`

## 1. Header Metadata
- **Slug:** `tools--vpn-renewal-price-checker`
- **URL Route:** `/tools/vpn-renewal-price-checker`
- **File Path:** `website/vpn-renewal-price-checker.html` (`460` lines)
- **Category:** `landing-seo` (Bottom-of-Funnel Pricing & Renewal Comparison Tool)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, `tailwind.min.css?v=fbbf784c`, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`, `gtag.js` `G-7D28EEMNXX`)
- **Overall Grade:** **C-** (*High-Intent Commercial Calculator Undermined by `.glass-nav` Clipping, Passive Load Telemetry & Currency Mismatch* — `.glass-nav` overlaps `.rack-telemetry-bar` by **`9/13/29px`** across `1440/768/390px`, `DOMContentLoaded` (`line 422`) fires `POST /api/tools/telemetry` passively on every page view (`lines 411–417`), static `+275%` (`line 179`) flashes to `+276%` (`line 382`) on load, audit table (`236–280`) + `<aside>` (`308, 312`) stay hardcoded in GBP when the calculator switches currency, `#direct-answer` is missing, and `13` tap targets are `<24×24px` at `390px`)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C+**
  - **Pillar B (Content Quality & UX Writing):** **C+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), **fixed `.glass-nav` (`73px`) overlaps `div.rack-telemetry-bar.mb-6` by `9px`** (`<main>` uses `py-12 md:py-16` at `line 126` = `64px` top padding), `h1/h2/h3: 48px / 20px / 18px` (`0` skips), `2` prose blocks `>75ch` (`max: 90ch`, `median: 59ch`), `13` non-prose targets `<24×24px` (`15 <44×44px`), `1` table (masked), `0` real contrast failures.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `div.rack-telemetry-bar.mb-6` by `13px`** (`top: 64px`), `1` prose block `>75ch` (`max: 87ch`, `median: 39ch`), `13` targets `<24px` (`15 <44px`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `div.rack-telemetry-bar.mb-6` by `29px`** (`top: 48px`), `h1/h2/h3: 30px / 18px / 16px`, `maxCharsPerLine: 45` (`median: 44`), `13` non-prose targets `<24×24px` (`15 <44×44px`), `1 / 1` table (`523px` vs `308px` parent, masked via `.edge-scroll-mask`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Calculator & Table (`lines 140–284`):** Strongly differentiated by SWEEPR's `0%` Year-2 renewal hike + `7`-day pre-renewal reminder email (`184, 238`) + `1-click router .conf export` (`239`) + honest `Mullvad` flat-rate acknowledgement (`162, 351, 397`: clearly shows when Mullvad costs less in cash while noting SWEEPR's 30s Wi-Fi scanner & `0%` hike). That Mullvad honesty is a huge trust signal!
  - **CTAs (`lines 206, 209`):** `"Lock Flat Rate Now"` is decent, `"Free App Download"` (`209`) is generic.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** `9` named competitors with `intro` vs `renewal` math (`342–352`), honest handling of negative savings (`saved < 0` for Mullvad at `396–402`), and direct links to all `/vs/*` & `/alternatives/totalvpn` breakdowns (`240–297`).
  - **Gaps:**
    1. **Unsourced Competitor Estimates (`lines 244–277, 343–351`):** Uses `~£29.00` / `~£109.00/yr` with no source date, billing-plan footnote (e.g., TotalVPN 1-year promo -> £109 renewal; NordVPN 2-yr Basic vs Standard; Proton Plus 12-mo vs 24-mo), or FX disclaimer—when `fxRatio = sweeprAnnual / 74.99` (`line 373`) scales GBP competitor prices proportionally into USD/EUR/JPY, it silently fabricates approximate foreign competitor prices!
    2. **First-Paint Calculation Flash (`line 179` vs `382`):** Static HTML renders `+275% vs. £29.00 Year-1 Intro` and `TotalVPN Renewal Bill`, then `updateRenewalCalc()` flashes on `DOMContentLoaded` (`422`) to `TotalVPN Year-2 Renewal` and `+276% jump vs. £29.00 Year-1 Intro` (`(109-29)/29 = 275.86% -> 276%`).
    3. **Runbook DNS Drift (`website/nav.js:882`):** Exported `.txt` runbook prints `10.66.0.1` instead of `10.64.0.1`.
- **Mechanism Over Adjectives:** Crisp financial math (`3-Year Total Ownership = Year 1 + 2 Renewals`), `7-Day Email Reminder`, `10Gbps RAM-only WireGuard`, `.conf` exports.
- **Opinionated POV:** Strong anti-renewal-trap positioning that even credits Mullvad for `0%` hikes (`162, 381`).
- **AI Clichés Detected:** `5` em-dashes (`144, 162, 199, 400, 405`); vague `"Extras"` (`line 187`, `"Your Renewal Savings + Extras"`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Partial Currency Localization (`lines 199, 236–280, 308, 312` vs `183, 371`):** The calculator (`371–405`) dynamically switches to active currency (`USD`, `EUR`, `CAD`, `AUD`, `CHF`, `JPY`), **but** the Audit Table (`236–280`) and `<aside>` (`308, 312`) hardcode `£1.99` / `£74.99/yr` / `~£109.00/yr` without `data-price` spans!
  - **Passive `DOMContentLoaded` Telemetry Inflation (`lines 411–422`):** `DOMContentLoaded` (`422`) calls `updateRenewalCalc()`, which unconditionally sends `POST /api/tools/telemetry` (`411–417`) with `segment: 'switcher_totalvpn'` on every page view and currency change—inflating `diagnosticScans7d` in `server.mjs:4937-4948` even when the user never touches `#providerSelect`!
  - **Missing `#direct-answer`:** Only tool aside from `tools.html` / `smart-tv` / `whats-on-my-wifi` without a `#direct-answer` `40–60`w GEO summary block.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | Good hero + calculator (`140–213`), **but** missing `#direct-answer` `40–60`w summary block for immediate scan / AI extraction, and `.rack-telemetry-bar` is clipped `9–29px` by `.glass-nav`. |
| **B2. Scannability** | **Needs Work** | `2` prose blocks exceed `75ch` at `1440px` (`max: 90ch` at `144, 201`), and `More Benchmarks` (`287–298`) wraps 8 pill links in one tight footer bar. |
| **B3. Plain Everyday Language** | **Pass** | Crystal-clear financial terms (`Year-1 Intro`, `Next Renewal Bill`, `3-Year Total Ownership`, `0% Renewal Hike`). |
| **B4. Action-Oriented Labels** | **Needs Work** | `line 206` (`"Lock Flat Rate Now"`) is good; `line 209` (`"Free App Download"`) is passive; `line 187` (`"Your Renewal Savings + Extras"`) is vague. |
| **B5. User Outcomes Over Features** | **Pass** | Immediately shows concrete cash saved (`Save £22.03` / `3-yr total incl. Year 1`) in bold tabular numerals. |
| **B6. Progressive Disclosure** | **Pass** | Interactive 2-dropdown calculator first (`149–213`), full 6-provider comparison table second (`216–300`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | Missing a 1-line methodology/source note below the calculator explaining when competitor intro/renewal rates were captured and clarifying that FX scaling (`373`) is an estimate; no mention of the `£1.99` 1st-month intro option for users who aren't ready for `£74.99` upfront (`205`). |
| **B8. Consistent Voice / Tone** | **Pass** | Calm, transparent, pro-consumer ledger voice—even giving Mullvad credit for `0%` hikes. |
| **B9. Conversational "You/Your" Framing** | **Pass** | `"your current VPN provider"`, `"how much your subscription jumps"`, `"how much you save"`. |
| **B10. Eliminate Redundancy** | **Needs Work** | `"0% renewal hike"` / `"flat £74.99/yr"` repeats across telemetry bar (`133`), card 2 (`184`), bridge (`197, 199`), table (`237`), and `<aside>` (`306, 308, 312`); `#sweeprDiagnosticExportBar` (`nav.js:823`) renders a `Save or Share Your Network Audit Snapshot` card with VPN-tunnel/MTU runbook text (`861, 875`) that makes little sense on a billing calculator! |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Visual Bug — `.glass-nav` Clipping (`9px` / `13px` / `29px`):**
  - `website/style.css:119` forces `.glass-nav { position: fixed }` over `sticky` (`line 59`), while `<main class="... py-12 md:py-16">` (`line 126`) only gives `48px` (`390px`) / `64px` (`768px`, `1440px`) top padding. Result: the `73–77px` fixed navbar cuts off the top **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)** of `.rack-telemetry-bar` (`127–135`).
- **Data-Ink Ratio & Visual Polish:**
  - Strong tabular alignment (`font-mono tabular-nums`, `178, 183, 188, 222`), clear red-vs-emerald-vs-slate color contrast (`176–190`).
  - **First-Paint Flash:** Static `+275%` (`179`) -> `+276%` (`382`) causes visible text reflow on initial load (`charles-polish` "resolve state before render").
  - **Tap Targets (`390px`):** `13 <24×24px` (`15 <44×44px`)—brand logo (`61`, `40px`), Google Preferred Sources pill (`336`), `13` footer links (`321–333`, `16px` tall).
  - **Prose Measure (`1440px`):** `2` blocks `>75ch` (`max: 90ch`).

### What to Delete / Cut
- **Cut passive `fetch('/api/tools/telemetry')` inside initial `DOMContentLoaded` call (`website/vpn-renewal-price-checker.html:411–422`):** Only fire `/api/tools/telemetry` on explicit user `change` events on `#providerSelect` / `#horizonSelect`!
- **Delete `" + Extras"` fluff in `line 187`** (`"Your Renewal Savings + Extras"`) — the card displays exact `Save £X.XX`, not extras.
- **Delete/suppress mismatched `#sweeprDiagnosticExportBar` network runbook on this billing page** (or gate `nav.js:810` to exclude `vpn-renewal-price-checker` / customize its snapshot to export the 3-year cost breakdown instead of `1380 MTU` / `10.66.0.1` runbook text).
- **Cut un-localized hardcoded `£` strings in `lines 236–277, 308, 312`** without `data-price` spans or `fxRatio` synchronization.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Fixed `.glass-nav` clips `.rack-telemetry-bar` by `9/13/29px` (`59, 126`); static `+275%` flashes to `+276%` on load (`179 -> 382`). |
| | 2. Common Region | **Pass** | Clean calculator card (`149`) and audit table (`216`). |
| | 3. Proximity | **Needs Work** | Footer links (`321–333`) lack `>=24px` touch target height/spacing at `390px`. |
| | 4. Prägnanz (Simplicity) | **Pass** | Focused 2-select -> 3-card -> 1-CTA flow. |
| | 5. Similarity | **Pass** | 3-column comparison cards (`175–190`) share consistent geometry and `tabular-nums`. |
| | 6. Uniform Connectedness | **Pass** | Border highlight (`border-2 border-emerald-500`, `181`) anchors SWEEPR's flat rate column. |
| | 7. Von Restorff Effect | **Pass** | Slate-900 savings card (`186`) and emerald SWEEPR card (`181`) stand out clearly from competitor red renewal (`176`). |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Pass** | Only 2 inputs (`#providerSelect`, `#horizonSelect`) drive the entire calculator. |
| | 9. Chunking | **Needs Work** | `More Benchmarks` (`287–298`) mixes 6 `/vs/*` pills + 2 hub links into one crowded bottom bar; `2` prose blocks `>75ch` (`max 90ch`). |
| | 10. Cognitive Bias (Trust/Honesty) | **Needs Work** | Honoring Mullvad's `0%` hike (`162, 397`) builds high trust, **but** proportional `fxRatio` scaling (`373`) of competitor rates + un-cited `~£` numbers (`244–277`) + `+275%`/`+276%` flash undercut data rigor. |
| | 11. Cognitive Load | **Pass** | Instant mental comparison (`Intro` vs `Year-2 Renewal` vs `3-Year Total`). |
| | 12. Flow | **Needs Work** | `29px` top clipping at `390px` and passive telemetry firing on load (`422`) disrupt technical polish. |
| | 13. Goal-Gradient Effect | **Pass** | Selecting competitor -> seeing exact 3-year delta -> clicking `Lock Flat Rate Now` (`205`). |
| | 14. Hick's Law | **Pass** | `2` inputs, `1` primary CTA (`205`), `1` secondary download (`208`). |
| | 15. Mental Model | **Pass** | `Year 2 Alone` vs `3-Year Total Ownership` (`168–169`) directly matches how renewal traps actually hurt buyers. |
| | 16. Miller's Law | **Needs Work** | `13` footer links (`321–333`) + `8` bottom benchmark links (`288–297`) exceed `7 ± 2`. |
| | 17. Peak-End Rule | **Needs Work** | `nav.js:810–928` injects a generic `Network Audit Snapshot` (`MTU 1380` / `10.66.0.1` runbook) at the bottom of a *billing calculator* page. |
| | 18. Selective Attention | **Needs Work** | `29px` mobile header overlap covers `.rack-telemetry-bar` (`127–135`), obscuring the `0%` hike indicator. |
| | 19. Serial Position Effect | **Pass** | SWEEPR row sits first (`234`) in the audit table, TotalVPN second (`242`). |
| | 20. Working Memory | **Pass** | Shows `(Year 1 + 2 renewals)` formula inline in `#savingsNote` (`394–395`). |
| | 21. Zeigarnik Effect | **Pass** | Prompts users to check how much their *own* provider jumps in Year 2. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Pure client-side arithmetic updates in `<1ms` on `onchange`. |
| | 23. Fitts's Law | **Fail** | `13` targets `<24×24px`, `15 <44×44px` at `390px` (footer `321–333`, brand link `61`). Select controls (`153, 167`) properly use `min-h-[48px]`. |
| | 24. Jakob's Law | **Needs Work** | Omits `#navDropdownBtn` and `#langDropdownBtn` present on `leak-test` / `isp-throttling-test`; top `.glass-nav` clips `<main>`. |
| | 25. Occam's Razor | **Needs Work** | Generic network runbook injector (`nav.js:810`) doesn't belong on a pricing calculator without customization. |
| | 26. Paradox of the Active User | **Pass** | Default-selects `TotalVPN` + `3-Year` so numbers appear immediately without setup. |
| | 27. Pareto Principle | **Pass** | Surfaces the 9 highest-volume commercial VPNs (`342–352`). |
| | 28. Parkinson's Law | **Pass** | Instant 2-select calculation. |
| | 29. Postel's Law | **Fail** | Audit table (`236–280`) and `<aside>` (`308, 312`) fail to update when currency switches to USD/EUR/CAD/AUD/CHF/JPY. |
| | 30. Tesler's Law | **Pass** | Hides multi-year compounding math behind 3 clear metric cards. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | Button `206` (`Lock Flat Rate Now`) doesn't show the price (`£74.99/yr`) on the button itself (only in `#bridgeHeadline` `199`), while `312` (`Claim Flat £74.99/yr →`) hardcodes GBP. |
| | 32. Visibility of System Status | **Needs Work** | Static `+275%` -> `+276%` flash (`179 -> 382`); `DOMContentLoaded` (`422`) logs fake user scan telemetry; `nav.js:530` mobile drawer resize leak. |
| | 33. Error Prevention | **Needs Work** | No citation date/source footnote on competitor renewal rates (`342–352`), creating risk of outdated-rate disputes; `py-12` causes `9–29px` overlap (`126`). |
| | 34. Fogg Behavior Model | **Needs Work** | Strong loss-aversion motivator, **but** no `£1.99` 1st-month secondary entry path for price-sensitive switchers in the bridge (`205–210`), and clipped header hurts polish. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Bottom-of-funnel **Stage 1 -> Stage 2** conversion bridge targeting switchers (`utm_source=renewal_checker&utm_medium=tool_bridge&utm_content=${key}` -> `/order?plan=annual`, `408`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Instant `<1ms` calculation on load/change.
  2. **Self-Serve to Support Handoffs:** Links to all `/vs/*` & `/alternatives/totalvpn` pages (`240–297`), `/tools`, and `/vs`; missing `/support` link outside mobile drawer (`120`).
  3. **Lifecycle Messaging Alignment:** Strong alignment with SWEEPR's `0%` renewal hike & `7-day` pre-renewal email policy (`pre-renewal-notice` in `server.mjs:5954-5963`), **but** broken multi-currency parity (`236–280`, `308`, `312`) and missing `£1.99` intro anchor in the bridge (`205`).
  4. **Involuntary Churn Prevention:** Directly reinforces SWEEPR's anti-surprise pre-renewal notice (`184, 201, 238, 308`).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`9px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` clips `.rack-telemetry-bar` because `<main>` uses `py-12 md:py-16` (`126`) instead of `pt-28`.
  - **Table Overflow (`390px`):** `lines 222–283` (`523px` vs `308px`), properly wrapped in `.edge-scroll-mask` (`221`).
  - **Prose Measure (`1440px`):** `2` blocks `>75ch` (`max: 90ch`); `768px`: `1 >75ch` (`max: 87ch`).
  - **Tap Targets (`390px`):** `13 <24×24px`, `15 <44×44px` (`61, 321–336`).
- **Privacy & Legal Irony Check:** `DOMContentLoaded` (`422`) silently sends `POST /api/tools/telemetry` (`412`) on load without user interaction—cleanly anonymized (`{ tool, segment, provider }`), yet distorts real user metrics in `diagnosticScans7d` (`server.mjs:4937-4948`). Canonical `SWEEPR VPN (UK Sole Trader)` (`338`) and `gtag.js` (`48–54`) align with `privacy.html`.
- **OS/Desktop Edge States:** `208` links to `/download` (`nav.js:620` rewrites per OS).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`55` chars ✅), `<meta desc>` (`147` chars ✅), `speculationrules` (`424–458` ✅), `WebApplication` + `BreadcrumbList` JSON-LD (`33` ✅), `0` heading skips ✅.
  - **Missing `#direct-answer`:** Needs a `40–60`w `#direct-answer` GEO block (`ci_quality_gate_invariants`).
  - **Stale Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Contrast passes (`0` real failures), **FAIL** on SC 2.5.8 Target Size (`13` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: First-Paint Flash & Vague Savings Label (`website/vpn-renewal-price-checker.html:177, 179, 187, 189`)
- **Before (`lines 177, 179, 187, 189`):**
  > `177`: `TotalVPN Renewal Bill` (JS overwrites to `TotalVPN Year-2 Renewal`)
  > `179`: `+275% vs. £29.00 Year-1 Intro` (JS overwrites to `+276% jump vs. £29.00 Year-1 Intro`)
  > `187`: `Your Renewal Savings + Extras`
  > `189`: `3-year total ownership (Year 1 + 2 renewals)` (JS overwrites to `3-yr total incl. Year 1 (£247.00 vs. £224.97)`)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Match initial static HTML verbatim to `updateRenewalCalc()`'s default `totalvpn` + `3` output (`+276% jump`, `TotalVPN Year-2 Renewal`, `3-yr total incl. Year 1 (£247.00 vs. £224.97)`) so first-paint renders with zero flash (`charles-polish`).
  - *Round 2 (Critique — Pillar A + B3/B10):* Remove vague `"+ Extras"` in `line 187` and rename clearly to `3-Year Net Difference` (or `Your Renewal Savings`), matching both positive and negative (`Mullvad`) states.
  - *Round 3 (Refine — Critic Sign-off):* Approved—zero first-paint text flash, honest label across all 9 providers.
- **A-grade Final Iterated Rewrite:**
  > `177`: `TotalVPN Year-2 Renewal`
  > `179`: `+276% jump vs. £29.00 Year-1 Intro`
  > `187`: `3-Year Cost Difference`
  > `189`: `3-yr total incl. Year 1 (£247.00 vs. £224.97)`

### Item 2: Bridge & `<aside>` Currency/Action Alignment (`website/vpn-renewal-price-checker.html:199, 206, 209, 308, 312`)
- **Before (`lines 199, 206, 209, 308, 312`):**
  > Bridge Heading (`199`): `Switch from TotalVPN — lock £74.99/yr with 0% renewal hikes`
  > CTAs (`206, 209`): `Lock Flat Rate Now` | `Free App Download`
  > Aside (`308, 312`): `Switch to Transparent £74.99/yr Pricing With 7-Day Email Notice` | `Claim Flat £74.99/yr →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Wrap `£74.99` in `<span data-price="annualStr">` everywhere (including inside `308`, `312`, and table row `236–237`), and tighten CTA copy to include the price dynamically (`Lock £74.99/yr Flat Rate`).
  - *Round 2 (Critique — Pillar B4/B7 + UX Copy):* Add a clear methodology/citation line under the table (`Verified GBP baseline rates; foreign currencies scaled proportionally for comparison`) and keep `Free App Download` specific (`Download ~723 KB Win App`).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > Bridge Heading (`199`): `Switch from TotalVPN — Lock <span data-price="annualStr">£74.99</span>/yr Flat`
  > Bridge CTAs (`206, 209`): `Lock <span data-price="annualStr">£74.99</span>/yr Flat` | `Try <span data-price="introStr">£1.99</span> 1st Month` (or `Download ~723 KB App`)
  > Aside (`308, 312`): `Switch to Flat <span data-price="annualStr">£74.99</span>/yr Pricing With 7-Day Email Notice` | `Lock <span data-price="annualStr">£74.99</span>/yr Plan →`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]` — Passive `DOMContentLoaded` `POST /api/tools/telemetry` (`lines 411–422`):** Gating telemetry to user `change` events (excluding initial `DOMContentLoaded` load) changes `/api/tools/telemetry` event volume (`diagnosticScans7d`).
- **`[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Missing `#direct-answer` (`40–60`w) + `<aside>` (`301–316`):** Adding `#direct-answer` must obey `40–60` word bounds and `<25%` cross-cluster 5-gram Dice overlap (`#207`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `9px`/`13px`/`29px` `.glass-nav` overlap (`website/vpn-renewal-price-checker.html:126`):** Change `<main class="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">` to `pt-28 pb-16` so `.rack-telemetry-bar` (`127–135`) sits cleanly below the `73–77px` fixed navbar across `1440/768/390px`.
2. **[P0 | Effort: Low | Impact: High]** **Stop passive `DOMContentLoaded` telemetry inflation (`lines 411–422`):** Split `updateRenewalCalc(trackTelemetry = false)` so `DOMContentLoaded` (`422`) and `currencyChanged` (`420–421`) compute DOM output *without* posting `/api/tools/telemetry`, passing `true` only on user `onchange` (`153, 167`) `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]`.
3. **[P1 | Effort: Low | Impact: High]** **Fix first-paint flash (`177–189` vs `378–395`) and currency-enable the Audit Table (`236–280`) + `<aside>` (`308, 312`):** Match static HTML (`+276% jump`) to JS default, wrap SWEEPR rates in `data-price` spans, update table competitor rows on `sweepr:currencyChanged`, and add an explicit rate-capture date & FX estimate footnote below `line 284`.
4. **[P1 | Effort: Low | Impact: High]** **Fix `13` `<24×24px` tap targets at `390px` (`lines 61, 321–336`):** Add `min-h-[44px] inline-flex items-center` on footer links (`321–333`) and header logo (`61`) for WCAG 2.2 SC 2.5.8 compliance.
5. **[P2 | Effort: Low | Impact: Med]** **Add `40–60`w `#direct-answer` block (`ci_quality_gate_invariants`), constrain `90ch` prose (`max-w-[68ch]`), fix `nav.js:882` `10.66.0.1` -> `10.64.0.1` (or customize `#sweeprDiagnosticExportBar` for billing output), and refresh `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`).**
