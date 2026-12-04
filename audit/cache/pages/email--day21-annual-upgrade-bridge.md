# Audit: `email--day21-annual-upgrade-bridge` (`email:day21-annual-upgrade-bridge`)

## 1. Header Metadata
- **Slug:** `email--day21-annual-upgrade-bridge`
- **URL Route:** `email:day21-annual-upgrade-bridge`
- **File Path:** `website/server.mjs:960-970` (sweep logic `website/server.mjs:956-971`, portal target `website/dashboard.html:77-94, 353-395`)
- **Category:** `email-template` (`email-template-text`)
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **B-** | B: **C** | C: **D** | D: **C** | E: **D**
- **Viewport Status (`email_template_parity` / M2):** Plain-text ONLY (`sendTransactionalAccountEmail` SMTPS path `2346-2359` ignores `htmlBody`). M2 `email_template_parity` flagged this **promotional upsell email** for **missing an unsubscribe link** (UK PECR / CAN-SPAM / GDPR Art. 21 compliance risk). Verified two additional functional/truth defects: (1) `L965` hardcodes `"in ~9 days"` even though `ageDays >= 20 && ageDays <= 29` (`956`), and (2) `dashboard.html:353-355` redirects unauthenticated email clickers from `/dashboard?upgrade=annual` to `/login`, **dropping `?upgrade=annual`** so `#annualUpgradeBridgeCard` never auto-highlights after OTP sign-in! Also omits Year-2 renewal price of the free Year-1 Smart-TV Shield (`+${pricing.wifiRadarAnnualFormatted}/yr`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L962`: `` `Lock in ${pricing.annualMonthlyEqFormatted}/mo Forever + Free Smart-TV ACR Shield (Year 1)` `` — strong, product-specific value proposition! No generic VPN offers `"No-Renewal-Hike Forever"` + `"Free Smart-TV ACR Shield"`.
  - `L966`: `"Want to cut your bill by 50% and avoid renewal hikes forever?"` — concrete financial math (`50%`, `annualFormatted/yr`, `annualMonthlyEqFormatted/mo`, `wifiRadarAnnualFormatted/yr value`).
- **Proof of Work Gaps:**
  - Shows the Annual monthly equivalent (`£6.25/mo`) vs Monthly (`£12.49/mo`), **but** misses the powerful 12-month cash math (`12 × £12.49 = £149.88/yr` vs `£74.99/yr` -> saving `£74.89/yr` + `£14.99` Year-1 Shield = `£89.88` total Year-1 savings!).
  - Mentions `Smart-TV ACR Shield` without briefly explaining what it actually blocks (`65 Samsung/LG/Roku/Vizio ACR tracking domains via in-tunnel DNS 10.64.0.1`).
- **Mechanism Over Adjectives:**
  - Good concrete anchors (`£6.25/mo`, `£74.99/yr`, `£14.99/yr value`), though `"in 1 click"` (`966, 967`) exaggerates when `/dashboard` isn't already logged in.
- **AI Clichés Detected:**
  - Low cliché density — direct CRO offer copy. Only minor hype check: `"Forever"` (`962`, `966`) should match the site's canonical `"0% Year-2+ renewal price-lock"` phrasing (`renews flat at £74.99/yr`).
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **Hardcoded `"in ~9 days"` Drift (`L965` vs `L956`):** Trigger window at `956` is `ageDays >= 20 && ageDays <= 29`. If `runLifecycleAutomationSweeps` triggers on Day `28`, saying `"in ~9 days"` is off by a full week! Should compute `daysRemaining = Math.max(1, Math.round(30 - ageDays))` (or `acc.current_period_end`) dynamically.
  - **Lost `?upgrade=annual` Query Parameter Across `/login` Gate (`L967` vs `dashboard.html:353-355` & `login.html:420-421`):** `L967` links to `https://sweeprvpn.com/dashboard?upgrade=annual`. `dashboard.html:379-395` reads `?upgrade=annual` to highlight and scroll to `#annualUpgradeBridgeCard`, **however** `dashboard.html:353-355` redirects unauthenticated requests (`!res.ok`) to `window.location.href = '/login'`, and `login.html:420-421` redirects to `data.redirect` (`/dashboard`) **without preserving `?upgrade=annual`**! Thus, every email recipient clicking from a fresh/mobile browser loses the deep-link highlight!
  - **Missing Year-2 Smart-TV Shield Renewal Disclosure (`L966`):** Offers `"SWEEPR Wi-Fi Radar & Smart-TV ACR Shield (${pricing.wifiRadarAnnualFormatted}/yr value) FREE for your first year"` without stating whether Year 2 adds `+${pricing.wifiRadarAnnualFormatted}/yr` or stays optional/cancelable in 1 click.
  - **Missing Promotional Unsubscribe Link (`L963-969` vs `L873`, `L8380`):** Unlike `abandoned-checkout-recovery` (`903`), this purely promotional upgrade email has **zero unsubscribe link**.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:960-970`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Pass** | Opens immediately with the upcoming monthly renewal (`965`), then presents the 50% savings + Free Smart-TV Shield offer (`966`). |
| **B2. Scannability** | **Needs Work** | `L966` is a 62-word single paragraph packing 4 numbers (`50%`, `annualFormatted`, `annualMonthlyEqFormatted`, `wifiRadarAnnualFormatted`) inline without bullet breakdown or HTML comparison card. |
| **B3. Plain Everyday Language** | **Needs Work** | `"Smart-TV ACR Shield"` (`962, 966`) uses `"ACR"` acronym without telling monthly VPN users it stops Samsung/LG/Roku TVs from tracking what they watch. |
| **B4. Action-Oriented Labels** | **Needs Work** | Plain-text link (`967`) reads `"Upgrade or manage your plan in 1 click: https://..."` — good verb, but lacks an HTML `>=48px` CTA button. |
| **B5. User Outcomes Over Features** | **Pass** | Strong financial outcome (`cut your bill by 50%`, `avoid renewal hikes`, `Free Smart-TV ACR Shield`). |
| **B6. Progressive Disclosure** | **Needs Work** | Dumps all pricing numbers + Year-1 shield offer in one dense sentence (`966`) instead of a clean 2-row comparison + secondary footer disclosures. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Missing: (a) Year-2 price/cancellation terms for the free Year-1 Smart-TV Shield, (b) note that `/dashboard` uses 6-digit email sign-in if logged out, (c) 14-day refund / pro-rata clarity, and (d) `support@sweeprvpn.com` + unsubscribe link. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Pass** | Transparent, pro-customer tone (`SWEEPR VPN Support (UK Sole Trader)`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistent `"your monthly SWEEPR VPN plan"` / `"cut your bill"` framing. |
| **B10. Eliminate Redundancy** | **Needs Work** | `"in 1 click"` appears twice within 2 lines (`966` and `967`) even though logged-out users must complete OTP login first. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email HTML & Rendering Craft:**
  - Plain-text ONLY (`2346-2359` SMTPS ignores `htmlBody`). A 2-column or stacked price comparison (`Current Monthly: £149.88/yr` vs `Annual Price-Lock: £74.99/yr + Free Smart-TV Shield`) in an email-safe `560px` `<table>` HTML layout would dramatically improve visual clarity and conversion at `390px` and `1440px`.
- **What to Delete / Cut:**
  - **Cut** hardcoded `"in ~9 days"` (`L965`) — replace with dynamic `daysLeft` (`Math.max(1, Math.round(30 - ageDays))`) or `"before your next monthly renewal"`.
  - **Cut** the second `"in 1 click"` (`L966` vs `L967`) — be honest about Portal sign-in if logged out, and keep `"inside your Customer Portal"`.
  - **Cut** unglossed `"ACR"` in `"Smart-TV ACR Shield"` (`L966`) or add plain-English `"(blocks Smart-TV ad tracking)"`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--day21-annual-upgrade-bridge`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Fail** | Plain-text dense paragraph (`966`) undercuts a high-value Annual + Add-on bundle offer. |
| 2 | Perception | **Common Region** | **Fail** | No boxed price-comparison card separating Monthly cost vs Annual Price-Lock savings. |
| 3 | Perception | **Proximity** | **Needs Work** | Pricing numbers and CTA URL sit together without visual separation from the Year-1 free add-on terms. |
| 4 | Perception | **Prägnanz** | **Needs Work** | 62-word sentence (`966`) requires mental arithmetic on mobile. |
| 5 | Perception | **Similarity** | **Needs Work** | Plain-text format diverges from HTML welcome email. |
| 6 | Perception | **Uniform Connectedness** | **Needs Work** | No visual table/card connecting `50% off` + `Free Year-1 Shield` to the upgrade CTA. |
| 7 | Perception | **Von Restorff Effect** | **Fail** | Key savings (`Save 50%` + `FREE Year 1`) blend into plain text instead of a high-contrast badge + emerald CTA button. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Single primary upgrade offer (Annual Price-Lock). |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | `L966` packs 4 prices + 2 benefits into 1 unchunked paragraph. |
| 10 | Memory/Decision | **Cognitive Bias** | **Pass** | Strong Loss Aversion (`before renewal at £12.49/mo`), Price Anchoring (`50% off` + `£14.99/yr value FREE`), and Price-Lock certainty. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Makes user mentally multiply `12 × £12.49` to see total annual savings, and hides Year-2 add-on terms. |
| 12 | Memory/Decision | **Flow** | **Fail** | Clicking `/dashboard?upgrade=annual` (`967`) when unauthenticated hits `dashboard.html:354` -> `/login`, **dropping `?upgrade=annual`** so the highlight/scroll on `dashboard.html:380-395` never fires! |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Ties upgrade cleanly to the approaching renewal window (`Day 20–29`). |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Clear single upgrade CTA (`Upgrade to Annual`). |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | `"in 1 click"` (`966-967`) sets wrong expectation if user isn't logged in; `"Smart-TV ACR Shield"` is opaque to non-technical buyers. |
| 16 | Memory/Decision | **Miller's Law** | **Needs Work** | 4 localized pricing numbers inside a single sentence (`966`) tax working memory. |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | Ends with no unsubscribe link, no Year-2 clarity, and no support contact. |
| 18 | Memory/Decision | **Selective Attention** | **Needs Work** | Raw URL `https://sweeprvpn.com/dashboard?upgrade=annual` lacks visual punch compared to an HTML CTA button. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Leads with imminent renewal charge (`965`) and closes with the upgrade link (`967`). |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | Should pre-compute and show the annualised monthly cost (`12 × monthly` vs `annualFormatted`) so the user doesn't calculate it. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Impending monthly renewal creates natural urgency to lock in annual pricing beforehand. |
| 22 | System | **Doherty Threshold** | **Pass** | Automated Day 20–29 sweep (`956`), 1 send max (`sentDay21AnnualBridge`). |
| 23 | System | **Fitts's Law** | **Fail** | Plain-text link instead of `>=48px` HTML CTA button. |
| 24 | System | **Jakob's Law** | **Fail** | Promotional upgrade emails are legally & conventionally expected to include an Unsubscribe link. |
| 25 | System | **Occam's Razor** | **Pass** | Focused exclusively on the Monthly -> Annual upgrade + Year-1 Shield bonus. |
| 26 | System | **Paradox of the Active User** | **Needs Work** | Active user clicks `/dashboard?upgrade=annual`, gets bounced to `/login`, and loses the `?upgrade=annual` anchor! |
| 27 | System | **Pareto Principle** | **Pass** | Targets active monthly subscribers right before Month-2 renewal (highest-LTV expansion lever for `£10/day` reinvestment). |
| 28 | System | **Parkinson's Law** | **Pass** | Brief, single-offer message. |
| 29 | System | **Postel's Law** | **Needs Work** | Hardcodes `"~9 days"` (`965`) instead of handling `ageDays` `20–29` dynamically. |
| 30 | System | **Tesler's Law** | **Pass** | `buildLocalizedPricing(acc.country)` handles all 7 currencies automatically. |
| 31 | Interaction | **Information Scent** | **Needs Work** | `"in 1 click"` (`967`) conflicts with `/login` OTP gate when unauthenticated; missing Year-2 Shield term. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | `"~9 days"` is inaccurate if triggered on Day `25–29`. |
| 33 | Interaction | **Error Prevention** | **Fail** | Missing HMAC unsubscribe link (`873` tracks opt-outs, `8380` serves unsubscribe, yet `960-970` never includes it!); missing Year-2 Shield renewal notice. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Strong monetary incentive, but broken `?upgrade=annual` redirect persistence (`dashboard.html:354`) and plain-text density reduce ability. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 6 — Expansion & Advocacy** (and **Stage 5 Retention** — converting low-cashflow monthly users into Annual Price-Lock cash cows, directly fueling the `vpn-growth-and-cro` revenue-reinvestment flywheel!).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fixing `dashboard.html:354` & `login.html` to preserve `?next=/dashboard?upgrade=annual` across OTP sign-in ensures clickers land directly on `#annualUpgradeBridgeCard` highlighted in emerald (`dashboard.html:392-393`).
  2. **Self-Serve to Support Handoffs:** Add `https://sweeprvpn.com/support` (`support@sweeprvpn.com`) for billing/proration questions (`"What happens to my remaining monthly days?"`).
  3. **Lifecycle Messaging Alignment:** Matches `dashboard.html:77-94` (`#annualUpgradeBridgeCard`) and `server.mjs:840-848`, **except** `L965` hardcodes `"~9 days"` and `L966` omits Year-2 Smart-TV Shield renewal terms (`+${pricing.wifiRadarAnnualFormatted}/yr`, cancelable anytime).
  4. **Involuntary Churn Prevention:** Moving monthly subscribers to Annual reduces 12x/yr card-decline exposure to 1x/yr.
- **`390px` Mobile Client UX:** Requires `multipart/alternative` HTML in `sendTransactionalAccountEmail` (`2346-2359`) with a clean comparison card and `48px` CTA button.
- **Privacy / Legal / Compliance & Deliverability:**
  - **CRITICAL Compliance Gap:** Purely promotional upsell missing an unsubscribe link (violates UK PECR / CAN-SPAM / GDPR Art. 21). Must generate `unsubUrl` via `signLeadActionHmac('unsubscribe', email)` (`886, 889`) and add it to the footer!
  - Fix `onboarding@resend.dev` fallback (`2327`) and add `reply_to: 'support@sweeprvpn.com'`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subject Line (`server.mjs:962`)
- **Before (`L962`):** `` `Lock in ${pricing.annualMonthlyEqFormatted}/mo Forever + Free Smart-TV ACR Shield (Year 1)` ``
- **Round 1 (Draft):** `Save 50% before your monthly renewal + Free Year-1 Smart-TV Shield`
- **Round 2 (Critique — Pillar A & B1–B10):** Avoids the exaggerated `"Forever"` claim (replaces with accurate `Save 50%` / `Price-Lock`) and connects directly to the user's upcoming monthly renewal so the open feels relevant, not spammy. Keep the low `${pricing.annualMonthlyEqFormatted}/mo` anchor in too!
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):** `` `Before your renewal: lock in ${pricing.annualMonthlyEqFormatted}/mo (50% off) + Free Smart-TV Shield` `` — Specific, non-hype, ties directly to the imminent billing event, and keeps the Year-1 Shield bonus clear.

