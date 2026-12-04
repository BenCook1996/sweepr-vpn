# Page Audit: `refund` (`/refund`)

## 1. Header Metadata
- **Slug:** `refund`
- **URL Route:** `/refund`
- **File Path:** `website/refund.html` (`229` lines)
- **Category:** `legal`
- **Overall Grade:** **C-** *(Functional but Generic & Incomplete — clean 14-day positioning, but fails Competitor Swap Test, uses raw `🛡️` emoji, displays stale `October 2026` date, repeats the 14-day promise back-to-back, omits `support@sweeprvpn.com` despite saying "email us", omits PayPal/Google Play refund paths, omits the 30-day `£0.00` pause self-serve option, and locks draft-cookie visitors behind `Referer: /order`)*
- **Pillar Grades:**
  - **Pillar A (De-AI, Authenticity & Proof of Work):** `D`
  - **Pillar B (Content Quality & UX Writing):** `C`
  - **Pillar C (Visual Design & Signal-to-Noise):** `C`
  - **Pillar D (34 UI/UX Laws & Psychology):** `C-`
  - **Pillar E (SaaS Lifecycle, Technical UX & VPN Trust):** `C-`
- **Viewport Status (M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **HTTP Status:** `200` (or **`302 -> /order`** when `sweepr_order_draft=1` cookie is present without `Referer: /order` or `?noredirect=1`, `server.mjs:4634-4640`)
  - **`390×844` (Mobile):** `vw: 390`, `scrollWidth: 390`, `overflowPx: 0`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 3` (`maxCh: 43`, `medCh: 42`, `over75: 0`, `under45: 3`), `realContrastFailures: 0`, `tapTargets: 21 total` (`13 < 24×24px`, `15 < 44×44px`, `0 collisions`), `tables: 0`
  - **`768×1024` (Tablet):** `vw: 768`, `scrollWidth: 753`, `overflowPx: -15`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 3` (`maxCh: 83`, `medCh: 75`, `over75: 1`), `tapTargets: 21 total` (`13 < 24×24px`, `15 < 44×44px`)
  - **`1440×900` (Desktop):** `vw: 1440`, `scrollWidth: 1425`, `overflowPx: -15`, `navHeight: 73px`, `navOverlap: 0px`, `h1: 36px`, `h2: 24px`, `headingSkips: []`, `proseBlocks: 3` (`maxCh: 117`, `medCh: 111`, `over75: 3`), `tapTargets: 21 total` (`13 < 24×24px`, `15 < 44×44px`)

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `website/refund.html:145-167` **fails** almost completely: swapping `"SWEEPR VPN"` and `"Stripe"` lets any SaaS tool paste the entire policy word-for-word. Zero mention of WireGuard `.conf` / 3-device revocation on refund, `SWEEPR VPN (UK Sole Trader)` in the body, or SWEEPR's actual billing methods.
- **Proof of Work Gaps:**
  - Zero visual or interactive preview of the 1-click portal cancellation / 30-day pause modal (`dashboard.html:681-715`) — users have to trust the `"1-Click"` promise on faith instead of seeing the actual self-serve controls and direct `Open Customer Portal →` button.
- **Mechanism Over Adjectives:** Relies on commodity adjectives (`"no-quibble"` at `L8`, `"zero hassle"` at `L8`, `"no hassle, no complicated forms"` at `L146`) instead of concrete billing mechanics (Stripe/PayPal instant refund initiation, Google Play Store subscription management, 30-day pause option keeping router `.conf` keys intact).
- **AI Clichés Detected:**
  - Raw `🛡️` shield emoji in pill badge (`L139`, classic AI template tell per `charles-unslop` Pass 3).
  - `"no hassle, no complicated forms"` (`L146`) / `"no-quibble ... zero hassle"` (`L8`) generic SaaS boilerplate.
- **Cross-Page & Factual Truth Inconsistencies:**
  1. **Stripe-Only Omission (`L166`):** States *"Refunds are processed immediately through Stripe and typically appear on your bank or card statement within 3–5 business days."* Contradicts `/order` (`PayPal`, `Apple Pay`, `Google Pay`, `Link`, `Revolut Pay`, `Amazon Pay` per `protected-registry.json:2468-2476`) and `support.html:202` (**Google Play Billing** subscriptions are managed via Google Play, not Stripe!). Also omits pre-launch iOS StoreKit 2 note.
  2. **Missing Direct Email (`L166`):** Instructs users to *"or email us with the email address used at checkout"* without displaying **`support@sweeprvpn.com`** anywhere on the page!
  3. **Missing 30-Day Pause Alternative (`L154-162`):** `dashboard.html:697` and `server.mjs:5960` offer a 1-click **"Pause Subscription — 30 Days"** option keeping configs saved, yet `/refund` never mentions pausing before cancelling.
  4. **Stale Timestamp (`L143`):** Says `Last updated: October 2026`, whereas `privacy.html:139` and `warrant-canary.html:117` are `November 2026`.
  5. **Entity Name Omitted from Body:** Only footer `L191` lists `SWEEPR VPN (UK Sole Trader)`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence (`website/refund.html`) |
|---|---|---|---|
| **B1** | Front-load Information / Inverted Pyramid | **Needs Work** | `L145-147` callout box repeats Section 1 (`L151`) instead of front-loading the two actions users came for: **1) Stop renewal in 1 click (`/login`)**, **2) Get a 14-day refund (`support@sweeprvpn.com` / `/support`)**. |
| **B2** | Scannability (Headings, Bullets, Tables) | **Needs Work** | `3/3` prose blocks exceed `75ch` at `1440px` (`max 117ch`, `median 111ch`, `viewport-inspection.json`). Section 3 (`L166`) packs action instructions, 4 links, and Stripe timing into one unbulleted wall. |
| **B3** | Plain Everyday Language for Jargon | **Needs Work** | Clearly explains 14 calendar days, but blurs the difference between *cancelling future auto-renewal* (`L155-161`) vs *requesting a 14-day refund* (`L165-166`) vs *pausing 30 days* (`dashboard.html:697`). |
| **B4** | Action-Oriented Labels | **Needs Work** | Inline links (`SWEEPR VPN Customer Portal` at `L158`, `Support Page` at `L166`) lack a prominent action button (`Cancel or Pause in Portal →` / `Request 14-Day Refund →`). |
| **B5** | User Outcomes over Features | **Pass** | Focuses clearly on user control (`cancel anytime`, `never be billed again`, `100% returned`). |
| **B6** | Progressive Disclosure | **Needs Work** | Short page (`229` lines), but needs a clear 2-path summary card at top + separate Web (Stripe/PayPal) vs. Google Play refund rows below. |
| **B7** | Helpful Microcopy at Friction Points | **Fail** | Tells users to *"email us"* (`L166`) with **no email address**; omits what happens to active WireGuard `.conf` / 3-device seats after refund; omits PayPal and Google Play refund steps; omits whether `£1.99` 1st-month intro plans are also covered (yes per `L151`, needs explicit clarity). |
| **B8** | Consistent Voice & Tone | **Needs Work** | `🛡️` emoji (`L139`) and `"no hassle, no complicated forms"` (`L146`) sound like generic consumer SaaS rather than SWEEPR's calm, direct engineering tone. |
| **B9** | Conversational "You/Your" Framing | **Pass** | Direct `"you"` / `"your"` throughout (`L146-166`). |
| **B10** | Eliminate Redundancy | **Fail** | `L146` (`Our Promise`) and `L151` (`1. 14-Day Money-Back Guarantee`) state the exact same 14-day refund sentence back-to-back within 5 lines! |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:**
  - Clean mineral paper backdrop and emerald promise box (`L145-147`), `0` real contrast failures on main canvas.
  - **Prose Measure (`117ch` max / `111ch` median at `1440px`):** `3/3` prose blocks wrap past `75ch` (`L142` `prose max-w-none`).
  - **Emoji Icon Tell (`L139`):** Raw `🛡️` inside pill badge (`charles-unslop` Pass 3: replace emoji with clean SVG line icon or text-only mono `.rack-pill`).
  - **Dropdown Contrast Fail (`L68, L72, L76, L80`):** `#langDropdownMenu` uses `text-gray-400` on white (`~2.85:1`, WCAG 1.4.3 fail).
  - **Stale Cache-Busters (`L29, L37-39`):** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **Mobile Tap Targets (`390×844`):** `13` `< 24×24px`, `15` `< 44×44px` (footer `text-xs` links `16px` tall, `L174-186`).
