# Page Audit: `/order` (`order`)

## 1. Header Metadata
- **Slug:** `order`
- **URL Route:** `/order` (`https://sweeprvpn.com/order`)
- **File Path:** `website/order.html` (2,362 lines; static HTML + `website/pricing-config.js`, `website/nav.js`, `website/style.css`, plus `website/server.mjs:4613–4642` `sweepr_order_draft` redirect middleware)
- **Category:** `pricing-checkout`
- **Overall Grade:** **D**
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C+**
  - **Pillar B (Content Quality & UX Writing B1–B10):** **C**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **D**
- **Viewport Status (`1440 / 768 / 390`):**
  - `1440x900`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 1425`), `headerOverlap: 0`, `maxCharsPerLine: 70`, **P1 Cold-Load Stall:** synchronous `<script src="https://js.stripe.com/v3/"></script>` in `<head>` (`order.html:28`) stalled `readyState="loading"` (`document.body === null`) for **`9484ms`** before reaching `interactive` (`load_ms: 5157ms`, `TBT: 408ms`, `FCP/LCP: 460ms`, `CLS: 0`, `616 KB` across `13` reqs). `24` interactive targets (`12` `<44px`, `10` `<24px`, `#wifiRadarCheckbox` `20x20px` at `367`). `targetBlankNoRel: 3` (`656`).
  - `768x1024`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 753`), `headerOverlap: 0`, `24` interactive targets (`11` `<44px`, `9` `<24px`: `#termsConsent` `13x16px`, `#legalConsent` `16x16px`, policy/footer links `16px`).
  - `390x844`: `HTTP 200`, `overflowPx: 0` (`scrollWidth: 390`), `headerOverlap: 0`, `9` `<24px` targets, `13` `<44px` (`#termsConsent` `13x16px` `647`, `#legalConsent` `13.4x16px` `654`, policy/footer `16px` links). **Touch/A11y Fail:** CVV `.tooltip-wrapper` (`605–610`) uses non-focusable `14x14px` `<span>i</span>` (`visibility: hidden; opacity: 0` on tap/keyboard). **Stripe Elements (`sk_test` probe):** loads 3 iframes cleanly (`43px` height each, `0px` overflow). Mobile CWV: `12` reqs, `589.7 KB`, `FCP/LCP 476ms`, `TBT 13ms`, `load_ms 1396ms`. *Note:* `#submitBtnText` `1.01:1` contrast probe warning is an automated `.btn-async-grid` CSS artifact, not a real contrast defect.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Pass (with template tells):** Contextual banner personalization (`2300–2324`), the `WG-KERNEL / 3 DEVICES / ZERO-LOG` spec card (`296–306`), `"Espressif/Tuya"` microchip translation copy (`354`), and the 3-column miniature app UI inside `#discountModal` (`806–920`) are genuine SWEEPR assets.
- **Swap Failures / Template Tells:**
  - `236`: `"Keep Your Browsing Private in 1 Click, Stop Internet Slowdowns & Protect Every Device on Your Home Wi-Fi"` — generic VPN slogan.
  - `622, 1339`: `placeholder="John Doe"` — textbook mock/AI placeholder banned by `charles-unslop`.
  - `446–448`: `"BANK-GRADE SECURITY / 256-BIT SSL ENCRYPTED"` & `688` `"256-Bit Bank-Grade SSL"` — generic checkout cliché.
  - `734`: `"SPECIAL INTRODUCTORY OFFER"` / `785` `"CLAIM DISCOUNT"` inside `#141820` dark modal — boilerplate SaaS exit-popup copy.

### Proof of Work Gaps
- **Missing Pre-Purchase Trust Proof:** Checkout shows `"Instant License Key"` (`325`) and `"Instant Download"` (`691`), **but** gives zero explanation of *what* appears immediately after payment (license key + `/dashboard` WireGuard `.conf` & mobile QR code + `~723 KB` signed Windows binary) and omits `/warrant-canary` in `<footer>` (`707–712`).
- **Silent Lead Capture (`575, 2201–2236`):** `emailInputEl` captures the buyer's email to `/api/lead` on `blur`/`change` (`2208`) to power 1h–48h abandoned-cart recovery emails (`server.mjs:854–977`) with **zero disclosure** near `#email`.

