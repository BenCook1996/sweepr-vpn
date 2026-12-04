# Audit: `email--payment-failed-grace-dunning` (`email:payment-failed-grace-dunning`)

## 1. Header Metadata
- **Slug:** `email--payment-failed-grace-dunning`
- **URL Route:** `email:payment-failed-grace-dunning`
- **File Path:** `website/server.mjs:5976-5986` (Stripe `invoice.payment_failed` handler `website/server.mjs:5965-5987`)
- **Category:** `email-template` (`email-template-text`)
- **Overall Grade:** **B-** (Strongest Transactional Email of the 10; Needs HTML Button, Hosted Invoice Link & Exact Grace Date)
- **Pillar Grades:** A: **B+** | B: **B** | C: **D** | D: **B-** | E: **B-**
- **Viewport Status (`email_template_parity` / M2):** Plain-text ONLY (`sendTransactionalAccountEmail` SMTPS path `2346-2359` ignores `htmlBody`). M2 `email_template_parity` rated this **Pass** for copy accuracy (7-day grace period matches `L5974`, `10Gbps WireGuard`, `/dashboard` CTA, `SWEEPR VPN Support (UK Sole Trader)` sign-off). Remaining UX/CRO gaps verified in source: (1) plain-text only (no HTML CTA button on `390px` mobile), (2) `"Hi there,"` ignores `targetAcc.name`, (3) omits exact grace-period expiry date (`targetAcc.payment_grace_until`), omits Stripe's 1-click `obj.hosted_invoice_url` (forcing OTP login to `/dashboard` first), and omits `support@sweeprvpn.com` / `/support`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L5982`: `"We have kept your 10Gbps WireGuard VPN tunnel and Smart-TV Shield ACTIVE for a 7-day grace period so your devices stay protected without interruption."` — specific to SWEEPR's stack (`10Gbps WireGuard VPN tunnel`, `Smart-TV Shield`, `7-day grace period`). Fails Competitor Swap cleanly (passes brand distinctiveness!).
- **Proof of Work Gaps:**
  - Doesn't show **which** date the 7-day grace period ends (`targetAcc.payment_grace_until` is computed on `L5974` but not printed!), nor the exact amount due (`obj.amount_due` using zero-decimal-safe formatting).
- **Mechanism Over Adjectives:**
  - Excellent non-punitive explanation of *why* cards fail (`"most often due to an expired card or bank security check"`, `5981`) paired with the concrete mechanism (`7-day grace period keeping tunnel active`).
