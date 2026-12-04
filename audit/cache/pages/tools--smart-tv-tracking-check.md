# Page Audit: `tools--smart-tv-tracking-check`

## 1. Header Metadata
- **Slug:** `tools--smart-tv-tracking-check`
- **URL Route:** `/tools/smart-tv-tracking-check`
- **File Path:** `website/smart-tv-tracking-check.html` (`446` lines)
- **Category:** `landing-seo` (Interactive Smart-TV ACR Blocklist Inspector)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, `tailwind.min.css?v=fbbf784c`, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`, `gtag.js` `G-7D28EEMNXX`)
- **Overall Grade:** **D+** (*High-Friction Billing Mismatch, Blocklist Truth Drift & `.glass-nav` Clipping* — `.glass-nav` overlaps `.rack-telemetry-bar` by **`9/13/29px`** across `1440/768/390px`, `#tvOrderBtn` (`lines 211–212`) says **`"Block TV Spying (£1.99 Trial)"`** while linking to `/order?plan=annual` (`£74.99`!) and omitting `&addon=wifi_radar`, inline `TV_DB` (`306–377`) drifts from canonical `smart-tv-acr-blocklist.txt` on LG/Vizio/Sony domains, `DOMContentLoaded` (`408`) passively posts telemetry (`391`), human browsers receive duplicate `<pre>` copy buttons (`161` + `191` via `nav.js:173-199`), `#direct-answer` is missing, and `13` tap targets are `<24×24px` at `390px`)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C-**
  - **Pillar B (Content Quality & UX Writing):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **D**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), **fixed `.glass-nav` (`73px`) overlaps `div.rack-telemetry-bar.mb-6` by `9px`** (`<main>` uses `py-12 md:py-16` at `line 125`), `h1/h2/h3: 48px / 20px / 18px` (`0` skips), `0` prose blocks `>75ch` (`max: 72ch`, `median: 60ch`), `13` non-prose targets `<24×24px` (`15 <44×44px`), `0` tables, `0` real contrast failures.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `div.rack-telemetry-bar.mb-6` by `13px`** (`top: 64px`), `0` prose `>75ch` (`max: 72ch`, `median: 39ch`), `13` targets `<24px` (`15 <44px`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `div.rack-telemetry-bar.mb-6` by `29px`** (`top: 48px`), `h1/h2/h3: 30px / 18px / 16px`, `maxCharsPerLine: 43` (`median: 40`), `13` non-prose targets `<24×24px` (`15 <44×44px`), `0` tables.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Domain Inspector & `10.64.0.1` Sinkhole (`lines 126–218`):** Highly authentic to SWEEPR VPN's Smart-TV ACR Shield differentiator (`65` verified sinkhole domains, `gpm.samsungqbe.com`, `scribe.logs.roku.com`, `tvinteractive.tv`).
  - **Nav & `<aside>`:** Top bar swaps cleanly, though `line 137` (`Updated Q4 2026`) is a temporal tag while `<aside>` (`line 276`, `Add Smart-TV Shield →`) is clear.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Concrete hosts-file sinkhole snippets (`191–196`, `311–375`), `10.64.0.1` in-tunnel DNS reference (`132, 183, 270`), live `/api/proof/live-stats` `acr-domains` binding (`132, 137`), and 9-card router/brand remediation mesh (`226–263`).
  - **CRITICAL Truth & Consistency Gaps (`TV_DB` vs. `website/smart-tv-acr-blocklist.txt`):**
    1. **LG Domain Typo (`line 326` vs `smart-tv-acr-blocklist.txt:25`):** Inline `TV_DB.lg.domains` outputs `0.0.0.0 ibis.lgappstv.com`, whereas the canonical blocklist at `smart-tv-acr-blocklist.txt:25` lists `0.0.0.0 ibs.lgappstv.com`!
    2. **Sony / Samba TV Domain Drift (`lines 369–374` vs `smart-tv-acr-blocklist.txt:76-80, 96-99`):** Inline `TV_DB.sony.domains` outputs `api.sambatv.com`, `preferences.sambatv.com`, `cws.conviva.com`, and `flingo.tv`, whereas `smart-tv-acr-blocklist.txt` uses `api.cid.samba.tv`, `preferences.cid.samba.tv`, `config.cid.samba.tv`, `ads.samba.tv`, `agn.fe.ca.sambatv.com`, and `sonyselect.tv` (`cws.conviva.com` is completely absent!).
    3. **Vizio Extra Domain (`line 351` vs `smart-tv-acr-blocklist.txt:54-59`):** `TV_DB.vizio.domains` (`line 351`) outputs `0.0.0.0 logs.vizio.com`, which is NOT in `smart-tv-acr-blocklist.txt:54-59`.
    4. **Subset Discrepancy (`6` vs `65`):** Telemetry bar (`132, 137`) boasts `65 ACR Domains Sinkholed`, yet each brand selection only shows `4–6` domains without a visible link to `/smart-tv-acr-blocklist.txt` inside the `<pre>` header (`190`)!
    5. **Runbook DNS Drift (`website/nav.js:882`):** Exported `.txt` runbook outputs `10.66.0.1` instead of `10.64.0.1` (`132, 183, 270`).
- **Mechanism Over Adjectives:** Crisp engineering (`0.0.0.0` Hosts, Pi-hole, AdGuard, `10.64.0.1` DNS, HDMI pixel sampling, `MTU 1412`).
- **Opinionated POV:** Smartly points out that blocking ACR domains does **not** break Netflix, BBC iPlayer, or Prime (`180, 185`).
- **AI Clichés Detected:** `0` hype buzzwords; `0` em-dashes in prose (`1` in `<select>` option labels `152–157`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **SEVERE CTA / Plan / Add-On Mismatch (`lines 211–212, 389`):** `#tvOrderBtn` displays **`Block TV Spying (£1.99 Trial)`** (`212`)—and hardcodes GBP—while linking to `/order?plan=annual&utm_source=smarttv_checker...` (`211, 389`)! Clicking a `"£1.99 Trial"` button lands the user on the **£74.99/yr Annual** checkout tab (`plan=annual`), AND omits `&addon=wifi_radar` (which is unchecked by default per `#212`), even though the Smart-TV ACR Shield is the `+£14.99/yr` add-on (`273`)!
  - **Hardcoded Pricing (`lines 207, 212, 273`):** `212` (`£1.99 Trial`) and `273` (`+£14.99/yr`) omit `data-price` spans (`207` has `data-price="introStr"`).
  - **Passive `DOMContentLoaded` Telemetry (`lines 391–395, 408`):** Fires `POST /api/tools/telemetry` (`acr_samsung`) automatically on every page view, inflating `diagnosticScans7d` (`server.mjs:4937-4948`).
  - **Held `CONSOLIDATE_301` Card (`line 251`):** Links to `/setup/apple-tv-tvos-17-wireguard`, which is slated for `CONSOLIDATE_301` under `stabilization_freeze_gate` (`P2-1`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | Interactive brand dropdown sits high (`147–197`), **but** `.rack-telemetry-bar` (`126`) is clipped `9–29px` by `.glass-nav`, and `#direct-answer` `40–60`w GEO summary block is missing. |
| **B2. Scannability** | **Pass** | `0` prose blocks exceed `75ch` across `1440/768/390px` (`max 72ch`); clean 3-card summary (`171–187`) + dark `<pre>` block (`189–197`). |
| **B3. Plain Everyday Language** | **Needs Work** | `line 143` leads with `"Automatic Content Recognition (ACR) fingerprints"` and `line 180` uses `"Safe to sinkhole"` without quick plain-English glosses (`"blocks ad tracking without breaking streaming"`). |
| **B4. Action-Oriented Labels** | **Fail** | `line 212` (`"Block TV Spying (£1.99 Trial)"`) misleads users into `plan=annual` (`£74.99`); `line 276` (`"Add Smart-TV Shield →"`) sends users to `/pricing` instead of `/order?plan=annual&addon=wifi_radar`. |
| **B5. User Outcomes Over Features** | **Pass** | Clearly states `"Silence Samsung Smart-TV ACR tracking automatically"` (`205`) and `"Zero impact on Netflix, iPlayer, or Prime"` (`185`). |
| **B6. Progressive Disclosure** | **Pass** | Brand selector + copyable blocklist first (`147–197`), brand guides & router setup second (`221–264`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Fails to explain *how* to apply the copied `0.0.0.0` blocklist on a TV (you cannot paste a hosts file onto a Samsung/LG TV directly—it requires Pi-hole, AdGuard, or a WireGuard router!) and fails to state `+£14.99/yr` add-on pricing in `#tvOrderBtn` (`207–212`). |
| **B8. Consistent Voice / Tone** | **Pass** | Direct, privacy-focused, practical engineering tone. |
| **B9. Conversational "You/Your" Framing** | **Pass** | `"Select Your Smart TV"`, `"Don't want to maintain router blocklists by hand?"` (`150, 207`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Duplicate `<pre>` copy button (`161` + `nav.js:173` on `191`); `276` (`Add Smart-TV Shield`) duplicates `211` (`Block TV Spying`) with conflicting destinations (`/pricing` vs `/order`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Visual Bug — `.glass-nav` Clipping (`9px` / `13px` / `29px`):**
  - `website/style.css:119` (`position: fixed`) overrides `sticky` (`line 58`), while `<main class="... py-12 md:py-16">` (`line 125`) gives only `48px` (`390px`) / `64px` (`768px`, `1440px`) top padding, clipping `.rack-telemetry-bar` (`126–134`) by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **Duplicate `<pre>` Copy Button (`lines 161` + `191` via `nav.js:173-199`):**
  - Under human browsers (`navigator.webdriver === false`), `nav.js:175-198` wraps `<pre id="acrDomainCode">` (`line 191`) and injects a floating `.sweepr-pre-copy` button (`Copy`) even though `#copyAcrBtn` (`Copy DNS Blocklist Rules`, `line 161`) already sits directly above!
- **Craft & Polish:** `0` prose blocks `>75ch` (`max 72ch`), `0` contrast failures, crisp tabular numerals (`132, 174, 179, 189`). However, `13` non-prose targets at `390px` are `<24×24px` (`15 <44×44px` — footer links `285–297`, brand logo `60`, Google Preferred Sources `300`), and `select#tvBrandSelect` (`151`) uses `py-3` without explicit `min-h-[48px]`.

### What to Delete / Cut
- **Suppress auto-injected `<pre>` Copy Button on `line 189/191`:** Add `data-no-auto-copy="1"` on the dark blocklist container (`line 189`) so `nav.js:176` stops creating a duplicate Copy button alongside `#copyAcrBtn` (`line 161`).
- **Delete `"Updated Q4 2026"` temporal fluff in `line 137`** unless tied to a dynamic verification date from `smart-tv-acr-blocklist.txt` (keeps badge evergreen).
- **Cut passive `fetch('/api/tools/telemetry')` on `DOMContentLoaded` (`lines 391–395, 408`):** Only fire `/api/tools/telemetry` on explicit `tvBrandSelect` `change` or `#copyAcrBtn` click!
- **Cut hardcoded `£1.99 Trial` label (`line 212`) vs `plan=annual` contradiction:** Align button text, currency, and `/order` query parameters (`plan=annual&addon=wifi_radar` or `plan=monthly&offer=intro&addon=wifi_radar`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Fixed `.glass-nav` clips `.rack-telemetry-bar` by `9/13/29px` (`58, 125`); human browsers render duplicate `<pre>` Copy button (`161 + 191`). |
| | 2. Common Region | **Pass** | Clean main tool card (`147`), dark `<pre>` sinkhole block (`189`), and brand guides grid (`221`). |
| | 3. Proximity | **Needs Work** | Footer links (`285–297`) are `<24px` tall at `390px`. |
| | 4. Prägnanz (Simplicity) | **Pass** | Focused 1-select -> 3-card -> blocklist -> 1-bridge structure. |
| | 5. Similarity | **Pass** | Uniform 3-card layout (`171–187`) and 9-card remediation mesh (`226–263`). |
| | 6. Uniform Connectedness | **Pass** | Selecting `#tvBrandSelect` synchronously updates all 3 cards, `<pre>`, and `#tvBridgeTitle` (`379–390`). |
| | 7. Von Restorff Effect | **Pass** | Red endpoint domain (`179`) vs emerald `✓ 100% Blocked` (`184`) and dark `<pre>` (`189`) pop clearly. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Pass** | `6` TV platforms in 1 clean dropdown (`151–158`) + `1` Copy button (`161`). |
| | 9. Chunking | **Pass** | Cleanly separates brand summary (`171–187`), raw blocklist (`189`), and router guides (`221`). |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | `#tvOrderBtn` (`211–212`) baits **`"£1.99 Trial)"`** while sending the user to **`plan=annual` (`£74.99`)** without `&addon=wifi_radar`! Plus `TV_DB` typos (`ibis.lgappstv.com` `326`) vs `smart-tv-acr-blocklist.txt` (`ibs.lgappstv.com`). |
| | 11. Cognitive Load | **Needs Work** | `"Safe to sinkhole"` (`180`) and raw `0.0.0.0` hosts syntax (`191`) lack a 1-line "where to paste this" tip for non-Pi-hole TV owners. |
| | 12. Flow | **Needs Work** | `29px` top overlap on mobile (`125`); users clicking `"Block TV Spying (£1.99 Trial)"` land on an Annual £74.99 checkout with Wi-Fi Radar unchecked. |
| | 13. Goal-Gradient Effect | **Pass** | Select TV -> see exact spy domain & beacon interval -> copy blocklist or enable router shield. |
| | 14. Hick's Law | **Pass** | 1 primary select control + 1 primary Copy CTA (`151, 161`). |
| | 15. Mental Model | **Needs Work** | Users may assume copying `0.0.0.0` domains can be pasted into their TV's settings menu unless told upfront it goes into Pi-hole / AdGuard / router DNS (or SWEEPR `10.64.0.1`). |
| | 16. Miller's Law | **Needs Work** | `9` guide cards (`227–262`) + `13` footer links (`285–297`) sit above `7 ± 2`. |
| | 17. Peak-End Rule | **Pass** | Ends with clear router gateway next step (`265–280`) and exported snapshot (`nav.js:842`). |
| | 18. Selective Attention | **Pass** | High-contrast dark code block (`189`) draws attention to exact TV spy domains. |
| | 19. Serial Position Effect | **Pass** | Samsung (highest market share) loads first (`152`), with 1-click Copy immediately visible (`161`). |
| | 20. Working Memory | **Pass** | All 6 brand profiles are 1 click away in `#tvBrandSelect` (`151–158`). |
| | 21. Zeigarnik Effect | **Pass** | `"Beacons every 15–60 seconds"` (`175`) creates immediate privacy urgency. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Instant `<1ms` local JS switching across `TV_DB` (`379–390`). |
| | 23. Fitts's Law | **Fail** | `13` non-prose targets `<24×24px` (`15 <44×44px`) at `390px` (`60, 285–300`). |
| | 24. Jakob's Law | **Needs Work** | Omits `#navDropdownBtn` and `#langDropdownBtn` present on `leak-test`; `.glass-nav` clips `<main>` (`125`). |
| | 25. Occam's Razor | **Needs Work** | Duplicate `<pre>` copy button (`nav.js:173` on `191` + `161`) adds redundant UI clutter. |
| | 26. Paradox of the Active User | **Pass** | Pre-populates Samsung report + copyable rules immediately on load. |
| | 27. Pareto Principle | **Pass** | Covers the top 6 TV ecosystems (Samsung, LG, Roku, Vizio, Fire TV, Sony/Google TV). |
| | 28. Parkinson's Law | **Pass** | Instant brand lookup with zero configuration forms. |
| | 29. Postel's Law | **Fail** | `212` (`£1.99 Trial`) and `273` (`+£14.99/yr`) ignore active currency (`SWEEPR_ACTIVE_PRICING`), and `#tvOrderBtn` ignores `&addon=wifi_radar`. |
| | 30. Tesler's Law | **Pass** | Abstracts 65-domain blocklist complexity into a 1-click brand inspector (`+ link to .txt`). |
| **Interaction & Conversion (4)** | 31. Information Scent | **Fail** | **`"Block TV Spying (£1.99 Trial)"`** (`212`) links to **`/order?plan=annual`** (`£74.99`) without `&addon=wifi_radar`—severe checkout expectation violation! `<aside>` (`276`) links to `/pricing` instead of `/order?plan=annual&addon=wifi_radar`. |
| | 32. Visibility of System Status | **Needs Work** | `DOMContentLoaded` (`408`) posts telemetry passively on load (`391`); `nav.js:530` mobile drawer resize leak. |
| | 33. Error Prevention | **Fail** | `TV_DB` (`326, 351, 369–374`) is out of sync with `smart-tv-acr-blocklist.txt` (`ibis` typo!); `py-12` causes `9–29px` nav overlap (`125`); `nav.js:882` runbook prints `10.66.0.1`. |
| | 34. Fogg Behavior Model | **Needs Work** | High Motivation (stop TV spying), **but** checkout scent mismatch (`£1.99` -> `£74.99`) and missing "where to paste blocklist" guidance create friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 -> Stage 2** AND **Stage 6 (Expansion)** via the `SWEEPR Wi-Fi Radar & Smart-TV Shield` add-on (`+£14.99/yr` | `+£9.99/6mo` | `+£1.99/mo`). Currently leaks conversion trust at checkout handoff because `#tvOrderBtn` (`211, 389`) drops `&addon=wifi_radar` and sends `"£1.99 Trial"` clickers to `plan=annual`!
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Instant blocklist inspection on load (`<1ms`), though lacking a visible link to the full `65`-domain `/smart-tv-acr-blocklist.txt` file inside the widget (`190`).
  2. **Self-Serve to Support Handoffs:** Excellent 9-card router/TV guide mesh (`226–263`), though `line 251` links to `/setup/apple-tv-tvos-17-wireguard` (`CONSOLIDATE_301` under `P2-1`), and no `/support` link exists outside the mobile drawer (`119`).
  3. **Lifecycle Messaging Alignment:** Severely broken between `207/212` (`£1.99 1st-Month Trial`) vs `211/389` (`plan=annual`), and `273` (`+£14.99/yr` hardcoded GBP).
  4. **Involuntary Churn Prevention:** N/A (acquisition tool).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`9px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` clips `.rack-telemetry-bar` (`126`) because `<main>` uses `py-12 md:py-16` (`125`).
  - **Prose Measure:** `0` prose blocks `>75ch` across all breakpoints (`max 72ch` — best in Group B!).
  - **Tap Targets (`390px`):** `13 <24×24px`, `15 <44×44px` (`60, 285–300`).
- **Privacy & Legal Irony Check:** `DOMContentLoaded` (`408`) fires `POST /api/tools/telemetry` (`391`) passively on load (`acr_samsung`), inflating `diagnosticScans7d`. Canonical `SWEEPR VPN (UK Sole Trader)` (`302`) and `gtag.js` (`48–54`) match `privacy.html`.
- **OS/Desktop Edge States:** `214` links to `/download` (`nav.js:620` adapts per OS), and `251–262` offers gateway guides for TVs (which cannot run VPN apps natively except Android TV / Shield).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`48` chars ✅), `<meta desc>` (`155` chars ✅), `speculationrules` (`410–444` ✅), `WebApplication` + `BreadcrumbList` JSON-LD (`33` ✅), `0` heading skips ✅.
  - **Missing `#direct-answer`:** Needs `40–60`w GEO direct answer (`ci_quality_gate_invariants`).
  - **Stale Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Contrast passes (`0` real failures), **FAIL** on SC 2.5.8 Target Size (`13` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Plan/Add-On/Currency Mismatch in `#tvOrderBtn` (`website/smart-tv-tracking-check.html:207, 211-213, 389`)
- **Before (`lines 207, 211–213, 389`):**
  > Body (`207`): `...enable SWEEPR VPN + Smart-TV Shield (£1.99 1st-Month Trial).`
  > CTA (`211–212`): `href="/order?plan=annual&...acr_samsung"` -> `Block TV Spying (£1.99 Trial)`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix the broken pricing/plan contract: either link `#tvOrderBtn` to `/order?plan=monthly&offer=intro&addon=wifi_radar` and explicitly disclose `£1.99 + £1.99/mo add-on (renews £12.49 + £1.99/mo)`, OR keep `plan=annual&addon=wifi_radar` and state `£74.99/yr + £14.99/yr Shield`. Also make the price dynamic via `SWEEPR_ACTIVE_PRICING`.
  - *Round 2 (Critique — Pillar A + B4/B7 + `vpn-growth-and-cro`):* Annual + Wi-Fi Radar (`plan=annual&addon=wifi_radar`) gives Day-1 cash flow (`£89.98/yr` total) and matches `<aside>` (`273`), **but** if the headline/button promises a `£1.99` trial, users feel tricked when `/order` shows `£74.99`! Align both `207` and `212` cleanly to `plan=annual&addon=wifi_radar` (`£74.99/yr + £14.99/yr`) OR offer the `£1.99` intro monthly + `£1.99/mo` add-on honestly (`£3.98` Month 1). Choosing transparent `plan=annual&addon=wifi_radar` with a clear `14-day refund` or matching `monthly + intro + addon=wifi_radar` eliminates any checkout shock. Let's provide the exact `monthly + intro + addon` match for `£1.99` CTA OR `annual + addon` match—let's standardize on `plan=annual&addon=wifi_radar` in `#tvOrderBtn` (`Get VPN + TV Shield`) while keeping the `£1.99` intro note clear, OR link `#tvOrderBtn` to `/order?plan=monthly&offer=intro&addon=wifi_radar` (`Try 1st Mo for £1.99 + £1.99 Shield`). Better yet: `plan=annual&addon=wifi_radar` (`Enable TV Shield (14-Day Refund)`) in `<aside>` and `Try 1st Mo (£1.99 + £1.99 TV Shield)` -> `/order?plan=monthly&offer=intro&addon=wifi_radar` in `#tvOrderBtn` so the trial button actually bills the trial!
  - *Round 3 (Refine — Critic Sign-off):* Approved—zero checkout surprise, `&addon=wifi_radar` pre-selected, dynamic currency via `SWEEPR_ACTIVE_PRICING`.
- **A-grade Final Iterated Rewrite:**
  > Body (`207`): `Don't want to update router blocklists by hand? Run our free 30-second Home Wi-Fi Scanner on Windows/macOS/Android, or enable <strong>SWEEPR VPN + Smart-TV Shield</strong> (<span data-price="introStr">£1.99</span> + <span data-price="addonMonthlyStr">+£1.99</span> Month 1, then <span data-price="monthlyStr">£12.49</span> + <span data-price="addonMonthlyStr">+£1.99</span>/mo — or save 50% annually).`
  > CTA (`211–212` & `389` JS): `href="/order?plan=monthly&offer=intro&addon=wifi_radar&utm_source=smarttv_checker&utm_medium=tool_bridge&utm_content=acr_${brand}"` -> `Block TV Spying (<span data-price="introStr">£1.99</span> 1st Mo)` (updated dynamically via `SWEEPR_ACTIVE_PRICING.introStr`)

### Item 2: Jargon & Missing "Where to Paste" Microcopy (`website/smart-tv-tracking-check.html:143, 180, 190`)
- **Before (`lines 143, 180, 190`):**
  > `143`: `Modern Smart TVs capture Automatic Content Recognition (ACR) fingerprints of your screen every few seconds. Select your TV brand below to see the exact telemetry domains it phones home to and block them in one click.`
  > `180`: `Safe to sinkhole (4K video unaffected)`
  > `190`: `Verified Sinkhole Blocklist (0.0.0.0 Hosts / Pi-hole / AdGuard / SWEEPR Shield Format):`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Explain ACR in plain English (`"Smart TVs take screen snapshots every few seconds to track what you watch"`), replace `"Safe to sinkhole"` with `"Safe to block"`, and add a quick link to `/smart-tv-acr-blocklist.txt` (`65 domains`) + note that TVs require router/Pi-hole DNS blocking.
  - *Round 2 (Critique — Pillar B3/B7):* Keep technical accuracy (`0.0.0.0 Hosts / Pi-hole / AdGuard`) in `190` while adding the direct `.txt` download link so power users get all 65 domains immediately.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `143`: `Most Smart TVs run Automatic Content Recognition (ACR)—software that fingerprints what is on your HDMI or streaming screen every 15–60 seconds and sends ad telemetry home. Pick your TV brand below to inspect its tracking domains and copy a ready-to-paste router/Pi-hole blocklist.`
  > `180`: `Safe to block (4K apps keep working)`
  > `190`: `Sinkhole Blocklist (0.0.0.0 Hosts / Pi-hole / AdGuard — <a href="/smart-tv-acr-blocklist.txt" class="text-emerald-400 underline">Download all 65 domains .txt</a>):`

### Item 3: `<aside>` Unlocalized Add-On Pricing (`website/smart-tv-tracking-check.html:273, 276`)
- **Before (`lines 273, 276`):**
  > `273`: `Pair a standard WireGuard router .conf with SWEEPR Wi-Fi Radar & Smart-TV Shield (+£14.99/yr) for whole-home protection.`
  > `276`: `href="/pricing"` -> `Add Smart-TV Shield →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Wrap `+£14.99/yr` in `<span data-price="addonAnnualStr">` and link `276` directly to `/order?plan=annual&addon=wifi_radar` (or `/pricing#addons`) while clarifying it adds onto a base VPN plan (`annualStr`).
  - *Round 2 (Critique — Pillar B4/B7 + Pillar E):* Ensure users know total annual pricing (`£74.99/yr + £14.99/yr`).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `273`: `Export a WireGuard router <code>.conf</code> on any SWEEPR plan (<span data-price="annualStr">£74.99</span>/yr) and add Smart-TV ACR Shield (<span data-price="addonAnnualStr">+£14.99</span>/yr) for every TV on your Wi-Fi.`
  > `276`: `href="/order?plan=annual&addon=wifi_radar"` -> `Add Router + TV Shield →`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — `/setup/apple-tv-tvos-17-wireguard` link (`line 251`):** Held for `CONSOLIDATE_301` under `P2-1`; keep link live until freeze lifts (`indexed > 47/94`).
- **`[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]` — Passive `DOMContentLoaded` `POST /api/tools/telemetry` (`lines 391–395, 408`) & `#tvOrderBtn` query params (`lines 211, 389`):** Gating `/api/tools/telemetry` to explicit user brand selections and adding `&addon=wifi_radar` touches CRM telemetry & checkout funnel attribution (`#250`).
- **`[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Missing `#direct-answer` (`40–60`w) + `#smart-tv-acr-guides-mesh` (`221–264`):** Any additions/edits must preserve `#203` link equity and `<25%` 5-gram overlap (`#207`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `9px`/`13px`/`29px` `.glass-nav` overlap (`website/smart-tv-tracking-check.html:125`):** Change `py-12 md:py-16` to `pt-28 pb-16` so `.rack-telemetry-bar` (`126–134`) clears the fixed `73–77px` navbar on all viewports.
2. **[P0 | Effort: Low | Impact: High]** **Fix `#tvOrderBtn` plan/add-on/currency mismatch (`lines 211–213, 389`) and `<aside>` (`lines 273, 276`):** Align `/order` query parameters (`plan=monthly&offer=intro&addon=wifi_radar` for `"£1.99 1st Mo"`, or `plan=annual&addon=wifi_radar` for annual), use `SWEEPR_ACTIVE_PRICING` in JS, and wrap `273` in `<span data-price="addonAnnualStr">`.
3. **[P0 | Effort: Low | Impact: High]** **Sync inline `TV_DB` (`lines 306–377`) with `website/smart-tv-acr-blocklist.txt`:** Fix LG `ibis.lgappstv.com` -> `ibs.lgappstv.com` (`line 326`), reconcile Sony `sambatv.com` / `conviva.com` vs `*.cid.samba.tv` (`lines 369–374` vs `blocklist.txt:76-80, 96-99`), reconcile Vizio `logs.vizio.com` (`line 351`), and expose a direct link to `/smart-tv-acr-blocklist.txt` inside `line 190`.
4. **[P1 | Effort: Low | Impact: High]** **Add `data-no-auto-copy="1"` on `line 189` (`#acrDomainCode` wrapper) and stop passive `DOMContentLoaded` telemetry (`lines 391–395, 408`):** Eliminates duplicate human-browser `<pre>` Copy buttons (`161` + `nav.js:173`) and prevents load-time `diagnosticScans7d` inflation `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]`.
5. **[P1 | Effort: Low | Impact: High]** **Fix `13` `<24×24px` tap targets at `390px` (`lines 60, 285–300`) and add `min-h-[48px]` to `#tvBrandSelect` (`151`):** Ensures WCAG 2.2 SC 2.5.8 compliance.
6. **[P2 | Effort: Low | Impact: Med]** **Add `40–60`w `#direct-answer` (`ci_quality_gate_invariants`), fix `nav.js:882` `10.66.0.1` -> `10.64.0.1`, remove `"Q4 2026"` (`137`), and refresh `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`).**
