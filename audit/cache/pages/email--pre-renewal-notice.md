# Audit: `email--pre-renewal-notice` (`email:pre-renewal-notice`)

## 1. Header Metadata
- **Slug:** `email--pre-renewal-notice`
- **URL Route:** `email:pre-renewal-notice`
- **File Path:** `website/server.mjs:5954-5963` (Stripe `invoice.upcoming` handler `website/server.mjs:5942-5964`)
- **Category:** `email-template` (`email-template-text`)
- **Overall Grade:** **F** (`100x` JPY Currency Bug + Hardcoded `£0.00` Currency Bug)
- **Pillar Grades:** A: **C** | B: **C** | C: **D** | D: **D** | E: **F**
- **Viewport Status (`email_template_parity` / M2):** Plain-text ONLY (`sendTransactionalAccountEmail` SMTPS path `2346-2359` ignores `htmlBody`). M2 `email_template_parity` explicitly marked this template **Fail** for two verified currency defects: (1) `server.mjs:5952` unconditionally divides `obj.amount_due` by `100`, rendering `JPY` (`zeroDecimal: true` in `PRICING_BY_CURRENCY.jpy` at `L423`) 100x too small (`¥14,999` renders as `"149.99 JPY"`!), and (2) `server.mjs:5960` hardcodes `"pause for 30 days at £0.00"` regardless of customer currency (`USD`, `EUR`, `CAD`, `AUD`, `CHF`, `JPY`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L5959-5960`: `"covered by our No-Renewal-Hike Guarantee"` and `"Need to pause for 30 days at £0.00, switch plans, or cancel auto-renewal in one click? Manage your subscription anytime with zero dark patterns:"` — genuinely strong, opinionated SWEEPR positioning! Differentiates sharply from renewal-hike competitors like TotalVPN/NordVPN.
- **Proof of Work Gaps:**
  - Claims `"Manage your subscription anytime with zero dark patterns"` (`5960`), which is great, **but** omits concrete invoice proof: exact renewal date (`obj.next_payment_attempt` or `obj.period_end`), plan name (`acc.plan`), and a direct link to the `/refund` policy (`14-day money-back guarantee`) + `support@sweeprvpn.com`.
- **Mechanism Over Adjectives:**
  - `"Friendly heads-up"` (`5959`) and `"zero dark patterns"` (`5960`) work well because they sit next to real self-serve mechanisms (`pause for 30 days`, `switch plans`, `cancel auto-renewal`). However, `"Hi there,"` (`5958`) misses using `targetAcc?.name` even though `targetAcc` is already fetched on lines `5946-5948`!
- **AI Clichés Detected:**
  - None major; `"Friendly heads-up"` (`5959`) is slightly casual/generic, easily tightened to `"Reminder:"` or kept conversational.
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **P0 Zero-Decimal Currency Bug (`L5952` vs `L423, L443-448` & `#250`):**
    `L5952` runs `(Number(obj.amount_due) / 100).toFixed(2)`. While `#250` (`protected-registry.json:210`) fixed JPY `minorDiv` in GA4 `purchase` tracking, `L5952` was missed! For Japanese customers (`PRICING_BY_CURRENCY.jpy.zeroDecimal === true` at `L423`), Stripe `obj.amount_due = 14999` (`¥14,999`) renders as **`"149.99 JPY"`** (`100x` under-stated!). Even for GBP/USD/EUR, `"74.99 GBP"` is robotic compared to `formatAmount(obj.amount_due, cfg)` (`"£74.99 (GBP)"` / `"¥14,999 (JPY)"`).
  - **P1 Hardcoded `£0.00` Currency Drift (`L5960` vs `L416-424`):**
    `L5960` hardcodes `"pause for 30 days at £0.00"` regardless of whether `obj.currency` is `usd`, `eur`, `cad`, `aud`, `chf`, or `jpy` (note: the exact same hardcoded `£0.00` exists in `dashboard.html:697-698` and `server.mjs:8696`). Even simpler and more universal: `"pause for 30 days free (${formatAmount(0, cfg)})"`.
  - **Ignored `targetAcc?.name` (`L5958` vs `L5946`):** Uses `"Hi there,"` despite `targetAcc` being resolved 10 lines earlier (`5946`).
  - **Missing Billing Date, Plan Tier & `/refund` Link (`L5958-5962`):** Says `"in ~7 days"` without giving the actual calendar date (`obj.next_payment_attempt` / `obj.period_end`), omits plan name, and omits `/refund` + `support@sweeprvpn.com`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:5942-5964`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Pass** | Immediately states renewal timing (`~7 days`) and amount (`amountFormatted`) in the first sentence (`5959`). |
| **B2. Scannability** | **Needs Work** | Plain-text only; amount, guarantee, pause/switch/cancel options, and URL are stacked without a clean HTML billing-summary table or button. |
| **B3. Plain Everyday Language** | **Pass** | Clear, transparent everyday language (`pause`, `switch plans`, `cancel auto-renewal`). |
| **B4. Action-Oriented Labels** | **Needs Work** | Plain-text URL (`5961`) lacks an HTML `Manage Subscription` button (`>=48px`). |
| **B5. User Outcomes Over Features** | **Pass** | Emphasizes control (`no surprise hikes`, `pause free`, `cancel anytime`). |
| **B6. Progressive Disclosure** | **Needs Work** | Missing secondary details at bottom: exact billing date, `/refund` 14-day guarantee link, and `support@sweeprvpn.com`. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Wrong currency formatting (`149.99 JPY`, hardcoded `£0.00` for US/EU/CA/AU/CH/JP users) creates billing confusion; missing note that `/dashboard` uses 6-digit email sign-in and 14-day post-renewal refund eligibility still applies. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Pass** | Calm, trustworthy, anti-dark-pattern voice (`SWEEPR VPN Support (UK Sole Trader)`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Warm, respectful `"you/your"` framing (`5959-5962`). |
| **B10. Eliminate Redundancy** | **Pass** | Tight 4-paragraph copy with zero bloat. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email HTML & Rendering Craft:**
  - Plain-text ONLY (`2346-2359` SMTPS ignores `htmlBody`). Lacks `<!DOCTYPE html>`, `viewport` meta, `color-scheme: light dark`, `<table>` billing summary box (Plan, Renewal Amount, Renewal Date), and `48px` CTA button.
- **What to Delete / Cut:**
  - **P0 DELETE** `(Number(obj.amount_due) / 100).toFixed(2)` (`L5952`) — replace with currency-aware `PRICING_BY_CURRENCY` + `formatAmount()` (`443-448`) or `Intl.NumberFormat` respecting zero-decimal currencies (`JPY`, `KRW`, `VND`, etc.).
  - **Cut** hardcoded `£0.00` (`L5960`) — replace with localized `formatAmount(0, cfg)` (e.g., `$0.00`, `¥0`, `£0.00`) or `"at no charge"`.
  - **Cut** `"Hi there,"` fallback (`L5958`) when `targetAcc?.name` exists.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--pre-renewal-notice`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Fail** | Plain-text email lacks clean receipt/billing summary formatting. |
| 2 | Perception | **Common Region** | **Fail** | No bounded summary card grouping Plan + Amount + Renewal Date. |
| 3 | Perception | **Proximity** | **Needs Work** | Amount and action URL sit in separate paragraphs with no structured key-value layout. |
| 4 | Perception | **Prägnanz** | **Pass** | Concise, uncluttered message. |
| 5 | Perception | **Similarity** | **Needs Work** | Plain-text format diverges from HTML welcome/resend emails. |
| 6 | Perception | **Uniform Connectedness** | **Needs Work** | No visual button linking renewal details to `/dashboard`. |
| 7 | Perception | **Von Restorff Effect** | **Needs Work** | Renewal amount and `Manage Subscription` CTA don't stand out visually in plain text. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Three clear self-serve options (pause, switch, cancel) inside one portal link. |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Needs 2 clean chunks: (1) Upcoming Charge Summary, (2) Manage / Pause / Cancel CTA. |
| 10 | Memory/Decision | **Cognitive Bias** | **Pass** | Strong reciprocity & trust-building ("anti-dark-pattern" proactive renewal reminder reduces chargebacks). |
| 11 | Memory/Decision | **Cognitive Load** | **Fail** | Japanese customers seeing `"149.99 JPY"` or USD/EUR customers seeing `"£0.00"` experience immediate pricing confusion (`L5952, L5960`). |
| 12 | Memory/Decision | **Flow** | **Needs Work** | Sends user to `/dashboard` without mentioning 6-digit email OTP sign-in if logged out. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Single portal link clearly lets user inspect or modify renewal before charge. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | One clear link (`https://sweeprvpn.com/dashboard`). |
| 15 | Memory/Decision | **Mental Model** | **Fail** | `"149.99 JPY"` (`100x` wrong) and `"£0.00"` for non-UK subscribers break user billing mental models. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Short, easily digestible billing notice. |
| 17 | Memory/Decision | **Peak-End Rule** | **Pass** | Gracious close (`"Thank you for supporting independent, zero-log WireGuard privacy."` + UK Sole Trader sign-off). |
| 18 | Memory/Decision | **Selective Attention** | **Needs Work** | Plain text fails to highlight the renewal date & amount in a scannable box. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Key renewal amount first, CTA in middle, trust sign-off last. |
| 20 | Memory/Decision | **Working Memory** | **Pass** | Reminds user of exact upcoming amount and free pause option so they don't have to guess. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Proactive 7-day window gives calm runway before renewal executes. |
| 22 | System | **Doherty Threshold** | **Pass** | Triggered synchronously on Stripe `invoice.upcoming` webhook (`5942`). |
| 23 | System | **Fitts's Law** | **Fail** | Plain-text URL instead of `>=48px` HTML CTA button. |
| 24 | System | **Jakob's Law** | **Needs Work** | Billing reminders conventionally show an HTML summary table (Plan, Date, Amount) and a button. |
| 25 | System | **Occam's Razor** | **Pass** | Simple, honest reminder without marketing bloat. |
| 26 | System | **Paradox of the Active User** | **Pass** | Active users see the URL right below the options (`5961`). |
| 27 | System | **Pareto Principle** | **Pass** | Proactive pre-renewal notice + 30-day pause directly prevents involuntary/dispute churn. |
| 28 | System | **Parkinson's Law** | **Pass** | Short 15-second read. |
| 29 | System | **Postel's Law** | **Fail** | Fails zero-decimal currencies (`JPY`) at `L5952` and non-GBP currencies at `L5960`; also ignores `targetAcc?.name`. |
| 30 | System | **Tesler's Law** | **Needs Work** | Must handle Stripe currency minor-unit normalization (`zeroDecimal`) internally rather than exposing `149.99 JPY` to customers. |
| 31 | Interaction | **Information Scent** | **Pass** | Subject and body clearly state why the email was sent and what `/dashboard` lets you do. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Gives `"~7 days"` instead of the exact Stripe `next_payment_attempt` / `period_end` date and plan name. |
| 33 | Interaction | **Error Prevention** | **Fail** | `L5952` JPY `/100` bug (`149.99 JPY` vs `¥14,999`) + `L5960` `£0.00` drift + missing `/refund` & `support@sweeprvpn.com` fallback. |
| 34 | Interaction | **Fogg Behavior Model** | **Pass** | Clear prompt + clear portal action (`pause/switch/cancel`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 5 — Retention & Renewal** (Pre-Renewal Transparency Notice on `invoice.upcoming`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** N/A for onboarding; for billing management, linking to `/dashboard` (plus noting 14-day refund fallback) minimizes support friction.
  2. **Self-Serve to Support Handoffs:** Currently lacks `support@sweeprvpn.com` / `/support` and `/refund` link if a customer prefers human help or forgot which email they used.
  3. **Lifecycle Messaging Alignment:** Must match `PRICING_BY_CURRENCY` (`server.mjs:416-424`) and `#250` JPY `minorDiv` fix (`protected-registry.json:210`). Also fix sibling hardcoded `£0.00` in `dashboard.html:697-698` and `server.mjs:8696`!
  4. **Involuntary Churn Prevention:** Proactive `invoice.upcoming` reminders + 30-day free pause option reduce surprise-charge disputes (`charge.dispute.created` at `5988`) and give users 7 days to check expiring cards before `invoice.payment_failed`.
- **`390px` Mobile Rendering:** Needs `multipart/alternative` HTML in `sendTransactionalAccountEmail` (`2346-2359`) with a clean summary table and `48px` `"Manage Subscription"` button.
- **Privacy / Legal / Compliance & Deliverability:**
  - Purely transactional billing notice (no promotional unsubscribe needed).
  - Properly includes `SWEEPR VPN Support (UK Sole Trader)` (`5962`).
  - Fix `onboarding@resend.dev` fallback (`2327`) and add `reply_to: 'support@sweeprvpn.com'`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Currency Formatting Logic (`server.mjs:5951-5953`)
- **Before (`L5951-5953`):**
  ```js
  const amountFormatted = obj.amount_due
    ? `${(Number(obj.amount_due) / 100).toFixed(2)} ${String(obj.currency || 'gbp').toUpperCase()}`
    : 'your locked-in plan rate';
  ```
- **Round 1 (Draft):** Look up `PRICING_BY_CURRENCY[currCode]` (or `ZERO_DECIMAL_CURRENCIES.has(currCode)` like `jpy`), use `formatAmount(Number(obj.amount_due), cfg)` (`¥14,999`, `£74.99`, `$95.99`), and compute `zeroPriceLabel = formatAmount(0, cfg)` (`£0.00`, `$0.00`, `¥0`).
- **Round 2 (Critique — Pillar A & B1–B10):** Handles not only all 7 supported currencies (`GBP, USD, EUR, CAD, AUD, CHF, JPY`) accurately, but also guards any Stripe fallback currency via `Intl.NumberFormat`!
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  ```js
  const currCode = String(obj.currency || 'gbp').trim().toLowerCase();
  const cfg = PRICING_BY_CURRENCY[currCode] || { currency: currCode, symbol: currCode.toUpperCase() + ' ', symbolPosition: 'prefix', zeroDecimal: new Set(['bif','clp','djf','gnf','jpy','kmf','krw','mga','pyg','rwf','ugx','vnd','vuv','xaf','xof','xpf']).has(currCode) };
  const amountFormatted = obj.amount_due != null ? `${formatAmount(Number(obj.amount_due), cfg)} (${currCode.toUpperCase()})` : 'your locked-in plan rate';
  const zeroPauseFormatted = formatAmount(0, cfg);
  ```

### Item 2: Subject & Body Copy (`server.mjs:5956-5963`)
- **Before (`L5956-5962`):**
  - Subject (`L5956`): `'SWEEPR VPN Upcoming Renewal Notice — Price-Lock Guarantee & 1-Click Manage Link'`
  - Body (`L5958-5962`): `"Hi there,\n\nFriendly heads-up from SWEEPR VPN: your subscription is scheduled to renew in ~7 days for ${amountFormatted} (covered by our No-Renewal-Hike Guarantee).\n\nNeed to pause for 30 days at £0.00, switch plans, or cancel auto-renewal in one click? Manage your subscription anytime with zero dark patterns:\nhttps://sweeprvpn.com/dashboard\n\nThank you for supporting independent, zero-log WireGuard privacy.\n— SWEEPR VPN Support (UK Sole Trader)"`
- **Round 1 (Draft):** Personalize `Hi ${targetAcc?.name || 'there'}`, compute exact UTC renewal date from `obj.next_payment_attempt || obj.period_end` if present, use localized `${amountFormatted}` and `${zeroPauseFormatted}`, add `/refund` + `support@sweeprvpn.com`, and shorten subject (`Upcoming SWEEPR VPN Renewal (${amountFormatted}) — Manage or Pause`).
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **B4 / B7**: Mention quick 6-digit email sign-in on `/dashboard` so users aren't surprised by OTP; keep the signature `"zero dark patterns"` and `"independent, zero-log WireGuard privacy"` voice (`Pillar A` authentic differentiator).
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Subject):**
    `` `Upcoming SWEEPR VPN Renewal (${amountFormatted}) — Price-Locked & Easy to Manage` ``
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Hi ${targetAcc?.name || 'there'},

    Reminder from SWEEPR VPN: your subscription is scheduled to renew ${renewalWhenText} for ${amountFormatted} (covered by our 0% No-Renewal-Hike Guarantee).

    Need to pause billing for 30 days (${zeroPauseFormatted}), switch plans, or cancel auto-renewal before then? Sign in with your 6-digit email code in your Customer Portal:
    https://sweeprvpn.com/dashboard

    Every renewal is also covered by our 14-day money-back guarantee (https://sweeprvpn.com/refund). Questions? Reply or contact https://sweeprvpn.com/support (support@sweeprvpn.com).

    Thank you for supporting independent, zero-log WireGuard privacy.
    — SWEEPR VPN Support (UK Sole Trader)
    ```
  - **Final Iterated Rewrite (HTML Spec):** `<!DOCTYPE html>` `560px` `<table>` card (`viewport` + `color-scheme: light dark`), clean 3-row summary box (`Amount: ${amountFormatted}`, `Renewal Date: ${renewalDateLabel}`, `Guarantee: 0% Price-Hike Lock`), primary `48px` button (`Manage, Pause, or Cancel in Portal → https://sweeprvpn.com/dashboard`), `/refund` + `/support` links, and `SWEEPR VPN Support (UK Sole Trader)` footer.

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:250]` — Directly aligns `server.mjs:5952` with `#250`'s JPY `minorDiv` zero-decimal fix (`protected-registry.json:210`) and `PRICING_BY_CURRENCY` (`server.mjs:416-424`).
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Preserves `SWEEPR VPN Support (UK Sole Trader)` canonical entity.

---

## 9. Actionable Fixes
1. **`[P0]` Fix JPY `/100` zero-decimal currency bug (`L5952`) & hardcoded `£0.00` (`L5960`) (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:5951-5963` (plus sibling hardcoded `£0.00` at `server.mjs:8696` and `website/dashboard.html:697-698`).
   - **Fix:** Use `PRICING_BY_CURRENCY[currCode]` + `formatAmount()` (`443-448`) with a full Stripe zero-decimal fallback list for `amountFormatted` and `zeroPauseFormatted`.
2. **`[P1]` Personalize `targetAcc?.name`, include exact renewal date + `/refund` + `support@sweeprvpn.com`, and send `multipart/alternative` HTML (`Effort: Med` | `Impact: High`):**
   - **Location:** `website/server.mjs:5954-5963` and `2315-2387`.
   - **Fix:** Render HTML billing summary card + `48px` CTA button and set `reply_to: 'support@sweeprvpn.com'`.
