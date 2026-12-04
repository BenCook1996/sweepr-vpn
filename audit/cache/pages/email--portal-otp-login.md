# Audit: `email--portal-otp-login` (`email:portal-otp-login`)

## 1. Header Metadata
- **Slug:** `email--portal-otp-login`
- **URL Route:** `email:portal-otp-login`
- **File Path:** `website/server.mjs:8041-8042` (handler `/api/portal-login` fallback at `website/server.mjs:8033-8084`)
- **Category:** `email-template` (`email-template-text`)
- **Overall Grade:** **D**
- **Pillar Grades:** A: **C** | B: **D** | C: **D** | D: **D** | E: **D**
- **Viewport Status (`email_template_parity` / M2):** Plain-text ONLY (`Content-Type: text/plain; charset="UTF-8"` at `server.mjs:8052`), sent exclusively via Gmail SMTPS:465 when `crm.sendOtp` fails (`!crmOtpSent && isSignedUp && localAcc` at `8033`). M2 `email_template_parity` flagged omission of `SWEEPR VPN (UK Sole Trader)` entity sign-off, `/login` URL, and support contact. Additionally, it exposes `localAcc.licenseKey` without null-checking (`undefined` risk) and lacks a Resend HTTPS fallback path.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L8041-8042`: `"Your SWEEPR VPN Login & Activation Code"` + `"Your 6-digit SWEEPR VPN one-time login code is: ${otpToSend} (valid for 10 minutes)\nYour Full Product License Key is: ${localAcc.licenseKey}\n\nEnter ${otpToSend} on the login screen or paste ${localAcc.licenseKey} in the SWEEPR VPN app."` — functional, non-hype, no AI clichés, passes basic brand naming (`SWEEPR VPN`), **but** omits the canonical legal entity (`SWEEPR VPN (UK Sole Trader)`), omits the portal link, and mixes two unrelated credentials.
- **Proof of Work Gaps:**
  - Zero security hygiene proof: doesn't warn the user that SWEEPR staff will never ask for the 6-digit code, doesn't state what to do if the login wasn't requested, and doesn't link to `/login` (`https://sweeprvpn.com/login`).
- **Mechanism Over Adjectives:**
  - Good on mechanics (`6-digit ... one-time login code`, `valid for 10 minutes`), though mixing `Login` and `Activation Code` in the subject (`8041`) conflates portal authentication (OTP) with app licensing (`licenseKey`).
