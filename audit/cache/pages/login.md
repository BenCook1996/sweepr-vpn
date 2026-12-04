# Page Audit: `login` (`/login`)

## 1. Header Metadata
- **Slug:** `login`
- **URL Route:** `/login`
- **File Path:** `website/login.html` (436 lines; backed by `website/server.mjs:7952-8195`)
- **Category:** `app-portal`
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **C** | B: **C** | C: **B-** | D: **C-** | E: **C**
- **Viewport Status (`1440/768/390`):** `200 OK` across all 3 viewports (`0px` overflow, `0` navOverlap, `0` brokenImages, `0` consoleErrors, `0` real contrast failures). **Issues:** `4` non-prose interactive targets `< 24×24px` (`4 < 44×44px`) on `1440/768/390` (footer links `Refund Policy` `71.3×16px`, `Terms of Service` `85.7×16px`, `Privacy Policy` `70.8×16px`, `Support & Help` `83.5×16px` at `website/login.html:134-137`). Interactive `?step=otp` check at `390×844` (`viewport-inspection.json`) confirms `6` `.otp-slot` inputs render at **`42×48px`** (`42px < 44px` Fitts width). Stale cache-busters: `style.css?v=a5eea768` (`17`, disk `a9a7265c`) and `pricing-config.js?v=d45fc2a8` (`18`, disk `aa3a77f1`, unused).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:** **Fails** on primary hero/subhead. `"Customer Portal Sign In"` (`website/login.html:73`) and `"Manage your subscription, update payment methods, and download the app."` (`74`) could be pasted onto NordVPN, Surfshark, or any generic SaaS portal unchanged.
- **Proof of Work Gaps:**
  - The rackmount telemetry bar (`website/login.html:30-33`) displays `AUTH // PORTAL-OTP` and `TLS 1.3 · 6-DIGIT SINGLE-USE`, which establishes baseline technical tone, but the rest of the card misses SWEEPR-specific trust proof: passwordless zero-password exposure, `~723 KB` signed client access, `3 simultaneous devices + unlimited router .conf` management, and the `14-day money-back guarantee` / `£1.99` 1st-month intro anchor near the bottom acquisition CTA (`125-129`).
