# Page Audit: `pair` (`/pair`)

## 1. Header Metadata
- **Slug:** `pair`
- **URL Route:** `/pair` (`/pair`, `/pair?t=<ptk_...>`, `/pair?c=<chk_...>`)
- **File Path:** `website/server.mjs:6936-7107` (backed by `website/server.mjs:6455-6857`)
- **Category:** `app-portal`
- **Overall Grade:** **C**
- **Pillar Grades:** A: **C** | B: **C+** | C: **C+** | D: **C** | E: **C-**
- **Viewport Status (`1440/768/390`):** `200 OK` across all 4 M2 states (`/pair`, `cond:pair-token-dummy`, `cond:pair-challenge-dummy`, `cond:pair-challenge-auth`) at `1440/768/390`: `0px` overflow, `0` contrast failures (`minContrast: 4.83:1`–`5.21:1`), `0` heading skips (`<h1>` is `21px`), `0` targets `< 24px`, `maxCh: 40–42`. **M2 Target Size Issue:** On `/pair?c=dummy` unauthenticated (`cond:pair-challenge-dummy`), `#approveKey` (`41px` tall) and `#approveEmail` (`40px` tall) at `website/server.mjs:6980-6981` are `< 44px` touch target height across `1440/768/390`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:** Generic. `"SWEEPR VPN Device Pairing"` (`6969`), `"Link Device | SWEEPR VPN"` (`6949`), and `"Approve Desktop Device"` (`6975`) read like standard utility scaffolding with minimal SWEEPR personality or proof.
- **Proof of Work Gaps:**
  - The server enforces `MAX_DEVICES_PER_ACCOUNT = 3`, single-use `120s` HMAC/random tokens (`ptk_` / `chk_`), and signed Ed25519 device license tokens (`server.mjs:6511, 6641, 6818`), yet none of that zero-password cryptographic architecture or router-unlimited context is surfaced concisely to reassure a user approving a device on a phone.
- **Mechanism Over Adjectives:** Mentions `"one-time QR pairing token"` and `"up to 3 devices — desktop or mobile"` (`6973`), which is accurate and plain, though `Linking This Device…` (`6972`) lacks a progress indicator.
- **Opinionated POV:** Neutral/functional; visually disconnected from the Warm Mineral Paper `.rack-card` / `.rack-telemetry-bar` identity used on `/login`, `/dashboard`, `/welcome`, and `/uninstall`.
- **AI Clichés Detected:** Uses lock emoji `🔒` inside `.badge` (`6969`) instead of the monochrome SVG icon system in `style.css` / `dashboard.html`.
- **Cross-Page / Truth Inconsistencies (`protected-registry.json` & runtime — CRITICAL):**
  1. **Auto-Consumes Single-Use Token on `GET /pair?t=...` (`website/server.mjs:7094` & `6639`):** `if (token) redeemFlowA();` runs immediately on `DOMContentLoaded` with zero confirmation click! Any mobile QR scanner preview, iMessage/WhatsApp link previewer, Safari link-prefetch, or accidental double-load burns the single-use `ptk_` token (`entry.used = true` at `6639`), causing the real user to hit `"This QR code has expired or has already been used"` (`6617`, `7037`). Worse: `SPECULATION_RULES_HTML` (`server.mjs:3153-3163`) and `sweepr_order_draft=1` (`4615-4642`) do **not** exclude `/pair`!
  2. **`sweeprvpn://activate` Dead Link on iPhone / iPad (`website/server.mjs:7047-7053`):** Flow A (`redeemFlowA()`) detects `info.os === 'ios'` (`7005`), yet unconditionally renders `<a href="sweeprvpn://activate?..." class="btn btn-go">Open in SWEEPR VPN App</a>` (`7052`)! Because the native Apple App Store client is **pre-launch / not yet live** (`protected-registry.json` `#220`/`#240`), tapping `"Open in SWEEPR VPN App"` on iPhone Safari triggers Safari's `"Cannot Open Page — address is invalid"` error!
  3. **`localStorage` Key Drift vs `/ios-app` (`website/server.mjs:7041-7044` vs `website/vpn-mobile-ui.mjs:914-915, 1070`):** `/pair` saves `sweepr_vpn_code`, `sweepr_vpn_license_key`, `sweepr_vpn_email`, and `sweepr_vpn_device_id`, whereas `/ios-app` reads `sweepr_key`, `sweepr_email`, and `sweepr_and_id`. Even if an iPhone user pairs via `/pair`, opening `/ios-app` leaves them unactivated!
  4. **Type Hygiene Drift (`website/server.mjs:7086` vs `7050`):** `redeemFlowA()` safely coerces `Number(d.devices_used || 1)` and `Number(d.max_devices || 3)` (`7050`), whereas `approveDesktop()` interpolates `d.devices_used` and `d.max_devices` directly (`7086`).
  5. **Missing Entity & Support Attribution (`website/server.mjs:6985-6990`):** No `SWEEPR VPN (UK Sole Trader)` attribution and no `/support` or `/login` recovery links anywhere on `/pair`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Status | Line-Referenced Evidence |
