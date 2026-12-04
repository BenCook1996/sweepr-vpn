# Page Audit: `guides--stop-roku-vizio-firetv-spying`

## 1. Header Metadata
- **Slug:** `guides--stop-roku-vizio-firetv-spying`
- **URL Route:** `/guides/stop-roku-vizio-firetv-spying`
- **File Path:** `website/guides/stop-roku-vizio-firetv-spying.html` (`444` lines)
- **Category:** `landing-seo` (`/guides/*` multi-ecosystem Smart-TV ACR privacy pSEO spoke)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, warm mineral paper, `tailwind.min.css?v=fbbf784c` matching disk, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`)
- **Overall Grade:** **D** (*Visibly AI-Generated / High Friction* — unreadable **`1.22:1` WCAG contrast failure** inside the `iptables` `<pre>` block (`line 264`) caused by uncompiled `text-purple-200`, fixed `.glass-nav` clipping `<article>` by `9–29px` across every viewport, off-brand purple template accents (`lines 200–252, 329–343`), unmasked `390px` table overflow, `126ch` desktop prose lines, `11` `<24×24px` tap targets, unverified `"Zero Prime Video Buffering"` micro-badge (`321`), and a link (`line 329`) to `/setup/apple-tv-tvos-17-wireguard` which is frozen/pending 301 consolidation in `P2-1`)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **B-**
  - **Pillar B (Content Quality & UX Writing):** **C**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15`, **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`** (`firstMainChildTop: 64px`), **WCAG contrast failure (`1.22:1`, req `4.5:1`)** on `<code>` inside `<pre>` (`line 264`: `rgb(31,41,55)` on `rgb(15,23,42)`), `12 / 14` prose blocks `>75ch` (`max: 126ch`, `median: 84ch`), `12 / 32` non-prose targets `<44px` (`11 <24px`), table `846px` vs `846px`.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`** (`top: 64px`), **WCAG `1.22:1` contrast failure** on `<pre>` (`line 264`), `7 / 14` prose blocks `>75ch` (`max: 86ch`, `median: 79ch`), `12 / 32` targets `<44px` (`11 <24px`), table `703px` vs `703px`.
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`** (`top: 48px`), **WCAG `1.22:1` contrast failure** on `<pre>` (`line 264`), prose `max: 42ch` (`median: 35ch`), `12 / 29` non-prose targets `<44px` (`11 <24px`), `1 / 1` table (`lines 224–255`) overflows parent without `.edge-scroll-mask` (`423px` vs `340px`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Lines 222–280:** Richly specific to Roku's hardcoded `8.8.8.8`/`8.8.4.4` DNS bypass (`lines 206, 239, 263, 288`), Vizio SmartCast Inscape HDMI input-scaler fingerprinting (`243–245, 271–272`), and Fire OS metrics + Prime Video safelist (`aiv-cdn.net`, `primevideo.com`, `pv-cdn.net` at `251, 278, 296`). Weakest on generic card framing (`3-Ecosystem Privacy Guide` purple pill `202`, `Get Router Shield (£6.25/mo) ->` `214`, `Choose Annual Router Shield ->` `313`) and off-brand purple AI template styling.
- **Proof of Work Artifacts & Gaps:**
  - **Present (Strong):** Real `iptables` NAT PREROUTING port-53 DNAT intercept rules (`lines 264–266`) targeting `10.64.0.1:53`, plus accurate host lists (`cooper.logs.roku.com`, `scribe.logs.roku.com`, `ads.roku.com`, `ravm.tv`, `inscape.tv`, `tvinteractive.tv`, `cognitivetv.com`, `device-metrics-us.amazon.com`, `fls-na.amazon.com`, `aax-eu.amazon-adsystem.com`) matching `website/smart-tv-acr-blocklist.txt:41-71`.
  - **Gaps:**
    1. **Outdated `iptables`-Only Snippet (`lines 264–266`):** Modern OpenWrt (`22.03` / `23.05` / `24.10` `fw4`) uses **`nftables`**, not `iptables`, by default—pasting `iptables` fails with `command not found` on current OpenWrt routers unless `iptables-nft` is installed!
    2. **Unverified Micro-Badge (`line 321`):** `"Zero Prime Video Buffering"` is an unverified performance guarantee in the footer badge strip.
    3. **Missing `/smart-tv-acr-blocklist.txt` & Authenticode Proof:** Never links SWEEPR's public 65-domain blocklist file directly or surfaces SHA-256 (`B2D1A295...`) for the `~723 KB` scanner.
- **Mechanism Over Adjectives:** Excellent concrete mechanisms (`Roku hardcoded 8.8.8.8 fallback` `263`, `Inscape panel input scaler` `292`, `port-53 DNAT redirect` `264–266`).
- **Opinionated POV:** Strongly argues why DHCP DNS changes alone fail on Roku (`263, 288`) and why Vizio SmartCast spies even over external HDMI inputs (`271, 292`).
- **AI Clichés Detected:** Purple Tailwind card gradient aesthetic (`border-purple-500/30`, `bg-purple-600`, `bg-purple-50/50`, `text-purple-200`, `hover:border-purple-400`); subtle `"subsidise their hardware cost"` phrasing inside JSON-LD `TechArticle.description` (`line 33`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Line 329 (`P2-1` Stabilization Freeze Link):** Links `/setup/apple-tv-tvos-17-wireguard`, which is slated for 301 consolidation under held CRM workstream `P2-1` (`protected-registry.json:26`).
  - **Line 278 Hardcoded Pricing & No Add-on Transparency:** Hardcodes `£74.99/yr — £6.25/mo ... +£14.99/yr` without `<span data-price="...">` wrappers (desyncing on currency change), while `lines 214, 305` omit the `+£14.99/yr` Smart-TV Shield add-on price!
  - **Line 33 (`SoftwareApplication.operatingSystem`):** Unconditionally lists `iOS` and `Linux` (`#220`/`#240` pre-launch conflict).
  - **Line 2 (`<html lang="en">`) vs Line 18 (`og:locale="en_GB"`):** Locale mismatch.
  - **Domain Count Alignment Check:** Mentions `cooper.logs.roku.com`, `inscape.tv`, `device-metrics-us.amazon.com`, etc. (`lines 238–251, 263, 271, 278`)—all verified present in `website/smart-tv-acr-blocklist.txt:41-71`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`191–197`, 54w) efficiently lists all 3 ecosystems + menu paths + router domains, **but** Verdict card (`200–217`) immediately adds a second intro summary before the comparison table (`220`) and steps (`260`). |