### Item 2: Body Copy, Pricing Breakdown, Disclosures & Unsubscribe (`server.mjs:963-969`)
- **Before (`L963-969`):**
  `Hi ${acc.name || 'there'},\n\nYour monthly SWEEPR VPN plan is scheduled to renew in ~9 days at the standard flexible rate (${pricing.monthlyFormatted}/mo).\n\nWant to cut your bill by 50% and avoid renewal hikes forever? You can switch to our Annual Price-Lock Plan (${pricing.annualFormatted}/yr — ${pricing.annualMonthlyEqFormatted}/mo equivalent) in 1 click inside your Customer Portal, and we'll include the SWEEPR Wi-Fi Radar & Smart-TV ACR Shield (${pricing.wifiRadarAnnualFormatted}/yr value) FREE for your first year:\n\nUpgrade or manage your plan in 1 click: https://sweeprvpn.com/dashboard?upgrade=annual\n\n— SWEEPR VPN Support (UK Sole Trader)`
- **Round 1 (Draft):** Compute dynamic `daysUntilRenewal = Math.max(1, Math.round(30 - ageDays))`, break the 62-word sentence into a 3-line bullet summary (Monthly vs Annual Price-Lock + Free Year-1 Smart-TV Shield blocking 65 TV tracking domains), disclose Year-2 Shield renewal rate (`+${pricing.wifiRadarAnnualFormatted}/yr in Year 2 unless toggled off in 1 click`), drop duplicate `"in 1 click"`, add `/support`, and append HMAC `unsubUrl`.
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **B7 / Truth**: Clarify `"Sign in to your Customer Portal to switch"` (instead of claiming a logged-out email link works `"in 1 click"`), and verify `dashboard.html:354` preserves `?upgrade=annual` after `/login`.
  - Check **B10**: Concise, scannable, zero hype words (`"forever"` -> `"with our 0% Year-2+ Price-Lock Guarantee"`).
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Hi ${acc.name || 'there'},

    Your monthly SWEEPR VPN plan is scheduled to renew in ~${daysUntilRenewal} day${daysUntilRenewal === 1 ? '' : 's'} at ${pricing.monthlyFormatted}/mo.

    Switch to the Annual Price-Lock Plan before renewal to cut your rate by 50%:
    • Annual Price-Lock: ${pricing.annualFormatted}/yr (${pricing.annualMonthlyEqFormatted}/mo equivalent — flat renewal, 0% Year-2 price hikes)
    • Included Free for Year 1: SWEEPR Wi-Fi Radar & Smart-TV ACR Shield (${pricing.wifiRadarAnnualFormatted}/yr value — blocks 65 Smart-TV ad-tracking domains at DNS 10.64.0.1; optional +${pricing.wifiRadarAnnualFormatted}/yr in Year 2, cancelable in 1 click)

    Switch or manage your plan in your Customer Portal:
    https://sweeprvpn.com/dashboard?upgrade=annual

    Questions about billing or switching? Reply or visit https://sweeprvpn.com/support (support@sweeprvpn.com).

    — SWEEPR VPN Support (UK Sole Trader)
    Unsubscribe from upgrade offers: ${unsubUrl}
    ```
  - **Final Iterated Rewrite (HTML Spec):** `<!DOCTYPE html>` `560px` `<table>` card (`viewport` + `color-scheme: light dark`), clean 2-row comparison block (`Monthly ${pricing.monthlyFormatted}/mo` vs `Annual Price-Lock ${pricing.annualFormatted}/yr • Save 50% + Free Year-1 Smart-TV Shield`), primary `48px` button (`Switch to Annual (${pricing.annualFormatted}/yr) → https://sweeprvpn.com/dashboard?upgrade=annual`), Year-2 add-on microcopy, `/support`, `SWEEPR VPN Support (UK Sole Trader)`, and HMAC `<a href="${unsubUrl}">Unsubscribe</a>`.

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Preserves `SWEEPR VPN (UK Sole Trader)` and canonical `0% Year-2+ renewal price-lock` + `10.64.0.1` / 65 ACR domains truth.
- `[TRIBUNAL_CANDIDATE: pricing_and_product_truth]` — Preserves `/dashboard?upgrade=annual` (`dashboard.html:379-395`) and localized `buildLocalizedPricing()` (`annualFormatted`, `wifiRadarAnnualFormatted`) across all 7 currencies.

