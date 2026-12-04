# Page Audit: `tools--whats-on-my-wifi`

## 1. Header Metadata
- **Slug:** `tools--whats-on-my-wifi`
- **URL Route:** `/tools/whats-on-my-wifi`
- **File Path:** `website/whats-on-my-wifi.html` (`476` lines)
- **Category:** `landing-seo` (Interactive MAC OUI Translator & Free 30-Second Scanner Funnel)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, `tailwind.min.css?v=fbbf784c`, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`, `gtag.js` `G-7D28EEMNXX`)
- **Overall Grade:** **C-** (*Strong Homeowner Hook Damaged by `.glass-nav` Clipping, 5s-vs-30s Drift, Dropped Telemetry & Bundle Link Omission* — `.glass-nav` overlaps `.rack-telemetry-bar` by **`9/13/29px`** across `1440/768/390px`, `5-second` (`lines 144, 420`) conflicts with canonical `30-second` (`181, 183, 324, 326`), `Get VPN + Wi-Fi Radar (£1.99 Trial)` (`line 193`) hardcodes GBP and omits `&addon=wifi_radar`, `CHIP_KEYWORDS` (`398–404`) early-returns before `POST /api/tools/telemetry` (`423`), `OUI_VENDORS` (`360–378`) holds only `17` OUIs, `og:image:alt` is duplicated (`23–24`), `operatingSystem` (`34`) lists `iOS` unconditionally, `#direct-answer` container is missing, and `13` tap targets are `<24×24px` at `390px`)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C**
  - **Pillar B (Content Quality & UX Writing):** **C+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C-**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), **fixed `.glass-nav` (`73px`) overlaps `div.rack-telemetry-bar.mb-6` by `9px`** (`<main>` uses `py-12 md:py-16` at `line 126`), `h1/h2/h3: 48px / 20px / 18px` (`0` skips), `2` prose blocks `>75ch` (`max: 97ch`, `median: 61ch`), `13` non-prose targets `<24×24px` (`15 <44×44px`), `1` table (masked), `0` real contrast failures.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `div.rack-telemetry-bar.mb-6` by `13px`** (`top: 64px`), `1` prose block `>75ch` (`max: 97ch`, `median: 39ch`), `13` targets `<24px` (`15 <44px`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `div.rack-telemetry-bar.mb-6` by `29px`** (`top: 48px`), `h1/h2/h3: 30px / 18px / 16px`, `maxCharsPerLine: 44` (`median: 42`), `13` non-prose targets `<24×24px` (`15 <44×44px`), `1 / 1` table (`375px` vs `308px` parent, masked via `.edge-scroll-mask`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **H1 & Plain-English Chip Table (`lines 140–145, 207–283`):** Highly distinctive SWEEPR angle—translating cryptic Fing/router chip labels (`Espressif Inc.`, `Tuya Smart`, `Murata Manufacturing`, `Hon Hai Precision`, `Shenzhen Bilian`) into household items (`Ring Chime`, `Nintendo Switch`, `PS5`, `Airbnb hidden camera RTSP :554`), plus the Private MAC Address rule (`2, 6, A, E` second hex character, `line 277–280`).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Live WAN gateway check (`/api/tools/network-check`, `433–437`), real `Private Wi-Fi Address` nibble detector (`412–415`), `10`-row OUI cheat sheet (`222–281`), and honest disclosure (`line 185`: *"Web browsers cannot read Layer-2 ARP tables directly"*).
  - **Gaps:**
    1. **Thin 17-OUI Lookup Table (`lines 360–378`):** `OUI_VENDORS` contains only `17` 6-character hex prefixes! Almost any real MAC address pasted from a user's router falls into the generic `else` fallback (`line 420`), which turns into a download upsell—weakening the "browser utility" promise unless expanded or transparently scoped (`"Curated Smart-Home & Camera OUI Index"`).
    2. **Unverified Badge Feature Pills (`lines 155–159`):** `Doorbell Mode Ready`, `RTSP Camera Check`, and `Bedtime Pause` appear inside the *WAN Gateway* card (`151–160`) with zero explanation of what they mean until the bottom table (`262, 268`) and no screenshot proof of the desktop scanner UI.
    3. **Runbook DNS Drift (`website/nav.js:882`):** Exported `.txt` runbook emits `10.66.0.1` instead of `10.64.0.1` (`250`).
- **Mechanism Over Adjectives:** Excellent concrete mechanisms (`IEEE OUI`, `RTSP :554/:8554`, `ONVIF :8000`, `Layer-2 ARP & mDNS`, `Private Wi-Fi Address` `2/6/A/E`).
- **Opinionated POV:** Sharp critique of legacy scanner apps like Fing (`line 209`) showing factory microchip makers instead of recognizable household names.
- **AI Clichés Detected:** `4` em-dashes (`144, 361, 363, 414, 420`); `0` banned buzzwords.
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Duration & Naming Drift (`5-second` vs `30-second`):** `line 144` (`"5-second Wi-Fi Guard Scanner"`) and `line 420` (`"5-second plain-English..."`) contradict `lines 181, 183, 324, 326` and canonical `"30-second Home Wi-Fi Device Scanner"` (`protected-registry.json:2524`).
  - **CTA Bundle & Currency Mismatch (`lines 192–194`):** Button text says **`Get VPN + Wi-Fi Radar (£1.99 Trial)`** (hardcoded GBP, no `data-price`), yet `href` (`192`) is `/order?plan=monthly&offer=intro&utm_source=whats_on_wifi...` **without `&addon=wifi_radar`**! Because add-ons are unchecked by default (`#212`), clicking `"Get VPN + Wi-Fi Radar"` takes users to `/order` *without* Wi-Fi Radar selected!
  - **Dropped Telemetry on Quick Chips (`lines 398–404` vs `423–427`):** `quickChipLookup()` calls `lookupMacVendor()`, which hits `CHIP_KEYWORDS` (`398–404`) and `return`s early on `line 402`—never reaching `fetch('/api/tools/telemetry')` (`423–427`)!
  - **Entity / OS / Meta Issues:** JSON-LD `operatingSystem` (`line 34`) lists `iOS` unconditionally (`#220/#240` conflict); **duplicate `<meta property="og:image:alt">`** at `lines 23–24`; `line 327` grammar typo (`"pause kids Wi-Fi"` missing apostrophe vs `144` `kids' consoles`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | Interactive WAN + OUI widget sits high (`148–175`), **but** `.rack-telemetry-bar` (`127`) is clipped `9–29px` by `.glass-nav`, and `#direct-answer` `<div id="direct-answer">` is missing (`209` uses inline `<strong>Direct Answer:</strong>` inside a lower card). |
| **B2. Scannability** | **Needs Work** | `2` prose blocks `>75ch` at `1440px` (`max: 97ch`, `lines 144, 209`); chip/result area (`161–174`) works well. |
| **B3. Plain Everyday Language** | **Pass** | Translates `OUI`, `Espressif`, `Murata`, `RTSP :554`, and `MAC randomization` (`2/6/A/E`) into plain household terms (`Smart Plug`, `Nintendo Switch`, `iPhone`). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Translate` (`165`) and `Download Free Scanner` (`190`) are clear; `Get VPN + Wi-Fi Radar (£1.99 Trial)` (`193`) misleads because `&addon=wifi_radar` is omitted from `/order`. |
| **B5. User Outcomes Over Features** | **Pass** | Anchors on concrete homeowner & traveler anxiety (`spot intruders, Airbnb hidden cameras, and pause kids' consoles at bedtime`, `144`). |
| **B6. Progressive Disclosure** | **Pass** | Quick chips (`168–171`) -> custom MAC input (`164`) -> free desktop LAN scanner handoff (`178–196`) -> 10-row reference cheat sheet (`212–283`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | `164` placeholder (`24:6F:28`) is helpful, **but** `line 420` fallback fails to tell users *why* a random real-world MAC wasn't matched (`"curated 17-prefix sample"` vs full IEEE database in desktop app), and `line 193` omits `£12.49/mo + £1.99/mo` renewal rate. |
| **B8. Consistent Voice / Tone** | **Pass** | Approachable, practical, anti-jargon voice. |
| **B9. Conversational "You/Your" Framing** | **Pass** | `"Your Current Wi-Fi WAN Gateway"`, `"What's on My Wi-Fi?"`, `"from your router"`. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `"Free 30s Wi-Fi Scanner"` (`75, 181, 185, 190, 326, 330`) and splits `Direct Answer:` into `line 209` without `#direct-answer`; `#sweeprDiagnosticExportBar` (`nav.js:823`) appends a generic WireGuard/MTU runbook (`10.66.0.1`) at the bottom of a Wi-Fi device translator. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Visual Bug — `.glass-nav` Clipping (`9px` / `13px` / `29px`):**
  - `website/style.css:119` (`position: fixed`) overrides `sticky` (`line 59`), while `<main class="... py-12 md:py-16">` (`line 126`) only pads `48px` (`390px`) / `64px` (`768px`, `1440px`), clipping `.rack-telemetry-bar` (`127–135`) by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **Craft, Semantics & Tap Targets:**
  - Table (`212–283`, `375px` vs `308px` at `390px`) is properly wrapped in `.edge-scroll-mask` (`211`); quick chips (`168–171`) and input (`164–165`) properly use `min-w-[48px] min-h-[48px]`.
  - **Tap Targets (`390px`):** `13 <24×24px` (`15 <44×44px`), all in footer (`339–351`, `16px` tall), Google Preferred Sources badge (`354`), and header brand link (`61`).
  - **Prose Measure (`1440px`):** `2` blocks `>75ch` (`max: 97ch`).
  - **Out-of-Place Feature Badges (`lines 155–159`):** `Doorbell Mode Ready`, `RTSP Camera Check`, `Bedtime Pause` pills sit inside the *WAN Gateway IP* box (`151–160`) where they look like unclickable status badges for a browser-side WAN IP check that doesn't actually scan RTSP or LAN devices!

### What to Delete / Cut
- **Delete Duplicate `<meta property="og:image:alt">` (`website/whats-on-my-wifi.html:23` or `24`):** Keep only the page-specific `line 24` (`What's on My Wi-Fi? Free 30-Second Home Wi-Fi Scanner`).
- **Delete Misplaced Static Pills (`lines 155–159`) from Card 1 (`Your Current Wi-Fi WAN Gateway`):** A browser WAN IP check cannot run RTSP Camera Checks or Doorbell Mode; move those capabilities into the Desktop Scanner Handoff (`178–187`) so Card 1 stays purely factual.
- **Delete `"5-second"` time drift (`lines 144, 420`):** Replace with canonical `"30-second"`.
- **Delete `"Wi-Fi Guard"` naming drift (`lines 144, 256, 420`):** Standardize on `SWEEPR Home Wi-Fi Scanner` / `Wi-Fi Radar`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Fixed `.glass-nav` clips `.rack-telemetry-bar` by `9/13/29px` (`59, 126`). |
| | 2. Common Region | **Pass** | Clean 2-panel top card (`150–175`), dark handoff (`178–196`), and Top 10 cheat sheet (`200–285`). |
| | 3. Proximity | **Needs Work** | Footer links (`339–351`) lack `>=24px` vertical tap height at `390px`. |
| | 4. Prägnanz (Simplicity) | **Pass** | Clear visual structure from quick chips -> MAC input -> cheat sheet table. |
| | 5. Similarity | **Pass** | Quick chip buttons (`168–171`) and guide cards (`293–316`) maintain uniform styling. |
| | 6. Uniform Connectedness | **Pass** | Chip bar (`167–172`) connects directly above `#macResultBox` (`173`). |
| | 7. Von Restorff Effect | **Pass** | Amber warning highlight on `Shenzhen Bilian` (`171, 265`) and `Hikvision` (`271`) draws immediate eye attention to camera risk. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Pass** | `4` curated quick chips (`168–171`) + `1` text field (`164`). |
| | 9. Chunking | **Pass** | Separates WAN check, OUI translator, desktop scanner, and 10-row OUI table cleanly. |
| | 10. Cognitive Bias (Trust/Honesty) | **Needs Work** | Putting `RTSP Camera Check` / `Bedtime Pause` pills inside the browser WAN IP card (`155–159`) + claiming `5-second` (`144`) vs `30-second` (`183`) + `17`-prefix limit (`360–378`) creates slight capability ambiguity. |
| | 11. Cognitive Load | **Pass** | Translates intimidating MAC/chip hex strings into everyday devices (`Smart Plug`, `Nintendo Switch`). |
| | 12. Flow | **Needs Work** | `29px` mobile header clipping (`126`) + hitting an unhandled OUI (`420`) with only `17` entries in `OUI_VENDORS` breaks lookup flow for real pasted MACs. |
| | 13. Goal-Gradient Effect | **Pass** | Instant chip test -> paste own MAC -> download 30s local ARP scanner (`178–196`). |
| | 14. Hick's Law | **Pass** | Clean dual path (`Download Free Scanner` vs `Get VPN + Wi-Fi Radar`) in `189–194`. |
| | 15. Mental Model | **Pass** | Explains *why* routers show `Espressif` / `Murata` instead of `Ring` / `Nintendo` (`209`). |
| | 16. Miller's Law | **Needs Work** | `10` table rows (`222–281`) work well as a reference sheet, while `13` footer links (`339–351`) exceed `7 ± 2`. |
| | 17. Peak-End Rule | **Pass** | Ends with clear `<aside>` (`319–334`) inviting a live 30s LAN scan. |
| | 18. Selective Attention | **Pass** | `Shenzhen Bilian` amber badge (`171`) focuses attention on the #1 Airbnb hidden-camera chip. |
| | 19. Serial Position Effect | **Pass** | Interactive translator sits above the fold (`148–175`); static SEO cheat sheet below (`200–285`). |
| | 20. Working Memory | **Pass** | Private MAC hex rule (`2, 6, A, E` at `277–280`) is evaluated automatically in JS (`413`). |
| | 21. Zeigarnik Effect | **Pass** | `"Scan all 20+ connected devices on your home Wi-Fi"` (`183`) triggers curiosity about unseen LAN devices. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Instant `<1ms` local OUI/keyword lookup. |
| | 23. Fitts's Law | **Needs Work** | Quick chips (`168–171`), input (`164`), and button (`165`) properly use `min-w-[48px] min-h-[48px]`, **but** `13` footer/header targets at `390px` are `<24×24px` (`15 <44×44px`). |
| | 24. Jakob's Law | **Needs Work** | Omits `#navDropdownBtn` and `#langDropdownBtn` present on `leak-test`; `.glass-nav` clips `<main>` (`126`). |
| | 25. Occam's Razor | **Needs Work** | Misplaced feature pills in Card 1 (`155–159`) and duplicate `og:image:alt` (`23–24`). |
| | 26. Paradox of the Active User | **Pass** | Pre-runs WAN check (`430–438`) and offers 1-click sample chips (`168–171`) with zero tutorial barrier. |
| | 27. Pareto Principle | **Needs Work** | `17` OUI entries (`360–378`) cover too small a fraction of common consumer routers/phones (Apple, Intel, Realtek, Broadcom, MediaTek, Sonos, Ring, Netgear missing from `OUI_VENDORS`). |
| | 28. Parkinson's Law | **Pass** | 1-click chips demonstrate the translator in `<2` seconds. |
| | 29. Postel's Law | **Needs Work** | Normalizes colons/hyphens/case (`405`), **but** `193` hardcodes GBP (`£1.99 Trial`) and `414` (`"Enable Doorbell Mode"`) misses non-Apple/Android context. |
| | 30. Tesler's Law | **Pass** | Automatically parses the IEEE locally-administered bit (`2, 6, A, E` at `412–415`) so users never have to do bitwise math. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Fail** | **`Get VPN + Wi-Fi Radar (£1.99 Trial)`** (`193`) omits `&addon=wifi_radar` from `/order?plan=monthly&offer=intro` (`192`), dropping the Wi-Fi Radar add-on on arrival! |
| | 32. Visibility of System Status | **Needs Work** | `CHIP_KEYWORDS` early return (`402`) drops `/api/tools/telemetry`; `nav.js:530` mobile drawer resize leak. |
| | 33. Error Prevention | **Needs Work** | `py-12` causes `9–29px` nav overlap (`126`); `nav.js:882` runbook prints `10.66.0.1`; `327` grammar typo (`kids Wi-Fi`). |
| | 34. Fogg Behavior Model | **Pass** | High motivation (Airbnb cameras / unknown LAN devices) + 1-click chips + clear free desktop download (`189`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Maps **Stage 1 (Discovery)** -> **Free Diagnostic Hook** (`/download` 30s local LAN scanner) -> **Stage 2 (Trial + Wi-Fi Radar Add-on)**. Currently breaks Stage 2 handoff because `line 192` drops `&addon=wifi_radar`.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Instant browser lookup for the 6 keywords + 17 OUIs; honest disclosure (`185`) that browsers cannot read Layer-2 ARP tables directly bridges into the `~723 KB` Windows (`~7.6 MB` macOS / `~14.6 MB` Android) download.
  2. **Self-Serve to Support Handoffs:** Strong 6-card Wi-Fi & router guide mesh (`292–317`), though missing `/support` link outside mobile drawer (`120`).
  3. **Lifecycle Messaging Alignment:** Broken on `line 192–193` (`&addon=wifi_radar` omitted, GBP hardcoded without `£12.49/mo + £1.99/mo` renewal disclosure) and `5s` vs `30s` timing drift (`144, 420` vs `181, 183`).
  4. **Involuntary Churn Prevention:** N/A (acquisition tool).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`), table masked (`375px` vs `308px` at `390px`).
  - **Nav Overlap (`9px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` overlaps `.rack-telemetry-bar` (`127`) because `<main>` uses `py-12 md:py-16` (`126`).
  - **Prose Measure (`1440px`):** `2` blocks `>75ch` (`max: 97ch`); `768px`: `1 >75ch` (`max: 97ch`).
  - **Tap Targets (`390px`):** `13 <24×24px`, `15 <44×44px` (`61, 339–354`).
- **Privacy & Legal Irony Check:** JSON-LD `operatingSystem` (`line 34`) lists `iOS` unconditionally despite Apple App Store being pre-launch (`#220/#240` conflict). Canonical `SWEEPR VPN (UK Sole Trader)` (`356`) and `gtag.js` (`49–55`) align with `privacy.html`.
- **OS/Desktop Edge States:** `line 185` thoughtfully lists exact sizes (`~723 KB SWEEPR Windows app (~7.6 MB macOS / ~14.6 MB Android)`), yet omits iOS fallback (`.mobileconfig` / WireGuard QR).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`52` chars ✅), `<meta desc>` (`147` chars ✅), `speculationrules` (`440–474` ✅), `WebApplication` + `BreadcrumbList` JSON-LD (`34` ✅), `0` heading skips ✅.
  - **Duplicate `og:image:alt` (`lines 23–24`)** and **missing `<div id="direct-answer">`** (`209` uses inline `<strong>Direct Answer:</strong>`).
  - **Stale Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Contrast passes (`0` real failures), **FAIL** on SC 2.5.8 Target Size (`13` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Duration & Naming Drift (`website/whats-on-my-wifi.html:144, 420`)
- **Before (`lines 144, 420`):**
  > `144`: `Instead of showing cryptic microchip codes like Espressif Inc. or Murata, translate any unknown router entry into plain English below — or run our free 5-second Wi-Fi Guard Scanner to spot intruders, Airbnb hidden cameras, and pause kids' consoles at bedtime.`
  > `420`: `Hardware OUI ${prefix}: Standard IEEE Registered NIC — Run the free SWEEPR Wi-Fi Guard Scanner for 5-second plain-English mDNS/UPnP name translation.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Align `"5-second"` -> `"30-second"` and `"Wi-Fi Guard Scanner"` -> `"Home Wi-Fi Scanner"` (`144, 420`) to match canonical product truth (`protected-registry.json:2524`) and `lines 181, 183, 324`.
  - *Round 2 (Critique — Pillar A + B2/B10):* Shorten `line 144` from `97ch` to fit comfortably under `75ch` while keeping concrete chip examples (`Espressif`, `Murata`) and Airbnb camera / kids' console outcomes.
  - *Round 3 (Refine — Critic Sign-off):* Approved—eliminates timing drift, tightens measure, preserves voice.
- **A-grade Final Iterated Rewrite:**
  > `144`: `Decode cryptic router chip names (<code>Espressif</code>, <code>Murata</code>, <code>Bilian</code>) below—or run our free 30-second Home Wi-Fi Scanner to spot unknown devices, Airbnb cameras, and pause kids' consoles.`
  > `420`: `Hardware OUI ${prefix}: Registered IEEE network chip. Run the free 30-second SWEEPR Home Wi-Fi Scanner to resolve its live mDNS/UPnP device name on your LAN.`

### Item 2: Bundle CTA Missing `&addon=wifi_radar` & GBP Hardcoding (`website/whats-on-my-wifi.html:192-194`)
- **Before (`lines 192–194`):**
  > `href="/order?plan=monthly&offer=intro&utm_source=whats_on_wifi&utm_medium=tool_bridge&utm_content=wifi_radar_bundle"` -> `Get VPN + Wi-Fi Radar (£1.99 Trial)`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add `&addon=wifi_radar` to `href` (`192`), replace hardcoded `£1.99` with `<span data-price="introStr">£1.99</span>` + `<span data-price="addonMonthlyStr">+£1.99</span>`, and clarify renewal terms.
  - *Round 2 (Critique — Pillar B4/B7 + UX Copy):* Keep button concise (`Get VPN + Wi-Fi Radar`) while putting exact pricing (`£1.99 + £1.99 Month 1, then £12.49 + £1.99/mo`) in a single crisp micro-line beneath or inside `line 185` so the button doesn't wrap onto 3 lines on mobile.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `href="/order?plan=monthly&offer=intro&addon=wifi_radar&utm_source=whats_on_wifi&utm_medium=tool_bridge&utm_content=wifi_radar_bundle"` -> `Get VPN + Wi-Fi Radar (<span data-price="introStr">£1.99</span> 1st Mo)`
  > Microcopy addition (`185`): `...or bundle WireGuard VPN + Wi-Fi Radar (<span data-price="introStr">£1.99</span> + <span data-price="addonMonthlyStr">+£1.99</span> Month 1; renews <span data-price="monthlyStr">£12.49</span> + <span data-price="addonMonthlyStr">+£1.99</span>/mo).`

### Item 3: `<aside>` Grammar Typo (`website/whats-on-my-wifi.html:327`)
- **Before (`line 327`):**
  > `Go beyond static MAC lookups: download SWEEPR to discover active LAN hosts, probe RTSP camera ports, and pause kids Wi-Fi.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix missing apostrophe (`kids'` Wi-Fi) and replace `"active LAN hosts"` jargon with `"every live device on your Wi-Fi"`.
  - *Round 2 (Critique — Pillar B3/B5):* Clarify Windows/macOS/Android availability (`iOS App Store pre-launch`).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `Go beyond static MAC lookups: run the free 30-second Windows/macOS/Android scanner to list every device on your Wi-Fi, probe camera ports (:554), and pause kids' consoles.`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — JSON-LD `operatingSystem` (`line 34`):** Lists `iOS` unconditionally despite Apple App Store being `PRE-LAUNCH / NOT YET LIVE`.
- **`[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]` — Chip Telemetry Early Return (`lines 398–404`) & `&addon=wifi_radar` (`line 192`):** Fixing `lookupMacVendor()` to post `/api/tools/telemetry` on chip clicks and adding `&addon=wifi_radar` to `line 192` affects CRM telemetry counts (`diagnosticScans7d`) and `/order` add-on checkout funnel attribution (`#212`, `#250`).
- **`[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Missing `<div id="direct-answer">` (`40–60`w):** Promoting `line 209` into `<div id="direct-answer">` (40–60w) with E-E-A-T byline aligns with `#250` while preserving `<25%` cross-cluster overlap (`#207`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `9px`/`13px`/`29px` `.glass-nav` overlap (`website/whats-on-my-wifi.html:126`):** Change `py-12 md:py-16` to `pt-28 pb-16` so `.rack-telemetry-bar` (`127–135`) sits cleanly below the fixed `73–77px` navbar across `1440/768/390px`.
2. **[P0 | Effort: Low | Impact: High]** **Add `&addon=wifi_radar` and `data-price` spans on `lines 192–194` + disclose renewal terms:** Ensures clicking `"Get VPN + Wi-Fi Radar"` actually pre-selects the Wi-Fi Radar add-on on `/order` and respects all 7 currencies.
3. **[P1 | Effort: Low | Impact: High]** **Fix `5-second` / `Wi-Fi Guard` drift (`lines 144, 256, 420` -> `30-second` / `Home Wi-Fi Scanner`), fix `kids Wi-Fi` -> `kids' Wi-Fi` (`327`), and log telemetry on chip clicks (`398–404` -> `423`):** Restores canonical product naming and captures chip usage telemetry `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]`.
4. **[P1 | Effort: Low | Impact: High]** **Fix `13` `<24×24px` tap targets at `390px` (`lines 61, 339–354`) and remove duplicate `og:image:alt` (`line 23`):** Restores WCAG 2.2 SC 2.5.8 compliance and valid OpenGraph metadata.
5. **[P1 | Effort: Med | Impact: Med]** **Expand `OUI_VENDORS` (`lines 360–378`) from `17` to top ~50–100 consumer router/phone/IoT prefixes (Apple, Intel, Netgear, Sonos, Ring, Nest, Sony) & remove misplaced static pills (`155–159`) from the WAN card:** Reduces generic fallback upsells (`420`) and improves genuine utility.
6. **[P2 | Effort: Low | Impact: Med]** **Qualify `iOS` pre-launch in JSON-LD (`34`), promote `209` to `<div id="direct-answer">` (`40–60`w), constrain `97ch` prose (`max-w-[68ch]`), fix `nav.js:882` `10.66.0.1` -> `10.64.0.1`, and refresh `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`).**
