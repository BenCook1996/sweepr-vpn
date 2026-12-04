# Audit: `api--lead--unsubscribe` (`/api/lead/unsubscribe`)

## 1. Header Metadata
- **Slug:** `api--lead--unsubscribe`
- **URL Route:** `/api/lead/unsubscribe` (accepts `GET` and `POST`, expects `?email=...&sig=...`)
- **File Path:** `website/server.mjs:8380-8399` (triggered by HMAC links built at `website/server.mjs:886-903`)
- **Category:** `lifecycle-download-uninstall`
- **Overall Grade:** **D**
- **Pillar Grades:** A: **D** | B: **C** | C: **D** | D: **D** | E: **F**
- **Viewport Status (`1440 / 768 / 390` — M2 Live Chrome 158 CDP):**
  - **`1440×900` (Desktop):** `200 OK`, `0px` overflow (`scrollWidth: 1425`), `0px` nav overlap, `0` heading skips (`h1: 20px`, `body: 16px`), **`1` WCAG AA contrast failure (`2.54:1` < `4.5:1`)** on `<a href="/">Return to SWEEPR VPN</a>` (`background:#10b981; color:#fff`, `fontSize: 13px`, `fontWeight: 700` at `server.mjs:8396`), **`1` tap target `<44×44px`**: `178.5×37px` (`padding:10px 18px`).
  - **`768×1024` (Tablet):** `200 OK`, `0px` overflow (`scrollWidth: 753`), **`2.54:1` contrast fail**, `178.5×37px` target (`<44px`).
  - **`390×844` (Mobile):** `200 OK`, `0px` overflow (`scrollWidth: 390`), **`2.54:1` contrast fail**, `178.5×37px` target (`<44px`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - Fails completely: `"You're Unsubscribed — We have removed your email address from checkout reminder messages."` (`8396`) contains zero SWEEPR VPN voice, zero entity attribution (`SWEEPR VPN (UK Sole Trader)`), and only mentions the brand name inside the `<title>` and button label.
- **Proof of Work Gaps:**
  - Doesn't confirm *which* email address was unsubscribed (or masked email), doesn't clarify that transactional OTP/billing/security emails (if a customer) are separate from checkout reminders, and gives zero support contact if reminders continue.
- **Mechanism Over Adjectives:**
  - N/A for deep networking specs, though clarity on *how* unsubscribe works (email preference saved immediately, takes effect immediately) is absent when validation fails.
- **Opinionated POV:**
  - Privacy-first brand should demonstrate surgical respect for inbox consent — silently pretending an unsubscribe succeeded when `sig` failed is the exact opposite of trustworthy privacy engineering.
- **AI Clichés Detected:**
  - Generic inline template (`background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px` at `8396`) disconnected from Warm Mineral Paper (`#fbfaf7`) + `.rack-card` (`style.css`).
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **CRITICAL Silent No-Op False Confirmation (`server.mjs:8383-8396`):**
    `if (isValidEmail(email) && sig && safeCompareStrings(sig, signLeadActionHmac('unsubscribe', email))) { ... }` (`8383-8392`) only updates `state.unsubscribedEmails` and `acc.marketingUnsubscribed` when BOTH `email` and HMAC `sig` pass. **If `email` is missing, malformed, or `sig` is invalid/truncated by an email client, lines `8393-8398` STILL return HTTP `200 OK` displaying `"You're Unsubscribed — We have removed your email address from checkout reminder messages."`!** The user leaves believing they opted out while remaining subscribed.
  - **Missing Canonical Entity (`#220`):** Zero `SWEEPR VPN (UK Sole Trader)` attribution or `/privacy` / `/support` links.
  - **Email Template Coverage Drift (`viewport-inspection.md` §5):** `email--abandoned-checkout-recovery` (`886-903`) includes this HMAC unsubscribe URL, whereas `email--day21-annual-upgrade-bridge` (promotional upsell) omits any unsubscribe link altogether.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Page-Specific Evidence (`website/server.mjs:8380-8399`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Pass** | Status heading (`<h1>You're Unsubscribed</h1>`) and 1-sentence confirmation appear immediately (`8396`). |
| **B2. Scannability** | **Pass** | Single centered card with 1 heading, 1 sentence, 1 button (`8396`). |
| **B3. Plain Everyday Language** | **Pass** | `"checkout reminder messages"` (`8396`) is clear and jargon-free (though could clarify `"marketing & checkout reminder emails"`). |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Return to SWEEPR VPN"` (`8396`) is generic; lacks a secondary `"Contact Support"` action if anything went wrong or if they clicked by mistake. |
| **B5. User Outcomes Over Features** | **Pass** | States directly that their address was removed from checkout reminders (`8396`). |
| **B6. Progressive Disclosure** | **Needs Work** | No secondary disclosure for `/support`, `/privacy`, or `/login` (e.g., if an existing subscriber wants to manage account/billing vs just reminders). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | **Zero error/recovery microcopy** when `email` or `sig` fails (`8383` skipped -> still says `"You're Unsubscribed"` at `8396`!); also gives no guidance on transactional OTP/receipt emails vs marketing reminders. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Needs Work** | Abrupt generic boilerplate with no `SWEEPR VPN (UK Sole Trader)` brand mark or human warmth. |
| **B9. Conversational "You/Your" Framing** | **Pass** | Uses `"You're Unsubscribed"` / `"your email address"` (`8396`). |
| **B10. Eliminate Redundancy** | **Pass** | Zero wasted words (only 19 lines of server code). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Signal-to-Noise:**
  - Minimalist centered card (`max-width:420px`, `0px` overflow), **but** fails basic color-craft and typography rules: `#10b981` emerald-500 background with `#fff` text at `13px` (`font-weight: 700`) yields **`2.54:1` contrast** (`<4.5:1` WCAG AA fail), and `#f8fafc` misses SWEEPR's `#fbfaf7` Mineral Paper palette.
  - Also lacks `<main>` landmark and SWEEPR logo mark.
- **What to Delete / Cut (Exact Lines/Selectors):**
  1. **Cut `#10b981` background & `13px` / `padding:10px 18px` sizing on CTA `<a>` (`website/server.mjs:8396`):** Replace `background:#10b981` (`2.54:1`) with `#047857` (`5.48:1`) or `#065f46` (`7.68:1`), increase font size to `14px`–`15px`, and set `min-height:48px;display:inline-flex;align-items:center;justify-content:center;padding:12px 22px` (`>=48px` Fitts compliance).
  2. **Cut the unconditional `200 OK "You're Unsubscribed"` response when `email`/`sig` is invalid (`website/server.mjs:8383-8398`):** Track `const didUnsubscribe = ...` and render a dedicated `400` / error state (`"Invalid or Expired Unsubscribe Link"`) with a `/support` link (`support@sweeprvpn.com`) when validation fails!

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Evidence (`website/server.mjs:8380-8399`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Fail** | `#10b981` + `#fff` `13px` button fails readability (`2.54:1` contrast across all 3 viewports at `8396`), making the primary CTA look washed-out and amateurish. |
| 2 | Perception | **Common Region** | **Pass** | Single bordered card (`border:1px solid #e2e8f0;border-radius:16px`, `8396`). |
| 3 | Perception | **Proximity** | **Pass** | Heading, confirmation text, and CTA are tightly spaced. |
| 4 | Perception | **Prägnanz** | **Pass** | Single centered box, minimal geometry. |
| 5 | Perception | **Similarity** | **Pass** | Single CTA button, no conflicting control styles. |
| 6 | Perception | **Uniform Connectedness** | **Pass** | Card bounds the message cleanly. |
| 7 | Perception | **Von Restorff Effect** | **Needs Work** | Pill button is meant to be the focal exit link, but washed-out `2.54:1` contrast hurts visual pop and legibility. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Only 1 action (`Return to SWEEPR VPN`). |
| 9 | Memory/Decision | **Chunking** | **Pass** | Simple 3-part confirmation card. |
| 10 | Memory/Decision | **Cognitive Bias** | **Fail** | False `"You're Unsubscribed"` confirmation on invalid/missing `sig` (`8383-8396`) destroys user trust if a subsequent email arrives. |
| 11 | Memory/Decision | **Cognitive Load** | **Pass** | 12-word confirmation message, instant comprehension. |
| 12 | Memory/Decision | **Flow** | **Needs Work** | Dead-ends on invalid/missing `sig` with no fallback to `/support` or manual opt-out; valid opt-outs have no link to `/login` or `/privacy`. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | 1-click GET unsubscribe finishes immediately without forcing a login wall. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Single primary exit CTA. |
| 15 | Memory/Decision | **Mental Model** | **Fail** | Visiting `/api/lead/unsubscribe` without valid params returns `"You're Unsubscribed"` (`8396`), matching the mental model of a confirmed opt-out even though `8383` silently skipped persisting it! |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Minimal items (3 elements). |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | Unreadable `2.54:1` button, missing brand identity (`SWEEPR VPN (UK Sole Trader)`), and silent failure on bad signatures create a weak final touchpoint. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | Single focal card. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Confirmation first, exit action last. |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | Doesn't confirm which email address (e.g., masked `j***@example.com`) was unsubscribed, which confuses users with multiple email aliases. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Immediately closes the unsubscribe loop on valid links. |
| 22 | System | **Doherty Threshold** | **Pass** | Synchronous local JSON state write (`8384-8386`), near-instant response. |
| 23 | System | **Fitts's Law** | **Fail** | Single CTA `<a href="/">Return to SWEEPR VPN</a>` measures `178.5×37px` (`37px < 44px` touch target across `1440/768/390px`, `viewport-inspection.json`). |
| 24 | System | **Jakob's Law** | **Needs Work** | Users expect unsubscribe confirmations to state the email/list scope, offer a support contact if broken, and follow brand styling. |
| 25 | System | **Occam's Razor** | **Pass** | Ultra-minimal 1-card HTML response. |
| 26 | System | **Paradox of the Active User** | **Pass** | 1-click GET link works immediately without extra forms (for valid `sig`). |
| 27 | System | **Pareto Principle** | **Pass** | Handles 1-click RFC 8058 / email-footer unsubscribe in 19 lines. |
| 28 | System | **Parkinson's Law** | **Pass** | Instant 1-click execution. |
| 29 | System | **Postel's Law** | **Fail** | Accepts both `GET` and `POST` (`8380`) and normalizes email (`8381`), **but** silently swallows invalid/missing `email` or `sig` (`8383`) into a fake success page (`8396`) instead of an informative `400` error + recovery link. |
| 30 | System | **Tesler's Law** | **Pass** | Zero complexity for valid links (no login or multi-checkbox preference center required). |
| 31 | Interaction | **Information Scent** | **Needs Work** | Missing `/support` link or `"Accidental click? Manage preferences"` / `"Return to Home"` clarity. |
| 32 | Interaction | **Visibility of System Status** | **Fail** | Reports `"You're Unsubscribed"` (`8396`) unconditionally—zero visibility when `isValidEmail(email) && sig && safeCompareStrings(...)` (`8383`) evaluates `false`! |
| 33 | Interaction | **Error Prevention** | **Fail** | Silent `200 OK` failure on truncated/expired/missing `sig` (`8383-8396`) violates honest system status and risks continued unwanted emails. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | High motivation to opt out; valid links work effortlessly, invalid links offer zero recovery path. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Customer Lifecycle Alignment:** **Stage 2 / Stage 5 Lead & Lifecycle Email Governance** (checkout-abandonment opt-out endpoint).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Instant 1-click opt-out for valid HMAC links (`8383-8392`); broken (`0%` success + false confirmation) for malformed/truncated links.
  2. **Self-Serve to Support Handoffs:** **Absent.** Zero link to `/support` or `support@sweeprvpn.com` if a link fails or if the user still receives automated emails.
  3. **Lifecycle Messaging Alignment:** Copy says `"checkout reminder messages"` (`8396`), which aligns with `email--abandoned-checkout-recovery` (`886-903`), **but** if `email--day21-annual-upgrade-bridge` or other lifecycle emails ever use `marketingUnsubscribed`, `"checkout reminder messages"` is too narrow (`"promotional & reminder emails"` is more accurate).
  4. **Involuntary Churn / Spam Complaint Prevention (CRITICAL):** Returning `200 OK "You're Unsubscribed"` when `8383` didn't actually unsubscribe the user causes future emails to feel like ignored opt-outs, driving spam-button complaints that damage domain sender reputation (`sweeprvpn.com` DMARC/SPF) and breach UK PECR / GDPR Regulation 22!
- **`1440px / 768px / 390px` Responsiveness & WCAG 2.2 AA:**
  - `0px` horizontal overflow (`1440/768/390`), `0` heading skips.
  - **WCAG 2.2 `1.4.3` Contrast (Minimum) FAIL:** `a` (`"Return to SWEEPR VPN"`) uses `#ffffff` on `#10b981` = **`2.54:1`** (`req >= 4.5:1`) across all 3 viewports!
  - **Fitts / Target Sizing:** `178.5×37px` CTA height (`<44px` touch target).
  - **Landmark HTML:** Missing `<main>` wrapper (`<body><div>` at `8396`).
- **Privacy / Legal / UK-PECR & GDPR Irony Check (CRITICAL):**
  - **Silent No-Op Bug (`8383-8396`):** Under **UK PECR & UK GDPR**, falsely confirming `"You're Unsubscribed"` when no opt-out was recorded (`!isValidEmail(email) || !sig || !safeCompareStrings(...)`) is a serious compliance defect. Must return HTTP `400` with an honest error message + `support@sweeprvpn.com` fallback, and for `POST` RFC 8058 one-click unsubscribe headers (`List-Unsubscribe-Post`) handle plain status cleanly.
  - **Canonical Entity:** Missing **`SWEEPR VPN (UK Sole Trader)`** (`#220`).
  - **Good:** Correctly sets `noindex, nofollow` (`<meta>` + `X-Robots-Tag`) and `Cache-Control: no-store` (`8396-8397`), and loads zero third-party scripts (`gtag.js` absent).
- **OS & Edge States:**
  - `30-Minute Order Draft Redirect` (`4617` `!pathname.startsWith('/api/')`) correctly exempts `/api/lead/unsubscribe`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Valid Unsubscribe Confirmation (`website/server.mjs:8396`)
- **Before (`website/server.mjs:8396`):**
  `"You're Unsubscribed"` / `"We have removed your email address from checkout reminder messages."` / `"Return to SWEEPR VPN"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"You're Unsubscribed"` / `"We removed ${maskedEmail} from SWEEPR VPN promotional and checkout reminder emails. (Essential billing or login-code emails for active accounts are unaffected.)"` + `"Return to SWEEPR VPN"` / `"Contact Support"`.
  - *Round 2 (Critique — Pillar A, B4, B7 & Working Memory):* Showing a masked email (or confirming only when `didUnsubscribe === true`) reassures users with multiple addresses without leaking full PII in cached screenshots; clarifying transactional OTP/billing emails prevents confusion; adding `SWEEPR VPN (UK Sole Trader)` satisfies `#220`.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite (when `didUnsubscribe === true`, HTTP `200`):**
  - **`<h1>`:** `"You're Unsubscribed"`
  - **Body:** `"We removed ${maskedEmail} from SWEEPR VPN marketing and checkout reminder emails immediately. Essential account login codes and billing receipts (if you hold an active plan) are unaffected."`
  - **Primary CTA (`#047857` bg, `#fff` text, `min-height:48px`):** `"Return to SWEEPR VPN"`
  - **Footer:** `"SWEEPR VPN (UK Sole Trader) · Need help? Contact Support"` (`/support`)

### Item 2: Invalid / Missing Signature State (`website/server.mjs:8383-8396` — Currently Missing!)
- **Before (`website/server.mjs:8383-8396`):**
  *(Returns identical `200 OK "You're Unsubscribed"` even when `email`/`sig` validation at `8383` fails!)*
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"We Couldn't Verify This Unsubscribe Link"` / `"This unsubscribe link is missing or malformed, so your email preferences were not changed. Please click the original unsubscribe link in your email or contact support@sweeprvpn.com to opt out manually."`
  - *Round 2 (Critique — `ux-copy` Principle #4 "Error helps, doesn't blame", Pillar B7 & UK PECR):* Never blame the user (`"you broke the link"`); clearly state preferences weren't updated yet and give an instant `/support` + `<!--email_off-->support@sweeprvpn.com<!--/email_off-->` escape hatch (HTTP `400`).
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite (when `!didUnsubscribe`, HTTP `400`):**
  - **`<h1>`:** `"Unsubscribe Link Could Not Be Verified"`
  - **Body:** `"This link appears incomplete or expired, so we haven't changed your email preferences yet. Try opening the link directly from your email, or contact our support team and we'll remove your address right away."`
  - **Primary CTA (`#047857` bg, `#fff` text, `min-height:48px`):** `"Contact Support to Unsubscribe"` (`/support`)
  - **Secondary Link (`min-height:44px`):** `"Return to SWEEPR VPN"` (`/`)

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250-WCAG]` — Changing the CTA button background from `#10b981` (`2.54:1`) to `#047857` (`5.48:1`, `emerald-700`) and increasing height from `37px` to `min-height: 48px` directly implements `#250`'s WCAG AA (`emerald-700`) & `>=48px` tap-target standard.
- `[TRIBUNAL_CANDIDATE: #220/#116]` — Adding **`SWEEPR VPN (UK Sole Trader)`** entity attribution (`#220`) and wrapping any `support@sweeprvpn.com` fallback in `<!--email_off-->...<!--/email_off-->` (`#116`) maintains full compliance with protected rules.

---

## 9. Actionable Fixes
1. **`[P0]` Stop returning false `200 OK "You're Unsubscribed"` when `email`/`sig` fails (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:8383-8398`.
   - **Fix:** Capture `let didUnsubscribe = false;` when `isValidEmail(email) && sig && safeCompareStrings(...)` succeeds (`8383`). If `!didUnsubscribe`, return HTTP `400` with an honest error message + `/support` CTA instead of lying `"You're Unsubscribed"`. When `didUnsubscribe === true`, display a masked email (`maskEmail(email)`), transactional-email clarification, and `SWEEPR VPN (UK Sole Trader)` footer.
2. **`[P0]` Fix WCAG `1.4.3` contrast failure (`2.54:1` -> `>=5.48:1`) & `37px` CTA height (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:8396`.
   - **Fix:** Update `<a href="/">Return to SWEEPR VPN</a>` inline styles from `background:#10b981;padding:10px 18px;font-size:13px` to `background:#047857;color:#ffffff;min-height:48px;display:inline-flex;align-items:center;justify-content:center;padding:12px 24px;font-size:14px`, wrap the card in `<main>`, and align background to `#fbfaf7` Warm Mineral Paper.
3. **`[P1]` Wire `List-Unsubscribe-Post` RFC 8058 handling & add unsubscribe links to promotional emails (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:8380` (and `email--day21-annual-upgrade-bridge`).
   - **Fix:** Ensure `POST /api/lead/unsubscribe` supports both query-string and form-body `List-Unsubscribe=One-Click` payloads, returning clean `200`/`400`, and audit all promotional lifecycle emails to include signed unsubscribe links.
