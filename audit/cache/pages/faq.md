# Page Audit: `faq` (`/faq`)

## 1. Header Metadata
- **Slug:** `faq`
- **URL Route:** `/faq`
- **File Path:** `website/faq.html` (`240` lines)
- **Category:** `support-faq`
- **Overall Grade:** **C** *(Functional but Generic & SEO-Stuffed — contains concrete engineering parameters (`1420/1412/1380` MTU, `UDP 443`, `10.64.0.1`, `65` ACR domains, `/run/sweepr`), `#direct-answer` (`46` words), and zero `FAQPage` schema per `#250`, yet leaks internal SEO jargon (`"People-Also-Ask"`, `"Technical Q&A colony"`), stuffs 11 inline links into a `121ch` prose wall (`L177`), omits critical buyer FAQs (iOS pre-launch, Windows SHA-256/SmartScreen, 14-day refund, lost keys), and drops the `Save 50%` CTA from `#mobileNavDrawer`)*
- **Pillar Grades:**
  - **Pillar A (De-AI, Authenticity & Proof of Work):** `C`
  - **Pillar B (Content Quality & UX Writing):** `C-`
  - **Pillar C (Visual Design & Signal-to-Noise):** `C`
  - **Pillar D (34 UI/UX Laws & Psychology):** `C-`
  - **Pillar E (SaaS Lifecycle, Technical UX & VPN Trust):** `C`
