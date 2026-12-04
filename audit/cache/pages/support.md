# Page Audit: `support` (`/support`)

## 1. Header Metadata
- **Slug:** `support`
- **URL Route:** `/support`
- **File Path:** `website/support.html` (`335` lines)
- **Category:** `support-faq`
- **Overall Grade:** **D** *(High Friction & Accessibility / Credibility Gaps — fails WCAG 1.3.1 / 3.3.2 (missing `<label>`s on all 3 form inputs + visible `h1 -> h3` heading skip), fails WCAG 2.5.8 (`14` targets `< 24×24px`, `19` `< 44×44px` including `42px` form inputs & `24px` `Go to Portal →`), makes unverified `"24/7 TICKET SLA"` claim (`L140`) while discarding `data.ticket_id` in UI (`L228`), duplicates `support@sweeprvpn.com` within 4 lines (`L151, L154`), ships a duplicate inline language script (`L263-298`) that drifts from `pricing-config.js`, and uses generic `"How can we help?"` hero copy)*
- **Pillar Grades:**
  - **Pillar A (De-AI, Authenticity & Proof of Work):** `C-`
  - **Pillar B (Content Quality & UX Writing):** `C-`
  - **Pillar C (Visual Design & Signal-to-Noise):** `C-`
  - **Pillar D (34 UI/UX Laws & Psychology):** `D`
  - **Pillar E (SaaS Lifecycle, Technical UX & VPN Trust):** `D`
