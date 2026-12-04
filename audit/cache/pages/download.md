# Audit: `download` (`/download`)

## 1. Header Metadata
- **Slug:** `download`
- **URL Route:** `/download` (with `?platform=picker`, `?platform=<os>`, `?direct=1`, `?platform=qr` branches; conditional M2 checks `cond:download-picker`, `download_ua_banners`)
- **File Path:** `website/server.mjs:3801-4059` (`renderPlatformDownloadPicker`), `website/server.mjs:4663-4791` (route & binary/profile streaming), `website/nav.js:597-751` (OS-aware site-wide link rewriting & mobile install sheet)
- **Category:** `lifecycle-download-uninstall`
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **B** | B: **C+** | C: **C-** | D: **D+** | E: **C**
- **Viewport Status (`1440 / 768 / 390` — M2 Live Chrome 158 CDP):**
  - **`1440×900` (Desktop):** `200 OK`, `0px` horizontal overflow (`scrollWidth: 1425`), `0px` nav overlap, `53ch` max prose (`<=75ch`), `0` real contrast failures (`div.logo-box` reports `1:1` only due to `font-size:0;color:transparent` text behind `/logo-emerald.svg`), **`27` tap targets `<24×24px` (`28 < 44×44px`)** out of `37` total interactive targets. CWV: `20ms` TTFB, `372ms` FCP/LCP, `0` CLS, `0ms` TBT (`11` req / `282.7 KB`).
  - **`768×1024` (Tablet):** `200 OK`, `0px` overflow (`scrollWidth: 753`), `0px` nav overlap, `0` real contrast failures, **`27` tap targets `<24×24px` (`28 < 44×44px`)**.
  - **`390×844` (Mobile):** `200 OK`, `0px` overflow (`scrollWidth: 390`), `0px` nav overlap, `44ch` prose, `0` real contrast failures, **`23` tap targets `<24×24px` (`28 < 44×44px`)** (e.g., `4×` `"VirusTotal Report →"` `16px` tall, `"Verify Signed Release & Cryptographic Warrant Canary →"` `16px` tall, `22×` footer SEO cross-links `16px` tall). CWV: `8ms` TTFB, `144ms` FCP/LCP, `0` CLS, `0ms` TBT (`9` req / `222.7 KB`).
  - **Conditional States:** `cond:download-picker` (`/download?platform=picker`) renders identically (`23–27` `<24px` targets); `download_ua_banners` verified at `390×844` for iOS non-Safari (`CriOS`) and Android WebView (`wv`) with `0px` overflow and `272×66px` primary CTAs.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - Passes on technical specificity: names `SWEEPR VPN (UK Sole Trader)`, live `v2.6.0` byte sizes (`exeMeta`, `dmgMeta`, `apkMeta`, `mobileconfigMeta`), live SHA-256 checksums + VirusTotal file report links (`server.mjs:3853-3859`), Microsoft Store ID `XPFPBXXLLG7604` (`3964-3967`), Google Play package `com.sweepr.vpn` (`3940-3946`), and `Free 30-Second Home Wi-Fi Device Scanner` (`3935`).
  - Weakens at the intro/card copy (`server.mjs:3935`, `3973-3974`): `"Select your device below to manually download and install..."` reads defensively bureaucratic rather than confident, and `"Download SWEEPR VPN (v2.6.0)"` alone (`3934`) swaps with any generic download page until the reader parses the subhead.
- **Proof of Work Gaps:**
  - Intro paragraph (`3935`) cites `~723 KB` Windows size and `Free 30-Second Home Wi-Fi Device Scanner`, **but omits** `10Gbps bare-metal WireGuard` and `RAM-only zero-logs` proof right next to the primary installer cards. Note: `ORIGINAL_REQUEST.md` mentions `~18 MB idle RAM` from the legacy Rust/Tauri premise, whereas `protected-registry.json` corrects Windows `v2.6.0` to `~723 KB` (`740,112 B`) `C# WinForms + WebView2` and zero idle-RAM measurement is published for the live C# build — so public copy must NOT assert `~18 MB` unless benchmarked.
  - Because `nav.js:756-763` only hydrates `/api/proof/live-stats` on `/`, `/pricing`, `/order`, `/tools/*`, or `[data-live-proof]`, `/download` shows zero live server/latency/Warrant Canary status despite being a high-intent evaluation stop.
  - Omits Windows SmartScreen reassurance (`"Click More info → Run anyway"` — present in `dashboard.html:230`) next to `SWEEPRVPN.exe` (`3971-3977`), stating only `"Authenticode Signed"` (`3974`).