- **What to Delete / Cut:**
  1. **Delete `🛡️` emoji** in the top pill badge (`website/refund.html:139`) — use `.rack-telemetry-bar` or a `14×14px` Lucide-style SVG shield icon.
  2. **Cut duplicate `"Our Promise"` repetition (`L146` vs `L151`)**: repurpose `L145-147` into a compact 2-path action summary (`Stop Future Billing` vs. `Get Money Back in 14 Days`) instead of repeating `L151` verbatim.
  3. **Cut `"—no hassle, no complicated forms"`** (`L146`) generic SaaS filler.
  4. **Delete `text-gray-400` in `#langDropdownMenu` (`L68, L72, L76, L80`)** -> `text-gray-600`; remove `max-w-none` (`L142`) so prose stays `<=65ch`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law / Principle | Verdict | Evidence (`website/refund.html` & M2) |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Needs Work** | Emoji pill (`L139`) + `117ch` walls (`L151, L166`) feel template-built rather than crafted. |
| | 2 | Common Region | **Needs Work** | Only `L145` uses a bordered box; Sections 1–3 float as raw paragraphs without action cards. |
| | 3 | Law of Proximity | **Pass** | Numbered steps (`L157-161`) sit tightly under `<h2>` (`L155`). |
| | 4 | Law of Prägnanz | **Needs Work** | Repeating the 14-day guarantee twice (`L146, L151`) adds noise without clarifying Cancel vs. Pause vs. Refund. |
| | 5 | Law of Similarity | **Pass** | Consistent `text-2xl font-bold` section headings (`L150, L155, L165`). |
| | 6 | Uniform Connectedness | **Pass** | Emerald callout box (`L145`) visually anchors the guarantee. |
| | 7 | Von Restorff Effect | **Needs Work** | No primary `btn-go` CTA stands out for `/login` (1-click cancel) or `/support` (refund request) — only underlined inline text links (`L158, L166`). |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Pass** | Simple 3-section policy. |
| | 9 | Chunking | **Needs Work** | `L166` merges Stripe, Support link, Terms, Privacy, and 3–5 day timing into one paragraph (`117ch`), omitting PayPal & Google Play. |
| | 10 | Cognitive Bias | **Needs Work** | Saying *"email us"* (`L166`) without showing the email address triggers suspicion of hidden friction ("dark pattern"). |
| | 11 | Cognitive Load | **Needs Work** | `3/3` prose blocks > `75ch` at `1440px` (`max 117ch`, `median 111ch`). |
| | 12 | Flow | **Fail** | **M2 Verified 302 Trap (`server.mjs:4634-4640`):** Draft-cookie visitors opening `/refund` outside direct `/order` `Referer` get bounced `302 -> /order`; plus `"email us"` (`L166`) forces hunting for `support@sweeprvpn.com` on `/support`. |
| | 13 | Goal-Gradient Effect | **Needs Work** | Section 2 shows 3 numbered steps (`L157-161`), while Section 3 (`L166`) has no numbered steps or direct `mailto:` link. |
| | 14 | Hick's Law | **Pass** | Only two user intents (Cancel vs Refund); adding a clear 2-card split simplifies choice. |
| | 15 | Mental Model | **Needs Work** | Buyers conflate "Cancel renewal" with "Refund my charge"; policy doesn't distinguish them clearly at the top or mention the 30-day pause option (`dashboard.html:697`). |
| | 16 | Miller's Law | **Pass** | 3 concise sections, 3 cancellation steps. |
| | 17 | Peak-End Rule | **Needs Work** | Ends on a bare sentence (`L166`) with no reassuring Portal CTA button or `support@sweeprvpn.com` contact card. |
| | 18 | Selective Attention | **Needs Work** | `🛡️` emoji draws eyes to a badge that repeats the `<title>`, while `support@sweeprvpn.com` is missing entirely. |
| | 19 | Serial Position Effect | **Needs Work** | First content block (`L146`) duplicates Section 1 (`L151`) instead of surfacing the 1-click portal button & email. |
| | 20 | Working Memory | **Pass** | Short enough (`142-168`) to hold in memory, though missing email forces tab-switching to `/support`. |
| | 21 | Zeigarnik Effect | **Pass** | Step-by-step portal instructions (`L157-161`) create a clear completion path. |
| **System & Design Principles (9)** | 22 | Doherty Threshold | **Pass** | Instant static page load. |
| | 23 | Fitts's Law | **Fail** | `15` targets `< 44×44px` and `13` `< 24×24px` at `390×844` (footer links `16px` tall; inline links inside prose; zero `48px` CTA buttons). |
| | 24 | Jakob's Law | **Pass** | Follows expected SaaS refund policy layout (Guarantee -> How to Cancel -> How to Request Refund). |
| | 25 | Occam's Razor | **Needs Work** | Duplicate promise (`L146` vs `L151`) and emoji (`L139`) add unnecessary redundancy. |
| | 26 | Paradox of the Active User | **Needs Work** | Users wanting an immediate refund want a `mailto:support@sweeprvpn.com` link and a `Cancel in Portal →` button immediately, not prose. |
| | 27 | Pareto Principle | **Needs Work** | Top 20% of actions (Portal login + `support@sweeprvpn.com` + Google Play link) aren't surfaced as primary buttons. |
| | 28 | Parkinson's Law | **Pass** | Concise page length (`229` lines). |
| | 29 | Postel's Law | **Needs Work** | Tells users to include checkout email (`L166`), yet provides no structured `mailto:?subject=14-Day%20Refund%20Request` or form link with prefilled intent. |
| | 30 | Tesler's Law | **Pass** | Self-serve 1-click cancellation in `/login` (`/dashboard`) absorbs cancellation complexity cleanly. |
| **Interaction & Conversion (4)** | 31 | Information Scent | **Needs Work** | Omits `support@sweeprvpn.com`, `/pricing`, and Google Play refund instructions (`support.html:202`). |
| | 32 | Visibility of System Status | **Needs Work** | `Last updated: October 2026` (`L143`) is stale vs `November 2026` on `/privacy` & `/warrant-canary`; doesn't clarify instant WireGuard seat revocation upon refund. |
| | 33 | Error Prevention | **Needs Work** | Omitting `PayPal` and `Google Play Billing` (`L166`) misleads Android/PayPal buyers into expecting Stripe card reversal rules; draft-cookie `302` blocks returning `/order` users. |
| | 34 | Fogg Behavior Model | **Needs Work** | Risk-reversal reduces purchase anxiety, but generic copy + missing direct email + `302` trap reduce pre-checkout confidence. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle & 4 Concepts:**
  - **Stages:** Stage 2 (*Checkout Risk Reversal*) & Stage 5 (*Retention / Save / Offboarding*).
  - **Time to Value (TTV):** Fast to read, but zero direct `Open Customer Portal →` button and missing `support@sweeprvpn.com` (`L166`) add unnecessary clicks.
  - **Self-Serve to Support Handoffs:** Links `/login` (`L158`) and `/support` (`L166`), yet omits `support@sweeprvpn.com` (`<!--email_off-->` required!) and omits Google Play's self-serve refund/cancel path (`play.google.com/store/account/subscriptions`).
  - **Lifecycle Messaging Alignment:** Matches `14-day money-back guarantee` and `1-click portal cancellation` (`protected-registry.json:2388`), including £1.99 intro offer eligibility (`L151`). **Drifts** by omitting the 30-day pause option (`dashboard.html:697` / `server.mjs:5960`), PayPal, and Google Play (`L166`).
  - **Involuntary Churn Prevention / Voluntary Save Flow:** Should explicitly highlight the **30-day pause (configs & router keys preserved)** option in Section 2 (`L154-162`) so travellers/seasonal users pause instead of cancelling permanently.
