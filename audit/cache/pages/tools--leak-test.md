# Page Audit: `tools--leak-test`

## 1. Header Metadata
- **Slug:** `tools--leak-test`
- **URL Route:** `/tools/leak-test`
- **File Path:** `website/leak-test.html` (`763` lines)
- **Category:** `landing-seo` (Flagship Interactive Diagnostic Lead Magnet)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, `tailwind.min.css?v=fbbf784c`, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`, `gtag.js` `G-7D28EEMNXX`)
- **Overall Grade:** **B-** (*Strongest Proof-of-Work & Honest-Scope Diagnostic on the Site, Held Back by Duplicate Share Cards, Currency/Language Drift & Passive GA4 Timer* — delivers genuine `RTCPeerConnection` IPv4 STUN probing, two `.webp` diagnostic captures, and a rigorous Honest Scope block (`line 387`), but suffers an unmasked `390px` Table 2 overflow, 3 overlapping share/export blocks, hardcoded GBP override (`line 711`), a `4`-vs-`6` language dropdown mismatch, passive `3500ms` GA4 event firing (`pricing-config.js:590-595`), and `10.66.0.1` runbook DNS drift (`nav.js:882`))
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **A-**
  - **Pillar B (Content Quality & UX Writing):** **B**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **B-**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), `navHeight: 73px`, `overlapPx: 0` (`pt-28` at `line 221`), `h1/h2/h3: 48px / 20px / 20px` (`0` skips), `5` prose blocks `>75ch` (`max: 124ch`, `median: 60ch`), `13` non-prose targets `<24×24px` (`15 <44×44px`), `2` tables (`noMask: 1`), `0` real contrast failures. **CWV (M2):** `TTFB 83ms`, `FCP 416ms`, `LCP 416ms`, `CLS 0`, `TBT 445ms`, `13 req / 295.5 KB`.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, `navHeight: 77px`, `overlapPx: 0`, `2` prose blocks `>75ch` (`max: 93ch`, `median: 38ch`), `13` targets `<24px` (`15 <44px`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, `navHeight: 77px`, `overlapPx: 0`, `h1/h2/h3: 30px / 20px / 18px`, `maxCharsPerLine: 48` (`median: 39`), `13` non-prose targets `<24×24px` (`15 <44×44px`), **Table 2 (`lines 418–455`) overflows parent (`346px` vs `308px`) without `.edge-scroll-mask` in source HTML (`withoutMaskCount: 1`)**. **CWV (M2):** `TTFB 2ms`, `FCP 228ms`, `LCP 228ms`, `CLS 0`, `TBT 0ms`, `11 req / 235.4 KB`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Hero & `#leak-test-captured-proof` (`lines 222–248, 360–394`):** Clearly SWEEPR-specific (`BENCH // IP, DNS & WEBRTC LEAK PROBE`, `740,112 B / ~723 KB Win`, `10.64.0.1`, `65`-domain ACR sinkhole, RFC 5737 capture `203.0.113.42`).
  - **Conversion CTAs (`lines 308, 312`):** `"Enable Now"` and `"Free App Download"` are completely generic commodity VPN labels—any competitor could paste them unchanged.
- **Proof of Work Artifacts & Gaps:**
  - **Benchmark Present:** `line 371` (`/assets/tool-leak-test.webp`), `line 379` (`/assets/desktop-dark-mode.webp`), live `/api/proof/live-stats` `scans-7d` binding (`lines 228, 234`), genuine `RTCPeerConnection` STUN ICE probing (`lines 573–603`), and the exemplary **Honest Scope & Limitations** box (`line 387`: explicitly discloses IPv6 is not probed, JS cannot read OS DNS tables, 3 seats + router `.conf`, no inbound port forwarding, iOS pre-launch, no `iperf3` lab claims).
  - **Gaps:**
    1. **Downloadable Runbook DNS Contradiction (`website/nav.js:882`):** The auto-appended `#sweeprDiagnosticExportBar` generates a `.txt` runbook instructing users to switch to `encrypted in-tunnel DNS (10.66.0.1)`—contradicting `10.64.0.1` cited **8 times** on `leak-test.html` (`lines 247, 291, 382, 392, 409, 413, 433, 502, 515`)!
    2. **HTML Embed Badge False Scope (`line 539`):** Share Box 2's `<button>` copies an HTML snippet reading `"Free WebRTC, IPv6 & DNS Leak Test — Verified by SWEEPR VPN"` directly contradicting `line 387` (`IPv6 is not probed` and `browser JS cannot directly read your OS DNS resolver table`).
