# Page Audit: `guides--stop-isp-deep-packet-inspection-dpi`

## 1. Header Metadata
- **Slug:** `guides--stop-isp-deep-packet-inspection-dpi`
- **URL Route:** `/guides/stop-isp-deep-packet-inspection-dpi`
- **File Path:** `website/guides/stop-isp-deep-packet-inspection-dpi.html` (`319` lines)
- **Category:** `landing-seo` (`/guides/*` technical privacy & anti-throttling pSEO spoke)
- **Template Architecture:** `inline-dark` (`<html lang="en-GB">`, dark `#070b14` inline `<style>`, omits `tailwind.min.css`, `style.css`, and `pricing-config.js`; loads `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **C** (*Functional but Generic / Systemic Template Debt* — strong WireGuard UDP 51820/443 protocol mechanism and `tshark` proof block, pulled down by unverified UK ISP ASN accusations (`AS5089`/`AS2856`), human-UA `<pre>` copy-button & `#mobileInstallHelperSheet` styling breakage, unmasked 390px table overflow, excessive desktop prose measure (`126ch`), and unconditional `iOS` JSON-LD claim)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **B-**
  - **Pillar B (Content Quality & UX Writing):** **C+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C-**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), sticky `<header>` (`77px`, `0px` overlap on `<article>` at `top: 119px`), `10 / 12` prose blocks `>75ch` (`maxCharsPerLine: 126`, `medianCharsPerLine: 103`), `minContrast: 5.7:1` (`0` real failures), `7 / 42` non-prose targets `<44×44px` (`2 <24×24px`), table `978px` vs `980px` (`0` overflow).
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, sticky `<header>` wraps to `160.6px` (`0px` overlap; `<article>` at `top: 202.6px`), `5 / 12` prose blocks `>75ch` (`max: 92ch`, `median: 75ch`), `7 / 42` targets `<44×44px` (`2 <24×24px`), table `711px` vs `713px`.
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, sticky `<header>` (`77px`, `0px` overlap), prose `max: 46ch` (`median: 40ch`, `0 >75ch`), `3 / 38` non-prose targets `<44×44px` (`1 <24×24px`: `#eeat-author-byline` Canary `<a>` at `277.3×22px`), `1 / 1` table overflows parent without `.edge-scroll-mask` (`494px` vs `350px` parent).
  - **Human-UA Interactive Bugs (M2 Source + Live Verification):** Because `style.css` and `tailwind.min.css` are omitted, `nav.js:173-199` injects an unstyled `.sweepr-pre-copy` button below `<pre>` (`lines 173-182`) rendering both `.icon-copy` and `.icon-check` SVGs simultaneously at `39×39px` each, and `nav.js:652` renders `#mobileInstallHelperSheet` in `position: static` flow below `<footer>` on mobile iOS/Android UAs.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Line 137** badge (`Home Wi-Fi & WireGuard Security Guide • 2026`): generic pSEO stamp.
  - **Line 140** `.lead` (`ISPs deploy commercial DPI appliances to inspect unencrypted SNI headers and throttle specific traffic types. SWEEPR VPN wraps all flows into a single ChaCha20-Poly1305 encrypted WireGuard UDP stream.`): any WireGuard VPN (Mullvad, Proton, IVPN) could swap its name here verbatim; also repeats `meta description` (`line 7`) and JSON-LD `TechArticle.description` (`line 94`) almost word-for-word.
  - **Lines 155–156** (`Download WireGuard App` / `View Pro Tiers`), **line 222** (`our pricing page`), and **line 258** (`View Flat-Rate Plans`): commodity labels that fail to highlight SWEEPR's `~723 KB` Windows binary, `£1.99` 1st-month intro, or zero renewal hikes.
- **Proof of Work Artifacts & Gaps:**
  - **Present (Strong):** Lines `173–182` provide runnable `tshark` off-VPN vs on-VPN SNI inspection commands (`tls.handshake.extensions_server_name`) plus `wg show all latest-handshakes`, directly demonstrating how to verify DPI blindness empirically.
  - **Gaps:**
    1. References `10Gbps` bare-metal nodes (`lines 7, 13, 21, 94, 152, 167, 217, 218`) without linking `/api/proof/live-stats` or disclosing that residential iPerf3 throughput captures remain Pending Capture (`ACT#313`).
    2. Top `cta-strip` (`lines 149–158`) omits the `~723 KB` Windows Authenticode-signed installer proof, SHA-256 hash (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), and zero-upload local scanner differentiator.
    3. Does not show a real before/after `tshark` or `/tools/isp-throttling-test` latency capture table from a live UK residential line.
