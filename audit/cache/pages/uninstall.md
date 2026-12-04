# Audit: `uninstall` (`/uninstall`)

## 1. Header Metadata
- **Slug:** `uninstall`
- **URL Route:** `/uninstall`
- **File Path:** `website/uninstall.html` (`1–155`, 155 lines)
- **Category:** `lifecycle-download-uninstall`
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **C+** | B: **C** | C: **B-** | D: **D+** | E: **D**
- **Viewport Status (`1440 / 768 / 390` — M2 Live Chrome 158 CDP):**
  - **`1440×900` (Desktop):** `200 OK`, `0px` horizontal overflow (`scrollWidth: 1440`), `0px` nav overlap, `0` heading skips (`h1: 24px`, `body: 16px`), `54ch` max prose (`<=75ch`), `0` real contrast failures, **`8` tap targets `<24×24px` (`9 < 44×44px`)** out of `11` total interactive targets.
  - **`768×1024` (Tablet):** `200 OK`, `0px` overflow (`scrollWidth: 768`), `0px` nav overlap, `54ch` prose, `0` real contrast failures, **`8` targets `<24×24px` (`9 < 44×44px`)**.
  - **`390×844` (Mobile):** `200 OK`, `0px` overflow (`scrollWidth: 390`), `0px` nav overlap, `36ch` prose, `0` real contrast failures, **`8` targets `<24×24px` (`9 < 44×44px`)**: `Need Help? →` (`77×16px`, `uninstall.html:40`) and the `7` `<input type="radio">` inputs (`13×13px`, `uninstall.html:52-76`), plus header logo link (`162.8×40px`, `<44px` on desktop/tablet, `36`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - Moderately specific: names `8 POPs` (`61`), `MTU 1412 on UK PPPoE fibre` (`116`), `Eduroam` + `WireGuard UDP 443 and MTU 1380` (`117`), `WireGuard .conf files` (`119`), `14-day 100% money-back guarantee` (`118`), and `"our UK engineering team"` (`45`).
  - However, headline `"Help Us Improve SWEEPR VPN"` (`44`) + `"SWEEPR VPN has been uninstalled. What was the main reason?"` (`45`) reads like a standard generic SaaS exit survey and omits canonical entity attribution **`SWEEPR VPN (UK Sole Trader)`** anywhere on the page!
- **Proof of Work Gaps:**
  - Misses an opportunity to retain/save technical churners with concrete proof: e.g., switching to standalone `WireGuard .conf` (zero background app needed, `0 MB` client RAM) or pausing billing for 30 days at `£0.00` (a real `/dashboard` capability per `dashboard.html:697` / `server.mjs:8677`, though missing currency localization in portal).
- **Mechanism Over Adjectives:**
  - Post-submit `helpMap` (`115-123`) uses concrete networking parameters (`MTU 1412 on UK PPPoE fibre`, `UDP 443 and MTU 1380`, `WireGuard .conf`), **but** hides them until *after* the user submits the form (`140-145`) and exposes `MTU 1412` without telling a consumer *how* or *where* to change it.
- **Opinionated POV:**
  - Good anti-bloat engineering tone (`"ANONYMOUS DIAGNOSTIC · NO PII STORED"` at `31`, `"do not enter your email or personal details"` at `82`), **critically undermined by loading Google Analytics `gtag.js` (`19-25`) on the exact same page!**
- **AI Clichés Detected:**
  - Minimal clichés (`0` emojis, `0` hype adjectives). Uses standard `"Thank you — your feedback has been logged anonymously"` (`92`).
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **Privacy Irony — GA4 on `"NO PII STORED"` Page (`uninstall.html:19-25` vs `31`):** Telemetry strip claims `"ANONYMOUS DIAGNOSTIC · NO PII STORED"` (`31`), yet `<head>` loads `https://www.googletagmanager.com/gtag/js?id=G-7D28EEMNXX` (`19-25`), transmitting `?os=...&version=...` query params (`106-107`), IP/user-agent, and Google cookies to a third-party ad-tech domain.
  - **CRITICAL Billing / Cancellation Omission (`uninstall.html:45` vs `115-123` & `dashboard.html:697`):** Page opens with `"SWEEPR VPN has been uninstalled"` (`45`) with **zero upfront warning** that uninstalling the Windows/macOS/Android software does **NOT** cancel an active Stripe or Google Play subscription. Post-submit `helpMap` only mentions cancellation/14-day refund if the user picks `price` (`118`) or `no_longer_needed` (`121`) — leaving the other **5 churn reasons** (`too_slow`, `connection_drops`, `missing_location`, `app_issue`, `other`) completely unwarned before surprise renewals hit!
  - **Stale `style.css` Cache-Buster Hash (`uninstall.html:17`):** Uses `?v=ed321090` instead of live disk hash `a9a7265c` (`viewport-inspection.md` §2).
  - **Missing `SWEEPR VPN (UK Sole Trader)` Entity Footer:** Unlike `welcome.html:75`, `uninstall.html` omits the canonical `© 2026 SWEEPR VPN (UK Sole Trader)` attribution entirely.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Page-Specific Evidence (`website/uninstall.html:1-155`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Fail** | Most urgent financial truth for an uninstalling subscriber — **"Uninstalling the app does NOT cancel your subscription"** — is omitted from the header (`43-46`) and only surfaced conditionally *after* submission for 2 of 7 options (`118, 121`). |
| **B2. Scannability** | **Pass** | Clean radio cards (`51-78`) and short `54ch` prose (`45`), easy to scan in 3 seconds. |
| **B3. Plain Everyday Language** | **Needs Work** | `helpMap` (`116-120`) uses `"MTU 1412 on UK PPPoE fibre"`, `"8 POPs"`, and `"WireGuard .conf"` without plain-English explanation for non-technical churners. |
| **B4. Action-Oriented Labels** | **Pass** | `"Send Anonymous Feedback"` (`87`), `"Run ISP Speed & Throttling Test"`, `"Open Customer Portal"` (`116, 121`) use clear action verbs. |
| **B5. User Outcomes Over Features** | **Needs Work** | Radio options describe deficits (`"outside the 8 POPs"` `61`) and post-submit tips lack outcome framing (e.g., `"Keep protecting your Wi-Fi without running our desktop app"` for `.conf`). |
| **B6. Progressive Disclosure** | **Needs Work** | Good single-screen form, **but** hiding all self-serve fixes (`helpMap` `115-123`) behind submit means users who just want to cancel billing or fix speed must submit a survey first (`140-145`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero upfront microcopy explaining how to cancel Stripe (`/login` -> `/dashboard`) or Google Play subscriptions, zero mention of the 14-day refund window before submit, and zero mention of `/delete-account` for GDPR erasure. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Pass** | Respectful, non-guilt-tripping offboarding voice (`44-45`), no dark-pattern confirmshaming. |
| **B9. Conversational "You/Your" Framing** | **Pass** | Uses `"your connection"`, `"your email"`, `"your feedback"` (`53, 82, 92`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Top-right `"Need Help? →"` (`40`) overlaps with post-submit `"Open Help & Support →"` (`122`) and `"Contact SWEEPR VPN Support →"` (`119`), while the critical billing-cancel link is missing upfront. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Signal-to-Noise:**
  - Clean Warm Mineral Paper rack-card layout (`29-34`), zero horizontal overflow (`1440/768/390`), zero contrast failures, crisp `54ch` max measure (`1440px`).
  - Visually broken detail: `7` native `<input type="radio">` inputs render at `13×13px` (`52-76`) inside `p-3` card labels (`46px` tall), triggering 7 WCAG `2.5.8` target-size flags, alongside the `16px`-tall `Need Help? →` top link (`40`).
- **What to Delete / Cut (Exact Lines/Selectors):**
  1. **Delete Google Analytics `<script>` block & preconnect (`website/uninstall.html:11, 18-25`):** Removes `gtag.js` (`G-7D28EEMNXX`) from a page whose telemetry strip explicitly promises `"ANONYMOUS DIAGNOSTIC · NO PII STORED"` (`31`), preventing `?os=` & `?version=` query data from leaking to Google (`[TRIBUNAL_CANDIDATE: #220/#240-GA4]`).
  2. **Delete raw `13×13px` browser `<input type="radio">` sizing (`website/uninstall.html:52-76`):** Style inputs as `w-6 h-6 shrink-0` (`24×24px`) inside `min-h-[48px]` card labels (or `sr-only` with a styled `24×24px` visual indicator while keeping the whole `min-h-[48px]` `<label>` clickable) so both the input and card satisfy WCAG `2.5.8` & Fitts's Law.
  3. **Delete stale `style.css?v=ed321090` (`website/uninstall.html:17`):** Sync to `a9a7265c`.
  4. **Cut post-submit lock-out (`form.classList.add('hidden')` at `website/uninstall.html:144` without edit/undo):** Keep a subtle `"Change selection"` reset link or move billing cancellation into a persistent upfront callout so users aren't trapped if they misclicked a radio option.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Evidence (`website/uninstall.html:1-155`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Pass** | Clean Mineral Paper rack card (`29-34`), balanced padding, zero visual clutter. |
| 2 | Perception | **Common Region** | **Pass** | Each reason sits in its own bordered card (`51-78`); result renders in an emerald callout (`91-98`). |
| 3 | Perception | **Proximity** | **Pass** | Radio button, option copy, textarea, and primary button follow tight vertical grouping. |
| 4 | Perception | **Prägnanz** | **Pass** | Simple single-column survey layout. |
| 5 | Perception | **Similarity** | **Pass** | All 7 radio rows share identical `p-3 rounded-xl border bg-white` styling (`51-78`). |
| 6 | Perception | **Uniform Connectedness** | **Pass** | `<fieldset>` groups the 7 mutually exclusive options cleanly (`49-79`). |
| 7 | Perception | **Von Restorff Effect** | **Pass** | Solid `.btn-go` primary submit stands out (`86-88`). |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | 7 concise single-sentence options (`51-78`), optional note (`81-84`), 1 submit button. |
| 9 | Memory/Decision | **Chunking** | **Pass** | Cleanly separated into Header -> Reason List -> Optional Note -> Submit. |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Loading GA4 while claiming `"NO PII STORED"` (`19-31`) triggers distrust for privacy-literate VPN users who inspect DevTools/uBlock; omitting billing cancellation creates "dark pattern" perception when renewal charges hit. |
| 11 | Memory/Decision | **Cognitive Load** | **Pass** | Minimal reading load (`54ch` prose, `1`-click radio selection). |
| 12 | Memory/Decision | **Flow** | **Needs Work** | Offboarding flow drops the billing check: users leaving for `too_slow`, `connection_drops`, or `app_issue` never see a link to `/login` (cancel/pause) or `/delete-account`. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | `"One click helps..."` (`45`) sets a quick 1-step expectation. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Clear radio choices without extra sub-menus. |
| 15 | Memory/Decision | **Mental Model** | **Fail** | `"SWEEPR VPN has been uninstalled"` (`45`) reinforces the common user mental model that **removing an app cancels its subscription** — causing surprise Stripe/Google Play renewals and chargebacks. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Exactly 7 choices (`51-78`), matching Miller's `7±2` upper bound. |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | Final brand impression omits a billing-safety guarantee, omits a `30-day pause` or `14-day refund` save offer, and gives zero `SWEEPR VPN (UK Sole Trader)` sign-off. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | Clear visual flow down the card to `Send Anonymous Feedback`. |
| 19 | Memory/Decision | **Serial Position Effect** | **Needs Work** | First impression (`45`) omits the critical billing warning; last link after submit (`96`) is `"Reinstall Latest Version →"` without a persistent `"Manage / Cancel Billing →"` link across all 7 outcomes. |
| 20 | Memory/Decision | **Working Memory** | **Pass** | Keeps query metadata (`os`, `version` at `106-107`) automatically so user doesn't have to remember their app version. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Radio survey creates a low-friction completion hook (`86-88`). |
| 22 | System | **Doherty Threshold** | **Pass** | Fast static render + async `fetch('/api/uninstall-feedback')` (`133`). |
| 23 | System | **Fitts's Law** | **Fail** | **`8` targets `<24×24px` (`9 < 44×44px`)** across `1440/768/390px`: `Need Help? →` (`77×16px`, `40`) and `7` `<input type="radio">` controls (`13×13px`, `52-76`). |
| 24 | System | **Jakob's Law** | **Needs Work** | Modern SaaS uninstall pages visibly distinguish **app removal** from **billing cancellation** right above the survey. |
| 25 | System | **Occam's Razor** | **Pass** | Concise 155-line file with no bloated hero chrome. |
| 26 | System | **Paradox of the Active User** | **Fail** | Users who uninstall and close the tab immediately (without submitting the survey) NEVER see any subscription-cancellation notice because `helpMap` (`115-123`) only runs post-submit (`140-145`) and only for `price`/`no_longer_needed`! |
| 27 | System | **Pareto Principle** | **Needs Work** | Focuses on feedback collection while ignoring the #1 financial & support risk of uninstalls (involuntary post-uninstall renewals/disputes). |
| 28 | System | **Parkinson's Law** | **Pass** | Quick 1-click survey takes `<10s`. |
| 29 | System | **Postel's Law** | **Pass** | Safely sanitizes `os`/`version` (`slice(0, 24)` at `106-107`), `note` (`slice(0, 400)` at `129`), and defaults unselected reason to `'other'` (`128`, though `required` at `52` prevents empty submit). |
| 30 | System | **Tesler's Law** | **Needs Work** | Pushing MTU/PPPoE tuning (`116`) onto a frustrated user who already uninstalled fails without step-by-step instructions or a 1-click `.conf`/pause offer. |
| 31 | Interaction | **Information Scent** | **Needs Work** | `"Need Help? →"` (`40`) doesn't signal **billing cancellation / 14-day refund**; `"Manage Subscription or Refund in Portal"` (`118`) is hidden until post-submit. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Button disables during submit (`130`) without updating button text to `"Sending…"` (`delete-account` does this better at `7920`). |
| 33 | Interaction | **Error Prevention** | **Fail** | Fails to prevent accidental recurring billing charges after uninstall (`45, 115-123`); hides form on submit (`144`) with no Undo/Edit if user clicked the wrong radio option. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Low friction to submit feedback, **but** zero trigger for subscription cancellation/pause/refund when motivation is highest (right after uninstall). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Customer Lifecycle Alignment:** **Stage 5 — Retention, Offboarding & Win-Back.**
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV) / Recovery:** Users uninstalling due to `too_slow` or `connection_drops` only see troubleshooting advice *after* submitting (`140-145`), and that advice (`MTU 1412`, `UDP 443`) lacks direct win-back hooks (`Switch to lightweight .conf without our app` or `30-day £0.00 pause`).
  2. **Self-Serve to Support Handoffs:** Top-right `Need Help? →` (`40`) links to `/support`, and post-submit links dynamically route to `/tools/isp-throttling-test`, `/solutions/hotel-captive-portal-wifi-wireguard`, `/login`, `/support`, or `/ai-info`. Missing: persistent `/login` (cancel/pause/refund) and `/delete-account` links.
  3. **Lifecycle Messaging Alignment:** Matches `8 POPs`, `UDP 443`, `MTU 1380`, `14-day 100% money-back guarantee`, **but** omits `SWEEPR VPN (UK Sole Trader)` entity attribution and misses `30-day £0.00 pause` consistency with `dashboard.html:697` / `server.mjs:8677`.
  4. **Involuntary Churn / Dispute Prevention (CRITICAL):** Because `uninstall.html` says `"SWEEPR VPN has been uninstalled"` (`45`) with **no upfront reminder that billing remains active** (across Stripe and Google Play `com.sweepr.vpn`), paying users routinely assume uninstalling cancelled their subscription—triggering preventable renewals, angry support tickets, and Stripe chargebacks (`dispute` risk).
- **`1440px / 768px / 390px` Responsiveness & WCAG 2.2 AA:**
  - `0px` horizontal overflow across all 3 viewports, `0` contrast failures, `0` heading skips, `54ch` prose.
  - **WCAG 2.2 `2.5.8` Target Size FAIL:** `8` targets `<24×24px` (`Need Help? →` `77×16px` + `7` `13×13px` `<input type="radio">`).
  - **Stale Hash:** `style.css?v=ed321090` (`17`) vs `a9a7265c`.
- **Privacy / Legal Irony Check (CRITICAL):**
  - **Direct Irony (`19-25` vs `31`):** Telemetry bar claims **`"ANONYMOUS DIAGNOSTIC · NO PII STORED"`** (`31`), while lines `19-25` load `gtag.js` (`G-7D28EEMNXX`), leaking `?os=` & `?version=` URL parameters and browser metadata to Google Analytics. (Even though `privacy.html` discloses GA4 per `#220`, advertising `"NO PII STORED"` on an uninstall page that runs Google tracking scripts creates immediate trust whiplash for privacy buyers.)
- **OS & Edge States:**
  - **30-Minute Order Draft Redirect Hazard (`server.mjs:4615-4642`):** `/uninstall` is **NOT** in the `sweepr_order_draft=1` exemption list (`4620-4627`), meaning a user who recently visited `/order` within 30 minutes and then uninstalled could be 302-redirected back to `/order` when the uninstaller opens `/uninstall`!
  - **Query Param Resilience:** `106-107` safely truncates `?os=` and `?version=` (`slice(0, 24)`).
- **CWV / SEO / Metadata:**
  - Static HTML (`155` lines), `<meta name="robots" content="noindex, nofollow">` (`9`), `<title>` = `55` chars (`<=60`), `<meta description>` = `128` chars (`<=160`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Header Copy & Missing Billing Warning (`website/uninstall.html:44-46`)
- **Before (`website/uninstall.html:44-45`):**
  `"Help Us Improve SWEEPR VPN"` / `"SWEEPR VPN has been uninstalled. What was the main reason? One click helps our UK engineering team improve."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"SWEEPR VPN has been uninstalled"` / `"Note: Uninstalling the app does not cancel a paid subscription — you can cancel or pause in 1 click inside your Customer Portal. Quick question: what made you uninstall today?"`
  - *Round 2 (Critique — Pillar A, B1, B7 & Involuntary Dispute Risk):* Front-loads the non-cancellation warning right under `<h1>` so users who close the tab without submitting still see it (Paradox of the Active User); adds both Stripe (`/login`) and Google Play guidance, mentions the 14-day refund window, and includes `SWEEPR VPN (UK Sole Trader)`. Keep under `65ch` and concise so the survey still sits above the fold on `390×844`.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite:**
  - **`<h1>`:** `"SWEEPR VPN Has Been Uninstalled"`
  - **Subhead (`<p>`):** `"One quick click helps SWEEPR VPN (UK Sole Trader) fix real issues."`
  - **Upfront Billing-Safety Callout (above form):** `"Have an active subscription? Uninstalling the app does not cancel billing. Manage, pause, or cancel in 1 click in your Customer Portal (/login) — or in Google Play Subscriptions if you subscribed on Android. (14-day refund available.)"`

### Item 2: Survey Option Copy (`website/uninstall.html:53, 57, 61`)
- **Before (`website/uninstall.html:53, 57, 61`):**
  - `53`: `"Speeds felt slower than expected on my connection"`
  - `57`: `"Connection drops or blocked on campus / hotel Wi-Fi"`
  - `61`: `"Needed a server country/city outside the 8 POPs"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Keep plain everyday words; replace internal `"8 POPs"` jargon (`61`) with `"8 server locations"`, and tighten `53` & `57`.
  - *Round 2 (Critique — Pillar B3 & B10):* `"8 POPs"` is network-operator slang; `"8 server cities"` or `"8 server locations"` matches public marketing copy (`pricing.html` / `ORIGINAL_REQUEST.md`). Keep radio labels short so `390×844` wraps cleanly on 1–2 lines.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite:**
  - `53`: `"Speeds were slower than expected on my network"`
  - `57`: `"Connection dropped or was blocked on hotel / campus Wi-Fi"`
  - `61`: `"Needed a server city outside your 8 locations"`

### Item 3: Post-Submit Result & Universal Billing Link (`website/uninstall.html:92-97, 116`)
- **Before (`website/uninstall.html:92, 116`):**
  - `92`: `"Thank you — your feedback has been logged anonymously."`
  - `116`: `'Try MTU 1412 on UK PPPoE fibre or test baseline ISP throttling in your browser.'`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Feedback saved — thank you."` + explain `MTU 1412` in plain English (`"Set WireGuard MTU to 1412 in router/app settings for UK fibre, or check your ISP speed first"`), and ALWAYS show a `"Manage / Cancel Billing →"` link inside `#uninstallResult` (`94-97`) regardless of which radio was picked.
  - *Round 2 (Critique — Pillar B3/B7 & UX Copy):* Concise, direct, zero robotic `"logged anonymously"` wording; turns `MTU 1412` into an actionable setting rather than raw jargon.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite:**
  - `92`: `"Thanks — your feedback is saved."`
  - `116`: `"On UK fibre (PPPoE), setting MTU to 1412 fixes packet stalls. You can also test baseline ISP throttling in 10 seconds:"`
  - Universal fallback links in `#uninstallResult` (`94-97`): `[Recommended Fix]`, `"Manage or Cancel Subscription →"` (`/login`), and `"Delete Account Data →"` (`/delete-account`).

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #220/#240-GA4]` — Deleting `gtag.js` (`G-7D28EEMNXX`) from `website/uninstall.html:19-25` resolves the direct Privacy Irony against `"ANONYMOUS DIAGNOSTIC · NO PII STORED"` (`31`) and stops `?os=`/`?version=` URL leakage to Google. Because `#220` explicitly tracks GA4 presence & `privacy.html` disclosure across web pages, removing `gtag.js` from `/uninstall` must go through Tribunal review (defensible since `/uninstall` already receives server-side `POST /api/uninstall-feedback` diagnostics without needing third-party cookies).
- `[TRIBUNAL_CANDIDATE: #250-WCAG]` — Enlarging `Need Help? →` (`40`) and the `7` `<input type="radio">` controls (`52-76`) to `>=24×24px` (`44–48px` card targets) plus syncing `style.css?v=a9a7265c` enforces `#250`'s WCAG AA & tap-target goals.

---

## 9. Actionable Fixes
1. **`[P0]` Add upfront "Uninstalling does not cancel billing" callout + Google Play/Stripe links (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/uninstall.html:45-48, 94-97`.
   - **Fix:** Place an explicit billing-safety notice above `#uninstallForm` explaining that uninstalling the app does NOT cancel active Stripe (`/login` -> `/dashboard`) or Google Play subscriptions, and surface `"Manage / Cancel Subscription →"` permanently inside `#uninstallResult` (`94-97`) for all 7 reasons.
2. **`[P1]` Remove GA4 `gtag.js` from `"NO PII STORED"` uninstall survey (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/uninstall.html:11, 18-25` (`[TRIBUNAL_CANDIDATE: #220/#240-GA4]`).
   - **Fix:** Remove `preconnect` + `gtag.js` script so `/uninstall` fulfills its `"ANONYMOUS DIAGNOSTIC · NO PII STORED"` promise (`31`) using only first-party `POST /api/uninstall-feedback` (`133`).
3. **`[P1]` Fix `8` `<24px` WCAG `2.5.8` tap targets & sync `style.css` hash (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/uninstall.html:17, 40, 52-76`.
   - **Fix:** Update `style.css?v=ed321090` -> `a9a7265c`; give `Need Help? →` (`40`) `inline-flex items-center min-h-[44px] px-2`; style `<input type="radio">` (`52-76`) with `w-6 h-6 shrink-0` inside `min-h-[48px]` card labels; add `"Sending…"` loading text on `#uninstallBtn` (`130`) and `© 2026 SWEEPR VPN (UK Sole Trader)` footer.
4. **`[P2]` Exempt `/uninstall` (and `/welcome`, `/delete-account`) from `sweepr_order_draft=1` 302 redirect (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:4620-4627`.
   - **Fix:** Add `pathname !== '/uninstall' && pathname !== '/welcome' && pathname !== '/delete-account'` to the draft-cookie redirect exemption so users with a recent `/order` cookie aren't bounced back to checkout when opening post-install or uninstall flows.
