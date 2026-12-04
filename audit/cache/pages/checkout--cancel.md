# Page Audit: `/checkout/cancel` (`checkout--cancel`)

## 1. Header Metadata
- **Slug:** `checkout--cancel`
- **URL Route:** `/checkout/cancel` (`https://sweeprvpn.com/checkout/cancel`, plus `?popup=1` -> `cond:checkout-cancel-popup`)
- **File Path:** `website/server.mjs:4061–4101` (`renderCheckoutSuccessPage(null, true, isPopup)`) and route handler `website/server.mjs:6209–6214` (also called at `6088, 6124`)
- **Category:** `pricing-checkout`
- **Overall Grade:** **D**
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D**
  - **Pillar B (Content Quality & UX Writing B1–B10):** **D**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **D**
- **Viewport Status (`1440 / 768 / 390`):**
  - `1440x900` / `768x1024` / `390x844` (both `/checkout/cancel` & `cond:checkout-cancel-popup` `/checkout/cancel?popup=1`): `HTTP 200`, `overflowPx: 0`, `bodyBgRgb: [2, 6, 23]` (`bg-slate-950`), `0` console errors, `0` failed requests, `minContrast: 6.96:1` (`0` contrast failures), `1` interactive element (`>=44px` `py-3` button at `4097`), `0` tables, `0` lazy images.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Fail:** Apart from `<title>Checkout Cancelled — SWEEPR VPN</title>` (`4068`), the entire rendered body (`4094–4098`: `"Checkout Cancelled / No charge was made to your account. You can return to the order page anytime. / Return to Order Page"`) contains **zero brand, product, or VPN-specific nouns**—any SaaS or e-commerce site could paste it verbatim.

### Proof of Work & Trust Gaps
- **Zero Recovery Assurance:** Gives no payment-method troubleshooting (e.g., PayPal popup blocked / 3D Secure timed out -> try Card, Apple Pay, or Google Pay), no `14-day money-back guarantee` reminder, and **no link to `/support`, `/pricing`, or `/tools/leak-test`** (free tool fallback for hesitant buyers!).
- **No Brand Identity:** Zero SWEEPR logo (`logo-mint-glass.svg` or `logo-emerald.svg`) inside the visible card (`4094–4098`).

### Mechanism Over Adjectives & AI Clichés
- Bare 3-line boilerplate text (`4095–4097`) with no diagnostic help or helpful recovery options.

### Cross-Page & Truth Inconsistencies
1. **Visual Polarity Break vs `/order`:** `/order` is light `#f8fafc` (`order.html:205`) and `/` / `/pricing` are Warm Mineral Paper (`#fbfaf7`), whereas `/checkout/cancel` renders stark dark `bg-slate-950` (`[2, 6, 23]`) + `bg-slate-900` (`4093–4094`) without `style.css`.
2. **Drops `?plan=` & `?error=payment_cancelled` Context (`4097`):** `<a href="/order">` drops the user's selected plan, currency, add-on query params, and doesn't append `?error=payment_cancelled` (which `order.html:2262–2264` specifically handles!). Note that `server.mjs:5421` routes non-popup Stripe cancels straight to `/order?error=payment_cancelled`, so anyone hitting `/checkout/cancel` directly (or whose popup fails to auto-close) hits this bare dead-end.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence & Line References |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Pass** | Immediately states `"Checkout Cancelled"` (`4095`) and `"No charge was made"` (`4096`). |
| **B2. Scannability** | **Pass** | Minimal 3-element card (`4095–4097`), easy to read at a glance. |
| **B3. Plain Language for Jargon** | **Pass** | Zero technical jargon (`4096`). |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Return to Order Page"` (`4097`) is passive/robotic (`ux-copy`: verb + specific outcome like `"Resume Checkout & Pick Another Payment Method"`). |
| **B5. User Outcomes Over Features** | **Fail** | Does not remind the visitor what they unlock (instant license key, 3 devices, 14-day refund) or offer a free Wi-Fi / leak diagnostic fallback. |
| **B6. Progressive Disclosure** | **Needs Work** | Hides *all* alternative recovery paths (`/support`, `/pricing`, free `/tools/leak-test`), leaving only a single button. |
| **B7. Helpful Microcopy at Friction** | **Fail** | Zero explanation of why cancellation happened (popup closed, 3DS cancelled, card check aborted) and zero alternative payment reassurance (`PayPal / Card / Apple Pay / Google Pay`). |
| **B8. Consistent Voice & Tone** | **Fail** | Dark `bg-slate-950` (`4093`) + robotic `"You can return to the order page anytime"` (`4096`) clashes with SWEEPR's Mineral Paper brand voice. |
| **B9. Conversational "You/Your"** | **Pass** | Uses `"your account"` / `"You can return"` (`4096`). |
| **B10. Eliminate Redundancy** | **Pass** | Concise (`4095–4097`), though missing critical recovery copy. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Visual Craft Assessment:** Clean centered layout with `6.96:1` minimum contrast and `0px` overflow across `390/768/1440`, **but** feels like an unbranded placeholder (`bg-slate-950` / `bg-slate-900` / `bg-emerald-500` rounded-full pill) disconnected from `/order` and `/pricing` (`#fbfaf7`). Zero logo, zero subtle status icon, zero footer.