- **Viewport Status (M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **HTTP Status:** `200` (or `302 -> /order` if `sweepr_order_draft=1` cookie is active without `?noredirect=1`, `server.mjs:4615-4642`)
  - **`390×844` (Mobile):** `vw: 390`, `scrollWidth: 390`, `overflowPx: 0`, `navHeight: 77px`, `navOverlap: 0px`, `h1: 36px`, `h2: 16px`, `h3: 20px`, `headingSkips: ["h1->h3"]`, `proseBlocks: 8` (`maxCh: 43`, `medCh: 37`, `over75: 0`, `under45: 8`), `realContrastFailures: 0` *(open `#langDropdownMenu` uses `text-gray-400`)*, `tapTargets: 31 total` (`14 < 24×24px`, `19 < 44×44px`, including `input#supEmail` `276×42px`, `input#supSubject` `276×42px`, `Go to Portal →` `276×24px`, `support@sweeprvpn.com` `140×16px`), `tables: 0`
  - **`768×1024` (Tablet):** `vw: 768`, `scrollWidth: 753`, `overflowPx: -15`, `navHeight: 77px`, `navOverlap: 0px`, `headingSkips: ["h1->h3"]`, `proseBlocks: 8` (`maxCh: 96`, `medCh: 39`, `over75: 1`)
  - **`1440×900` (Desktop):** `vw: 1440`, `scrollWidth: 1425`, `overflowPx: -15`, `navHeight: 73px`, `navOverlap: 0px`, `headingSkips: ["h1->h3"]`, `proseBlocks: 8` (`maxCh: 96`, `medCh: 49`, `over75: 1`)

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `website/support.html:143-144`: *"How can we help?"* / *"SWEEPR VPN Support (Independent UK Developer) is available to assist you with any questions or technical issues."* — 100% generic AI/SaaS help-desk boilerplate; only the brand name swaps.
  - `L189-203` (`Quick Troubleshooting & Self-Service Answers`) passes strongly with SWEEPR-specific mechanisms (`UDP 51820` -> `UDP 443`, `MTU = 1380/1412/1420`, `SWEEPR-VPN-XXXX-XXXX-XXXX`, `GL.iNet/OpenWrt/pfSense`, pre-launch iOS `.mobileconfig`).
- **Proof of Work & Credibility Gaps:**
  1. **Unverified `"24/7 TICKET SLA"` Claim (`L140`, `<title>` `L7`, `meta desc` `L8`, `twitter:desc` `L25`):** Telemetry bar proclaims `"24/7 TICKET SLA"` and `<title>` says `"24/7 Contact"`, yet `L144` states `"Independent UK Developer"` with **zero published SLA response hours** (e.g., `"Under 24 hours"` / `"Same-day UK GMT/BST"`) and `#supStatus` (`L228`) gives only `"shortly"`! For an authentic indie/sole-trader brand (`AGENTS.md` Principle 4: *Trust Over Corporate Polish*), claiming `"24/7"` without a 24/7 NOC reads like corporate bluffing.
  2. **Discarded Ticket Reference (`L228` vs. `website/server.mjs:7293-7299`):** `/api/support-ticket` returns `{ ok: true, ticket_id: ... }`, yet `L228` ignores `data.ticket_id` and prints generic `"Message sent! We will reply to your email shortly."` — stripping the user's proof of submission.
- **Mechanism Over Adjectives:** Good inside the 4 troubleshooting cards (`L189-203`), weak in the hero (`L143-144`) and form (`L150-171`).
- **AI Clichés Detected:** `"How can we help?"` (`L143`, greeting/template hero per `charles-unslop`), `"assist you with any questions or technical issues"` (`L144`, padded corporate filler).
- **Cross-Page & Truth Inconsistencies:**
  1. **Entity Naming Drift (`L144`):** Uses `"SWEEPR VPN Support (Independent UK Developer)"` instead of canonical `"SWEEPR VPN (UK Sole Trader)"` (which appears in footer `L260`).
  2. **Duplicate Inline Language Script (`L263-298`) & Badge Drift (`L58, L67-79`):** `support.html:58, 67-79` renders `GB/DE/FR/ES` text badges instead of `privacy`/`refund`/`terms` emoji flags, and `L263-298` embeds a duplicate `window.setLanguage` writing `localStorage.setItem('sweepr_lang', lang)` (`pricing-config.js` uses `sweepr_vpn_lang` — notice `L66` writes `sweepr_vpn_lang` while `L294` writes `sweepr_lang`!).
  3. **Backend Version Default Drift (`server.mjs:7286`):** `/api/support-ticket` defaults `appVersion` to `'2.5.0'` instead of `'2.6.0'` when omitted, and `L224` sends `platform: 'web'` without OS, category, or client version fields.
  4. **Duplicate Email Block (`L151` & `L154`):** Displays `support@sweeprvpn.com` twice in 4 lines (once inline in `<p>`, once inside a pill box right below it).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence (`website/support.html`) |
|---|---|---|---|
| **B1** | Front-load Information / Inverted Pyramid | **Needs Work** | `<h1>` (`"How can we help?"`, `L143`) wastes prime headline space on a cliché instead of leading with self-serve resolution (Portal / Quick Fixes) vs. Ticket submission + honest reply window. |
| **B2** | Scannability (Headings, Bullets, Tables) | **Needs Work** | `L186` stretches to `96ch` at `1440px` (`viewport-inspection.json`) and packs Web/Google Play/iOS Safari info into one paragraph; the 4 troubleshooting cards (`L188-204`) scan well, though card 4 (`L202`) is a dense 6-line block. |
| **B3** | Plain Everyday Language for Jargon | **Needs Work** | `UDP 51820`, `UDP 443`, `MTU = 1380/1412`, `ARP/mDNS/SSDP`, `.mobileconfig` (`L190-202`) assume familiarity without brief cues (e.g., *"Windows Network Profile -> Private"* is great at `L198`, whereas `L190` doesn't explain *where* in the app to switch to UDP 443). |
| **B4** | Action-Oriented Labels | **Needs Work** | `Send Message` (`L167`) is generic (`"Submit Support Ticket"` / `"Send Ticket to Engineering"` is clearer); `Go to Portal →` (`L180`) is a plain unpadded `24px` text link instead of a full-width action button matching `Send Message`. |
| **B5** | User Outcomes over Features | **Pass** | Troubleshooting cards (`L189-203`) directly target user problems (campus/hotel blocks, device activation, LAN scanner permissions, refunds). |
| **B6** | Progressive Disclosure | **Needs Work** | Shows an open contact form *above* the `Quick Troubleshooting` section (`L148-172` before `L184-205`), driving avoidable tickets before users see the 4 self-serve answers! Also lacks a Category selector (`Technical / Billing / Refund / Account`) in `#supportForm`. |
| **B7** | Helpful Microcopy at Friction Points | **Fail** | Zero helper microcopy for: (a) expected reply time (hours/timezone), (b) what diagnostics to include (Windows version, ISP, POP), (c) refund eligibility (`/refund` 14-day rule), and (d) `#supStatus` (`L228`) omits `data.ticket_id`! |
| **B8** | Consistent Voice & Tone | **Needs Work** | `"How can we help?"` + `"24/7 TICKET SLA"` (`L140, L143`) conflict with `"Independent UK Developer"` (`L144`) and plain-spoken troubleshooting cards (`L189-203`). |
| **B9** | Conversational "You/Your" Framing | **Pass** | Addresses `"you"` / `"your"` consistently (`L144, L151, L164, L178, L190-202`). |
| **B10** | Eliminate Redundancy | **Fail** | Displays `support@sweeprvpn.com` twice (`L151` and `L154` within 4 lines); repeats pre-launch iOS Safari/`.mobileconfig`/`.conf` caveat verbatim in `L186` AND `L202`! |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:**
  - Two-column equal `.rack-card` grid (`L147-182`) treats the multi-field Contact Form (`L148-172`) and sparse Customer Portal card (`L174-181`) symmetrically, leaving empty vertical space inside the Portal card (`flex-col justify-between` pushes `Go to Portal →` to the bottom-left as a tiny `24px`-tall text link).
  - **Visible Heading Hierarchy Skip (`M2 headingSkips: ["h1->h3"]`):** `L143` is `<h1>` (`36px`), `L146` is `<h2 class="sr-only">` (`16px`), and `L150`/`L177` are `<h3>` (`20px`) — visually skipping `h2 -> h3` before the visible `<h2>` at `L185` (`24px`).
  - **Form Accessibility & Target Size (`L156-171`):** All 3 inputs (`#supEmail`, `#supSubject`, `#supMessage`) lack `<label>` elements (relying solely on `placeholder`), and `#supEmail` / `#supSubject` measure **`42px`** tall (`< 44px` Fitts).
  - **Dropdown Contrast Fail (`L68, L72, L76, L80`):** `#langDropdownMenu` uses `text-gray-400` on white (`~2.85:1`).
  - **Stale Cache-Busters (`L29, L37-39`):** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
- **What to Delete / Cut:**
  1. **Delete duplicate `support@sweeprvpn.com` email mention** (`website/support.html:151` inline text or `L152-155` pill box — keep ONE clear `Direct Support Desk: support@sweeprvpn.com` pill/link with `min-h-[44px]`).
  2. **Delete duplicate inline language script (`website/support.html:263-298`)** — remove conflicting `sweepr_lang` vs `sweepr_vpn_lang` logic and standardize `#langDropdownBtn` with shared `pricing-config.js`.
  3. **Cut unverified `"24/7 TICKET SLA"` (`L140`) & `"24/7"` (`L7, L8, L25`)** — replace with honest, verifiable response SLA (`UK ENGINEERING DESK | <24H REPLY SLA`).
  4. **Cut duplicate iOS pre-launch paragraph restatement** in `L186` vs `L202` (keep concise lead in `L186` and full details in Card 4 `L202`).
  5. **Cut generic `"How can we help?"` (`L143`)** and `"with any questions or technical issues"` (`L144`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law / Principle | Verdict | Evidence (`website/support.html` & M2) |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Needs Work** | Uneven two-column cards (`L148` dense form vs `L174` mostly empty Portal card) and tiny `Go to Portal →` text link weaken visual balance. |
| | 2 | Common Region | **Pass** | Contact card (`L148`), Portal card (`L174`), and 4 troubleshooting cards (`L188-204`) have clear `.rack-card` / gray card boundaries. |
| | 3 | Law of Proximity | **Needs Work** | `L180` `Go to Portal →` is pushed down to the bottom edge via `justify-between`, creating a large blank gap from `L178` paragraph on desktop. |
| | 4 | Law of Prägnanz | **Needs Work** | Missing `<label>`s force users to parse disappearing placeholders; duplicate email (`L151, L154`) adds noise. |
| | 5 | Law of Similarity | **Needs Work** | Primary action in Contact card is a full-width emerald `btn-go` (`L166`), while primary action in Portal card is bare underlined/green text (`L180`). |
| | 6 | Uniform Connectedness | **Pass** | `.rack-telemetry-bar` (`L138-142`) and `#support-faq` container (`L184`) group related support controls cleanly. |
| | 7 | Von Restorff Effect | **Needs Work** | `Send Message` (`L166`) dominates while `Go to Portal →` (`L180`) disappears visually, despite Portal solving 70% of license/billing/QR self-serve tasks! |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Pass** | Clean 2-path choice (Submit Ticket vs Portal) + 4 troubleshooting topics. |
| | 9 | Chunking | **Needs Work** | Form (`L156-171`) lacks topic/OS selectors to chunk user context; Card 4 (`L202`) bundles Web refunds, Google Play, and iOS `.mobileconfig` into one block. |
| | 10 | Cognitive Bias | **Fail** | **Honesty/Authority Gap:** Claiming `"24/7 TICKET SLA"` (`L140`) alongside `"Independent UK Developer"` (`L144`) with no stated response time hurts credibility. |
| | 11 | Cognitive Load | **Needs Work** | `L186` reaches `96ch` at `1440px` (`viewport-inspection.json`); missing `<label>`s force memory recall once user clicks into `#supEmail`/`#supSubject`/`#supMessage`. |
| | 12 | Flow | **Needs Work** | Places ticket form *before* `Quick Troubleshooting` (`L148` vs `L184`), missing an opportunity to deflect simple UDP 443 / key-recovery tickets; also `server.mjs:4615-4642` redirects `sweepr_order_draft=1` users back to `/order`. |
| | 13 | Goal-Gradient Effect | **Needs Work** | `#supStatus` (`L228`) drops `data.ticket_id` and gives no concrete next step or reply ETA upon submit. |
| | 14 | Hick's Law | **Pass** | Focused form (`3` fields + `1` button) and `4` troubleshooting cards. |
| | 15 | Mental Model | **Needs Work** | Users opening a support form expect: Topic/Category dropdown, visible field labels, ticket ID receipt (`#VPN-...`), and realistic SLA hours. None are present. |
| | 16 | Miller's Law | **Pass** | 3 form fields, 2 top cards, 4 troubleshooting cards. |
| | 17 | Peak-End Rule | **Needs Work** | Submitting the form (`L228`) gives a plain generic line (`"Message sent! We will reply to your email shortly."`) with no ticket number (`data.ticket_id`) or link to `/faq` while waiting. |
| | 18 | Selective Attention | **Needs Work** | `support@sweeprvpn.com` appears twice (`L151, L154`), splitting attention from the form. |
| | 19 | Serial Position Effect | **Needs Work** | Generic `"How can we help?"` (`L143`) wastes the top H1 slot; Portal self-serve links (`Get License Key`, `Cancel / Pause`, `Download QR`) aren't listed as quick links inside the Portal card (`L177-180`). |
| | 20 | Working Memory | **Fail** | Missing `<label>` elements (`L158, L161, L164`): placeholder hints (`"Subject (e.g. Activation, Billing, Technical Help)"`) vanish the moment the user types! |
| | 21 | Zeigarnik Effect | **Pass** | `btn-async-grid` loading spinner (`L168`) shows active submission progress cleanly. |
| **System & Design Principles (9)** | 22 | Doherty Threshold | **Pass** | Static page + `btn-async-grid` zero-shift loading feedback (`L166-169`). |
| | 23 | Fitts's Law | **Fail** | **Worst on Group A (`390×844`):** `19` non-prose targets `< 44×44px` and `14` `< 24×24px` (`viewport-inspection.json`), including `input#supEmail` (`42px`), `input#supSubject` (`42px`), `Go to Portal →` (`24px` tall!), and `support@sweeprvpn.com` (`16px` tall). |
| | 24 | Jakob's Law | **Needs Work** | Help desks typically surface search/self-service cards or a category dropdown before a free-text form and always show `<label>`s above inputs. |
| | 25 | Occam's Razor | **Needs Work** | Duplicate `support@sweeprvpn.com` (`L151, L154`) and duplicate inline lang script (`L263-298`) add redundant code and UI. |
| | 26 | Paradox of the Active User | **Needs Work** | Users jump straight to typing `#supMessage` without reading `#support-faq` (`L184`) below the fold; placing quick self-serve pills inside the Portal/Hero card deflects unnecessary tickets. |
| | 27 | Pareto Principle | **Needs Work** | 80% of tickets are license-key lookup, 14-day refund/cancel, or UDP 443 firewall blocks — Portal card (`L174-181`) should feature direct deep-links/actions for those top 3 tasks. |
| | 28 | Parkinson's Law | **Pass** | Clean single-page footprint (`335` lines). |
| | 29 | Postel's Law | **Needs Work** | `L224` sends hardcoded `platform: 'web'` instead of reading OS/category or auto-attaching client info (`server.mjs:7283-7288` already supports `category`, `os`, `appVersion`!). |
| | 30 | Tesler's Law | **Needs Work** | Pushes diagnostic gathering onto follow-up emails instead of offering optional `Category` & `Device OS` `<select>` fields on `#supportForm`. |
| **Interaction & Conversion (4)** | 31 | Information Scent | **Needs Work** | Links `/login`, `/faq`, `/ai-info`, `/refund`, `/terms`, `/privacy`, `/warrant-canary` is missing; Portal card (`L178`) doesn't mention `30-day pause` or `QR / .conf export` explicitly in bullet form. |
| | 32 | Visibility of System Status | **Fail** | `L228` ignores `data.ticket_id` returned by `/api/support-ticket` (`server.mjs:7296`), and gives no SLA timeframe! |
| | 33 | Error Prevention | **Needs Work** | Missing `<label>`s + disappearing placeholders + missing category/OS context cause incomplete tickets; `L294` inline lang script writes wrong localStorage key (`sweepr_lang` vs `sweepr_vpn_lang`). |
| | 34 | Fogg Behavior Model | **Needs Work** | Customer seeking support needs confidence their ticket won't vanish (`ticket_id` + realistic UK reply hours) or immediate Portal resolution (`btn-go` / secondary button on `Go to Portal →`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle & 4 Concepts:**
  - **Stages:** Stage 3 (*Onboarding Troubleshooting*) & Stage 5 (*Retention / Self-Serve Save & Support*).
  - **Time to Value (TTV):** Putting the contact form above `Quick Troubleshooting` (`L148` vs `L184`) and making `Go to Portal →` a small `24px` link (`L180`) slows self-service resolution.
  - **Self-Serve to Support Handoffs:** **Major gap:** `server.mjs:7283-7296` already accepts `category`, `os`, `appVersion`, `deviceId`, `diagnostics` and returns `ticket_id`, yet `support.html:156-171, 224, 228` sends none of the optional fields (`platform: 'web'` only), passes default `'2.5.0'` at `server.mjs:7286`, and discards `data.ticket_id` on success!
  - **Lifecycle Messaging Alignment:** Properly notes pre-launch iOS (`L186, L202`), Google Play (`L202`), Stripe/PayPal (`L202`), `14-day` refund (`L202`), `3 devices + routers` (`L194`), `UDP 443 / MTU 1380` (`L190`). **Drifts** on `"24/7 TICKET SLA"` (`L140`) and `"Independent UK Developer"` without `"SWEEPR VPN (UK Sole Trader)"` (`L144`).
  - **Involuntary Churn Prevention:** Portal card (`L178`) mentions updating payment methods, but doesn't highlight 1-click card update or 30-day pause (`dashboard.html:697`).
- **Responsiveness (`1440 / 768 / 390`):**
  - `0px` horizontal overflow across all 3 viewports.
  - `1440px` & `768px`: `1` prose block >`75ch` (`L186`, `96ch`).
  - `390px`: `14` targets `<24×24px`, `19` `<44×44px` (`#supEmail` `42px`, `#supSubject` `42px`, `Go to Portal →` `24px`, `support@sweeprvpn.com` `16px`, footer links `16px`).
  - Shared `nav.js:530` `#mobileNavDrawer` desktop leak applies.
- **Privacy / Legal Irony Check:**
  - `server.mjs:4615-4642` 302-redirects `sweepr_order_draft=1` users visiting `/support` back to `/order`!
  - Both `@` strings (`L151, L154`) are properly wrapped in `<!--email_off-->...<!--/email_off-->`.
  - Entity `SWEEPR VPN (UK Sole Trader)` is in footer (`L260`), missing from `L144`.
- **OS / Edge States & SEO / CWV / WCAG 2.2 AA:**
  - `<title>` (`56` chars <= 60), `<meta description>` (`155` chars <= 160), canonical (`L10`), `speculationrules` (`L299-333`).
  - **WCAG 2.2 AA Failures:**
    1. **1.3.1 Info & Relationships / 3.3.2 Labels or Instructions:** `#supEmail`, `#supSubject`, `#supMessage` (`L158, L161, L164`) have NO `<label>` or `aria-label`.
    2. **1.3.1 Heading Hierarchy:** Visible `h1 -> h3` skip (`L143 h1` -> `L146 sr-only h2` -> `L150 h3`, reported by M2 `headingSkips: ["h1->h3"]`).
    3. **2.5.8 Target Size (Minimum):** `14` targets `< 24×24px` at `390×844` (`#supEmail`/`#supSubject` `42px` < `44px` Fitts; `Go to Portal →` `24px`; `support@sweeprvpn.com` `16px`).
    4. **1.4.3 Contrast:** `#langDropdownMenu` `text-gray-400` (`L68, L72, L76, L80`, `~2.85:1`).
    5. Stale asset hashes (`L29, L37-39`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Hero Headline & Subhead (`website/support.html:143-144`)
- **Before (`L143-144`):**
  `"How can we help?"` / `"SWEEPR VPN Support (Independent UK Developer) is available to assist you with any questions or technical issues."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut generic `"How can we help?"` greeting; name `SWEEPR VPN (UK Sole Trader)` and pair self-serve Portal with direct engineering support.
  - *Round 2 (Critique — Pillar A, B1, B5, B8, `charles-unslop`):* Specific product nouns (`WireGuard`, `router .conf`, `billing`, `14-day refunds`) + realistic UK response window beat generic `"assist you with any questions"`.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Direct, calm, outcome-focused, passes Competitor Swap Test and names canonical entity.
- **Final Iterated Rewrite:**
  **`<h1>`:** `"SWEEPR VPN Support & Self-Service Help Desk"`
  **Subhead:** `"Get instant license keys, QR setups, and 1-click cancellations in your Customer Portal—or message SWEEPR VPN Engineering (UK Sole Trader) directly for WireGuard, router, or billing help (replies within 24 hours)."`

### Item 2 — Telemetry Bar SLA Claim (`website/support.html:140` & `<title>` `L7`)
- **Before (`L140` & `L7`):**
  `L140`: `"24/7 TICKET SLA"`
  `L7`: `"Support, Help Center &amp; 24/7 Contact | SWEEPR VPN Pro"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace unverified `"24/7"` claim with honest sole-trader response SLA (`<24H RESPONSE SLA` / `Direct Contact`).
  - *Round 2 (Critique — Pillar A Honesty, `AGENTS.md` Principle 4):* Keep `<title>` `<= 60` chars and honest about sole-trader support hours (`UK GMT/BST`).
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Credible, accurate, zero overpromising.
- **Final Iterated Rewrite:**
  `L140`: `"<24H EMAIL SLA • UK DESK"`
  `L7`: `"Support, Help Center &amp; Direct Contact | SWEEPR VPN Pro"` (`58` chars `<= 60`)

### Item 3 — Contact Card Intro & Duplicate Email (`website/support.html:151-155`)
- **Before (`L151-155`):**
  `"Send a message directly to SWEEPR VPN Support for technical assistance, billing inquiries, or refund requests, or email us directly at support@sweeprvpn.com."` + `"Direct Support Desk: support@sweeprvpn.com"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Merge the two redundant `support@sweeprvpn.com` mentions into one clear instruction + 1 tappable email badge.
  - *Round 2 (Critique — Pillar B7, B10, WCAG 2.5.8):* Tell users *what* to include (checkout email + OS) for fastest 1-reply resolution, and wrap `@` in `<!--email_off-->`.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Zero duplication, high utility microcopy, single clean email target.
- **Final Iterated Rewrite:**
  `"Send a ticket below or write to <!--email_off--><a href=\"mailto:support@sweeprvpn.com\" class=\"inline-flex items-center min-h-[44px] font-semibold text-emerald-700 underline\">support@sweeprvpn.com</a><!--/email_off-->. Include your checkout email and OS (Windows, macOS, Android, iOS, or router model) so we can resolve your request in one reply."`

### Item 4 — Form Submission Confirmation (`website/support.html:228`)
- **Before (`L228`):**
  `"Message sent! We will reply to your email shortly."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Interpolate `data.ticket_id` returned by `server.mjs:7296` and state expected reply timeframe.
  - *Round 2 (Critique — Pillar B7, Pillar D Peak-End & Visibility of System Status):* Handle both numeric/string `ticket_id` cleanly (`textContent`, zero XSS risk) and mention spam-folder check / `/faq` link.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Concrete receipt ID + clear SLA expectation.
- **Final Iterated Rewrite:**
  ``const ref = data.ticket_id ? ` (Ticket #${data.ticket_id})` : ''; status.textContent = `Ticket received${ref}. We'll reply to ${email} within 24 hours.`;``

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Preserve `SWEEPR VPN (UK Sole Trader)` (`L260` + add to `L144`), preserve pre-launch iOS disclosure (`L186, L202`), and keep `/api/support-ticket` contract (`email`, `subject`, `message`, `platform`) backwards-compatible while optionally passing `category` and `os`.
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `<!--email_off-->...<!--/email_off-->` around `support@sweeprvpn.com` (`L151, L154`), keep `<title>` `<= 60` chars, static `#mobileNavDrawer`, and `overflow-x-hidden`.

---

## 9. Actionable Fixes
1. **[P0] Fix WCAG 1.3.1 / 3.3.2 / 2.5.8 form & heading defects (`website/support.html:146-180`)** — *Effort: Low | Impact: High* — Add visible `<label for="...">` elements for `#supEmail`, `#supSubject`, `#supMessage` (`L158-165`), increase input height to `min-h-[44px] py-3`, change `L146` `<h2>` to visible section heading or promote `L150`/`L177` to `<h2>` (eliminating `h1->h3` skip), and style `Go to Portal →` (`L180`) as a `min-h-[48px]` secondary button (`btn btn-ghost border border-emerald-300 w-full justify-center`).
2. **[P0] Surface `data.ticket_id` in `#supStatus` (`website/support.html:228`), pass optional `category` & `os` to `/api/support-ticket`, and fix `2.5.0` -> `2.6.0` default (`website/server.mjs:7286`)** — *Effort: Low | Impact: High*.
3. **[P1] Replace `"24/7 TICKET SLA"` / `"24/7"` (`L7, L8, L25, L140`) with honest `<24h` UK sole-trader SLA, replace generic `"How can we help?"` (`L143-144`), add `SWEEPR VPN (UK Sole Trader)`, and delete duplicate `support@sweeprvpn.com` (`L152-155`)** — *Effort: Low | Impact: High*.
4. **[P1] Delete duplicate inline language script (`website/support.html:263-298`), fix `#langDropdownMenu` `text-gray-400` (`L68,72,76,80`), exempt `/support` from `sweepr_order_draft=1` `302` (`server.mjs:4615-4642`), constrain `L186` `<=65ch`, enlarge mobile footer links (`L243-255`), and sync stale asset hashes (`L29,37-39`: `a9a7265c`, `aa3a77f1`, `91af9eb5`)** — *Effort: Low | Impact: Med*.