- **Mechanism Over Adjectives:** Strong on transport mechanics—`TLS ClientHello SNI`, `Noise_IKpsk2`, `ChaCha20-Poly1305`, `udp/51820` vs `Alternate udp/443`, `token-bucket rate limiter`, and `fq_codel` AQM (`lines 143, 161–169`). Weakest when leaning on generic adjectives (`commercial DPI appliances`, `line-rate kernel encryption`, `smoothly` at `line 254`).
- **Opinionated POV:** Implicitly rejects proprietary "obfuscation" protocols (zero AmneziaWG/TCP-443 claims—matches shipped `nftables UDP 443 -> 51820` redirect), yet fails to articulate *why* sticking to standard kernel WireGuard over `udp/443` beats bloated userspace obfuscation proxies.
- **AI Clichés Detected:** Repetitive `meta description` = `.lead` = `TechArticle.description` templating (`lines 7, 94, 140`); trailing summary `"Free 30-second Home Wi-Fi scanner and 10Gbps WireGuard telemetry blocklist guide."` appended awkwardly to `TechArticle.description` (`line 94`) despite this page having nothing to do with Smart-TV ACR blocklists! Em-dash usage (`line 162`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Line 25 (`SoftwareApplication.operatingSystem`):** Lists `"Windows 10, Windows 11, macOS, Linux, iOS, Android, OpenWrt"` unconditionally, conflicting with `protected-registry.json` `#220`/`#240` (native Apple App Store `iOS` app is **PRE-LAUNCH / NOT YET LIVE**; Linux has CLI `.conf` only).
  - **Line 161 (Legal/Factual Risk):** Directly attributes SNI DPI throttling to named UK broadband ISPs—`(such as residential UK networks on AS5089 and AS2856)` (Virgin Media `AS5089` and BT `AS2856`)—without citing an Ofcom report, RIPE Atlas dataset, or published packet capture.
  - **Line 94 (`TechArticle.description`):** Appends `"10Gbps WireGuard telemetry blocklist guide"`, which is copy-pasted from Smart-TV ACR templates rather than DPI evasion.
  - **Omits `pricing-config.js`:** Hardcodes `£6.25/mo (£74.99/yr Annual Plan...)` (`line 222`) and `Pricing (£1.99 Trial)` (`line 106`) with no `data-price` spans, so international visitors (`USD/EUR/CAD/AUD/CHF/JPY`) see static GBP only.
  - **Nav/DNS Consistency:** Correctly uses `udp/51820` and `Alternate udp/443` (`lines 143, 152, 164, 168, 181, 206, 222, 254`) with zero forbidden `AmneziaWG`, `TCP 443`, `Monero`, `Rust/Tauri`, `SWEEPR VPN Inc.`, or founder names.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`lines 141–147`, 49 words) summarizes DPI SNI and UDP 443 well, but `.lead` (`line 140`) immediately precedes it with a redundant, vaguer summary copied from `meta description` (`line 7`), and `.cta-strip` (`lines 149–158`) delays Section 1 (`line 160`) by 20+ lines. |