---

## 9. Actionable Fixes
1. **`[P0]` Add HMAC `/api/lead/unsubscribe` link (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:960-970`.
   - **Fix:** Generate `unsubUrl` using `signLeadActionHmac('unsubscribe', email)` (`886, 889`) and include it in the promotional email footer for UK PECR / CAN-SPAM compliance.
2. **`[P1]` Fix dynamic renewal day count (`L965`) & disclose Year-2 Smart-TV Shield pricing (`L966`) (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:956-970`.
   - **Fix:** Replace hardcoded `"in ~9 days"` with `Math.max(1, Math.round(30 - ageDays))` and disclose `+${pricing.wifiRadarAnnualFormatted}/yr in Year 2 (optional, 1-click cancel)`.
3. **`[P1]` Preserve `?upgrade=annual` across `/dashboard` -> `/login` OTP redirect (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/dashboard.html:353-355` and `website/login.html:420-421` (plus `/api/verify-otp`).
   - **Fix:** Pass `?next=${encodeURIComponent(window.location.pathname + window.location.search)}` when redirecting from `/dashboard` to `/login`, and honor safe relative `/dashboard...` `next` redirects after OTP verification so `#annualUpgradeBridgeCard` highlights as designed.
4. **`[P2]` Upgrade `sendTransactionalAccountEmail` to `multipart/alternative` HTML (`Effort: Med` | `Impact: High`):**
   - **Location:** `website/server.mjs:2346-2359` and `960-970`.
   - **Fix:** Render HTML comparison card + `48px` CTA button + `reply_to: 'support@sweeprvpn.com'`.