### Mechanism Over Adjectives & AI Clichés
- `354` (`Translates cryptic microchips ('Espressif'/'Tuya') into real names`) is high-craft mechanism copy; conversely `236`, `317`, `446–448`, `688`, and `754` rely on `"1-Click"`, `"Bank-Grade"`, and `"Streaming Speed Booster"`.

### Cross-Page & Truth Inconsistencies (`protected-registry.json`)
1. **Hardcoded USD Inside GBP Checkout (`384`):** Wi-Fi add-on bump reads `"($20–$40 bill credit script)"` on a page whose default currency is `GBP £` (`429–430`).
2. **Feature Naming Drift (`374, 381, 401`):** Uses **`1-CLICK WIFIGUARD HOME & TV ADD-ON`** (`374`) and **`SWEEPR Wi-Fi Guard Home & Smart-TV Shield`** (`381, 401`), while JS (`1153, 1173, 1187`, `pricing-config.js:492`, and `server.mjs:4228`) uses **`SWEEPR Wi-Fi Radar & Smart-TV Shield`**.
3. **Static HTML vs Dynamic JS Savings Math Drift (`410, 413`):** Static HTML hardcodes `- £74.89` and `£149.88/year` before `selectOrderPlan('annual')` overwrites them (`1157–1158`).
4. **Add-On Scope Contradiction vs `/pricing`:** `/order` (`384`) accurately charges `+£14.99/yr` for `Doorbell Mode`, `Kids Bedtime Wi-Fi Pause`, `30-Day ISP Speed-Drop Refund Proof`, and `24/7 Smart-TV spy blocking`, whereas `pricing.html:369` claimed those same features were included in base `SWEEPR VPN Pro`.
5. **Aggressive `sweepr_order_draft` 302 Redirect Loop (`995, 1023`, `server.mjs:4613–4642`):** Once a user types *any* letter into `#email`, `#cardName`, or `#billingPostcode`, `sweepr_order_draft=1` is set for 30 minutes and `server.mjs` **302-redirects any visit** to `/`, `/pricing`, `/support`, or `/tools` back to `/order` (unless clicking the top-left logo `211` or using `?noredirect=1`). Directly violates `ci_quality_gate_invariants` item 10 (`0 sweepr-order-draft-redirect`).
6. **Annual-to-Monthly Bait-Switch Modal (`718–804, 1778–1832, 2343–2347`):** After 90s or exit-intent `>=15s`, `#discountModal` fires **even if the user is on the Annual (£74.99) or 6-Month (£48.99) plan** and clicking `"CLAIM DISCOUNT"` (`785`) forces `selectOrderPlan('monthly')` (`1830`), cutting Day-1 cash collected from `£74.99` to `£1.99` (`-> £12.49/mo = £149.88/yr`) and violating `AGENTS.md` Principle 3!
7. **Missing Currency Selector on `/order`:** Unlike `/pricing`, `/order` has **zero `#currencySelectorMount`** or visible currency control—users landing directly from `/download`, ads, or tools cannot switch currency without editing URL `?currency=` or returning to `/pricing` (which the `sweepr_order_draft` cookie blocks!).
8. **Dead `#billingAddress` Code (`965, 971, 984, 1013, 1018, 1894, 1964, 2109, 2133, 2173, 2249`):** Eleven JS lines still read/restore `#billingAddress`, which was deleted in `CHK-01` (`618`).
9. **Stale `?v=` Cache-Busters (`25–27`):** `style.css?v=a5eea768`, `pricing-config.js?v=d45fc2a8`, `nav.js?v=e9ff01fc`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence & Line References |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Pass** | Plan switcher (`259–269`), mobile accordion total (`272–285`), and Express Checkout (`460–501`) sit at the top. |
| **B2. Scannability** | **Needs Work** | Left summary (`290–451`) and right payment box (`455–697`) pack dense badges/rows, and `#termsConsentLabel` (`648–650`, `1235–1238`) is a 4-line fine-print paragraph. |
| **B3. Plain Language for Jargon** | **Needs Work** | `302` (`WG-KERNEL`), `354` (`Espressif`/`Tuya` backticks rendered literally in HTML!), `384` (`script`), and `588` (`js.stripe.com`) expose raw developer syntax/jargon. Notice backticks `` `Espressif`/`Tuya` `` at `354` render as literal backtick characters! |
| **B4. Action-Oriented Labels** | **Needs Work** | `668` `"PURCHASE SECURELY"` (all-caps generic) and `785` `"CLAIM DISCOUNT"` (obscures that it switches from Annual to Monthly `£1.99 -> £12.49/mo`). Better: `"Pay £74.99 & Get License Key"`. |
| **B5. User Outcomes Over Features** | **Pass** | Contextual banners (`2308–2322`) and add-on benefits (`342–355, 384`) speak to concrete user outcomes. |
| **B6. Progressive Disclosure** | **Needs Work** | Revolut/Amazon Pay tabs (`537–556`) hide card fields cleanly (`1346`), **but** clicking them changes the flow with no clear `"Pay by Card"` visual prompt if a mobile user misses the tab strip, and promo code (`634`) sits always-open above consent checkboxes. |
| **B7. Helpful Microcopy at Friction** | **Fail** | (1) Zero disclosure near `#email` (`575`) about lead-capture/cart-recovery emails; (2) CVV tooltip (`605–610`) is invisible on mobile tap/keyboard; (3) `#submitBtn` micro-trust (`681–695`) says `"Instant Download"` (`691`) instead of `"Instant License Key + QR / Router .conf on Next Screen"`; (4) no iOS pre-launch caveat. |
| **B8. Consistent Voice & Tone** | **Needs Work** | Mixes USD `$20–$40` (`384`) on GBP checkout, `WiFiGuard Home` (`374`) vs `Wi-Fi Guard Home` (`381`) vs `Wi-Fi Radar` (`1153`), `"John Doe"` (`622`), and dark `#141820` modal (`719`) vs light card. |
| **B9. Conversational "You/Your"** | **Pass** | Uses `"you/your"` throughout (`236, 568, 608, 1888`). |
| **B10. Eliminate Redundancy** | **Needs Work** | `14-Day Refund` & `256-Bit SSL` appear in the header (`222, 239`), left trust badges (`435–449`), submit trust strip (`683–688`), AND discount modal (`795–799`)—4 times on one screen. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Visual Craft & AI Tells:**
  - The 1-screen Express Checkout layout (`259–700`), mobile summary accordion (`272–285`), and Stripe Elements containers (`56–72`) are structurally well-organized.
  - **Jarring Clashes & Hacks:**
    1. **Dark Header (`#232931`, `208`) + Slate-50 (`#f8fafc`, `205`) + Dark Modal (`#141820`, `719`) + `.rack-card`:** `#f8fafc` drifts from the Mineral Paper (`#fbfaf7`) palette used across `/pricing` and `/`, while `#discountModal` drops a neon-emerald dark card (`719–804`) over a light checkout.
    2. **Google Pay CSS Crop Hack (`31–53`):** `transform: translate(-35px, -6px) !important` clips the Google Pay iframe to `94x32px` inside an `h-12` box—fragile if Google changes button padding.
    3. **Literal Backticks (`354`):** ``(`Espressif`/`Tuya`)`` renders raw markdown backticks in HTML.
    4. **All-Caps Button/Labels (`346, 357, 374, 439–447, 668, 734, 785`):** Excessive uppercase tracking (`PURCHASE SECURELY`, `CLAIM DISCOUNT`, `100% RISK-FREE`).