- **AI Clichés Detected:**
  - Zero AI clichés. Authentic, calm, empathetic billing tone.
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **Ignored `targetAcc.name` (`L5980` vs `L5969`):** `targetAcc` is loaded at `5969`, yet `L5980` uses `"Hi there,"` instead of `Hi ${targetAcc.name || 'there'},`.
  - **Missing `obj.hosted_invoice_url` (`L5983-5984`):** Copy promises `"update your payment method in 1 click here:"` then links to `/dashboard` — which requires 6-digit email OTP login (`dashboard.html:354`) if unauthenticated, followed by clicking `Manage Billing & Payments` (`/api/billing-portal`)! Stripe's `invoice.payment_failed` event provides `obj.hosted_invoice_url` directly on the invoice object, allowing genuine 1-click card update/retry without OTP friction (with `/dashboard` as secondary fallback!).
  - **Missing Exact Grace Cutoff Date & Amount (`L5974` vs `L5982`):** `L5974` sets `targetAcc.payment_grace_until = Date.now() + 7 * 86400 * 1000`, yet `L5982` only says `"a 7-day grace period"` without printing the exact calendar date (`UTC` / `DD MMM YYYY`).
  - **Missing Support Fallback (`L5980-5985`):** No `support@sweeprvpn.com` or `/support` link if bank 3DS/card retry fails.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:5965-5987`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Pass** | Subject (`5978`) and opening lines (`5981-5982`) immediately state payment failed AND reassure that the tunnel stays active for 7 days. |
| **B2. Scannability** | **Needs Work** | Clean short paragraphs, but plain-text only lacks bold key facts (`Grace Ends`, `Amount Due`) and a clickable HTML CTA button. |
| **B3. Plain Everyday Language** | **Pass** | Clear, blameless `ux-copy` phrasing (`"most often due to an expired card or bank security check"`). |
| **B4. Action-Oriented Labels** | **Needs Work** | `"update your payment method in 1 click here:"` (`5983`) sits above a bare `/dashboard` URL rather than an HTML button. |
| **B5. User Outcomes Over Features** | **Pass** | Focuses squarely on keeping devices protected without interruption (`5982`). |
| **B6. Progressive Disclosure** | **Pass** | Keeps urgency focused on card update, without cluttering with unrelated offers. |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | Great blameless reason microcopy (`5981`), but missing exact grace cutoff date (`payment_grace_until`), missing `/dashboard` OTP note (or direct `hosted_invoice_url`), and missing `support@sweeprvpn.com`. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Pass** | Calm, supportive, non-threatening tone (`SWEEPR VPN Support (UK Sole Trader)`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistent `"you/your"` framing (`5981-5983`). |
| **B10. Eliminate Redundancy** | **Pass** | Zero wasted words. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email HTML & Rendering Craft:**
  - Plain-text ONLY (`2346-2359` SMTPS ignores `htmlBody`). On `390px` mobile mail clients, an HTML `560px` `<table>` card with a status badge (`7-Day Grace Active until <Date>`) and a `48px` primary button (`Update Payment Method`) would boost tap-through rate significantly.
- **What to Delete / Cut:**
  - **Cut** `"Hi there,"` (`L5980`) when `targetAcc.name` is present.
  - **Cut** `"in 1 click"` (`L5983`) *unless* linking directly to `obj.hosted_invoice_url` (or clarifying `"via Stripe or your Customer Portal"`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--payment-failed-grace-dunning`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Plain-text only lacks visual button affordance and status badge. |