| **B2. Scannability** | **Needs Work** | Sections 1 and 2 (`lines 160–169`) pack 3–4 dense clauses per paragraph across `103ch` median (`126ch` max) lines on `1440px`. Bullet list only appears at `lines 166–169`; Section 1 (`161–162`) has zero bullets or sub-breaks. |
| **B3. Plain Everyday Language** | **Needs Work** | Networking terms `SNI`, `ClientHello`, `QUIC Initial headers`, `token-bucket rate limiter` (`lines 161–162`), `Noise_IKpsk2` (`165`), `BNG DPI middleboxes` (`198`), and `fq_codel AQM` (`167, 217`) are dropped without crisp 5-word everyday glosses (e.g., *"the unencrypted website name sent when a connection opens"*). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Download WireGuard App` (`155`), `View Pro Tiers` (`156`), `our pricing page` (`222`), and `View Flat-Rate Plans` (`258`) are generic; contrast with strong `Verify Tunnel Encryption & Zero DNS Exposure ->` (`145`) and `Detect DPI Throttling ->` (`257`). |
| **B5. User Outcomes Over Features** | **Needs Work** | Headline and `.cta-strip` (`151–152`) lead with mechanism jargon (`Blind ISP SNI Inspection & Evening Token-Bucket QoS Shapers`) instead of the user's lived problem: stopping 7 PM–11 PM 4K buffering and slow downloads on gigabit broadband. |
| **B6. Progressive Disclosure** | **Needs Work** | Immediately dumps `Noise_IKpsk2`, `fq_codel`, and `tshark` CLI flags (`165–182`) before showing a simple 2-step browser test (`/tools/isp-throttling-test`) for non-CLI readers; conversely, `14`-link Related list (`232–245`) dumps unrelated Smart-TV and Steam Deck pages flatly. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero microcopy near `/download` (`109, 155, 245`) explaining Microsoft Authenticode signing, SHA-256 verification, SmartScreen trust, non-Windows OS behavior (iOS pre-launch / Linux CLI), or what `£1.99 Trial` (`106`) renews at (`£12.49/mo`). |
| **B8. Consistent Voice / Tone** | **Pass** | Measured, engineering-first voice throughout (`lines 139–261`) without hypey exclamation marks or corporate fluff, though `our pricing page` (`222`) dips into generic SaaS phrasing. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Only `lines 161, 165, 172` address `"you/your"`; `.lead` (`140`), `#direct-answer` (`143`), `.cta-strip` (`151–152`), and FAQs (`225–227`) drift into third-person passive/system descriptions (`"SWEEPR VPN wraps all flows"`, `"Broadband DPI middleboxes inspect"`). |
| **B10. Eliminate Redundancy** | **Fail** | Triple duplication of the exact DPI/SNI/ChaCha20 pitch across `meta description` (`7`), `TechArticle.description` (`94`), `.lead` (`140`), `#direct-answer` (`143`), and `.cta-strip` (`152`). Also `lines 232–239` in Related Guides link to unrelated Samsung/LG TVs, Eduroam, Gigaclear, and Steam Deck. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:**
  - Dark-slate palette (`#070b14` bg, `#0f172a` card, `#10b981` emerald, `#38bdf8` cyan) avoids neon gradients and preserves `>=5.7:1` contrast in headless checks, **but** suffers severe layout & component regressions in real human browsers because `style.css` and `tailwind.min.css` were never linked:
    1. **Human-UA `<pre>` Copy-Button Defect (`lines 173–182`):** `nav.js:173-199` injects `<button class="copy-spring-btn sweepr-pre-copy">` without `style.css`, causing Chrome to render an unpositioned gray native button below `<pre>` with **both** `.icon-copy` and `.icon-check` SVGs visible at `39×39px` each.
    2. **Mobile `#mobileInstallHelperSheet` Layout Breakage:** `nav.js:652` injects `#mobileInstallHelperSheet` relying on Tailwind `.fixed.inset-x-0.bottom-0`; without `tailwind.min.css`, the sheet falls into `position: static` below `<footer>` on mobile UAs.
    3. **Tablet Sticky Header Bloat (`768px`):** `<nav class="nav">` wraps its 5 links + CTA across multiple lines, inflating sticky `<header>` height from `77px` to **`160.6px`** (`15.7%` of a `1024px` tablet viewport) at `768×1024`.
    4. **Desktop Prose Measure (`1440px`):** `main { max-width: 1020px }` (`line 51`) with unconstrained `<p>`/`<li>` widths produces `10 / 12` prose blocks `>75ch` (`max: 126ch`, `median: 103ch`—nearly double optimal `60–70ch` readability).
    5. **Mobile Table Overflow (`390px`):** `table` (`lines 186–221`) measures `494px` inside a `350px` parent without `.edge-scroll-mask` in HTML (`withoutMaskCount: 1`), giving no visual scroll affordability cue.
    6. **Footer Pipe Clutter & Tap Targets:** `lines 266–280` stack 12 inline footer links separated by raw `|` pipes; at `390px`, `#eeat-author-byline` Canary link (`line 139`) is `277.3×22px` (`<24×24px` WCAG 2.2 Target Size fail).
    7. **Missing Currency Selector:** Unlike Tailwind guides, header omits `#currencySelectorMount` and `pricing-config.js`.