### What to Delete / Cut
1. **Cut Stark `bg-slate-950` / `bg-slate-900` Shell (`4093–4094`):** Replace with Warm Mineral Paper (`#fbfaf7`) + `.rack-card` styling matching `/pricing` and `/order`.
2. **Cut Generic `"You can return to the order page anytime"` (`4096`):** Replace with specific payment-recovery microcopy + alternative options.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Verdict | Evidence & Line References |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Crisp contrast (`6.96:1`), **but** unbranded dark placeholder (`4093–4094`) looks jarring after light `/order`. |
| 2 | Perception | **Common Region** | **Pass** | Single centered card (`4094`). |
| 3 | Perception | **Law of Proximity** | **Pass** | Heading, reassurance copy, and CTA sit tightly grouped (`space-y-4`, `4094`). |
| 4 | Perception | **Law of Prägnanz** | **Pass** | Minimal geometry, easy to parse in 1 second. |
| 5 | Perception | **Law of Similarity** | **Fail** | Dark `bg-slate-950` (`4093`) and `bg-emerald-500` pill (`4097`) violate visual consistency with light `/order` and Mineral Paper `/pricing`. |
| 6 | Perception | **Law of Uniform Connectedness** | **Pass** | Bounded inside one card container (`4094`). |
| 7 | Perception | **Von Restorff Effect** | **Pass** | Emerald CTA (`4097`) is the sole focal action. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Only 1 CTA (`4097`)—no overload, though under-serves users needing `/support` or `/pricing`. |
| 9 | Memory/Decision | **Chunking** | **Pass** | 3 clean visual chunks (`4095, 4096, 4097`). |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Reassures `"No charge was made"` (`4096` — good loss-aversion relief), **but** fails to reinforce `14-day risk-free guarantee` or alternative payment ease. |
| 11 | Memory/Decision | **Cognitive Load** | **Pass** | Very low cognitive load. |
| 12 | Memory/Decision | **Flow** | **Needs Work** | Clicking `Return to Order Page` (`4097`) routes to bare `/order` without `?plan=` or `?error=payment_cancelled`, relying solely on `localStorage` draft. If `popup=1` fails `window.close()` (`4087`), user gets stuck with `Close Window` button (`4097`). |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Fail** | Does not remind user how close they are (`Your order draft is saved — 1 step left to activate`). |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Single primary button (`4097`). |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | Sudden switch from light `/order` to dark `bg-slate-950` (`4093`) with no SWEEPR logo makes users wonder if they left `sweeprvpn.com` or hit a third-party gateway error. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Well within working memory bounds. |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | Leaves hesitant or card-declined buyers on an unbranded dark dead-end with zero support or free diagnostic escape hatch (`/tools/leak-test`). |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | `"Checkout Cancelled"` and green button draw immediate focus. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Key reassurance (`"No charge was made"`) comes immediately under H1. |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | Does not preserve or display the plan/currency the user was attempting to buy (`href="/order"` `4097`). |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Needs Work** | Does not surface `"Your selected plan is still saved"` to draw completion. |
| 22 | System/Design | **Doherty Threshold** | **Pass** | Instant SSR HTML response (`200 OK`, 0 blocking scripts). |
| 23 | System/Design | **Fitts's Law** | **Pass** | Full-width `py-3` button (`4097`, `>=44px` height, `0` tap-target warnings in M2). |
| 24 | System/Design | **Jakob's Law** | **Needs Work** | Standard cancel card, **but** omits brand header, secondary `Support` / `Compare Plans` links, and troubleshooting hints expected on SaaS cancel screens. |
| 25 | System/Design | **Occam's Razor** | **Needs Work** | Over-stripped to the point of missing essential recovery context (`/support`, `/pricing`, `/tools/leak-test`). |
| 26 | System/Design | **Paradox of the Active User** | **Pass** | Single click returns to `/order` (`4097`). |
| 27 | System/Design | **Pareto Principle** | **Needs Work** | Misses the 20% recovery actions that rescue aborted checkouts (switching payment method from PayPal/3DS to Card/Apple Pay or trying free leak test). |
| 28 | System/Design | **Parkinson's Law** | **Pass** | Zero unnecessary fields. |
| 29 | System/Design | **Postel's Law** | **Needs Work** | `cond:checkout-cancel-popup` (`4075–4089`) smartly notifies opener via `postMessage`, `BroadcastChannel`, AND `localStorage`, **but** non-popup route (`6211`) omits passing query params (`?plan=`) back to `4097`. |
| 30 | System/Design | **Tesler's Law** | **Pass** | Automatically closes popup after `300ms` (`4087`) and notifies parent window (`4079–4086`). |
| 31 | Interaction | **Information Scent** | **Needs Work** | `"Return to Order Page"` (`4097`) doesn't clarify that saved details/plan are preserved or that other payment options are ready. |
| 32 | Interaction | **Visibility of System Status** | **Pass** | Explicitly confirms `"No charge was made"` (`4096`) and `"This window will close automatically"` when `isPopup` (`4096`). |
| 33 | Interaction | **Error Prevention** | **Needs Work** | If `window.close()` is blocked by browser popup policy in `cond:checkout-cancel-popup`, clicking `Close Window` (`4097`) `return false` fails silently instead of navigating to `/order`! |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Lowers friction slightly via popup auto-close, **but** gives hesitant buyers zero motivation (`14-day guarantee`, `try free Wi-Fi scanner`) or support path to recover. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:** **Stage 2 (Checkout Recovery / Abandonment Prevention)**.
  - **Time to Value (TTV):** Fast SSR load (`200 OK`), **but** drops `?plan=`/`?error=payment_cancelled` context (`4097`) and offers no quick switch to Card / Apple Pay / Google Pay or free `/tools/leak-test` (`Stage 1` re-entry).
  - **Self-Serve to Support Handoffs:** **Zero `/support` link** on `/checkout/cancel`—if a user's bank declined 3DS or PayPal errored repeatedly, they have no way to reach support from this screen.
  - **Lifecycle Messaging Alignment:** Misses reminding the user of the `14-day money-back guarantee` and `1-click cancellation` that `/pricing` and `/order` highlight.
  - **Involuntary Churn Prevention:** N/A (pre-activation).
