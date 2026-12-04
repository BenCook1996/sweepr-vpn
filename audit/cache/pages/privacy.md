# Page Audit: `privacy` (`/privacy`)

## 1. Header Metadata
- **Slug:** `privacy`
- **URL Route:** `/privacy`
- **File Path:** `website/privacy.html` (`289` lines)
- **Category:** `legal`
- **Overall Grade:** **D** *(Credibility-Harming / High Friction on a Privacy Policy — cites wrong section for GA4 (`Section 4` instead of `Section 5`), discloses two phantom IP-lookup APIs (`Country.is`, `GeoJS`) absent from the codebase, omits 4 of 7 supported currencies and 3 live payment methods, omits Data Controller identity & tracking cookies in the policy body, traps checkout users via `302 -> /order` when `Referer` is stripped, and fails contrast in `#langDropdownMenu`)*
- **Pillar Grades:**
  - **Pillar A (De-AI, Authenticity & Proof of Work):** `D`
  - **Pillar B (Content Quality & UX Writing):** `C-`
  - **Pillar C (Visual Design & Signal-to-Noise):** `C`
  - **Pillar D (34 UI/UX Laws & Psychology):** `D`
  - **Pillar E (SaaS Lifecycle, Technical UX & VPN Trust):** `D`
- **Viewport Status (M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **HTTP Status:** `200` (with `?noredirect=1` or `Referer: /order`; **`302 -> /order`** when `sweepr_order_draft=1` cookie is set and `Referer` does not contain `/order`, verified in M2 `head_and_redirect_probes` & `server.mjs:4634-4640`)
  - **`390×844` (Mobile):** `vw: 390`, `scrollWidth: 390`, `overflowPx: 0`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 8` (`maxCh: 49`, `medCh: 43`, `over75: 0`, `under45: 7`), `realContrastFailures: 0` *(static closed state; `#langDropdownMenu` open state uses `text-gray-400` on white)*, `tapTargets: 24 total` (`13 < 24×24px`, `15 < 44×44px`, `0 collisions`), `tables: 0`
  - **`768×1024` (Tablet):** `vw: 768`, `scrollWidth: 753`, `overflowPx: -15`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 8` (`maxCh: 97`, `medCh: 85`, `over75: 5`), `tapTargets: 24 total` (`13 < 24×24px`, `15 < 44×44px`)
  - **`1440×900` (Desktop):** `vw: 1440`, `scrollWidth: 1425`, `overflowPx: -15`, `navHeight: 73px`, `navOverlap: 0px`, `h1: 36px`, `h2: 24px`, `headingSkips: []`, `proseBlocks: 8` (`maxCh: 113`, `medCh: 106`, `over75: 8`), `tapTargets: 24 total` (`13 < 24×24px`, `15 < 44×44px`)

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - Section 2 (`L153-178`) passes strongly: `/run/sweepr/peers.json` (`tmpfs`, 8h TTL), `10.64.0.1` in-tunnel DNS, `systemd-journald` disabled, `/dev/null` DNS pipe, and 65-domain Smart-TV ACR blocklist are uniquely SWEEPR's architecture.
  - Conversely, `L143` (*"We practice strict data minimization..."*), `L182-188`, and `L218` read like standard boilerplate privacy templates until technical nouns appear.
- **Proof of Work Gaps:**
  1. **No Link to `/warrant-canary` in Policy Body (`L137-229`):** Cross-links `/ai-info` and `/faq` at `L139`, and `/support`, `/terms`, `/refund` at `L227`, yet omits the live `/warrant-canary` transparency report anywhere in the body or footer (`L233-247`)!
  2. **No In-Page GA4 Opt-Out Control (`L206`):** Tells privacy-conscious visitors to install a third-party browser extension (`Google Analytics Opt-out Add-on`) instead of offering a 1-click toggle setting `window['ga-disable-G-7D28EEMNXX'] = true` + `localStorage` persistence directly on `/privacy`.
- **Mechanism Over Adjectives:** Section 2 (`L156-177`) is crisp and concrete (`tmpfs`, `Curve25519`, `10.64.0.2/32`, `ARP/mDNS/SSDP`). Section 4 (`L195-198`) uses vaguer marketing language (*"AI-trained domain classifiers"*, *"automated heuristic scoring"*).
- **AI Clichés Detected:** Minimal lexical slop, though `L143` (*"Yes, we collect limited user data..."*) and `L193` (*"Yes, we use Artificial Intelligence..."*) and `L204` (*"Yes, we use third-party data collectors..."*) repeat the exact same Q&A-style `"Yes, we..."` AI-generated FAQ cadence across three sections.
- **Cross-Page & Factual Truth Inconsistencies (Critical):**
  1. **Section Cross-Reference Bug (`L147`):** States *"via first-party session storage and Google Analytics 4 (`G-7D28EEMNXX`) as disclosed in **Section 4**"* — **Section 4 (`L192`) is AI & Automated Threat Detection!** GA4 is actually in **Section 5 (`L206`)** (which `L175` correctly cites).
  2. **Phantom Sub-Processors (`L211`):** Discloses **`Country.is (api.country.is)`** and **`GeoJS (get.geojs.io)`** as active IP-to-country lookup services *"used on our website pricing page solely to display your local currency (`GBP`, `USD`, or `EUR`)."* A workspace-wide search across `website/` confirms **zero references** to `country.is` or `geojs` anywhere else in `website/` (`pricing.html`, `order.html`, `pricing-config.js`, `server.mjs`). Listing non-existent sub-processors erodes legal accuracy.
  3. **3-Currency vs. 7-Currency Drift (`L186, L211`):** Both lines list only **`GBP, USD, EUR`**, omitting **`CAD, AUD, CHF, JPY`** (`pricing-config.js:16-120` & `protected-registry.json:2389-2466`).
  4. **Missing Live Payment Processors (`L208` vs. `L146`):** `L208` names `Stripe, PayPal, & Google Play Billing`, omitting **`Link`**, **`Revolut Pay`**, and **`Amazon Pay`** (live via Stripe per `protected-registry.json:2468-2476`) and omitting Apple Pay / Google Pay explicit mention.
  5. **Missing Data Controller Identity & Cookie Disclosures (`L137-229`):** Legal body never identifies **`SWEEPR VPN (UK Sole Trader)`** as the UK GDPR / Data Protection Act 2018 Data Controller (only footer `L251` shows the entity string). Also omits disclosing the **`sweepr_order_draft=1`** 30-minute redirect cookie (`server.mjs:4613`) and **`sweepr_ref`** 90-day affiliate attribution cookie (`server.mjs:4442`), and `L221` omits a direct link to **`/delete-account`**!

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence (`website/privacy.html`) |
|---|---|---|---|
| **B1** | Front-load Information / Inverted Pyramid | **Needs Work** | High-value comparison `<dl>` (`Section 2`, `L153-178`) sits *below* dense Section 1 bullets (`L143-150`); there is no 15-second plain-English summary or Data Controller card at the top. |
| **B2** | Scannability (Headings, Bullets, Tables) | **Needs Work** | All 8 prose blocks exceed `75ch` on `1440px` (`max 113ch`, `median 106ch`, `viewport-inspection.json`). Section 5 bullets (`L205-212`) are 4–6 line walls of text; no anchor table of contents despite existing `#id` hooks (`L141, L153, L180, L191, L202, L216, L225`). |
| **B3** | Plain Everyday Language for Jargon | **Needs Work** | `Curve25519`, `tmpfs`, `Ed25519`, `OUI`, `ARP/mDNS/SSDP`, `PCI-DSS Level 1` (`L146, L159, L171, L218`) lack plain-language explanations for everyday consumer buyers. |
| **B4** | Action-Oriented Labels | **Needs Work** | Links like `Support page` (`L227`) and `/login` (`L221`) are passive; lacks a button/link to `/delete-account` (`"Delete Account & Data"`) and an actionable GA4 opt-out toggle (`L206`). |
| **B5** | User Outcomes over Features | **Pass** | Clearly ties technical boundaries (`tmpfs` RAM, local ARP/mDNS scan) to user outcomes (browsing history & home Wi-Fi topology never leave or hit disk, `L149, L158-172`). |
| **B6** | Progressive Disclosure | **Fail** | No jump-link Table of Contents at top, and no expandable/summary layer separating the 20-second human summary from GDPR legal sub-processor clauses (`L202-223`). |
| **B7** | Helpful Microcopy at Friction Points | **Fail** | `L206` sends users away to find a browser extension instead of providing an in-page GA4 opt-out toggle; `L221` says *"Sign in at `/login`"* without linking `/delete-account` or stating expected deletion turnaround (`instant` vs `72h`); `L147` cites wrong section. |
| **B8** | Consistent Voice & Tone | **Needs Work** | Shifts between reassuring engineering prose (`L155-177`) and repetitive defensive Q&A openers (`"Yes, we collect..."`, `"Yes, we use AI..."`, `"Yes, we use third-party..."` at `L143, L193, L204`). |
| **B9** | Conversational "You/Your" Framing | **Pass** | Consistently addresses `"you"` / `"your"` throughout Sections 1–7 (`L144-227`). |
| **B10** | Eliminate Redundancy | **Fail** | Repeats the exact same zero-logs tunnel & local Wi-Fi scanner claims **3 times** (`L149`, `L162-171`, `L175`) and repeats `pre-launch (not yet live)` iOS disclosures 4 times (`L146, L167, L204, L207`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:**
  - Section 2 (`L153-178`) is the visual highlight: a clean 2-column `<dl>` grid with semantic emerald accent for volatile RAM (`L157`) vs neutral cards (`L161-176`).
  - Outside Section 2, the page is an unchunked `<article class="max-w-none ...">` (`L138`) reaching **`113ch`** (`median 106ch`) across **8 prose blocks** at `1440px` (`viewport-inspection.json`).
  - **Dropdown Contrast Fail (`L68, L72, L76, L80`):** `#langDropdownMenu` renders `EN`, `DE`, `FR`, `ES` language codes in `text-gray-400` (`#9ca3af`) on `bg-white/95` (`~2.85:1`, fails WCAG 1.4.3 `4.5:1`). Plus `#langDropdownMenu` uses emoji flags (`🇬🇧`, `🇩🇪`, `🇫🇷`, `🇪🇸`, `L58, L67, L71, L75, L79`) vs `support.html`'s `GB/DE/FR/ES` pills (`charles-unslop` Pass 3).
  - **Stale Cache-Busters (`L29, L37-39`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
  - **Footer Tap Targets (`L234-246`):** `13` `< 24×24px`, `15` `< 44×44px` on `390×844` (`16px` tall `text-xs` links).
- **What to Delete / Cut:**
  1. **Delete phantom `Country.is (api.country.is)` & `GeoJS (get.geojs.io)` bullet (`website/privacy.html:211`):** Neither domain exists anywhere else in `website/`.
  2. **Cut `"Yes, we..."` robotic Q&A lead-ins** at `L143`, `L193`, and `L204` (`charles-unslop` Copy Pass), and merge duplicate tunnel/Wi-Fi restatements between `L149` and Section 2 (`L156-177`).
  3. **Delete `text-gray-400` on language codes (`L68, L72, L76, L80`)** — replace with `text-gray-600` (`>= 4.5:1`) and standardize flag/code treatment across pages.
  4. **Cut `max-w-none` on `<article>` (`L138`)** or wrap prose paragraphs in `max-w-[65ch]` so lines never exceed `75ch`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law / Principle | Verdict | Evidence (`website/privacy.html` & M2) |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Needs Work** | Section 2 `<dl>` looks structured, but `113ch` text blocks in Sections 1, 3–6 feel like a dense legal wall. |
| | 2 | Common Region | **Needs Work** | Only Section 2 (`L153`) uses a card container; Sections 1, 3, 4, 5, 6, 7 blend into bare white space. |
| | 3 | Law of Proximity | **Pass** | Headings (`mt-8 mb-4`) stay visibly closer to their own paragraphs/lists than to preceding sections. |
| | 4 | Law of Prägnanz | **Needs Work** | Repeating the same facts 3 times (`L149`, `L162-171`, `L175`) and lacking a TOC increase visual complexity. |
| | 5 | Law of Similarity | **Pass** | All 7 section headings share consistent `text-2xl font-bold`, and Section 2 `<dl>` cards share uniform padding/radii. |
| | 6 | Uniform Connectedness | **Needs Work** | `#user-data-collection` etc. have anchor `id`s (`L141, L180, L191, L202, L216, L225`) with no connected TOC bar linking them together. |
| | 7 | Von Restorff Effect | **Pass** | Section 2 emerald card (`bg-emerald-50/60`, `L157`) highlights ephemeral `tmpfs` RAM state against gray operational cards. |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Pass** | Focused informational layout without competing promos. |
| | 9 | Chunking | **Needs Work** | Section 5 (`L205-212`) and Section 6 (`L218-222`) pack multiple legal obligations, encryption specs, and rights into single dense paragraphs. |
| | 10 | Cognitive Bias | **Fail** | **Authority/Trust Backfire:** Wrong section ref (`Section 4` instead of `5` at `L147`) and phantom APIs (`Country.is`/`GeoJS` at `L211`) trigger immediate distrust in privacy-conscious readers. |
| | 11 | Cognitive Load | **Fail** | `8/8` prose blocks exceed `75ch` at `1440px` (`max 113ch`, `median 106ch`), combined with unexplained crypto acronyms. |
| | 12 | Flow | **Fail** | **M2 Verified 302 Trap (`server.mjs:4634-4640`):** Users with `sweepr_order_draft=1` opening `/privacy` from `/warrant-canary`, bookmarks, or `noopener noreferrer` links are redirected `302 -> /order`! |
| | 13 | Goal-Gradient Effect | **Needs Work** | Long scroll from `L137` to `L228` with no TOC progress markers or quick-jump anchors. |
| | 14 | Hick's Law | **Pass** | Minimal interactive decisions on page (`#langDropdownBtn`, inline cross-links, `mailto`). |
| | 15 | Mental Model | **Fail** | GDPR/UK privacy readers expect: (1) Named Data Controller at top, (2) Cookie table (including `sweepr_order_draft`, `sweepr_ref`), (3) Direct 1-click analytics opt-out & `/delete-account` link. All 3 are missing. |
| | 16 | Miller's Law | **Pass** | 7 numbered top-level sections (`1–7`) fit well within working-memory limits if given a TOC. |
| | 17 | Peak-End Rule | **Needs Work** | Ends passively (`L226-227`) without a `/delete-account` CTA, `/warrant-canary` link, or GA4 opt-out control. |
| | 18 | Selective Attention | **Pass** | Bold lead phrases (`L145-149`, `L195-198`, `L206-211`) aid scanning within bullets. |
| | 19 | Serial Position Effect | **Needs Work** | First screen shows generic Section 1 prose (`L143`) rather than the crisp Section 2 `RAM vs. Billing` engineering table (`L156`) or Data Controller summary. |
| | 20 | Working Memory | **Needs Work** | Readers must hold section numbers in memory because `L147` points to wrong `Section 4` and no TOC exists. |
| | 21 | Zeigarnik Effect | **Pass** | Cross-links to `/ai-info`, `/faq`, `/terms`, `/refund` (`L139, L227`) prompt verification completion. |
| **System & Design Principles (9)** | 22 | Doherty Threshold | **Pass** | Static HTML renders immediately (`<50ms` local TTFB). |
| | 23 | Fitts's Law | **Fail** | `15` targets `< 44×44px` and `13` `< 24×24px` at `390×844` (footer links `16px` tall, inline links, logo `40px` tall). |
| | 24 | Jakob's Law | **Needs Work** | Standard numbered legal structure, but missing standard Privacy Policy top summary + Cookie Disclosure Table + Data Controller header. |
| | 25 | Occam's Razor | **Needs Work** | Repeating the same zero-logs & Wi-Fi scanner claims 3 times (`L149, L162, L175`) and listing unused APIs (`L211`) add clutter. |
| | 26 | Paradox of the Active User | **Needs Work** | Users scanning for *"Do you log?", "How do I delete my account?", "How do I opt out of GA4?"* get no quick-action box or TOC. |
| | 27 | Pareto Principle | **Needs Work** | 80% of user questions (zero logs, billing data, GA4 opt-out, account deletion) should sit in a top TL;DR + action box. |
| | 28 | Parkinson's Law | **Needs Work** | Unbounded `113ch` prose and 3x duplication inflate reading time unnecessarily. |
| | 29 | Postel's Law | **Pass** | All `mailto:` links (`L221, L227`) are properly wrapped in `<!--email_off-->...<!--/email_off-->` so Cloudflare never breaks them. |
| | 30 | Tesler's Law | **Needs Work** | Forces users to install a Google browser extension (`L206`) instead of providing a 1-click JS opt-out toggle on the page. |
| **Interaction & Conversion (4)** | 31 | Information Scent | **Needs Work** | Omits `/delete-account` (`L221`) and `/warrant-canary` (`L139` / footer), weakening trust & privacy-rights scent. |
| | 32 | Visibility of System Status | **Fail** | Does not show whether GA4 (`G-7D28EEMNXX`) is currently active or opted out for the visitor's browser. |
| | 33 | Error Prevention | **Fail** | `L147` misdirects readers to `Section 4`; `L211` names phantom APIs; `server.mjs:4634-4640` 302-redirects `/privacy` visitors with `sweepr_order_draft=1` if `Referer` isn't `/order`! |
| | 34 | Fogg Behavior Model | **Needs Work** | Checkout skeptics reading `/privacy` from `/order` (or opening in a clean tab) hit a `302 -> /order` redirect or inaccurate disclosures (`L147, L211`), lowering trust motivation right before purchase. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle & 4 Concepts:**
  - **Stages:** Stage 1 (*Evaluation Trust*) & Stage 5 (*Retention / GDPR Deletion Rights*).
  - **Time to Value (TTV):** Slowed by lack of top TOC/TL;DR and `302 -> /order` redirect trap for draft-cookie users.
  - **Self-Serve to Support Handoffs:** `L221` mentions in-app deletion and `/login`, omitting `/delete-account` self-serve URL; `L227` links `/support` and `support@sweeprvpn.com` properly (`<!--email_off-->`).
  - **Lifecycle Messaging Alignment:** Matches canonical 3-device + unlimited router `.conf` (`L167`), `tmpfs` `/run/sweepr` 8h TTL (`L159`), 65-domain ACR blocklist (`L171`), and iOS pre-launch status (`L146, L167, L204, L207`). Drifts on currencies (`3` vs `7`, `L186, L211`), payment processors (`L208`), and phantom APIs (`L211`).
  - **Involuntary Churn Prevention:** N/A directly, though clear billing/cancellation links (`/refund` at `L227`) reinforce zero-dark-pattern positioning.
- **Responsiveness (`1440 / 768 / 390`):** `0px` overflow at all 3 viewports; `8/8` prose blocks >`75ch` at `1440px` (`max 113ch`, `median 106ch`); `5/8` at `768px` (`max 97ch`); `13` targets `<24px` and `15` `<44px` at `390px`. Shared `nav.js:530` `#mobileNavDrawer` desktop leak applies.
- **Privacy / Legal Irony Check:**
  - **1) Draft-Cookie Redirect Trap (`server.mjs:4634-4640`):** `order.html:656` links `/privacy` with `target="_blank"` without `rel="noopener"`, yet if a user copies the URL, visits from `/warrant-canary`, or has `Referer` stripped by browser privacy settings while `sweepr_order_draft=1` is active, `GET /privacy` returns **`302 -> /order`** (verified in M2 `head_and_redirect_probes`)! Legally and ethically, `/privacy`, `/terms`, and `/refund` must NEVER redirect away from legal disclosures.
  - **2) GA4 on `/privacy` (`L40-47, L206`):** Intentionally disclosed (`#220`), but lacks an in-page opt-out control and discloses phantom `Country.is`/`GeoJS` (`L211`) while omitting `sweepr_order_draft` and `sweepr_ref` cookies.
  - **3) Entity Check:** `SWEEPR VPN (UK Sole Trader)` is in footer (`L251`) and should be explicitly named as Data Controller in Section 1/7.