### What to Delete / Cut (Exact Line Ranges)
- **Delete unverified ISP ASN claim `(such as residential UK networks on AS5089 and AS2856)` at `line 161`** unless backed by a cited public Ofcom/RIPE dataset (or generalize to *"UK residential broadband BNGs"*).
- **Delete/replace redundant `.lead` boilerplate (`line 140`)** that verbatim-duplicates `meta description` (`line 7`) before `#direct-answer` (`141–147`).
- **Cut unrelated cross-cluster links (`lines 232, 233, 234, 237, 238, 239`)** from the 14-item Related Guides box (`229–247`)—specifically Samsung/LG Smart-TV ACR, Home Wi-Fi scanner, NVIDIA Shield, Gigaclear, and Steam Deck—subject to `#203` Tribunal approval.
- **Delete stale boilerplate tail** `"Free 30-second Home Wi-Fi scanner and 10Gbps WireGuard telemetry blocklist guide."` inside `TechArticle.description` (`line 94`).
- **Delete raw `|` separator clutter** (`lines 267–279`) in `<footer>` in favor of clean gap-spaced links with `min-height: 44px` touch padding on mobile.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Unstyled `.sweepr-pre-copy` button with dual `39×39px` SVGs below `<pre>` (`173–182`) and static `#mobileInstallHelperSheet` below `<footer>` visibly degrade perceived engineering polish on human browsers. |
| | 2. Common Region | **Pass** | `#direct-answer` (`141–147`), `.cta-strip` (`149–158`), FAQ `.card`s (`225–227`), and `<aside class="journey-card">` (`249–261`) cleanly enclose distinct content groups with borders/backgrounds. |
| | 3. Proximity | **Needs Work** | Footer links (`267–279`) and inline text links inside `line 183` / `line 227` sit tightly packed with `<24px` vertical tap clearances on `390px`. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Three separate top summary blocks (`.lead` `140` + `#direct-answer` `141–147` + `.cta-strip` `149–158`) repeat the same DPI message before Section 1 begins. |
| | 5. Similarity | **Pass** | Consistent `.card`, `.btn` (emerald solid), and `.btn-outline` (cyan outline) styling across sections (`lines 40–41, 60`). |
| | 6. Uniform Connectedness | **Pass** | Bordered `#direct-answer` (`141`) and `.journey-card` (`249`) connect claim + action links inside unified containers. |
| | 7. Von Restorff Effect | **Needs Work** | Top `.cta-strip` (`149`), bottom `.journey-card` (`249`), and `table th` all compete using similar emerald/cyan accents; the `tshark` proof block (`173–182`) blends into dark card borders. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `14` flat bullet links in Related Guides (`232–245`) plus `12` footer links (`267–279`) plus dual CTAs in `.cta-strip` (`155–156`) and `.journey-card` (`257–258`) create link fatigue. |
| | 9. Chunking | **Needs Work** | `126ch` wide paragraphs (`161–162`) and `14`-item ungrouped bullet list (`232–245`) fail chunking into `<=3` scannable groups or `<=70ch` columns. |
| | 10. Cognitive Bias (Trust/Authority) | **Needs Work** | Citing `AS5089`/`AS2856` (`161`) without proof undermines authority with skeptical engineers; omitting SHA-256 and `/api/proof/live-stats` misses verifiable trust anchoring. |
| | 11. Cognitive Load | **Needs Work** | Front-loads `SNI`, `ClientHello`, `QUIC Initial`, `Noise_IKpsk2`, `fq_codel`, and `tshark` (`143–182`) with zero plain-English translation for non-sysadmin broadband users. |
| | 12. Flow | **Needs Work** | Breaks reading flow via unstyled `.sweepr-pre-copy` button glitch (`173–182`) and unmasked `494px` table clipping at `390px` (`186–221`). |
| | 13. Goal-Gradient Effect | **Pass** | `4`-step logical arc: Answer (`141`) -> Mechanism (`160–169`) -> `tshark` / Browser Check (`171–183`) -> Action (`249–261`). |
| | 14. Hick's Law | **Needs Work** | Header offers 5 nav items (`105–109`), `.cta-strip` offers 2 actions (`155–156`), `tshark` section offers 2 tools (`183`), and Related Guides offers `14` links (`232–245`). |
| | 15. Mental Model | **Pass** | Contrasting "Unencrypted Broadband" vs `udp/51820` vs `Alternate udp/443` (`186–221`) aligns with how users understand port/protocol blocking. |
| | 16. Miller's Law | **Needs Work** | `14` ungrouped links in Related Guides (`231–246`) and `12` footer links (`266–280`) exceed `7 ± 2` working-memory chunks. |
| | 17. Peak-End Rule | **Needs Work** | Strong bottom `.journey-card` (`249–261`), but mobile human UAs hit a broken static `#mobileInstallHelperSheet` dumped below `<footer>` (`nav.js:652`) as the final viewport impression. |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`141`) and `.cta-strip` (`149`) draw immediate eye focus above the fold on `1440px`. |
| | 19. Serial Position Effect | **Needs Work** | First links in Related Guides (`232–234`: Samsung TV, LG TV, Wi-Fi Scanner) are off-topic for DPI throttling, burying `/guides/fix-isp-dns-hijacking-and-throttling` (`240`) and `/tools/isp-throttling-test` (`244`) in the middle/end. |
| | 20. Working Memory | **Needs Work** | Expects reader to remember `udp/51820` vs `udp/443`, `SNI`, and `fq_codel` across `103ch`-wide paragraphs without a quick summary callout. |
| | 21. Zeigarnik Effect | **Pass** | `tshark` verification (`173–182`) paired with `/tools/isp-throttling-test` (`183, 257`) creates an actionable diagnostic loop to test one's own line. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static inline CSS + `speculationrules` (`283–317`) yields near-instant rendering (`0` external render-blocking CSS). |
| | 23. Fitts's Law | **Fail** | At `390px`, `1` non-prose target `<24×24px` (`139` Canary link `277.3×22px`) and `3` `<44×44px`; at `1440px`/`768px`, `7` targets `<44×44px` (`2 <24px`), plus sticky tablet header expands to `160.6px`. |
| | 24. Jakob's Law | **Needs Work** | Sticky header and FAQ match norms, but `inline-dark` theme breaks visual consistency with the light mineral-paper `tailwind+style.css` guides and lacks `#currencySelectorMount`. |
| | 25. Occam's Razor | **Needs Work** | Redundant `.lead` (`140`) + `#direct-answer` (`141`) + `.cta-strip` (`149`) + off-topic Related Guides (`232–239`) add unnecessary bulk. |
| | 26. Paradox of the Active User | **Needs Work** | Impatient users jumping straight to `Download WireGuard App` (`155`) get zero OS-compatibility or `~723 KB` Windows / `udp/443` setup preview inline. |
| | 27. Pareto Principle | **Pass** | Focuses squarely on the two highest-leverage DPI defenses: `udp/51820` SNI encryption and `udp/443` QUIC-port traversal. |
| | 28. Parkinson's Law | **Pass** | Concise page (`319` lines) with 3 tight FAQ cards (`225–227`) and a 4-row table (`186–221`). |
| | 29. Postel's Law | **Needs Work** | `nav.js` expects `style.css` & `tailwind.min.css` classes for `.sweepr-pre-copy` and `#mobileInstallHelperSheet`, failing ungracefully when `inline-dark` omits them. |
| | 30. Tesler's Law | **Pass** | Correctly leaves complex `tshark` verification optional while offering 1-click browser throttling check (`/tools/isp-throttling-test`). |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | Generic labels `View Pro Tiers` (`156`) and `our pricing page` (`222`) hide the `£1.99` 1st-month trial / `£74.99/yr` flat lock; `tshark` snippet doesn't warn Windows users `eth0` is Linux-only (`Wi-Fi`/`Ethernet` on Windows). |
| | 32. Visibility of System Status | **Fail** | Clicking `.sweepr-pre-copy` on human browsers renders both Copy and Check icons simultaneously (`nav.js:189-190` without `style.css`), breaking copy confirmation feedback. |
| | 33. Error Prevention | **Needs Work** | `tshark -i eth0` (`174, 178`) fails on Windows and macOS (`en0`) interfaces without a comment noting `tshark -D` to list interfaces; JSON-LD `iOS` claim (`25`) misleads iPhone users expecting an App Store binary. |
| | 34. Fogg Behavior Model | **Needs Work** | High motivation (evening throttling pain) + clear trigger (`Detect DPI Throttling ->` `257`), but Ability/Trust is lowered by missing `~723 KB` Authenticode/no-admin reassurance in `.cta-strip` (`155`) and missing iOS/macOS clarity. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 (Discovery & Evaluation)** via problem-aware technical SEO (`/guides/stop-isp-deep-packet-inspection-dpi`), bridging into `/tools/isp-throttling-test` (free browser lead magnet) and `/download` or `/pricing`. Weak bridge to **Stage 2 (Trial/Checkout)** because `/pricing` CTAs omit the `£1.99` 1st-month intro anchor (except nav link `106`) and `pricing-config.js` currency switching is absent.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Browser `/tools/isp-throttling-test` (`183, 257`) offers immediate <10s browser TTV without installing anything, yet `.cta-strip` (`155`) pushes `Download WireGuard App` first without explaining the free 30s diagnostic or browser check.
  2. **Self-Serve to Support Handoffs:** Links `/support` only in footer (`276`); no inline troubleshooting link if a user's `udp/443` handshake still fails behind deep-stateful enterprise firewalls.
  3. **Lifecycle Messaging Alignment:** Mentions `3 simultaneous devices plus routers` and `£6.25/mo (£74.99/yr, 14-day money-back guarantee)` (`222`) accurately, but omits `0% Year-2+ renewal hike` and `pricing-config.js` localization.
  4. **Involuntary Churn Prevention:** N/A (acquisition guide; no billing settings), though linking `/pricing` without stating `1-click portal cancellation` misses a conversion reassurance cue.