| **B2. Scannability** | **Needs Work** | `12 / 14` prose blocks at `1440px` exceed `75ch` (`max: 126ch`, `med: 84ch`) and `7 / 14` at `768px` (`max: 86ch`). Sections 1–3 (`261–279`) pack multi-step menu navigation inline inside paragraphs (`262, 272, 277`) instead of bulleted/numbered steps (compare `stop-lg` `264–268` which used `<ol>`). |
| **B3. Plain Everyday Language** | **Needs Work** | Uses `port-53 DNAT intercept rule` (`263`), `input scaler` (`292`), and `carousel preloads` (`277`) without quick plain-English glosses (*"a router rule that catches sneaky 8.8.8.8 lookups and forces them to your filter"*). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Get Router Shield (£6.25/mo) ->` (`214`) and `Choose Annual Router Shield ->` (`313`) imply a standalone `"Router Shield"` at `£6.25/mo` instead of VPN Pro (`£74.99/yr`) + Smart-TV Shield (`+£14.99/yr`); `Audit Streaming Sticks Free (~723 KB Win)` (`210`) is specific and strong. |
| **B5. User Outcomes Over Features** | **Pass** | Clearly frames the concrete user fears: HDMI screenshot spying across external Apple TV/consoles (`271, 292`) and breaking Prime Video (`295–296`). |
| **B6. Progressive Disclosure** | **Needs Work** | Groups 3 distinct TV platforms well, **but** forces Fire TV / Vizio readers to read `iptables` NAT rules (`264–266`) inside dense paragraphs rather than collapsible/labelled per-brand steps. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | `iptables` snippet (`264–266`) lacks a critical warning that OpenWrt 22.03+ uses `nftables`/`fw4` (or LuCI Port Forwards UI) and requires excluding the router/VPN interface to avoid DNS loops; `lines 214, 305` omit `+£14.99/yr` add-on clarity. |
| **B8. Consistent Voice / Tone** | **Needs Work** | Solid engineering voice undermined by off-brand purple AI card aesthetic (`200–252`) and marketing fluff badge `"Zero Prime Video Buffering"` (`321`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Hero (`186`), Section 1 (`262`), and Section 2 (`271`) address `"you"`, while `#direct-answer` (`193`), Verdict (`206`), and Section 3 (`277–278`) slip into third-person reference documentation (`"Roku streaming players..."`, `"On Fire TV Stick 4K Max..."`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats the exact 3-brand opt-out menu paths + domain lists across `#direct-answer` (`193`), Matrix (`236–252`), Sections 1–3 (`262–278`), and FAQs (`287–296`); Related Guides (`334–338`) injects an off-topic Steam Deck gaming card. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Contrast Defect (`1.22:1` — Invisible `iptables` Code Block):**
  - **Line `264`** uses `<pre class="bg-slate-900 text-purple-200 text-xs sm:text-sm p-4 rounded-xl overflow-x-auto">`. Because `text-purple-200` is **not compiled in `website/tailwind.min.css`**, `<code>` inherits `body.text-gray-800` (`#1f2937`) on `bg-slate-900` (`#0f172a`) = **`1.22:1` contrast** across `1440px`, `768px`, and `390px`! The critical Roku port-53 DNAT `iptables` rule is completely unreadable.
