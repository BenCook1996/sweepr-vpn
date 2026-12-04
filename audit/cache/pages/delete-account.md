# Audit: `delete-account` (`/delete-account`)

## 1. Header Metadata
- **Slug:** `delete-account`
- **URL Route:** `/delete-account` (alias `/account/delete` at `website/server.mjs:7845`, API `POST /api/vpn/account/delete` / `/v1/account/delete` at `7710-7843`)
- **File Path:** `website/server.mjs:7845-7949` (GET SSR page), `website/server.mjs:7710-7843` (POST handler)
- **Category:** `lifecycle-download-uninstall`
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **B-** | B: **C+** | C: **B** | D: **C** | E: **D**
- **Viewport Status (`1440 / 768 / 390` — M2 Live Chrome 158 CDP):**
  - **`1440×900` (Desktop):** `200 OK`, `0px` overflow (`scrollWidth: 1425`), `0px` nav overlap, `0` heading skips (`h1: 22px`, `body: 16px`), `59ch` max prose (`<=75ch`), `0` real contrast failures, **`0` tap targets `<24×24px` or `<44×44px`** (`5` interactive controls, all `.input` & `.btn` have `min-height: 48px` at `7866-7867`).
  - **`768×1024` (Tablet):** `200 OK`, `0px` overflow (`scrollWidth: 768`), `0` contrast/tap/skip failures.
  - **`390×844` (Mobile):** `200 OK`, `0px` overflow (`scrollWidth: 390`), `36ch` max prose, `0` contrast/tap/skip failures.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - Moderately specific: cites `3 desktop/mobile slots` (`7884`), `8 VPN server locations` (`7885`), `SWEEPR-VPN-XXXX-XXXX-XXXX` license key pattern (`7898`), and zero-logs architecture (`7888`).
  - However, headline `"Permanently Delete Your SWEEPR VPN Account"` (`7878`) and badge `"SWEEPR VPN • Data Safety & Account Deletion"` (`7877`) read like a compliance checklist rather than a clear, trustworthy privacy-first deletion screen, and omit canonical entity **`SWEEPR VPN (UK Sole Trader)`** and GDPR contact fallback.
- **Proof of Work Gaps:**
  - Mentions revoking WireGuard peer public keys across all 8 VPN server locations (`7885`, wired to `revokeLicenceOnAllNodes(acc)` at `7794`), **but** doesn't explain how to verify deletion or mention `tmpfs` `/run/sweepr` RAM-only peer state (`protected-registry.json` `#250`).
- **Mechanism Over Adjectives:**
  - Strong list of concrete artifacts deleted (`7882-7886` — email, license key, device slots, WireGuard peer public keys), **severely undermined by one false blanket billing claim (`7886`)**.
- **Opinionated POV:**
  - Good transparent zero-logs reminder (`7888`) and zero third-party analytics (`gtag.js` omitted — clean!).