|---|---|---|
| **B1. Front-load information (Inverted Pyramid & F-pattern)** | **Pass** | Badge -> H1 -> 1-sentence instruction -> primary input/CTA (`6969-6988`). |
| **B2. Scannability** | **Pass** | Clean single-card centered layout (`max-width: 440px` at `6954`), concise 1–2 line paragraphs. |
| **B3. Plain everyday language for networking jargon** | **Pass** | Plain terminology (`"Link Device"`, `"Approve Desktop Device"`, `"Slot X of 3"`). |
| **B4. Action-oriented labels** | **Needs Work** | `"Open in SWEEPR VPN App"` (`7052`) fails on iOS (no native app live); `"Approve & Unlock Desktop"` (`6984`) is clear. |
| **B5. User outcomes over features** | **Pass** | Clearly frames outcomes (`"reserving a device slot"`, `"Unlock Desktop"`). |
| **B6. Progressive disclosure** | **Pass** | Conditionally renders Flow A (`?t=`), Flow B authenticated vs unauthenticated (`?c=`), or Invalid state (`6971-6988`). |
| **B7. Helpful microcopy at friction points** | **Fail** | (1) Invalid `/pair` (`6986-6987`) gives **zero button/link** to `/login` or `/dashboard` or `/support`; (2) Expired `/pair?t=` error (`7037`) sends unauthenticated phones to `/dashboard` (which bounces to `/login`) with no explanation; (3) Unauthenticated `?c=` (`6979-6982`) gives no `"Forgot your key? Sign in with 6-digit email code"` link to `/login`; (4) No iOS `.mobileconfig` / WireGuard `.conf` next-step instructions on `?t=` success (`7048-7053`). |
| **B8. Consistent voice / context-adapted tone** | **Needs Work** | Bare utility styling (`#f8fafc`, emoji `🔒`) feels detached from SWEEPR's Mineral Paper portal (`login.html`, `dashboard.html`). |
| **B9. Conversational "you/your" framing** | **Pass** | Uses `"your one-time QR pairing token"`, `"your SWEEPR VPN Pro subscription"`, `"Your License Key"`. |
| **B10. Eliminate redundancy** | **Pass** | Minimal copy with zero fluff (`6971-6988`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Data-Ink Ratio:** Very clean signal-to-noise (`0px` overflow, `0` contrast fails, `40–42ch` measure), **but** uses standalone Tailwind-slate inline CSS (`#f8fafc` background, `#0f172a` ink, gradient `.btn-go` at `6953-6965`) instead of SWEEPR's Warm Mineral Paper tokens (`#f7f7f5` / `.rack-card` / `.rack-telemetry-bar`).
- **AI Tells & Polish Gaps:**
  - `🔒` emoji inside `.badge` (`6969`) should be an inline monochrome SVG matching `dashboard.html` / `login.html`.
  - `#approveKey` (`6980`) and `#approveEmail` (`6981`) have `padding: 11px 14px`, producing `41px` and `40px` heights (`< 44px` touch floor on `390px` mobile).
  - No loading spinner on `"Linking This Device…"` (`6972`) or `"Approving…"` (`7069`).
  - Missing brand header (`S` logo mark) and footer (`SWEEPR VPN (UK Sole Trader)`, `/support`).

### What to Delete / Cut
1. **Cut automatic `if (token) redeemFlowA();` on raw `GET /pair?t=...` load (`website/server.mjs:7094`)** — replace initial `?t=` state (`6971-6973`) with a 1-tap `"Confirm & Link This Device"` button (`POST /api/vpn/pair/redeem`) so QR camera link-previews, prefetchers, and iOS preview sheets never consume the single-use `ptk_` token prematurely!
2. **Cut `sweeprvpn://activate` primary CTA when `info.os === 'ios'` (`website/server.mjs:7047, 7052`)** — on iOS, route primary CTA to `/ios-app` (Safari Web App + WireGuard `.mobileconfig` instructions) or `/download/SWEEPRVPN.mobileconfig` and `/dashboard` `.conf` export, since native iOS App Store client is pre-launch (`#220`/`#240`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Status | Line-Referenced Evidence |
|---|---|---|---|---|
| Perception & Grouping | 1 | **Aesthetic-Usability Effect** | **Pass** | Crisp white `.card` (`6954`) with strong contrast (`>= 4.83:1`) and generous whitespace. |
| Perception & Grouping | 2 | **Common Region** | **Pass** | `.box` (`6958`) cleanly frames signed-in status (`6977`), key inputs (`6978-6982`), and activated license box (`7051`). |
| Perception & Grouping | 3 | **Law of Proximity** | **Pass** | Related key/email fields sit together inside `.box` above `#approveBtn` (`6978-6984`). |
| Perception & Grouping | 4 | **Law of Prägnanz** | **Pass** | Minimal single-purpose card (`max-width: 440px`) with 1 clear job per query mode. |
| Perception & Grouping | 5 | **Law of Similarity** | **Pass** | Consistent `.btn-go` primary and `.btn-soft` secondary button styles (`6960-6962`). |
| Perception & Grouping | 6 | **Law of Uniform Connectedness** | **Pass** | Single `.card` container connects badge, heading, details, and action button. |
| Perception & Grouping | 7 | **Von Restorff Effect** | **Pass** | Emerald `.btn-go` (`6961`) clearly stands out against neutral `#fff`/`#f8fafc` card. |
| Memory & Decisions | 8 | **Choice Overload** | **Pass** | At most 1–2 actions per state (`Approve & Unlock Desktop` or `Open in App` / `Download`). |
| Memory & Decisions | 9 | **Chunking** | **Pass** | Clearly separates signed-in email + slot usage `(X / 3 devices used)` (`6977`) from action button. |
| Memory & Decisions | 10 | **Cognitive Bias** | **Pass** | Zero manipulative defaults or urgency pressure. |
| Memory & Decisions | 11 | **Cognitive Load** | **Needs Work** | Unauthenticated mobile users scanning a desktop `?c=` QR are asked to type/paste a 24-char `SWEEPR-VPN-XXXX-XXXX-XXXX` key on a phone keyboard (`6980`) instead of being offered a quick `/login` OTP link! |
| Memory & Decisions | 12 | **Flow** | **Fail** | Flow breaks in 3 places: (1) previewing `?t=` burns the token (`7094`); (2) iOS users tapping `"Open in SWEEPR VPN App"` (`7052`) hit Safari's invalid protocol error; (3) invalid `/pair` (`6986-6988`) has zero buttons to continue. |
| Memory & Decisions | 13 | **Goal-Gradient Effect** | **Pass** | Shows `Slot X of 3` (`7050, 7086`) on completion. |
| Memory & Decisions | 14 | **Hick's Law** | **Pass** | Single primary decision in `?c=` and `?t=` states. |
| Memory & Decisions | 15 | **Mental Model** | **Needs Work** | iPhone users expect `"Open in SWEEPR VPN App"` (`7052`) to launch an installed iOS app, which does not exist yet; `/pair` error (`7037`) points to `/dashboard` instead of telling them to rescan a fresh QR from their other device. |
| Memory & Decisions | 16 | **Miller's Law** | **Pass** | 1–2 inputs (`#approveKey`, `#approveEmail`) and 1–2 buttons per screen. |
| Memory & Decisions | 17 | **Peak-End Rule** | **Needs Work** | Desktop approval (`7085-7086`) ends cleanly (`✓ Desktop Unlocked!`), but iOS Flow A (`7052`) ends in a broken `sweeprvpn://` deep link, and invalid `/pair` (`6986`) ends in a dead card. |
| Memory & Decisions | 18 | **Selective Attention** | **Pass** | Centered card eliminates all competing chrome. |
| Memory & Decisions | 19 | **Serial Position Effect** | **Pass** | Status/confirmation first, key box second, CTA last. |
| Memory & Decisions | 20 | **Working Memory** | **Pass** | Pre-fills saved `localStorage` key/email (`7097-7100`) and displays active license key after redemption (`7051`). |
| Memory & Decisions | 21 | **Zeigarnik Effect** | **Pass** | `"Approve Desktop Device"` + device name (`6975-6976`) frames an immediate open loop to resolve. |
| System & Design | 22 | **Doherty Threshold** | **Needs Work** | Initial `?t=` state (`6972`) lacks a visible spinner/progress bar while waiting for `POST /api/vpn/pair/redeem`. |
| System & Design | 23 | **Fitts's Law** | **Needs Work** | `#approveKey` (`41px`) and `#approveEmail` (`40px`) on `?c=` unauthenticated state (`6980-6981`) fall below `44px` touch target height across `1440/768/390` (`viewport-inspection.json`). |
| System & Design | 24 | **Jakob's Law** | **Needs Work** | Missing SWEEPR logo mark and legal/support footer breaks multi-page brand continuity. |
| System & Design | 25 | **Occam's Razor** | **Pass** | Lean inline HTML/JS (`171` lines total) with zero bloated assets. |
| System & Design | 26 | **Paradox of the Active User** | **Pass** | Authenticated session (`hasSession` at `6977`) skips key entry completely—1 tap to `"Approve & Unlock Desktop"`. |
| System & Design | 27 | **Pareto Principle** | **Pass** | Handles 100% of Flow A (`?t=`) and Flow B (`?c=`) QR pairing paths. |
| System & Design | 28 | **Parkinson's Law** | **Pass** | Tight `440px` card keeps pairing focused. |
| System & Design | 29 | **Postel's Law** | **Needs Work** | Backend cleans whitespace and uppercases key (`server.mjs:6783`), **but** `/pair` doesn't accept a `/login` redirect back to `/pair?c=...`, and saves keys under different `localStorage` names than `/ios-app` (`7043-7044` vs `vpn-mobile-ui.mjs:914`). |
| System & Design | 30 | **Tesler's Law** | **Pass** | QR session handshake, Ed25519 signing, and slot allocation are handled seamlessly server-side. |
| Interaction & Friction | 31 | **Information Scent** | **Needs Work** | Invalid `/pair` (`6986-6988`) offers no CTA scent; unauth `?c=` (`6978-6982`) offers no `"Don't have your key handy? Sign in first"` link to `/login`. |
| Interaction & Friction | 32 | **Visibility of System Status** | **Needs Work** | `"Linking This Device…"` (`6972`) has no animated indicator/spinner; `redeemFlowA()` connection error (`7055`) has no retry button. |
| Interaction & Friction | 33 | **Error Prevention** | **Fail** | `if (token) redeemFlowA();` (`7094`) auto-consumes the single-use `ptk_` token on raw `GET` page load without user click, allowing QR previewers/prefetchers to invalidate the code before the user sees it! |
| Interaction & Friction | 34 | **Fogg Behavior Model** | **Pass** | Phone-camera QR scan + 1-tap approval (`hasSession` at `6977`) creates high conversion ability when session cookie is present. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 3 **Cross-Device Onboarding & Activation** (Flow A: Portal/Desktop QR -> Mobile; Flow B: Desktop Reverse-QR -> Mobile Approval).
- **4 Core SaaS Concepts:**
  - *Time to Value:* Very fast (~5–10s) when authenticated, **but** loses TTV if a QR preview burns `?t=`, if iOS user hits broken `sweeprvpn://`, or if unauthenticated mobile user has to hunt for their `24`-char license key without a `/login` shortcut.
  - *Self-Serve to Support Handoffs:* Zero `/support` link on `/pair` (`6944-7105`), even on `"Could Not Link Device"` (`7037`), `"Invalid Pairing Link"` (`6986`), or `"Connection Error"` (`7055`)!
  - *Lifecycle Messaging Alignment:* Correctly enforces `3 simultaneous devices` (`6973, 6977, 7050`), **but** violates `#220`/`#240` iOS pre-launch rule on `7052` by offering `sweeprvpn://activate` (`"Open in SWEEPR VPN App"`) to iOS devices.
  - *Involuntary Churn Prevention:* N/A directly, though faster multi-device activation reduces Day-1 refund requests.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow across all 4 inspected states (`pair`, `cond:pair-token-dummy`, `cond:pair-challenge-dummy`, `cond:pair-challenge-auth`). Only `#approveKey` (`41px`) and `#approveEmail` (`40px`) fall below `44px` on `?c=`.
- **Privacy / Legal Irony Check:**
  - **Good:** Zero GA4 (`gtag.js`), zero third-party requests, strict `X-Robots-Tag: noindex, nofollow` + `<meta name="robots" content="noindex, nofollow">` + `Cache-Control: no-store` (`6950, 7106`).
  - **Gap:** Missing `SWEEPR VPN (UK Sole Trader)` attribution and `/privacy` / `/support` links; `SPECULATION_RULES_HTML` (`server.mjs:3153-3163`) and `sweepr_order_draft=1` (`4615-4642`) do not exempt `/pair`.
- **OS / Desktop Edge States:** `detectOs()` (`7003-7010`) detects `ios`, `android`, `macos`, `linux`, `windows`, yet `redeemFlowA()` (`7047-7053`) ignores `info.os === 'ios'` (no App Store app yet) and `info.os === 'linux'` (CLI `.conf` only, `/setup/linux-cli-wireguard`).
- **CWV / SEO / OG / WCAG 2.2 AA:**
  - Inline CSS/JS = instant render (`< 10 KB`).
  - **WCAG 2.2 AA Failures:**
    - `1.3.1 / 3.3.2`: `<label style="...">Your License Key</label>` (`6979`) lacks `for="approveKey"`; `#approveEmail` (`6981`) has **no `<label>` at all** (placeholder only).
    - `2.5.5` (Fitts `44px`): `#approveKey` (`41px`) and `#approveEmail` (`40px`) at `6980-6981`.
    - `4.1.3` (Status Messages): `#pairErr` (`6983`) lacks `role="alert"` / `aria-live="polite"`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Auto-Redeem Flow A (`?t=`) Initial State (`website/server.mjs:6972-6973, 7094`)
- **Before (`website/server.mjs:6972-6973`):** `"Linking This Device…"` / `"Verifying your one-time QR pairing token and reserving a device slot (up to 3 devices — desktop or mobile)."` (auto-runs on `GET` load)
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Link This Device to SWEEPR VPN"` / `"Tap below to claim 1 of your 3 device slots using this one-time pairing link."` + Button: `"Confirm & Link This Device"`
  - *Round 2 (Critique — Error Prevention + B4 + B7):* Requiring an explicit tap prevents QR link-previewers/bots from consuming the single-use `ptk_` token (`server.mjs:6639`). Keep device slot count dynamic (`${sessAcc ? ... : MAX_DEVICES_PER_ACCOUNT}`).
  - *Round 3 (Refine):* Tighten copy and clearly state that the link expires in 2 minutes.
- **Final Iterated Rewrite:** Heading: `"Link This Device to SWEEPR VPN"` · Body: `"Tap below to activate this device and reserve 1 of your 3 simultaneous slots (valid 2 minutes)."` · CTA: `"Link This Device Now"`

### Item 2: iOS Flow A Success CTA (`website/server.mjs:7052-7053`)
- **Before (`website/server.mjs:7052-7053`):** `<a href="sweeprvpn://activate?...">Open in SWEEPR VPN App</a>` + `<a href="/download">Download SWEEPR VPN App</a>`
- **Rounds (1–3):**
  - *Round 1 (Draft):* If `info.os === 'ios'`: `"Open iOS Launcher & WireGuard Setup"` (`/ios-app`) + `"Export WireGuard .conf in Portal"` (`/dashboard`), with note that native iOS App Store client is pre-launch.
  - *Round 2 (Critique — `#220/#240` Pre-Launch Rule + Mental Model + B7):* Eliminates broken `sweeprvpn://` Safari error on iPhone/iPad while preserving `sweeprvpn://activate` for Android/Windows/macOS! Also write `sweepr_key` / `sweepr_email` to `localStorage` so `/ios-app` picks up the activated key immediately.
  - *Round 3 (Refine):* Crisp OS-branched CTA + plain-English next step for iPhone/iPad.
- **Final Iterated Rewrite (when `info.os === 'ios'`):** Note: `"iOS App Store client is pre-launch — your key is saved! Open the Safari Web App or import a WireGuard .conf via the free WireGuard iOS app."` · Primary CTA (`/ios-app`): `"Open iOS WireGuard Setup"` · Secondary CTA (`/dashboard`): `"Export WireGuard .conf"`

### Item 3: Invalid Pairing Link & Expired Error Recovery (`website/server.mjs:6986-6987, 7037`)
- **Before (`website/server.mjs:6986-6987, 7037`):** `"Invalid Pairing Link"` / `"Please scan a fresh QR code from your SWEEPR VPN Customer Portal or Desktop App."` (no button) and `'Could Not Link Device'` / `'This QR code has expired.'` / `'Open Customer Portal'` (`7037`)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add `"Sign In to Customer Portal"` (`/login`) and `"Need Help? Contact Support"` (`/support`) on invalid/expired states, plus clear instructions to generate a fresh 2-minute QR.
  - *Round 2 (Critique — B7, Error Recovery):* If the user isn't signed in on their phone, `/dashboard` redirects to `/login`; linking `/login` (or `/dashboard` when `hasSession`) plus `/support` avoids confusion.
  - *Round 3 (Refine):* Keep copy helpful and non-blaming (`ux-copy` principle 4).
- **Final Iterated Rewrite:** Heading: `"Pairing Link Expired or Invalid"` · Body: `"One-time QR codes expire after 2 minutes or 1 scan. Generate a fresh QR code in your Customer Portal or desktop app."` · Primary CTA: `"Open Customer Portal"` (`/dashboard` if `hasSession`, else `/login`) · Secondary Link: `"Contact Support"` (`/support`)

### Item 4: Unauthenticated `?c=` Key Entry Recovery (`website/server.mjs:6979-6982`)
- **Before (`website/server.mjs:6979-6982`):** `"Your License Key"` (`<label>` without `for`) + `#approveKey` + `#approveEmail` (no `<label>`)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add explicit `<label for="approveKey">` and `<label for="approveEmail">`, plus `"Don't have your key? Sign in with your email code"` link to `/login`.
  - *Round 2 (Critique — Cognitive Load + WCAG 1.3.1/3.3.2):* Solves both accessibility and the common mobile friction of not remembering a 24-character license key!
  - *Round 3 (Refine):* Keep helper link succinct under the box.
- **Final Iterated Rewrite:** Labels: `"License Key"` (`for="approveKey"`) / `"Account Email (optional)"` (`for="approveEmail"`) · Helper: `"Don't have your key handy? Sign in with a 6-digit email code"` (`/login`)

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #220/#240-IOS]` Replacing `sweeprvpn://activate` (`website/server.mjs:7047, 7052`) for iOS user agents on `/pair` enforces `#220`/`#240`'s canonical rule that the native Apple App Store client (`apps/mobile-ios`) is `PRE-LAUNCH / NOT YET LIVE`.
- `[TRIBUNAL_CANDIDATE: #220/#240-ENTITY]` Adding `SWEEPR VPN (UK Sole Trader)` attribution footer on `/pair` aligns with `#220`/`#240` entity canonicalization.
- `[TRIBUNAL_CANDIDATE: #250-SPECULATION]` Adding `/pair*` to `SPECULATION_RULES_HTML` exclusions (`website/server.mjs:3153-3163`) and `sweepr_order_draft=1` exemptions (`4615-4642`) protects single-use `?t=` pairing links while maintaining `#250`'s `speculationrules` safety pattern.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Require explicit button click before redeeming `GET /pair?t=...` (`website/server.mjs:6971-6973, 7094`):** render a `"Link This Device Now"` button that invokes `redeemFlowA()` on click instead of auto-executing on `DOMContentLoaded` (`7094`), preventing QR previewers/prefetchers from burning single-use `ptk_` tokens (`6639`). Also exclude `/pair*` in `SPECULATION_RULES_HTML` (`3153-3163`) and `sweepr_order_draft=1` (`4615-4642`).
2. **[P0 | Effort: Low | Impact: High]** **Fix iOS `sweeprvpn://activate` dead deep link & sync `localStorage` keys (`website/server.mjs:7041-7053`):** when `info.os === 'ios'`, swap `"Open in SWEEPR VPN App"` (`7052`) for `/ios-app` + `/dashboard` WireGuard setup + pre-launch disclosure, and write `sweepr_key` / `sweepr_email` alongside `sweepr_vpn_code` / `sweepr_vpn_license_key` so `/ios-app` reads paired keys automatically. (For `info.os === 'linux'`, swap `/download` for `/setup/linux-cli-wireguard`.)
3. **[P1 | Effort: Low | Impact: Medium]** **Fix WCAG 1.3.1/3.3.2 labels, `44px` input targets, and recovery CTAs (`website/server.mjs:6959, 6978-6988, 7037, 7055, 7086`):** add `for="approveKey"` (`6979`) and `<label for="approveEmail">` (`6981`), increase `.input` (`6959`) `min-height: 44px; font-size: 16px`, add `role="alert"` to `#pairErr` (`6983`), add `"Sign in with email code"` (`/login`) on unauth `?c=`, add recovery buttons to invalid `/pair` (`6986-6988`) and connection error (`7055`), and coerce `Number(d.devices_used)` / `Number(d.max_devices)` at `7086`.
4. **[P2 | Effort: Low | Impact: Low]** **Align visual tokens & entity trust (`website/server.mjs:6953-6969, 6990`):** replace `🔒` emoji (`6969`) with inline monochrome SVG, optionally unify palette with Warm Mineral Paper (`#f7f7f5` background, `#047857` accent), and add footer with `/support` + `© 2026 SWEEPR VPN (UK Sole Trader)`.