- **Responsiveness (`1440/768/390`):**
  - `0px` viewport horizontal overflow at all 3 breakpoints (`1425/1440`, `753/768`, `390/390`).
  - `0px` header overlap (`position: sticky` vs Tailwind `.glass-nav`), **but** at `768×1024` header wraps to `160.6px`.
  - **1440px:** `10 / 12` prose blocks `>75ch` (`max: 126ch`, `median: 103ch`).
  - **390px:** Table (`186–221`) overflows `350px` parent (`494px`, `withoutMaskCount: 1`); `1` non-prose target `<24px` (`139` Canary link `22px` height), `3` `<44px`.
- **Privacy & Legal Irony Check:**
  - GA4 (`G-7D28EEMNXX`, `lines 86–92`) is intentionally disclosed in `privacy.html` Sections 1 & 5 (`protected-registry.json` `#220`/`#240`). Zero third-party ad pixels.
  - Entity attribution (`SWEEPR VPN Engineering · Independent UK Sole Trader` `139`; `SWEEPR VPN (UK Sole Trader)` `94, 265`) is 100% compliant (zero `SWEEPR VPN Inc.`, `SWEEPR Global Limited`, or founder names).
  - **Irony / Credibility Note:** Accusing named UK ASNs (`AS5089`, `AS2856` at `161`) without linked empirical evidence risks undermining the technical rigor SWEEPR relies on for privacy trust.