- **Mechanism Over Adjectives:** Partially present in the telemetry bar (`TLS 1.3 · 6-DIGIT SINGLE-USE`), absent from form copy and secondary CTA (`"Buy Now"` at `127`).
- **Opinionated POV:** Weak. The Warm Mineral Paper rack card (`rack-card`, `rack-telemetry-bar`) signals disciplined hardware/engineering craft visually, yet the copy reads like boilerplate auth UI (`"Don't have SWEEPR VPN yet?"` / `"Buy Now"`).
- **AI Clichés Detected:** No overt hype words (`delve`, `unleash`, `seamless`), but generic template defaults (`"Continue"`, `"Buy Now"`, `"Manage your subscription..."`).
- **Cross-Page / Truth Inconsistencies (`protected-registry.json` & runtime):**
  1. **Anti-Enumeration Server Response vs. Client State Lie (`website/server.mjs:8087-8098` vs. `website/login.html:396-403`):** `POST /api/portal-login` intentionally returns HTTP `200 { ok: true, otpSent: true, message: "If an active subscription exists for this email address, a 6-digit login code has been sent." }` (`server.mjs:8094`) to prevent email enumeration. However, `login.html:397-398` ignores `data.message` and unconditionally calls `showOtpStep(email)`, which renders `"Enter the 6-digit login code for <email>."` (`login.html:94`) as an absolute assertion—while `login.html:400` (`"No active subscription found for this email."`) is dead, unreachable code. Non-customers or users with typos sit waiting for an OTP email that will never arrive.
  2. **Broken Language Switcher (`website/login.html:41-69, 253-282`):** The top-right `#langDropdownMenu` links to `/`, `/de`, `/fr`, `/es` (`51, 55, 59, 63`), abandoning `/login` and dumping authenticated-intent users onto marketing homepages. Meanwhile `window.setLanguage` (`272-281`) is never called anywhere.
  3. **Unused Script & Stale Hashes (`website/login.html:17-18`):** Loads `pricing-config.js?v=d45fc2a8` (unused on `/login`) and stale `style.css?v=a5eea768` (live disk `a9a7265c`).
  4. **Missing Canonical Entity Footer (`protected-registry.json` `#220`/`#240`):** Footer (`133-138`) omits `SWEEPR VPN (UK Sole Trader)` attribution (unlike `dashboard.html:315` and `welcome.html:75`).
  5. **Non-Existent Tailwind Class (`website/login.html:80`):** Uses `focus:ring-green-500`, which is absent from `tailwind.min.css` and breaks emerald palette consistency (`focus:ring-emerald-500/20` used on OTP slots at `98-103`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| Principle | Status | Line-Referenced Evidence |
|---|---|---|
| **B1. Front-load information (Inverted Pyramid & F-pattern)** | **Pass** | Clear top-to-bottom auth hierarchy: telemetry bar (`30-33`) -> H1 `"Customer Portal Sign In"` (`73`) -> Email input (`79-80`) -> `"Continue"` (`114`). |
| **B2. Scannability** | **Pass** | Single centered `max-w-md` card (`35`) with clear visual separation between sign-in form (`77-120`), new-buyer footer (`124-130`), and legal links (`133-138`). |
| **B3. Plain everyday language for networking jargon** | **Needs Work** | `AUTH // PORTAL-OTP` (`31`) uses internal/engineering acronym (`OTP`) without plain-English context (`one-time email code` is only in `<meta name="description">` at `8`, not visible UI). |
| **B4. Action-oriented labels** | **Needs Work** | Primary submit reads generic `"Continue"` (`114, 293`) instead of `"Email Login Code"`, and bottom CTA reads `"Buy Now"` (`127`) instead of plan/outcome-specific copy. |
| **B5. User outcomes over features** | **Pass** | Subhead (`74`) lists concrete tasks (`subscription`, `payment methods`, `download`), though it misses WireGuard `.conf` / QR device activation. |
| **B6. Progressive disclosure** | **Needs Work** | Language switcher (`41-69`) implies localized `/login`, but sends users away to `/de`, `/fr`, `/es` homepages; `#otpSection` (`88-111`) properly hides behind email submission or `?step=otp`. |
| **B7. Helpful microcopy at friction points** | **Fail** | (1) `login.html:94` unconditionally says `"Enter the 6-digit login code for <email>."` even when no account exists (`server.mjs:8094` anti-enumeration); (2) `login.html:320` produces self-referential error `"Please enter your email address first, then click 'Already have a 6-digit code?'."`; (3) no upfront spam-folder tip or checkout-email reminder before clicking Resend (`107-108`). |
| **B8. Consistent voice / context-adapted tone** | **Pass** | Calm, utilitarian tone consistent with SWEEPR Warm Mineral Paper portal (`31-75`), free of AI hype. |
| **B9. Conversational "you/your" framing** | **Pass** | Uses `"Manage your subscription"` (`74`), `"Don't have SWEEPR VPN yet?"` (`125`), `"you@example.com"` (`80`). |
| **B10. Eliminate redundancy** | **Needs Work** | Loads unused `pricing-config.js` (`18`), defines dead `window.setLanguage` (`272-281`), and retains unreachable `else` branch (`400-403`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Data-Ink Ratio:** Strong Warm Mineral Paper card design (`rack-telemetry-bar` + `rack-card` at `30-35`), crisp tabular-nums `6`-slot OTP grid (`97-104`) with arrow-key/backspace/paste ergonomics (`216-251`), and zero-shift `.btn-async-grid` loading spinner (`113-119`).
- **AI Tells & Polish Gaps:**
  - `div.logo-box` (`72`) hides text `"S"` via `font-size: 0; color: transparent` over `/logo-emerald.svg` (triggers automated `ratio: 1` false positive in M2 contrast scans).
  - Footer legal links (`134-137`) lack padding, rendering at `16px` height (`< 24px` WCAG 2.2 AA and `< 44px` Fitts).
  - OTP slots (`98-103`) shrink to **`42×48px`** at `390px` viewport (`gap-2` inside `p-8` card -> `(390 - 32 - 64 - 40) / 6 = 42.3px` width). Reducing card mobile padding (`p-6 sm:p-10`) or grid gap (`gap-1.5 sm:gap-2`) raises slot width to `>= 44px`.
  - `#email` (`80`) uses `focus:ring-green-500` (missing from `tailwind.min.css`) and omits `16px` (`text-base`) floor on mobile if browser zoom triggers on small text (computed `16px` here, good).

### What to Delete / Cut
1. **Delete `<script src="/pricing-config.js?v=d45fc2a8" defer></script>` (`website/login.html:18`)** — completely unused on `/login`; eliminates an unnecessary blocking/deferred JS request and stale hash drift.
2. **Delete `#langDropdownContainer` (`website/login.html:40-69`) and `initLangSelector()` (`website/login.html:253-282`)** — clicking DE/FR/ES abandons `/login` and redirects to `/` marketing pages, while `window.setLanguage` is dead code. (Only restore if dedicated `/de/login`, `/fr/login`, `/es/login` routes are built.)
3. **Delete dead unreachable `else` branch (`website/login.html:400-403`)** (`"No active subscription found for this email."`) — `server.mjs:8092` always returns `otpSent: true`, so replace `397-403` with `data.message` anti-enumeration guidance.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Status | Line-Referenced Evidence |
|---|---|---|---|---|
| Perception & Grouping | 1 | **Aesthetic-Usability Effect** | **Pass** | Clean Warm Mineral Paper `.rack-card` (`35`) and `.rack-telemetry-bar` (`30-33`) establish immediate calm utility. |
| Perception & Grouping | 2 | **Common Region** | **Pass** | Single `.rack-card` (`35`) bounds auth controls, separated from acquisition footer by `border-t border-gray-100` (`124`). |
| Perception & Grouping | 3 | **Law of Proximity** | **Pass** | Email label/input/helper (`78-86`) and OTP grid/resend (`88-111`) are tightly grouped away from `"Buy Now"` (`124-130`). |
| Perception & Grouping | 4 | **Law of Prägnanz** | **Pass** | Single-column, one-task-per-step progression (`emailSection` -> `otpSection`) minimizes visual complexity. |
| Perception & Grouping | 5 | **Law of Similarity** | **Needs Work** | `#email` (`80`) uses `focus:ring-green-500` and `rounded-xl` whereas OTP slots (`98-103`) use `focus:ring-emerald-500/20` and `rounded-lg`; `#haveCodeBtn` (`82`) and `#changeEmailBtn` (`91`) use `text-emerald-700` inline text buttons. |
| Perception & Grouping | 6 | **Law of Uniform Connectedness** | **Pass** | OTP 6-digit grid (`97-104`) and `"Verify Code"` button (`113`) share a unified form container (`77-120`). |
| Perception & Grouping | 7 | **Von Restorff Effect** | **Pass** | Primary `"Continue"` (`113`) uses `.btn-primary` vs muted secondary `"Buy Now"` (`126`) and ghost links (`82, 91`). |
| Memory & Decisions | 8 | **Choice Overload** | **Pass** | Only 1 input (`#email`) + 1 primary CTA on Step 1. |
| Memory & Decisions | 9 | **Chunking** | **Pass** | 6-digit code is chunked into 6 single-digit `.otp-slot` cells (`98-103`) with auto-advance and paste support (`208-251`). |
| Memory & Decisions | 10 | **Cognitive Bias** | **Pass** | No dark-pattern pre-checked boxes or manipulative urgency timers (30s resend cooldown `174-194` is standard abuse protection). |
| Memory & Decisions | 11 | **Cognitive Load** | **Needs Work** | Non-customer users who enter an unregistered email are moved to the 6-digit OTP step (`398`) and forced to wait/check inbox with zero hint that only checkout-created emails receive codes. |
| Memory & Decisions | 12 | **Flow** | **Needs Work** | Clicking DE/FR/ES in `#langDropdownMenu` (`51-66`) breaks auth flow by redirecting to marketing homepages; clicking `#haveCodeBtn` with empty email triggers error `320` instead of smooth validation. |
| Memory & Decisions | 13 | **Goal-Gradient Effect** | **Pass** | Two-step progression (`Email -> 6-digit OTP -> /dashboard`) with `Verify Code` CTA (`304`) keeps goal distance short. |
| Memory & Decisions | 14 | **Hick's Law** | **Pass** | Minimal binary decision at Step 1 (Sign in vs `"Buy Now"`). |
| Memory & Decisions | 15 | **Mental Model** | **Needs Work** | `"Already have a 6-digit code? Enter it here"` (`83`) + error `"Please enter your email address first, then click 'Already have a 6-digit code?'."` (`320`) violates user expectation of a direct code-entry link; language switcher (`41-69`) breaks expectation of translating the login page. |
| Memory & Decisions | 16 | **Miller's Law** | **Pass** | Well under 7 items per screen (1 email field, 1 primary button, 1 secondary link, 4 footer links). |
| Memory & Decisions | 17 | **Peak-End Rule** | **Needs Work** | Success immediately redirects (`421`) without feedback; failed/unregistered emails end in an ambiguous OTP dead end (`398`). |
| Memory & Decisions | 18 | **Selective Attention** | **Pass** | Focused white card draws eyes directly to `#email` and `.otp-slot[0]` (`205, 296`). |
| Memory & Decisions | 19 | **Serial Position Effect** | **Pass** | Email entry first, `"Buy Now"` fallback last (`126-129`). |
| Memory & Decisions | 20 | **Working Memory** | **Pass** | Displays `targetEmail` (`94`) on Step 2 so users don't forget which address they entered. |
| Memory & Decisions | 21 | **Zeigarnik Effect** | **Pass** | Step 2 (`otpSection`) leaves 6 empty digit slots visually inviting completion. |
| System & Design | 22 | **Doherty Threshold** | **Pass** | Instant client step transitions + `.btn-async-grid` spinner (`115-118`) during `fetch('/api/portal-login')` and `/api/verify-otp`. |
| System & Design | 23 | **Fitts's Law** | **Fail** | `4` footer links measure `16px` height (`< 24px` WCAG 2.2, `134-137`) across all viewports; `6` `.otp-slot` inputs measure `42×48px` (`< 44px` width) at `390×844` (`98-103`, `viewport-inspection.json`). |
| System & Design | 24 | **Jakob's Law** | **Needs Work** | Standard passwordless OTP pattern (`autocomplete="one-time-code"` at `98`), but language dropdown (`41-69`) redirects off-page instead of translating UI. |
| System & Design | 25 | **Occam's Razor** | **Needs Work** | Dead `window.setLanguage` (`272-281`), unused `pricing-config.js` (`18`), and broken language switcher (`41-69`) add unnecessary elements. |
| System & Design | 26 | **Paradox of the Active User** | **Pass** | Users can jump straight to `"Already have a 6-digit code?"` (`82`) or paste a 6-digit code directly into any slot (`243-250`). |
| System & Design | 27 | **Pareto Principle** | **Pass** | Core 80% login path (`email -> OTP`) dominates the card; secondary `"Buy Now"` sits neatly below divider (`124-130`). |
| System & Design | 28 | **Parkinson's Law** | **Pass** | Compact `max-w-md` card (`35`) prevents visual sprawl. |
| System & Design | 29 | **Postel's Law** | **Needs Work** | Good OTP paste sanitation (`replace(/[^0-9]/g, '')` at `209, 218, 245`), but `#email` lacks `.trim()` visual feedback or common-domain typo check (`gmial.com`), and `#haveCodeBtn` (`318-322`) rejects missing email instead of showing an inline email prompt inside OTP view. |
| System & Design | 30 | **Tesler's Law** | **Pass** | Server-side anti-enumeration (`server.mjs:8088`) and 6-slot auto-advance absorb complexity cleanly, except for Step 2 copy honesty. |
| Interaction & Friction | 31 | **Information Scent** | **Needs Work** | `"Buy Now"` (`127`) gives zero scent of pricing (`£1.99` 1st-month / `£74.99/yr`), `14-day refund`, or free Wi-Fi scanner; `AUTH // PORTAL-OTP` (`31`) lacks plain-English cue. |
| Interaction & Friction | 32 | **Visibility of System Status** | **Fail** | `login.html:398` claims `"Enter the 6-digit login code for <email>."` (`94`) even when `server.mjs:8094` suppressed sending an email for a non-existent account—hiding true status behind misleading certainty. |
| Interaction & Friction | 33 | **Error Prevention** | **Fail** | Advancing mistyped/unregistered emails straight to `#otpSection` (`398`) prevents users from spotting an email typo before waiting for a code that never arrives; `<label>` elements (`79, 90`) omit `for` attributes, hurting assistive validation. |
| Interaction & Friction | 34 | **Fogg Behavior Model** | **Pass** | High motivation (access key/billing) + simple 1-field trigger + clear `.btn-primary` CTA, dampened only by Step 2 ambiguity. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 3/4/5 **Portal Entry Gate** (post-purchase activation, key retrieval, device QR pairing, billing management, retention).
- **4 Core SaaS Concepts:**
  - *Time to Value:* Fast 2-step OTP (`~10–20s`), supports `?email=...&step=otp` deep-linking (`328-337`) from welcome/recovery emails.
  - *Self-Serve to Support Handoffs:* Links `/support` (`137`), but if a customer forgot which email they used at checkout or lost access to it, there is no inline hint (`"Purchased with Apple Pay / Google Pay? Check your receipt email or contact Support"`).
  - *Lifecycle Messaging Alignment:* Aligns with passwordless checkout (`POST /api/portal-login`), though `"Buy Now"` (`127`) misses the `£1.99` intro / `14-day money-back guarantee` framing from `order.html`.
  - *Involuntary Churn Prevention:* N/A directly on login, though quick access to `/dashboard` billing portal reduces failed-card churn friction.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow across all 3 viewports. On `390px`, OTP slots shrink to `42×48px` (`< 44px` width) and footer links are `16px` tall (`< 24px`).
- **Privacy / Legal Irony Check:**
  - **GA4 on `noindex` Auth Portal (`website/login.html:20-26`):** Loads `gtag.js` (`G-7D28EEMNXX`) and `<link rel="preconnect" href="https://www.googletagmanager.com">` (`11`) on a private customer sign-in screen. While `privacy.html` discloses GA4 on `sweeprvpn.com` (`#220`), running Google third-party analytics on an auth screen undermines privacy-first trust (`mullvad.net` benchmark).
  - **Entity Attribution Missing:** Footer (`133-138`) lacks `© 2026 SWEEPR VPN (UK Sole Trader)`.
- **OS / Desktop Edge States & Auth:** Supports `?email=&step=otp` (`328-337`); `backBtn` (`339-344`) smartly returns to email step when `awaitingOtp` is true. Missing `autocomplete="email"` on `#email` (`80`).
- **CWV / SEO / OG / WCAG 2.2 AA:**
  - Correctly sets `<meta name="robots" content="noindex, nofollow">` (`9`) and canonical `https://sweeprvpn.com/login` (`10`).
  - **WCAG 2.2 AA Failures:**
    - `1.3.1 / 3.3.2`: `<label>` (`79`) lacks `for="email"`; `<label>` (`90`) lacks `for="otp-0"` (or `aria-labelledby` on `#otpSlotsGrid`).
    - `2.5.8` (Target Size Minimum `24×24px`): `4` footer links (`134-137`) are `16px` high across `1440/768/390`.
    - `2.5.5` / Fitts (`44×44px`): `6` `.otp-slot` cells are `42×48px` at `390px`.
  - **Stale Asset Hashes:** `style.css?v=a5eea768` (`17`, disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (`18`, disk `aa3a77f1`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Header Subtitle (`website/login.html:74`)
- **Before (`website/login.html:74`):** `"Manage your subscription, update payment methods, and download the app."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Sign in with a 6-digit email code to get your WireGuard license key, link up to 3 devices via QR, or manage billing."`
  - *Round 2 (Critique — Pillar A + B1–B10):* Specific to SWEEPR (license key, WireGuard, 3 devices, QR), avoids generic SaaS swap, but 21 words is slightly long for a centered `max-w-md` subhead.
  - *Round 3 (Refine):* Tighten to 14 words, front-loading the passwordless security mechanism and core portal tasks.
- **Final Iterated Rewrite:** `"Access your license key, QR device pairing, WireGuard configs, and billing—no password needed."`

### Item 2: Email-Step Primary CTA & Telemetry Label (`website/login.html:31, 114`)
- **Before (`website/login.html:31, 114`):** `"AUTH // PORTAL-OTP"` / `"Continue"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"PORTAL // PASSWORDLESS EMAIL CODE"` / `"Send 6-Digit Login Code"`
  - *Round 2 (Critique — B3, B4, ux-copy):* Verb over noun (`Send` > `Continue`), explains `OTP` in plain English (`EMAIL CODE`). Keep `"Email Login Code"` crisp so button width stays balanced.
  - *Round 3 (Refine):* Pair concise badge `"PORTAL // 6-DIGIT EMAIL CODE"` with `"Email Login Code"`.
- **Final Iterated Rewrite:** Telemetry: `"PORTAL // 6-DIGIT EMAIL CODE"` · CTA: `"Email Login Code"`

### Item 3: Step 2 Anti-Enumeration Truth Microcopy (`website/login.html:94, 397-403`)
- **Before (`website/login.html:94, 400`):** `"Enter the 6-digit login code for <email>."` (always shown even when server suppressed OTP for non-customers) and unreachable `"No active subscription found for this email."` (`400`)
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"If an account exists for <email>, we sent a 6-digit code. Check your inbox and spam folder."`
  - *Round 2 (Critique — B7, Visibility of System Status, Error Prevention):* Honest against `server.mjs:8094` anti-enumeration! Still needs an immediate recovery cue for email typos or Apple/Google Pay checkout emails.
  - *Round 3 (Refine):* Add direct typo/receipt hint so users don't wait indefinitely for a code on a mistyped email.
- **Final Iterated Rewrite:** `"If <email> has an active SWEEPR VPN plan, your 6-digit code is on its way (valid 10 min). Check spam or double-check your checkout email if nothing arrives."`

### Item 4: "Already Have a Code" Link & Missing-Email Error (`website/login.html:83, 320`)
- **Before (`website/login.html:83, 320`):** `"Already have a 6-digit code? Enter it here"` / `"Please enter your email address first, then click 'Already have a 6-digit code?'."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"I already have a 6-digit code"` / `"Enter the email address on your account first so we can match your 6-digit code."`
  - *Round 2 (Critique — B7, Postel's Law, ux-copy):* Non-blaming error (`"Enter your checkout email above..."` instead of repeating the button label back to the user). Even better: focus `#email` and highlight inline.
  - *Round 3 (Refine):* Concise, direct instruction.
- **Final Iterated Rewrite:** Link: `"I already have a 6-digit code"` · Error: `"Enter your checkout email address above first so we can match your 6-digit code."`

### Item 5: Non-Customer Acquisition CTA (`website/login.html:125-127`)
- **Before (`website/login.html:125-127`):** `"Don't have SWEEPR VPN yet?"` / `"Buy Now"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"New to SWEEPR VPN?"` / `"Get Protected — 14-Day Money-Back Guarantee"`
  - *Round 2 (Critique — Pillar A, Information Scent, CRO):* Better than `"Buy Now"`, but misses the `£1.99` 1st-month intro / `~723 KB` / `10Gbps WireGuard` proof. Keep CTA crisp on mobile `max-w-md`.
  - *Round 3 (Refine):* Put proof/guarantee in the helper line and action outcome in the button.
- **Final Iterated Rewrite:** Helper: `"New to SWEEPR VPN? Try Month 1 from £1.99 · 14-day money-back guarantee."` · CTA: `"Get SWEEPR VPN Pro"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #220/#240-GA4]` Removing `<script async src="https://www.googletagmanager.com/gtag/js?id=G-7D28EEMNXX">` (`website/login.html:20-26`) from the `noindex` authentication portal conflicts with website-wide GA4 funnel measurement (`privacy.html` discloses GA4 across `sweeprvpn.com`) and requires Tribunal approval if login-to-portal attribution events are tracked via GA4.
- `[TRIBUNAL_CANDIDATE: #220/#240-ENTITY]` Adding `© 2026 SWEEPR VPN (UK Sole Trader)` to `website/login.html:138` enforces the `#220`/`#240` canonical entity standard.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** Reconcile anti-enumeration OTP UX (`website/login.html:94, 397-403` vs `website/server.mjs:8094`): display `data.message` honesty copy (`"If <email> has an active SWEEPR VPN plan..."`) with a spam/typo check reminder, and remove dead `else` branch (`400-403`).
2. **[P0 | Effort: Low | Impact: High]** Fix WCAG 2.2 `2.5.8` & Fitts tap targets: add `min-h-[44px] inline-flex items-center px-2` to the `4` footer links (`website/login.html:134-137`) and adjust `#otpSlotsGrid` mobile spacing (`p-6 sm:p-10` on card `35` or `gap-1.5 sm:gap-2` on `97`) so each `.otp-slot` (`98-103`) is `>= 44×48px` on `390px` viewports.
3. **[P1 | Effort: Low | Impact: Medium]** Delete broken `#langDropdownContainer` (`website/login.html:40-69`) and dead `initLangSelector()` (`253-282`) so users aren't bounced off `/login` onto `/` marketing pages; delete unused `<script src="/pricing-config.js?v=d45fc2a8" defer>` (`18`).
4. **[P1 | Effort: Low | Impact: Medium]** Fix accessibility & CSS tokens: add `for="email"` (`79`), `autocomplete="email"` (`80`), `for="otp-0"` (`90`), replace nonexistent `focus:ring-green-500` (`80`) with `focus:border-emerald-600 focus:ring-emerald-500/20`, update `style.css?v=a9a7265c` (`17`), and add `© 2026 SWEEPR VPN (UK Sole Trader)` below footer links (`138`).
5. **[P2 | Effort: Low | Impact: Medium]** Remove GA4 `gtag.js` (`website/login.html:11, 20-26`) from the `noindex` auth portal after Tribunal clearance `[TRIBUNAL_CANDIDATE: #220/#240-GA4]`, and improve `haveCodeBtn` (`317-326`) to open an inline email field or focus `#email` with non-blaming guidance.