- **Mechanism Over Adjectives:** High technical precision (`srflx`, `host`, `prflx`, `relay` ICE candidates, `ChaCha20-Poly1305`, `NDIS/nftables`, `media.peerconnection.ice.default_address_only`, `Smart Multi-Homed Name Resolution`, `10.64.0.1`).
- **Opinionated POV:** Effectively contrasts useless browser HTTP proxy extensions (which leave UDP STUN sockets wide open, `line 405`) against kernel-level WireGuard routing.
- **AI Clichés Detected:** `4` em-dashes in body copy (`lines 291, 303, 342, 387`); `#navDropdownMenu` (`line 127`) retains `"2026 Guide"` badge on `/alternatives/totalvpn`; `line 308` (`"Enable Now"`) reads like a generic SaaS button.
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Language Count Drift (`4` vs `6`):** `#langDropdownMenu` (`lines 146–165`) offers only `EN / DE / FR / ES`, while `#leak-test-languages-bar` (`line 471`) advertises `"Available in 6 Languages"` (`DE, FR, ES, PT-BR, SV`) and `<head>` (`lines 11–17`) declares all `6` + `x-default`. Furthermore, `website/pricing-config.js:199-201` omits `pt-br` and `sv`.
  - **Hardcoded GBP Overrides Active Currency (`line 711` & `line 519`):** `runPrivacyDiagnostic()` (`line 711`) unconditionally sets `bridgeCtaLabel.textContent = 'Fix Leak Now (£1.99 Trial)'`, ignoring `window.SWEEPR_ACTIVE_PRICING?.introStr`! `<aside>` (`line 519`) also hardcodes `Lock £74.99/yr Plan` without a `data-price="annualStr"` span.
  - **Passive GA4 `leak_test_completed` (`website/pricing-config.js:590-595`):** Fires `leak_test_completed` blindly on a `3500ms` timeout on `/tools/leak-test` (only!), regardless of whether `runPrivacyDiagnostic()` succeeded or the user interacted, and ignores `retestBtn` clicks (`line 265`).
  - **Duplicate Share Boxes (`lines 482–496` + `525–549` + `nav.js:810–928`):** Renders **three** separate Share/Export cards near the bottom of the page (`Share or Cite` inside `<main>`, `#sweeprDiagnosticExportBar` appended inside `<main>` by `nav.js:842`, and `#sweepr-share-diagnostic-badge` outside `</main>` at `525–549`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Pass** | Immediately runs live IP + WebRTC STUN probe (`lines 251–293`) right below H1 & `#direct-answer` (`245–248`, `50`w). |
| **B2. Scannability** | **Needs Work** | `5` prose blocks exceed `75ch` at `1440px` (`max: 124ch`), notably the dense `line 387` Honest Scope paragraph (`94` words in one wall of text without bullets). |
| **B3. Plain Everyday Language** | **Needs Work** | Card 4 (`line 290`) displays `"Verify in Config"` alongside `"Browser JS cannot read OS DNS resolvers — confirm 10.64.0.1 in your tunnel"`, which confuses non-technical users looking for a simple pass/warn status. |
| **B4. Action-Oriented Labels** | **Needs Work** | `line 308` (`"Enable Now"` before JS overwrite) and `line 312` (`"Free App Download"`) are vague; `#retestBtn` (`line 267`, `"Run Check Again"`) is clear. |
| **B5. User Outcomes Over Features** | **Pass** | Translation table (`lines 334–353`) and dynamic `#bridgeTitle` (`lines 700–704`) tie technical signals directly to concrete user outcomes (`Mask 203.0.113.42...`). |
| **B6. Progressive Disclosure** | **Pass** | Top widget shows 4 high-level cards; technical ICE candidate matrix (`418–455`), captures (`360–394`), and FAQ (`498–506`) sit progressively below. |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | `line 711` (`"Fix Leak Now (£1.99 Trial)"`) omits renewal price (`£12.49/mo` after month 1) on the button/microcopy below (`line 303` mentions `£1.99 your first month` without stating the standard monthly renewal rate). |
| **B8. Consistent Voice / Tone** | **Pass** | Crisp, honest, non-hype engineering voice throughout, especially `line 387`. |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistently addresses `"your connection"`, `"your IP"`, `"your internet provider"`. |
| **B10. Eliminate Redundancy** | **Fail** | Three overlapping Share/Cite/Export blocks (`482–496`, `525–549`, `nav.js:810–928`); repeats `#direct-answer` (`245–248`) with a second inline **`Direct Answer:`** paragraph at `line 400`; repeats `7-day` & `~723 KB` specs across `228, 363, 515`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Data-Ink Ratio & Visual Craft:** Strong diagnostic hierarchy—`.rack-telemetry-bar` + 4-column status grid + dark conversion bridge (`#111315`) + annotated `.webp` proof figures (`lines 370–383`) establish unmistakable product craft.
- **Visual & Responsive Polish Gaps:**
  - **Table 2 Unmasked Overflow (`390px`):** `lines 418–455` (`WebRTC STUN / TURN ICE Candidate Leak Reference Matrix`) uses bare `<div class="overflow-x-auto">` without `.edge-scroll-mask` in source HTML (`346px` vs `308px` parent, `withoutMaskCount: 1` in M2).
  - **Prose >75ch (`1440px`):** `5` blocks exceed `75ch` (`max: 124ch`), reducing scannability in `#leak-test-captured-proof` (`387`) and `#direct-answer` (`247`).
  - **Tap Targets (`390px`):** `13` non-prose interactive targets `<24×24px` (`15 <44×44px`), mostly footer links (`552–564`) and brand logo (`68`).
  - **Duplicate Bottom Chrome:** Stacking `#leak-test-languages-bar` (`470`) -> Share Box 1 (`482`) -> `#leak-test-faq` (`498`) -> `<aside>` (`507`) -> `#sweeprDiagnosticExportBar` (`nav.js:842`) -> `#sweepr-share-diagnostic-badge` (`525`) creates a bloated bottom tail with 3 competing copy/share panels.

### What to Delete / Cut
- **Delete Duplicate Share Box 2 (`website/leak-test.html:525–549`, `#sweepr-share-diagnostic-badge`):** Placed outside `</main>`, duplicates `lines 482–496` and `nav.js:810–928`, AND its copy payload (`line 539`) falsely claims `"Free WebRTC, IPv6 & DNS Leak Test"`.
- **Delete Redundant Share Box 1 (`website/leak-test.html:482–496`)** if `#sweeprDiagnosticExportBar` (`nav.js:810–928`) is retained (keep **one** unified Share/Export card inside `<main>`).
- **Delete Duplicate `<strong>Direct Answer:</strong>` label (`website/leak-test.html:400`):** `#direct-answer` already exists at `lines 245–248`.
- **Delete Passive `setTimeout` `leak_test_completed` (`website/pricing-config.js:590–595`):** Replace with real completion callback inside `runPrivacyDiagnostic()` (`line 717`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Pass** | High-craft rack bar, crisp cards, `.webp` captures, `0` contrast failures. |
| | 2. Common Region | **Pass** | `.rack-card` / `.glass-card` containers and `#111315` bridge clearly delineate diagnostic vs. remediation. |
| | 3. Proximity | **Needs Work** | Footer links (`552–564`) sit too tightly (`16px` tall targets at `390px`). |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Bottom of page fragments across 5 stacked utility boxes (`470–549` + `nav.js:842`). |
| | 5. Similarity | **Pass** | Consistent card geometry across the 4 metric tiles (`273–292`) and 2 proof figures (`369–384`). |
| | 6. Uniform Connectedness | **Pass** | `data-live-proof` telemetry connects header bench (`228`) to proof section (`363`). |
| | 7. Von Restorff Effect | **Pass** | `#conversionBanner` (`296`) dark slate card draws immediate eye focus below the 4 metric cards. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `3` separate Share/Export cards (`482, 525, nav.js:842`), `8` remediation pill links (`459–466`), and dual CTAs in both `#conversionBanner` (`307–313`) and `<aside>` (`518–519`). |
| | 9. Chunking | **Needs Work** | `line 387` packs 6 distinct technical caveats into one `124ch`-wide paragraph. |
| | 10. Cognitive Bias (Trust/Honesty) | **Needs Work** | Strong honesty at `line 387`, **but** `line 539` embed badge claims `"IPv6 & DNS Leak Test"` while `nav.js:882` runbook prints `10.66.0.1` instead of `10.64.0.1`. |
| | 11. Cognitive Load | **Needs Work** | Card 4 (`290`, `"Verify in Config"`) forces users to parse `"Browser JS cannot read OS DNS resolvers"` at first glance; `ICE matrix` (`419–454`) lacks a 1-line TL;DR for non-engineers. |
| | 12. Flow | **Pass** | Auto-runs diagnostic on load (`line 725`) with instant re-test button (`line 265`). |
| | 13. Goal-Gradient Effect | **Pass** | `Scanning -> IP/WebRTC Status -> Targeted Bridge Fix -> Verification Re-test` creates a clear loop. |
| | 14. Hick's Law | **Pass** | Primary action in `#conversionBanner` is clear (`307`), paired with 1 secondary download link (`311`). |
| | 15. Mental Model | **Needs Work** | Top `#langDropdownMenu` shows `4` languages (`146–165`) while bottom bar shows `6` (`471`), breaking user expectation of complete language parity. |
| | 16. Miller's Law | **Needs Work** | `8` remediation guide links (`459–466`) + `13` footer links (`552–564`) exceed `7 ± 2`. |
| | 17. Peak-End Rule | **Needs Work** | Page ends on 3 redundant share/export panels (`482`, `nav.js:842`, `525`) instead of a clean single snapshot + next step. |
| | 18. Selective Attention | **Pass** | Amber warning states (`254, 276`) pull attention straight to exposed IP/WebRTC signals. |
| | 19. Serial Position Effect | **Pass** | Live diagnostic sits first; deep technical proof and FAQs follow in order of intent. |
| | 20. Working Memory | **Pass** | Dynamic `#bridgeTitle` (`700–704`) carries the detected IP (`clientIp`) directly into the fix prompt so users don't have to remember it. |
| | 21. Zeigarnik Effect | **Pass** | Showing `"Verify in Config"` + exposed ISP IP creates an open security loop resolved by connecting WireGuard. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | `416ms` desktop / `228ms` mobile LCP; `1200ms` WebRTC STUN timeout cap (`line 598`). |
| | 23. Fitts's Law | **Fail** | `13` targets `<24×24px` (`15 <44×44px`) at `390px` (footer `552–564`, brand link `68`). |
| | 24. Jakob's Law | **Pass** | Familiar leak-test 4-tile pattern with clear status pill and re-run button. |
| | 25. Occam's Razor | **Needs Work** | `3` bottom Share/Export cards (`482, 525, nav.js:842`) violate Occam's Razor. |
| | 26. Paradox of the Active User | **Pass** | Diagnostic runs automatically on load without reading docs first. |
| | 27. Pareto Principle | **Pass** | Highlights the 2 real browser signals (`HTTP IPv4` + `WebRTC IPv4 STUN`) while documenting OS DNS & IPv6 boundaries. |
| | 28. Parkinson's Law | **Pass** | Completes in `<1.5s` (capped at `1200ms` STUN wait). |
| | 29. Postel's Law | **Needs Work** | `line 711` ignores active currency (`£1.99` hardcoded even when user selected USD/EUR); `pricing-config.js:199` omits `pt-br`/`sv`. |
| | 30. Tesler's Law | **Pass** | Encapsulates STUN ICE candidate parsing (`573–603`) into simple `No IPv4 Leak` / `IPv4 Exposed` badges. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `line 308` (`"Enable Now"`) before JS runs and `line 711` (`"Fix Leak Now (£1.99 Trial)"`) lack `£12.49/mo` renewal rate clarity and localize poorly; `line 539` embed snippet mislabels IPv6/DNS testing. |
| | 32. Visibility of System Status | **Needs Work** | `nav.js:530` desktop `#mobileNavDrawer` resize leak; `pricing-config.js:590-595` logs `leak_test_completed` blindly at `3500ms` instead of actual scan finish. |
| | 33. Error Prevention | **Needs Work** | Table 2 (`418`) lacks `.edge-scroll-mask` in HTML at `390px` (`withoutMaskCount: 1`); `nav.js:882` prints wrong `10.66.0.1` DNS in downloaded runbook. |
| | 34. Fogg Behavior Model | **Pass** | High motivation (live exposed IP) + low-effort trigger (`Run Check Again` + localized trial/download). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Flagship **Stage 1 -> Stage 2** conversion bridge (`#conversionBanner` passes `utm_source=leak_test&utm_medium=tool_bridge&utm_content=${segment}` to `/order?plan=monthly&offer=intro` and posts telemetry to `/api/tools/telemetry` at `line 713`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Best-in-class `<1.5s` automatic diagnostic on load; `0` signup wall.
  2. **Self-Serve to Support Handoffs:** Inline FAQ (`498–506`) + 5 remediation guides (`459–463`) + Warrant Canary (`466`), plus `/support` inside mobile drawer (`215`).
  3. **Lifecycle Messaging Alignment:** Broken on currency switching because `line 711` (`£1.99 Trial`) and `line 519` (`£74.99/yr`) hardcode GBP instead of reading `SWEEPR_ACTIVE_PRICING`. Also `line 303` omits `£12.49/mo` renewal rate after the `£1.99` intro month.
  4. **Involuntary Churn Prevention:** N/A (acquisition tool).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`), `0px` `.glass-nav` overlap (`pt-28` at `line 221`).
  - **Table 2 Unmasked Overflow (`390px`):** `lines 418–455` (`346px` vs `308px`, `withoutMaskCount: 1`).
  - **Prose Measure (`1440px`):** `5` blocks `>75ch` (`max: 124ch`); `768px`: `2 >75ch` (`max: 93ch`).
  - **Tap Targets (`390px`):** `13 <24×24px`, `15 <44×44px`.
  - **Shared Nav Leak:** `nav.js:530` leaves `#mobileNavDrawer` `display: block` at `1440px` after mobile resize.
- **Privacy & Legal Irony Check:** Discloses client-side-only ICE inspection (`503`) and GA4 (`55–61`, disclosed in `privacy.html` `#220`). Canonical `SWEEPR VPN (UK Sole Trader)` (`569`). Note: `line 581` opens `RTCPeerConnection` against `stun:stun.l.google.com:19302`—honest to disclose Google's public STUN server in `391` alongside Honest Scope (`387`).
- **OS/Desktop Edge States:** `line 387` explicitly discloses native iOS App Store is pre-launch; `nav.js:620-642` rewrites `/download` links per detected OS.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`51` chars ✅), `<meta desc>` (`142` chars ✅), `hreflang` (`7` links ✅), `#direct-answer` (`50` words ✅), `speculationrules` (`727–761` ✅), `WebApplication` + `BreadcrumbList` JSON-LD (`40` ✅).
  - **Stale Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **CWV Note:** `445ms` TBT on desktop (`390ms` mobile `0ms`) driven by initial WebRTC ICE gathering / font + script evaluation.
  - **WCAG 2.2 AA:** Contrast passes (`0` real failures), **FAIL** on SC 2.5.8 Target Size (`13` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Dynamic Primary & Secondary Bridge CTAs (`website/leak-test.html:308, 312, 711`)
- **Before (`lines 308, 312, 711`):**
  > Initial HTML (`308`): `Enable Now`
  > Secondary (`312`): `Free App Download`
  > JS overwrite (`711`): `'Fix Leak Now (£1.99 Trial)'` (hardcoded GBP)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace generic `"Enable Now"` and `"Free App Download"` with specific mechanism-driven labels and read `window.SWEEPR_ACTIVE_PRICING.introStr` in JS (`line 711`) instead of hardcoding `£1.99`.
  - *Round 2 (Critique — UX Copy + Pillar A/B4/B7):* Ensure the button fits both `ip_exposed` and `vpn_active_verified` segments (`line 687`)! When `isProtected === true`, `"Fix Leak Now"` makes no sense—branch CTA copy by `isProtected` state (`Manage Devices in Portal` vs. `Mask IP Now (1st Mo ${introPrice})`) and clarify renewal rate in `#bridgeDesc` (`303`).
  - *Round 3 (Refine — Critic Sign-off):* Approved—dynamic state accuracy, localized currency, zero generic verbs.
- **A-grade Final Iterated Rewrite:**
  > Initial HTML (`308`): `Mask My IP Now` (JS updates to `Mask IP Now (${introPrice} 1st Mo)` when unencrypted, or `Manage 3 Devices` when `isProtected === true`)
  > Secondary (`312`): `Download ~723 KB Win App` (or `Get Free WireGuard App`)
  > `#bridgeDesc` (`303` addition): `Try SWEEPR VPN Pro for <strong class="text-white" data-price="introStr">£1.99</strong> your first month (then <span data-price="monthlyStr">£12.49</span>/mo, or save 50% annually — 14-day refund guarantee).`

### Item 2: DNS Card Status & Plain-English Scope (`website/leak-test.html:290-291`)
- **Before (`lines 290–291`):**
  > Value (`290`): `Verify in Config`
  > Subtext (`291`): `Browser JS cannot read OS DNS resolvers — confirm 10.64.0.1 in your tunnel`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace `"Verify in Config"` jargon with `"Check in App / Config"` and simplify the explanation for non-technical users while preserving technical truth.
  - *Round 2 (Critique — Pillar B3/B7):* Keep `10.64.0.1` visible for technical buyers while telling everyday visitors *where* to check (`in SWEEPR app or .conf`) and *why* (`browsers block websites from reading OS DNS`).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > Value: `Check in App / .conf` (or `Tunnel Active (10.64.0.1)` when `isProtected`)
  > Subtext: `Browsers cannot read your system DNS settings — verify DNS = 10.64.0.1 in the SWEEPR app or WireGuard .conf.`

### Item 3: Share Box 2 False-Scope HTML Badge (`website/leak-test.html:525-549`)
- **Before (`line 539`):**
  > `<a href='https://sweeprvpn.com/tools/leak-test' target='_blank' rel='noopener'>Free WebRTC, IPv6 & DNS Leak Test — Verified by SWEEPR VPN</a>`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Delete the redundant `#sweepr-share-diagnostic-badge` block (`lines 525–549`) and keep only one unified Share/Export card inside `<main>`.
  - *Round 2 (Critique — Pillar A + B10):* For the remaining Markdown/Link copy block (`482–496` or `nav.js:858`), ensure badge/link text matches actual test scope (`Free Browser IP & WebRTC Leak Check`) rather than falsely claiming IPv6/DNS probing.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > **Cut `lines 525–549` completely** and update unified share copy (`482–496`) to: `Free Browser IPv4 & WebRTC Leak Check — SWEEPR VPN`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]` — Passive `3500ms` `leak_test_completed` (`website/pricing-config.js:590-595`):** Modifying/moving the `3500ms` timer into `runPrivacyDiagnostic()` affects GA4 funnel event counts (`#250` P1-CRO).
- **`[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — `#direct-answer` (`lines 245–248`) & `<aside>` (`lines 507–522`):** Editing `<aside>` to wrap `£74.99/yr` in `<span data-price="annualStr">` or deduplicating `line 400` `"Direct Answer:"` must keep `#direct-answer` (`245–248`, `50`w) intact within `40–60` words.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `nav.js:882` DNS drift (`10.66.0.1` -> `10.64.0.1`) and add `.edge-scroll-mask` to Table 2 (`website/leak-test.html:418`):** Eliminates cross-page DNS contradiction in exported runbooks and resolves `withoutMaskCount: 1 -> 0` at `390px`.
2. **[P0 | Effort: Low | Impact: High]** **Fix currency & state blindness in `runPrivacyDiagnostic()` (`website/leak-test.html:711`) and `<aside>` (`line 519`):** Use `window.SWEEPR_ACTIVE_PRICING?.introStr` (not hardcoded `'£1.99 Trial'`), branch CTA label when `isProtected === true`, add `<span data-price="annualStr">` on `line 519`, and disclose `monthlyStr` renewal rate at `line 303`.
3. **[P1 | Effort: Low | Impact: High]** **Delete duplicate `#sweepr-share-diagnostic-badge` (`website/leak-test.html:525–549`) and consolidate Share Box 1 (`482–496`) with `nav.js:810–928`:** Cuts 2 of 3 competing share blocks and eliminates the inaccurate `"IPv6 & DNS Leak Test"` HTML embed snippet (`line 539`).
4. **[P1 | Effort: Low | Impact: High]** **Sync `#langDropdownMenu` (`lines 146–165`) and `website/pricing-config.js:199-201` to all 6 languages (`EN/DE/FR/ES/PT-BR/SV`):** Fixes `4`-vs-`6` language drift against `hreflang` (`11–17`) and `#leak-test-languages-bar` (`471`).
5. **[P1 | Effort: Low | Impact: Med]** **Fix `13` `<24×24px` tap targets at `390px` (`lines 68, 552–564`), constrain `124ch` desktop prose (`max-w-[68ch]`, convert `line 387` to a bulleted scope list), and move `leak_test_completed` (`pricing-config.js:590-595`) into `runPrivacyDiagnostic()`** `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]`.
6. **[P2 | Effort: Low | Impact: Low]** **Refresh stale `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`), remove duplicate `<strong>Direct Answer:</strong>` label (`line 400`), and clear `nav.js:530` `#mobileNavDrawer` desktop resize leak.**
