# Page Audit: `/pricing` (`pricing`)

## 1. Header Metadata
- **Slug:** `pricing`
- **URL Route:** `/pricing` (`https://sweeprvpn.com/pricing`)
- **File Path:** `website/pricing.html` (1,005 lines; static HTML + `website/pricing-config.js`, `website/nav.js`, `website/style.css`)
- **Category:** `pricing-checkout`
- **Overall Grade:** **B-**
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **B**
  - **Pillar B (Content Quality & UX Writing B1–B10):** **B-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **B**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C+**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **B**
- **Viewport Status (`1440 / 768 / 390`):**
  - `1440x900`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 1425`), `headerOverlap: 0` (`navHeight: 73`, `mainPaddingTop: 112`), `maxCharsPerLine: 164` (`4` prose blocks `>75ch`, median `56ch`), `headingSkips: ["h1->h3"]`, real contrast failure `span.text-gray-300` `"|"` = `1.46:1` (`238,240,242`), `33` tap targets `<44px`, `23` `<24px`, `6` spacing collisions. Desktop CWV: `16` reqs, `389.5 KB`, `TTFB 3ms`, `FCP/LCP 368ms`, `CLS 0`, `TBT 0ms`.
  - `768x1024`: `HTTP 200`, `overflowPx: -15` (`scrollWidth: 753`), `headerOverlap: 0` (`navHeight: 77`, `mainPaddingTop: 112`), `maxCharsPerLine: 86` (`3` blocks `>75ch`), `headingSkips: ["h1->h3"]`, `span.text-gray-300` `"|"` = `1.46:1`, `26` tap targets `<44px`, `24` `<24px`, `4` collisions, `lazyUnloadedImageCount: 2`.
  - `390x844`: `HTTP 200`, `overflowPx: 0` (`scrollWidth: 390`), `headerOverlap: 0` (`navHeight: 77`, `mainPaddingTop: 96`), `maxCharsPerLine: 55`, `headingSkips: ["h1->h3"]`, `span.text-gray-300` `"|"` = `1.46:1`, **`22` non-prose interactive targets `<24px`**, `26` `<44px`, `5` spacing collisions (`input#pricingWifiAddonToggle` `16x16px` at `454`, hero/FAQ/footer inline links `16–16.5px` high), `2` tables (`#pricing-telemetry-proof` wraps `overflow-x-auto` at `695` without `.edge-scroll-mask`, while comparison table `617` uses `.edge-scroll-mask` and overflows `398px` in `340px`), `lazyUnloadedImageCount: 2`. Mobile CWV: `11` reqs, `237.2 KB`, `TTFB 2ms`, `FCP/LCP 172ms`, `CLS 0`, `TBT 0ms`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Pass (with leaks):** The instrumented rackmount telemetry bar (`232–248`: `8/8 POPS ONLINE`, `Client v2.6.0 (740,112 B / ~723 KB Win) • Probe Verified: 2026-11-25`, live `#pricingLiveIp`), the `Year-1 Rate` vs `Year-2+ Renewal (0% Hike)` ledger (`480–489`), the dated `2026-11-25T15:15:42Z` 8-POP probe table (`685–716`), and `Honest Limitations & Trade-Offs` (`727–729`) are unmistakably SWEEPR VPN—no competitor can paste them unchanged.
- **Swap Failures / Generic Phrases:**
  - `288` & `353`: `"Instant 1-Click Privacy: Fast, private browsing across 8 high-speed global locations with zero activity logs"` — generic commodity VPN phrasing.
  - `380`: `"Buy Now"` — zero product specificity.
  - `736`: `"Everything you need to know about SWEEPR VPN subscriptions and protection."` — generic FAQ boilerplate subtitle.
  - `764`: `"All transactions are handled directly by Stripe using industry-standard 256-bit SSL encryption."` — generic SaaS template phrase (`"industry-standard 256-bit SSL"`).