- **Responsiveness (`1440 / 768 / 390`):** `0px` horizontal overflow across all 3 viewports; `3/3` prose blocks >`75ch` at `1440px` (`max 117ch`, `median 111ch`); `13` `<24px` and `15` `<44px` tap targets at `390px`. Shared `nav.js:530` `#mobileNavDrawer` leak applies.
- **Privacy / Legal Irony Check:**
  - `server.mjs:4634-4640` returns `302 -> /order` on `/refund` when `sweepr_order_draft=1` is set and `Referer` does not include `/order` — blocking refund-policy inspection for returning visitors.
  - `L40-47` loads GA4 (`G-7D28EEMNXX`) `[TRIBUNAL_CANDIDATE: crm_id:220]`.
  - Entity `SWEEPR VPN (UK Sole Trader)` appears in footer (`L191`); add to body (`L151`/`L166`).
- **OS / Edge States & SEO / CWV / WCAG 2.2 AA:**
  - `<title>` (`49` chars), `<meta description>` (`148` chars), canonical (`L10`), `speculationrules` (`L193-227`).
  - **WCAG 2.2 AA:** Fails **2.5.8 Target Size** (`13` `<24×24px` at `390px`) and **1.4.3 Contrast** in open `#langDropdownMenu` (`text-gray-400` at `L68, L72, L76, L80`). Stale asset hashes (`L29, L37-39`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Promise Callout Box (`website/refund.html:146`)
- **Before (`L146`):**
  `"Our Promise: You are eligible for a full 100% refund within 14 days of any charge if you are not completely satisfied with SWEEPR VPN Pro—no hassle, no complicated forms."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace generic `"Our Promise ... no hassle, no complicated forms"` with concrete 2-path summary (1-Click Cancel/Pause vs. 14-Day Refund) so it doesn't duplicate `L151`.
  - *Round 2 (Critique — Pillar A, B1, B4, B10):* Ensure it highlights *both* self-serve cancellation/30-day pause in `/login` AND the 14-day refund window, without hype.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Crisp, non-redundant summary giving immediate clarity and zero AI fluff.
- **Final Iterated Rewrite:**
  `"Quick Summary: Cancel auto-renewal or pause for 30 days in 1 click inside the Customer Portal (/login), or request a full 100% refund within 14 calendar days of any charge—covered across all plans including the £1.99 1st-Month Intro Offer."`

### Item 2 — Section 1 Guarantee (`website/refund.html:151`)
- **Before (`L151`):**
  `"Every SWEEPR VPN subscription and introductory activation is backed by a full 14-day money-back guarantee. If SWEEPR VPN does not meet your expectations for any reason, simply request a refund within 14 calendar days of your initial purchase or renewal charge, and we will return 100% of the payment to your original payment method."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Tighten wordy `54`-word paragraph (`117ch`), name `SWEEPR VPN (UK Sole Trader)`, and explain what happens to device seats on refund.
  - *Round 2 (Critique — Pillar B2, B3, B7):* Clarify that WireGuard peers/license keys deactivate immediately once a refund is issued, and note Google Play's separate billing flow.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Specific, plain-spoken, removes repetition with `L146`.
- **Final Iterated Rewrite:**
  `"Every SWEEPR VPN (UK Sole Trader) web subscription—including Monthly, 6-Monthly, Yearly, Wi-Fi Radar Add-On, and 1st-Month Intro activations—is covered by a 14-calendar-day money-back guarantee on both initial orders and renewals. Request a refund within 14 days of any charge and we return 100% to your original payment method (refunded licenses deactivate immediately)."`

### Item 3 — Section 3 Refund Request & Processors (`website/refund.html:166`)
- **Before (`L166`):**
  `"To request a refund within 14 days of a charge, visit our Support Page or email us with the email address used at checkout, or review our Terms of Service and Privacy Policy. Refunds are processed immediately through Stripe and typically appear on your bank or card statement within 3–5 business days."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add explicit `support@sweeprvpn.com` (`<!--email_off-->`), add `PayPal` and `Google Play Billing` (per `support.html:202`), and separate actions into scannable bullets.
  - *Round 2 (Critique — Pillar A Truth, B2, B4, B7):* Don't bury `Terms` and `Privacy` links inside the refund instruction sentence; move legal cross-links cleanly below and keep pre-launch iOS note accurate.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Every payment rail (Stripe/Cards/Apple Pay/Google Pay/Link/Revolut/Amazon Pay, PayPal, Google Play) is accurate and actionable.
- **Final Iterated Rewrite:**
  `"Web orders (Stripe, Apple Pay, Google Pay, Link, Revolut Pay, Amazon Pay, and PayPal): Submit a request via our Support Center (/support) or email <!--email_off-->support@sweeprvpn.com<!--/email_off--> from your checkout email address. Refunds are issued immediately and typically settle within 3–5 business days (instant to 48 hours for PayPal). Google Play purchases (com.sweepr.vpn): Cancel or request a refund directly inside your Google Play account subscriptions (native iOS App Store billing is pre-launch / not yet live)."`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Preserve `SWEEPR VPN (UK Sole Trader)`, GA4 disclosure compatibility, and pre-launch iOS StoreKit 2 accuracy; keep `14-day money-back guarantee & 1-click portal cancellation` (`protected-registry.json:2388`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Wrap added `support@sweeprvpn.com` in `<!--email_off-->...<!--/email_off-->` (`L166`); preserve `#mobileNavDrawer` and `overflow-x-hidden`.

---

## 9. Actionable Fixes
1. **[P0] Exempt `/refund` unconditionally from `sweepr_order_draft=1` 302 redirect (`website/server.mjs:4634-4640`)** — *Effort: Low | Impact: High* — Allow direct/new-tab access without `Referer: /order`.
2. **[P0] Fix payment processor omission & missing `support@sweeprvpn.com` (`website/refund.html:166`)** — *Effort: Low | Impact: High* — Add `<!--email_off--><a href="mailto:support@sweeprvpn.com">support@sweeprvpn.com</a><!--/email_off-->`, explicitly document Stripe/Cards/Wallets, PayPal, and Google Play (`com.sweepr.vpn`), and note pre-launch iOS billing.
3. **[P1] Add 30-day pause mention (`dashboard.html:697`) + direct `btn-go` CTA to `/login` (`L154-162`), remove `🛡️` emoji (`L139`), de-duplicate `L146` vs `L151`, and update `October 2026` -> `November/December 2026` (`L143`)** — *Effort: Low | Impact: High*.
4. **[P1] Constrain prose `<=65ch`, fix `#langDropdownMenu` `text-gray-400` (`L68,72,76,80`), enlarge mobile footer targets (`L174-186`), and update stale hashes (`L29,37-39`)** — *Effort: Low | Impact: Med* — Sync to `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