| 2 | Perception | **Common Region** | **Needs Work** | No boxed status summary showing Grace Expiry Date + Amount Due. |
| 3 | Perception | **Proximity** | **Pass** | Clear paragraph grouping from cause -> reassurance -> CTA -> sign-off. |
| 4 | Perception | **Prägnanz** | **Pass** | Very clean, short 3-paragraph layout. |
| 5 | Perception | **Similarity** | **Needs Work** | Plain text differs from HTML welcome/resend templates. |
| 6 | Perception | **Uniform Connectedness** | **Needs Work** | Needs visual CTA button connecting grace warning to card-update page. |
| 7 | Perception | **Von Restorff Effect** | **Needs Work** | `ACTIVE` is capitalized in plain text (`5982`), but the CTA URL doesn't pop like a button. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Single primary action (`Update Payment Method`). |
| 9 | Memory/Decision | **Chunking** | **Pass** | 3 logical chunks: what happened, protection status, what to do. |
| 10 | Memory/Decision | **Cognitive Bias** | **Pass** | Blameless framing (`expired card or bank check`) avoids defensive friction; keeping tunnel `ACTIVE` leverages reciprocity. |
| 11 | Memory/Decision | **Cognitive Load** | **Pass** | Minimal cognitive effort; just needs exact cutoff date and direct invoice link. |
| 12 | Memory/Decision | **Flow** | **Needs Work** | Sending user to `/dashboard` instead of `obj.hosted_invoice_url` forces an extra `/login` OTP round-trip before updating their card! |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Clear urgency (`7-day grace period`) motivates prompt card update. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Single action path. |
| 15 | Memory/Decision | **Mental Model** | **Pass** | Matches user's bank/card-decline mental model cleanly. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Concise, well within limits. |
| 17 | Memory/Decision | **Peak-End Rule** | **Needs Work** | Closes cleanly with `SWEEPR VPN Support (UK Sole Trader)`, though adding `support@sweeprvpn.com` improves reassurance if their card keeps failing. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | `Action Required` + `7-Day Tunnel Grace Period Active` + `ACTIVE` draw immediate attention. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Opens with calm explanation, ends with action CTA. |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | Missing exact date when 7 days expire (`payment_grace_until`) forces user to check email sent timestamp + add 7 days. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | 7-day grace timer creates healthy urgency to resolve billing. |
| 22 | System | **Doherty Threshold** | **Pass** | Triggered immediately on Stripe `invoice.payment_failed` webhook (`5965`). |
| 23 | System | **Fitts's Law** | **Fail** | Plain-text raw URL instead of `>=48px` HTML button. |
| 24 | System | **Jakob's Law** | **Needs Work** | Standard dunning emails include a prominent button (`Update Card / Pay Invoice`) + exact amount/date. |
| 25 | System | **Occam's Razor** | **Pass** | Zero bloat. |
| 26 | System | **Paradox of the Active User** | **Needs Work** | Active user wants to update card right away; `hosted_invoice_url` saves the `/login` OTP detour. |
| 27 | System | **Pareto Principle** | **Pass** | Focuses on the #1 involuntary churn reducer (7-day grace + card update CTA). |
| 28 | System | **Parkinson's Law** | **Pass** | Very fast 10-second read. |
| 29 | System | **Postel's Law** | **Needs Work** | Ignores `targetAcc.name` (`5980`) and doesn't fall back gracefully if `hosted_invoice_url` vs `/dashboard` is needed. |
| 30 | System | **Tesler's Law** | **Needs Work** | Using `obj.hosted_invoice_url` shifts auth complexity off the user cleanly. |
| 31 | Interaction | **Information Scent** | **Pass** | Clear subject, reason, and action. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | States `7-day grace period`, but omits exact end date (`payment_grace_until`) and amount due. |
| 33 | Interaction | **Error Prevention** | **Pass** | Explicitly prevents sudden VPN cutoff on first decline (`5973-5974`), protecting active user connections; adding `support@sweeprvpn.com` closes edge-case lockouts. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | High motivation (tunnel protection is active and at risk in 7 days); adding `hosted_invoice_url` + HTML button maximizes ability. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 5 — Retention & Renewal** (Involuntary Churn Prevention / Soft Dunning).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Using `obj.hosted_invoice_url` as primary CTA (`with https://sweeprvpn.com/dashboard` as secondary) turns a multi-step `/login` OTP + portal hunt into true 1-click card recovery.
  2. **Self-Serve to Support Handoffs:** Add `support@sweeprvpn.com` / `https://sweeprvpn.com/support` for users whose bank blocks international UK sole-trader charges or 3DS prompts.
  3. **Lifecycle Messaging Alignment:** Consistent with `server.mjs:5974` (`7-day grace`) and `SWEEPR VPN Support (UK Sole Trader)`. Note: ensure any `amount_due` added uses the zero-decimal currency fix (`5952` lesson).
  4. **Involuntary Churn Prevention:** Best-in-class foundation (`Never Hard-Kill Tunnel on First Decline` at `5966`), keeping WireGuard + Smart-TV Shield active for 7 days. Adding `hosted_invoice_url`, exact grace cutoff date, and HTML CTA button maximizes involuntary-churn recovery!
- **`390px` Mobile Rendering:** Needs `multipart/alternative` HTML in `sendTransactionalAccountEmail` (`2346-2359`) with a `48px` primary button.
- **Privacy / Legal / Compliance & Deliverability:**
  - Purely transactional billing notice (no marketing unsubscribe needed).
  - Canonical `SWEEPR VPN Support (UK Sole Trader)` sign-off present (`5985`).
  - Fix `onboarding@resend.dev` fallback (`2327`) and add `reply_to: 'support@sweeprvpn.com'`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subject Line (`server.mjs:5978`)
- **Before (`L5978`):** `Action Required: SWEEPR VPN Payment Retry (7-Day Tunnel Grace Period Active)`
- **Round 1 (Draft):** `Update your payment method — your SWEEPR VPN tunnel stays active for 7 days`
- **Round 2 (Critique — Pillar A & B1–B10):** Less alarmist than `"Action Required: ... Payment Retry"`, front-loads the exact action (`Update your payment method`) and immediate reassurance (`stays active`). Keep `"7-Day Grace Period"` clear and concise.
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):** `Update your card for SWEEPR VPN (7-day grace period active)` — 56 chars, non-alarmist, crystal clear action + immediate reassurance.