### What to Delete / Cut
1. **Remove `sweepr_order_draft` Global 302 Redirect (`995, 1023` + `server.mjs:4613–4642`):** Keep `localStorage` draft restoration (`994, 999`) so form data isn't lost, and **delete** the coercive `sweepr_order_draft=1` 302 redirect cookie.
2. **Cut or Gate `#discountModal` (`718–804, 1778–1832, 2343–2347`):** Never hijack `annual` or `six_month` buyers onto the `monthly` (`£1.99 -> £12.49/mo`) plan; restrict any intro offer modal strictly to `selectedPlan === 'monthly'` or delete the `90s` timer entirely.
3. **Delete Dead `#billingAddress` JS Code (`965, 971, 984, 1013, 1018, 1894, 1964, 2109, 2133, 2173, 2249`):** Dead DOM queries left over from `CHK-01`.
4. **Delete `"John Doe"` (`622, 1339`), Hardcoded `$20–$40` (`384`), Literal Backticks (`354`), and Redundant SSL/Refund Badge Clones (`435–449` vs `681–695`):** Keep one crisp micro-trust strip next to `#submitBtn`.
5. **Defer Synchronous `<script src="https://js.stripe.com/v3/">` (`28`):** Add `defer` (with ready-check in `DOMContentLoaded`) to eliminate the **`9484ms` render-blocking `<head>` stall**.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Verdict | Evidence & Line References |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Clean 2-column checkout cards (`290, 455`), **but** `9484ms` blank white screen on cold load (`28`) and sudden dark `#141820` modal (`719`) damage perceived reliability. |
| 2 | Perception | **Common Region** | **Pass** | Plan bar (`259`), order summary (`290`), itemized breakdown (`392`), and express/card box (`455`) are cleanly bounded. |
| 3 | Perception | **Law of Proximity** | **Pass** | Micro-trust strip (`681–695`) sits directly beneath `#submitBtn` (`663`) within `28px` (`CHK-09`); consent boxes (`645–659`) sit directly above submit. |
| 4 | Perception | **Law of Prägnanz** | **Needs Work** | Express row (`466`), `OR` (`504`), 3-tab logo switcher (`511`), email + card + postcode + promo + 2 checkboxes create dense visual clutter. |
| 5 | Perception | **Law of Similarity** | **Needs Work** | `#232931` header (`208`), `#f8fafc` body (`205`), `#141820` modal (`719`), and `WiFiGuard` / `Wi-Fi Guard` / `Wi-Fi Radar` drift break visual/brand unity. |
| 6 | Perception | **Law of Uniform Connectedness** | **Pass** | Segmented plan bar (`259`) and 3-tab payment strip (`511`) group mutually exclusive choices cleanly. |
| 7 | Perception | **Von Restorff Effect** | **Pass** | `btn-purchase` (`663`) and `Annual` tab (`260`) draw primary emerald focus. |
| 8 | Memory/Decision | **Choice Overload** | **Needs Work** | `3` plans + order bump + `6` payment methods (`PayPal`, `GPay`, `Apple Pay`, `Card`, `Revolut`, `Amazon`) + promo input + `discountModal` push decision complexity high. |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Left summary chunks nicely (`1..5`), **but** `#termsConsentLabel` (`648–650`, `1235–1238`) is an unchunked legal wall. |
| 10 | Memory/Decision | **Cognitive Bias** | **Fail** | `#discountModal` (`718–804`) exploits urgency/loss bias to **downsell Annual buyers (`£74.99`) into Monthly (`£1.99 -> £12.49/mo`, `£149.88/yr`)**—hurting both customer 12-month cost and Day-1 ROAS. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Users switching from `/pricing` cannot verify or change currency on `/order`; `Revolut`/`Amazon` hiding card fields (`1346`) + `CHK-05` `"Zero Escape Hatches"` increases anxiety. |
| 12 | Memory/Decision | **Flow** | **Fail** | Blocked for `9484ms` by `<head>` Stripe script (`28`); `sweepr_order_draft` (`995` + `server.mjs:4613–4642`) traps users in a 302 loop when navigating back to `/pricing` or `/support`. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Needs Work** | No visual step progress (`1. Plan -> 2. Payment -> 3. Instant License & QR`), though plan tabs + itemized total (`430`) reinforce progress. |
| 14 | Memory/Decision | **Hick's Law** | **Needs Work** | 6 payment methods + always-expanded promo field (`634`) + optional add-on bump slow time-to-pay. |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | Express wallets (`466`) appear **above** `#termsConsent`/`#legalConsent` (`646–659`), so clicking PayPal/GPay/Apple Pay immediately triggers a scroll-down validation error (`1557, 1841, 1879`)! |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | `3` plans (`259–269`), `2–3` express buttons (`466`), `3` payment tabs (`511`). |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | Cold-load stall (`9484ms`), PayPal/Express consent trap (`469` -> error `1879`), `sweepr_order_draft` 302 lock (`server.mjs:4638`), and broken `/checkout/success` (`server.mjs:4154`) ruin checkout ending. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | `totalTodayText` (`430`), `Annual — £6.25/mo (Save 50%)` (`260`), and green `#submitBtn` (`663`) anchor attention. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | `Annual` tab (`260`) sits first; Email (`578`) sits first in payment inputs; `#submitBtn` (`663`) anchors form bottom. |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | On mobile (`<1024px`), `#orderDetailsColumn` (`290`) is collapsed by default (`hidden lg:block`), hiding the add-on bump and itemized breakdown unless expanded (`273`). |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | `mobileAccordionTotal` (`281`) and `Total Today` (`430`) keep commitment visible. |
| 22 | System/Design | **Doherty Threshold** | **Fail** | **`9484ms` cold-load `<head>` stall** (`28`) and `5157ms` desktop `load_ms` (`TBT 408ms`) violate the 400ms threshold by >20x. |
| 23 | System/Design | **Fitts's Law** | **Fail** | `9` targets `<24px` at `390px` (`#termsConsent` `13x16px` `647`, `#legalConsent` `13.4x16px` `654`, policy/footer `16px` links `656, 708–711`, `#wifiRadarCheckbox` `20x20px` `367` at `1440px`, CVV `14x14px` `606`). |
| 24 | System/Design | **Jakob's Law** | **Fail** | `sweepr_order_draft` (`server.mjs:4613–4642`) hijacks standard browser navigation & Back/Home links, and Express buttons above consent checkboxes break expected top-down form order. |
| 25 | System/Design | **Occam's Razor** | **Needs Work** | Duplicated trust badges (`435–449` vs `681–695`), dead `#billingAddress` JS, and exposed Promo input (`634`) could be simplified (`"Have a promo code?"` toggle). |
| 26 | System/Design | **Paradox of the Active User** | **Pass** | Users can switch plans in 1 tap (`259–269`) or hit Express Checkout (`466`) immediately. |
| 27 | System/Design | **Pareto Principle** | **Needs Work** | `#discountModal` (`718`) undermines the 80% Annual cash-flow driver (`AGENTS.md` Principle 3). |
| 28 | System/Design | **Parkinson's Law** | **Pass** | 1-screen checkout eliminates multi-step account creation before payment. |
| 29 | System/Design | **Postel's Law** | **Needs Work** | Handles `?plan=` / `?addon=` aliases well (`2266–2296`), **but** silently captures email on `blur` (`2234`) and fails touch/keyboard users on CVV tooltip (`605–610`). |
| 30 | System/Design | **Tesler's Law** | **Pass** | Auto-calculates multi-currency totals, promo/intro pricing, and OS-aware Apple Pay visibility (`1290–1309`). |
| 31 | Interaction | **Information Scent** | **Needs Work** | `"PURCHASE SECURELY"` (`668`) omits total price (`£74.99`); `"Instant Download"` (`691`) omits that you get a license key + QR/router `.conf` on the next screen; `CHK-05` header hides `/pricing` & currency control. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Has `.btn-async-grid` spinner (`670–676`), **but** Stripe fallback box (`588`) shows amber warning (`Loading encrypted Stripe card field...`) during slow loads and CVV tooltip (`606`) shows nothing on tap. |
| 33 | Interaction | **Error Prevention** | **Fail** | (1) `3` `target="_blank"` legal links at `656` lack `rel="noopener"` (confirmed `targetBlankNoRel: 3`); (2) Express buttons (`469–498`) sit above unchecked consent boxes (`647, 654`), causing guaranteed validation errors on first click; (3) CVV tooltip (`605–610`) inaccessible on touch/keyboard. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Cold `9484ms` load stall, missing currency switcher, top-vs-bottom consent mismatch, and 302 redirect lock all increase friction (`Ability` drops). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:** Core **Stage 2 (Signup & Trial/Checkout)** funnel page (`begin_checkout`, `select_item`, `addon_toggled`, `generate_lead`, `add_payment_info` wired via `pricing-config.js:500–587`).
  - **Time to Value (TTV):** Severely degraded by `9484ms` `<head>` Stripe render block (`28`), Express-before-consent error loop (`466` vs `647`), and collapsed mobile summary hiding the Wi-Fi Radar add-on (`272–290`).
  - **Self-Serve to Support Handoffs:** Footer (`711`) links `/support`, **but** `server.mjs:4615–4642` intercepts `/support` with a `302 /order` redirect if `sweepr_order_draft=1` is set! Only `/terms`, `/privacy`, `/refund` with `referer.includes('/order')` are exempted (`4634–4636`).
  - **Lifecycle Messaging Alignment:** Captures `/api/lead` (`2208`) for `abandoned_checkout_recovery` (`server.mjs:854–977`) **without informing the user** near `#email` (`575`).
  - **Involuntary Churn Prevention:** Express wallets (`Apple Pay`, `Google Pay`, `PayPal`, `Stripe Link`) reduce card-expiry churn; `termsConsent` (`1238`) clearly states auto-renewal cycle.