- **Responsiveness (`1440 / 768 / 390`):** Clean `0px` overflow across all 3 breakpoints, `6.96:1` minimum contrast, `>=44px` single button (`4097`).
- **Privacy / Legal Irony Check:** Zero analytics/pixels on `/checkout/cancel` (`4063–4100`), `noindex, nofollow` (`4067, 6212`)—privacy-clean! However, `6211–6213` omits `Cache-Control: no-store`.
- **OS & Edge States:** `cond:checkout-cancel-popup` (`?popup=1`) handles `window.opener.postMessage`, `BroadcastChannel`, and `localStorage` (`4075–4089`) well, **except** if `window.close()` is blocked on the `Close Window` click (`4097`), `return false` prevents fallback navigation to `/order`.
- **CWV / SEO / OG / WCAG 2.2 AA:** Zero console errors, `noindex, nofollow` (`4067`), `>=6.96:1` contrast, `>=44px` button (`4097`). Missing `<footer>` / `<main>` landmark (`4094` uses bare `<div>`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Cancel Headline, Reassurance & Recovery CTAs (`website/server.mjs:4095–4097`)
- **Before (`4095–4097`):**
  > `4095`: `Checkout Cancelled`
  > `4096`: `No charge was made to your account. ${isPopup ? 'This window will close automatically.' : 'You can return to the order page anytime.'}`
  > `4097`: `${isPopup ? 'Close Window' : 'Return to Order Page'}`
- **Rounds (1–3):**
  - *Round 1 Draft:* Keep `"No charge was made"`, add payment-method troubleshooting + `14-day money-back` reminder, and provide primary `"Resume Checkout"` + secondary `"Compare Plans"` / `"Try Free Wi-Fi & Leak Tools"` / `"Contact Support"` links.
  - *Round 2 Critique (Pillar A + B4/B7/B8 + Peak-End Rule):* Current copy could belong to any store. Adding SWEEPR branding, explicit reassurance that saved form/plan details stay intact, and a low-friction free tool / support escape hatch turns a dead-end into a Stage 2 recovery loop.
  - *Round 3 Refine:* Concise Mineral Paper card copy, verb-first CTA, clear secondary exits.
- **Final Iterated Rewrite (Grade A):**
  > `4095`: `Payment Not Completed — No Charge Made`
  > `4096`: `${isPopup ? 'Your card or PayPal window closed before confirming. This tab will close automatically—return to checkout to switch payment methods (Card, Apple Pay, Google Pay, or PayPal).' : 'Your card or PayPal window closed before confirming—nothing was charged. Your selected plan stays saved if you want to try another payment method, backed by our 14-day money-back guarantee.'}`
  > `4097`: `${isPopup ? 'Close & Return to Checkout' : 'Resume Checkout (Try Card, PayPal or Wallet)'}`
  > *(Secondary links below button for non-popup)*: `Try Free IP & DNS Leak Test · Compare Plans · Contact Support`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250-cache-busters]` — `server.mjs:4072` dynamically uses `getStaticAssetVersion('tailwind.min.css')`, which is good practice, though adding `/style.css?v=${getStaticAssetVersion('style.css')}` is needed to unify Mineral Paper branding without breaking `#220` CSP rules.
- *(No `sitemap.xml` or protected SEO copy conflict; `/checkout/cancel` is `noindex, nofollow`.)*

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Preserve `?plan=` / `?addon=` / `?currency=` in `<a href="/order?error=payment_cancelled...">` (`website/server.mjs:4097`) and fix `cond:checkout-cancel-popup` fallback (`4097`) so if `window.close()` is blocked by browser popup rules, clicking the button navigates cleanly to `/order?error=payment_cancelled` instead of `return false` doing nothing.
2. **[P1 | Effort: Low | Impact: Medium]** Restyle `renderCheckoutSuccessPage(null, true, isPopup)` (`website/server.mjs:4093–4098`) from stark `bg-slate-950` / `bg-slate-900` into Mineral Paper (`#fbfaf7` + `.rack-card` + SWEEPR logo), add `<main>` semantic landmark, and add `Cache-Control: private, no-store` at `6211–6213`.
3. **[P2 | Effort: Low | Impact: Medium]** Add secondary recovery links (`/support`, `/pricing`, `/tools/leak-test`) and `14-day money-back` reassurance (`4096–4098`) so hesitant visitors don't bounce permanently.
