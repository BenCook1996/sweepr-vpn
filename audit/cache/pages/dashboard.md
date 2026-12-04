# Page Audit: `dashboard` (`/dashboard`)

## 1. Header Metadata
- **Slug:** `dashboard`
- **URL Route:** `/dashboard`
- **File Path:** `website/dashboard.html` (830 lines; backed by `website/server.mjs:811-852, 6455-6932, 8215-8847, 9104-9270`)
- **Category:** `app-portal`
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **B-** | B: **C** | C: **C+** | D: **D** | E: **D**
- **Viewport Status (`1440/768/390`):** Unauthenticated `/dashboard` client-side redirects to `/login` (`website/dashboard.html:353-356`). Authenticated (`cond:dashboard-authenticated` in `viewport-inspection.json`): `200 OK` across `1440/768/390`, `0px` horizontal overflow (`-15px` scrollbar delta on `1440/768`, `0px` on `390`), `0` navOverlap, `0` consoleErrors, `0` real contrast failures (`div.logo-box` reports `ratio: 1` only from `font-size: 0; color: transparent` over `/logo-emerald.svg`). **Critical M2 Failures:** (1) `headingSkips: ["missing_h1"]` across all 3 viewports (no `<h1>` anywhere; starts at `<h2>` on line `99`); (2) `1` prose block hits `76ch` (`>75ch`) at `1440/768`; (3) **`6` non-prose targets `< 24×24px` and `10 < 44×44px` at `390×844`** (`logoutBtn` `51.3×20px`, `5` footer links `16px` tall, `a.flex.items-center` logo `40px`, `manageBillingBtn` `38px`, `cancelSubBtn` `34px`, `openPortalQrBtn` `42px` — plus dynamic `revokePortalDevice` `py-1` at `544`, `closePortalPairingQr` `✕ Close` at `191`, and modal `&times;` at `691`). Stale cache-buster: `style.css?v=a5eea768` (`14`, disk `a9a7265c`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:** Mixed. The telemetry bar (`WIREGUARD 10GBPS · 3-DEVICE SLOTS · ACR-SINKHOLE 10.64.0.1` at `website/dashboard.html:40-42`), 3-slot visual meter (`171-175`), 120s single-use SVG QR pairing (`188-204`), SmartScreen guidance (`230`), and explicit pre-launch iOS disclosure (`58, 233`) are authentically SWEEPR. However, the core subscription card (`"Your Subscription — Manage your SWEEPR VPN Pro access, activation key, and billing."` at `99-100`) swaps 1:1 with any generic SaaS dashboard.
- **Proof of Work Gaps:**
  - Linked device rows (`533-547`) show only `d.name`, `d.os`, and raw truncated `d.id`—no `last_seen` / `method` (`qr_portal`, `qr_desktop`) or WireGuard node `.conf` quick-export link per slot.
  - Missing visible **WireGuard router `.conf` generator** directly inside the portal (`zeroHandshakeRescueCard` links `/setup` at `69`, while `server.mjs:834` constructs `Router & NAS .conf Generator -> /tools/wireguard-config-generator` which isn't even rendered by `dashboard.html:367-375`!).
- **Mechanism Over Adjectives:** Good technical naming (`10Gbps WireGuard`, `ACR-SINKHOLE 10.64.0.1`, `SWEEPR-VPN-XXXX-XXXX-XXXX`), though `RTSP` / `ACR` lack plain-English explanations on the add-on card (`144-147`).
- **Opinionated POV:** Weakened by **policy-violating review gating** (`269-301`) and noisy multi-banner upsell stacking (`zeroHandshakeRescueCard` + `annualUpgradeBridgeCard` + `wifiRadarPortalCard` + `portalReferralCard` + `momentOfDelightReviewCard`).
- **AI Clichés Detected:** `"Moment-of-Delight"`, `"✓ Add-on Unlocked"`, `"Love It"` (`284`), and promotional banner stacking inside an authenticated utility portal.
- **Cross-Page / Truth Inconsistencies (`protected-registry.json` & runtime — CRITICAL):**
  1. **5-Star Review Gating & Paid Review Solicitation (`website/dashboard.html:277, 293, 786, 811` & `website/server.mjs:8417-8455`):** `momentOfDelightReviewCard` states `"5-star ratings unlock an instant +7 Bonus Days credit on your subscription"` (`277`). `server.mjs:8417` ONLY awards `7` bonus days if `rating === 5`, and `dashboard.html:811` + `server.mjs:8444` ONLY reveal Trustpilot (`uk.trustpilot.com/evaluate/sweeprvpn.com`), Google Play (`com.sweepr.vpn`), and AlternativeTo review links when `rating === 5`. This violates Trustpilot guidelines, Google Play Developer Policy, UK DMCC Act 2024 (fake/incentivized review bans), and FTC Endorsement Rules.
  2. **Hardcoded GBP (`£`) on Multi-Currency Portal (`website/dashboard.html:85-90, 697, 701-702` & `website/server.mjs:8696`):** `annualUpgradeBridgeCard` static fallback hardcodes `£6.25/mo`, `£12.49/mo`, `£74.99/yr`, `£14.99/yr`, and `cancelSaveModal` (`697-702`) + `/api/portal/save-offer` pause message (`server.mjs:8696`) hardcode `£0.00`, `£6.25/mo`, and `£74.99/year` even for USD/EUR/CAD/AUD/CHF/JPY subscribers (despite `server.mjs:844-846` and `8755-8764` using `buildLocalizedPricing(acc.country)` and `dashboard.html:492-499` hydrating `data.addon_pricing.wifi_radar`).
  3. **Broken iOS `.mobileconfig` Route vs. Copy Mismatch (`website/dashboard.html:65, 225` vs `website/server.mjs:4691, 9150`):** Both `zeroHandshakeRescueCard` (`65`) and the download card (`225`) label the button `"iOS Web App + DNS (.mobileconfig)"` but link to `/api/vpn/apple-mobileconfig` (`server.mjs:9150`), which generates a `com.wireguard.ios` WireGuard profile (and calls `callNodeAgent(node, 'POST', '/peers')`, returning raw **JSON** error `401/403/502` directly in the browser tab if nodes are unreachable or device limit is reached!), whereas the actual Safari Web App + Encrypted DNS `.mobileconfig` (`buildIosWebClipMobileconfig`) is served at `/download/SWEEPRVPN.mobileconfig` (`server.mjs:4716`).
  4. **Empty Device List Button Name Mismatch (`website/dashboard.html:549` vs `185`):** Empty state says `'Click "Link New Device via QR Code" above'` while button `#openPortalQrBtn` (`185`) is labeled `"Activate Separate Device via QR Code"`.
  5. **Paused Subscription Invisible (`website/server.mjs:8677` vs `8314-8362` & `dashboard.html:363, 480`):** `/api/portal/save-offer` (`pause_30d`) sets `acc.paused_until`, yet `/api/dashboard-data` omits `paused_until` from its JSON response and `dashboard.html` still displays `ACTIVE` (`480-481`).
  6. **Duplicate / Brittle Clipboard Helper (`website/dashboard.html:319-332`):** Defines `portalSpringCopy` targeting `.copy-label` without `textarea` fallback, whereas `nav.js` uses `.copy-btn-label`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Status | Line-Referenced Evidence |
|---|---|---|
| **B1. Front-load information (Inverted Pyramid & F-pattern)** | **Pass** | Subscription status, license key, and 0-device rescue banner sit at the top (`50-133`), followed by add-on, devices, and referral/review cards. |
| **B2. Scannability** | **Needs Work** | 7 stacked full-width/2-col cards with competing amber/emerald gradients (`136, 241`), dark rescue card (`50`), and multiple uppercase badges create visual clutter. |
| **B3. Plain everyday language for networking jargon** | **Needs Work** | Telemetry strip (`42`) displays `ACR-SINKHOLE 10.64.0.1` without context; `dashboard.html:58` stacks `.mobileconfig`, `.conf`, `GL.iNet` into one dense 37-word sentence. |
| **B4. Action-oriented labels** | **Needs Work** | Device unlink button says generic `"Remove"` (`544`) without naming the device or warning it disconnects the VPN; `"No thanks, cancel auto-renewal immediately"` (`711`) is wordy inside a modal footer. |
| **B5. User outcomes over features** | **Pass** | Add-on card (`146`) and annual bridge (`86`) state clear outcomes (`block Smart-TV screenshot tracking`, `Save 50%`, `No-Renewal-Hike Guarantee`). |
| **B6. Progressive disclosure** | **Needs Work** | QR drawer (`188-204`) and cancel save modal (`681-717`) use progressive disclosure well, **but** showing referral + 5-star review + Wi-Fi Radar + 4-OS downloads simultaneously at equal priority overwhelms new users. |
| **B7. Helpful microcopy at friction points** | **Fail** | (1) Zero confirmation before `revokePortalDevice()` (`544, 638`) immediately revokes a live WireGuard peer; (2) native `alert()` boxes (`650, 671, 730, 733, 751, 763`) disrupt flow; (3) `cancelSubBtn` (`106`) omits 14-day refund eligibility reminder (`refund.html`). |
| **B8. Consistent voice / context-adapted tone** | **Needs Work** | Shifts from crisp engineering telemetry (`40-42`) to pushy growth-hack review bribery (`277`: `"5-star ratings unlock an instant +7 Bonus Days"`). |
| **B9. Conversational "you/your" framing** | **Pass** | Consistently uses `"Your Subscription"`, `"Your account"`, `"Protect your devices"`. |
| **B10. Eliminate redundancy** | **Needs Work** | `zeroHandshakeRescueCard` (`61-72`), `Linked Devices` QR button (`178-186`), and `Need the app on another device?` (`212-235`) repeat QR pairing + iOS `.mobileconfig` + app download actions in 3 separate places; `#annualUpgradeBridgeCard` (`85-91`) duplicates `cancelSaveModal` (`700-703`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & AI Tells:**
  - `wifiRadarPortalCard` (`136`: `bg-gradient-to-br from-amber-50/70 via-white to-emerald-50/60`) and `portalReferralCard` (`241`: `bg-gradient-to-br from-emerald-50/90 to-teal-50/70`) use multi-stop decorative gradients—an AI/SaaS dashboard tell that clashes with the flat Warm Mineral Paper `.rack-card` surface system (`style.css:168-174`).
  - Emoji/glyph clutter: `✓` (`159, 430, 504, 625`), `✕` (`191`), `★` (`280-284, 786`) mixed with Lucide-style inline SVGs.
  - Missing `<h1>` (`viewport-inspection.json` `headingSkips: ["missing_h1"]`) breaks semantic hierarchy (`header` `<span>` at `29`, card `<h2>` at `99`, rescue `<h3>` at `57`).
  - `1` prose paragraph exceeds `75ch` (`76ch` max at `1440/768`).
  - Unstyled inline `style="background:..."` overrides on `.btn-go` download buttons (`219, 222, 225`) bypass `style.css` design tokens.

### What to Delete / Cut
1. **Delete 5-star-gated `+7 Bonus Days` review incentive & conditional external review link hiding (`website/dashboard.html:273, 277, 293, 786, 811` and `website/server.mjs:8417-8422, 8443-8453`)** — replace with neutral, non-incentivized 1–5 star feedback + unconditional Trustpilot/Google Play/AlternativeTo links (mandatory legal/policy compliance fix).
2. **Delete all `6` native `alert(...)` calls (`website/dashboard.html:650, 671, 730, 733, 751, 763`)** — replace with a single accessible inline `#portalToast` / status banner (`role="status"`).
3. **Delete decorative multi-stop gradients on `#wifiRadarPortalCard` (`136`) and `#portalReferralCard` (`241`)** — use clean `.rack-card` flat surface (`var(--surface)`) with 1 accent border/badge per card.
4. **Cut duplicate QR / iOS `.mobileconfig` buttons inside `#zeroHandshakeRescueCard` (`61-68`) or collapse `#annualUpgradeBridgeCard` into a concise single-line bar** when 0 devices are linked so the user focuses on activating Device #1 first without competing upsell banners.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Status | Line-Referenced Evidence |
|---|---|---|---|---|
| Perception & Grouping | 1 | **Aesthetic-Usability Effect** | **Needs Work** | Native `alert()` dialogs (`650-763`) and competing pastel gradients (`136, 241`) degrade perceived craft. |
| Perception & Grouping | 2 | **Common Region** | **Pass** | `.rack-card` cards cleanly bound Subscription, License Key, Add-On, Devices, Downloads, Referral, and Review modules. |
| Perception & Grouping | 3 | **Law of Proximity** | **Pass** | Related controls (e.g., `manageBillingBtn`, `cancelSubBtn`, `reactivateBtn` at `101-112`) sit inside cohesive flex groups. |
| Perception & Grouping | 4 | **Law of Prägnanz** | **Needs Work** | 7 cards + rescue banner + upgrade bridge + QR drawer + modal create high visual density above and below the fold. |
| Perception & Grouping | 5 | **Law of Similarity** | **Needs Work** | Download buttons (`216-226`) use 4 different inline hex colors; `manageBillingBtn` (`102`) and `cancelSubBtn` (`106`) have different padding/heights (`38px` vs `34px`). |
| Perception & Grouping | 6 | **Law of Uniform Connectedness** | **Pass** | `deviceSlotsVisualBar` (`171-175`) + `deviceCountBadge` (`169`) + `deviceList` (`206`) form a connected device-slot unit. |
| Perception & Grouping | 7 | **Von Restorff Effect** | **Needs Work** | Dark rescue card (`50`), bright green upgrade bridge (`78`), amber add-on card (`136`), and teal referral card (`241`) all scream for attention simultaneously, canceling each other out. |
| Memory & Decisions | 8 | **Choice Overload** | **Needs Work** | Authenticated users with 0 devices on monthly plans face 9+ competing CTAs at once (`Scan QR`, `iOS .mobileconfig`, `Router .conf`, `Upgrade Annual`, `Manage Billing`, `Cancel`, `Copy Key`, `Add Wi-Fi Radar`, `Activate QR`, 4 OS downloads, referral shares, 5-star rating). |
| Memory & Decisions | 9 | **Chunking** | **Pass** | 2-column grids (`164, 239`) and card headers chunk billing, devices, and growth loops logically. |
| Memory & Decisions | 10 | **Cognitive Bias** | **Fail** | Pre-selecting `5 ★ Love It` (`284`, `selectedPortalRating = 5` at `768`) + gating `+7 Bonus Days` and Trustpilot links exclusively on 5-star ratings (`277, 811`, `server.mjs:8417`) is dark-pattern review coercion. |
| Memory & Decisions | 11 | **Cognitive Load** | **Needs Work** | Mixed currencies (`£6.25/mo` vs USD account), mismatched button labels (`549` vs `185`), and 3 different QR/download paths elevate mental effort. |
| Memory & Decisions | 12 | **Flow** | **Needs Work** | `alert()` popups (`650-763`) freeze UI flow; clicking `iOS Web App + DNS (.mobileconfig)` (`65, 225`) can abruptly navigate to a raw JSON error page. |
| Memory & Decisions | 13 | **Goal-Gradient Effect** | **Pass** | `0 / 3 Devices` badge (`169`) + 3-segment visual bar (`171-175`) clearly visualizes slot completion. |
| Memory & Decisions | 14 | **Hick's Law** | **Needs Work** | Too many top-level CTAs on initial load slow down the primary job (activating a device or managing billing). |
| Memory & Decisions | 15 | **Mental Model** | **Fail** | Clicking `iOS Web App + DNS (.mobileconfig)` (`65, 225`) triggers `/api/vpn/apple-mobileconfig` (WireGuard `com.wireguard.ios` generator, NOT WebClip+DoH at `/download/SWEEPRVPN.mobileconfig`); `SWEEPR-VPN-PRO` placeholder (`126`) briefly flashes before `/api/dashboard-data` resolves; paused accounts still display `ACTIVE` (`480`). |
| Memory & Decisions | 16 | **Miller's Law** | **Needs Work** | Over 7 primary functional sections compete on one scrollable page without tabs or prioritization. |
| Memory & Decisions | 17 | **Peak-End Rule** | **Needs Work** | Cancellation modal (`687-714`) offers genuine 1-click transparency and 30-day pause, but hardcodes `£0.00` / `£6.25/mo` and confirms via ugly `alert()` (`730`). |
| Memory & Decisions | 18 | **Selective Attention** | **Needs Work** | Rescue card (`50`) uses dark `#111315` surface well, but competing colored cards below dilute focus. |
| Memory & Decisions | 19 | **Serial Position Effect** | **Pass** | Activation rescue and subscription overview sit first (`50-133`); optional referral/review sit last (`239-302`). |
| Memory & Decisions | 20 | **Working Memory** | **Pass** | Shows `userEmail` (`32`), `licenseKeyText` (`126`), and live QR countdown (`203`). |
| Memory & Decisions | 21 | **Zeigarnik Effect** | **Pass** | Empty 3-slot device meter + `zeroHandshakeRescueCard` (`50-75`) motivates completing first device link. |
| System & Design | 22 | **Doherty Threshold** | **Needs Work** | `/api/dashboard-data` waits on synchronous Stripe customer + subscription REST calls (`server.mjs:8260-8308`) behind plain `"Loading your account..."` text (`45`) with no skeleton; `cancelSubscription` (`738`) lacks loading indicator. |
| System & Design | 23 | **Fitts's Law** | **Fail** | `6` targets `< 24×24px` (`logoutBtn` `51.3×20px`, `5` footer links `16px` high) and `10 < 44×44px` (`a.flex.items-center` `40px`, `manageBillingBtn` `38px`, `cancelSubBtn` `34px`, `openPortalQrBtn` `42px`) on `390×844` (`viewport-inspection.json`), plus dynamic `Remove` (`544`), `✕ Close` (`191`), and modal `&times;` (`691`). |
| System & Design | 24 | **Jakob's Law** | **Pass** | Standard SaaS account dashboard layout (plan header, license key copy, device list, billing portal link). |
| System & Design | 25 | **Occam's Razor** | **Needs Work** | Duplicate copy function (`portalSpringCopy` `319`), 3 separate QR/iOS triggers, and unused `cancelSaveModal` currency hardcodes add unnecessary surface area. |
| System & Design | 26 | **Paradox of the Active User** | **Pass** | Users immediately reach `"Copy Key"` (`127`), `"Activate Separate Device via QR Code"` (`180`), and 4 direct download buttons (`216-226`). |
| System & Design | 27 | **Pareto Principle** | **Pass** | Top half covers 80% of portal visits (billing, license key, device activation). |
| System & Design | 28 | **Parkinson's Law** | **Pass** | Single `max-w-4xl` (`37`) container keeps cards readable, except `76ch` prose block in `wifiRadarPortalCard` (`145-147`). |
| System & Design | 29 | **Postel's Law** | **Needs Work** | `portalSpringCopy` (`319-321`) fails silently without fallback if `navigator.clipboard` is unavailable in restricted webviews. |
| System & Design | 30 | **Tesler's Law** | **Pass** | 120s QR polling (`618-632`) and 1-click Stripe add-on proration (`server.mjs:8494-8532`) hide complex WireGuard/Stripe orchestration. |
| Interaction & Friction | 31 | **Information Scent** | **Needs Work** | `"iOS Web App + DNS (.mobileconfig)"` (`65, 225`) misleads users about what `/api/vpn/apple-mobileconfig` actually downloads; `"Manage Billing & Payments"` (`104`) doesn't mention Stripe invoice/card updates. |
| Interaction & Friction | 32 | **Visibility of System Status** | **Fail** | (1) `paused_until` (`server.mjs:8677`) is omitted from `/api/dashboard-data` (`8314-8359`), so paused accounts appear `ACTIVE` (`480`); (2) `revokePortalDevice` (`638`) and `confirmCancelImmediately` (`738`) show zero loading/progress feedback; (3) `SWEEPR-VPN-PRO` placeholder (`126`) flashes before load. |
| Interaction & Friction | 33 | **Error Prevention** | **Fail** | `revokePortalDevice(d.id)` (`544, 638`) revokes a live WireGuard device key **immediately on a single click with zero confirmation**, disconnecting active devices instantly; `cancelSaveModal` (`697-702`) shows wrong currency (`£`) to international users before billing changes apply. |
| Interaction & Friction | 34 | **Fogg Behavior Model** | **Pass** | High motivation + 1-click QR / Copy / Upgrade triggers drive action, though review gating (`277`) damages trust. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Spans **Stages 3–6** (Onboarding & Activation via rescue banner + QR pairing, Habit & Adoption via 3-device slot management, Retention & Renewal via 1-click cancel/pause/annual-lock save modal, Expansion & Advocacy via Wi-Fi Radar add-on + Give 30/Get 30 referral + review card).
- **4 Core SaaS Concepts:**
  - *Time to Value:* `zeroHandshakeRescueCard` (`50-75`) smartly targets 0-device users, but duplicates `Linked Devices` QR drawer (`188`) and omits the Windows `.exe` / SmartScreen cue right at the top when desktop users have 0 devices.
  - *Self-Serve to Support Handoffs:* `cancelSaveModal` (`704-707`) links `/support` for MTU/GL.iNet/Smart-TV help, and ratings `<= 4` auto-create a CRM support ticket (`server.mjs:8424-8430`). Missing: direct link to `/tools/wireguard-config-generator` or `/setup` inside `Linked Devices` (`server.mjs:834` constructs it, `dashboard.html` ignores it).
  - *Lifecycle Messaging Alignment:* **Broken** for international customers—email sweeps (`server.mjs:877, 899`) and checkout use localized USD/EUR/CAD/AUD/CHF/JPY pricing, whereas `dashboard.html:85-90, 697-702` and `server.mjs:8696` revert to hardcoded GBP (`£`).
  - *Involuntary Churn Prevention:* `manageBillingBtn` (`102`) routes to Stripe Customer Portal (`server.mjs:8833`) for card updates, and `pause_30d` (`server.mjs:8667`) prevents full churn. However, non-Stripe (Google Play) users see no Play Store billing management note (since `has_stripe` simply hides `manageBillingBtn` at `447`, leaving `cancelSubBtn` visible at `463` even when `stripe_subscription_id` is absent!).
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow across all 3 viewports (`viewport-inspection.json`). `1` prose block hits `76ch` at `1440/768`. `6` targets `< 24px` and `10 < 44px` on `390px`.
- **Privacy / Legal Irony Check:**
  - **Policy / Legal Violation (`5-star` review gating):** `dashboard.html:277, 811` + `server.mjs:8417-8455` gate `+7 Bonus Days` and public Trustpilot/Play Store links exclusively on `rating === 5`. Violates Trustpilot Terms, Google Play Policy, UK DMCC Act 2024, and FTC rules.
  - **GA4 on Authenticated Portal (`dashboard.html:16-22`):** Loads `gtag.js` (`G-7D28EEMNXX`) inside a logged-in customer account portal (`noindex, nofollow`).
  - **Entity Alignment:** Footer (`315`) correctly states `© 2026 SWEEPR VPN (UK Sole Trader). All rights reserved.`
- **OS / Desktop Edge States:** Good SmartScreen (`230`) and iOS pre-launch (`58, 233`) disclosures; **broken** `/api/vpn/apple-mobileconfig` link (`65, 225`) risks exposing raw JSON errors (`server.mjs:9184, 9187, 9270`).
- **CWV / SEO / OG / WCAG 2.2 AA:**
  - Correctly sets `<meta name="robots" content="noindex, nofollow">` (`8`).
  - **WCAG 2.2 AA Failures:**
    - `1.3.1 / 2.4.6`: `missing_h1` (`99` starts with `<h2>`); `<input id="portalReferralLinkInput">` (`255`) and `<textarea id="portalReviewCommentInput">` (`287`) lack `<label>` or `aria-label`.
    - `2.5.8` (Target Size `>= 24px`): `logoutBtn` (`20px` high, `33`), `5` footer links (`16px` high, `309-313`), plus dynamic `closePortalPairingQr` (`191`), `cancelSaveModal` `&times;` (`691`), and `revokePortalDevice` (`544`).
    - `3.3.4` (Error Prevention): 1-click irreversible `revokePortalDevice` (`544, 638`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: 5-Star Gated Review Card (`website/dashboard.html:273, 275, 277, 293, 786`)
- **Before (`website/dashboard.html:273, 275, 277, 293`):** `"+7 Bonus Days Free"` / `"How is your SWEEPR VPN speed & setup experience?"` / `"Tap a star rating below. 5-star ratings unlock an instant +7 Bonus Days credit on your subscription and help independent privacy buyers find us!"` / `"Submit Rating & Claim +7 Bonus Days"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Rate Your Experience"` / `"Tell us how SWEEPR VPN is running on your devices. All honest ratings help our engineering team improve."` / `"Submit Feedback"`
  - *Round 2 (Critique — Policy Compliance + Pillar A + B7/B8):* Eliminates illegal 5-star bribery. If a bonus is ever kept, it must be unconditional for *any* honest feedback (`1–5` stars), OR removed completely while making Trustpilot/Play Store links visible for everyone (`1–5` stars). Removing the bonus entirely is cleanest for Trustpilot/DMCC/FTC compliance.
  - *Round 3 (Refine):* Keep engineering-led voice (`uk.trustpilot.com` + direct engineering ticket for issues) and remove pre-selected `5 ★` bias.
- **Final Iterated Rewrite:** Badge: `"Engineering Feedback"` · Heading: `"How is SWEEPR VPN performing for you?"` · Body: `"Select 1–5 stars below. Ratings of 4 stars or under open a direct note to our engineering team; you can also leave an honest public review on Trustpilot or Google Play anytime."` · CTA: `"Send Feedback"`

### Item 2: Hardcoded GBP Upgrade Bridge & Pause Modal (`website/dashboard.html:85-86, 697-702`)
- **Before (`website/dashboard.html:85-86, 697-702`):** `"Lock In £6.25/mo Forever + Free Smart-TV ACR Shield"` / `"Upgrade from Monthly (£12.49/mo) to the Annual Price-Lock Plan (£74.99/yr — Save 50%)..."` / `"Pause Subscription — 30 Days at £0.00"` / `"Switch to Annual — £6.25/mo (Save 50%)"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Lock In 50% Off Annual Price-Lock + Free Year-1 Smart-TV Shield"` / `"Pause Subscription — 30 Days Free"` / `"Switch to Annual Plan (Save 50%)"`
  - *Round 2 (Critique — Cross-Page Consistency + B7):* Static HTML fallback must be currency-neutral until `load()` injects `data.annual_upgrade_bridge` / `data.localized_pricing` so USD/EUR/JPY users never see `£`. Also note `30 days with zero charge` clearly.
  - *Round 3 (Refine):* Hydrate dynamic strings from `/api/dashboard-data` (`localizedPricing`) and keep currency-neutral HTML defaults.
- **Final Iterated Rewrite:** HTML Default: `"Lock In 50% Off Annual Price-Lock + Free Smart-TV Shield"` / `"Switch from Monthly to Annual in 1 click—same flat renewal price forever, plus Year 1 of Wi-Fi Radar & Smart-TV Shield included."` · Pause Option: `"Pause Subscription — 30 Days (Zero Charge)"`

### Item 3: Empty Device List Button Mismatch (`website/dashboard.html:549`)
- **Before (`website/dashboard.html:549`):** `'No devices linked yet. Click "Link New Device via QR Code" above or paste your license key in the SWEEPR VPN app.'`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `'No devices linked yet. Click "Activate Separate Device via QR Code" above or paste your license key inside the app.'`
  - *Round 2 (Critique — B4, B7, Mental Model):* Matches `#openPortalQrBtn` (`185`), and should also clarify the 3-slot limit + unlimited router `.conf` alternative.
  - *Round 3 (Refine):* Concise, scannable, exact button match.
- **Final Iterated Rewrite:** `'0 of 3 device slots used. Click "Activate Separate Device via QR Code" above, or paste your license key inside the SWEEPR VPN app.'`

### Item 4: Rescue Subheadline & iOS Profile Button (`website/dashboard.html:58, 65, 225`)
- **Before (`website/dashboard.html:58, 65`):** `"Scan an instant QR code on Android or WireGuard iOS, install a Safari Web App + Encrypted DNS .mobileconfig profile on iPhone/iPad (native iOS App Store client pre-launch), or generate a native .conf for GL.iNet & routers."` / `"iOS Web App + DNS (.mobileconfig)"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Activate in 15 seconds: scan a QR code on Android, download a WireGuard iOS .mobileconfig profile (native App Store client pre-launch), or export a router .conf."`
  - *Round 2 (Critique — B3, B6, Mental Model):* Separates `/api/vpn/apple-mobileconfig` (`WireGuard iOS .mobileconfig`) from `/download/SWEEPRVPN.mobileconfig` (`Safari Web App + DoH DNS`) so button label matches payload!
  - *Round 3 (Refine):* Clear 3-option parallel structure under 30 words.
- **Final Iterated Rewrite:** Subheadline: `"Activate in 15 seconds: scan a mobile QR code, download an iOS WireGuard profile (native App Store app pre-launch), or export a router .conf."` · Button (`/api/vpn/apple-mobileconfig`): `"Download iOS WireGuard (.mobileconfig)"`

### Item 5: Destructive Device Unlink Button (`website/dashboard.html:544`)
- **Before (`website/dashboard.html:544`):** `"Remove"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Unlink Device"`
  - *Round 2 (Critique — B4, Error Prevention):* Better verb (`Unlink` > `Remove`), needs inline confirmation (`"Confirm Unlink?"`) + `aria-label="Unlink <device name>"`.
  - *Round 3 (Refine):* Keep button compact + add inline confirm prompt.
- **Final Iterated Rewrite:** Button: `"Unlink"` (`aria-label="Unlink <device name>"`) -> Inline confirm state: `"Disconnect & Unlink?"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #220/#240-GA4]` Removing GA4 `gtag.js` (`website/dashboard.html:16-22`) from the authenticated customer portal aligns with privacy-first expectations (`noindex, nofollow`) but affects portal conversion tracking (`upgrade_annual_lock`, `wifi_radar` add-on clicks) disclosed in `privacy.html`.
- `[TRIBUNAL_CANDIDATE: #240-TRUSTPILOT]` Removing the 5-star-only `+7 Bonus Days` gate (`website/dashboard.html:277, 811` & `server.mjs:8417`) modifies CRM Automation 8 (`Moment-of-Delight Review Velocity`); must be approved because `protected-registry.json` (`#240`) explicitly notes Trustpilot (`uk.trustpilot.com/review/sweeprvpn.com`) and Google Play (`com.sweepr.vpn`) compliance, both of which prohibit review-gating and paid 5-star incentives.
- `[TRIBUNAL_CANDIDATE: #250-WCAG]` Fixing `missing_h1`, `<label>` gaps, and `10` `<44px` / `6` `<24px` tap targets enforces `#250` WCAG AA compliance.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Eliminate 5-star review gating & `+7 Bonus Days` bribe** (`website/dashboard.html:268-301, 768-825` and `website/server.mjs:8417-8455`): remove conditional 5-star reward and reveal Trustpilot/Google Play/AlternativeTo links for all ratings `1–5` (keep optional comment box open for feedback).
2. **[P0 | Effort: Low | Impact: High]** **Fix currency hardcoding across portal & save modal** (`website/dashboard.html:85-90, 697-702` & `website/server.mjs:8310-8362, 8696`): return `localized_pricing` in `/api/dashboard-data`, replace `£0.00` / `£6.25` / `£74.99` in `cancelSaveModal` and `save-offer` pause message with `acc.country` currency formatting, and include `paused_until` in `/api/dashboard-data` so paused accounts display a `PAUSED` badge + resume date instead of `ACTIVE`.
3. **[P0 | Effort: Low | Impact: High]** **Fix iOS `.mobileconfig` route/copy mismatch & add Google Play billing guard** (`website/dashboard.html:65, 225, 447-478` & `website/server.mjs:9150-9270`): either point Web App button to `/download/SWEEPRVPN.mobileconfig` OR relabel `/api/vpn/apple-mobileconfig` to `"Download iOS WireGuard (.mobileconfig)"` and render HTML/inline feedback instead of raw JSON errors on `GET`; hide Stripe `cancelSubBtn` / show `"Manage via Google Play"` when `acc` is a Play Store subscription (`!acc.stripe_subscription_id`).
4. **[P1 | Effort: Low | Impact: High]** **Fix WCAG 2.2 AA & Fitts failures:** add semantic `<h1>` (`website/dashboard.html:99` or portal header), add `<label>` / `aria-label` to `#portalReferralLinkInput` (`255`) and `#portalReviewCommentInput` (`287`), raise `#logoutBtn` (`33`), `#manageBillingBtn` (`102`), `#cancelSubBtn` (`106`), `#reactivateSubBtn` (`109`), `#openPortalQrBtn` (`182`), `closePortalPairingQr` (`191`), `revokePortalDevice` (`544`), modal `&times;` (`691`), and `5` footer links (`309-313`) to `min-h-[44px] min-w-[44px]`.
5. **[P1 | Effort: Med | Impact: Medium]** **Add inline confirmation before `revokePortalDevice` (`544, 638`) & remove all `alert()` calls (`650-763`)**: replace `alert()` with an accessible inline status toast, add `"Click again to unlink"` / inline confirm for device revocation, align empty-list copy (`549`) with `#openPortalQrBtn` (`185`), remove decorative gradients (`136, 241`), constrain `wifiRadarPortalCard` paragraph (`145`) to `max-w-[65ch]`, and update `style.css?v=a9a7265c` (`14`).
6. **[P2 | Effort: Low | Impact: Medium]** Remove GA4 `gtag.js` (`website/dashboard.html:16-22`) from the authenticated portal after Tribunal clearance `[TRIBUNAL_CANDIDATE: #220/#240-GA4]`, and consolidate duplicate `portalSpringCopy` (`319-332`) with a `textarea` fallback.