- **OS/Desktop Edge States:** `nav.js:652` `#mobileInstallHelperSheet` breaks into static flow below `<footer>` on iOS/Android UAs due to missing Tailwind CSS; `SoftwareApplication.operatingSystem` (`25`) lists `iOS` unconditionally despite App Store being pre-launch (`#220`/`#240`).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`59` decoded chars `<=60` ✅), `<meta description>` (`152` chars `<=160` ✅), `#direct-answer` (`49` words in `40–60`w ✅), `og:image` (`og-guides.png` ✅), `speculationrules` (`283–317` ✅), `0` `FAQPage`/`HowTo` JSON-LD ✅, `0` heading skips ✅.
  - **Stale Asset Hash:** `nav.js?v=e9ff01fc` (`282`) vs live disk `91af9eb5`.
  - **WCAG 2.2 AA:** Contrast passes (`minContrast: 5.7:1`), but fails **Target Size (Minimum) 2.5.8** (`139` Canary link `22px` height at `390px`; `2` `<24px` at `1440px/768px`) and fails visible scroll affordance on overflowing mobile table (`186–221`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero `.lead` Paragraph (`website/guides/stop-isp-deep-packet-inspection-dpi.html:140`)
- **Before:**
  > `ISPs deploy commercial DPI appliances to inspect unencrypted SNI headers and throttle specific traffic types. SWEEPR VPN wraps all flows into a single ChaCha20-Poly1305 encrypted WireGuard UDP stream.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut `meta description` duplication and open with the user outcome (evening 4K buffering despite high-speed broadband) rather than textbook DPI phrasing.
  - *Round 2 (Critique — Pillar A + B1/B3/B5/B9/B10):* Round 1 still sounded generic ("stop buffering with military encryption"). Replaced with concrete mechanism + plain-English gloss of SNI (`the plaintext domain name sent during TLS setup`) and second-person framing (`your`).
  - *Round 3 (Refine — Critic Sign-off):* Tighten to one punchy 2-sentence lead that hands off cleanly to `#direct-answer` without repeating it.
- **A-grade Final Iterated Rewrite:**
  > `Your broadband can test at 500 Mbps and still stall on 4K video at 8 PM if your ISP reads the unencrypted domain name (SNI) inside every HTTPS handshake. Here is how to verify SNI inspection with tshark and hide your traffic inside standard WireGuard over UDP 51820 or port 443.`

### Item 2: Top CTA Strip (`website/guides/stop-isp-deep-packet-inspection-dpi.html:150-157`)
- **Before:**
  > Heading: `Blind ISP SNI Inspection & Evening Token-Bucket QoS Shapers`
  > Sub: `SWEEPR VPN encapsulates every session in ChaCha20-Poly1305 WireGuard over udp/51820 or Alternate udp/443 across 10Gbps fq_codel nodes.`
  > CTAs: `Download WireGuard App` | `View Pro Tiers`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace adjective-heavy heading with user-outcome headline and surface the `~723 KB` Windows installer + browser throttling test.
  - *Round 2 (Critique — Pillar A + B4/B5/B7):* `View Pro Tiers` is vague; add price anchor (`£1.99 1st month, then £12.49/mo` or `£74.99/yr flat`) and Authenticode trust cue near `/download`.
  - *Round 3 (Refine — Critic Sign-off):* Keep copy scannable inside the compact flex strip while ensuring both immediate browser testing and Windows download friction are resolved.
- **A-grade Final Iterated Rewrite:**
  > Heading: `Stop Evening Video Throttling Over Standard WireGuard`
  > Sub: `Encrypt SNI headers over UDP 51820 or firewall-friendly UDP 443 across 8 bare-metal 10Gbps locations. Windows installer is ~723 KB (Microsoft Authenticode signed; zero background bloat).`
  > CTAs: `Download Free Windows Client (~723 KB)` | `Try 1st Month (£1.99, then £12.49/mo)`

### Item 3: Uncited ISP ASN Attribution (`website/guides/stop-isp-deep-packet-inspection-dpi.html:161`)
- **Before:**
  > `Inline Deep Packet Inspection (DPI) appliances positioned at broadband network gateways (such as residential UK networks on AS5089 and AS2856) parse those SNI strings alongside QUIC Initial headers and sustained UDP flow heuristics.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove uncited `AS5089` (Virgin Media) and `AS2856` (BT) attributions to eliminate defamation/factual risk while keeping the BNG technical mechanism intact.
  - *Round 2 (Critique — Pillar A + B3):* Also add a 6-word plain-English gloss for `QUIC Initial headers` so non-network-engineers follow why HTTP/3 doesn't hide domain names from middleboxes.
  - *Round 3 (Refine — Critic Sign-off):* Approved—accurate, verifiable, and reader-friendly.
- **A-grade Final Iterated Rewrite:**
  > `Inline Deep Packet Inspection (DPI) hardware sitting at residential broadband gateways parses those plaintext SNI domain names—alongside unencrypted HTTP/3 (QUIC Initial) headers and sustained high-bitrate UDP patterns—to identify video and gaming flows.`

### Item 4: JSON-LD `TechArticle.description` & Pricing Paragraph (`lines 94, 222`) `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`
- **Before (`line 94`):**
  > `ISPs deploy commercial DPI appliances to inspect unencrypted SNI headers and throttle specific traffic types. SWEEPR VPN wraps all flows into a single ChaCha20-Poly1305 encrypted UDP stream. Free 30-second Home Wi-Fi scanner and 10Gbps WireGuard telemetry blocklist guide.`
  **Before (`line 222`):**
  > `SWEEPR VPN provides both udp/51820 and Alternate udp/443 WireGuard across 3 simultaneous devices plus routers from £6.25/mo (£74.99/yr Annual Plan with a 14-day money-back guarantee); review full specs on our pricing page.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Strip the off-topic `"telemetry blocklist guide"` tail from `line 94`; replace `"our pricing page"` (`line 222`) with descriptive anchor text and explicit `0% renewal hike` commitment.
  - *Round 2 (Critique — Pillar A + B4/B9/B10):* Wrap GBP amounts in `pricing-config.js` `data-price` spans (once `pricing-config.js` is loaded) so currency switching works automatically, and add `you/your` framing.
  - *Round 3 (Refine — Critic Sign-off):* Approved for M4 Tribunal review on JSON-LD `TechArticle.description`.
- **A-grade Final Iterated Rewrite (`line 94` & `line 222`):**
  > *(JSON-LD `line 94`)* `Learn how broadband DPI middleboxes read plaintext TLS SNI headers to throttle evening streams, how to test your line with tshark, and how WireGuard over UDP 51820 or UDP 443 conceals domain metadata.`
  > *(Prose `line 222`)* `SWEEPR VPN includes both UDP 51820 and Alternate UDP 443 across 3 devices plus unlimited router setups from <span data-price="annualPerMonthStr">£6.25</span>/mo (<span data-price="annualStr">£74.99</span>/yr locked flat—0% Year-2 renewal hikes, backed by a 14-day money-back guarantee). <a href="/pricing" style="color:var(--accent2);text-decoration:underline;">Compare 1-month (£1.99 intro), 6-month, and annual plans &rarr;</a>`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 25`):** Lists `iOS` (and `Linux` without CLI caveat) unconditionally while Apple App Store (`apps/mobile-ios`) is `PRE-LAUNCH / NOT YET LIVE` and Linux has `.conf` CLI only.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — JSON-LD `TechArticle.description` (`line 94`), `.lead` (`140`), `#direct-answer` (`141–147`), `<aside data-journey-intent>` (`249–261`):** Editing `TechArticle.description` to remove the mismatched `"telemetry blocklist guide"` suffix or modifying `#direct-answer` requires confirming `ci-seo-quality-gate.mjs` 5-gram Dice `<30%` and `40–60` word invariants.
- **`[TRIBUNAL_CANDIDATE: #203]` — Related Guides Mesh (`lines 232–245`):** Removing the 6 off-topic Smart-TV/gaming/Gigaclear links (`232–234, 237–239`) alters outbound internal link-mesh counts governed by the 5-Phase Internal Linking Mesh (`avg ~20.7 inlinks`, `0 orphans`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** **Fix human-UA `<pre>` copy button & `#mobileInstallHelperSheet` styling on `inline-dark`** (`website/guides/stop-isp-deep-packet-inspection-dpi.html:26-82, 173-182`, or centralize in `website/nav.js:173-199, 652`). Add scoped CSS rules for `.sweepr-pre-wrap`, `.sweepr-pre-copy`, `.icon-copy`/`.icon-check` toggling, and fixed bottom positioning for `#mobileInstallHelperSheet` when Tailwind/`style.css` are absent.
2. **[P1 | Effort: Low | Impact: High]** **Remove uncited `AS5089` / `AS2856` ISP accusation** (`website/guides/stop-isp-deep-packet-inspection-dpi.html:161`). Replace with generic broadband BNG language or link an authoritative public measurement source before attributing DPI SNI throttling to named ISPs.
3. **[P1 | Effort: Low | Impact: High]** **Wrap table in `.edge-scroll-mask` & add mobile scroll styles** (`website/guides/stop-isp-deep-packet-inspection-dpi.html:186-221`). Eliminates silent `494px` vs `350px` table clipping at `390px` (`withoutMaskCount: 1 -> 0`).
4. **[P1 | Effort: Low | Impact: Med]** **Qualify or remove `iOS` pre-launch in `SoftwareApplication.operatingSystem`** (`website/guides/stop-isp-deep-packet-inspection-dpi.html:25`) `[TRIBUNAL_CANDIDATE: #220 / #240]`. Aligns schema with pre-launch App Store status and adds Linux CLI `.conf` note.
5. **[P1 | Effort: Low | Impact: Med]** **Constrain desktop prose width (`<=70ch`) & fix `390px` tap target `<24px` + `768px` header wrap** (`website/guides/stop-isp-deep-packet-inspection-dpi.html:32-58, 139`). Add `max-width: 68ch` on article `<p>`/`<li>` blocks (`126ch -> <=68ch`), add `padding: 10px 0; display: inline-block` (or `min-height: 44px` on mobile) to `#eeat-author-byline a` (`139`), and tighten tablet `.nav-links` gap/font-size so `768px` `<header>` stays single-row (`~77px` instead of `160.6px`).
6. **[P2 | Effort: Low | Impact: Med]** **Update stale `nav.js?v=` cache-buster (`e9ff01fc` -> `91af9eb5`), load `pricing-config.js`, and add `data-price` spans** (`website/guides/stop-isp-deep-packet-inspection-dpi.html:222, 282`). Syncs cache hash with disk and enables 7-currency localization (`USD/EUR/CAD/AUD/CHF/JPY`).
7. **[P2 | Effort: Low | Impact: Med]** **Clean `TechArticle.description` (`line 94`), `.lead` (`140`), `tshark` OS comment (`174`), and prune off-topic Related Guides (`232–239`)** `[TRIBUNAL_CANDIDATE: #203, #250]`. Clarify `eth0` is Linux (use `Wi-Fi`/`Ethernet` on Windows or `tshark -D`), remove `"telemetry blocklist guide"` tail, and replace generic CTA copy per Phase 3B rewrites.