- **CRITICAL Fixed `.glass-nav` Overlap (`9px` / `13px` / `29px`):**
  - `style.css:119` (`position: fixed`) clips `<article>` (`main` `py-12` at `line 178`) by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **AI Tells & Visual Inconsistency:**
  - Off-brand purple Tailwind template accents (`border-purple-500/30` `200`, `bg-purple-600` `201`, `bg-purple-50/50 text-purple-900` `231–251`, `hover:border-purple-400 text-purple-600` `329–343`) jar against SWEEPR's emerald (`#10b981`) header, `#direct-answer`, and `<aside>` (`371–386`).
  - Related Guides (`329–367`) mix 3 old purple cards with subtitles (`329–343`) and 6 newer emerald-pill cards with bloated raw H1s (`354, 358, 362, 366`).
- **Mobile Table, Line-Length & Tap Targets:**
  - `390px` table (`224–255`) overflows `340px` parent (`423px`, `withoutMaskCount: 1`).
  - `1440px`: `12 / 14` prose blocks `>75ch` (`max: 126ch`, `med: 84ch` — highest count >75ch of all 13 guides!); `768px`: `7 / 14` `>75ch` (`max: 86ch`).
  - `390px`: `11` non-prose targets `<24×24px` (`12 <44×44px`).

### What to Delete / Cut (Exact Line Ranges)
- **Delete off-brand purple template classes (`lines 200, 201, 231, 239, 245, 251, 264, 329–343`)** — unify onto `emerald-*` and `text-emerald-300` (fixing the `1.22:1` `<pre>` failure simultaneously).
- **Delete unverified `"Zero Prime Video Buffering"` micro-badge (`line 321`)** — replace with factual `"Prime Video & 4K CDNs Safelisted"`.
- **Cut off-topic Steam Deck card (`lines 334–338`)** and review/update `/setup/apple-tv-tvos-17-wireguard` (`line 329`, held in `P2-1`) in Related Guides (`326–369`), subject to `#129/#310/#203` Tribunal guardrails.
- **Delete redundant `"3-Ecosystem Privacy Guide"` corner ribbon (`lines 201–203`)** inside the Verdict card.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | `1.22:1` unreadable `<pre>` block (`264`), `9–29px` navbar overlap (`178`), clashing purple-vs-emerald cards, and mixed Related card styles (`329–367`) break visual craft. |
| | 2. Common Region | **Pass** | Section cards (`200, 220, 260, 269, 275, 283, 371`) delineate each TV brand clearly. |
| | 3. Proximity | **Needs Work** | `11` non-prose targets (`188, 195, 395–403`) fail `24px` tap clearance at `390px`. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Two top summary blocks (`#direct-answer` `191` + Verdict `200`) and mixed purple/emerald card systems add unnecessary complexity. |
| | 5. Similarity | **Fail** | Related Guides (`329–343` purple + descriptions vs `344–367` emerald pills without descriptions) violate visual consistency. |
| | 6. Uniform Connectedness | **Pass** | 3-row matrix (`225–254`) cleanly maps Ecosystem -> Menu Path -> Hosts -> Router Rule. |
| | 7. Von Restorff Effect | **Fail** | The dark `<pre>` box (`264`) meant to highlight the critical Roku DNAT fix turns into an unreadable `1.22:1` dark block due to uncompiled `text-purple-200`. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `9` Related cards + `9` footer links + dual CTAs in Verdict (`209–215`), Banner (`308–314`), and `<aside>` (`382–383`). |
| | 9. Chunking | **Fail** | `12 / 14` prose blocks `>75ch` (`max: 126ch`); menu paths (`262, 272, 277`) are buried inside paragraphs instead of numbered step lists. |
| | 10. Cognitive Bias (Trust/Honesty) | **Needs Work** | `"Zero Prime Video Buffering"` (`321`) overpromises on ISP/CDN playback; `"Get Router Shield (£6.25/mo)"` (`214`) obscures `+£14.99/yr` add-on fee until `line 278`. |
| | 11. Cognitive Load | **Needs Work** | Mixing 3 different OSes (Roku, Vizio, Fire TV) inside single inline paragraphs (`262–278`) without step bullets increases scanning effort. |
| | 12. Flow | **Fail** | Readers hit an invisible `1.22:1` `iptables` block (`264`) mid-page and `29px` fixed nav clipping at `390px`. |
| | 13. Goal-Gradient Effect | **Pass** | Clear brand-by-brand progression (`1. Roku` -> `2. Vizio` -> `3. Fire OS`) toward `/tools/smart-tv-tracking-check` (`382`). |
| | 14. Hick's Law | **Needs Work** | Competing CTAs (`Audit Streaming Sticks Free` `210` vs `Get Router Shield` `214` vs `Inspect Streaming TV Hosts` `382`). |
| | 15. Mental Model | **Pass** | Explains *why* Roku ignores DHCP DNS (`8.8.8.8` fallback `263`) and *why* Vizio spies even on HDMI inputs (`input scaler` `292`). |
| | 16. Miller's Law | **Needs Work** | `9` Related cards (`329–367`) and `9` footer links sit at the edge of `7 ± 2`; verbose titles (`354, 358, 362`) slow scanning. |
| | 17. Peak-End Rule | **Pass** | `<aside>` (`371–386`) ends cleanly with direct host inspection CTA (`/tools/smart-tv-tracking-check`). |
| | 18. Selective Attention | **Needs Work** | `29px` mobile header overlap clips `<article>` top spacing; purple `"3-Ecosystem Privacy Guide"` ribbon (`201`) competes with `#direct-answer` (`191`). |
| | 19. Serial Position Effect | **Needs Work** | Slots 1–3 of Related Guides (`329–343`) put Apple TV (`P2-1` pending merge) and Steam Deck (off-topic) ahead of `/tools/smart-tv-tracking-check` (`344`) and Samsung/LG ACR guides (`352–367`). |
| | 20. Working Memory | **Needs Work** | Expects users to track 12+ telemetry hosts + 3 safelist domains across dense paragraphs. |
| | 21. Zeigarnik Effect | **Pass** | Revealing that Roku bypasses Pi-hole via `8.8.8.8` (`263`) creates strong motivation to audit/fix one's router. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`408–442`) loads quickly. |
| | 23. Fitts's Law | **Fail** | `11` non-prose targets `<24×24px` (`12 <44×44px`) at `390px` (`188, 195, 395–403`). |
| | 24. Jakob's Law | **Needs Work** | `9–29px` fixed navbar overlap (`58, 178`) and invisible code block (`264`) break usability norms. |
| | 25. Occam's Razor | **Needs Work** | Verdict card (`200–217`) duplicates `#direct-answer` (`191–197`); Steam Deck card (`334–338`) adds noise. |
| | 26. Paradox of the Active User | **Needs Work** | Users wanting a quick browser check of Roku/Vizio/Fire TV hosts (`/tools/smart-tv-tracking-check`) don't see it until `line 344` / `382`. |
| | 27. Pareto Principle | **Pass** | Targets the 3 biggest TV/stick ACR offenders and their exact non-negotiable fixes (Roku port-53 DNAT, Vizio HDMI opt-out, Fire OS Prime safelist). |
| | 28. Parkinson's Law | **Pass** | Concise `444`-line multi-ecosystem guide with crisp 3-row matrix (`225–254`). |
| | 29. Postel's Law | **Needs Work** | `iptables` rule (`264–266`) breaks on modern OpenWrt (`nftables`/`fw4`) without an `nft` equivalent or warning. |
| | 30. Tesler's Law | **Pass** | Pairs manual router DNAT instructions (`264`) with automated SWEEPR Shield (`278`) and browser host checker (`382`). |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `Get Router Shield (£6.25/mo)` (`214`) hides the `+£14.99/yr` add-on fee; `329` links to `/setup/apple-tv-tvos-17-wireguard` (scheduled for `P2-1` 301 consolidation). |
| | 32. Visibility of System Status | **Needs Work** | `#mobileNavDrawer` desktop resize leak (`nav.js:530`). |
| | 33. Error Prevention | **Fail** | Unreadable `1.22:1` `<pre>` (`264`); `iptables` snippet lacks OpenWrt `fw4` `nftables` warning & DNS-loop note; unmasked `390px` table overflow (`224–255`); unconditional `iOS` JSON-LD (`33`). |
| | 34. Fogg Behavior Model | **Needs Work** | High motivation (cross-platform TV privacy), **but** Ability collapses at `line 264` (`1.22:1` unreadable DNAT commands) and unclear `£6.25/mo` vs `+£14.99/yr` add-on pricing (`214` vs `278`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 (Discovery)** -> **Lead Magnet** (`/download` 30s LAN scanner + `/tools/smart-tv-tracking-check`) -> **Stage 2 (Pro + Wi-Fi Radar & Smart-TV Shield Add-on)**. Pricing clarity leaks at `lines 214, 305, 313` where `£6.25/mo` omits the `+£14.99/yr` add-on cost.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast browser TTV via `/tools/smart-tv-tracking-check` (`344, 382`), though hidden below the fold; DIY `iptables` snippet (`264`) slows TTV for OpenWrt 23.05+ users lacking `nftables` syntax.
  2. **Self-Serve to Support Handoffs:** Links `/tools/smart-tv-tracking-check` (`382`), `/pricing` (`383`), and footer `/support` (`402`), but lacks router-setup handoff (`/setup/openwrt-wireguard-router` or `/setup/gl-inet-travel-router`) right below `line 266`.
  3. **Lifecycle Messaging Alignment:** Line `278` hardcodes GBP (`£74.99/yr — £6.25/mo ... +£14.99/yr`) without `data-price` spans, desyncing from `#currencySelectorMount` localization.
  4. **Involuntary Churn Prevention:** N/A (acquisition spoke).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`9px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` clips `<article>` (`main` `py-12` at `178`).
  - **Table Overflow (`390px`):** `224–255` (`423px` vs `340px`, `withoutMaskCount: 1`).
  - **Prose Measure (`1440px` & `768px`):** `12 / 14` blocks `>75ch` at `1440px` (`max: 126ch`, `med: 84ch`); `7 / 14` `>75ch` at `768px` (`max: 86ch`, `med: 79ch`).
  - **Tap Targets (`390px`):** `11 <24×24px` (`12 <44×44px`).
- **Privacy & Legal Irony Check:** GA4 (`G-7D28EEMNXX`, `45–51`) disclosed in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`33, 393`) and `SWEEPR VPN Engineering` (`188`) compliant; zero geo-unblocking claims.
- **OS/Desktop Edge States:** `SoftwareApplication.operatingSystem` (`line 33`) lists `iOS` unconditionally (`#220`/`#240` conflict).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`44` chars `<=60` ✅), `<meta description>` (`145` chars `<=160` ✅), `#direct-answer` (`54` words in `40–60`w ✅), `og:image` (`og-guides.png` ✅), `speculationrules` (`408–442` ✅), `0` `FAQPage`/`HowTo` JSON-LD ✅, `0` heading skips ✅.
  - **HTML `lang` mismatch:** `<html lang="en">` (`2`) vs `og:locale="en_GB"` (`18`).
  - **Stale Asset Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** **CRITICAL FAIL** on SC 1.4.3 Contrast (`1.22:1` at `line 264`) and **FAIL** on SC 2.5.8 Target Size (`11` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Unreadable `<pre>` Block & Outdated `iptables`-Only Snippet (`lines 264-266`)
- **Before:**
  > `<pre class="bg-slate-900 text-purple-200 text-xs sm:text-sm p-4 rounded-xl overflow-x-auto"><code># OpenWrt / Linux router: Force hardcoded Roku DNS (8.8.8.8) into SWEEPR sinkhole 10.64.0.1`
  > `iptables -t nat -A PREROUTING -i br-lan -p udp --dport 53 -j DNAT --to-destination 10.64.0.1:53`
  > `iptables -t nat -A PREROUTING -i br-lan -p tcp --dport 53 -j DNAT --to-destination 10.64.0.1:53</code></pre>`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix `text-purple-200` -> `text-emerald-300` (`1.22:1` -> `>11:1` WCAG AAA) and add an `nftables` (`fw4`) / LuCI note for OpenWrt 22.03+ routers so copy-pasters don't hit `iptables: command not found`.
  - *Round 2 (Critique — Pillar A + B7 + Pillar D Error Prevention):* Add explicit `-d ! 10.64.0.1` / exclude-destination hint or note so users understand it only intercepts LAN-to-WAN port 53 requests (like `8.8.8.8`).
  - *Round 3 (Refine — Critic Sign-off):* Approved—readable, accurate across legacy and modern OpenWrt.
- **A-grade Final Iterated Rewrite:**
  > `<pre class="bg-slate-900 text-emerald-300 text-xs sm:text-sm p-4 rounded-xl overflow-x-auto"><code># OpenWrt 22.03+ (fw4 / nftables) or LuCI -> Network -> Firewall -> Port Forwards:`
  > `# Redirect LAN UDP/TCP port 53 (e.g. Roku hardcoded 8.8.8.8) to 10.64.0.1:53`
  > `nft add rule inet fw4 dstnat iifname "br-lan" udp dport 53 ip daddr != 10.64.0.1 dnat to 10.64.0.1:53`
  > `nft add rule inet fw4 dstnat iifname "br-lan" tcp dport 53 ip daddr != 10.64.0.1 dnat to 10.64.0.1:53`
  > `# Legacy OpenWrt (iptables / fw3):`
  > `iptables -t nat -A PREROUTING -i br-lan ! -d 10.64.0.1 -p udp --dport 53 -j DNAT --to-destination 10.64.0.1:53</code></pre>`

### Item 2: Verdict Card & Add-On Pricing Opacity (`lines 200-217`)
- **Before:**
  > Badge (`202`): `3-Ecosystem Privacy Guide`
  > Heading (`204`): `Contrasting Roku OS, Vizio Inscape & Amazon Fire OS Telemetry`
  > CTA (`214`): `Get Router Shield (£6.25/mo) →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Strip purple template styling (`200–202`), replace passive gerund heading (`Contrasting...`), and add clear pricing transparency for the Smart-TV Shield add-on (`+£14.99/yr` on top of Pro).
  - *Round 2 (Critique — Pillar B4/B5/B7):* Give non-Windows/non-SSH users a direct link to inspect all 65 ACR domains in-browser (`/tools/smart-tv-tracking-check`) alongside the `~723 KB` Windows LAN scanner.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > Heading: `Why Roku, Vizio &amp; Fire TV Keep Tracking After You Opt Out`
  > Body: `Roku sticks ignore your router's DHCP DNS by hardcoding Google's 8.8.8.8, Vizio Inscape hashes every HDMI input (even consoles and Apple TV), and Fire OS mixes retail telemetry with home-screen ads. Inspect your router/TV blocklist in seconds or run our ~723 KB Windows scanner (Authenticode-signed; zero router passwords needed).`
  > CTAs: `Audit Streaming Sticks (~723 KB Win)` (`/download`) | `Inspect ACR Blocklist Free →` (`/tools/smart-tv-tracking-check`)

### Item 3: Section 3 Hardcoded Pricing (`website/guides/stop-roku-vizio-firetv-spying.html:278`)
- **Before:**
  > `You can deploy automated router-level rules across 3 devices plus your gateway with SWEEPR Pro (£74.99/yr — £6.25/mo, 14-day guarantee) plus the Wi-Fi Radar & Smart-TV Shield add-on (+£14.99/yr).`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Wrap every GBP amount in `pricing-config.js` `data-price` spans so currency switches apply consistently across the page.
  - *Round 2 (Critique — Pillar A + Pillar E):* Mention `0% Year-2 renewal hikes` and link directly to `/smart-tv-acr-blocklist.txt` for DIY router owners who want the free 65-domain list.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `For DIY routers, copy all 65 verified hosts from our free <a href="/smart-tv-acr-blocklist.txt" class="text-emerald-700 font-semibold underline">/smart-tv-acr-blocklist.txt</a> list; or automate router-level sinkholing across 3 devices plus unlimited gateways with SWEEPR Pro (<span data-price="annualStr">£74.99</span>/yr — <span data-price="annualPerMonthStr">£6.25</span>/mo flat, 0% renewal hikes, 14-day guarantee) and the Wi-Fi Radar &amp; Smart-TV Shield add-on (<span data-price="addonAnnualStr">+£14.99</span>/yr).`

### Item 4: Conversion Banner & Unverified Micro-Badge (`lines 303-322`)
- **Before:**
  > Body (`305`): `Detect every Roku stick, Vizio panel, and Fire TV dongle on your Wi-Fi in seconds, then block ACR domains across 3 devices plus your router for £6.25/mo (£74.99/yr).`
  > CTA (`313`): `Choose Annual Router Shield →`
  > Badge (`321`): `Zero Prime Video Buffering`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace unverified `"Zero Prime Video Buffering"` (`321`) with `"Prime Video & 4K CDNs Safelisted"`; surface `+£14.99/yr` add-on price transparently in `305`.
  - *Round 2 (Critique — Pillar B4/B7 + Pillar A):* Replace `"Choose Annual Router Shield ->"` with clear `"View VPN + TV Shield Plans ->"` linking `/pricing` (or `/order?plan=annual` with clear copy).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > Body (`305`): `Spot every Roku, Vizio, and Fire TV on your Wi-Fi in 30 seconds, then sinkhole ACR telemetry across 3 devices plus unlimited routers from <span data-price="annualPerMonthStr">£6.25</span>/mo (<span data-price="annualStr">£74.99</span>/yr) + <span data-price="addonAnnualStr">+£14.99</span>/yr Smart-TV Shield.`
  > CTA (`313`): `Get VPN + Smart-TV Shield →`
  > Badge (`321`): `Prime Video & 4K CDNs Safelisted`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #129 / #310 / #203]` — Related Guides Link (`line 329`):** Links `/setup/apple-tv-tvos-17-wireguard`, which is slated for 301 consolidation under held workstream `P2-1` (`protected-registry.json:26`); removing the off-topic Steam Deck card (`334–338`) also touches `#203`.
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 33`):** Unconditionally lists `iOS` (pre-launch) and `Linux` (CLI `.conf` only).
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — `title` (`7`), `meta description` (`8`), `H1` (`185–187`), `#direct-answer` (`191–197`, 54w), `#eeat-author-byline` (`188`), `<aside>` (`371–386`):** Protected SEO & E-E-A-T items.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `1.22:1` `<pre>` contrast failure & purge off-brand purple template classes** (`website/guides/stop-roku-vizio-firetv-spying.html:200-252, 264, 329-343`). Replace `text-purple-200` on `line 264` with `text-emerald-300` (raising contrast from `1.22:1` to `>11:1`), update `iptables` snippet to include OpenWrt 22.03+ `nftables`/`fw4` syntax, and unify purple accents onto `emerald-*`.
2. **[P1 | Effort: Low | Impact: High]** **Fix fixed `.glass-nav` `9px`/`13px`/`29px` `<article>` overlap** (`website/guides/stop-roku-vizio-firetv-spying.html:58, 178` or `website/style.css:119`). Add `pt-24 md:pt-28` on `<main>`.
3. **[P1 | Effort: Low | Impact: High]** **Add `.edge-scroll-mask` to table wrapper (`line 224`) & fix `11` `<24×24px` tap targets at `390px` (`lines 188, 195, 395–403`)**. Eliminates unmasked `423px` vs `340px` mobile table overflow (`withoutMaskCount: 1 -> 0`) and satisfies WCAG 2.2 SC 2.5.8.
4. **[P1 | Effort: Low | Impact: Med]** **Replace unverified `"Zero Prime Video Buffering"` badge (`line 321`), wrap `line 278` GBP prices in `data-price` spans, and disclose `+£14.99/yr` add-on fee on `lines 214, 305`**.
5. **[P1 | Effort: Low | Impact: Med]** **Qualify `iOS` pre-launch in JSON-LD `operatingSystem` (`line 33`) and fix `lang="en"` -> `lang="en-GB"` (`line 2`)** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
6. **[P2 | Effort: Low | Impact: Med]** **Prune Steam Deck card (`334–338`) and align `P2-1` link (`/setup/apple-tv-tvos-17-wireguard` `329`) once stabilization freeze lifts** `[TRIBUNAL_CANDIDATE: #129 / #310 / #203]`.
7. **[P2 | Effort: Low | Impact: Med]** **Constrain prose `max-w-[68ch]` (`126ch -> <=68ch`), convert inline menu directions (`262, 272, 277`) into scannable `<ol>` steps, link `/smart-tv-acr-blocklist.txt`, and update stale `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`)**.
