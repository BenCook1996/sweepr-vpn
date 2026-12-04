# Page Audit: `tools`

## 1. Header Metadata
- **Slug:** `tools`
- **URL Route:** `/tools`
- **File Path:** `website/tools.html` (`165` lines)
- **Category:** `landing-seo` (Free Diagnostic Tools Hub)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, warm mineral paper `#fafafa`, `tailwind.min.css?v=fbbf784c` matching disk, `style.css?v=a5eea768` stale vs disk `a9a7265c`, `nav.js?v=e9ff01fc` stale vs disk `91af9eb5`; **omits** `pricing-config.js`, `gtag.js`, `.rack-telemetry-bar`, `#direct-answer`, `#navDropdownBtn`, and `#langDropdownBtn`)
- **Overall Grade:** **C-** (*Functional Hub with Systemic Analytics, Localization & Nav-Drawer Gaps* — missing GA4 `gtag.js` (`G-7D28EEMNXX`), missing `pricing-config.js` leaving hardcoded GBP `£74.99/yr`, absent from `sitemap.xml`, `#mobileNavDrawer` missing `max-h`/`overflow-y-auto` + leaking visibly at `1440px` after mobile resize, premature `"Fix Detected Exposure"` `<aside>` before any tool runs, and `13` `<24×24px` tap targets at `390px`)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C**
  - **Pillar B (Content Quality & UX Writing):** **C+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **D+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), `navHeight: 73px`, `overlapPx: 0` (`<main>` uses `pt-28` at `line 79`), `h1/h2: 48px / 18px` (`0` heading skips), `0 / 6` prose blocks `>75ch` (`maxCharsPerLine: 62`, `median: 52`), `13 / 24` non-prose targets `<24×24px` (`15 <44×44px`), `0` tables, `0` real contrast failures.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, `navHeight: 77px`, `overlapPx: 0`, `h1/h2: 48px / 18px`, `0` prose `>75ch` (`max: 62ch`, `median: 37ch`), `13` targets `<24px` (`15 <44px`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, `navHeight: 77px`, `overlapPx: 0`, `h1/h2: 30px / 18px`, `maxCharsPerLine: 45` (`median: 41`), `13 / 24` non-prose targets `<24×24px` (`15 <44×44px` — navbar brand link `40px` tall + `13` footer links at `16px` height + Google Preferred Sources badge), `0` tables.
  - **Shared Nav Drawer Bug (M2):** `#mobileNavDrawer` (`line 60`) omits `max-h-[calc(100vh-72px)] overflow-y-auto` (`drawerOverflowY: "visible"`), and opening then resizing `390px -> 1440px` triggers `nav.js:530` (`drawer.style.display = 'block'`) leaving the mobile drawer visibly open on desktop and locking `body.style.overflow = 'hidden'`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Header (`lines 80–81`):** `<h1>Free Privacy & Network Diagnostic Tools</h1>` + `"Run five zero-signup browser diagnostics from SWEEPR VPN: test WebRTC leaks, ISP throttling, TV tracking, and renewal costs."` — aside from the brand name, any VPN vendor with utility tools could swap its logo in. Fails to communicate *why* SWEEPR's diagnostics are technically distinct (e.g., honest client-side STUN scope, 65-domain open Smart-TV blocklist, no email gate).
  - **Navbar CTA (`line 52`):** `"Get SWEEPR VPN"` is a generic commodity SaaS button label.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Tool descriptions (`lines 83–87`) cite specific mechanisms (`IPv4 address and browser STUN ICE exposure`, `5-sample HTTP round-trip probe`, `Samsung, LG, Roku, Vizio, Fire TV, and Sony ACR beacon domains`, `cryptic router MAC prefixes`, `flat £74.99/yr plan`), and `<aside>` (`lines 98, 102`) cites the real `~723 KB` Windows client and `3` simultaneous devices + router.
  - **Gaps:**
    1. **No Live Proof Telemetry Strip:** Unlike the 5 child `/tools/*` pages, `tools.html` omits `.rack-telemetry-bar` and `data-live-proof` attributes (7-day audit count `scans-7d`, `8/8` POPs online, `65` ACR domains blocked), missing the signature hardware-bench aesthetic at the hub entry point.
    2. **No Per-Card Runtime / Privacy Scope Tags:** Cards (`83–87`) do not show estimated runtime (`~5s`, `Instant`), data residency (`100% browser / zero signup`), or whether a desktop app is optional vs. required (e.g., `What's on My Wi-Fi?` translates MAC prefixes in-browser while full ARP LAN sweeps require the free `~723 KB` app).
- **Mechanism Over Adjectives:** Cleanly avoids hype adjectives (`seamless`, `unleash`, `military-grade`) and names concrete mechanisms (`STUN ICE`, `HTTP round-trip probe`, `ACR beacon domains`, `MAC prefixes`).
- **Opinionated POV:** Weak on this hub page—treats the 5 tools as a numbered directory (`1.`–`5.`) rather than framing SWEEPR's core thesis: *verify your ISP/TV/renewal exposure with zero account first, then fix it with bare-metal WireGuard and flat pricing.*
- **AI Clichés Detected:** `0` banned buzzwords, `0` em-dashes in body copy; minor generic phrasing (`"Recommended Next Step"`, `"Fix Detected Exposure"`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Missing `gtag.js` (`G-7D28EEMNXX`):** Every sibling tool page loads `gtag.js` in `<head>`, whereas `tools.html` (`lines 1–35`) omits it—breaking funnel attribution from `/tools` -> `/tools/*` -> `/order`, while `nav.js:89-105` calls `window.gtag('event', ...)` into an unconfigured `dataLayer`.
  - **Missing `pricing-config.js` & Hardcoded GBP (`lines 87, 98, 103`):** Hardcodes `£74.99/yr` three times without `data-price="annualStr"` spans or `pricing-config.js`, so international visitors arriving with `?currency=USD` or `EUR` see GBP on `/tools` and switched currency on `/tools/vpn-renewal-price-checker`.
  - **Premature `"Fix Detected Exposure"` State (`line 96`):** `<aside data-journey-intent="tools_hub_to_protection">` reads `"Fix Detected Exposure Across 3 Devices & Your Router"` before the visitor has executed any of the 5 diagnostics!
  - **Missing from `website/sitemap.xml`:** Confirmed `tools` is live HTTP `200` (`#250`) yet excluded from `sitemap.xml` (`94` URLs locked under `stabilization_freeze_gate`).
  - **Locale Attribute Mismatch:** `<html lang="en">` (`line 2`) vs `<meta property="og:locale" content="en_GB">` (`line 14`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Pass** | Immediately presents `<h1>` (`80`), 1-sentence value summary (`81`), and the 5 clickable diagnostic cards (`82–88`) above the fold on `1440px` and `768px`. |
| **B2. Scannability** | **Needs Work** | Card 5 (`line 87`) spans `md:col-span-2` asymmetrically without visual metadata pills (`~5s`, `Browser-only`, `No signup`); desktop header lacks quick category cues separating *Connection Audits* (`1, 2`) from *Home Hardware* (`3, 4`) and *Billing Audit* (`5`). |
| **B3. Plain Everyday Language** | **Needs Work** | `line 81` (`"WebRTC leaks, ISP throttling"`), `line 83` (`"IPv4 address and browser STUN ICE exposure"`), `line 84` (`"5-sample HTTP round-trip probe"`), and `line 85` (`"ACR beacon domains"`) drop networking acronyms on cold visitors without 2-word plain-English parentheticals. |
| **B4. Action-Oriented Labels** | **Needs Work** | Top nav CTA (`line 52`, `"Get SWEEPR VPN"`) is generic; the 5 tool cards (`83–87`) are passive noun titles (`1. IP, DNS & WebRTC Leak Test`) with no verb cue (`Run 5s Check →`). |
| **B5. User Outcomes Over Features** | **Needs Work** | Cards describe *what the script executes* (`"Runs a 5-sample HTTP round-trip probe"`, `84`) instead of the user's question (`"See if your ISP slows evening 4K streams"`). |
| **B6. Progressive Disclosure** | **Pass** | Hub exposes 1-line summaries per tool and delegates full diagnostics, tables, and FAQs to each dedicated `/tools/*` route. |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | `line 102` (`Download Client (~723 KB)`) lacks Windows OS qualifier (`~723 KB Win` / `Authenticode-signed` / `Zero admin rights`) and `line 98` omits that the 30-second LAN scan is free without buying a VPN subscription. |
| **B8. Consistent Voice / Tone** | **Needs Work** | Diagnostic cards (`83–87`) sound calm and engineering-led, while `<aside>` (`line 96`, `"Fix Detected Exposure"`) assumes a scare-state that hasn't happened yet. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `lines 80–87` contain zero `"you/your"` pronouns until `line 96` (`"Your Router"`), keeping the top 85% of the page in impersonal third-person. |
| **B10. Eliminate Redundancy** | **Needs Work** | `"Free"` appears in `<title>`, `<h1>`, `81` (`zero-signup`), `98` (`free 30-second LAN scan`), and `117–119`, while `line 81` already lists the 4 tools repeated verbatim in `83–87` immediately beneath it. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Data-Ink Ratio & Craft:** Clean mineral paper surface (`#fafafa`), disciplined 2-column `.rack-card` grid (`82–88`), and zero clutter—no gradient blobs, no stock photos, no contrast failures (`realFailureCount: 0` across `1440/768/390`).
- **AI Tells & Structural Gaps:**
  - **Asymmetric Orphan Card (`line 87`):** `5` cards in a `2`-column grid forces card #5 (`3-Year VPN Renewal Price-Hike Calculator`) to stretch across `md:col-span-2`, looking visually heavier than cards `1–4` despite being a billing calculator rather than a network probe.
  - **Missing Signature Bench Header:** Every child tool renders `.rack-telemetry-bar` (`BENCH // ...`), whereas the `/tools` hub drops the signature hardware-bench bar completely.
  - **Inconsistent Navbar Chrome:** Omits `#navDropdownBtn` ("Compare & Free Tools") and `#langDropdownBtn` present on child tool pages (`leak-test.html:75-166`), making top navigation jump as users click from `/tools` into `/tools/leak-test`.
  - **Tap Targets & Drawer Defect (`390px`):** `13` footer links (`lines 110–122`) measure `16px` tall (`<24px` WCAG 2.2 SC 2.5.8 fail); `#mobileNavDrawer` (`line 60`) omits `max-h-[calc(100vh-72px)] overflow-y-auto` (`drawerOverflowY: "visible"`), risking clipped drawer CTAs on short viewports, and leaks `display: block` at `1440px` on resize (`nav.js:530`).

### What to Delete / Cut
- **Delete redundant tool-list enumeration in `line 81`** (`": test WebRTC leaks, ISP throttling, TV tracking, and renewal costs."`) — those exact 5 tools appear 12px lower in `lines 83–87`.
- **Delete premature `"Detected Exposure"` claim in `line 96`** (`"Fix Detected Exposure Across 3 Devices & Your Router"`) — nothing has been detected on a hub index page.
- **Cut hardcoded `£74.99/yr` plain text in `lines 87, 98, 103`** unless wrapped in `data-price="annualStr"` powered by `pricing-config.js`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Clean card spacing, undercut by missing `.rack-telemetry-bar`, orphan `md:col-span-2` 5th card (`87`), and `#mobileNavDrawer` desktop leak (`nav.js:530`). |
| | 2. Common Region | **Pass** | `.rack-card` borders (`83–87`) and emerald `<aside>` (`89–106`) clearly group tools vs. conversion callout. |
| | 3. Proximity | **Needs Work** | Footer links (`110–122`) have `gap-y-2` (`8px`) on `16px`-tall anchors, creating vertical target tightness on `390px` touch screens. |
| | 4. Prägnanz (Simplicity) | **Pass** | Minimal 5-card directory with clear visual scanning order. |
| | 5. Similarity | **Needs Work** | Card #5 (`line 87`) breaks uniform card width via `md:col-span-2`, visually signaling greater importance than the flagship Leak Test (`83`). |
| | 6. Uniform Connectedness | **Pass** | `2×2 + 1` grid and emerald hover borders (`hover:border-emerald-700`) connect the diagnostic suite. |
| | 7. Von Restorff Effect | **Needs Work** | All 5 cards (`83–87`) have identical styling; visitors can't tell which tool is the flagship starting check (`/tools/leak-test`). |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Pass** | `5` distinct diagnostics + `1` next-step `<aside>` stays cleanly bounded. |
| | 9. Chunking | **Needs Work** | Numbered `1–5` mixes network leak/speed probes (`1, 2`), home-LAN/TV tools (`3, 4`), and billing math (`5`) without semantic labels. |
| | 10. Cognitive Bias (Trust/Honesty) | **Needs Work** | `"Fix Detected Exposure"` (`96`) implies a test already detected an error when none ran yet, eroding technical credibility. |
| | 11. Cognitive Load | **Needs Work** | `STUN ICE` (`83`), `HTTP round-trip probe` (`84`), and `ACR beacon domains` (`85`) load technical jargon before outcomes. |
| | 12. Flow | **Needs Work** | Transitioning from `/tools` to `/tools/leak-test` shifts header navigation (`#navDropdownBtn` and `#langDropdownBtn` suddenly appear) and breaks GA4 session tracking (no `gtag.js` on `/tools`). |
| | 13. Goal-Gradient Effect | **Needs Work** | Numbering `1.`–`5.` implies a 5-step sequence, though Tool 3 (`Smart-TV ACR`) and Tool 5 (`Renewal Calculator`) are independent entry points. |
| | 14. Hick's Law | **Pass** | `5` clear tool choices with 1-click navigation; dual CTA in `<aside>` (`102–103`). |
| | 15. Mental Model | **Needs Work** | Users expect `"Free Tools"` to show instant browser vs. desktop-required distinctions; `line 102` (`Download Client (~723 KB)`) mixes desktop download into a browser-tool hub without explaining why. |
| | 16. Miller's Law | **Pass** | `5` primary cards + `4` top nav items fit comfortably within `7 ± 2`. |
| | 17. Peak-End Rule | **Needs Work** | Bottom `<aside>` (`96–103`) ends with hardcoded GBP pricing and a generic `"Fix Detected Exposure"` headline. |
| | 18. Selective Attention | **Pass** | High-contrast `#fafafa` + `emerald-700` hover borders keep focus on the 5 cards. |
| | 19. Serial Position Effect | **Pass** | Places flagship `/tools/leak-test` (`83`) and `/tools/isp-throttling-test` (`84`) first in positions 1 and 2. |
| | 20. Working Memory | **Pass** | Short 1-sentence descriptions per card (`<=62ch` max line length). |
| | 21. Zeigarnik Effect | **Needs Work** | Hub doesn't invite a specific unanswered question (`"Is your ISP or Smart TV leaking data right now?"`) to compel clicking Tool 1. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Lightweight `165`-line static HTML with `speculationrules` (`129–163`) prerendering `/pricing`, `/tools/leak-test`, and `/tools/isp-throttling-test`. |
| | 23. Fitts's Law | **Fail** | `13` non-prose targets `<24×24px` (`15 <44×44px`) at `390px` (footer links `16px` tall, `lines 110–122`; logo link `40px` tall, `line 39`). |
| | 24. Jakob's Law | **Needs Work** | Navbar omits `#navDropdownBtn` & `#langDropdownBtn` present across sibling pages; `#mobileNavDrawer` (`line 60`) lacks scroll containment (`overflow-y: visible`). |
| | 25. Occam's Razor | **Pass** | Compact page (`165` lines), zero decorative bloat. |
| | 26. Paradox of the Active User | **Pass** | Lets visitors jump straight into any of the 5 tools in 1 click with zero intro wall. |
| | 27. Pareto Principle | **Pass** | Surfaces the 5 highest-intent diagnostic lead magnets immediately. |
| | 28. Parkinson's Law | **Pass** | Zero forms or friction before tool selection. |
| | 29. Postel's Law | **Needs Work** | Does not auto-localize currency from `?currency=` or `localStorage` because `pricing-config.js` is missing. |
| | 30. Tesler's Law | **Pass** | Complexity resides inside each dedicated tool page rather than the hub. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | Cards omit scope/OS badges (`Browser-only`, `~5s`, `Zero signup`) and `<aside>` (`102`) doesn't clarify Windows vs. macOS/Android download sizing. |
| | 32. Visibility of System Status | **Fail** | `#mobileNavDrawer` (`line 60`) `overflowY: "visible"` and `nav.js:530` inline `display: block` leak on `390px -> 1440px` resize; missing `.rack-telemetry-bar` live status. |
| | 33. Error Prevention | **Needs Work** | Missing `gtag.js` causes silent telemetry drops on `/tools` (`nav.js:89-105`); hardcoded GBP risks currency surprise at `/order`. |
| | 34. Fogg Behavior Model | **Needs Work** | High Ability (zero-signup tools), but Motivation/Prompt on `line 81` & `96` feel generic and omit verified `scans-7d` social proof. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Serves **Stage 1 (Discovery & Evaluation)** as the central directory routing high-intent organic/AI-search visitors into the 5 interactive lead magnets before Stage 2 (`/order` or `/download`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast 1-click entry (`speculationrules` prerenders `/tools/leak-test` and `/tools/isp-throttling-test`), though missing runtime badges (`~5s`) leaves users unsure how fast each check is.
  2. **Self-Serve to Support Handoffs:** Footer links to `/faq` (`118`) and mobile drawer links to `/support` (`75`), but desktop body has no `/support` or `/warrant-canary` trust link.
  3. **Lifecycle Messaging Alignment:** Broken currency alignment—hardcodes `£74.99/yr` (`87, 98, 103`) without `pricing-config.js`, and `<aside>` (`96`) claims `"Fix Detected Exposure"` before any exposure was detected.
  4. **Involuntary Churn Prevention:** N/A (top-of-funnel acquisition hub).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`), `0px` `.glass-nav` overlap (`pt-28` at `line 79` clears `73/77px` header), `0` prose blocks `>75ch` (`max 62ch`).
  - **Mobile Drawer Defect (`line 60`):** `#mobileNavDrawer` omits `max-h-[calc(100vh-72px)] overflow-y-auto` (`drawerOverflowY: "visible"`), and `nav.js:530` leaks `display: block` at `1440px` + locks `body.overflow = 'hidden'` on resize.
  - **Tap Targets (`390px`):** `13 <24×24px` (`15 <44×44px`), all in footer (`110–122`, `16px` height) and header brand link (`39`, `40px`).
- **Privacy & Legal Irony Check:** `SWEEPR VPN (UK Sole Trader)` canonical entity matches in `line 127`. **Critical GA4/Analytics Gap:** `tools.html` omits `gtag.js` (`G-7D28EEMNXX`), creating an analytics blind spot vs. every other public page disclosed in `privacy.html` Sections 1 & 5 (`#220`).
- **OS/Desktop Edge States:** `line 98` & `line 102` mention `~723 KB Windows app` / `Download Client (~723 KB)` without noting macOS (`~7.6 MB`), Android (`~14.6 MB`), or iOS pre-launch status.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`56` chars `<=60` ✅), `<meta description>` (`150` chars `<=160` ✅), `og:image` (`og-tools.png` ✅), `CollectionPage` + `BreadcrumbList` JSON-LD (`25` ✅), `speculationrules` (`129–163` ✅), `0` heading skips ✅.
  - **Missing from `sitemap.xml`:** Not listed in the `94` canonical sitemap URLs (`stabilization_freeze_gate`).
  - **Missing `#direct-answer`:** No `40–60`w GEO direct-answer summary block (`ci_quality_gate_invariants`).
  - **Stale Hashes:** `style.css?v=a5eea768` (disk `a9a7265c`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
  - **WCAG 2.2 AA:** Contrast passes (`0` real failures), **FAIL** on SC 2.5.8 Target Size (`13` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Subhead (`website/tools.html:81`)
- **Before (`line 81`):**
  > `Run five zero-signup browser diagnostics from SWEEPR VPN: test WebRTC leaks, ISP throttling, TV tracking, and renewal costs.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut the redundant list of tool names repeated in `lines 83–87` and shift to `"you/your"` outcome framing + client-side privacy proof.
  - *Round 2 (Critique — Pillar A + B3/B9/B10):* Ensure visitors know *why* these tools exist (to check exposure before paying) without inventing unverified metrics.
  - *Round 3 (Refine — Critic Sign-off):* Approved—concise, conversational, passes Competitor Swap Test, zero duplication.
- **A-grade Final Iterated Rewrite:**
  > `Check what your ISP, browser, Smart TV, and current VPN renewal bill are exposing—right in your browser, with zero signup and zero logs.`

### Item 2: Premature Conversion `<aside>` (`website/tools.html:96-104`)
- **Before (`lines 96, 98, 102, 103`):**
  > Headline (`96`): `Fix Detected Exposure Across 3 Devices & Your Router`
  > Body (`98`): `Download the ~723 KB Windows app for a free 30-second LAN scan, or lock in flat £74.99/yr WireGuard protection with zero renewal hikes.`
  > CTAs (`102–103`): `Download Client (~723 KB)` | `Compare Plans (£74.99/yr)`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace `"Fix Detected Exposure"` (no test ran yet!) with an accurate hub-stage headline and wrap `£74.99/yr` in `<span data-price="annualStr">` after adding `pricing-config.js`.
  - *Round 2 (Critique — Pillar B4/B7 + Pillar E OS Honesty):* Specify that the `~723 KB` download is Windows (Authenticode-signed, free 30s LAN scan with no account required) and keep CTAs verb-first.
  - *Round 3 (Refine — Critic Sign-off):* Approved—eliminates premature state assumption, localizes pricing, clarifies OS scope.
- **A-grade Final Iterated Rewrite:**
  > Headline: `Ready to Scan Your Whole Wi-Fi or Lock Flat Pricing?`
  > Body: `Run our free 30-second local Wi-Fi scanner inside the ~723 KB Authenticode-signed Windows app (or macOS/Android), or protect 3 devices plus your router at a flat <span data-price="annualStr">£74.99</span>/yr with 0% renewal hikes.`
  > CTAs: `Get Free Wi-Fi Scanner (~723 KB Win)` | `Compare Flat-Rate Plans`

### Item 3: Tool Cards Outcomes & Scope Badges (`website/tools.html:83-87`)
- **Before (`lines 83–87`):**
  > `1. IP, DNS & WebRTC Leak Test — Checks visible IPv4 address and browser STUN ICE exposure in under 5 seconds.`
  > `2. ISP Throttling & Jitter Test — Runs a 5-sample HTTP round-trip probe to detect evening shaping and latency spikes.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add plain-English user questions (`"Is your real IP leaking?"`, `"Is your ISP slowing evening streams?"`) plus scope badges (`~5s · Browser`, `Instant · OUI Lookup`).
  - *Round 2 (Critique — Pillar A + B3/B5):* Keep exact technical honesty (`5-sample HTTP RTT probe`, `IPv4 STUN ICE`) tucked in secondary text so both everyday buyers and network engineers trust the card.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > Card 1: `1. IP, DNS & WebRTC Leak Test` (`~5s · Browser`) — `See if websites or WebRTC STUN calls expose your real IPv4 address and ISP location.`
  > Card 2: `2. ISP Throttling & Jitter Probe` (`~5s · Browser`) — `Measure 5-sample HTTP round-trip latency and jitter, and generate an ISP shortfall claim script.`

### Item 4: Navbar Primary CTA (`website/tools.html:52`)
- **Before (`line 52`):**
  > `Get SWEEPR VPN`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `Download Free App` — clear action, matches `/download` destination.
  - *Round 2 (Critique — UX Copy + Pillar B4):* Differentiate from generic VPN navbars by anchoring the free local scanner/size proof (`Download (~723 KB)` or `Get Free Scanner`).
  - *Round 3 (Refine — Critic Sign-off):* Approved (`Direct` variant).
- **A-grade Final Iterated Rewrite:**
  > `Download Free App` (with `aria-label="Download SWEEPR VPN client"`)

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — Add `/tools` to `website/sitemap.xml`:** `/tools` is HTTP `200` (`#250`), yet `sitemap.xml` is locked at `94` URLs (`#129`, `#310`) until GSC indexed URLs exceed `47/94`. Must queue for post-freeze release or obtain Judge approval.
- **`[TRIBUNAL_CANDIDATE: ga4_disclosure_rule]` — Add `gtag.js` (`G-7D28EEMNXX`) to `website/tools.html`:** `privacy.html` Sections 1 & 5 disclose GA4 across `sweeprvpn.com` marketing pages; adding `gtag.js` to `/tools` closes a missing funnel telemetry gap.
- **`[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Add `#direct-answer` (`40–60`w) + E-E-A-T byline:** Must satisfy `40–60` word count and `<25%` cross-cluster 5-gram Dice overlap (`#207`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `#mobileNavDrawer` scroll containment (`website/tools.html:60`) and `nav.js:530` desktop resize leak:** Add `max-h-[calc(100vh-72px)] overflow-y-auto` to `#mobileNavDrawer` (`drawerOverflowY: "visible" -> "auto"`), and update `website/nav.js:528-548` to clear inline `drawer.style.display` / `document.body.style.overflow` via a `matchMedia('(min-width: 768px)')` resize listener.
2. **[P0 | Effort: Low | Impact: High]** **Add `gtag.js` (`G-7D28EEMNXX`) and `pricing-config.js?v=aa3a77f1` to `<head>` (`website/tools.html:33-35`), and wrap hardcoded `£74.99/yr` (`lines 87, 98, 103`) in `<span data-price="annualStr">`:** Fixes broken analytics funnel attribution and 7-currency localization parity `[TRIBUNAL_CANDIDATE: ga4_disclosure_rule]`.
3. **[P1 | Effort: Low | Impact: High]** **Fix `13` `<24×24px` tap targets at `390px` (`website/tools.html:39, 109–123`):** Add `min-h-[44px] inline-flex items-center` on footer links (`lines 110–122`) and `min-h-[44px]` on the brand logo link (`line 39`) to pass WCAG 2.2 SC 2.5.8 Target Size.
4. **[P1 | Effort: Low | Impact: Med]** **Rewrite premature `<aside>` headline (`line 96`) and add `.rack-telemetry-bar` + scope badges on cards (`lines 83–87`):** Replace `"Fix Detected Exposure..."` with neutral discovery-to-action framing (`"Ready to Scan Your Whole Wi-Fi or Lock Flat Pricing?"`) and make card #5 match the grid cleanly (or add a 6th card / metadata summary tile so no single card spans awkwardly).
5. **[P1 | Effort: Low | Impact: Med]** **Restore consistent `#navDropdownBtn` ("Compare & Free Tools") and `#langDropdownBtn` (`tools.html:43-50`) + align `<html lang="en-GB">` (`line 2`):** Eliminates navigation chrome jumps when moving between `/tools` and `/tools/*`.
6. **[P2 | Effort: Low | Impact: Med]** **Refresh stale `?v=` cache-busters (`style.css?v=a9a7265c`, `nav.js?v=91af9eb5`), add `#direct-answer` (`40–60`w), and queue `/tools` for `sitemap.xml` post-freeze** `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]`.
