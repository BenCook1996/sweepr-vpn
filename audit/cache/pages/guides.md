# Page Audit: `guides`

## 1. Header Metadata
- **Slug:** `guides`
- **URL Route:** `/guides`
- **File Path:** `website/guides.html` (`302` lines)
- **Category:** `landing-seo` (Knowledge Base Hub — Inline-Dark Template)
- **Overall Grade:** **C** *(Functional Directory with Split Design System & Template Roughness — offers working instant client-side filtering across 13 technical guides, zero overflow, and crisp contrast, but breaks `#mobileInstallHelperSheet` into static flow below `<footer>`, flashes a bright-white `#mobileNavDrawer` over dark UI, exposes `"RAM-ONLY TMPFS"` and `"SWEEPR VPN Security Lab"` entity drift, hardcodes GBP without `pricing-config.js`, and omits `#direct-answer` and `<aside>`)*
- **Pillar Grades:** Pillar A: **C** | Pillar B: **C+** | Pillar C: **C-** | Pillar D: **C+** | Pillar E: **C**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), `0px` nav overlap (`header` `77px`, `main` paddingTop `42px` below sticky header), `3` prose blocks `>75ch` (**`max: 117ch`, `median: 107ch`**), typography `h1=34.4px / h2=23.2px / h3=16.8px`, `0` contrast failures, `8` non-prose targets `<44px` (`0` `<24px`), `0` tables.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), `0px` nav overlap (**`header` wraps to `160.6px`**), `1` prose block `>75ch` (`max: 78ch`, `median: 71ch`), `8` targets `<44px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), `0px` nav overlap (`header` `77px`), `0` prose blocks `>75ch` (`max: 36ch`), `0` targets `<24px`, `1` `<44px` (`a.brand` line `97`). **Human-UA Mobile Defect (`nav.js:652`):** `#mobileInstallHelperSheet` relies on absent Tailwind `.fixed.inset-x-0.bottom-0` classes and falls into `position: static` below `<footer>`!

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Specific Smart-TV ACR telemetry domains (`gpm.samsungqbe.com`, `lgtvcommon.com` at `225`), `10.64.0.1` in-tunnel DNS (`225`), `~723 KB` Authenticode Windows client (`106, 156, 226`), and `30s` ARP/mDNS/OUI Wi-Fi scanner (`139, 226`).
  - **Fails Swap Test (Commodity Copy):** `"Deep-dive engineering guides from the SWEEPR VPN Security Lab..."` (`139`), `"Download Free Scanner"` (`159`), and raw `"2026"` badge padding (`137`).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Live link index to 13 specific technical guides (`170–221`) plus FAQ naming real ACR endpoints (`225`).
  - **Gaps:** None of the 13 cards (`170–221`) show Proof-of-Work metadata (protocol/vendor tag, verification date, command/blocklist count, or link to `/smart-tv-acr-blocklist.txt` `65`-domain artifact). `.hub-telemetry` (`133–136`) is static HTML without `/api/proof/live-stats` (`data-live-proof`) hydration.
- **Mechanism Over Adjectives:** Mixes strong specifics (`ARP/mDNS`, `10.64.0.1`, `MTU 1412/1380`) with unglossed infrastructure slang (`"RAM-ONLY TMPFS"` at `135`).
- **Opinionated POV:** Appropriately positions Smart-TV ACR blocking + local Wi-Fi scanning alongside kernel WireGuard (`225–226`).
- **AI Clichés & Template Tells:**
  - Raw `"• Verified 2026"` badge (`137`) and `<title>` `(2026)` (`line 6`, held in `stabilization_freeze_gate`).
  - Spec-dump `.cta-strip` subline (`156`: `"Authenticode-Signed Native Desktop App (~723 KB Win) • Free 30s LAN Device Scanner • £1.99 1st-Month Pro Trial (Save 50% Yearly at £74.99/yr)"`) packs 4 claims into one bullet-separated sentence.
