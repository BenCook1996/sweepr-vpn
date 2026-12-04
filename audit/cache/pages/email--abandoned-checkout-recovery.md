# Audit: `email--abandoned-checkout-recovery` (`email:abandoned-checkout-recovery`)

## 1. Header Metadata
- **Slug:** `email--abandoned-checkout-recovery`
- **URL Route:** `email:abandoned-checkout-recovery`
- **File Path:** `website/server.mjs:893-905` (sweep logic `website/server.mjs:880-906`, transport `sendTransactionalAccountEmail` at `2315-2387`)
- **Category:** `email-template` (`email-template-text`)
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **C** | B: **C** | C: **D** | D: **C** | E: **C**
- **Viewport Status (`email_template_parity` / M2):** Plain-text ONLY (`sendTransactionalAccountEmail` SMTPS path `2346-2359` only supports `text/plain`, ignoring `htmlBody`). M2 `email_template_parity` verified a working HMAC `/api/lead/unsubscribe` link (`903`), **but** flagged omission of the standard `${pricing.monthlyFormatted}/mo` (`£12.49/mo`) renewal rate alongside the `${pricing.introMonthlyFormatted}` (`£1.99`) 30-day intro offer (`895`, `900`), plus listing `"iOS"` alongside Windows/macOS/Android (`901`) without pre-launch disclosure.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L898`: `"You started setting up SWEEPR VPN earlier, and we saved your cart so you can finish in 1 click:"` — generic e-commerce `"we saved your cart"` copy (even though SWEEPR is a software subscription without a multi-item retail cart).
  - `L901`: `"Every plan covers up to 3 devices (Windows, macOS, iOS, Android & WireGuard routers) and is backed by our 14-day 100% money-back guarantee."` — swaps easily with any WireGuard VPN except the 3-device limit.
- **Proof of Work Gaps:**
  - Gives zero concrete reason to return and finish checkout: doesn't highlight the `~723 KB` bloat-free Windows client, 10Gbps WireGuard speed, 0% Year-2 renewal price-lock on Annual (`£74.99/yr` flat forever vs competitors' 2x–3x Year-2 hikes), or instant activation after checkout.
- **Mechanism Over Adjectives:**
  - `"test-drive SWEEPR VPN Pro"` (`900`) and `"finish in 1 click"` (`898`) — note that `/api/order/resume` (`8375`) redirects to `/order?email=...&plan=...&resumed=1` (it is NOT a 1-click checkout charge; the user still enters card/Apple Pay/Google Pay on `/order`). Claiming `"finish in 1 click"` sets a false expectation unless clarified (`"pick up right where you left off"`).
- **AI Clichés Detected:**
  - `"we saved your cart"` (`898`) — generic Shopify/SaaS abandonment cliché.
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **Missing Intro Renewal Rate Disclosure (`L895`, `L900` vs `vpn-growth-and-cro` & `AGENTS.md`):** Offers `"30 days for just ${pricing.introMonthlyFormatted}"` (`£1.99` / `$2.99` / `€2.99` / `¥399`) WITHOUT disclosing `"then ${pricing.monthlyFormatted}/mo (${£12.49/mo}) unless cancelled in 1 click"`! Omitting the standard renewal price right next to an intro trial violates UK DMCC / transparency standards and contradicts SWEEPR's `"zero dark patterns"` positioning (`server.mjs:5960`).
  - **Pre-Launch iOS Truth Conflict (`L901` vs `protected-registry.json:2334-2335`):** Lists `"Windows, macOS, iOS, Android & WireGuard routers"` identically, implying a live native iOS app when Apple App Store is **PRE-LAUNCH / NOT YET LIVE** (iOS uses Safari `.mobileconfig` + WireGuard iOS `.conf` QR).
  - **Hardcoded Annual Assumption (`L899` vs `L8374`):** Copy says `"Resume Your Selected Plan (${pricing.annualFormatted}/yr Price-Lock — Save 50%)"` even if the user had selected **6-Month** (`£48.99`) or **Monthly** (`£12.49`) on `/order` (`signOrderResumeToken` stores `parsed.plan`, so `/api/order/resume` at `8374` actually restores `parsed.plan || 'annual'`, meaning the label in `L899` can lie about the price of their selected plan!).
  - **Router Limit Nuance (`L901`):** Says `"covers up to 3 devices (Windows, macOS, iOS, Android & WireGuard routers)"` — implies a router takes 1 of 3 slots *and* caps router devices, rather than clarifying `"3 simultaneous devices + unlimited devices behind a WireGuard router"`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:880-906`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Needs Work** | Gets to the two resume links quickly (`899-900`), though `"we saved your cart"` wastes opening real estate. |