- **Responsiveness (`1440 / 768 / 390`):** Zero horizontal page overflow (`0 / -15 / -15`); `70ch` max prose at `1440px`; `9` targets `<24px` at `390px` (`#termsConsent`, `#legalConsent`, footer/policy links); CVV tooltip (`605–610`) completely unusable on `390px` touch & keyboard.
- **Privacy / Legal Irony Check:**
  - **Major Irony:** A privacy VPN checkout page silently harvests email addresses on `blur` (`575, 2201–2235`) with zero notice, **and** sets a 30-minute `sweepr_order_draft=1` tracking cookie (`995`) that locks users inside `/order` via server-side `302` redirects (`server.mjs:4613–4642`).
  - `<footer>` (`713`) correctly uses `SWEEPR VPN (UK Sole Trader)`, **but** omits `/warrant-canary`.
  - `656` has **`3` `target="_blank"` links lacking `rel="noopener"`**.
- **OS & Edge States:** `applyGeoPaymentLayout()` (`1290–1311`) promotes Apple Pay on macOS/iOS (`isAppleDevice()`). Stripe fallback state (`588, 2164`) gracefully prompts users to allow `js.stripe.com` or use PayPal if script-blocked.
- **CWV / SEO / OG / WCAG 2.2 AA:**
  - **P1 CWV Fail:** `9484ms` cold-load `<head>` stall (`28`), `load_ms: 5157ms`, `TBT: 408ms` desktop.
  - SEO: `noindex, follow` (`9`), `title` `54ch`, `meta desc` `130ch`.
  - **WCAG 2.2 AA Fails:** `target="_blank"` missing `rel="noopener"` (`656`); `<span>i</span>` non-focusable CVV tooltip (`605–610`, fails SC 2.1.1 Keyboard & SC 1.4.13); `<label>` for Card Number / Expiry / CVV (`585, 597, 604`) lack `for`/`id` association; `9` tap targets `<24px` at `390px` (`647, 654, 656, 708–711`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Order Bump Naming, Currency Leak & Literal Backticks (`website/order.html:354, 374, 381, 384, 401`)
- **Before (`354, 374, 381, 384, 401`):**
  > `354`: `Translates cryptic microchips (\`Espressif\`/\`Tuya\`) into real names & spots hidden cameras`
  > `374`: `1-CLICK WIFIGUARD HOME & TV ADD-ON`
  > `381`: `Add “SWEEPR Wi-Fi Guard Home & Smart-TV Shield” — 24/7 Watchdog`
  > `384`: `Unlocks Doorbell Mode for Wi-Fi (instant intruder alerts), 1-Tap Kids Bedtime Wi-Fi Pause (PS5, Xbox, iPads), 30-Day ISP Speed-Drop Refund Proof ($20–$40 bill credit script), and 24/7 Smart-TV spy blocking.`
  > `401`: `SWEEPR Wi-Fi Guard Home & Smart-TV Shield Add-On`
- **Rounds (1–3):**
  - *Round 1 Draft:* Remove backticks in `354` (`<code>Espressif</code>`), unify add-on name to `SWEEPR Wi-Fi Radar & Smart-TV Shield`, and drop hardcoded USD `($20–$40 bill credit script)`.
  - *Round 2 Critique (Pillar A + B3/B8):* Canonical name in `pricing-config.js:8` and `server.mjs:4228` is `SWEEPR Wi-Fi Radar & Smart-TV Shield`. Mixing GBP `£14.99/yr` (`377`) with USD `$20–$40` (`384`) breaks currency trust.
  - *Round 3 Refine:* Clean HTML formatting, canonical naming, and currency-neutral ISP proof description (`65-domain ACR blocklist`).
- **Final Iterated Rewrite (Grade A):**
  > `354`: `Turns cryptic chip IDs (like Espressif or Tuya) into plain device names and flags unknown cameras`
  > `374`: `Optional Add-On: Wi-Fi Radar & TV Shield`
  > `381`: `Add SWEEPR Wi-Fi Radar & Smart-TV Shield`
  > `384`: `Adds instant unknown-device alerts (Doorbell Mode), 1-tap Kids Bedtime Wi-Fi pause (consoles & tablets), a 30-day ISP throttling evidence log, and 65-domain Smart-TV ACR blocking.`
  > `401`: `SWEEPR Wi-Fi Radar & Smart-TV Shield`

### Item 2: Placeholder `"John Doe"`, Silent Email Notice & Submit CTA (`website/order.html:575, 622, 668, 691`)
- **Before (`575, 622, 668, 691`):**
  > `575`: `Email Address (For instant license key)`
  > `622`: `placeholder="John Doe"`
  > `668`: `PURCHASE SECURELY`
  > `691`: `Instant Download`
- **Rounds (1–3):**
  - *Round 1 Draft:* Replace `John Doe` with `Alex Mercer` or `Full name as on card`; clarify receipt delivery at `575` and `691`.
  - *Round 2 Critique (Pillar A + B4/B7 + `charles-unslop`):* `charles-unslop` explicitly warns against `John Doe`, `Alex`, `Maya`, `Sarah`—use an authentic everyday placeholder like `Hannah Carter` or `Name on card`! Add honest lead-save notice at `575` (`We'll email your license key and a link to resume your cart if interrupted`) and dynamic total on `#submitBtn` (`Pay £74.99 & Get License Key`).
  - *Round 3 Refine:* Keep `#email` label concise with clear delivery/privacy expectation, authentic placeholder, and price+outcome submit label.
- **Final Iterated Rewrite (Grade A):**
  > `575`: `Email address <span class="font-normal text-gray-600">(Receives your instant key &amp; checkout backup link)</span>`
  > `622`: `placeholder="Hannah Carter"`
  > `668`: `Pay £74.99 &amp; Get License Key` (synced to `totalStr` in `selectOrderPlan()`)
  > `691`: `Instant License Key + QR / .conf Setup`

### Item 3: Downsell Modal (`website/order.html:734, 739, 785`) & CVV Helper (`605–610`)
- **Before (`605–610, 734, 739, 785`):**
  > `606–609`: `<span ...>i</span> <div class="tooltip-box">3 digits on the back of your card<br>(4 digits on front for AMEX)</div>`
  > `734`: `SPECIAL INTRODUCTORY OFFER`
  > `739`: `Get 1st Month of SWEEPR VPN for Just £1.99`
  > `785`: `CLAIM DISCOUNT`
- **Rounds (1–3):**
  - *Round 1 Draft:* Make CVV helper an accessible `<button type="button" aria-label="What is CVV?">` or inline helper text; rewrite modal to only offer 1st-month intro without bait-switching Annual buyers.
  - *Round 2 Critique (Pillar D Cognitive Bias + B4/B7):* Calling `"CLAIM DISCOUNT"` (`785`) while switching an Annual buyer (`£6.25/mo`) onto a Monthly plan (`£1.99` month 1 -> **`£12.49/mo`**) is deceptive unless the user is already on `monthly` or explicitly told `"Try 1st month for £1.99 (renews at £12.49/mo)"`.
  - *Round 3 Refine:* Gate modal to `selectedPlan === 'monthly'` (or present transparent 1-month trial comparison) with clear renewal-rate CTA.
- **Final Iterated Rewrite (Grade A):**
  > `606–609`: `<button type="button" aria-label="CVV help: 3 digits on back of card, 4 on front of Amex" ...>` + visible `<span class="text-[10px] text-gray-500">3 digits (4 Amex)</span>`
  > `734`: `1-Month Test Drive (Monthly Plan)`
  > `739`: `Try Month 1 for £1.99 before committing to a full year`
  > `785`: `Switch to £1.99 1st-Month Trial (Then £12.49/mo)`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: sweepr-order-draft-redirect]` — `order.html:995, 1023` & `server.mjs:4613–4642` enforce a 30-min `sweepr_order_draft=1` 302 redirect loop back to `/order`, directly violating `ci_quality_gate_invariants` item 10 (`0 sweepr-order-draft-redirect`) and trapping users trying to reach `/pricing` or `/support`.
- `[TRIBUNAL_CANDIDATE: #212-discount-modal-roas]` — `order.html:718–804, 1820–1832` downsell modal hijacks `annual` (`£74.99`) and `six_month` (`£48.99`) buyers into `monthly` (`£1.99`), undermining `AGENTS.md` Principle 3 Day-1 Cash-Flow Positive ROAS.
- `[TRIBUNAL_CANDIDATE: #250-wcag-and-rel-noopener]` — `order.html:656` (`3` `target="_blank"` links missing `rel="noopener"`), `605–610` non-focusable CVV tooltip, and `9` `<24px` targets (`647, 654, 708–711`) breach `#250` WCAG AA & tap-target gates.
- `[TRIBUNAL_CANDIDATE: #250-cache-busters]` — Stale `?v=` hashes (`25–27`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Add `defer` (or dynamic async loader) to `<script src="https://js.stripe.com/v3/">` (`website/order.html:28`) and wait for `window.Stripe` readiness in `DOMContentLoaded` (`2220`) to eliminate the **`9484ms` cold-load `<head>` stall**.
2. **[P1 | Effort: Low | Impact: High]** Remove the `sweepr_order_draft=1` 302 redirect middleware (`website/server.mjs:4613–4642` & `order.html:995, 1023`) while retaining `localStorage` draft restoration (`994, 999`) so users can freely visit `/pricing`, `/support`, and `/tools`.
3. **[P1 | Effort: Low | Impact: High]** Fix Annual-to-Monthly bait-switch in `#discountModal` (`website/order.html:1778–1832, 2343–2347`): suppress `showDiscountModal()` when `selectedPlan === 'annual' || selectedPlan === 'six_month'` (or show an Annual `14-day risk-free` reassurance instead of downgrading LTV).
4. **[P1 | Effort: Low | Impact: High]** Add `rel="noopener noreferrer"` to all `3` legal links at `website/order.html:656`, replace CVV `<span ...>i</span>` (`605–610`) with an accessible `<button type="button">` + touch-toggleable/inline `"3 digits (4 Amex)"` helper, and enlarge `#termsConsent` (`647`), `#legalConsent` (`654`), `#wifiRadarCheckbox` (`367`), and footer links (`708–711`) to `>=24x24px` / `min-h-[44px]`.
5. **[P1 | Effort: Med | Impact: High]** Move consent checkboxes (`645–659`) **above** or integrate Express Wallet consent flow so clicking PayPal/Google Pay/Apple Pay (`466–501`) doesn't fail validation at the bottom of the form; add a compact currency selector pill in the header/summary (`220` or `429`).
6. **[P2 | Effort: Low | Impact: Medium]** Delete dead `#billingAddress` JS references (`965, 971, 984, 1013, 1018, 1894, 1964, 2109, 2133, 2173, 2249`), fix literal backticks (`354`), replace `$20–$40` (`384`), unify `Wi-Fi Radar & Smart-TV Shield` naming (`374, 381, 401`), replace `"John Doe"` (`622, 1339`), add lead-capture disclosure at `575`, add `/warrant-canary` to footer (`707–712`), and update `?v=` hashes (`25–27`).