- **Cross-Page / Truth Inconsistencies:**
  1. **Footer Entity Drift (`line 229`):** Prints `© 2026 SWEEPR VPN Security Lab. Open-Source Kernel WireGuard & RAM-Only Servers.` instead of the canonical `SWEEPR VPN (UK Sole Trader)` mandated by `#220`/`#240` (`protected-registry.json:2296`).
  2. **Unlocalized GBP & Missing `pricing-config.js` (`lines 105, 156, 160`):** Hardcodes `£1.99 Trial`, `£74.99/yr`, and `£6.25/mo` without loading `pricing-config.js` or `<span data-price="...">`.
  3. **Missing `#direct-answer` & `<aside data-journey-intent>`:** Hub omits both the `40–60`-word `#direct-answer` GEO summary (`ci_quality_gate_invariants`) and the standardized `<aside data-journey-intent>` bridge (`#250` P2-4a).
  4. **Stale Cache-Buster (`line 29`):** Loads `/nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `.hub-telemetry` (`133`), `<h1>` (`138`), and `.lead` (`139`) appear immediately, but `.lead` (`139`) is a dense `117ch` sentence and there is no `#direct-answer` (`40–60`w) overview or direct link to `/tools/smart-tv-tracking-check` above the tab bar. |
| **B2. Scannability** | **Needs Work** | `#hubFilterInput` (`166`) + live count (`167`) help scanning, **but** every card (`170–221`) displays a raw URL slug (`<code>/guides/...</code>`) instead of a 1-line summary, and `3` prose blocks hit `117ch` (`median: 107ch` at `1440px`). |
| **B3. Plain Everyday Language** | **Needs Work** | `"RAM-ONLY TMPFS"` (`135`), `"LAN ARP/mDNS device auditing"` (`139`), `"WireGuard cryptography"` (`139`), and `"Dual-Stack"` (`183`) lack plain-English outcomes for Smart-TV owners. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"View Plans (£6.25/mo Yearly)"` (`160`) and `"Install Now"` (`129`) are passive/generic; `"Download Free Scanner"` (`159`) is good. |
| **B5. User Outcomes Over Features** | **Needs Work** | `.cta-strip` (`156`) dumps `"Authenticode-Signed Native Desktop App (~723 KB Win)..."` instead of `"See every unknown device on your Wi-Fi in 30 seconds"`. |
| **B6. Progressive Disclosure** | **Needs Work** | 9 `.hub-tabs` (`141–151`) + `.cta-strip` (`153–162`) sit *between* `<h1>` and the actual `13` guide cards (`169–222`), pushing the guide grid below the fold on mobile/tablet. |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | Line `156` mentions `£1.99 1st-Month Pro Trial` without disclosing standard `£12.49/mo` renewal rate or `14-day refund`; `"Download (~723 KB)"` (`106`) lacks macOS/Android/OS clarity. |
| **B8. Consistent Voice / Tone** | **Pass** | Consistent technical engineering voice across the hub, zero AI hype adjectives. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Hero (`139`) and `.cta-strip` (`155–156`) speak impersonally until the FAQs (`225–226`, `"How can I..."`, `"my home Wi-Fi"`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Header `"Smart-TV ACR Spying Blocklists..."` (`138`) repeats in `<h2>` `"All 13 Verified Smart-TV ACR Spying Blocklists..."` (`164`), and raw slug `<code>/guides/...</code>` (`172–220`) echoes the card anchor text right above it. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:** High-contrast `#111315` dark theme (`0` contrast errors), `0px` overflow across `1440/768/390`. However:
  1. **Design-System Split & `#mobileInstallHelperSheet` Breakage (`nav.js:652`):** Omits `tailwind.min.css` and `style.css`, causing `#mobileInstallHelperSheet` to render `position: static` below `<footer>` on mobile human browsers!
  2. **Bright-White `#mobileNavDrawer` Flash (`lines 61, 115`):** Opening mobile nav on a `#111315` dark page blasts a pure `#ffffff` white sheet across the viewport.
  3. **`768px` Sticky Header Wrap (`lines 48, 95–113`):** At `768px`, `.nav` wraps onto two lines (`160.6px` tall = `15.7%` of viewport height).
  4. **Prose Measure (`1440px` / `768px`):** `.lead` (`74`: `max-width: 880px`) and FAQ `<p>` (`225–226`) stretch to **`117ch`** (`median: 107ch` at `1440px`, `78ch` at `768px`).