- **AI Clichés Detected:**
  - None (no hype/fluff), though raw minimal engineering text lacks finishing and safety copy.
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **Nullability Bug on `localAcc.licenseKey` (`L8042`):** `isSignedUp` (`server.mjs:8033`, let's note what `localAcc.licenseKey` can be) — if a user signed up or has a pending/lead/Google Play record without a generated `licenseKey`, `${localAcc.licenseKey}` prints `"undefined"` or `"null"` verbatim in the email body!
  - **Missing Entity & Support Contact (`L8042`):** Omits `SWEEPR VPN (UK Sole Trader)` (`protected-registry.json:2296`), omits `https://sweeprvpn.com/login`, and omits `support@sweeprvpn.com` / `/support`.
  - **Expiry Consistency vs CRM (`protected-registry.json:2251` vs `server.mjs:8029, 8042`):** CRM primary OTP template specifies `15-min expiry` (`protected-registry.json:2251`), while local fallback `server.mjs:8029` sets `10 * 60 * 1000` (`10 minutes`, matching `8042`). Acceptable internally, though aligning local TTL or keeping exact local copy truthful (`10 minutes`) is essential.
  - **Transport Single Point of Failure (`L8039-8084`):** Unlike `sendWelcomeLicenseEmail` (`2160`) and `sendTransactionalAccountEmail` (`2320`), this handler skips `RESEND_API_KEY` completely and only uses raw Gmail SMTPS:465. If port 465 or Gmail creds fail, fallback OTP fails silently while line `8088` still returns HTTP `200` (`WEB-NEW-03` uniform response), stranding the user in `/login` with no error!

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:8033-8084`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Needs Work** | OTP code is in line 3 (`8042`), preceded by greeting, and immediately followed by a separate `Full Product License Key` line that competes visually in plain text. |
| **B2. Scannability** | **Fail** | All lines are packed into unformatted plain text; `${otpToSend}` isn't isolated on its own clean line or big HTML digit block for quick glance / iOS QuickType OTP autofill. |
| **B3. Plain Everyday Language** | **Needs Work** | `"Login & Activation Code"` (`8041`) conflates two distinct tokens (`6-digit login code` vs `Product License Key`). |
| **B4. Action-Oriented Labels** | **Fail** | Plain-text only; zero clickable button or URL to return to `https://sweeprvpn.com/login?email=...&step=otp` (which `login.html:333` specifically supports!). |
| **B5. User Outcomes Over Features** | **Needs Work** | Tells user to paste OTP or license key, without reminding them what `/login` unlocks (WireGuard QR codes, router `.conf` exports, device slots, 1-click billing). |
| **B6. Progressive Disclosure** | **Fail** | Forces the full permanent `licenseKey` into every OTP login email (security risk if email is forwarded or glimpsed in notification preview) instead of keeping the email focused on the 10-minute OTP (with license key optionally tucked below or in `/dashboard`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Missing: (a) `"Didn't request this code? Ignore this email — your account is safe."`, (b) `"Never share this code"`, (c) link to `/support` if code isn't arriving or expired. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Needs Work** | Abrupt 3-line dump with no sign-off (`SWEEPR VPN Support (UK Sole Trader)` missing). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Uses `"Hi ${localAcc.name || 'there'}"` and `"Your 6-digit..."`. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `${otpToSend}` twice and `${localAcc.licenseKey}` twice within 4 lines (`8042`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email HTML & Rendering Craft:**
  - Plain-text ONLY (`Content-Type: text/plain` at `8052`). On mobile `390px` (iOS Mail / Gmail), there is no bold/monospace visual hierarchy for the 6-digit OTP, no copy-friendly large `32px` digit box, and no deep-link button back to `/login?email=...&step=otp`.
  - Worse, if a user opens this email on mobile notification banner, the first lines show both the OTP and `"Your Full Product License Key is: ..."`.
- **What to Delete / Cut:**
  - **Cut** `& Activation Code` from the subject (`L8041`) — focus strictly on the 1-time login code (`Your SWEEPR VPN Login Code: ${otpToSend}` or `Your 6-Digit SWEEPR VPN Login Code`).
  - **Cut** the permanent `Full Product License Key` (`L8042`) from the ephemeral OTP email (or guard `localAcc.licenseKey` and omit it completely from login OTPs so compromised/forwarded OTPs never leak permanent license keys — users see their key immediately upon logging into `/dashboard`!).
  - **Cut** the duplicate repetition of `${otpToSend}` in `"Enter ${otpToSend} on the login screen"` (`L8042`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--portal-otp-login`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Fail** | Raw plain-text 4-line dump feels unpolished and phishing-prone on a security/VPN brand. |
| 2 | Perception | **Common Region** | **Fail** | No boxed container separating the 6-digit OTP from instructions or footer. |
| 3 | Perception | **Proximity** | **Needs Work** | OTP and permanent license key sit right next to each other with zero blank line (`8042`), making them easy to confuse. |
| 4 | Perception | **Prägnanz** | **Needs Work** | Plain text mixes two codes (`otpToSend` + `licenseKey`) in one dense paragraph. |
| 5 | Perception | **Similarity** | **Fail** | Visually mismatched with `welcome-license` / `resend-license-key` HTML templates and missing `SWEEPR VPN (UK Sole Trader)` sign-off. |
| 6 | Perception | **Uniform Connectedness** | **Needs Work** | No link connecting the email back to `/login?email=...&step=otp`. |
| 7 | Perception | **Von Restorff Effect** | **Fail** | OTP code sits inline in plain text (`: ${otpToSend} (`) rather than standing alone on its own isolated line/box for 0.5s eye-capture. |
| 8 | Memory/Decision | **Choice Overload** | **Needs Work** | Giving BOTH a 6-digit OTP and a 22-char license key creates two paths (`"Enter OTP on login screen OR paste key in app"`) when the user specifically asked to log in to the web portal. |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Needs clear 3-chunk separation: (1) Big 6-digit OTP, (2) 10-min expiry + `/login` link, (3) Security warning + sign-off. |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Authority/trust bias suffers when a security code email omits domain links, brand entity, and phishing disclaimer. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | User must decide between OTP vs License Key and manually switch back to the `/login` browser tab without a helper link. |
| 12 | Memory/Decision | **Flow** | **Needs Work** | Missing `/login?email=...&step=otp` deep-link breaks users who clicked OTP from a different browser/app. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | User is 1 step away from `/dashboard`; clear 6-digit code completes the step. |
| 14 | Memory/Decision | **Hick's Law** | **Needs Work** | Dual credential instructions (`OTP` vs `licenseKey`) add unnecessary decision time. |
| 15 | Memory/Decision | **Mental Model** | **Fail** | Mixing a temporary 10-min OTP with a permanent license key confuses users (some paste the 6-digit OTP into the desktop app or paste the license key into `/login`!). |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | 6-digit numeric OTP fits working memory easily. |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | Ends abruptly with no reassurance, security note, or `SWEEPR VPN (UK Sole Trader)` sign-off. |
| 18 | Memory/Decision | **Selective Attention** | **Fail** | Inline code inside parentheses (`: 482910 (valid for 10 minutes)`) hurts fast scanning and iOS/Android tap-to-copy. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | OTP appears near the start of the message. |
| 20 | Memory/Decision | **Working Memory** | **Pass** | 6 digits are easy to hold for 5 seconds while switching tabs (especially if isolated on its own line for iOS/Android autofill). |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | 10-minute expiry timer creates mild urgency to finish logging in. |
| 22 | System | **Doherty Threshold** | **Needs Work** | Only uses Gmail SMTPS:465 (`8044`, 8s timeout) with no Resend HTTPS API path — slower and prone to silent failure. |
| 23 | System | **Fitts's Law** | **Fail** | Zero clickable button/link to open `/login?email=...&step=otp` or `/support`. |
| 24 | System | **Jakob's Law** | **Fail** | Standard SaaS OTP emails isolate the 6-digit code on its own centered line/card, state expiry, include a security disclaimer, and sign off with company entity + support. |
| 25 | System | **Occam's Razor** | **Needs Work** | Including `licenseKey` in a portal OTP email is unnecessary extra credential exposure. |
| 26 | System | **Paradox of the Active User** | **Pass** | Short enough to scan immediately once the OTP is isolated. |
| 27 | System | **Pareto Principle** | **Pass** | Delivers the primary OTP code needed by 100% of `/login` users. |
| 28 | System | **Parkinson's Law** | **Pass** | Short 10-minute window keeps login crisp. |
| 29 | System | **Postel's Law** | **Fail** | If `localAcc.licenseKey` is missing/null, template prints `"undefined"` verbatim (`8042`). |
| 30 | System | **Tesler's Law** | **Pass** | 6-digit OTP avoids passwords entirely. |
| 31 | Interaction | **Information Scent** | **Fail** | No `/login` link, no `/support` link, no entity footer. |
| 32 | Interaction | **Visibility of System Status** | **Pass** | Explicitly states `valid for 10 minutes` (`8042`). |
| 33 | Interaction | **Error Prevention** | **Fail** | No `"If you didn't request this, ignore this email"` notice, no null-guard on `licenseKey`, and silent SMTPS-only fallback can fail without notifying user (`8088`). |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | High motivation (user just requested login code), but lacking a clean copyable code block + `/login?email=...&step=otp` link slightly lowers ability on mobile. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Cross-cutting authentication gate across **Stage 3 (Onboarding/QR)**, **Stage 4 (Adoption/Device Slots)**, and **Stage 5 (Retention/1-Click Cancel or Pause)**. Any failure here blocks self-serve cancellation (`#240`/refund policy) and device QR activation!
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Putting the 6-digit code in the subject or isolated first line + linking `https://sweeprvpn.com/login?email=${encodeURIComponent(email)}&step=otp` (`login.html:330-335` already supports `?email=&step=otp`!) eliminates re-typing email if the user opens the email in another browser/app.
  2. **Self-Serve to Support Handoffs:** Currently omits `support@sweeprvpn.com` and `/support`. Users locked out after `5` failed attempts or expired 10-min codes need an explicit support link.
  3. **Lifecycle Messaging Alignment:** Must match CRM `otp` template purpose (ephemeral portal auth) and avoid leaking permanent `licenseKey` (or printing `undefined`). Must route through `sendTransactionalAccountEmail` (Resend + SMTPS `multipart/alternative`) instead of duplicating raw `tls.connect` Gmail-only socket code (`8044-8081`).
  4. **Involuntary Churn Prevention:** Portal OTP is the gateway to `/dashboard` card updates during the 7-day dunning grace period (`payment-failed-grace-dunning`) and `/dashboard` annual upgrades (`day21`). Transport reliability (Resend + SMTPS) directly prevents churn.
- **`390px` Mobile Client UX:** Isolated large monospace OTP (`font-size:28px;letter-spacing:6px`) + `48px` `"Open Login Page"` button ensures instant copy/autofill on iOS/Android.
- **Privacy / Legal / Compliance & Deliverability:**
  - Must include canonical **`SWEEPR VPN (UK Sole Trader)`** sign-off (`#220`).
  - Transactional security email (no promotional unsubscribe needed).
  - Adding Resend API support prevents Gmail port-465 single-point-of-failure.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subject Line (`server.mjs:8041`)
- **Before (`L8041`):** `Your SWEEPR VPN Login & Activation Code`
- **Round 1 (Draft):** `Your 6-Digit SWEEPR VPN Portal Login Code`
- **Round 2 (Critique — Pillar A & B1–B10):** Clearer mental model than `"Activation Code"`, which users confuse with their `SWEEPR-VPN-...` license key. Even better on mobile: putting the 6-digit code or clear expiry cue helps notifications, or keeping the subject clean for security (`Your SWEEPR VPN Login Code: ${otpToSend}` or `Your SWEEPR VPN Portal Login Code`). Note: some privacy guides avoid putting OTP in subject so lock-screen previews don't shoulder-surf it; keeping the code in the preheader/first line is safer for a privacy VPN!
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):** `Your SWEEPR VPN Portal Login Code (Expires in 10 Minutes)` — Separates portal OTP cleanly from the app license key and signals urgency without exposing the digits on lock screens.

### Item 2: Body Copy, Code Isolation & Security Footer (`server.mjs:8042`)
- **Before (`L8042`):**
  `Hi ${localAcc.name || 'there'},\n\nYour 6-digit SWEEPR VPN one-time login code is: ${otpToSend} (valid for 10 minutes)\nYour Full Product License Key is: ${localAcc.licenseKey}\n\nEnter ${otpToSend} on the login screen or paste ${localAcc.licenseKey} in the SWEEPR VPN app.`
- **Round 1 (Draft):** Isolate `${otpToSend}` on its own line/HTML box, remove `localAcc.licenseKey` (eliminates `undefined` bug and credential mixing), add `https://sweeprvpn.com/login?email=${encodeURIComponent(email)}&step=otp`, add phishing warning, and sign off with `SWEEPR VPN (UK Sole Trader)` + `support@sweeprvpn.com`.
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **B6 / Mental Model**: Wait — what if a user forgot their license key and clicked `/login` hoping to see it? Once they enter the 6-digit OTP, `/dashboard` displays their full license key + 1-click copy! Still, mentioning `"Once signed in, you can view your license key, QR codes, and billing"` solves that cleanly without leaking permanent keys in an OTP email.
  - Check **B7 / Error Prevention**: Clearly tell users not to share the code and what to do if they didn't request it.
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Hi ${localAcc.name || 'there'},

    Use this 6-digit one-time code to sign in to your SWEEPR VPN Customer Portal (expires in 10 minutes):

    ${otpToSend}

    Enter this code on the login screen:
    https://sweeprvpn.com/login?email=${encodeURIComponent(email)}&step=otp

    Once signed in, you can view your Product License Key, scan WireGuard QR codes, export router .conf files, or manage billing.

    Didn't request this code? You can safely ignore this email—never share this code with anyone.
    Need help? Contact https://sweeprvpn.com/support (support@sweeprvpn.com).

    — SWEEPR VPN Support (UK Sole Trader)
    ```
  - **Final Iterated Rewrite (HTML Spec):** `<!DOCTYPE html>` `560px` `<table>` wrapper (`viewport` + `color-scheme: light dark`), centered `#f0fdf4` OTP cell (`28px`, `font-family:monospace`, `letter-spacing:6px`, `user-select:all`), primary `48px` button (`Continue to Portal Login → https://sweeprvpn.com/login?email=...&step=otp`), concise security disclaimer, and `SWEEPR VPN Support (UK Sole Trader)` footer.

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Enforces `SWEEPR VPN (UK Sole Trader)` entity sign-off (`L8042` currently omits it).
- `[TRIBUNAL_CANDIDATE: crm_id:240]` — Preserves `WEB-NEW-03` uniform HTTP `200` enumeration protection (`L8087-8090`) while upgrading transport reliability via `sendTransactionalAccountEmail` (Resend + SMTPS).

---

## 9. Actionable Fixes
1. **`[P0]` Route `/api/portal-login` fallback through `sendTransactionalAccountEmail` (Resend + SMTPS multipart HTML/text) (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:8033-8085`.
   - **Fix:** Replace the duplicated Gmail-only `tls.connect` block (`8035-8084`) with `await sendTransactionalAccountEmail({ toEmail: email, subject, textBody, htmlBody })`, ensuring Resend API works if Gmail SMTP is unconfigured and delivering both HTML + plain text.
2. **`[P1]` Remove `localAcc.licenseKey` from OTP body (fix `"undefined"` leak), isolate OTP, add `/login?email=...&step=otp` CTA + security notice + UK Sole Trader sign-off (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:8041-8042`.
   - **Fix:** Apply the Phase 3B rewrite above, deep-linking directly to `https://sweeprvpn.com/login?email=${encodeURIComponent(email)}&step=otp` (which `website/login.html:330-336` already supports).
