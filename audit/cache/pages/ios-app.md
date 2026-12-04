# Page Audit: `ios-app` (`/ios-app`)

## 1. Header Metadata
- **Slug:** `ios-app`
- **URL Route:** `/ios-app`
- **File Path:** `website/server.mjs:3718-3740, 4651-4661` + `website/vpn-mobile-ui.mjs:1-1083`
- **Category:** `app-portal`
- **Overall Grade:** **D**
- **Pillar Grades:** A: **C** | B: **C-** | C: **C** | D: **D** | E: **D**
- **Viewport Status (`1440/768/390`):** `200 OK` across `1440/768/390` in both light (`ios-app`) and dark (`cond:ios-app-dark`) themes (`0px` overflow, `0` consoleErrors, `0` brokenImages). **Critical M2 Failures:** (1) `blocksPinchZoom: true` (`maximum-scale=1,user-scalable=no` at `website/vpn-mobile-ui.mjs:5` — WCAG 1.4.4 Fail); (2) Light-mode WCAG 1.4.3 contrast failure **`3.76:1` < `4.5:1`** on `<span>VPN</span>` (`rgb(5,150,105)` on `rgb(255,255,255)` at `vpn-mobile-ui.mjs:506` across `1440/768/390`; dark mode passes `minContrast: 5.15:1` post-transition); (3) `headingSkips: ["missing_h1"]` (uses `<div id="statusHeadline">` at `553` instead of `<h1>`); (4) **`1` target `< 24×24px`** (`/dashboard` link `62.3×15px` inside `preLaunchBanner` at `server.mjs:3719`) and **`5` targets `< 44×44px`** (`#quickCountryStrip` 4 quick-pick buttons at `85×33px` on `390px`, `110.5×33px` on `1440/768`, at `vpn-mobile-ui.mjs:567-570`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:** Mixed. The `#preLaunchBanner` (`website/server.mjs:3719`), `10.64.0.1 + 1.1.1.2` DNS shield (`vpn-mobile-ui.mjs:622`), `UDP 51820` / `UDP 443` toggle (`586-590, 632`), `MTU 1380` `.conf` export (`681`), and `8` real POPs (`732-741`) are SWEEPR-specific. However, the core home state (`"Protection is Paused"` / `"TAP TO CONNECT"` at `553, 560`) swaps 1:1 with any mobile VPN clone—and worse, **pretends to be a live 1-tap tunnel toggle in a web browser where Safari cannot start a WireGuard tunnel**.
- **Proof of Work Gaps:**
  - `#view-servers` (`604`) claims `"Zero-log RAM-only WireGuard gateways"` without linking `/warrant-canary` or showing real `/api/proof/live-stats` latency ms (`SERVERS` at `732-741` only displays `Online`/`Offline`, `850`).
  - No step-by-step visual or numbered flow explaining *why* iOS currently pairs Safari Web App + Encrypted DNS `.mobileconfig` with the free **WireGuard App Store client** while the native SWEEPR iOS app (`apps/mobile-ios`) finishes App Store review.
- **Mechanism Over Adjectives:** Good technical accuracy in `view-shields` (`10.64.0.1 + 1.1.1.2`, `UDP 443` vs `UDP 51820`, `MTU 1380`), though `Shields` tab still exposes an unrequested `/order` paywall (`645-649`) even inside an installed iOS webclip!
- **Opinionated POV:** Weakened by **UI theater**: `#powerOrb` (`558-561`) visually imitates a native OS VPN switch (`"TAP TO CONNECT"`), yet tapping it on iOS downloads a `.mobileconfig` file and tells the user to open another app (`970-973`), while tapping it on desktop patches labels to `"EXPORT .CONF"` (`server.mjs:3720`) without actually downloading a `.conf` file!
- **AI Clichés Detected:** `"Power Orb Shield"` (`vpn-mobile-ui.mjs:522`), `"MomentOfProofPaywall"` (`645`), and generic `"Protection is Paused"` (`553`) copied from Android webview mockups.
- **Cross-Page / Truth Inconsistencies (`protected-registry.json` & runtime):**
  1. **Orphaned Android Naming & Dead Regex Patches (`website/vpn-mobile-ui.mjs:1, 743, 821, 977-982` & `website/server.mjs:3726-3740`):** The shared template is exported as `VPN_ANDROID_HTML`, stores `sweepr_and_id` in `localStorage` (`821`), and `renderStandaloneIosVpnApp()` (`server.mjs:3726-3740`) mutates it with 9 `.replace()` calls—**4 of which are dead no-ops** (`'OPEN ANDROID APP'`, `'READY FOR ANDROID VPN'`, `'Opening SWEEPR Android App...'`, `'Launching SWEEPR VPN Android app...'` at `3734-3737` fail to match because `3730-3733` already replaced lines `977-982`!) and **2 more are dead** (`devOs` / `plat` at `3738-3739` where `plat` doesn't exist anywhere in `vpn-mobile-ui.mjs` and `devOs` uses `'` without matching `903` cleanly if formatted differently).
  2. **Non-iOS Desktop Tap Promise Broken (`website/server.mjs:3720-3724`):** When a desktop/Android browser opens `/ios-app` and taps `#powerOrb`, `nonIosFallback` sets `lbl.textContent = 'EXPORT .CONF'` (`3720`) and shows a toast (`3724`) instead of triggering `exportRouterWgConf()` (`1026`).
  3. **Orphaned Hamburger Drawer (`website/vpn-mobile-ui.mjs:519-541, 800-808`):** `#drawerBackdrop`, `#drawerMenu`, `toggleDrawer()`, and `closeDrawer()` are shipped in HTML/CSS/JS, **but `.topbar` (`502-516`) contains zero button calling `toggleDrawer()`**, making the drawer completely unreachable!
  4. **Hardcoded Production `API_BASE` (`website/vpn-mobile-ui.mjs:720, 906` vs `857, 1009, 1036`):** `activateDevice()` (`906`) posts to hardcoded `'https://sweeprvpn.com'` (`720`), whereas `fetchLiveMobileServers()` (`857`), `runInAppLeakCheck()` (`1009`), and `exportRouterWgConf()` (`1036`) use relative `/api/...` paths—breaking local/staging activation tests and creating CORS issues outside `sweeprvpn.com`.
  5. **Inconsistent `localStorage` Key Names (`vpn-mobile-ui.mjs:914-915` vs `server.mjs:7041-7044`):** `/ios-app` reads/writes `sweepr_key`, `sweepr_email`, `sweepr_and_id`, whereas `/pair` reads/writes `sweepr_vpn_code`, `sweepr_vpn_license_key`, `sweepr_vpn_email`, `sweepr_vpn_device_id`! Pairing via `/pair` on iPhone Safari does NOT pre-populate `/ios-app`'s `codeInput` (`1070`)!

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Status | Line-Referenced Evidence |
|---|---|---|
| **B1. Front-load information (Inverted Pyramid & F-pattern)** | **Pass** | Pre-launch banner (`server.mjs:3719`), status header (`551-555`), Power Orb (`557-562`), and location deck (`564-595`) follow clean mobile-app hierarchy. |
| **B2. Scannability** | **Pass** | Compact 4-tab bottom-nav mobile shell (`460px` max-width `206`), clear cards, tabular monospace telemetry (`73-76`). |
| **B3. Plain everyday language for networking jargon** | **Needs Work** | `10.64.0.1 + 1.1.1.2` (`622`), `UDP 51820` / `UDP 443` (`588, 632`), `MTU 1380` (`681`), `RTSP/ONVIF` (`654`), and `.mobileconfig` vs `.conf` (`3719`) assume deep networking fluency without plain-English explanation. |
| **B4. Action-oriented labels** | **Fail** | `#powerOrb` reads `"TAP TO CONNECT"` (`560`), falsely promising an in-browser VPN tunnel instead of `"Download iOS Profile"` or `"Export WireGuard Profile"`; non-iOS fallback sets `"EXPORT .CONF"` (`server.mjs:3720`) without exporting `.conf`. |
| **B5. User outcomes over features** | **Needs Work** | `view-shields` explains outcomes well (`traverse strict campus & hotel Wi-Fi firewalls` at `633`), but home screen (`552-560`) focuses on fake connect state rather than outcome (`Import into WireGuard app in 2 taps`). |
| **B6. Progressive disclosure** | **Needs Work** | `.conf` router export sits cleanly inside `<details>` (`675-684`), **but** `#drawerMenu` (`519-541`) duplicates the bottom 4-tab nav (`698-715`) while being completely unreachable. |
| **B7. Helpful microcopy at friction points** | **Needs Work** | Installing a `.mobileconfig` on iOS requires **2 unintuitive Apple steps** (`Safari -> Allow` then `Settings -> General -> VPN & Device Management -> Install`), which is crammed into a tiny `11.5px` subline (`971`) *only after* tapping the orb, with zero step-by-step guidance beforehand. |
| **B8. Consistent voice / context-adapted tone** | **Needs Work** | Honest pre-launch disclosure (`server.mjs:3719`) clashes with pretend native-app copy (`"Protection is Paused"` / `"TAP TO CONNECT"` at `553, 560`). |
| **B9. Conversational "you/your" framing** | **Pass** | Uses `"your WireGuard / Apple VPN configuration profile"`, `"your connection"`, `"your account"` (`615, 642, 665`). |
| **B10. Eliminate redundancy** | **Needs Work** | Appearance theme switcher exists in 3 places: `.topbar` icon (`511`), dead `#drawerMenu` (`537`), and `Profile` tab (`686-694`). Quick country strip (`566-571`) + Location card (`573-582`) duplicate country selection on the home view. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Data-Ink Ratio:** Strong Concentric Geometry (`20px` outer - `10px` pad = `10px` inner on `.c3-location-card` at `300-306`), clean dual light/dark Mineral Paper & Anodized Obsidian theme tokens (`10-62`), and crisp inline SVG flags (`722-730`).
- **Polish & Accessibility Defects:**
  - **Light-mode Contrast Fail (`3.76:1`):** `.brand` `<span>VPN</span>` (`506`) uses `color: var(--accent)` (`#059669`) on `--glass` white instead of `var(--accent-fg)` (`#065f46`, `7.68:1`).
  - **Zoom Lock (`vpn-mobile-ui.mjs:5`):** `maximum-scale=1,user-scalable=no` blocks pinch-to-zoom (`blocksPinchZoom: true` in M2).
  - **Missing `<h1>`:** Top status headline is `<div id="statusHeadline">` (`553`).
  - **Small Tap Targets:** `#quickCountryStrip` buttons (`567-570`) are `33px` tall (`< 44px` Fitts); `/dashboard` inline link (`server.mjs:3719`) is `15px` tall (`< 24px` WCAG 2.2 `2.5.8`); `.nav-tab` (`457-470`) is clean (`~52px` tall) and `.icon-btn` is `44×44px` (`112-113`).
  - **`user-select: none` on `body` (`86`):** Blocks iOS users from copying their exit IP/ISP diagnostic output (`#inAppDiagOut` at `644`).
  - **1440px Desktop Viewport:** `max-width: 460px` (`206`) sits centered in a huge empty 1440px viewport with full-width fixed topbar/bottom-nav (`90-105, 441-456`) stretching across 1440px—visually awkward on desktop.

### What to Delete / Cut
1. **Delete `maximum-scale=1,user-scalable=no` from `<meta name="viewport">` (`website/vpn-mobile-ui.mjs:5`)** — replace with `width=device-width,initial-scale=1,viewport-fit=cover` (critical WCAG 1.4.4 fix).
2. **Delete orphaned `#drawerBackdrop`, `#drawerMenu`, `.drawer*` CSS, `toggleDrawer()`, `closeDrawer()` (`website/vpn-mobile-ui.mjs:158-200, 518-541, 800-808`)** — unreachable dead code that duplicates the 4-tab bottom nav (`698-715`).
3. **Delete dead `.replace()` chains in `renderStandaloneIosVpnApp()` (`website/server.mjs:3734-3739`)** and fix `sweepr_and_id` / `VPN_ANDROID_HTML` naming or decouple the iOS web launcher from Android-only strings (`977-982`).
4. **Delete `user-select: none` on `body` (`website/vpn-mobile-ui.mjs:86`)** (apply only to `#powerOrb` and `.nav-tab` buttons so diagnostics `#inAppDiagOut` remain copyable).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Status | Line-Referenced Evidence |
|---|---|---|---|---|
| Perception & Grouping | 1 | **Aesthetic-Usability Effect** | **Needs Work** | Tactile orb (`262-286`) and concentric card (`301-314`) look sleek, **but** light-mode `VPN` span (`3.76:1` at `506`) and `1440px` stretched fixed bars (`90, 441`) reduce craft. |
| Perception & Grouping | 2 | **Common Region** | **Pass** | `.card` containers (`358-364`) cleanly bound country list, shields, leak check, and activation. |
| Perception & Grouping | 3 | **Law of Proximity** | **Pass** | Bottom thumb-zone deck (`564-595`) clusters quick countries, selected server, and port/gateway metrics together. |
| Perception & Grouping | 4 | **Law of Prägnanz** | **Pass** | 4 focused single-column views (`view-home`, `view-servers`, `view-shields`, `view-account`). |
| Perception & Grouping | 5 | **Law of Similarity** | **Needs Work** | `Profile` tab (`692`) and `Shields` tab (`625, 636`) reuse `.c3-change-pill` for stateful `ACTIVE`/`OFF` toggles and theme switches, blurring navigation pills vs toggle switches. |
| Perception & Grouping | 6 | **Law of Uniform Connectedness** | **Pass** | `#statusPill`, `#statusHeadline`, `#statusSubline`, and `#powerOrb` align centrally as one status/action column (`551-562`). |
| Perception & Grouping | 7 | **Von Restorff Effect** | **Pass** | `156×156px` `#powerOrb` (`262-265`) commands clear visual focus on the home screen. |
| Memory & Decisions | 8 | **Choice Overload** | **Pass** | Home view keeps 1 primary orb + 4 quick-pick servers + 1 server card. |
| Memory & Decisions | 9 | **Chunking** | **Pass** | 4 bottom tabs cleanly separate Connect, Countries, Shields, and Profile (`698-715`). |
| Memory & Decisions | 10 | **Cognitive Bias** | **Pass** | Honest `preLaunchBanner` (`server.mjs:3719`) and real `/api/tools/network-check` status (`1009`) avoid fake telemetry. |
| Memory & Decisions | 11 | **Cognitive Load** | **Needs Work** | Users must figure out the difference between Safari Web App + DNS `.mobileconfig` (`/download/SWEEPRVPN.mobileconfig`), WireGuard `.mobileconfig` (`/api/vpn/apple-mobileconfig`), WireGuard `.conf` (`682`), and the pre-launch native App Store client (`server.mjs:3719`). |
| Memory & Decisions | 12 | **Flow** | **Needs Work** | Tapping `#powerOrb` (`954-958`) bounces unactivated users to `Profile` tab without carrying them back automatically after activation, and `activateDevice()` (`921`) switches back to `home` without downloading the profile. |
| Memory & Decisions | 13 | **Goal-Gradient Effect** | **Needs Work** | iOS setup requires 3 distinct steps (Activate Key -> Download `.mobileconfig` -> Install in iOS Settings + WireGuard app), yet there is no step tracker showing progress. |
| Memory & Decisions | 14 | **Hick's Law** | **Pass** | 1 primary CTA (`#powerOrb`) on home view; 4-item quick strip (`566-571`). |
| Memory & Decisions | 15 | **Mental Model** | **Fail** | `#powerOrb` (`558-561`) mimics a native VPN power button (`"Protection is Paused"` / `"TAP TO CONNECT"`), creating a false mental model that Safari itself turns on a system VPN (`967-975` actually triggers a `.mobileconfig` download + requires the separate WireGuard app). |
| Memory & Decisions | 16 | **Miller's Law** | **Pass** | 4 bottom tabs and 8 gateways (`732-741`) fit cleanly within working-memory limits. |
| Memory & Decisions | 17 | **Peak-End Rule** | **Needs Work** | Tapping `#powerOrb` on iOS ends in a transient 2.5s toast (`972`) and a dense technical subline (`971`) with no persistent "Next: Open iOS Settings -> Profile Downloaded" card. |
| Memory & Decisions | 18 | **Selective Attention** | **Pass** | Concentric orb stage draws attention to the center action. |
| Memory & Decisions | 19 | **Serial Position Effect** | **Pass** | Primary connect/export action sits center; secondary account/router `.conf` sits in tab 4. |
| Memory & Decisions | 20 | **Working Memory** | **Needs Work** | `localStorage` key mismatch (`sweepr_key` at `914` vs `sweepr_vpn_license_key` in `server.mjs:7044`) forces users who just paired via `/pair` to re-find and re-paste their license key! |
| Memory & Decisions | 21 | **Zeigarnik Effect** | **Pass** | `"TAP ORB TO PROTECT"` / `"PRO ACTIVE"` vs `"WireGuard Ready"` signals incomplete setup until activated. |
| System & Design | 22 | **Doherty Threshold** | **Needs Work** | `toggleTunnel()` (`973`) fetches `/api/vpn/apple-mobileconfig-ticket` with zero disabled state or timeout guard while claiming `"PROFILE DOWNLOADING"`. |
| System & Design | 23 | **Fitts's Law** | **Fail** | `/dashboard` link in `preLaunchBanner` (`server.mjs:3719`) measures `62.3×15px` (`< 24px` WCAG 2.2); `#quickCountryStrip` (`567-570`) buttons measure `33px` height (`< 44px` Fitts) across all viewports. |
| System & Design | 24 | **Jakob's Law** | **Fail** | `maximum-scale=1,user-scalable=no` (`5`) violates mobile browser pinch-zoom expectations; `user-select: none` (`86`) breaks text selection for copying IP diagnostics. |
| System & Design | 25 | **Occam's Razor** | **Needs Work** | Dead `#drawerMenu` (`519-541`), duplicate theme buttons (`511, 537, 692`), and 6 dead regex lines (`server.mjs:3734-3739`) add bloat without utility. |
| System & Design | 26 | **Paradox of the Active User** | **Pass** | Quick country strip (`566-571`) and Port Mode pill (`586`) allow immediate 1-tap configuration before profile export. |
| System & Design | 27 | **Pareto Principle** | **Pass** | Connect & Country views cover 80% of mobile web-app usage. |
| System & Design | 28 | **Parkinson's Law** | **Pass** | Focused `460px` column prevents bloat. |
| System & Design | 29 | **Postel's Law** | **Needs Work** | `activateDevice()` (`905`) nicely accepts both `ptk_...` pairing tokens/URLs and `SWEEPR-VPN-...` keys, **but** fails to read `sweepr_vpn_license_key` / `sweepr_vpn_code` saved by `/pair` (`1070`), and `API_BASE` (`720`) breaks local/staging origins. |
| System & Design | 30 | **Tesler's Law** | **Pass** | Single-use `/api/vpn/apple-mobileconfig-ticket` (`973`) avoids exposing license keys in GET URLs (`server.mjs:9103`). |
| Interaction & Friction | 31 | **Information Scent** | **Needs Work** | `"Profile"` tab (`713`) houses both license activation and router `.conf` export; `"Shields"` (`709`) also hides the public IP leak check (`640-650`). |
| Interaction & Friction | 32 | **Visibility of System Status** | **Fail** | `#powerOrb` (`553-560, 967-975`) displays `"Protection is Paused"` / `"Virtual IP: Not Connected"` / `"TAP TO CONNECT"`, implying it monitors or controls live VPN tunnel status when a web page cannot detect or toggle iOS VPN state. |
| Interaction & Friction | 33 | **Error Prevention** | **Fail** | On non-iOS browsers, tapping `#powerOrb` (`server.mjs:3720-3724`) sets `"EXPORT .CONF"` without generating a `.conf`; on iOS, tapping without WireGuard installed gives no pre-download warning; `fetch('/api/vpn/apple-mobileconfig-ticket')` (`973`) swallows specific server errors (`device_limit_reached` / `licence_required`) under a generic toast (`"Could not verify license for iOS profile"`). |
| Interaction & Friction | 34 | **Fogg Behavior Model** | **Needs Work** | Tapping the big orb is effortless, but discovering the multi-app iOS Settings flow *after* tap drops ability/completion. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 3/4 **iOS Pre-Launch Onboarding & Habit Bridge** (`protected-registry.json` `#220`/`#240` mandates Apple App Store remain marked `PRE-LAUNCH / NOT YET LIVE`).
- **4 Core SaaS Concepts:**
  - *Time to Value:* High friction if user expects a 1-tap native VPN app and instead hits `.mobileconfig` + WireGuard App Store dependency (`971`). Pre-populating keys from `/pair`'s `localStorage` (`sweepr_vpn_license_key`) would cut activation TTV by 30–60s.
  - *Self-Serve to Support Handoffs:* Zero link to `/setup/ios-wireguard` or `/support` anywhere on `/ios-app`! Only `/dashboard` (`server.mjs:3719`) and `/order` (`648`) are linked.
  - *Lifecycle Messaging Alignment:* `preLaunchBanner` (`server.mjs:3719`) aligns cleanly with `protected-registry.json` (`#220`/`#240`). However, `#momentOfProofPaywall` (`648`) embeds an `/order` purchase CTA inside `/ios-app`—which conflicts with Apple App Store external-purchase rules if ever surfaced inside an iOS WebView/App Clip, and has no Apple-pre-launch framing.
  - *Involuntary Churn Prevention:* N/A directly (no billing controls here).
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow across all 3 viewports (`viewport-inspection.json`). On `1440px`, fixed `.topbar` and `.bottom-nav` span full screen while `.view` caps at `460px`.
- **Privacy / Legal Irony Check:**
  - **Good:** Zero GA4 (`gtag.js`) or third-party tracking scripts on `/ios-app` (matches `protected-registry.json` `ga4_disclosure_rule` for app views).
  - **Gap:** Missing `<meta name="robots" content="noindex, nofollow">` in HTML `<head>` (relies solely on HTTP `X-Robots-Tag: noindex, nofollow` at `server.mjs:4657`), and `SPECULATION_RULES_HTML` (`server.mjs:3153-3163`) does not explicitly exclude `/ios-app` if linked elsewhere.
- **OS / Desktop Edge States:** `nonIosFallback` (`server.mjs:3720-3724`) detects non-iOS browsers and prevents `sweeprvpn://activate` launch, but shows `"EXPORT .CONF"` without actually triggering `exportRouterWgConf()`.
- **CWV / SEO / OG / WCAG 2.2 AA:**
  - **WCAG 2.2 AA Failures:**
    - `1.4.4` (Resize Text / Zoom): `maximum-scale=1,user-scalable=no` (`vpn-mobile-ui.mjs:5`) blocks pinch-zoom (`blocksPinchZoom: true`).
    - `1.4.3` (Contrast Minimum): `<span>VPN</span>` (`506`) renders at **`3.76:1`** (`#059669` on `#ffffff`) in light mode (`viewport-inspection.json`).
    - `1.3.1 / 2.4.6` (Headings): `headingSkips: ["missing_h1"]` (`553` is a `<div>`).
    - `2.5.8` (Target Size `>= 24px`): `/dashboard` link (`server.mjs:3719`) is `62.3×15px`.
    - `2.5.5` (Fitts `>= 44px`): `4` `#quickCountryStrip` buttons (`567-570`) are `33px` tall.
    - `2.4.3 / 4.1.2`: `#drawerMenu` (`520-541`) has no opener button, and `#powerOrb` updates `pill`/`head`/`sub` without `aria-live="polite"`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Home Status Headline & Orb CTA (`website/vpn-mobile-ui.mjs:552-554, 560`)
- **Before (`website/vpn-mobile-ui.mjs:552-554, 560`):** `"TAP ORB TO PROTECT"` / `"Protection is Paused"` / `"Virtual IP: Not Connected"` / `"TAP TO CONNECT"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"READY TO GENERATE"` / `"Install iOS WireGuard Profile"` / `"Requires free WireGuard app on iOS"` / `"DOWNLOAD .MOBILECONFIG"`
  - *Round 2 (Critique — Pillar A, B4, Mental Model):* Honest! Stops pretending Safari toggles a native VPN tunnel. Keep it reassuring, concise, and clear for both iOS and non-iOS visitors.
  - *Round 3 (Refine):* Align pill, H1 (`#statusHeadline`), subline, and orb label into a clear 1-tap profile-installer mental model.
- **Final Iterated Rewrite:** Pill: `"SAFARI IOS PROFILE LAUNCHER"` · `<h1>` Headline: `"Install Your WireGuard iOS Profile"` · Subline: `"Selected gateway: London (UK-LON-01) · Connects via WireGuard app"` · Orb CTA: `"GET iOS PROFILE"`

### Item 2: Pre-Launch Banner (`website/server.mjs:3719`)
- **Before (`website/server.mjs:3719`):** `"iOS App Store Status (Pre-Launch): The native iOS App Store client is pre-launch (not yet live). Use this Safari Web App with our Encrypted DNS .mobileconfig profile or export an official WireGuard .conf from /dashboard."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"iOS App Store Client (Pre-Launch): While our native iOS app completes App Store review, connect in 2 minutes using our WireGuard .mobileconfig profile or export a .conf from your Customer Portal."`
  - *Round 2 (Critique — Protected Rule `#220/#240` + B2/B7 + `2.5.8` target):* Must preserve exact `"pre-launch (not yet live)"` clarity (`protected-registry.json`), replace tiny `15px` inline `/dashboard` link with a `min-height: 44px` action link or button, and avoid confusing WebClip+DoH with WireGuard `.mobileconfig`.
  - *Round 3 (Refine):* Crisp 2-sentence notice + full-height `/dashboard` link (`inline-flex min-h-[44px] items-center` or card footer action).
- **Final Iterated Rewrite:** `"iOS App Store (Pre-Launch — Not Yet Live): Connect on iPhone or iPad today by downloading a WireGuard .mobileconfig profile below (uses the free WireGuard App Store app), or manage .conf exports in your Customer Portal."` (with `Customer Portal` styled `display:inline-flex;align-items:center;min-height:44px;padding:0 6px`).

### Item 3: Post-Tap iOS Profile Guidance (`website/vpn-mobile-ui.mjs:968-973`)
- **Before (`website/vpn-mobile-ui.mjs:970-971`):** `"Install iOS VPN Profile & WireGuard App"` / `"Requires the free WireGuard App Store app + Settings -> General -> VPN & Device Management"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Profile Downloaded — Finish Setup in 2 Steps"` / `"1. Tap Allow in Safari, then open Settings -> General -> VPN & Device Management to install. 2. Open the free WireGuard app to connect."`
  - *Round 2 (Critique — B7, Peak-End Rule, UX Copy):* Actionable numbered steps remove guesswork for first-time iOS `.mobileconfig` users. Keep concise enough to read inside `#statusSubline`.
  - *Round 3 (Refine):* Make it crystal clear and scannable in 2 steps.
- **Final Iterated Rewrite:** Headline: `"Profile Ready — 2 Steps Left"` · Subline: `"1) Tap Allow, then install in Settings → General → VPN & Device Management. 2) Toggle on inside the free WireGuard app."`

### Item 4: Non-iOS Fallback Copy (`website/server.mjs:3720-3724`)
- **Before (`website/server.mjs:3720-3724`):** `'EXPORT .CONF'` / `'USE .CONF / .MOBILECONFIG'` / `'Native iOS App Is Pre-Launch'` / `'Open on iPhone Safari for Encrypted DNS .mobileconfig or export WireGuard .conf at /dashboard'`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Trigger `exportRouterWgConf()` directly OR explain clearly that this page is the iOS Safari launcher and link `/download` / `/dashboard`.
  - *Round 2 (Critique — Error Prevention, Mental Model):* If user is on Windows/macOS/Android, tapping the orb shouldn't say `"EXPORT .CONF"` and do nothing! Either auto-call `exportRouterWgConf()` or label it `"OPEN DESKTOP / PORTAL"` with a real link.
  - *Round 3 (Refine):* Actually trigger `exportRouterWgConf()` on non-iOS tap when activated, and clarify message.
- **Final Iterated Rewrite:** `lbl.textContent = 'EXPORTING .CONF'`; `head.textContent = 'Exporting WireGuard .conf for This Device'`; `sub.textContent = 'You are viewing the iOS Safari launcher on a non-iOS device — importing .conf works in any WireGuard client or get native apps at /download.'`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #220/#240-IOS]` All rewrites on `/ios-app` (`website/server.mjs:3719` and `website/vpn-mobile-ui.mjs`) MUST preserve the mandatory `#220`/`#240` invariant that the native Apple App Store client (`apps/mobile-ios`, `com.sweepr.vpn`) is explicitly marked **`PRE-LAUNCH / NOT YET LIVE`** until App Store Connect review approval.
- `[TRIBUNAL_CANDIDATE: #250-WCAG]` Removing `maximum-scale=1,user-scalable=no` (`website/vpn-mobile-ui.mjs:5`), fixing the `3.76:1` light-mode `<span>VPN</span>` contrast (`506`), adding `<h1>`, and enlarging `/dashboard` (`server.mjs:3719`) and `#quickCountryStrip` (`vpn-mobile-ui.mjs:567-570`) tap targets enforce `#250` WCAG AA standards.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix WCAG 1.4.4 zoom lock & 1.4.3 contrast fail (`website/vpn-mobile-ui.mjs:5, 506`):** replace `maximum-scale=1,user-scalable=no` (`5`) with `width=device-width,initial-scale=1,viewport-fit=cover`, and change `style="color:var(--accent)"` (`506`) to `style="color:var(--accent-fg)"` (`7.68:1` in light mode, `>=5.15:1` in dark mode).
2. **[P0 | Effort: Low | Impact: High]** **Fix WCAG `1.3.1` (`missing_h1`) & `2.5.8`/`2.5.5` tap targets (`website/vpn-mobile-ui.mjs:553, 567-570` & `website/server.mjs:3719`):** change `<div id="statusHeadline">` (`553`) to `<h1 id="statusHeadline">`, increase `#quickCountryStrip` buttons (`567-570`) to `min-height: 44px`, and give the `/dashboard` link in `preLaunchBanner` (`server.mjs:3719`) `display:inline-flex;align-items:center;min-height:44px;padding:0 6px` (or a dedicated `44px` CTA button).
3. **[P1 | Effort: Med | Impact: High]** **Fix misleading `#powerOrb` mental model & broken non-iOS `.conf` export (`website/vpn-mobile-ui.mjs:552-560, 960-983` & `website/server.mjs:3720-3740`):** rewrite home status/orb copy for iOS profile installation (instead of fake live VPN toggle), display `d.message` errors from `/api/vpn/apple-mobileconfig-ticket` (`973`) in toast/status, and actually call `exportRouterWgConf()` in `nonIosFallback` (`server.mjs:3720-3724`).
4. **[P1 | Effort: Low | Impact: Medium]** **Delete dead drawer & dead regex patches + align `localStorage` & `API_BASE` (`website/vpn-mobile-ui.mjs:86, 158-200, 518-541, 720, 800-808, 906, 914-915, 1070` & `website/server.mjs:3734-3739`):** delete unreachable `#drawerMenu` + CSS/JS, delete 6 dead `.replace()` calls in `server.mjs:3734-3739`, remove `user-select: none` from `body` (`86`), use relative `API_BASE = ''` (or `window.location.origin`), and read `sweepr_vpn_license_key` / `sweepr_vpn_code` fallback alongside `sweepr_key` so keys saved on `/pair` pre-fill seamlessly.
5. **[P2 | Effort: Low | Impact: Low]** Add explicit `<meta name="robots" content="noindex, nofollow">` inside `vpn-mobile-ui.mjs` `<head>`, add `aria-live="polite"` to `#statusHeadline` / `#inAppDiagOut`, and exclude `/ios-app` in `SPECULATION_RULES_HTML` (`server.mjs:3153-3163`) and `sweepr_order_draft=1` (`4615-4642`).