- **Mechanism Over Adjectives:**
  - Strong binary provenance (`Authenticode Signed`, live SHA-256 + VirusTotal, `XPFPBXXLLG7604`, `com.sweepr.vpn`), though `3960` packs dense acronyms (`Safari Web App + Encrypted DoH DNS • WireGuard iOS .conf in Portal`) without explaining *why* a `.mobileconfig` differs from a WireGuard `.conf`.
- **Opinionated POV:**
  - Good explicit stance (`"No downloads start automatically without your explicit click"` at `3935`), reinforced by live checksums and a direct Warrant Canary link (`4010`). Diluted by 22 unfocused SEO links jammed below the card (`4016-4052`).
- **AI Clichés & Template Tells:**
  - Mixes 9 inline Unicode emojis (`📱`, `🧭`, `🔑`, `⬇️`, `🍎`, `🪟`, `💻`, `🍏`, `🛡️` at `server.mjs:3834-4001`) alongside one monochrome inline SVG (`3942` for Google Play), a classic AI-generated icon-inconsistency tell (`charles-unslop` Pass 3).
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **Ignored `?key=` & `?autoconf=` Query Params (`server.mjs:4722-4760` vs `server.mjs:2149`):** `email--welcome-license` (`server.mjs:2149`) routes buyers to `https://sweeprvpn.com/download?key=${licenseKey}&autoconf=1`, yet `/download` never reads `key` or `autoconf` from `urlObj.searchParams`. Users arrive expecting auto-configuration or pre-filled license activation and see a generic OS list.
  - **Missing Linux Card Despite Detection & JSON-LD (`server.mjs:3939-3984` vs `4746`, `3915`):** `SoftwareApplication` JSON-LD (`3915`) lists `Linux` and `OpenWrt`, and `server.mjs:4746` detects `osType === 'linux'` (and `4778-4786` 302-redirects `/download?platform=linux` to `/setup/linux-cli-wireguard`), **yet `renderPlatformDownloadPicker` (`3939-3984`) renders NO Linux/Router WireGuard card**. Linux desktop users visiting `/download` see Windows/macOS/Android/iOS cards with no highlighted Linux option!
  - **Mobile Cards Above Windows on Windows Devices (`server.mjs:3940-3984`):** Only adds `border-2 border-emerald-500` to the detected OS card while keeping Android Google Play, Android `.apk`, and iOS `.mobileconfig` in positions #1–#3 above Microsoft Store (#4) and Windows `.exe` (#5) even when `osType === 'windows'`.
  - **Version Drift on Android (`3953` vs `3934`):** Card title says `v2.6.0` (`3934`), while Android `.apk` lists `v2.5.3` (`3953`) with no explanation that Android Play/APK versioning trails desktop `v2.6.0`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Page-Specific Evidence (`website/server.mjs:3801-4059, 4722-4791`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Needs Work** | On Windows (`osType === 'windows'`), users must scan past Google Play, `.apk`, and iOS `.mobileconfig` (`3940-3963`) before reaching Microsoft Store (`3964`) and Windows `.exe` (`3971`). On Linux (`osType === 'linux'`), there is no Linux card at all. |
| **B2. Scannability** | **Needs Work** | `<details open>` (`4000-4011`) leaves 4 full 64-char SHA-256 hex blocks expanded by default, plus 22 footer links (`4016-4052`), bloating vertical scan height on `390px` mobile. |
| **B3. Plain Everyday Language** | **Needs Work** | `Authenticode Signed` (`3974`), `Encrypted DoH DNS` (`3960`), and `Cryptographic Warrant Canary` (`4010`) lack 3-word plain-English cues for non-technical buyers, and `3960` doesn't clarify `.mobileconfig` (DNS/Web App) vs WireGuard `.conf` (full tunnel). |
| **B4. Action-Oriented Labels** | **Needs Work** | Card badge buttons mix `"Google Play →"`, `"Download .apk"`, `"Install Profile"`, `"Microsoft Store →"`, `"Download .exe"`, `"Customer Login →"`, and `"Get Pro →"` (`3948-3997`) with inconsistent verb/destination framing. |
| **B5. User Outcomes Over Features** | **Pass** | Ties installer directly to `Free 30-Second Home Wi-Fi Device Scanner` (`3935`), `Automatic Updates & Play Protect` (`3945`), and `SmartScreen Verified` (`3967`). |
| **B6. Progressive Disclosure** | **Fail** | `<details open>` (`4000`) defeats progressive disclosure by forcing all 4 SHA-256 strings open on first paint, pushing `"Back to Home"` (`4013`) far down the viewport. |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | Good non-Safari iOS & Android WebView assist banners (`3832-3850`), **but** misses Windows SmartScreen `"More info → Run anyway"` reassurance next to `.exe` (`3971-3977`) and ignores `?key=`/`?autoconf=` from welcome emails (`4722`). |
| **B8. Consistent Voice / Context-Adapted Tone** | **Pass** | Technical, transparent, publisher-verified voice aligned with `SWEEPR VPN (UK Sole Trader)` (`3935, 4002`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Directly addresses `"Select your device below..."` and `"your explicit click"` (`3935`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `"Back to Home"` (`4013`) alongside the brand header link (`3930`), and repeats 22 site-wide links (`4016-4052`) below a standalone utility picker card. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Signal-to-Noise:**
  - Uses Warm Mineral Paper `#fbfaf7` (`bodyBgRgb: [251, 250, 247]`), `1px` structural card borders, and dynamic cache-busted CSS/JS (`3827-3830`), achieving `0` real contrast failures and fast CWV (`372ms` desktop / `144ms` mobile LCP, `0` CLS).
  - However, placing 8 stacked `p-4 rounded-xl` cards (`3939-3999`) + an expanded 4-hash `<details open>` box (`4000-4011`) + 22 wrapped links (`4016-4052`) inside a single centered `max-w-lg` (`512px`) `.glass-card` degrades Tufte data-ink ratio: secondary SEO links look like link-farm clutter below a focused installer hub.
  - **AI / Template Tell:** Mixing 9 color emojis (`📱`, `🧭`, `🔑`, `⬇️`, `🍎`, `🪟`, `💻`, `🍏`, `🛡️`) with 1 monochrome SVG (`3942`) creates visual inconsistency across OS rows.
- **What to Delete / Cut (Exact Lines/Selectors):**
  1. **Remove `open` attribute from `<details open>` SHA-256 block (`website/server.mjs:4000`):** Keep SHA-256 verification and VirusTotal links 1 click away inside a collapsed `<details>` summary so `"Already Purchased?"` and `"Back to Home"` aren't buried under 4 hex strings.
  2. **Delete all 9 Unicode emoji icons (`📱`, `🧭`, `🔑`, `⬇️`, `🍎`, `🪟`, `💻`, `🍏`, `🛡️`) in `website/server.mjs:3834, 3837-3838, 3843, 3847-3848, 3959, 3966, 3973, 3980, 4001`:** Replace with clean 18×18px monochrome SVG icons matching the Google Play SVG (`3942`) and `style.css` design tokens.
  3. **Cut or restructure the 10-link secondary hub row (`website/server.mjs:4041-4052`) and trim/grid the 12-link primary footer row (`4016-4040`):** Subject to `[TRIBUNAL_CANDIDATE: #203]` link-equity verification, move redundant SEO links out of this utility picker (or render the remaining canonical links in a proper `min-h-[44px]` accessible footer grid) to eliminate `18+` `<24px` WCAG `2.5.8` tap-size failures.
  4. **Cut defensive filler in `server.mjs:3935`:** Remove `"to manually download and install the official SWEEPR VPN client"` wordiness in favor of verified platform specs (`~723 KB · 10Gbps WireGuard · SHA-256`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Evidence (`website/server.mjs:3801-4059, 4722-4791`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Clean Mineral Paper surface, but mixed emoji+SVG icons (`3942` vs `3959-3980`), expanded SHA wall (`4000`), and 22 tiny footer links (`4016-4052`) look cluttered. |
| 2 | Perception | **Common Region** | **Pass** | Each OS card, UA assist banner (`3833, 3842`), and checksum box (`4000`) sits in a clearly bordered `rounded-xl` / `rounded-2xl` container. |
| 3 | Perception | **Proximity** | **Needs Work** | `VirusTotal Report →` (`3856`) sits inline next to file size inside `<details>`, and 22 footer links (`4016-4052`) pack tightly with `gap-y-1` (`16px` height), causing cramped link rows. |
| 4 | Perception | **Prägnanz** | **Needs Work** | 8 full-width option rows + expanded checksum box + 22 footer links weaken immediate visual simplicity. |
| 5 | Perception | **Similarity** | **Needs Work** | OS cards mix emoji headings (`3959-3980`) with SVG headings (`3942`) and text-only headings (`3951`); bottom account CTAs (`3985, 3992`) look visually identical to OS downloads. |
| 6 | Perception | **Uniform Connectedness** | **Pass** | Card borders and consistent left-text / right-CTA flex layout (`3940-3998`) visually link title, specs, and button. |
| 7 | Perception | **Von Restorff Effect** | **Needs Work** | Highlighted `border-2 border-emerald-500` on detected OS (`3957, 3964, 3971, 3978`) is visually drowned out on Windows when 3 unhighlighted mobile cards sit *above* it and 6 green `.btn-go` buttons compete equally. |
| 8 | Memory/Decision | **Choice Overload** | **Fail** | Presents 8 stacked action cards (`3940-3998`), 4 VirusTotal links (`3856`), 1 Canary link (`4010`), and 22 footer links (`4016-4052`) — 37 interactive targets inside one single-column picker (`viewport-inspection.json`). |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Mixes Mobile, Desktop, Customer Login, and Checkout into a single ungrouped `<div class="space-y-3">` (`3939-3999`) with zero section subheaders (`Recommended for Your Device` vs `Other Platforms` vs `Account`). |
| 10 | Memory/Decision | **Cognitive Bias** | **Pass** | Authenticode + live SHA-256 + VirusTotal + `SWEEPR VPN (UK Sole Trader)` (`3935, 4002`) directly counters malware/privacy skepticism. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Windows users see Android/iOS options first; Linux users see no Linux card; iOS users read `.mobileconfig` vs `.conf` + pre-launch caveats inline in `12px` subtext (`3960`). |
| 12 | Memory/Decision | **Flow** | **Needs Work** | Buying -> `/welcome` email (`?key=&autoconf=1`) -> `/download` drops the key parameter (`4722-4760`), forcing manual copy-paste; non-Windows Linux users hit a missing-card dead end on `/download`. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Needs Work** | No 2-step progress indicator (`1. Download -> 2. Activate Key / QR`) or post-click download confirmation/SmartScreen checklist on desktop (unlike mobile `nav.js:647` sheet). |
| 14 | Memory/Decision | **Hick's Law** | **Fail** | 37 total interactive targets on the page (`viewport-inspection.json`) without OS-first sorting or collapsing secondary platforms slows decision time. |
| 15 | Memory/Decision | **Mental Model** | **Fail** | Detecting `osType === 'linux'` (`4746`) and listing `Linux` in JSON-LD (`3915`) while showing **zero Linux option** in `renderPlatformDownloadPicker` (`3939-3984`) violates user expectations; mobile cards above desktop on Windows breaks desktop mental model. |
| 16 | Memory/Decision | **Miller's Law** | **Needs Work** | 8 stacked cards + 4 open checksum rows + 22 footer links exceed 5–7 top-level scan items per viewport. |
| 17 | Memory/Decision | **Peak-End Rule** | **Pass** | Strong non-Safari iOS & Android WebView banners (`3832-3850`), though desktop download click gives no post-click SmartScreen/next-step card. |
| 18 | Memory/Decision | **Selective Attention** | **Needs Work** | Six identical `.btn-go` green pills (`3948-3983`) split attention evenly across every OS instead of prioritizing the detected OS. |
| 19 | Memory/Decision | **Serial Position Effect** | **Fail** | Positions #1 and #2 are ALWAYS Google Play and `.apk` (`3940-3956`) for Windows and Linux visitors, burying Windows `.exe` at #5 (`3971`) and omitting Linux completely. |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | Users arriving from `email--welcome-license` (`/download?key=...`) still must switch tabs to retrieve their license key because `/download` ignores `?key=` (`4722-4760`). |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | `"Already Purchased? Activate via QR Code"` (`3985`) and `"Need a License Key?"` (`3992`) effectively frame the post-download step. |
| 22 | System | **Doherty Threshold** | **Pass** | Instant SSR (`20ms` desktop / `8ms` mobile TTFB, `372ms` / `144ms` LCP) and direct byte streaming (`4663-4689`). |
| 23 | System | **Fitts's Law** | **Fail** | **`27` interactive targets `<24×24px` at `1440/768px` and `23 < 24×24px` (`28 < 44×44px`) at `390×844`** (`4×` VirusTotal links `16px` tall, Warrant Canary link `16px` tall, `22×` footer links `16px` tall, logo link `40px` tall). |
| 24 | System | **Jakob's Law** | **Needs Work** | Standard software download pages detect the visitor's OS and put that OS's primary download button in Slot #1 at the top (whereas `/download` only adds a border). |
| 25 | System | **Occam's Razor** | **Needs Work** | Open `<details open>` SHA wall (`4000`) and 22 footer links (`4016-4052`) bloat a single-purpose installer picker. |
| 26 | System | **Paradox of the Active User** | **Needs Work** | Active Windows users click the first green button or scan top-down (`3940-3948`) and risk clicking Google Play / `.mobileconfig` before reaching Windows at line `3964/3971`. |
| 27 | System | **Pareto Principle** | **Needs Work** | Desktop Windows (`~723 KB .exe` + MS Store) is the core conversion path (`ORIGINAL_REQUEST.md` §Context), yet sits below 3 mobile items (`3940-3963`). |
| 28 | System | **Parkinson's Law** | **Pass** | Direct file download starts on 1 click without multi-step registration walls. |
| 29 | System | **Postel's Law** | **Needs Work** | Accepts `win/windows/exe`, `mac/macos/dmg`, `ios/mobileconfig/ipa`, `android/apk`, `linux`, `qr`, `picker` gracefully (`4723-4746`), **but** silently ignores `?key=` and `?autoconf=1` (`2149`) and renders no Linux card on bare `/download`. |
| 30 | System | **Tesler's Law** | **Needs Work** | Properly automates UA/WebView detection (`3802-3805`), but shifts SmartScreen & Linux `.conf` complexity back onto the user. |
| 31 | Interaction | **Information Scent** | **Needs Work** | Card sublabels accurately state file sizes & store IDs (`3945, 3953, 3967, 3974, 3981`), **but** `"Install Profile"` (`3962`) lacks scent for WireGuard full-tunnel vs DNS-only `.mobileconfig`, and `"Download .exe"` lacks SmartScreen cue. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Highlights detected OS with `border-emerald-500`, **but** gives no `"Detected: Windows 10/11"` badge, no post-click SmartScreen toast on desktop, and no live POP status. |
| 33 | Interaction | **Error Prevention** | **Fail** | Missing SmartScreen `"More info → Run anyway"` note next to `.exe` (`3971-3977`) causes false-positive abandonment when Windows SmartScreen prompts on a fresh binary; non-Windows Linux visitors see no Linux card. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | High motivation, friction on ability for Windows/Linux users due to inverted card order (`3940-3977`) and missing `?key=` hydration (`4722`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Customer Lifecycle Alignment:** **Stage 2 -> Stage 3 Bridge (Acquisition / Download -> Install & Activation).** Serves both free Wi-Fi Scanner prospects (`Get Pro →` / `Free 30-Second Home Wi-Fi Device Scanner`) and paid buyers clicking from `/checkout/success` or `email--welcome-license`.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Reordering detected OS to Slot #1, collapsing `<details>`, honoring `?key=` from `email--welcome-license` (`2149`) with a 1-click copy banner, and showing SmartScreen `"More info → Run anyway"` directly cuts install-to-first-handshake TTV.
  2. **Self-Serve to Support Handoffs:** Includes `/login`, `/order?plan=annual`, `/warrant-canary`, `/support`, and clean uninstall commands (`4009`), **but** lacks a direct SmartScreen / router `.conf` troubleshooting link next to Windows and Linux.
  3. **Lifecycle Messaging Alignment:** Intro (`3935`) matches `~723 KB` (`exeMeta`), `3 simultaneous devices (+ router)` (`3995`), `SWEEPR VPN (UK Sole Trader)` (`3935, 4002`), and pre-launch iOS disclosure (`3835, 3960`); diverges on Android version (`v2.5.3` vs `v2.6.0`) and ignores `?key=&autoconf=1` from `email--welcome-license`.
  4. **Involuntary Churn Prevention:** N/A for direct billing on `/download`, though showing `14-Day Refund` (`3995`) and clean OS uninstall paths (`4009`) builds trust pre-install.
- **`1440px / 768px / 390px` Responsiveness & WCAG 2.2 AA:**
  - `0px` horizontal overflow across all 3 viewports; prose maxes at `53ch` (`1440px`) / `44ch` (`390px`), `0` contrast failures, `0` heading skips.
  - **WCAG 2.2 `2.5.8` Target Size (Minimum) FAIL:** `27` non-prose interactive targets `<24×24px` at `1440/768px` and `23 < 24×24px` (`28 < 44×44px`) at `390×844` (`VirusTotal Report →` `112.2×16px`, Warrant Canary link `16px` tall, `22` footer links `16px` tall).
- **Privacy / Legal Irony Check:**
  - Loads GA4 `G-7D28EEMNXX` (`3895-3901`) and `nav.js` (`3925`), disclosed in `privacy.html` (`#220`). Note `nav.js:530,536` (`#mobileNavDrawer` desktop leak) does not trigger on `/download` itself because `/download` has no `#mobileNavBtn`, though `nav.js:620-642` actively rewrites `/download` links on all other pages and `nav.js:647-700` opens `#mobileInstallHelperSheet` on mobile.
  - Canonical `SWEEPR VPN (UK Sole Trader)` (`3919, 3935, 4002`) is 100% compliant.
- **OS & Desktop Edge States:**
  - **iOS non-Safari & Android WebView:** Well-handled (`3832-3850`, verified in M2 `download_ua_banners`).
  - **Linux (`osType === 'linux'`):** `4746` detects Linux and `4778` 302-redirects `?platform=linux` -> `/setup/linux-cli-wireguard`, **but** bare `/download` renders zero Linux card (`3939-3984`).
  - **Windows SmartScreen:** Missing explicit `"More info → Run anyway"` guidance (`3971-3977`).
- **CWV / SEO / OG Metadata (`viewport-inspection.json`):**
  - Excellent CWV (`372ms` desktop / `144ms` mobile LCP, `0` CLS, `0ms` TBT).
  - `<title>` = `51` chars (`<=60`), `<meta description>` = `140` chars (`<=160`), canonical `https://sweeprvpn.com/download`, `index, follow`, `og:image` `https://sweeprvpn.com/og-image.png`, `BreadcrumbList` + `SoftwareApplication` JSON-LD valid. Protected headers `Cache-Control: private, no-store` and `Vary: User-Agent, Sec-CH-UA-Platform` (`4755-4756`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Intro Paragraph (`website/server.mjs:3935`)
- **Before (`website/server.mjs:3935`):**
  `"Select your device below to manually download and install the official SWEEPR VPN client by SWEEPR VPN (UK Sole Trader) (native ~723 KB desktop installer with Free 30-Second Home Wi-Fi Device Scanner). No downloads start automatically without your explicit click."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Get 10Gbps RAM-only WireGuard VPN (~723 KB Authenticode-signed Windows app) plus our free 30-second Home Wi-Fi Device Scanner. Signed by SWEEPR VPN (UK Sole Trader) — nothing downloads until you click."`
  - *Round 2 (Critique — Pillar A, B1–B10 & Canonical Truth):* Cuts defensive `"manually download and install"` filler (B10), front-loads SWEEPR's verified canonical proof (`~723 KB Authenticode-signed Windows app`, `10Gbps RAM-only WireGuard`, `30-second Home Wi-Fi Scanner`) while omitting any unverified idle-RAM claim for the live C# WinForms + WebView2 build (`protected-registry.json`), and preserves explicit click-only consent (B7). Tighten to stay <=50ch–55ch per line and avoid repeating `"official SWEEPR VPN client by SWEEPR VPN"`.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):* Crisp, mechanism-rich, canonical-truth verified, zero competitor-swap fluff.
- **Final Iterated Rewrite:**
  `"10Gbps RAM-only WireGuard VPN (~723 KB Authenticode-signed Windows app) + free 30-second Home Wi-Fi Scanner. Signed by SWEEPR VPN (UK Sole Trader) — downloads start only when you click."`

### Item 2: Windows `.exe` Card & SmartScreen Friction Microcopy (`website/server.mjs:3973-3974`)
- **Before (`website/server.mjs:3973-3974`):**
  `"💻 Windows 10 & 11 Desktop Installer (.exe)"` / `"v2.6.0 • 723 KB (740,112 bytes) • Authenticode Signed"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Windows 10 & 11 Installer (.exe)"` / `"v2.6.0 • 723 KB • Authenticode signed. If Windows SmartScreen appears, click More info → Run anyway."`
  - *Round 2 (Critique — Pillar A & B3/B7/C):* Removes `💻` emoji (Pillar C), keeps exact byte size + SHA-256 trust signal, and adds exact SmartScreen recovery microcopy (`dashboard.html:230` parity) without making the subline wrap awkwardly at `390px`.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite:**
  - **Title:** `"Windows 10 & 11 Desktop Installer (.exe)"` *(paired with monochrome Windows SVG icon)*
  - **Subtext:** `"v2.6.0 • ${exeMeta.sizeLabel} • Digitally signed (if SmartScreen prompts: More info → Run anyway)"`

### Item 3: iPhone & iPad `.mobileconfig` Card Copy (`website/server.mjs:3959-3962`)
- **Before (`website/server.mjs:3959-3962`):**
  `"🍎 iPhone & iPad Web App + Encrypted DNS Profile (.mobileconfig)"` / `"v2.6.0 • ... • Safari Web App + Encrypted DoH DNS • WireGuard iOS .conf in Portal (native App Store client pre-launch)"` / `"Install Profile"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"iPhone & iPad (Safari Web App + Encrypted DNS)"` / `"v2.6.0 • ... • Native iOS App Store app is pre-launch. Use this DNS profile or get a full-tunnel WireGuard .conf in your Portal."`
  - *Round 2 (Critique — Pillar B3/B4/C & `#220`/`#240`):** Drops `🍎` emoji (Pillar C), makes `"Install Profile"` -> `"Get iOS Profile"` (clearer action), and separates **Encrypted DNS profile** from **full WireGuard tunnel (`.conf` via official WireGuard iOS app in Portal)** so users understand what `.mobileconfig` does vs `.conf` (B3, B7) while strictly honoring `#220`/`#240` pre-launch status.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite:**
  - **Title:** `"iPhone & iPad — Safari Web App + Encrypted DNS (.mobileconfig)"` *(monochrome Apple SVG icon)*
  - **Subtext:** `"v2.6.0 • ${mobileconfigMeta.sizeLabel} • Native iOS App Store app is pre-launch — install encrypted DNS here or grab a full WireGuard .conf in /dashboard"`
  - **CTA:** `"Get iOS Profile"`

### Item 4: New Linux & Router WireGuard Card (`website/server.mjs:3984` insertion)
- **Before:** *(Absent from `renderPlatformDownloadPicker` despite `osType === 'linux'` detection at `4746` and JSON-LD `3915`.)*
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Linux & WireGuard Routers (.conf)"` / `"Official wg-quick, NetworkManager, OpenWrt & GL.iNet .conf guides"` / `"Setup Guide →"`
  - *Round 2 (Critique — Pillar A & `#187` Truthfulness):* Must NOT imply a native `.deb`/`.rpm` GUI exists (`protected-registry.json`). Clearly route to `/setup/linux-cli-wireguard` (`wg-quick`) and `/dashboard` (authenticated `.conf` generator).
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite:**
  - **Title:** `"Linux CLI & WireGuard Routers (.conf)"` *(monochrome terminal SVG icon)*
  - **Subtext:** `"Native kernel WireGuard (wg-quick / NetworkManager) & router .conf export in Portal"`
  - **CTA:** `"Linux Guide →"` *(links to `/setup/linux-cli-wireguard`)*

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #114/#250]` — Bare `GET /download` MUST keep returning HTTP `200` HTML picker with `Cache-Control: private, no-store` (`4755`), `Vary: User-Agent, Sec-CH-UA-Platform` (`4756`), and exclusion from `speculationrules` (`3155`). Dynamically reordering OS cards by `osType` and optionally rendering a `?key=` copy banner preserves `#114` and `#250` as long as no binary is cloaked on bare `/download` and PII keys are never cached.
- `[TRIBUNAL_CANDIDATE: #187/#240]` — Reordering cards for desktop visitors (putting Microsoft Store `XPFPBXXLLG7604` + Windows `.exe` first on `osType === 'windows'`) and adding a Linux WireGuard `.conf` card MUST retain Google Play (`com.sweepr.vpn`) primary Android prominence with `SWEEPRVPN.apk` fallback, retain Microsoft Store (`XPFPBXXLLG7604`), and keep iOS App Store explicitly marked **pre-launch / not yet live**.
- `[TRIBUNAL_CANDIDATE: #203]` — Trimming or removing the 22 footer cross-links (`server.mjs:4016-4052`) to fix `18+` `<24px` WCAG `2.5.8` target failures conflicts with `#203` (`5-Phase Internal Linking Mesh`: `0` orphan pages, `max depth <= 2`, `avg ~20.7 inlinks`). Tribunal must decide between (a) keeping the links inside a `min-height: 44px; padding: 8px 10px` accessible pill/grid footer, or (b) pruning redundant links only after confirming `scripts/ci-seo-quality-gate.mjs` still reports `0` orphans and `depth <= 2`.
- `[TRIBUNAL_CANDIDATE: #250-WCAG]` — Increasing `VirusTotal Report →` (`3856`) and `"Verify Signed Release & Cryptographic Warrant Canary →"` (`4010`) tap areas to `min-height: 44px` / `>=24×24px` directly implements `#250`'s WCAG AA & `>=48×48px` tap-target mandate.

---

## 9. Actionable Fixes
1. **`[P0]` Fix WCAG `2.5.8` `<24px` tap-target failures across all 27 inline links (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:3856, 4010, 4016-4052`.
   - **Fix:** Give `VirusTotal Report →` (`3856`), Warrant Canary link (`4010`), and footer links (`4016-4052`, pending `#203` Tribunal verdict on whether to prune or keep) `inline-flex items-center min-h-[44px] px-2.5 py-2` (or `min-h-[24px]` minimum spacing with `gap-3`), raising target height from `16px` to `>=44px` on mobile and desktop.
2. **`[P1]` Reorder platform cards dynamically by `osType` & add missing Linux `.conf` card (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:3939-3984`.
   - **Fix:** Sort platform cards so the detected `osType` renders in Slot #1 under a `"Recommended for Your Device"` heading (Windows `.exe` + Microsoft Store first on Windows; macOS `.dmg` first on macOS; Google Play + `.apk` first on Android; `.mobileconfig` + Portal `.conf` first on iOS; new Linux `wg-quick` `/setup/linux-cli-wireguard` card first on Linux), placing other platforms under a clean `"All Platforms"` group (`[TRIBUNAL_CANDIDATE: #187/#240]`).
3. **`[P1]` Collapse `<details>` SHA-256 block & replace 9 emojis with monochrome SVGs (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:3834-3848, 3959-3980, 4000-4001`.
   - **Fix:** Remove `open` from `<details open>` (`4000`) so the 4 SHA-256 hashes expand on click; swap all 9 emojis for crisp `18×18px` monochrome SVGs matching `3942`.
4. **`[P1]` Add Windows SmartScreen `"More info → Run anyway"` microcopy & wire `?key=` banner (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:3974, 4748-4760`.
   - **Fix:** Add SmartScreen guidance on `3974` (`dashboard.html:230` parity), and when `urlObj.searchParams.get('key')` matches `HIGH_ENTROPY_LICENSE_KEY_RE` (`4748-4753`), render an instant copyable license-key banner at the top of the card (preserving `Cache-Control: private, no-store` at `4755`, `[TRIBUNAL_CANDIDATE: #114/#250]`).
5. **`[P2]` Align Android version framing & add desktop post-download guidance (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:3934, 3953`.
   - **Fix:** Remove `"v2.6.0"` from the generic `<h1>` (`3934`) when Android is `v2.5.3` (`3953`), or label `"Latest Releases"` in `<h1>` with per-OS version tags inside each row, and show a subtle inline `"Downloading… Next: open SWEEPRVPN.exe (More info → Run anyway if prompted)"` banner on `.exe`/`.dmg` click.