- **AI Clichés Detected:**
  - Zero hype clichés (`0` emojis, `0` `"elevate/seamless"`), though inline `style` mimics generic slate SaaS card (`#f8fafc` at `7858`) rather than SWEEPR's Warm Mineral Paper (`#fbfaf7`) + `.rack-card` system (`style.css`).
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **CRITICAL FALSE CANCELLATION CLAIM (`server.mjs:7886` vs `7790-7792`):** Line `7886` unconditionally promises `"Active recurring subscriptions are immediately cancelled"`, **yet the backend (`7790-7792`) ONLY cancels Stripe subscriptions (`acc.stripe_subscription_id`)**. Google Play (`com.sweepr.vpn`) subscriptions (which carry `acc.google_play_purchase_token` at `7805`, and whose tokens are deleted from `claimedPlayPurchaseTokens` on line `7805`!) are **NOT cancelled in Google Play**, leaving Android subscribers exposed to continued billing after their SWEEPR account is wiped!
  - **Missing `/login` OTP Alternative for Lost Keys (`server.mjs:7891-7899` vs `7727-7730`):** Backend supports session-cookie deletion (`7727-7730`), **but** unauthenticated visitors who uninstalled the app or lost their `SWEEPR-VPN-XXXX-XXXX-XXXX` key (`7898`) see **no link to `/login` (email OTP -> 1-click delete)** and **no `/support` or GDPR erasure email fallback**!
  - **Missing 14-Day Refund Clarification (`server.mjs:7879-7889`):** Deleting an account fires `account_deleted_cancel` (`7813`) and wipes the user record without issuing a refund or warning users to claim their 14-day money-back refund in `/dashboard` or `/support` *before* deleting!

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Page-Specific Evidence (`website/server.mjs:7845-7949`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Pass** | Immediately states what deletion affects (`7881-7888`) above the confirmation form (`7890-7906`). |
| **B2. Scannability** | **Pass** | Clean 4-bullet list (`7882-7887`) and clear form fields (`7893-7903`). |
| **B3. Plain Everyday Language** | **Pass** | Clear wording (`"linked device records"`, `"WireGuard peer public keys"`). |
| **B4. Action-Oriented Labels** | **Pass** | `"Permanently Delete My Account & Data"` (`7905`) and `"Return to SWEEPR VPN"` (`7907`) are explicit. |
| **B5. User Outcomes Over Features** | **Pass** | Explains the immediate privacy & device-revocation effect clearly (`7882-7888`). |
| **B6. Progressive Disclosure** | **Needs Work** | Hides the easier **OTP email login path** (`/login`) from unauthenticated users (`7891-7899`), forcing everyone through license-key lookup unless already logged in. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | (1) Falsely promises *all* recurring subscriptions cancel (`7886`) without distinguishing **Google Play** (`Play Store -> Subscriptions`) vs **Stripe**; (2) No `"Lost your key? Sign in with email OTP"` link (`7897-7899`); (3) No `"Want a 14-day refund first? Request in Portal before deleting"` warning (`7886`). |
| **B8. Consistent Voice / Context-Adapted Tone** | **Pass** | Serious, transparent, calm deletion tone without confirmshaming or dark patterns. |
| **B9. Conversational "You/Your" Framing** | **Pass** | Uses `"Your SWEEPR VPN account"`, `"Your account email"` (`7878, 7883`). |
| **B10. Eliminate Redundancy** | **Pass** | Compact 102-line self-contained route with zero filler. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Signal-to-Noise:**
  - Excellent mobile/desktop ergonomics (`0px` overflow, `48px` tall `.input` and `.btn` controls, `0` contrast failures, `59ch` max prose).
  - Visually isolated from SWEEPR's Warm Mineral Paper palette (`#f8fafc` background at `7858` instead of `#fbfaf7`, missing SWEEPR logo mark & `SWEEPR VPN (UK Sole Trader)` footer).
- **What to Delete / Cut (Exact Lines/Selectors):**
  1. **Delete native browser `confirm(...)` dialog (`website/server.mjs:7918`):** Native JS `confirm()` breaks visual craft (`Aesthetic-Usability`), behaves inconsistently across iOS/Android webviews, and cannot show clear Stripe-vs-Google-Play or 14-day refund checks. Replace with an inline two-step confirmation panel inside `#delFormWrap` (e.g., first click reveals `"Confirm Permanent Deletion"` + `"Cancel"`).
  2. **Delete/rewrite false blanket bullet (`website/server.mjs:7886`):** Remove `"Active recurring subscriptions are immediately cancelled"` and replace with exact truth distinguishing Stripe billing (cancelled immediately) vs Google Play billing (must be cancelled in Google Play Subscriptions to avoid renewal).
  3. **Fix misused `<label>` heading (`website/server.mjs:7881`):** Replace `<label>What is deleted immediately:</label>` (not bound to any form control) with a semantic `<h2 class="section-label">What is deleted immediately:</h2>`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Evidence (`website/server.mjs:7845-7949`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Clean card & `48px` controls (`7859, 7866-7867`), **but** native browser `confirm()` (`7918`) and missing SWEEPR logo/Mineral Paper palette feel disconnected from main site. |
| 2 | Perception | **Common Region** | **Pass** | Summary list (`7880`) and deletion form (`7890`) sit inside distinct `.box` cards. |
| 3 | Perception | **Proximity** | **Pass** | Input labels, fields, error box (`7904`), and danger CTA (`7905`) are cleanly grouped. |
| 4 | Perception | **Prägnanz** | **Pass** | Simple single-column layout (`max-width: 500px` at `7859`). |
| 5 | Perception | **Similarity** | **Pass** | Uniform `min-height: 48px` fields and buttons (`7866-7867`). |
| 6 | Perception | **Uniform Connectedness** | **Pass** | Bounded `.box` regions separate consequences (`7880`) from credentials (`7890`). |
| 7 | Perception | **Von Restorff Effect** | **Pass** | Red `.btn-danger` (`#dc2626` at `7868`) clearly signals irreversible destructive action vs soft `.btn-soft` return link (`7869, 7907`). |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Single form, 1 optional reason field (`7902`), 1 danger action, 1 return link. |
| 9 | Memory/Decision | **Chunking** | **Pass** | Clear 2-block structure: Consequence Summary -> Ownership Verification. |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Telling users `"Active recurring subscriptions are immediately cancelled"` (`7886`) when Google Play subs aren't cancelled (`7790-7792`) creates severe post-deletion renewal betrayal. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Remembering a 23-char `SWEEPR-VPN-XXXX-XXXX-XXXX` license key (`7898`) without an offered `/login` email-OTP shortcut forces high recall effort. |
| 12 | Memory/Decision | **Flow** | **Needs Work** | Users who don't have their license key hit a dead end (`401` at `7773`) with no `"Sign in with 6-digit email code"` link to `/login` (`7727-7730` already supports session deletion!). |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Clear single-card completion (`Deleting Account…` -> green `.msg.ok` at `7920, 7929`). |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Binary choice: confirm deletion or return home (`7905, 7907`). |
| 15 | Memory/Decision | **Mental Model** | **Fail** | Violates user mental model in two ways: (1) Android Google Play buyers believe `7886` cancelled their Play subscription when it did not (`7790-7792`); (2) 14-day buyers may assume account deletion triggers an automatic refund. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | 4 concise consequence bullets + 2–3 form inputs. |
| 17 | Memory/Decision | **Peak-End Rule** | **Needs Work** | After successful deletion (`7928-7931`), `#delBtn` disappears while `#delEmail`, `#delKey`, and `#delReason` stay active (`7931`), and no `SWEEPR VPN (UK Sole Trader)` closing or Play Store reminder appears. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | Danger badge (`7860`) and red button (`7905`) focus attention on irreversible intent. |
| 19 | Memory/Decision | **Serial Position Effect** | **Needs Work** | Line `7886` is the final bullet in the `"What is deleted"` list — the false `"immediately cancelled"` claim sits in the highest-recall terminal slot! |
| 20 | Memory/Decision | **Working Memory** | **Fail** | Expecting unauthenticated users to recall `SWEEPR-VPN-XXXX-XXXX-XXXX` (`7898`) with no `/login` OTP link or `"check your welcome email"` hint. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Inline confirmation + status banner resolves cleanly (`7928-7931`). |
| 22 | System | **Doherty Threshold** | **Pass** | Instant SSR (`<5ms` local), fast `POST /api/vpn/account/delete` response. |
| 23 | System | **Fitts's Law** | **Pass** | `0` targets `<24px` or `<44px` across `1440/768/390px` (`min-height: 48px` on all `.input` & `.btn`, `7866-7867`). |
| 24 | System | **Jakob's Law** | **Needs Work** | Standard Google Play Data Safety / GDPR deletion pages include brand logo, entity/DPO contact (`support@sweeprvpn.com`), and `"Sign in via email"` option. |
| 25 | System | **Occam's Razor** | **Pass** | Focused single-purpose compliance utility with zero distractions. |
| 26 | System | **Paradox of the Active User** | **Needs Work** | Users click `"Permanently Delete My Account & Data"` quickly (`7905`) without realizing Play Store billing or a 14-day refund won't auto-process (`7886`). |
| 27 | System | **Pareto Principle** | **Pass** | Covers the core GDPR / Play Store / App Store deletion mandate cleanly. |
| 28 | System | **Parkinson's Law** | **Pass** | Fast single-form flow; quick when authenticated (`sessAcc` at `7891`). |
| 29 | System | **Postel's Law** | **Needs Work** | Backend gracefully normalizes key whitespace/case (`7751`) and accepts session cookie, StoreKit JWS, Play token, or license key (`7727-7768`), **but** frontend only exposes email+key when unauthenticated (`7891-7899`) and ignores `Enter` submit inside inputs (uses `onclick` on `<button>` without `<form>` at `7890, 7905`). |
| 30 | System | **Tesler's Law** | **Needs Work** | Unnecessarily shifts key lookup onto users instead of offering 1-click redirect to `/login?next=/delete-account`. |
| 31 | Interaction | **Information Scent** | **Needs Work** | `401` error (`7778, 7934`) tells unauthenticated users `"Please check your email and license key"` with zero link to `/login` or `/support`. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Good `"Deleting Account…"` state (`7920`), **but** on success (`7928-7931`) leaves input fields visible/editable after hiding `#delBtn` (`7931`), and gives no warning if `acc.google_play_purchase_token` was present! |
| 33 | Interaction | **Error Prevention** | **Fail** | (1) Falsely states *all* recurring subscriptions cancel (`7886`) when Google Play subs remain active (`7790-7792`); (2) Doesn't warn about claiming a 14-day refund before wiping account; (3) Uses blocking `confirm()` (`7918`); (4) Doesn't disable `#delEmail`/`#delKey`/`#delReason` on success (`7931`). |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Motivation is high for users leaving, **but** ability is blocked for anyone without their `SWEEPR-VPN-...` key due to missing `/login` OTP link (`7891-7899`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Customer Lifecycle Alignment:** **Stage 5 — Offboarding & Regulatory Data Erasure** (mandatory for Google Play Data Safety `com.sweepr.vpn`, Apple App Store Guideline 5.1.1(v), and UK GDPR Article 17).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast when authenticated (`sessAcc` at `7891`), **stalled** when unauthenticated without license key because no `/login` OTP path is linked.
  2. **Self-Serve to Support Handoffs:** **Missing `/support` and `support@sweeprvpn.com` fallback** (`<!--email_off-->` guarded per `#116`), leaving locked-out users or Google Play refund seekers with no escalation link.
  3. **Lifecycle Messaging Alignment:** **Critical Drift (`7886` vs `7790-7792`):** Promises blanket recurring cancellation when only Stripe is cancelled (`acc.stripe_subscription_id`), NOT Google Play (`com.sweepr.vpn`). Also omits canonical **`SWEEPR VPN (UK Sole Trader)`** entity attribution (`#220`) and 14-day refund vs deletion distinction.
  4. **Involuntary Churn / Dispute Prevention (CRITICAL):** Deleting a Google Play subscriber's `claimedPlayPurchaseTokens` mapping (`7805`) and account record (`7802`) without cancelling Google Play billing (`7790-7792`) guarantees surprise renewals on a deleted account — users get charged by Google Play and have zero account left to log into!
- **`1440px / 768px / 390px` Responsiveness & WCAG 2.2 AA:**
  - **Best tap-target & layout metrics in M3A (`viewport-inspection.json`):** `0px` overflow across `1440/768/390`, `0` contrast fails, `0` heading skips, `59ch` max prose, `0` tap targets `<24px` or `<44px` (`min-height: 48px` on `.input` & `.btn`).
  - **Semantic HTML Defect (`7881`):** `<label>What is deleted immediately:</label>` is not associated with any `<input>`, violating WCAG `1.3.1` Info and Relationships. Also lacks `<main>` landmark (`<body><div class="card">` at `7875-7876`) and wraps form inputs in `<div>` instead of `<form>` (so Enter key doesn't submit).
- **Privacy / Legal Irony Check:**
  - **Clean on Telemetry:** Loads **zero** `gtag.js` or third-party scripts (`7848-7947`), and returns `noindex, nofollow` meta + `X-Robots-Tag` + `Cache-Control: no-store` (`7853, 7948`, protected by `#250`).
  - **Legal / GDPR / Play Store Compliance Risk:** Blanket claim `7886` (`"Active recurring subscriptions are immediately cancelled"`) is factually inaccurate for Google Play subscribers (`7790-7792`), and missing `SWEEPR VPN (UK Sole Trader)` data-controller attribution weakens GDPR transparency.
- **OS & Edge States:**
  - `30-Minute Order Draft Redirect` (`server.mjs:4620-4627`) omits `/delete-account` from exemptions — if `sweepr_order_draft=1` is set, `/delete-account` 302-redirects to `/order`!
  - `delete-account` supports Apple StoreKit JWS (`7731-7739`) and Google Play token (`7741-7748`) in the API (`POST /api/vpn/account/delete`), which is great for in-app calls, while the web form covers session cookie or email+key.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subscription Cancellation Accuracy (`website/server.mjs:7886`)
- **Before (`website/server.mjs:7886`):**
  `"Active recurring subscriptions are immediately cancelled"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Direct web (Stripe) subscriptions are cancelled immediately. Note: Google Play subscriptions must be cancelled inside the Google Play Store app."`
  - *Round 2 (Critique — Pillar A Truthfulness, B7 & Play Policy):* Must also warn about 14-day refunds *before* deletion (since deleting the account removes portal access and doesn't auto-refund), and keep bullet concise to match `7882-7885`.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite:**
  - **Bullet (`7886`):** `"Direct web (Stripe) recurring billing is cancelled immediately (Google Play subscriptions must be cancelled separately in Google Play → Payments & subscriptions)"`
  - **Warning Note below `7888`:** `"Need a 14-day refund or subscribed on Google Play? Request your refund in /dashboard (or cancel in Google Play) before deleting your account."`

### Item 2: Intro & Lost-Key OTP Path (`website/server.mjs:7879, 7891-7899`)
- **Before (`website/server.mjs:7879`):**
  `"You can permanently delete your SWEEPR VPN account and all associated personal data at any time from inside the SWEEPR VPN app (Account → Delete Account) or using the form below."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Delete your SWEEPR VPN (UK Sole Trader) account and WireGuard keys permanently from inside the app (Account → Delete Account) or below. Don't have your license key handy? Sign in with your email code first."`
  - *Round 2 (Critique — Pillar A, B6, B7 & Working Memory):* Adds canonical entity `SWEEPR VPN (UK Sole Trader)` (`#220`), surfaces the already-supported session cookie path (`7727`) via `/login?next=/delete-account` (or `/login`), and adds `support@sweeprvpn.com` (`<!--email_off-->`) for manual GDPR requests.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite:**
  - **Intro (`7879`):** `"Permanently delete your SWEEPR VPN (UK Sole Trader) account, device slots, and WireGuard keys from inside the app (Account → Delete Account) or below."`
  - **Unauthenticated helper (`7899`):** `"Don't have your license key? Sign in with a 6-digit email code at /login, then return here to delete in 1 click — or email support@sweeprvpn.com."` *(wrap email in `<!--email_off-->...<!--/email_off-->`)*

### Item 3: Native `confirm()` Replacement (`website/server.mjs:7918`)
- **Before (`website/server.mjs:7918`):**
  `if (!confirm('Are you sure you want to permanently delete your SWEEPR VPN account and revoke all devices? This action cannot be undone.')) return;`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Inline confirmation box: `"This permanently revokes all 3 device slots, router .conf keys, and cancels Stripe billing. Google Play billing must be cancelled in Play Store. Continue?"` with `"Yes, Permanently Delete"` / `"Cancel"`.
  - *Round 2 (Critique — Pillar B4/B7, C & D Error Prevention):* Replaces blocking `confirm()` with an explicit inline two-step confirmation inside `#delFormWrap` (`48px` buttons) that re-states router `.conf` revocation and Google Play separation right at the moment of commitment.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite (Inline Confirmation Step):**
  - **Prompt:** `"Confirm permanent deletion: all 3 device slots, router .conf keys, and Stripe billing will be revoked immediately. (Google Play billing must still be cancelled in Google Play.) This cannot be undone."`
  - **Buttons (`min-height: 48px`):** `"Yes, Permanently Delete Account"` + `"Cancel"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250-DEL]` — Protected `#250` invariant requires `/delete-account` to emit `<meta name="robots" content="noindex, nofollow">` (`7853`), `X-Robots-Tag: noindex, nofollow`, and `Cache-Control: no-store` (`7948`). Adding `/login` OTP guidance, inline two-step confirmation, and Google Play subscription clarification MUST preserve all three headers/meta tags.
- `[TRIBUNAL_CANDIDATE: #220/#240]` — Enforces canonical **`SWEEPR VPN (UK Sole Trader)`** entity attribution (`#220`), `<!--email_off-->` around any `support@sweeprvpn.com` string (`#116`), and honest Google Play (`com.sweepr.vpn`) cancellation disclosure (`#240`).

---

## 9. Actionable Fixes
1. **`[P0]` Fix false Google Play cancellation claim & add backend Play/refund guardrails (`Effort: Low–Med` | `Impact: High`):**
   - **Location:** `website/server.mjs:7886, 7790-7792`.
   - **Fix:** Rewrite `7886` immediately to state that Stripe billing cancels automatically while Google Play (`com.sweepr.vpn`) subscriptions must be cancelled inside Google Play Subscriptions (and warn 14-day refund seekers to request a refund before deleting); longer-term, wire Google Play Developer API `purchases.subscriptionsv2.revoke/cancel` into `7790-7792` when `acc.google_play_purchase_token` exists (or block silent token wipe until cancelled).
2. **`[P1]` Add `/login` OTP link, `/support` fallback & `SWEEPR VPN (UK Sole Trader)` entity (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:7879, 7891-7899, 7907`.
   - **Fix:** Surface a `min-height: 48px` `"Sign in with email OTP instead"` link (`/login?next=/delete-account`) for unauthenticated users without their license key, add `/support` + `<!--email_off-->support@sweeprvpn.com<!--/email_off-->`, and add `© 2026 SWEEPR VPN (UK Sole Trader)` footer.
3. **`[P1]` Replace native `confirm()` with inline 2-step confirmation, semantic `<main>`/`<form>`/`<h2>`, and disable inputs post-delete (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:7876, 7881, 7890, 7918, 7928-7931`.
   - **Fix:** Wrap `.card` in `<main>`, change `<label>` (`7881`) to `<h2>`, wrap `#delFormWrap` in `<form>` for Enter-key submit, replace `confirm()` (`7918`) with inline confirm/cancel buttons (`>=48px`), and hide/disable `#delEmail`, `#delKey`, `#delReason` after successful deletion (`7928-7931`).
4. **`[P2]` Exempt `/delete-account` and `/account/delete` from `sweepr_order_draft=1` 302 redirect (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:4620-4627`.
   - **Fix:** Add `pathname !== '/delete-account' && pathname !== '/account/delete'` to the exemption check so users with a recent `/order` cookie aren't redirected away from GDPR deletion.