- **Viewport Status (M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **HTTP Status:** `200` (or `302 -> /order` if `sweepr_order_draft=1` cookie is set without `?noredirect=1`, `server.mjs:4615-4642`)
  - **`390×844` (Mobile):** `vw: 390`, `scrollWidth: 390`, `overflowPx: 0`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 7` (`maxCh: 43`, `medCh: 39`, `over75: 0`, `under45: 7`), `realContrastFailures: 0`, `tapTargets: 53 total` (`14 < 24×24px`, `16 < 44×44px`, `0 collisions`), `tables: 0`
  - **`768×1024` (Tablet):** `vw: 768`, `scrollWidth: 753`, `overflowPx: -15`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 7` (`maxCh: 93`, `medCh: 80`, `over75: 6`), `tapTargets: 53 total` (`14 < 24×24px`, `16 < 44×44px`)
  - **`1440×900` (Desktop):** `vw: 1440`, `scrollWidth: 1425`, `overflowPx: -15`, `navHeight: 73px`, `navOverlap: 0px`, `h1: 48px`, `h2: 24px`, `h3: 18px`, `headingSkips: []`, `proseBlocks: 7` (`maxCh: 121`, `medCh: 113`, `over75: 7`), `tapTargets: 53 total` (`14 < 24×24px`, `16 < 44×44px`)

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - Strong on domain nouns: `gpm.samsungqbe.com`, `10.64.0.1`, `65 ACR domains`, `43 video CDNs`, `MTU 1420/1412/1380`, `UDP 443`, `GL.iNet Beryl AX / Slate AX`, `/run/sweepr` (`L124-177`) cannot be pasted unchanged onto a generic VPN.
  - **Fails on Framing (`L110`, `L27`, `L177`):** The top pill (`"People-Also-Ask Engineering Answers"`, `L110`) and JSON-LD (`"Technical Q&A colony"`, `L27`) expose internal SEO agency vocabulary directly to users, and `L177` reads like an automated internal-link-injection paragraph rather than a genuine human answer.
- **Proof of Work Gaps:**
  1. **Calls Canary `"Cryptographic"` (`L118`):** Links `/warrant-canary` as `"Verified via Cryptographic Warrant Canary →"`, whereas `warrant-canary.html:173-174` uses only an unkeyed SHA-256 hash without a PGP/Ed25519 signature.
  2. **Missing Critical Buyer Proof & Pre-Launch Truth:** Despite 6 technical Q&As (`L144-178`), the FAQ omits:
     - **iOS Pre-Launch Clarification:** How iPhone/iPad users connect today (Safari Web App + `.mobileconfig` + official WireGuard iOS `.conf`) while the App Store build is pre-launch.
     - **Windows `~723 KB` SmartScreen & SHA-256 Verification:** Buyers seeing Microsoft SmartScreen on a new `740,112 B` Authenticode binary have zero FAQ reassurance here.
     - **Refund / Pause / Lost License Key Recovery:** Zero Q&A for 14-day refund rules, 30-day pause, or retrieving a lost `SWEEPR-VPN-XXXX-XXXX-XXXX` key via `/login` OTP.
     - **No Inbound Port Forwarding:** Frequently asked by torrent/homelab users (`ai-info.html:142` states it, `/faq` omits it).
- **Mechanism Over Adjectives:** High mechanism density (`ARP/mDNS/SSDP`, `OUI`, `PPPoE`, `DOCSIS`, `tmpfs`, `8h TTL`, `L132-177`), though `L177` buries `tmpfs` under 11 hyperlink tags.
- **AI / SEO Clichés Detected:**
  - `"People-Also-Ask Engineering Answers"` (`L110`) — exposed Google SERP SEO jargon (`PAA`).
  - `"Technical Q&A colony"` (`L27`) — internal pSEO/topic-cluster jargon in public JSON-LD `description`.
- **Cross-Page & Truth Inconsistencies:**
  1. **Mobile Drawer CTA Omission (`L96-102`):** `#mobileNavDrawer` omits the `"Get SWEEPR VPN Pro — Save 50%"` button (`/order?plan=annual`) present in `warrant-canary.html:99`, `privacy.html:127`, `refund.html:127`, `terms.html:127`, and `support.html:127`.
  2. **No Language Switcher (`L55-65`):** Unlike `privacy`, `refund`, `terms`, `support`, `/faq` omits `#langDropdownBtn` (intentional if EN-only, but inconsistent header chrome across sibling trust/support pages).
  3. **No Bottom Support / Download CTA (`L180`):** Ends inside `4. Price-Lock Plans` (`L177`) with no bottom action banner to `/download`, `/order`, or `/support`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence (`website/faq.html`) |
|---|---|---|---|
| **B1** | Front-load Information / Inverted Pyramid | **Pass** | `#direct-answer` (`L122-125`, `46` words) and `Quick Reference Parameters` `<dl>` (`L127-139`) front-load key specs cleanly at the top. |
| **B2** | Scannability (Headings, Bullets, Tables) | **Fail** | **All `7/7` prose blocks exceed `75ch`** at `1440px` (`max 121ch`, `median 113ch`, `viewport-inspection.json`). `L177` jams 11 underlined links into a single 92-word paragraph; zero `<details>` accordions or jump-to-section links. |
| **B3** | Plain Everyday Language for Jargon | **Needs Work** | Uses `sinkhole`, `ARP/mDNS/SSDP`, `MAC OUI`, `DPI`, `PPPoE`, `DOCSIS`, `tmpfs` (`L145-177`) without quick plain-English explanations for mainstream Windows/Wi-Fi users. |
| **B4** | Action-Oriented Labels | **Needs Work** | Links are descriptive (`TotalVPN alternatives guide`, `ISP Throttling Test`), but `#direct-answer` (`L124`) and page bottom (`L180`) have zero button CTAs (`Download Free Scanner`, `Ask Support`). |
| **B5** | User Outcomes over Features | **Needs Work** | Questions (`L144, L148, L156, L160`) are user-centered, but answers (`L145, L161, L169, L177`) immediately turn into link directories rather than crisp step-by-step outcomes. |
| **B6** | Progressive Disclosure | **Fail** | All 6 answers render permanently expanded inside `bg-white` cards (`L141-179`) with no category filter/TOC jump pills (`1. Smart-TV`, `2. Wi-Fi & ISPs`, `3. Routers`, `4. Billing`) and no collapsible `<details>` items. |
| **B7** | Helpful Microcopy at Friction Points | **Fail** | Missing answers for the top conversion blockers: Windows SmartScreen on `~723 KB` `.exe`, iOS pre-launch App Store status, 14-day refund / 1-click cancel, and port-forwarding availability. |
| **B8** | Consistent Voice & Tone | **Needs Work** | Technical engineering voice (`L124-170`) is broken by exposed SEO badge `"People-Also-Ask Engineering Answers"` (`L110`) and `"colony"` (`L27`). |
| **B9** | Conversational "You/Your" Framing | **Pass** | Questions (`"How do I..."`, `"How can I..."`) and answers (`"your router"`, `"your portal"`) use direct second-person framing (`L144-169`). |
| **B10** | Eliminate Redundancy | **Needs Work** | `10.64.0.1`, `65 ACR`, `1420/1412/1380`, `UDP 443`, and `£74.99 / £1.99` repeat across `#direct-answer` (`L124`), `<dl>` (`L131-136`), and Q&As (`L145, L157, L161, L177`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:**
  - `#direct-answer` (`L122-125`) + `Quick Reference Parameters` (`L127-139`) establish a strong technical card hierarchy with `0` real contrast failures and `0` heading skips (`h1: 48px`, `h2: 24px`, `h3: 18px`).
  - **Link-Stuffed Prose Wall (`L177`):** `11` bright emerald underlined links packed inside a single `121ch` paragraph create visual glare ("blue-link soup" in emerald), hurting readability and signal-to-noise.
  - **Prose Measure (`121ch` max / `113ch` median at `1440px`):** `7/7` prose blocks exceed `75ch` at `1440px` (`6/7` at `768px`, `max 93ch`).
  - **Stale Cache-Busters (`L29, L37-39`):** Uses `style.css?v=ed321090` (disk `a9a7265c`), `pricing-config.js?v=7b348060` (disk `aa3a77f1`), `nav.js?v=f9d994cf` (disk `91af9eb5`).
  - **Mobile Tap Targets (`390×844`):** `14` `< 24×24px`, `16` `< 44×44px` (`Verified via Cryptographic Warrant Canary →` at `L118` measures `244×16px`! Plus 13 `16px`-tall footer links `L185-197`).
- **What to Delete / Cut:**
  1. **Delete `"People-Also-Ask"` (`website/faq.html:110`) and `"colony"` (`website/faq.html:27`)** — replace with genuine user-facing wording (`"Technical Engineering FAQ • Client v2.6.0"`).
  2. **Cut the 11-link inline SEO stuffing inside `L177` prose** — split Q&A #6 into two crisp answers (1: Billing & Zero Renewal Hikes; 2: Zero-Logs RAM Architecture) and move the comparison/doc links into structured, scannable `"Related guides"` link chips below the answer (preserving `#203` internal link equity without turning prose into a `121ch` link wall!).
  3. **Cut redundant `Quick Reference` vs `#direct-answer` prose overlap** (`L124` vs `L131-136`) if needed while strictly preserving `#direct-answer`'s `40–60` word CI gate invariant.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law / Principle | Verdict | Evidence (`website/faq.html` & M2) |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Needs Work** | Clean section cards (`L127-179`), but `121ch` paragraphs + 11 underlined links (`L177`) look SEO-generated. |
| | 2 | Common Region | **Pass** | Each topic (`Quick Reference`, `1. Smart-TV`, `2. Eduroam`, `3. Routers`, `4. Pricing`) sits in a clean `rounded-2xl` white card. |
| | 3 | Law of Proximity | **Pass** | Questions (`<h3>`) sit tightly above their answer `<p>` (`mb-1`), separated cleanly (`space-y-5`) between Q&As. |
| | 4 | Law of Prägnanz | **Needs Work** | `L145, L161, L169, L177` combine answers + multi-link directories in single paragraphs instead of clean answer + chip rows. |
| | 5 | Law of Similarity | **Pass** | Uniform card styling (`L127, L141, L153, L165, L173`) and uniform `#direct-answer` callout (`L122`). |
| | 6 | Uniform Connectedness | **Pass** | Section cards bind paired Q&As (`1.1 + 1.2`, `2.1 + 2.2`) cleanly. |
| | 7 | Von Restorff Effect | **Pass** | `#direct-answer` (`bg-emerald-50/70`, `L122`) stands out immediately above the white FAQ cards. |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Fail** | **53 total interactive links** on the page (`viewport-inspection.json`), including **11 links in one paragraph (`L177`)** and **6 links in `L169`**, with zero category TOC or bottom CTA hierarchy. |
| | 9 | Chunking | **Needs Work** | Good 4-category grouping (`L141-179`), but individual Q&As lack sub-chunks (answer vs. related links) and `L177` lumps pricing + comparisons + RAM logs + 5 general pages together. |
| | 10 | Cognitive Bias | **Needs Work** | `"People-Also-Ask"` (`L110`) and `"colony"` (`L27`) trigger "SEO farm" bias; `"Cryptographic"` canary (`L118`) conflicts with unkeyed SHA-256 on `/warrant-canary`. |
| | 11 | Cognitive Load | **Fail** | `7/7` prose blocks exceed `75ch` (`max 121ch`, `median 113ch` at `1440px`), compounded by `11` inline links in `L177`. |
| | 12 | Flow | **Needs Work** | Draft-cookie visitors (`sweepr_order_draft=1`) hitting `/faq` get bounced `302 -> /order` (`server.mjs:4615-4642`); also ends without a `/download` or `/support` CTA card. |
| | 13 | Goal-Gradient Effect | **Needs Work** | No jump-link index or "Still stuck? Contact Support / Run Leak Test" close (`L180`). |
| | 14 | Hick's Law | **Needs Work** | Inline links inside answers (`5–11` links per answer) compete with each other; extracting them to collapsed or secondary link chips reduces decision friction. |
| | 15 | Mental Model | **Needs Work** | Users visiting `/faq` expect both technical setup *and* core product FAQs (iOS pre-launch, Windows SmartScreen/SHA-256, 14-day refund, lost key recovery, port forwarding) — all 5 are missing! |
| | 16 | Miller's Law | **Pass** | 4 sections, 1–2 questions each (`6` total) — easy to hold if missing core topics are added as concise `<details>` items. |
| | 17 | Peak-End Rule | **Fail** | Ends with an 11-link SEO dump paragraph (`L177`) and zero action card (`/download`, `/order`, `/support`). |
| | 18 | Selective Attention | **Needs Work** | `11` bright emerald underlined links in `L177` hijack visual attention away from the actual answer (`0% Year-2 hikes`, `tmpfs RAM`). |
| | 19 | Serial Position Effect | **Pass** | `#direct-answer` (`L122`) + `Quick Reference` (`L127`) occupy the prime top-of-page slots effectively. |
| | 20 | Working Memory | **Pass** | `Quick Reference Parameters` (`L129-138`) prevents users from having to hunt for `1420/1412/1380` or `10.64.0.1`. |
| | 21 | Zeigarnik Effect | **Needs Work** | Questions create curiosity, but missing refund/iOS/Windows answers force users to leave `/faq` and search `/support` or `/ai-info`. |
| **System & Design Principles (9)** | 22 | Doherty Threshold | **Pass** | Static HTML loads instantaneously. |
| | 23 | Fitts's Law | **Fail** | M2 `390×844`: `16` non-prose targets `< 44×44px` and `14` `< 24×24px` — including `#eeat-author-byline` link `Verified via Cryptographic Warrant Canary →` (`L118`, `244×16px`) and `13` footer links (`16px` tall). |
| | 24 | Jakob's Law | **Needs Work** | Most modern SaaS FAQs use collapsible `<details>`/`<summary>` accordions and category jump pills; static paragraphs feel rigid. |
| | 25 | Occam's Razor | **Needs Work** | `L110` `"People-Also-Ask"` and `L177`'s 11-link padding add SEO noise over user utility. |
| | 26 | Paradox of the Active User | **Needs Work** | Users scanning for a specific answer (e.g., *"Does SWEEPR work on iPhone?"*) have no jump-links or search/category pills. |
| | 27 | Pareto Principle | **Fail** | Covers niche cases (`Synology Gluetun`, `Philips Titan OS`) while omitting top 20% pre-purchase questions (iOS App Store status, SmartScreen trust, 14-day refund, lost license key). |
| | 28 | Parkinson's Law | **Pass** | Concise 6-Q&A footprint (`240` lines), though prose width (`121ch`) slows eye sweeps. |
| | 29 | Postel's Law | **Pass** | Direct anchor IDs (`#faq-smart-tv-acr`, `#faq-gaming-isp-throttling`, `#faq-routers-handhelds`, `#faq-pricing-privacy`) support deep linking. |
| | 30 | Tesler's Law | **Needs Work** | Forces users to verify MTU/UDP settings manually instead of linking directly to `/tools/leak-test` and `/support` from a dedicated troubleshooting close. |
| **Interaction & Conversion (4)** | 31 | Information Scent | **Needs Work** | Strong link scent to `/solutions/*`, `/guides/*`, `/setup/*`, `/vs/*`, but missing `/refund` link (`L177` mentions 14-day guarantee as plain text without linking `/refund`!) and missing `/ios-app` / `/support` bottom CTA. |
| | 32 | Visibility of System Status | **Pass** | Displays `Client v2.6.0` (`L110`) and `Updated Nov 2026` (`L116`). |
| | 33 | Error Prevention | **Needs Work** | Omitting iOS pre-launch status & Windows SmartScreen explanation leaves users unprepared for real onboarding friction; `#mobileNavDrawer` (`L96-102`) omits `Save 50%` CTA. |
| | 34 | Fogg Behavior Model | **Needs Work** | High reader intent, but no bottom `/download` or `/order` prompt + `#mobileNavDrawer` missing `Save 50%` button leaks conversion momentum. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle & 4 Concepts:**
  - **Stages:** Stage 1 (*Evaluation*) & Stage 3 (*Onboarding Troubleshooting*).
  - **Time to Value (TTV):** `#direct-answer` (`L124`) + `Quick Reference` (`L129-138`) deliver fast technical answers, but missing iOS/SmartScreen/key-recovery Q&As force extra navigation to `/support` or `/download`.
  - **Self-Serve to Support Handoffs:** `/support` is buried inside `L177`'s 11-link sentence instead of a clear `"Need 1-on-1 engineering help? Contact Support →"` close.
  - **Lifecycle Messaging Alignment:** Accurately reflects `10Gbps WireGuard`, `UDP 51820 / 443`, `10.64.0.1`, `65` ACR / `43` CDN safelist, `3 devices + unlimited router .conf`, `£74.99/yr`, `£1.99` intro, `/run/sweepr` 8h TTL (`protected-registry.json:2379-2526`). **Gaps:** omits iOS pre-launch note and calls canary `"Cryptographic"` (`L118`).
  - **Involuntary Churn Prevention:** Could add a brief billing Q&A explaining 1-click portal management (`/login`), 30-day pause, and 7-day payment retry grace period.
- **Responsiveness (`1440 / 768 / 390`):** `0px` horizontal overflow across all 3 viewports; `7/7` prose blocks >`75ch` at `1440px` (`max 121ch`, `median 113ch`), `6/7` at `768px` (`max 93ch`); `14` `<24px` and `16` `<44px` tap targets at `390px` (including `L118` byline link at `16px` height). Shared `nav.js:530` `#mobileNavDrawer` desktop leak applies.
- **Privacy / Legal Irony Check:** `server.mjs:4615-4642` redirects `sweepr_order_draft=1` users away from `/faq` to `/order`! Entity `SWEEPR VPN (UK Sole Trader)` (`L27, L202`) + `SWEEPR VPN Engineering` (`L114`) are compliant.
- **OS / Edge States & SEO / CWV / WCAG 2.2 AA:**
  - `<title>` (`55` chars <= 60), `<meta description>` (`148` chars <= 160), zero `FAQPage` JSON-LD (compliant with `#250`), `#direct-answer` `46` words (compliant with `40–60` CI gate `#250`), `speculationrules` (`L204-238`).
  - **WCAG 2.2 AA:** Fails **2.5.8 Target Size** (`14` `<24×24px` at `390px`, including `L118`). Stale asset hashes (`L29, L37-39`: `ed321090`, `7b348060`, `f9d994cf`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Exposed SEO Pill (`website/faq.html:110` & JSON-LD `L27`)
- **Before (`L110` & `L27`):**
  `L110`: `"People-Also-Ask Engineering Answers • Client v2.6.0"`
  `L27`: `"Technical Q&A colony covering Smart-TV ACR telemetry blocking, WireGuard MTU tuning, ISP throttling mitigation, router setup, and price-lock plans."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace `"People-Also-Ask"` and `"colony"` with plain human labels (`"Technical Engineering FAQ"`, `"Technical Q&A reference"`).
  - *Round 2 (Critique — Pillar A, B3, B8):* Check Pillar A & `charles-unslop` — drop internal SEO/SERP terms completely while keeping `Client v2.6.0` proof signal.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Clean, authentic engineering label with zero SEO leakage.
- **Final Iterated Rewrite:**
  `L110`: `"WireGuard, Wi-Fi & Billing FAQ • Client v2.6.0"`
  `L27`: `"Technical Q&A guide covering Smart-TV ACR telemetry blocking, WireGuard MTU tuning, ISP throttling mitigation, router .conf setup, and price-lock plans."`

### Item 2 — Smart-TV ACR Q&A (`website/faq.html:145`)
- **Before (`L145`):**
  `"Enable SWEEPR Wi-Fi Radar & Smart-TV Shield or configure your router WireGuard DNS to 10.64.0.1 to sinkhole 65 ACR domains (such as gpm.samsungqbe.com) while safelisting 43 video CDNs. Follow device-specific steps for Samsung Tizen ACR, LG webOS LivePlus, Roku, Vizio & Fire TV, and Philips Titan OS, or audit exposure with our Smart-TV Tracking Checker."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Gloss `"sinkhole"` (`block at DNS level`) and separate the outcome from the 5 guide links.
  - *Round 2 (Critique — Pillar B2, B3, B5, `#203` Link Preservation):* Keep all 5 internal links intact for `#203` link mesh while turning the second sentence into clean link pills/list items under `<=65ch`.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Plain-language outcome first, exact `10.64.0.1` / `65` / `43` proof intact, clean separation of guide links.
- **Final Iterated Rewrite:**
  `"Turn on SWEEPR Wi-Fi Radar & Smart-TV Shield—or point your router's WireGuard DNS to 10.64.0.1—to block 65 Smart-TV ad-tracking (ACR) domains such as gpm.samsungqbe.com at the DNS layer while keeping 43 streaming video CDNs working normally.\nBrand walkthroughs: Samsung Tizen ACR · LG webOS LivePlus · Roku, Vizio & Fire TV · Philips Titan OS · Check exposure: Smart-TV Tracking Checker"`

### Item 3 — Link-Stuffed Pricing & Privacy Q&A (`website/faq.html:177`)
- **Before (`L177`):**
  `"No Year-2 renewal spikes apply: our £74.99/yr price-lock plan (or £1.99 1st-month intro offer, backed by a 14-day money-back guarantee) renews flat, unlike bundled suites reviewed in our TotalVPN alternatives guide, SWEEPR vs TotalVPN, SWEEPR vs Windscribe, SWEEPR vs IPVanish, SWEEPR vs Mullvad, and Renewal Price Calculator. All 8 WireGuard nodes store active peer state solely in volatile tmpfs RAM (/run/sweepr, 8h TTL) with zero traffic logs as detailed on the SWEEPR VPN home page, Privacy Policy, Brand Fact Sheet, Download Hub, and Support Center."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Split into two distinct Q&As (Billing/Renewals vs. Zero-Logs Architecture) and move the 11 links out of the answer sentence into clean related-resource links.
  - *Round 2 (Critique — Pillar A, B2, B7, B10, `#203`):* Ensure £1.99 intro conversion to standard £12.49/mo is explicitly honest alongside flat £74.99/yr renewal, link `/refund` directly, and preserve all 11 `#203` internal links cleanly so link equity stays identical!
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Honest renewal rules, readable `<=65ch` prose, zero blue-link clutter, 100% `#203` link preservation.
- **Final Iterated Rewrite:**
  **Q4.1 — Renewal & Refund Rules:** `"No Year-2 renewal spikes apply on our Yearly (£74.99/yr) or 6-Monthly (£48.99/6mo) Price-Lock plans—they renew at the same flat rate forever, backed by a 14-day money-back guarantee (/refund) and 1-click portal cancellation. The £1.99 1st-Month Intro Offer covers Month 1 and renews at the standard £12.49/mo rate unless switched or canceled.\nCompare renewal math: Renewal Price Calculator · TotalVPN alternatives · SWEEPR vs TotalVPN · Windscribe · IPVanish · Mullvad · All Plans (/pricing)"`
  **Q4.2 — Zero-Logs Architecture:** `"All 8 bare-metal WireGuard nodes hold active peer handshakes only in volatile tmpfs kernel memory (/run/sweepr, 8h idle pruning) and discard DNS/traffic logs—never writing browsing history to disk.\nVerify architecture: Privacy Policy · Brand Fact Sheet · Home · Download Hub · Support Center"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — **CI Gate Invariants (`L27, L114, L122-125, L177`):**
  1. MUST preserve `#direct-answer` between `40–60` words (`L124` is `46` words) and `#eeat-author-byline` (`SWEEPR VPN Engineering`, `L114`).
  2. MUST keep **zero `FAQPage` or `HowTo` JSON-LD** (`L27` uses `WebPage` + `BreadcrumbList`, compliant with `#250`).
  3. **Internal Link Equity (`#203`):** Restructuring `L177` MUST preserve outbound links to `/pricing`, `/alternatives/totalvpn`, `/vs/totalvpn`, `/vs/windscribe`, `/vs/ipvanish`, `/vs/mullvad`, `/tools/vpn-renewal-price-checker`, `/`, `/privacy`, `/ai-info`, `/download`, `/support` (moved into clean chip/list blocks, never deleted).
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Keep `SWEEPR VPN (UK Sole Trader)` and pre-launch iOS disclosure if adding an iOS FAQ item.

---

## 9. Actionable Fixes
1. **[P0] Purge exposed SEO jargon (`"People-Also-Ask"` at `website/faq.html:110` & `"colony"` at `L27`) and break `L177`'s 11-link `121ch` prose wall into clean answer + link-chip blocks (preserving all `#203` links)** — *Effort: Low | Impact: High*.
2. **[P1] Add missing high-intent FAQs (iOS pre-launch Safari/`.mobileconfig`/`.conf` setup, Windows `~723 KB` SHA-256 & SmartScreen trust, 14-day refund & lost-key recovery via `/login`, no inbound port forwarding) + category jump pills & bottom `/download` + `/support` CTA card** — *Effort: Med | Impact: High*.
3. **[P1] Fix `#mobileNavDrawer` missing `Get SWEEPR VPN Pro — Save 50%` CTA (`website/faq.html:96-102`), qualify `L118` `"Cryptographic Warrant Canary"` (`Warrant Canary →` until PGP/Ed25519 signing ships) and enlarge `L118` + footer tap targets (`>=24px`/`44px`)** — *Effort: Low | Impact: Med*.
4. **[P1] Exempt `/faq` from `sweepr_order_draft=1` `302 -> /order` (`website/server.mjs:4615-4642`), constrain prose `<=65ch`, and update stale hashes (`L29, L37-39`: `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`)** — *Effort: Low | Impact: Med*.
