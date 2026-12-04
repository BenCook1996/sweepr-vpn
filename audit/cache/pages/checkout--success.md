# Page Audit: `/checkout/success` (`checkout--success`)

## 1. Header Metadata
- **Slug:** `checkout--success`
- **URL Route:** `/checkout/success` (`https://sweeprvpn.com/checkout/success?web=1&subscription_id=...&account_id=...`, plus bare `/checkout/success` -> `cond:checkout-success-bare`)
- **File Path:** `website/server.mjs:4061–4265` (`renderCheckoutSuccessPage(acc, false, isPopup)`) and route handler `website/server.mjs:6071–6207`
- **Category:** `pricing-checkout`
- **Overall Grade:** **F** *(P0 Live Node.js Crash)*
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D**
  - **Pillar B (Content Quality & UX Writing B1–B10):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **F**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **F**
- **Viewport Status (`1440 / 768 / 390`):**
  - **P0 CRITICAL LIVE SERVER CRASH (`status: 0`, `ECONNRESET`):** Probing any valid `GET /checkout/success?subscription_id=...&account_id=...` crashes the Node.js process immediately (`ReferenceError: safeJsKey is not defined at renderCheckoutSuccessPage (website/server.mjs:4154:13)`). Lines `4148–4153` declare `const safeJsKey = ...` *inside* the client `<script>` HTML string, and then lines `4154–4194` interpolate `${safeJsKey}`, `${safeJsEmail}`, `${safeJsSubId}`, `${safeJsAccId}`, `${safeJsPlan}`, `${safeJsPlanLabel}` in **Node.js template literal scope**! Even without the `${...}` crash, line `4148` executes `acc?.licenseKey` inside browser JS where `acc` doesn't exist.
  - **`cond:checkout-success-bare` (`GET /checkout/success` without params):** `server.mjs:6097–6099` returns `302 /order?error=payment_incomplete` (`200 OK` after redirect; `0px` overflow across `390/768/1440`; inherits `/order`'s `9` `<24px` tap targets at `390px`).
  - **Static Source Inspection (`server.mjs:4103–4265`):** Copy/share controls (`4219` `py-2`, `4252` `py-2`, `4257–4259` `px-3 py-1.5`) render `<44px` tall (`~28–36px`) across touch/mobile.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Mixed:** Outputs the live `SWEEPR-VPN-XXXX-XXXX-XXXX` license key (`4217`), referral link `?ref=` (`4106, 4251`), and Customer Portal QR button (`4236`), **but** the page header (`🎉` + `"You're Activated!"`, `4201, 4207`) and generic unlock bullets (`4225–4226`) look like an AI-generated SaaS receipt template.

### Proof of Work & Truth Defects (Critical Contradiction)
1. **P0 Live Runtime Failure (`4148–4194`):** Zero paying customers can view their license key, download link, or trigger the GA4 `purchase` event (`4166`) because `renderCheckoutSuccessPage` crashes Node (`4154`).
2. **False Free Smart-TV Blocker Claim (`4227`):** Line `4227` **unconditionally outputs** `"✓ Home Wi-Fi Device Scanner & Smart-TV Spy Blocker Included Free"` to **every customer**, even when `acc?.wifiRadarAddon` is `false`! Right beneath it, line `4228` conditionally renders `"✓ SWEEPR Wi-Fi Radar & Smart-TV Shield Add-on Active"`. A buyer who declined the `+£14.99/yr` add-on is falsely told they got Smart-TV Spy Blocker for free!
3. **Hardcoded Add-On Claim in Referral Share Text (`4257–4259`):** WhatsApp (`4257`) and Telegram (`4258`) share links advertise `"10Gbps WireGuard + Smart-TV ACR Blocker"` as if it comes free with every invite.
4. **Missing Verification & Setup Proof:** Zero SHA-256 checksum (`B2D1A295...`) or Authenticode note beside `Download App` (`4233`), zero mention that Apple App Store iOS is pre-launch (so iPhone users must use `Customer Portal & QR Setup` / `.mobileconfig`), and zero mention of Linux `.conf` setup.

### AI Clichés & Visual Tells
- Emoji icons `🎉` (`4127, 4201`) and `🎁` (`4244`), AI gradient CTA (`bg-gradient-to-r from-emerald-500 to-teal-500`, `4233`), and generic copy (`"Streaming Speed Booster & Automatic Drop Protection"`, `4226`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence & Line References |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Pass** | Badge (`4204`), `"You're Activated!"` (`4207`), and `licenseKeyText` (`4217`) sit at the top—*when not crashing at `4154`*. |
| **B2. Scannability** | **Pass** | Single centered column (`max-w-xl`), clear key box (`4213–4230`), 2-button grid (`4232–4239`), and referral block (`4242–4261`). |
| **B3. Plain Language for Jargon** | **Needs Work** | `4226` `"Automatic Drop Protection"` is vague; `4237` `"Customer Portal & QR Setup"` doesn't explain *which* users need QR vs `.exe` (iOS, routers, Linux, Android). |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Download App"` (`4233`) is generic without OS/size (`Download for Windows (~723 KB)` or `Choose Your Device`); `"Customer Portal & QR Setup"` (`4237`) blurs portal login vs router/mobile `.conf`. |
| **B5. User Outcomes Over Features** | **Needs Work** | `4225–4227` read like feature checklist items rather than guiding the user's first 60 seconds to first encrypted connection (`Stage 3`). |
| **B6. Progressive Disclosure** | **Pass** | Keeps receipt compact and delegates QR/`.conf` pairing to `/dashboard` (`4236`), **though** omits 3-step quickstart (`1. Download -> 2. Paste key -> 3. Connect`). |
| **B7. Helpful Microcopy at Friction** | **Fail** | (1) No mention that email backup (`activated` email) was also sent; (2) No iOS pre-launch or Linux `.conf` guidance; (3) No referral payout/qualification rules (`4248` says `"automatically credited +30 extra days free"` without noting 1-time limit or how friend claims it); (4) No `/support` or `14-day refund` link if key fails to activate. |
| **B8. Consistent Voice & Tone** | **Fail** | Dark `#0b1120` theme (`4198`) clashes violently with light `/order` (`#f8fafc`) and Mineral Paper (`#fbfaf7`); `4227` `"Smart-TV Spy Blocker"` vs `4228` `"SWEEPR Wi-Fi Radar & Smart-TV Shield"` vs `4258` `"Smart-TV ACR Blocker"`. |
| **B9. Conversational "You/Your"** | **Pass** | Uses `"you/your"` cleanly (`4209, 4224, 4248`). |
| **B10. Eliminate Redundancy** | **Needs Work** | `4227` (`Smart-TV Spy Blocker Included Free`) conflicts/duplicates with `4228` (`SWEEPR Wi-Fi Radar & Smart-TV Shield Add-on Active`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Visual Craft & AI Tells:**
  1. **Severe Theme Disconnect (`4198–4199`):** Immediately after paying on a light `#f8fafc` `/order` page, the user is thrown onto a generic `#0b1120` / `#131c31` dark-mode card (`border-emerald-500/30 rounded-3xl`) with no navbar, no footer, and zero `style.css` Mineral Paper tokens.
  2. **Emoji & Gradient Slop (`4127, 4201, 4233, 4244`):** `🎉` inside a `64x64px` rounded square (`4201`), `🎁` in uppercase referral header (`4244`), and `bg-gradient-to-r from-emerald-500 to-teal-500` (`4233`).
  3. **No `<nav>` / `<footer>` / Support Path:** Zero link to `/support`, `/login`, `/refund`, or `/privacy`.
  4. **Touch Target Shortfalls (`4219, 4252, 4257–4259`):** `py-2` (`~32px` tall) and `px-3 py-1.5` (`~28px` tall) buttons violate `>=44px` mobile touch target standards.

### What to Delete / Cut
1. **Fix Node/JS Scope Bug Immediately (`server.mjs:4148–4194`):** Move `const safeJsKey = ...` through `safeJsPlanLabel` **above** ``return `<!DOCTYPE html>` `` (`4121`) so Node safely serializes them once instead of crashing at `4154`.
2. **Delete False Line `4227` (`✓ Home Wi-Fi Device Scanner & Smart-TV Spy Blocker Included Free`):** Replace with accurate `"✓ Free 30-Second Local Home Wi-Fi Device Scanner"` and leave Smart-TV Shield strictly inside `${acc?.wifiRadarAddon ? ... : ''}` (`4228`).
3. **Delete `🎉` / `🎁` Emojis (`4127, 4201, 4244`) & `bg-gradient-to-r` (`4233`):** Replace `🎉` with a crisp emerald SVG checkmark badge (`charles-unslop` Pass 3: Icons) and `bg-gradient-to-r` with `btn btn-go` (`style.css`).
4. **Delete Dark `#0b1120` Wrapper (`4198–4199`):** Restyle in Warm Mineral Paper (`#fbfaf7`) + `.rack-card` matching `/pricing`, `/order`, and `/dashboard`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Verdict | Evidence & Line References |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Fail** | Page crashes Node (`4154`); static template uses off-brand `#0b1120` dark card (`4198`), `🎉` emoji (`4201`), and gradient button (`4233`). |
| 2 | Perception | **Common Region** | **Pass** | License key box (`4213`), action grid (`4232`), and referral card (`4242`) are cleanly separated. |
| 3 | Perception | **Law of Proximity** | **Pass** | `Copy License Key` (`4219`) sits right beside `#licenseKeyText` (`4217`); `Copy Link` (`4252`) sits beside URL input (`4251`). |
| 4 | Perception | **Law of Prägnanz** | **Pass** | Simple single-column layout (`max-w-xl`). |
| 5 | Perception | **Law of Similarity** | **Fail** | Dark `#0b1120` receipt clashes with light `/pricing`, `/order`, and `/dashboard`; `4227` vs `4228` repeat contradictory Smart-TV strings. |
| 6 | Perception | **Law of Uniform Connectedness** | **Pass** | Key + unlocked summary sit inside one bordered container (`4213–4230`). |
| 7 | Perception | **Von Restorff Effect** | **Pass** | `licenseKeyText` (`4217`, `text-emerald-400 font-mono`) and `Download App` (`4233`) stand out cleanly. |
| 8 | Memory/Decision | **Choice Overload** | **Needs Work** | Competing post-purchase actions (`Copy License Key`, `Download App`, `Customer Portal & QR Setup`, `Copy Link`, `WhatsApp`, `Telegram`, `Email`) run before the user has even installed the app! |
| 9 | Memory/Decision | **Chunking** | **Pass** | Receipt separates key, included items, next buttons, and referral. |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Asking for a referral (`4242–4260`) *immediately* before the customer has experienced 1 second of VPN speed/onboarding wastes Peak-End goodwill; false `4227` creates expectation mismatch. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Non-Windows users (iOS pre-launch, Linux, router) must guess whether to click `Download App` (`4233`) or `Customer Portal & QR Setup` (`4236`). |
| 12 | Memory/Decision | **Flow** | **Fail** | **Broken (`ECONNRESET` crash at `4154`)**; even once fixed, clicking `Download App` goes to generic `/download` without passing `?platform=` or returning user to onboarding steps. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Needs Work** | Payment finished, **but** no 3-step activation checklist (`1. Download -> 2. Paste Key -> 3. Connect`) guides the user to their first WireGuard handshake (`Stage 3`). |
| 14 | Memory/Decision | **Hick's Law** | **Needs Work** | Referral share bar (`4` actions) competes directly with `Download App` (`4233`) and `Customer Portal` (`4236`). |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | Buyers who unchecked `Wi-Fi Radar` on `/order` see `"✓ Home Wi-Fi Device Scanner & Smart-TV Spy Blocker Included Free"` (`4227`) and think they got the paid add-on free. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Compact 3-4 item receipt structure. |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | The emotional peak of checkout (just paid!) ends in a **server crash (`ECONNRESET`, `4154`)**; statically it lacks a branded receipt + `/support` + next-step clarity. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | Emerald key (`4217`) and primary CTA (`4233`) capture attention. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | License key sits first (`4217`), followed by download/portal (`4233–4236`). |
| 20 | Memory/Decision | **Working Memory** | **Pass** | Saves `sweepr_vpn_license_key` and `sweepr_vpn_email` to `localStorage` (`4155–4159`)—once `4148–4154` is fixed. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Needs Work** | Doesn't show `"0 of 3 devices connected"` prompt to drive immediate activation (unlike CRM `24h_zero_handshake_rescue`). |
| 22 | System/Design | **Doherty Threshold** | **Fail** | Crashes immediately (`status: 0`) on valid requests (`4154`). |
| 23 | System/Design | **Fitts's Law** | **Fail** | `Copy License Key` (`4219`, `py-2`), `Copy Link` (`4252`, `py-2`), and WhatsApp/Telegram/Email (`4257–4259`, `px-3 py-1.5`) are `<44px` tall on touch screens. |
| 24 | System/Design | **Jakob's Law** | **Needs Work** | Missing standard order-confirmation receipt details (`Order/Subscription ID`, `Amount Paid`, `Email backup sent`, `Print/Support link`). |
| 25 | System/Design | **Occam's Razor** | **Needs Work** | `4227` vs `4228` contradiction and premature referral block add noise before first handshake. |
| 26 | System/Design | **Paradox of the Active User** | **Pass** | Immediate `Copy License Key` (`4219`) and `Download App` (`4233`) let active users act at once. |
| 27 | System/Design | **Pareto Principle** | **Needs Work** | 80% of value here is getting the user's **first WireGuard handshake** (`24h_zero_handshake_rescue` prevention), yet download/QR guidance is a bare 2-button row. |
| 28 | System/Design | **Parkinson's Law** | **Pass** | Fast self-contained success screen (once crash is fixed). |
| 29 | System/Design | **Postel's Law** | **Fail** | Inline `onclick="navigator.clipboard.writeText('${licenseKey}')"` (`4219, 4252`) lacks `try/catch` / `execCommand` fallback, interpolates un-JS-escaped `${licenseKey}` inside `'...'`, and never resets `'Copied ✓'`. |
| 30 | System/Design | **Tesler's Law** | **Needs Work** | Sets `sweepr_session` cookie automatically (`6205`)—great!—but fails to detect OS for `Download App` (`4233`) or pre-fill `/dashboard` QR setup instructions. |
| 31 | Interaction | **Information Scent** | **Needs Work** | `"Download App"` (`4233`) doesn't signal OS support or iOS `.mobileconfig`/QR fallback; `"Customer Portal & QR Setup"` (`4236`) doesn't explain router `.conf` export. |
| 32 | Interaction | **Visibility of System Status** | **Fail** | `Copied ✓` (`4219, 4252`) never resets back to `Copy`, and if `navigator.clipboard` rejects (HTTP/WebView/permissions), UI fails silently with uncaught Promise rejection. |
| 33 | Interaction | **Error Prevention** | **Fail** | **P0 crash (`4154`)**; unsafe inline single-quoted `'${licenseKey}'` (`4219`) & `'${escapeHtml(referralShareUrl)}'` (`4252`); `4118` fallback defaults `monthly` `purchase` GA4 value to `12.49` even if `£1.99` intro was paid when `paid_value` isn't populated. |
| 34 | Interaction | **Fogg Behavior Model** | **Fail** | Server crash = zero ability; missing OS-specific download/QR clarity and `support` fallback increase post-payment anxiety. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:** Bridges **Stage 2 (Checkout Completion)** -> **Stage 3 (Onboarding & Activation)** and **Stage 6 (Expansion/Advocacy via Referral)**.
  - **Time to Value (TTV):** **Zero / Broken** due to P0 crash (`4154`). Post-fix, TTV is still slowed by sending iOS/Linux/router users to generic `/download` without highlighting `/dashboard` QR/`.conf` pairing.
  - **Self-Serve to Support Handoffs:** **Zero `/support` link** on `/checkout/success`! If a user doesn't see their email or struggles to activate, they have no help link.
  - **Lifecycle Messaging Alignment:** `server.mjs:854–977` runs `24h_zero_handshake_rescue` for accounts with 0 paired devices; `/checkout/success` should immediately drive Step 1 (Download / QR) -> Step 2 (Paste Key) -> Step 3 (Connect) to prevent zero-handshake drop-off.
  - **Involuntary Churn Prevention:** Sets `sweepr_session` cookie (`6205`) so clicking `Customer Portal & QR Setup` (`4236`) logs the user straight into `/dashboard` without an extra OTP round-trip! (Great feature—currently broken by `4154` crash before HTML sends.)
- **Responsiveness (`1440 / 768 / 390`):** Cannot render live due to `4154` crash; static template `max-w-xl` (`4199`) and `grid-cols-1 sm:grid-cols-2` (`4232`) are responsive, **but** buttons at `4219, 4252, 4257–4259` (`py-2`, `py-1.5`) are `<44px` on `390px` touch.
- **Privacy / Legal Irony Check:**
  - Fires GA4 `purchase` (`4166`) inside `<script>`—**however**, lines `4137–4142` do NOT check `navigator.webdriver` / `BOT_UA_RE` (unlike `nav.js:18–48`), and `sendHtml` at `6203–6206` sends `X-Robots-Tag: noindex, nofollow` **without `Cache-Control: private, no-store`**! Caching a personalized page containing `licenseKey` and `email` in browser/proxy history is a security/privacy defect.
- **OS & Edge States:** Bare `/checkout/success` (`cond:checkout-success-bare`) redirects cleanly to `/order?error=payment_incomplete` (`6098`); popup mode (`?popup=1`) posts `paypal_success` & `sweepr_checkout_complete` (`4184–4193`), also currently crashed at `4154`.
- **CWV / SEO / OG / WCAG 2.2 AA:** `noindex, nofollow` (`4126, 6204`); `<button>`s at `4219, 4252` lack `type="button"` and `<44px` height; `4251` readonly `<input>` lacks `<label>` or `aria-label`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Title, False Free Smart-TV Claim & Next-Step CTAs (`website/server.mjs:4127, 4201, 4207, 4227, 4233–4238`)
- **Before (`4127, 4201, 4207, 4227, 4233–4238`):**
  > `4127`: `You're Activated 🎉 — SWEEPR VPN Pro`
  > `4201 / 4207`: `🎉` / `You're Activated!`
  > `4227`: `✓ Home Wi-Fi Device Scanner & Smart-TV Spy Blocker Included Free`
  > `4233–4238`: `Download App` / `Customer Portal & QR Setup`
- **Rounds (1–3):**
  - *Round 1 Draft:* Remove `🎉` emojis, fix `4227` so Smart-TV Shield only shows when `acc?.wifiRadarAddon` is true, and rewrite CTAs to name Windows/macOS/Android downloads vs `.conf`/QR setup.
  - *Round 2 Critique (Pillar A + B4/B7/B8 + `charles-unslop`):* `🎉` in `<title>` and hero reads as AI template; `4227` actively lies to non-add-on customers; buyers need clear 3-step onboarding + iOS pre-launch / router `.conf` clarity + email confirmation notice.
  - *Round 3 Refine:* Crisp transactional tone, accurate plan entitlements, and explicit next-step labels.
- **Final Iterated Rewrite (Grade A):**
  > `4127`: `Payment Confirmed & License Ready — SWEEPR VPN Pro`
  > `4201 / 4207`: `<svg ...checkmark.../>` / `Your SWEEPR VPN Pro License Is Ready`
  > `4227`: `✓ Free 30-Second Local Home Wi-Fi Device Scanner` (and keep `4228` strictly conditional on `acc?.wifiRadarAddon`)
  > `4233–4238`: `1. Download App (Win / Mac / Android)` / `2. Open Portal for Router .conf & iOS QR`

### Item 2: Referral Share Text & Missing Receipt/Support Microcopy (`website/server.mjs:4244, 4257–4259`)
- **Before (`4244, 4257–4259`):**
  > `4244`: `🎁 Give 30 Days Free, Get 30 Days Free`
  > `4257–4259`: `Try SWEEPR VPN (10Gbps WireGuard + Smart-TV ACR Blocker) and get +30 days free:` / `10Gbps WireGuard VPN + Smart-TV ACR Shield (+30 Days Free):`
- **Rounds (1–3):**
  - *Round 1 Draft:* Remove `🎁`, replace `"Smart-TV ACR Blocker"` with accurate core WireGuard + Wi-Fi Scanner framing, and add a support + email receipt footer line.
  - *Round 2 Critique (Pillar A + B7):* Referral recipients only get WireGuard Pro (+30 days free), not the paid Smart-TV Shield add-on. Also add `"Receipt & license key also emailed to ${email} · Need help? Support"` below CTAs.
  - *Round 3 Refine:* Accurate share copy, zero emoji, clear support fallback.
- **Final Iterated Rewrite (Grade A):**
  > `4244`: `Give 30 Days Free, Get 30 Days Free`
  > `4257–4259`: `I use SWEEPR VPN (10 Gbps WireGuard + local Wi-Fi device scanner). Use my invite link for 30 extra days free:`
  > *(Footer helper)*: `Copy also emailed to ${email}. Native iOS App Store is pre-launch—use Customer Portal QR / .mobileconfig. Need setup help? Visit Support or view our 14-day Refund Policy.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250-ga4-purchase-crash]` — `server.mjs:4154` crashes Node before `4166` GA4 `purchase` event can ever execute, explaining why CRM GA4 telemetry (`protected-registry.json:2290`) recorded `27 begin_checkout -> 0 purchase`! Fixing `4148–4194` restores `#250` GA4 `purchase` tracking.
- `[TRIBUNAL_CANDIDATE: #212-addon-truth]` — `server.mjs:4227` falsely displays `Smart-TV Spy Blocker Included Free` even when `acc.wifiRadarAddon` is false, violating `#212` pricing/add-on honesty.
- `[TRIBUNAL_CANDIDATE: #220/#240-ios-prelaunch]` — Success screen omits iOS pre-launch / `.mobileconfig` QR note beside `Download App` (`4233`).

---

## 9. Actionable Fixes
1. **[P0 CRITICAL | Effort: Low | Impact: High]** Fix Node `ReferenceError: safeJsKey is not defined` at `website/server.mjs:4148–4194`: declare `const safeJsKey = JSON.stringify(...)` through `safeJsPlanLabel` in Node scope **before** `return \`<!DOCTYPE html>...\`` (`4121`), and also pass `Cache-Control: private, no-store` in `server.mjs:6203–6206`.
2. **[P0 | Effort: Low | Impact: High]** Remove false `"& Smart-TV Spy Blocker Included Free"` at `website/server.mjs:4227` (and `4257–4258` share strings) so Smart-TV Shield is only shown when `acc?.wifiRadarAddon` is true (`4228`).
3. **[P1 | Effort: Low | Impact: High]** Replace unsafe inline `onclick="navigator.clipboard.writeText('${licenseKey}')"` (`4219, 4252`) with an event listener reading `data-copy` / `#licenseKeyText.textContent`, `try/catch` + fallback, `type="button"`, `aria-label` on `4251`, and a 2-second label reset; fix `4118` monthly fallback to account for intro pricing if `paid_value` is absent.
4. **[P1 | Effort: Med | Impact: High]** Restyle `renderCheckoutSuccessPage` (`4198–4262`) from dark `#0b1120` + `🎉`/`🎁` + gradient button (`4233`) into Warm Mineral Paper (`#fbfaf7` + `.rack-card` + `/style.css`), enlarge all copy/share buttons (`4219, 4252, 4257–4259`) to `min-h-[44px]`, and add a 3-step quickstart + `/support` + `/refund` + SHA-256 + iOS pre-launch guidance.