| **B2. Scannability** | **Needs Work** | Raw plain-text `200+` character signed JWT/HMAC URLs (`resumeAnnualUrl`, `resumeTrialUrl`, `unsubUrl`) wrap across 4–6 lines each on a `390px` phone screen! |
| **B3. Plain Everyday Language** | **Pass** | Clear, readable phrasing (`"30 days for just £1.99"`). |
| **B4. Action-Oriented Labels** | **Needs Work** | Plain-text bullets use long raw URLs instead of crisp HTML CTA buttons (`Finish Annual Plan (£74.99/yr)` / `Start 30-Day Trial (£1.99)`). |
| **B5. User Outcomes Over Features** | **Needs Work** | Lists OS names (`Windows, macOS, iOS, Android`) rather than the core outcome (fast 10Gbps encrypted WireGuard + Smart-TV/Wi-Fi protection with zero Year-2 price hikes). |
| **B6. Progressive Disclosure** | **Pass** | Two clear options (Annual Price-Lock vs 30-day Intro downsell) + guarantee + unsubscribe. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | **Crucial gap:** Omits renewal rate after the 30-day `${pricing.introMonthlyFormatted}` offer (`£12.49/mo`), omits 1-click cancel reassurance right next to the trial, and omits `support@sweeprvpn.com` / `/support`. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Pass** | Calm, non-pushy recovery tone with `"SWEEPR VPN Support (UK Sole Trader)"` sign-off (`902`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistent `"you/your"` framing (`897-900`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Subject (`895`) and second bullet (`900`) both pitch the intro trial similarly; `we saved your cart` (`898`) adds filler before the links. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email HTML & Rendering Craft:**
  - Plain-text ONLY (`2346-2359` SMTPS path ignores `htmlBody`). On `390px` mobile screens, three full signed HMAC URLs (`resumeAnnualUrl`, `resumeTrialUrl`, `unsubUrl`) wrap into dense walls of hex characters, hurting trust and readability.
  - Needs a clean HTML `multipart/alternative` version (`560px` `<table>` card, `viewport` + `color-scheme: light dark`) with styled `>=48px` CTA buttons hiding the raw HMAC tokens behind crisp button labels, plus a compact clickable `Unsubscribe` link in the footer.
- **What to Delete / Cut:**
  - **Cut** `"and we saved your cart so you can finish in 1 click"` (`L898`) — replace with accurate `"Your checkout link is still ready if you'd like to finish setup:"` (no fake retail "cart" or misleading "1-click purchase" claim).
  - **Cut** `"Your Selected Plan (${pricing.annualFormatted}/yr..."` (`L899`) hardcoding — dynamically match `acc.plan` or label it explicitly as `"Lock in the Annual Price-Lock Plan (${pricing.annualFormatted}/yr — Save 50%, never hikes in Year 2)"`.
  - **Cut** unadorned `"iOS"` from the native-app list (`L901`) — state `"Windows, macOS, Android, WireGuard routers (+ iOS via WireGuard QR / .mobileconfig; native iOS app pre-launch)"`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--abandoned-checkout-recovery`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Fail** | Plain-text email with 3 giant wrapped HMAC URLs looks raw/automated on mobile. |
| 2 | Perception | **Common Region** | **Fail** | No boxed comparison separating the Annual Price-Lock path from the £1.99 Intro Trial downsell. |
| 3 | Perception | **Proximity** | **Needs Work** | Guarantee (`901`) is separated from the trial CTA (`900`) rather than sitting directly beneath the CTAs as trust microcopy. |
| 4 | Perception | **Prägnanz** | **Needs Work** | Raw `?token=...&sig=...` strings visually clutter a short 6-line email. |
| 5 | Perception | **Similarity** | **Needs Work** | Plain-text only, diverging from multipart HTML `welcome-license` / `resend-license-key`. |
| 6 | Perception | **Uniform Connectedness** | **Needs Work** | Bullets link two options, but without HTML button hierarchy both options have equal visual weight. |
| 7 | Perception | **Von Restorff Effect** | **Needs Work** | Neither the 50% Annual Price-Lock nor the £1.99 Intro offer has visual prominence in plain text. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Exactly 2 clear choices (Annual vs 30-Day Intro) — ideal CRO downsell architecture (`vpn-growth-and-cro`). |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Long token URLs break visual chunking on narrow screens. |
| 10 | Memory/Decision | **Cognitive Bias** | **Pass** | Strong price anchoring (`£74.99/yr Save 50%` vs `£1.99 30-day intro`) + loss aversion (`saved`, `14-day guarantee`). |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Raw HMAC strings look intimidating to non-technical buyers; missing renewal rate forces users to guess what happens in Month 2. |
| 12 | Memory/Decision | **Flow** | **Needs Work** | `api/order/resume` preserves `email` and `plan`/`trial=1` (`8375`), which is great, though calling it `"finish in 1 click"` misstates the remaining payment step. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Reminds lead they already started setup and pre-fills email on `/order`. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Binary choice (Annual vs 30-Day Intro) minimizes hesitation. |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | `"saved your cart"` (`898`) and `"finish in 1 click"` (`898`) slightly mismatch a SaaS subscription checkout page (`/order`). |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | 2 options + 1 guarantee + 1 unsubscribe link. |
| 17 | Memory/Decision | **Peak-End Rule** | **Pass** | Closes transparently with 14-day guarantee, UK Sole Trader sign-off, and 1-click unsubscribe. |
| 18 | Memory/Decision | **Selective Attention** | **Needs Work** | Visual attention gets hijacked by 3-line wrapped HMAC query strings in plain text. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Annual cash-cow option placed first (`899`), £1.99 intro downsell second (`900`), guarantee right after (`901`). |
| 20 | Memory/Decision | **Working Memory** | **Pass** | Pre-filled magic link (`/api/order/resume`) prevents user from re-typing email or finding the intro offer again. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | `"You started setting up SWEEPR VPN earlier"` activates incomplete-task memory cleanly. |
| 22 | System | **Doherty Threshold** | **Pass** | 1h–48h sweep (`884`) fires promptly without spamming (<1 email max). |
| 23 | System | **Fitts's Law** | **Fail** | Plain-text URLs instead of `>=48px` HTML CTA buttons. |
| 24 | System | **Jakob's Law** | **Needs Work** | Users expect clean HTML recovery emails with buttons rather than raw query-string URLs. |
| 25 | System | **Occam's Razor** | **Pass** | Concise single-email recovery (max 1 email via `state.sentAbandonedCheckoutRecovery[acc.id]`). |
| 26 | System | **Paradox of the Active User** | **Needs Work** | Active scanners skim prices/buttons; hidden renewal term (`£12.49/mo`) and raw URLs slow scanning. |
| 27 | System | **Pareto Principle** | **Pass** | Targets the #1 checkout drop-off reason (price hesitation) via the £1.99 intro downsell (`vpn-growth-and-cro`). |
| 28 | System | **Parkinson's Law** | **Pass** | Short, scannable length once URLs are wrapped in HTML buttons. |
| 29 | System | **Postel's Law** | **Pass** | `/api/order/resume` gracefully falls back to `/order?plan=annual` or `?plan=monthly&trial=1` if token expired (`8370-8372`), and `/api/lead/unsubscribe` renders a clean confirmation page (`8396`). |
| 30 | System | **Tesler's Law** | **Pass** | HMAC magic links + `buildLocalizedPricing(acc.country)` absorb currency/token complexity. |
| 31 | Interaction | **Information Scent** | **Needs Work** | `L899` claims `"Your Selected Plan (Annual)"` even if user selected 6-Month or Monthly. |
| 32 | Interaction | **Visibility of System Status** | **Pass** | Clearly shows localized price (`pricing.annualFormatted`, `pricing.introMonthlyFormatted`). |
| 33 | Interaction | **Error Prevention** | **Fail** | Omitting standard `${pricing.monthlyFormatted}/mo` renewal rate after Month 1 risks surprise-billing chargebacks; omitting iOS pre-launch notice risks immediate refund requests from iPhone-only buyers. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Downsell removes price friction (increases ability), but plain-text raw URLs and missing trust/renewal microcopy weaken trigger clarity. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 2 — Signup & Trial / Checkout** (Abandonment Recovery).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** `/api/order/resume` (`8375`) pre-populates email & plan on `/order`, saving friction. Making buttons HTML removes raw-URL intimidation.
  2. **Self-Serve to Support Handoffs:** Currently lacks `support@sweeprvpn.com` / `/support` for leads who abandoned because of a question (e.g., `"Does this work on my GL.iNet router or iPhone?"`).
  3. **Lifecycle Messaging Alignment:** Must disclose `${pricing.monthlyFormatted}/mo` renewal on the `${pricing.introMonthlyFormatted}` Month-1 trial (`AGENTS.md` / `vpn-growth-and-cro:23` / `protected-registry.json`), must not misstate iOS App Store status (`#220`/`#240`), and must not hardcode `"Your Selected Plan (Annual)"` if `acc.plan` was `monthly` or `six_month`.
  4. **Involuntary Churn Prevention:** Disclosing Month-2 renewal rate (`£12.49/mo`) and 1-click portal cancellation upfront prevents dispute/chargeback churn (`charge.dispute.created` at `5988`).
- **`390px` Mobile Rendering:** Needs `multipart/alternative` HTML support in `sendTransactionalAccountEmail` (`2346-2359`) so mobile clients get `48px` stacked buttons instead of 5-line wrapped HMAC URLs.
- **Privacy / Legal / Compliance & Deliverability:**
  - Already includes valid HMAC `/api/lead/unsubscribe` link (`889`, `903`) and `SWEEPR VPN Support (UK Sole Trader)` (`902`) — strong compliance baseline!
  - Still uses `onboarding@resend.dev` fallback (`2327`) if `EMAIL_FROM` is unset.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subject Line (`server.mjs:895`)
- **Before (`L895`):** `Complete your SWEEPR VPN setup (or try 30 days for ${pricing.introMonthlyFormatted})`
- **Round 1 (Draft):** `Finish your SWEEPR VPN setup — or try 30 days for ${pricing.introMonthlyFormatted}`
- **Round 2 (Critique — Pillar A & B1–B10):** Good hook, though `"setup"` sounds like the app is already bought (confuses with `24h` setup rescue). `"checkout"` or `"order"` is clearer, and avoiding em-dash fluff keeps it crisp.
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):** `Your SWEEPR VPN link is ready (or try 30 days for ${pricing.introMonthlyFormatted})` — Clear, accurate to pre-purchase state, preserves the high-converting `${pricing.introMonthlyFormatted}` downsell hook.

### Item 2: Body Copy, Pricing Transparency & CTAs (`server.mjs:896-903`)
- **Before (`L896-903`):**
  `Hi ${acc.name || 'there'},\n\nYou started setting up SWEEPR VPN earlier, and we saved your cart so you can finish in 1 click:\n\n• Resume Your Selected Plan (${pricing.annualFormatted}/yr Price-Lock — Save 50%): ${resumeAnnualUrl}\n• Or test-drive SWEEPR VPN Pro for 30 days for just ${pricing.introMonthlyFormatted}: ${resumeTrialUrl}\n\nEvery plan covers up to 3 devices (Windows, macOS, iOS, Android & WireGuard routers) and is backed by our 14-day 100% money-back guarantee.\n\n— SWEEPR VPN Support (UK Sole Trader)\nUnsubscribe from checkout reminders: ${unsubUrl}`
- **Round 1 (Draft):** Replace `"we saved your cart so you can finish in 1 click"` with `"Your checkout link is saved so you can pick up where you left off:"`. Disclose `renews at ${pricing.monthlyFormatted}/mo unless cancelled in 1 click` on the intro option, update device copy to `3 simultaneous devices (Windows ~723 KB, macOS, Android, plus unlimited devices behind a WireGuard router; iOS via WireGuard QR / .mobileconfig while App Store app is pre-launch)`, and add `/support`.
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **Pillar A / Truth**: Fix `"Resume Your Selected Plan (Annual)"` lie — label Option 1 clearly as `Annual Price-Lock Plan (${pricing.annualFormatted}/yr — ${pricing.annualMonthlyEqFormatted}/mo, Save 50%, 0% Year-2 renewal hikes)` (or dynamically pass `acc.plan` if not annual).
  - Check **B7 / CRO Trust**: Add explicit `"14-day money-back guarantee • 1-click portal cancellation"` right under the CTAs and `support@sweeprvpn.com` for pre-purchase questions.
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Hi ${acc.name || 'there'},

    You started checking out with SWEEPR VPN earlier—your saved link is ready whenever you want to finish:

    • Lock in Annual Price-Lock (${pricing.annualFormatted}/yr — ${pricing.annualMonthlyEqFormatted}/mo eq., Save 50%, 0% Year-2 renewal hikes):
      ${resumeAnnualUrl}

    • Or try Month 1 for ${pricing.introMonthlyFormatted} (renews at ${pricing.monthlyFormatted}/mo unless cancelled in 1 click):
      ${resumeTrialUrl}

    What's included: 10Gbps bare-metal WireGuard across 8 locations, our free 30s local Home Wi-Fi Scanner, 3 simultaneous device seats + unlimited devices behind a WireGuard router (Windows, macOS, Android, routers; iOS uses WireGuard QR / Safari .mobileconfig while native App Store app is pre-launch), and a 14-day 100% money-back guarantee.

    Questions before subscribing? Reply or visit https://sweeprvpn.com/support (support@sweeprvpn.com).

    — SWEEPR VPN Support (UK Sole Trader)
    Unsubscribe from checkout reminders: ${unsubUrl}
    ```
  - **Final Iterated Rewrite (HTML Spec):** `<!DOCTYPE html>` `560px` `<table>` card (`viewport` + `color-scheme: light dark`), primary `48px` CTA button (`Lock In Annual — ${pricing.annualFormatted}/yr (Save 50%)` -> `resumeAnnualUrl`), secondary `48px` outline button (`Try 30 Days for ${pricing.introMonthlyFormatted}` -> `resumeTrialUrl` with small muted caption `Renews at ${pricing.monthlyFormatted}/mo unless cancelled in 1 click`), compact 3-bullet proof strip (`10Gbps WireGuard • 3 Seats + Unlimited Router • 14-Day Refund`), iOS pre-launch note, `/support`, `SWEEPR VPN Support (UK Sole Trader)`, and clean `<a href="${unsubUrl}">Unsubscribe from checkout reminders</a>` footer.

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Prohibits implying native iOS App Store availability (`L901` `"iOS"` must disclose pre-launch WireGuard QR / `.mobileconfig` fallback); preserves `SWEEPR VPN (UK Sole Trader)`.
- `[TRIBUNAL_CANDIDATE: crm_id:240]` — Aligns platform truth across Windows/Android/iOS.
- `[TRIBUNAL_CANDIDATE: pricing_and_product_truth]` — Enforces `vpn-growth-and-cro` rule (`£1.99` intro offer must disclose `${pricing.monthlyFormatted}/mo` renewal rate) and `3 simultaneous devices + unlimited router .conf`.

---

## 9. Actionable Fixes
1. **`[P0]` Disclose `${pricing.monthlyFormatted}/mo` renewal rate next to `${pricing.introMonthlyFormatted}` & fix `L901` pre-launch iOS copy (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:899-901`.
   - **Fix:** Add `(renews at ${pricing.monthlyFormatted}/mo unless cancelled in 1 click)` on `L900`, align `L899` label so it doesn't mislabel non-annual selected plans, and disclose iOS pre-launch fallback + unlimited router `.conf` on `L901`.
2. **`[P1]` Add `multipart/alternative` HTML support to `sendTransactionalAccountEmail` SMTPS path (`Effort: Med` | `Impact: High`):**
   - **Location:** `website/server.mjs:2346-2359` and `893-905`.
   - **Fix:** Upgrade `sendTransactionalAccountEmail` SMTPS MIME builder to emit `multipart/alternative` when `htmlBody` is passed (matching `sendWelcomeLicenseEmail` at `2187-2211`), and pass `htmlBody` with `48px` CTA buttons so 200-char HMAC tokens aren't exposed as raw text walls on mobile.
3. **`[P2]` Replace `onboarding@resend.dev` fallback & add `reply_to` (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:2327`, `2347`.
   - **Fix:** Default `EMAIL_FROM` / `Reply-To` to `support@sweeprvpn.com` so user replies reach support.