### Item 2: Body Copy, Hosted Invoice Link, Grace Date & Support (`server.mjs:5979-5985`)
- **Before (`L5979-5985`):**
  `Hi there,\n\nWe couldn't process your latest SWEEPR VPN renewal payment (most often due to an expired card or bank security check).\n\nWe have kept your 10Gbps WireGuard VPN tunnel and Smart-TV Shield ACTIVE for a 7-day grace period so your devices stay protected without interruption.\n\nPlease update your payment method in 1 click here:\nhttps://sweeprvpn.com/dashboard\n\n— SWEEPR VPN Support (UK Sole Trader)`
- **Round 1 (Draft):** Personalize `Hi ${targetAcc.name || 'there'}`, format `graceUntilStr` (`targetAcc.payment_grace_until` in UTC date) and localized `amountFormatted` (`zeroDecimal`-safe), link `obj.hosted_invoice_url` (when available) as primary 1-click payment retry link + `/dashboard` as portal fallback, and add `support@sweeprvpn.com`.
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **B7 / Truth**: If `obj.hosted_invoice_url` isn't present on a test/synthetic invoice, cleanly omit it and direct to `/dashboard` (noting 6-digit email sign-in).
  - Check **Pillar A**: Preserves `10Gbps WireGuard VPN tunnel and Smart-TV Shield` and empathetic `ux-copy` (`most often due to an expired card or bank security check`).
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Hi ${targetAcc.name || 'there'},

    We couldn't process your latest SWEEPR VPN renewal payment${amountPart} (most often due to an expired card or a bank security check).

    Your 10Gbps WireGuard VPN tunnel and Smart-TV Shield stay ACTIVE through ${graceDateStr} (7-day grace period), so your devices remain protected without interruption.

    ${primaryActionLine}
    Manage billing or switch payment methods in your Customer Portal:
    https://sweeprvpn.com/dashboard

    Bank blocked the charge or need help? Reply to this email or contact https://sweeprvpn.com/support (support@sweeprvpn.com).

    — SWEEPR VPN Support (UK Sole Trader)
    ```
    *(where `primaryActionLine` is `Update your card or retry payment directly via Stripe:\n${obj.hosted_invoice_url}\n` when `obj.hosted_invoice_url` exists).*
  - **Final Iterated Rewrite (HTML Spec):** `<!DOCTYPE html>` `560px` `<table>` card (`viewport` + `color-scheme: light dark`), amber/emerald status banner (`Tunnel Active • Grace Period Ends ${graceDateStr}`), primary `48px` button (`Update Payment Method` -> `obj.hosted_invoice_url || 'https://sweeprvpn.com/dashboard'`), secondary link (`Open Customer Portal → https://sweeprvpn.com/dashboard`), `/support` + `SWEEPR VPN Support (UK Sole Trader)` footer.

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Preserves `SWEEPR VPN Support (UK Sole Trader)` canonical entity.
- `[TRIBUNAL_CANDIDATE: crm_id:250]` — Any `amount_due` rendered in `${amountPart}` MUST use `PRICING_BY_CURRENCY` `zeroDecimal` formatting (`server.mjs:443-448`), avoiding `5952`'s JPY `/100` bug.

---

## 9. Actionable Fixes
1. **`[P1]` Add `targetAcc.name`, exact `payment_grace_until` date, zero-decimal-safe `amount_due`, `obj.hosted_invoice_url`, and `support@sweeprvpn.com` (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:5976-5986`.
   - **Fix:** Surface exact grace cutoff date (`UTC`), `obj.hosted_invoice_url` for true 1-click Stripe retry, and `/support`.
2. **`[P1]` Upgrade `sendTransactionalAccountEmail` to emit `multipart/alternative` HTML + `reply_to: 'support@sweeprvpn.com'` (`Effort: Med` | `Impact: High`):**
   - **Location:** `website/server.mjs:2315-2387` and `5976-5986`.
   - **Fix:** Render `48px` mobile CTA button and status card, and fix `onboarding@resend.dev` fallback (`2327`).