- **OS / Edge States & SEO / CWV / WCAG 2.2 AA:**
  - `<title>` (`48` chars), `<meta description>` (`148` chars), canonical (`L10`), `speculationrules` (`L253-287`), `<!--email_off-->` (`L221, L227`).
  - **WCAG 2.2 AA:** Fails **2.5.8 Target Size** (`13` `<24×24px` at `390px`) and **1.4.3 Contrast** inside open `#langDropdownMenu` (`text-gray-400` at `L68, L72, L76, L80` ~`2.85:1`). Stale asset hashes (`L29, L37-39`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Section 1 Intro (`website/privacy.html:143`)
- **Before (`L143`):**
  `"Yes, we collect limited user data on our website (sweeprvpn.com), Customer Portal, and licensing servers. We practice strict data minimization: while our VPN tunnel operates under a strict zero-logs policy for your internet traffic, we collect the following limited account, billing, and website data required to operate your subscription:"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove `"Yes, we..."` FAQ opener; name `SWEEPR VPN (UK Sole Trader)` as UK GDPR Data Controller up front.
  - *Round 2 (Critique — Pillar A, B1, B3, B10):* Still repeats `"limited"` twice and doesn't immediately state the separation rule before the bullets.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Crisp controller statement + zero-logs separation in 2 short sentences under `65ch`.
- **Final Iterated Rewrite:**
  `"SWEEPR VPN (UK Sole Trader) acts as the Data Controller for sweeprvpn.com and the Customer Portal. Your VPN tunnel traffic and local Wi-Fi scans are never logged; we collect only the minimum billing, licensing, and storefront records needed to run your subscription:"`

### Item 2 — Analytics & Section Cross-Reference (`website/privacy.html:147`)
- **Before (`L147`):**
  `"...via first-party session storage and Google Analytics 4 (G-7D28EEMNXX) as disclosed in Section 4—strictly separated from our zero-logs WireGuard VPN tunnel."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix `Section 4` -> `Section 5` and add missing `sweepr_order_draft` / `sweepr_ref` cookie disclosure.
  - *Round 2 (Critique — Pillar A Truth, B2, B7):* Needs plain-English explanation of why those cookies exist (`30-minute checkout draft`, `90-day affiliate referral`) and how to clear/opt out.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Accurate Section 5 reference, explicit cookie transparency, strict tunnel boundary.
- **Final Iterated Rewrite:**
  `"...via first-party session storage, functional cookies (sweepr_order_draft for 30-minute checkout recovery; sweepr_ref for 90-day referral attribution), and Google Analytics 4 (G-7D28EEMNXX) as detailed in Section 5—completely isolated from our zero-logs WireGuard VPN tunnel."`

### Item 3 — GA4 Sub-Processor Disclosure (`website/privacy.html:206`)
- **Before (`L206`):**
  `"Google LLC (Google Analytics 4 — Measurement ID G-7D28EEMNXX): Third-party website analytics collector used strictly on sweeprvpn.com web pages to measure aggregate website traffic, page views, session engagement, and checkout conversions (not loaded inside native App Store apps or embedded in-app views with ?app=1). You may opt out at any time using browser tracker blocking or the Google Analytics Opt-out Add-on."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Shorten `62`-word wall and pair with an in-page opt-out control reference.
  - *Round 2 (Critique — Pillar B2, B7, Pillar D Tesler's Law):* Keep `#220` required disclosures (`G-7D28EEMNXX`, excluded from native apps and `?app=1`) intact while giving users an actionable opt-out right here.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Clear, honest, preserves all `#220` facts, supports 1-click in-page opt-out.
- **Final Iterated Rewrite:**
  `"Google LLC (Google Analytics 4 — Measurement ID G-7D28EEMNXX): Runs strictly on public sweeprvpn.com web pages to measure aggregate traffic and checkout conversions—never inside the WireGuard tunnel, native desktop/Android clients, or ?app=1 in-app views. Disable it anytime using the 1-click opt-out toggle below, your browser's tracker blocker, or the Google Analytics Opt-out Add-on."`

### Item 4 — Phantom `Country.is` & `GeoJS` Bullet (`website/privacy.html:211`)
- **Before (`L211`):**
  `"Country.is (api.country.is) & GeoJS (get.geojs.io): Lightweight IP-to-country lookup services used on our website pricing page solely to display your local currency (GBP, USD, or EUR)."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace with accurate description of how `pricing-config.js` selects currency (client-side timezone/locale or manual switcher across 7 currencies, zero `country.is`/`geojs` calls).
  - *Round 2 (Critique — Pillar A Truth):* Verified `country.is` and `geojs` have 0 references in `website/`! Keeping `L211` is factually false; deleting it (or replacing with accurate `pricing-config.js` local currency detection note in Section 1/3) is required.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Recommend deletion from Section 5 Third-Party Collectors and updating Section 3 (`L186`) to list all 7 currencies (`GBP, USD, EUR, CAD, AUD, CHF, JPY`) handled client-side without external IP geo-APIs.
- **Final Iterated Rewrite:**
  *(Delete `L211` from Section 5 Third-Party Collectors; update `L186` to:)* `"Display accurate regional pricing across all 7 supported currencies (GBP, USD, EUR, CAD, AUD, CHF, JPY) locally in your browser without sending your IP address to external geolocation APIs, and measure aggregate campaign conversions on sweeprvpn.com."`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — **GA4 Disclosure & Pre-Launch iOS (`L146, L147, L167, L204, L206, L207`):** `protected-registry.json` (`ga4_disclosure_rule` & `store_launch_states.apple_app_store`) explicitly relies on `privacy.html` Sections 1 & 5 disclosing `G-7D28EEMNXX` and iOS pre-launch status. Any edits MUST preserve both disclosures while fixing the `Section 4 -> Section 5` typo (`L147`) and adding an in-page GA4 opt-out toggle.
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Preserve `<!--email_off-->...<!--/email_off-->` (`L221, L227`), `SWEEPR VPN (UK Sole Trader)` (`L251` + add to body), static `#mobileNavDrawer` (`L97`), and `overflow-x-hidden` (`L49`).

---

## 9. Actionable Fixes
1. **[P0] Remove `302 -> /order` draft-cookie redirect on `/privacy`, `/terms`, `/refund` unconditionally (`website/server.mjs:4634-4640`)** — *Effort: Low | Impact: High* — Never require `Referer.includes('/order')` to read legal policies; exempt `/privacy`, `/terms`, `/refund` (plus `/warrant-canary`, `/faq`, `/support`, `/ai-info`) completely from the `sweepr_order_draft=1` redirect.
2. **[P0] Fix `Section 4` -> `Section 5` bug (`website/privacy.html:147`) & delete phantom `Country.is`/`GeoJS` disclosure (`L211`)** — *Effort: Low | Impact: High* — Correct `Section 4` to `Section 5`; remove `L211` (confirmed zero occurrences in `website/`); update `L186` to all 7 currencies (`GBP, USD, EUR, CAD, AUD, CHF, JPY`); add `Link`, `Revolut Pay`, `Amazon Pay`, `Apple Pay`, `Google Pay` to `L208`.
3. **[P1] Add Data Controller header (`SWEEPR VPN (UK Sole Trader)`), cookie disclosures (`sweepr_order_draft`, `sweepr_ref`), `/delete-account` link (`L221`), `/warrant-canary` link (`L139`), and 1-click GA4 opt-out toggle (`L206`)** — *Effort: Med | Impact: High* — Also add a compact jump-link Table of Contents at top (`L140`) and de-duplicate the 3x zero-logs/Wi-Fi restatements (`L149, L162, L175`).
4. **[P1] Fix `#langDropdownMenu` `text-gray-400` contrast fail (`website/privacy.html:68,72,76,80`), prose width (`<=65ch`), footer tap targets (`390px`), and stale cache-busters (`L29,37-39`)** — *Effort: Low | Impact: Med* — Change `text-gray-400` -> `text-gray-600`, remove `max-w-none` / add `max-w-[65ch]`, enlarge footer links (`min-h-[32px]` / `44px` mobile), and update `?v=` hashes to `a9a7265c`, `aa3a77f1`, `91af9eb5`.