### Proof of Work Gaps
- **Present:** Real binary byte count (`740,112 B / ~723 KB Win`, `243, 407`), real desktop light/dark/Wi-Fi Radar & mobile WebP screenshots (`415, 423, 564, 572, 719`), dated 8-POP RTT & p99 probe table (`695–715`), explicit `10.64.0.1` ACR DNS sinkhole (`418, 653`), `65` ACR domains / `43` CDNs safelisted (`410, 426`), `fq_codel` AQM + `TCPMSS 1340` (`722`), and `Honest Limitations` (`728`).
- **Missing:**
  1. **Windows SHA-256 & Authenticode Verification:** Binary size (`740,112 B`) is shown at `243, 407`, but the verifiable SHA-256 checksum (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`) and Microsoft Authenticode signing status are absent pre-checkout.
  2. **Idle RAM Benchmark Gap:** `ORIGINAL_REQUEST.md` highlights lightweight RAM footprint vs Electron suites, yet `/pricing` cites only installer size (`~723 KB`) without a verified idle-RAM measurement or comparison for `v2.6.0` C# WinForms + WebView2.
  3. **Warrant Canary & Volatile `/run/sweepr` Proof:** `<footer>` (`780–794`) and FAQ (`764`) omit `/warrant-canary`; page never explains volatile `tmpfs` `/run/sweepr/peers.json` (8h TTL) to back `"zero activity logs"` (`288, 353`).
  4. **1st-Month Intro Offer Hidden in Main Cards:** `compareCardMonthly` (`540`) mentions `"(+ 1st-mo intro offer)"` without quoting the canonical `£1.99` ($2.99 / €2.99) 1st-month price or linking to `/order?plan=monthly&offer=intro`, though JSON-LD (`34`) publishes `Monthly Plan (£1.99 1st-Month Trial)`.

### Mechanism Over Adjectives
- Hero bullet `288` (`"Fast, private browsing... zero activity logs"`) and card bullet `357` (`"10 Gbps Encrypted Routing to Stop Internet Provider Slowdowns"`) hide the real mechanism (standard kernel WireGuard `ChaCha20-Poly1305 / X25519` over `UDP 51820` or `UDP 443`, `fq_codel` AQM, `tmpfs` `/run/sweepr` 8h peer state) until `#pricing-telemetry-proof` at line `722`.

### Opinionated POV & AI Clichés
- Strong anti-renewal-trap POV (`259, 480–489`). Minimal AI fluff, though `"All-in-One"` (`276`), `"industry-standard"` (`764`), `"Everything you need to know"` (`736`), and `"1-Tap Kids Bedtime Wi-Fi Pause, ISP Refund Proof & Smart-TV Shield"` (`369` — bundling unexpanded marketing features inside the base plan card!) blur boundaries between base tier and add-on.

### Cross-Page & Truth Inconsistencies (`protected-registry.json`)
1. **Product Feature Naming Drift:** Lines `365` and `643` advertise **`WiFiGuard Home™`** (`WiFiGuard Home™ Plain-English Device Scanner & Airbnb Camera Detector`), whereas `#billingControlBar` (`455`), `<dl>` (`772`), `pricing-config.js:8`, and `protected-registry.json` name the paid add-on **`SWEEPR Wi-Fi Radar & Smart-TV Shield`** (and the free scanner is simply `Home Wi-Fi Device Scanner`).
2. **Base Plan vs Paid Add-On Boundary Confusion:** Lines `280, 300, 365, 369` (and comparison table `643–655`) list `"Smart-TV Shield"`, `"1-Tap Kids Bedtime Wi-Fi Pause"`, `"ISP Refund Proof"`, and `"Unlimited + Doorbell Alerts"` as **included in SWEEPR VPN Pro** (`£74.99/yr`), contradicting the `+ £14.99/yr` `#pricingWifiAddonToggle` (`455–457`) and `order.html:381–384` where Doorbell Mode, Kids Bedtime Pause, 30-Day ISP Refund Proof, and 24/7 Smart-TV blocking require the paid add-on!
3. **JSON-LD `operatingSystem` Pre-Launch Omission (`34`):** Schema declares `"operatingSystem":"Windows 10, Windows 11, macOS, Linux, iOS, Android"` without noting native iOS App Store is pre-launch (while body copy `305, 576, 728` correctly qualifies iOS).
4. **Suite Bundle Currency Non-Reactivity (`583–612`):** Selecting USD/EUR/CAD/AUD/CHF/JPY in `#billingControlBar` updates the 3 VPN cards, hero card, and table CTA (`834–910`), but **leaves the Complete Security Suite banner permanently frozen in GBP** (`£164.97`, `£89.99`, `£74.99`, `£29.99`, `£59.99`, `£7.50/mo`, `£74.98/yr`).
5. **Stale `?v=` Cache-Busters (`37, 45–47`):** Loads `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), and `nav.js?v=e9ff01fc` (disk `91af9eb5`) under `server.mjs:9768-9769` `1-year immutable` cache headers.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence & Line References |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | **Needs Work** | Hero `<h1>` (`274–277`) and Annual card (`324–399`) sit above the fold, **but** the 7-currency switcher & add-on preview (`#billingControlBar` `440–459`) are pushed below `#pricing-ui-preview` (`404–430`), forcing non-UK visitors to read GBP `£74.99` before discovering USD/EUR/etc. |
| **B2. Scannability** | **Needs Work** | `1440px` M2 probe measured `4` prose blocks `>75ch` up to **`164ch`** — notably Suite paragraph (`591`, wall of parenthetical product descriptions) and `Honest Limitations` (`728`, 110+ word single paragraph). |
| **B3. Plain Language for Jargon** | **Needs Work** | `559` (`.conf`), `653` (`10.64.0.1`), `722` (`HTTP RTT`, `fq_codel AQM`, `TCPMSS 1340`), and `728` (`propagation RTT`, `iperf3`) appear without plain-English glosses for consumer buyers. |
| **B4. Action-Oriented Labels** | **Needs Work** | `380` `"Buy Now"` is generic; `181` `"Get SWEEPR VPN"` vs `220` `"Install Now"` vs `672` `"Free Download"` create inconsistent action labels. Better: `"Continue with Annual — £74.99/yr"`. |
| **B5. User Outcomes Over Features** | **Pass** | Left hero list (`284–301`) and subhead (`280`) translate WireGuard into stopping evening ISP slowdowns, spotting unknown Wi-Fi devices, and blocking Smart-TV tracking. |
| **B6. Progressive Disclosure** | **Needs Work** | Good progressive split between hero card and `#compare-plans`, but `591` dumps 3 separate apps + feature parentheses inline, and `728` packs 4 trade-offs + 7 links into one unbulleted amber box. |
| **B7. Helpful Microcopy at Friction** | **Needs Work** | Renewal & refund microcopy (`341, 480–489`) is strong, **but** omits router `.conf` / QR activation steps in FAQ `757`, omits SHA-256 / Authenticode reassurance, and doesn't explain how the optional `+£14.99/yr` add-on differs from the free 30s Wi-Fi scan. |
| **B8. Consistent Voice & Tone** | **Needs Work** | Trademark drift (`WiFiGuard Home™` `365, 643` vs `Wi-Fi Radar & Smart-TV Shield` `455, 772`), all-caps `"MOST POPULAR / BEST VALUE"` (`332`), and mixed `"Cancel in 1-Click"` / `"1-click"` casing (`318, 388, 743`). |
| **B9. Conversational "You/Your"** | **Pass** | Body copy consistently addresses `"you/your"` (`246, 280, 341, 743`), slipping only briefly into third-person in FAQ `764`. |
| **B10. Eliminate Redundancy** | **Needs Work** | Annual Plan (`£74.99/yr`, `£6.25/mo`, `Save 50%`, `14-day`, `Cancel in 1-click`, `3 devices`) is repeated across the **hero left column (`255–320`), hero right card (`324–399`), 3-way selector (`465–499`), comparison table footer (`675`), FAQ (`743`), and `<dl>` (`770–772`)** — 4 separate CTA decision zones. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

- **Data-Ink & Craft Assessment:** The Warm Mineral Paper (`#fbfaf7` / `rgb(251,250,247)`) aesthetic, `.rack-telemetry-bar` (`232–248`), `.rack-card` surfaces, `tabular-nums` alignment, and the Year-1 vs Year-2 renewal ledger (`480–489`) match `tailscale.com` / `linear.app` craft well. Desktop LCP (`368ms`) and mobile LCP (`172ms`) with `CLS: 0` are strong.
- **Visual & Polish Defects:**
  1. **Dark Banner Jarring Break (`583–613`):** The `#111315` Complete Security Suite banner introduces a sudden dark block with `bg-amber-400` pill and `text-gray-300` prose (`164ch` wide) right above the light comparison table, breaking visual rhythm.
  2. **Contrast Failure (`238, 240, 242`):** `span.text-gray-300` `"|"` pipes in `.rack-telemetry-bar` measure **`1.46:1`** against `#fefefc` (WCAG fail `<4.5:1`). (Note: `div.logo-box` `"S"` `1:1` is a CSS `font-size: 0; color: transparent` artifact from `style.css:615-630`.)
  3. **Heading Skip (`274 -> 329/330`):** `h1` jumps visually to `<h3 class="text-2xl font-bold">SWEEPR VPN Pro</h3>` (`330`) because `<h2 class="sr-only">` (`329`) is hidden.
  4. **Unmasked Table Container (`695`) & `16x16px` Checkbox (`454`):** `#pricing-telemetry-proof` uses `overflow-x-auto` instead of `.edge-scroll-mask` (which `viewport-inspection.json` flags as `withoutMaskCount: 1`), and `#pricingWifiAddonToggle` renders at `16x16px` (`<24px`).

### What to Delete / Cut
1. **Cut/Consolidate Hero Card Redundancy (`324–399` vs `462–553`):** Either move the 7-currency pills into the top of the hero card OR replace the duplicated standalone Annual hero card with an interactive 3-plan + currency selector above `#pricing-ui-preview` so users don't face 4 separate buying zones.
2. **Delete `WiFiGuard Home™` Legacy Brand (`365, 643`):** Replace with `Home Wi-Fi Device Scanner` (for free/included features) and `SWEEPR Wi-Fi Radar & Smart-TV Shield` (for paid add-on features) so base vs add-on scope is unambiguous.
3. **Cut Overstuffed Parentheses in Suite Banner (`591`):** Trim the `164ch` paragraph down to 2 scannable lines (`<=65ch` measure) and move individual app specs into the 3 checklist items (`594–596`), or demote the cross-sell banner below the comparison table.
4. **Cut Dual Hero Pill Stack (`332` `"MOST POPULAR / BEST VALUE"`):** Keep a single crisp pill (`"Best value · Save 50%"` in sentence case).
5. **Delete Inline `<script>` Bot-Check Workaround & Stale `?v=` Params (`263–272`, `37, 45–47`):** Move `#pricingLiveIp` hydration into `nav.js` and bump `?v=` hashes to `style.css=a9a7265c`, `pricing-config.js=aa3a77f1`, `nav.js=91af9eb5`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Verdict | Evidence & Line References |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Pass** | Clean Mineral Paper `.rack-card` layout (`325, 404, 685`) and crisp product captures (`415–423`) elevate perceived trust; minor break at dark `#111315` Suite banner (`583`). |
| 2 | Perception | **Common Region** | **Pass** | Distinct bordered `.rack-card` regions cleanly separate Hero (`325`), Billing Bar (`440`), Plan Cards (`465–551`), and Probe Proof (`685`). |
| 3 | Perception | **Law of Proximity** | **Needs Work** | Currency switcher (`440`) is separated from the Hero Annual Price (`337`) by the `300px+` `#pricing-ui-preview` screenshot block (`404–430`). |
| 4 | Perception | **Law of Prägnanz** | **Needs Work** | `4` separate pricing modules (Hero card, 3-way cards, Suite banner, Feature table CTA) compete instead of one clear pricing table. |
| 5 | Perception | **Law of Similarity** | **Needs Work** | `WiFiGuard Home™` (`365, 643`) vs `Wi-Fi Radar & Smart-TV Shield` (`455, 772`) and dark Suite card (`583`) break consistency. |
| 6 | Perception | **Law of Uniform Connectedness** | **Pass** | `.rack-bento-grid` (`480–489`) pairs `Year-1 Rate` and `Year-2+ Renewal` inside one connected grid; `.edge-scroll-mask` (`617`) frames the comparison table. |
| 7 | Perception | **Von Restorff Effect** | **Pass** | Annual card (`465`) stands out via `border-2 border-emerald-700`, `BEST VALUE` badge (`467`), and emerald `btn-go` CTA (`495`). |
| 8 | Memory/Decision | **Choice Overload** | **Needs Work** | Hero CTA (`380`), Google Play (`306`), 3 plan cards (`465–551`), Suite cross-sell (`583`), and Table CTAs (`672–675`) create 7+ competing actions. |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Hero & plan cards chunk well, **but** Suite prose (`591`, `164ch`) and `Honest Limitations` (`728`) are unchunked paragraphs. |
| 10 | Memory/Decision | **Cognitive Bias** | **Pass** | Uses anchor pricing (`£12.49` monthly decoy vs `£6.25/mo` annual, `Save 50%`) and transparency bias (`Year-2+ 0% Hike` ledger `480–489`). |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Visitors must mentally reconcile whether `WiFiGuard Home™` / `Smart-TV Shield` (`365, 369, 643`) is free in Pro (`£74.99`) or costs `+£14.99/yr` (`455`). |
| 12 | Memory/Decision | **Flow** | **Needs Work** | Non-GBP visitors see `£74.99` in Hero (`337`), scroll down through screenshots to find USD/EUR (`440`), then scroll back or use lower cards. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Clicking plan cards (`912`) or `#pricingWifiAddonToggle` (`823`) updates `/order?plan=...&addon=...` URLs and `#tableProCtaBtn` live. |
| 14 | Memory/Decision | **Hick's Law** | **Needs Work** | 7 currency buttons + add-on toggle + 3 plan cards + Suite bundle + Free vs Pro table increases decision time above fold/mid-page. |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | Hero card shows only Annual (`£74.99/yr`) without tabs, making first-time visitors think there is only one plan until clicking `#compare-plans` (`391`). |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Plan selector presents exactly `3` tiers (`Annual`, `6-Month`, `Monthly`) and `4` concise FAQ cards (`739–767`). |
| 17 | Memory/Decision | **Peak-End Rule** | **Needs Work** | Page ends on `<footer>` (`779`) missing `/warrant-canary` and after a dense `164ch` `Honest Limitations` wall (`728`). |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | `#pricingLiveIp` (`245`) in amber (`text-amber-800`) and `"0% RENEWAL HIKE"` (`239`) draw immediate eye focus to core differentiators. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | Annual (`Save 50%`) sits first (leftmost `465`) and in the top-right Hero card (`324`); key guarantees sit first in `<dl>` (`770`). |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | Switching currency at `443` doesn't update the hardcoded GBP amounts in the Suite banner (`603–607`) or `<dl>` bottom summary (`770–772`). |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Live `"Your IP is currently exposed"` (`245`) + `"All-in-One"` checklist prompt completion via checkout. |
| 22 | System/Design | **Doherty Threshold** | **Pass** | Desktop LCP `368ms`, Mobile LCP `172ms`, `TBT 0ms` on both (`viewport-inspection.json`); currency/plan DOM swaps execute synchronously in `<16ms`. |
| 23 | System/Design | **Fitts's Law** | **Fail** | M2 at `390px` found **`22` non-prose targets `<24px`** and **`26` `<44px`** (`5` spacing collisions): `#pricingWifiAddonToggle` (`16x16px`, `454`), hero comparison links (`16.5px` high, `344–345`), `#compare-plans` jump (`32px`, `391`), footer links (`16px`). |
| 24 | System/Design | **Jakob's Law** | **Pass** | Standard SaaS 3-column pricing grid (`462`), toggleable billing bar (`440`), and 2x2 FAQ grid (`739`). |
| 25 | System/Design | **Occam's Razor** | **Needs Work** | Duplicating Annual checkout card (`324`) AND Annual column (`465`) adds needless surface area. |
| 26 | System/Design | **Paradox of the Active User** | **Pass** | Users who skip marketing prose can click `Buy Now` (`380`) or jump straight to `/tools/isp-throttling-test` (`722`) / `/download` (`672`). |
| 27 | System/Design | **Pareto Principle** | **Pass** | 80% of Day-1 cash-flow conversion focus sits on the Annual (`£74.99`) plan + `0% renewal hike` ledger. |
| 28 | System/Design | **Parkinson's Law** | **Pass** | Pre-selecting `Annual` (`802, 958`) shortens plan selection time to 1 click. |
| 29 | System/Design | **Postel's Law** | **Pass** | `DOMContentLoaded` (`951–966`) gracefully accepts `?plan=six_month`, `6month`, `sixmonth`, `monthly`, `annual`, and `?addon=wifi_radar`. |
| 30 | System/Design | **Tesler's Law** | **Pass** | Multi-currency + add-on math complexity is handled automatically via `pricing-config.js` rather than making users calculate totals. |
| 31 | Interaction | **Information Scent** | **Needs Work** | `"Buy Now"` (`380`) lacks the plan/price on the button; Suite CTA (`608`) crosses domain to `sweeprdeepblock.com` without indicating an external site. |
| 32 | Interaction | **Visibility of System Status** | **Pass** | `selectComparePlan()` (`912`) highlights active card border (`border-2 border-emerald-700`) and updates `#tableProCtaBtn` (`900–909`) + currency pills (`805–813`). |
| 33 | Interaction | **Error Prevention** | **Pass** | `#pricingWifiAddonToggle` (`454`) is unchecked by default (`#212` compliant); `updatePricingAddonUI` has a safe GBP fallback (`835`) if external JS fails. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Motivation is high (`0% hike`, `50% off`), **but** Ability drops for international users until they scroll past screenshots to `#billingControlBar` (`440`) and for mobile users hitting `16px` links. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 (Discovery & Evaluation)** and **Stage 2 (Signup & Trial/Checkout)** (`view_pricing` GA4 event at `nav.js:141`).
  - **Time to Value (TTV):** Strong live IP check (`265–270`) and direct `/order?plan=...` deep-linking (`881`), slowed slightly by hidden currency switcher below screenshots (`440`) and omitted QR/router `.conf` explanation in FAQ `757`.
  - **Self-Serve to Support Handoffs:** Links to `/login` (`750`) and `/faq` (`764`), **but omits `/support`** in both the FAQ grid (`739–767`) and `<footer>` (`780–794`)!
  - **Lifecycle Messaging Alignment:** Mentions `1-Click` cancellation (`318, 743`) and `SWEEPR-VPN-XXXX-XXXX-XXXX` license key (`757`), aligning with CRM `activated` email, **but** fails to mention the `/dashboard` QR/router `.conf` setup (`checkout--success` & `24h_zero_handshake_rescue`) or the `£1.99` 1st-month intro offer terms clearly.
  - **Involuntary Churn Prevention:** Not applicable pre-purchase, though `0% renewal hike` (`487`) reduces voluntary Year-2 churn shock.
- **Responsiveness (`1440 / 768 / 390`):**
  - Zero horizontal page overflow (`0 / -15 / -15`).
  - `1440px`: `4` prose blocks `>75ch` (max **`164ch`** at `591, 728`).
  - `390px`: **`22` targets `<24px`** (`#pricingWifiAddonToggle` `16x16px`, hero links `16.5px`, footer links `16px`), `#pricing-telemetry-proof` table (`695`) uses `overflow-x-auto` without `.edge-scroll-mask`, and comparison table (`617`) overflows (`398px` in `340px`, masked).
- **Privacy / Legal Irony Check:**
  - Canonical entity `SWEEPR VPN (UK Sole Trader)` present in `<footer>` (`798`).
  - GA4 (`G-7D28EEMNXX`, `49–55`) is disclosed in `/privacy` and bot-gated in `nav.js:18–48`.
  - **Trust Gap:** `<footer>` (`780–794`) and body omit `/warrant-canary` and `/support`.
  - **Note on `sweepr_order_draft`:** Users who previously started `/order` and click back to `/pricing` are 302-redirected right back to `/order` by `server.mjs:4615–4642` unless `?noredirect=1` is passed.
- **OS & Edge States:** Line `305` and `576` explicitly clarify native iOS App Store is `pre-launch (NOT YET LIVE)` and Android APK is on Google Play (`306`). However, JSON-LD `operatingSystem` (`34`) lists `iOS` without qualification.
- **CWV / SEO / OG / WCAG 2.2 AA:**
  - CWV: Excellent (`FCP/LCP 368ms` desktop, `172ms` mobile, `CLS 0`, `TBT 0ms`).
  - SEO/OG: `title` `53ch` (`<=60`), `meta description` `156ch` (`<=160`), canonical + 4 `hreflang` tags + `x-default` (`10–15`), `og:image` `og-pricing.png` (`27`), `speculationrules` (`969–1003`).
  - **WCAG 2.2 AA Fails:** `span.text-gray-300` `"|"` = `1.46:1` (`238,240,242`); `h1->h3` heading skip (`274 -> 330`); `22` tap targets `<24x24px` at `390px` (WCAG 2.2 SC 2.5.8 fail on `16x16px` `#pricingWifiAddonToggle` and clustered links).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Card Feature Boundary & Trademark (`website/pricing.html:365, 369, 643`)
- **Before (`365, 369, 643`):**
  > `365`: `WiFiGuard Home™ Plain-English Device Scanner & Airbnb Camera Detector`
  > `369`: `1-Tap Kids Bedtime Wi-Fi Pause, ISP Refund Proof & Smart-TV Shield`
  > `643`: `WiFiGuard Home™ Plain-English Device & Airbnb Hidden Camera Scanner`
- **Rounds (1–3):**
  - *Round 1 Draft:* Rename to `Home Wi-Fi Device Scanner` for base features and clearly mark Doorbell Mode / Smart-TV Shield as optional add-on (`+£14.99/yr`).
  - *Round 2 Critique (Pillar A + B5/B8):* Base Pro plan (`£74.99/yr`) includes the 30s local Home Wi-Fi Device Scanner, while 24/7 Wi-Fi Radar & Smart-TV ACR Shield is the `+£14.99/yr` add-on (`455`). Mixing `WiFiGuard Home™` and claiming add-on features are included in Pro violates truth consistency (`protected-registry.json`).
  - *Round 3 Refine:* Split cleanly—keep base `Home Wi-Fi Device Scanner (local ARP/mDNS)` in Pro (`365`), and tag `Optional +£14.99/yr Add-On: SWEEPR Wi-Fi Radar & 65-Domain Smart-TV ACR Shield` (`369` & `643`).
- **Final Iterated Rewrite (Grade A):**
  > `365`: `30-Second Local Home Wi-Fi Scanner (Spots Unknown Devices & Cameras)`
  > `369`: `Optional Add-On: SWEEPR Wi-Fi Radar (Doorbell Alerts & Kids Pause) + 65-Domain Smart-TV ACR Shield`
  > `643`: `SWEEPR Wi-Fi Radar & Smart-TV Shield (Doorbell Alerts, Kids Pause & 65-Domain ACR DNS)` (Free Tier: `30s Local Scan`; Pro: `Optional +£14.99/yr Add-On`)

### Item 2: Hero Primary CTA Button (`website/pricing.html:380`)
- **Before (`380`):**
  > `Buy Now`
- **Rounds (1–3):**
  - *Round 1 Draft:* `Get SWEEPR VPN Pro Annual — £74.99/yr`
  - *Round 2 Critique (B4/B7/Information Scent):* `"Buy Now"` fails Competitor Swap Test and hides both price and what happens next; `Get SWEEPR VPN Pro Annual` is wordy on mobile.
  - *Round 3 Refine:* Verb + plan + locked price (`#heroOrderCtaBtn` already updates currency dynamically via JS `864–883`).
- **Final Iterated Rewrite (Grade A):**
  > `Start Annual Plan — £74.99/yr` (JS-synced to active currency + add-on state)

### Item 3: Activation & Security FAQ (`website/pricing.html:757, 764`)
- **Before (`757, 764`):**
  > `757`: `Right after checkout, download and launch SWEEPR VPN. Enter your SWEEPR-VPN-XXXX-XXXX-XXXX license key to unlock all Pro features immediately across up to 3 devices (desktop or mobile).`
  > `764`: `All transactions are handled directly by Stripe using industry-standard 256-bit SSL encryption. We never store your credit card information and never keep logs of what you browse. Read our full Technical FAQ for protocol and billing details.`
- **Rounds (1–3):**
  - *Round 1 Draft:* Add QR / `.conf` router setup and SHA-256 checksum to `757`, and link `/warrant-canary` + volatile `tmpfs` `/run/sweepr` in `764`.
  - *Round 2 Critique (Pillar A + B3/B7):* Must explicitly note Apple App Store iOS is pre-launch (uses Safari `.mobileconfig` or WireGuard `.conf` QR) per `#220/#240`, and replace `"industry-standard 256-bit SSL"` cliché with concrete proof.
  - *Round 3 Refine:* Concise, scannable, conversational `"you/your"` with verifiable artifacts.
- **Final Iterated Rewrite (Grade A):**
  > `757`: `Right after checkout, you receive your SWEEPR-VPN-XXXX-XXXX-XXXX license key on screen and by email. Paste it into the Authenticode-signed Windows (~723 KB, SHA-256 verified), macOS, or Google Play Android app—or scan a 1-tap QR code / download a WireGuard .conf file from your Customer Portal for routers, Linux, and iOS (native iOS App Store is pre-launch).`
  > `764`: `Payments are tokenized directly by Stripe (Apple Pay, Google Pay, PayPal, or card)—we never touch or store your card number. Tunnel sessions live only in volatile server RAM (/run/sweepr tmpfs, 8-hour TTL) with zero browsing logs. Inspect our live Warrant Canary and Technical FAQ for full node specs.`

### Item 4: Suite Bundle Prose Wall (`website/pricing.html:591`)
- **Before (`591`):**
  > `Combine all three flagship Sweepr privacy & performance engines under one unified license across up to 5 suite devices for Cleaner/DeepBlock (and 3 simultaneous VPN devices, plus unlimited whole-home router .conf): SWEEPR VPN Pro (WireGuard 10 Gbps + Home Wi-Fi Scanner) + SWEEPR DeepBlock Pro (YouTube MV3 Ad & Cookie Shield + Scam Store Detector + Total Tab & RAM Tamer) + Sweepr Desktop Cleaner Pro (PC & Mac Junk/RAM Optimizer).`
- **Rounds (1–3):**
  - *Round 1 Draft:* Shorten to 1 sentence explaining the 3-app bundle and device limits (`<=65ch` measure).
  - *Round 2 Critique (B2/B6/B10):* The bullet list directly below (`594–597`) already names all 3 apps and prices! Repeating them inside a `164ch` parenthetical block creates pure bloat.
  - *Round 3 Refine:* Cut duplicated app list from the paragraph; let lines `594–597` do the job.
- **Final Iterated Rewrite (Grade A):**
  > `Bundle all three Sweepr desktop and privacy tools under one license—covering 3 simultaneous VPN seats (plus unlimited router .conf) and up to 5 devices for DeepBlock and Cleaner.` (`max-w-[65ch]`)

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #220/#240-ios-prelaunch-jsonld]` — `pricing.html:34` JSON-LD `operatingSystem` lists `"iOS"` unqualified; updating to `"Windows 10, Windows 11, macOS, Linux, Android, iOS (Safari .mobileconfig / WireGuard .conf; App Store pre-launch)"` aligns schema with `#220/#240` without altering route URLs.
- `[TRIBUNAL_CANDIDATE: #250-wcag-tap-targets]` — `pricing.html:454` (`#pricingWifiAddonToggle` `16x16px`) and `344–345, 781–794` (`16px` links) breach `#250` `>=48x48px` tap-target mandate and WCAG 2.2 SC 2.5.8 (`>=24px`).
- `[TRIBUNAL_CANDIDATE: #250-cache-busters]` — `pricing.html:37,45–47` ship stale `?v=` hashes under `1-year immutable` headers (`style.css=a5eea768` vs disk `a9a7265c`, `nav.js=e9ff01fc` vs `91af9eb5`, `pricing-config.js=d45fc2a8` vs `aa3a77f1`).
- `[TRIBUNAL_CANDIDATE: #212-addon-truth]` — `pricing.html:365, 369, 643` imply paid `Wi-Fi Radar` features are included free in `SWEEPR VPN Pro`, conflicting with `#212` and `pricing-config.js` paid add-on model (`+£14.99/yr`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Move the 7-currency pill switcher (`website/pricing.html:441–450`) into the Hero pricing card (`website/pricing.html:335`) or sync a compact currency pill next to `"Official Full License"` (`328`) so international buyers don't see `£74.99` GBP with no switcher above the fold.
2. **[P1 | Effort: Low | Impact: High]** Fix `22` `<24px` tap targets at `390px` (`website/pricing.html:344–345, 391, 454, 781–794`): increase `#pricingWifiAddonToggle` (`454`) to `w-6 h-6` (`24x24px`) inside a `min-h-[48px]` row, add `min-h-[44px] inline-flex items-center` to hero/jump links (`344–345, 391`), and expand footer link padding (`py-2.5`).
3. **[P1 | Effort: Low | Impact: Medium]** Fix `1.46:1` contrast failure on `span.text-gray-300` `"|"` (`website/pricing.html:238, 240, 242`) -> change to `text-gray-500` (`>=4.5:1`), and fix `h1->h3` heading skip (`329–330`: change `<h3>` to `<h2>` and remove redundant `sr-only` `h2`).
4. **[P1 | Effort: Low | Impact: Medium]** Wrap `#pricing-telemetry-proof` table (`website/pricing.html:695`) in `.edge-scroll-mask` instead of bare `overflow-x-auto` to match line `617`.
5. **[P1 | Effort: Med | Impact: High]** Wire `[data-price]` reactive bindings (`website/pricing.html:587, 594–596, 603–607, 770, 772`) or currency-aware JS in `Sweepr Complete Security Suite` banner (`583–612`) and `<dl>` (`770, 772`) so switching to USD/EUR/CAD/AUD/CHF/JPY doesn't leave hardcoded GBP `£89.99`/`£164.97` behind.
6. **[P1 | Effort: Low | Impact: Medium]** Reconcile feature naming & tier truth (`website/pricing.html:365, 369, 643`): purge `"WiFiGuard Home™"`, separate free `30s Local Wi-Fi Scanner` from paid `+£14.99/yr` `SWEEPR Wi-Fi Radar & Smart-TV Shield`, and surface the `£1.99` 1st-Month Intro link in `compareCardMonthly` (`540`).
7. **[P2 | Effort: Low | Impact: Medium]** Constrain prose measure (`max-w-[65ch]`) on `591` and `728`, add `/warrant-canary` and `/support` to `<footer>` (`780–794`), add SHA-256 + Authenticode badge (`384`), and update `?v=` hashes (`37, 45–47`).