### Mandatory "What to Delete / Cut" List
1. **Delete raw URL slug subtitles inside all 13 cards (`lines 172, 176, 180, ..., 220`)** — `<code>/guides/stop-lg-smart-tv-acr-spying</code>` is low-value developer chrome (Tufte noise); replace with a 1-line user takeaway + category tag (e.g., `Smart TV · 8 domains`).
2. **Delete `"RAM-ONLY TMPFS"` infra jargon (`line 135`)** — replace with plain-English `"DISK-FREE RAM SERVERS"`.
3. **Delete `"SWEEPR VPN Security Lab"` entity drift (`line 229` and `.lead` `139`)** — align footer to canonical `© 2026 SWEEPR VPN (UK Sole Trader)` (`#220`/`#240`).
4. **Cut `.cta-strip` spec-dump subtitle (`line 156`)** — trim to 1 outcome sentence + explicit renewal note (`£1.99 1st mo, then £12.49/mo`).
5. **Cut `(2026 Guide)` from cards `211, 219` and `Verified 2026` from badge `137`** (subject to `stabilization_freeze_gate` for `<title>` `line 6`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Clean dark cards, but bright-white `#mobileNavDrawer` (`115`), `160.6px` wrapped header at `768px`, and broken static `#mobileInstallHelperSheet` (`nav.js:652`) hurt craft. |
| | Common Region | **Pass** | `.hub-telemetry`, `.cta-strip`, `.card` grid, and FAQs use clean dark `#181b1f` regions. |
| | Proximity | **Pass** | `#hubFilterInput` (`166`) sits directly above `.grid-cards` (`169`). |
| | Prägnanz | **Pass** | Simple 2-column/auto-fill card grid without clutter. |
| | Similarity | **Pass** | Consistent `#10b981` emerald primary vs `#34d399` outline buttons (`56–57`). |
| | Uniform Connectedness | **Pass** | `.hub-tabs` (`141–151`) clearly connect all 4 hubs + 5 tools. |
| | Von Restorff Effect | **Pass** | `.hub-tab.active` (`144`) and `.cta-strip` `.btn` (`159`) stand out cleanly. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `9` `.hub-tabs` (`142–150`) + `8` top nav links (`99–106`) + `13` cards + `14` footer links (`231–244`) create high link density. |
| | Chunking | **Needs Work** | `13` guide cards sit in one flat ungrouped alphabetical list (`169–222`) instead of grouped by **Smart-TV ACR (`5`)**, **DNS & IPv6 Leaks (`4`)**, and **Wi-Fi / DPI (`4`)**; `3` prose blocks exceed `75ch` (`117ch` max). |
| | Cognitive Bias | **Pass** | Honest, non-hyped copy without artificial countdowns. |
| | Cognitive Load | **Needs Work** | `"RAM-ONLY TMPFS"` (`135`), `"ARP/mDNS"` (`139`), and raw `/guides/...` path strings (`172–220`) add noise for TV owners. |
| | Flow | **Needs Work** | Users on mobile clicking `"Download Free Scanner"` (`159`) trigger `#mobileInstallHelperSheet` which drops below `<footer>` (`nav.js:652`). |
| | Goal-Gradient | **Pass** | Live `#hubFilterCount` (`"13 / 13 shown"`, `260`) gives immediate filter feedback. |
| | Hick's Law | **Needs Work** | `9` tabs + `13` ungrouped alphabetical cards slow finding a specific fix (e.g., Samsung vs WebRTC). |
| | Mental Model | **Needs Work** | Cards show `/guides/...` URL paths (`172–220`) rather than problem/TV-brand metadata. |
| | Miller's Law | **Needs Work** | `13` ungrouped cards and `14` pipe-separated footer links (`231–244`) exceed `7±2`. |
| | Peak-End Rule | **Needs Work** | Ends with `"SWEEPR VPN Security Lab"` entity mismatch (`229`), no `<aside data-journey-intent>`, and a broken bottom install sheet on mobile (`nav.js:652`). |
| | Selective Attention | **Pass** | `.cta-strip` and `#hubFilterInput` attract immediate scan focus. |
| | Serial Position | **Pass** | Strongest hub context and filter appear first; FAQs anchor bottom (`224–226`). |
| | Working Memory | **Pass** | `#hubFilterInput` (`166`) eliminates remembering card positions across 13 guides. |
| | Zeigarnik Effect | **Needs Work** | Missing an inline bridge to `/tools/smart-tv-tracking-check` inside `<aside>` or top hero to prompt an instant TV check. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Zero-CDN inline CSS + instant client-side filter (`248–264`) + `speculationrules` (`266–300`). |
| | Fitts's Law | **Needs Work** | `390px` has only `1` target `<44px` (`a.brand` `97`), and `.hub-tab` / `.btn` meet `48px`; however at `768px`/`1440px`, `8` top nav + footer links are `<44px`. |
| | Jakob's Law | **Needs Work** | Inline-dark layout looks visually disconnected from the light `#fafafa` `.glass-nav` tools (`/tools/smart-tv-tracking-check`) and flashes a white `#mobileNavDrawer` (`115`). |
| | Occam's Razor | **Needs Work** | Repeating `<code>/guides/...</code>` under every card (`172–220`) adds 13 redundant lines. |
| | Paradox of the Active User | **Pass** | Instant search `#hubFilterInput` (`166`) + direct `.hub-tabs` (`142–150`) serve active scanners immediately. |
| | Pareto Principle | **Needs Work** | Alphabetical sorting (`171–219`) puts niche `Philips Titan OS` #1 while high-volume `Samsung` (`219`) and `LG` (`211`) sit at the very bottom (#11 and #13)! |
| | Parkinson's Law | **Pass** | Tight `302`-line hub template. |
| | Postel's Law | **Pass** | Case-insensitive substring filter (`256`) handles partial brand queries smoothly. |
| | Tesler's Law | **Needs Work** | Does not separate Smart-TV guides from browser/router leak guides to reduce browsing friction. |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | Card URL slugs (`172–220`) waste vertical space without adding domain/outcome scent; `"View Plans (£6.25/mo Yearly)"` (`160`) omits annual billing total (`£74.99/yr` is in `156`). |
| | Visibility of System Status | **Needs Work** | `#hubFilterCount` (`260`) is great, but `.hub-telemetry` (`133–136`) is static and `#mobileNavDrawer` leaves `body.style.overflow = 'hidden'` stuck after mobile->desktop resize (`nav.js:536`). |
| | Error Prevention | **Needs Work** | Filter shows `"0 / 13 shown"` with zero empty-state fallback link (e.g., `"No guide matched—try our Smart-TV ACR Checker or Support"`); `#156` omits `£12.49/mo` renewal rate. |
| | Fogg Behavior Model | **Needs Work** | Broken `#mobileInstallHelperSheet` (`nav.js:652`) drops mobile conversion ability right after clicking `"Download Free Scanner"` (`159`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 (Discovery)** organic hub routing users to 13 spoken guides, `/download`, and `/pricing`. Missing `<aside data-journey-intent>` bridge (`#250` P2-4a) weakens tool/checkout handoff.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast `#hubFilterInput` (`248–264`), but alphabetical ordering buries Samsung/LG at #11/#13 (`211, 219`), and mobile download clicks trigger a broken static `#mobileInstallHelperSheet` (`nav.js:652`).
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`243`); zero empty-state fallback when `#hubFilterCount` hits `0 / 13`.
  - *Lifecycle Messaging Alignment:* Aligns on `~723 KB` Windows, `10.64.0.1` (`225`), `£1.99` trial, `£74.99/yr` (`£6.25/mo`), `30-second` scanner. Fails canonical entity (`"SWEEPR VPN Security Lab"` at `139, 229`), unlocalized GBP (`pricing-config.js` absent), and missing `£12.49/mo` post-trial rate (`156`).
  - *Involuntary Churn Prevention:* N/A on hub page.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, `0px` sticky nav overlap (`main` starts below `header`). Fails `1440px` prose measure (`3` blocks `>75ch`, max `117ch`), `768px` header wrapping (`160.6px` tall) + `1` block `>75ch` (`78ch`), mobile human-UA `#mobileInstallHelperSheet` (`position: static` below `<footer>` via `nav.js:652`), and `#mobileNavDrawer` `overflow: hidden` resize lock (`nav.js:536`).
- **Privacy / Legal Irony Check:** `gtag.js` (`33–39`) bot-gated (`nav.js:18-48`) and disclosed in `/privacy`; **entity drift `"SWEEPR VPN Security Lab"`** at `line 229` vs canonical `SWEEPR VPN (UK Sole Trader)`.
- **OS / Desktop Edge States:** `nav.js:598-750` rewrites `/download` (`106, 129, 159`), but desktop nav still prints `"Download (~723 KB)"` (`106`) to macOS/Linux visitors and mobile sheet styling is broken (`nav.js:652`).
- **CWV / SEO / OG / WCAG 2.2 AA:** `<title>` `55` ch (`<=60` PASS, contains `(2026)` held in `stabilization_freeze_gate`); `<meta desc>` `153` ch (`<=160` PASS); `CollectionPage` + `BreadcrumbList` (`40–41`, PASS); `og-guides.png` (`16`, PASS); `speculationrules` (`266–300`, PASS). Missing `#direct-answer` (`ci_quality_gate_invariants`), `0` contrast/heading-skip issues, `a.brand` (`97`) `<44px` on `390px`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Telemetry Strip Jargon (`line 135`)
- **Before (`website/guides.html:135`):**
  > `10GBPS WIREGUARD · RAM-ONLY TMPFS`
- **Round 1 Critique (Editorial Critic):** Fails Pillar B3 (exposes raw Linux filesystem flag `TMPFS` to Smart-TV privacy readers) and Pillar A (all-caps boilerplate shared identically across all 4 hubs).
- **Round 2 Draft & Critique:** Replace `RAM-ONLY TMPFS` with plain-English `DISK-FREE RAM SERVERS` and mention `65 ACR DOMAINS BLOCKED` specifically for `/guides`.
- **Round 3 Critique:** Keep crisp telemetry strip aesthetics (`tabular-nums`, concise) without jargon.
- **A-Grade Final Iterated Rewrite:**
  > `10GBPS WIREGUARD · DISK-FREE RAM SERVERS · 65 TV DOMAINS`

### Item 2 — Hero Lead Paragraph (`line 139`)
- **Before (`website/guides.html:139`):**
  > `Deep-dive engineering guides from the SWEEPR VPN Security Lab covering Smart-TV Automatic Content Recognition (ACR) domain blocklists, 30-second LAN ARP/mDNS device auditing, and WireGuard cryptography.`
- **Round 1 Critique:** Fails Pillar A (`"SWEEPR VPN Security Lab"` non-canonical entity), Pillar B2 (`117ch` at `1440px`), Pillar B3 (`LAN ARP/mDNS`, `WireGuard cryptography`), and Pillar B9 (zero `"you/your"`).
- **Round 2 Draft & Critique:** Address the reader directly (`"your Smart TV"`, `"your home Wi-Fi"`), name `SWEEPR VPN Engineering` (canonical), and state the concrete outcome (`block viewing-data telemetry`, `spot unknown devices in 30s`).
- **Round 3 Critique:** Constrain `.lead` CSS to `max-width: 65ch` and confirm zero AI clichés.
- **A-Grade Final Iterated Rewrite:**
  > `Step-by-step guides from SWEEPR VPN Engineering to block Smart-TV screenshot tracking, spot unknown devices on your home Wi-Fi in 30 seconds, and seal browser IPv6 and WebRTC leaks.`

### Item 3 — `.cta-strip` Spec-Dump Copy (`lines 155–160`)
- **Before (`website/guides.html:155-160`):**
  > `Run the Free 30-Second Home Wi-Fi & ISP Speed Diagnostic`
  > `Authenticode-Signed Native Desktop App (~723 KB Win) • Free 30s LAN Device Scanner • £1.99 1st-Month Pro Trial (Save 50% Yearly at £74.99/yr)`
  > Buttons: `Download Free Scanner` | `View Plans (£6.25/mo Yearly)`
- **Round 1 Critique:** Fails Pillar B5/B10 (`156` jams 4 bullet specs into one sentence), Pillar B7 (`£1.99` omits `£12.49/mo` renewal rate), and Pillar B4 (`"View Plans..."`).
- **Round 2 Draft & Critique:** Foreground user benefit (`"See every device on your home Wi-Fi in 30 seconds"`), surface Authenticode signing concisely, disclose `£12.49/mo` after `£1.99` month 1 + `14-day refund`, and use action-oriented button copy.
- **Round 3 Critique:** Check canonical pricing accuracy (`£1.99` -> `£12.49/mo`, `£74.99/yr` flat) and keep crisp 2-line hierarchy.
- **A-Grade Final Iterated Rewrite:**
  > **Headline:** `See Every Device on Your Home Wi-Fi in 30 Seconds`
  > **Subcopy:** `Free Authenticode-signed scanner (~723 KB Windows, ~7.6 MB macOS). Optional Pro VPN starts at £1.99 month one (then £12.49/mo) or £74.99/yr flat with 14-day refund.`
  > **Buttons:** `Scan Home Wi-Fi Free (~723 KB)` | `Lock £74.99/yr Flat Pro`

### Item 4 — Footer Entity Drift (`line 229`)
- **Before (`website/guides.html:229`):**
  > `© 2026 SWEEPR VPN Security Lab. Open-Source Kernel WireGuard & RAM-Only Servers.`
- **Round 1 Critique:** Violates Protected Registry `#220`/`#240` (`canonical_entity: SWEEPR VPN (UK Sole Trader)`).
- **Round 2 Draft & Critique:** Replace `SWEEPR VPN Security Lab` with `SWEEPR VPN (UK Sole Trader)` while preserving the concise technical descriptor.
- **Round 3 Critique:** Verify exact match with `alternatives-totalvpn.html:599` and `es-leak-test.html:235`.
- **A-Grade Final Iterated Rewrite:**
  > `© 2026 SWEEPR VPN (UK Sole Trader). Kernel WireGuard & Diskless RAM-Only Servers.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate (P2-1)]` — Stripping `(2026)` from `<title>` (`line 6`) and `2026` from `.badge` (`137`) / cards (`211, 219`) is held under the `P2-1` Stabilization Freeze Gate.
- `[TRIBUNAL_CANDIDATE: entity_and_compliance_decisions (#220, #240)]` — Replacing `"SWEEPR VPN Security Lab"` (`lines 139, 229`) with canonical `"SWEEPR VPN (UK Sole Trader)"` / `"SWEEPR VPN Engineering"`.
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Adding a `40–60`-word `#direct-answer` block + E-E-A-T byline and `<aside data-journey-intent>` bridge (`P2-4a`) must preserve `<25%/<30%` 5-gram Dice overlap.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** Fix `#mobileInstallHelperSheet` (`nav.js:652`) on `website/guides.html` (and all inline-dark pages) by injecting scoped CSS (`.sweepr-mobile-sheet { position: fixed; left: 0; right: 0; bottom: 0; ... }`) directly inside `nav.js` or inline `<style>` (`42–92`) so it docks cleanly instead of falling into `position: static` below `<footer>`.
2. **[P1 | Effort: Low | Impact: High]** Align entity strings in `website/guides.html:139, 229` from `"SWEEPR VPN Security Lab"` to `"SWEEPR VPN Engineering"` / `"SWEEPR VPN (UK Sole Trader)"` `[TRIBUNAL_CANDIDATE: entity_and_compliance_decisions]`, and replace `"RAM-ONLY TMPFS"` (`135`) with `"DISK-FREE RAM SERVERS"`.
3. **[P1 | Effort: Low | Impact: Med]** Load `pricing-config.js?v=aa3a77f1` and wrap GBP prices (`156, 160`) in `<span data-price="...">` with explicit `£12.49/mo` post-trial renewal disclosure; update `nav.js?v=e9ff01fc` (`29`) to `?v=91af9eb5`.
4. **[P1 | Effort: Low | Impact: Med]** Match `#mobileNavDrawer` (`61, 115`) to the dark `#181b1f` / `#f3f4f6` palette (eliminating the jarring bright-white flash), fix `nav.js:536` `body.style.overflow` on resize, prevent `768px` header double-row wrapping (`160.6px` -> single compact row), and constrain `.lead, main p` to `max-width: 65ch` (`117ch` -> `<=75ch`).
5. **[P2 | Effort: Low | Impact: Med]** Group the `13` cards (`169–222`) into 3 scannable subheadings (**Smart-TV ACR (`5`)**, **DNS/IPv6/WebRTC Leaks (`4`)**, **Wi-Fi & DPI (`4`)**), replace raw `/guides/...` URL slug subtitles (`172–220`) with 1-line outcome descriptions, and add an empty-state fallback to the filter script (`248–264`).
6. **[P2 | Effort: Low | Impact: Med]** Add a `40–60`-word `#direct-answer` GEO block + `<aside data-journey-intent="hub_to_tool">` linking to `/tools/smart-tv-tracking-check` `[TRIBUNAL_CANDIDATE: #250]`, and elevate `a.brand` (`97`) / footer links to `min-height: 44px`.
