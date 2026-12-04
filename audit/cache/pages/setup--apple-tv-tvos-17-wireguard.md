# Page Audit: `setup--apple-tv-tvos-17-wireguard`

## 1. Header Metadata
- **Slug:** `setup--apple-tv-tvos-17-wireguard`
- **URL Route:** `/setup/apple-tv-tvos-17-wireguard`
- **File Path:** `website/setup/apple-tv-tvos-17-wireguard.html`
- **Category:** `landing-seo` (`inline-dark` template; **P2-1 Held `CONSOLIDATE_301` Candidate** in `protected-registry.json:26`)
- **Overall Grade:** **D**
- **Pillar Grades:** A: **C-** | B: **C-** | C: **D** | D: **D** | E: **D-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900`: Horizontal overflow `0px` (`overflowPx: -15`), nav overlap `0px` (`sticky` header `77px`), prose max **`122ch`** / median **`104ch`** (**`9 / 10`** prose blocks `>75ch`), min contrast `5.7:1` (`0` failures), `44` interactive targets (`2 <24px`, `7 <44px`), table `978/980px`.
  - `768×1024`: Horizontal overflow `0px`, nav overlap `0px` (header wraps to **`160.6px`** height), prose max `84ch` / median `76ch` (`5/10 >75ch`), table `711/713px`.
  - `390×844`: Horizontal overflow `0px`, nav overlap `0px` (`77px`), prose max `42ch` / median `40ch` (`0 >75ch`, `10 <45ch`), tap targets `40` total (**`1 <24px`**, **`3 <44px`**), **table overflow `397px` vs `350px` parent (`+47px`) without `.edge-scroll-mask`**.
  - **Live Human-UA Bugs (M2):** `nav.js:173-199` renders unstyled `.sweepr-pre-copy` button below `<pre>` (`201–211`) with dual `39×39px` visible SVG icons; `nav.js:652` renders `#mobileInstallHelperSheet` in `position: static` below `<footer>` on mobile taps.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 141` (`<p class="lead">`): *"Configure SWEEPR VPN on Apple TV 4K via native tvOS Network Extension or router policy routing for zero-buffering 4K Dolby Vision and zero ACR tracking."* — Generic feature checklist any VPN can copy; also overpromises `"zero ACR tracking"` (`141`) which `line 219` immediately walks back (`"a VPN running on Apple TV only secures tvOS traffic itself; disconnect your television's built-in Wi-Fi radio"`).
  - `line 172–176` (`.cta-strip`): *"Also Want Unknown-Device Alerts for Your Living Room Wi-Fi? ... [Run Free Wi-Fi Radar]"* (`-> /download`) — pushes a Windows/macOS desktop binary onto an Apple TV reader without mentioning `.conf` export or Apple TV pairing.
- **Proof of Work Gaps:**
  - `lines 162, 193–195` claim **`720+ Mbps sustained`** (A15 Bionic), **`510+ Mbps sustained`** (A12), and **`160+ Mbps sustained`** (A8) under column header `"Measured WireGuard Rate"` (`188`), violating `protected-registry.json:2585` (`Pending Capture P2-1 / P3-3 / ACT#313`). No `Pending Capture` disclosure exists anywhere on the page.
  - No annotated Continuity Keyboard / tvOS WireGuard visual or verifiable `10.64.0.1` 65-domain ACR blocklist reference (`/smart-tv-acr-blocklist.txt`).
- **Mechanism Over Adjectives:**
  - Good technical specificity (`NEPacketTunnelProvider`, `iPhone Universal Clipboard`, `192.168.1.0/24` Infuse/Plex LAN bypass, `MTU = 1412` PPPoE), undermined by `"Measured"` (`188`) on uncaptured benchmarks and missing mention of the 65-domain ACR blocklist + 43 streaming CDN safelist numbers in prose.
- **AI Clichés Detected:**
  - Minimal prose clichés, though `"zero-buffering 4K Dolby Vision and zero ACR tracking"` (`141`) reads as templated absolute-claim marketing copy.
- **Cross-Page & `protected-registry.json` Truth Inconsistencies:**
  1. **Pre-Launch Apple App Store vs JSON-LD & Body Copy (`lines 25, 144, 150`):** `line 150` (`<dl>`) honestly notes `"SWEEPR native iOS/tvOS App Store build is pre-launch"`, **but** `line 25` JSON-LD lists `"iOS"` in `SoftwareApplication.operatingSystem`, and `#direct-answer` (`144`) instructs installing `"the official WireGuard client from the tvOS App Store"` without stating upfront that SWEEPR does not yet have a native tvOS App Store app (`protected-registry.json:2331-2335`).
  2. **Stabilization Freeze Gate (`P2-1` Held Merge):** `protected-registry.json:26` flags `/setup/apple-tv-tvos-17-wireguard` as one of 6 held `CONSOLIDATE_301` merges (cannot be 301-redirected or removed from `sitemap.xml` until GSC indexed URLs exceed `47/94`).
  3. **Wrong JSON-LD `downloadUrl` (`line 25`):** Uses `https://sweeprvpn.com/SWEEPRVPN.exe` instead of `https://sweeprvpn.com/download/SWEEPRVPN.exe`.
  4. **Hardcoded GBP & Missing `pricing-config.js` (`line 107`):** Nav hardcodes `Pricing (£1.99 Trial)` without `pricing-config.js` or `#currencySelectorMount`.
  5. **Internal Contradiction on ACR (`line 141` vs `line 219`):** Lead promises `"zero ACR tracking"` (`141`), while `219` warns that Apple TV VPN alone cannot block the TV panel's own Wi-Fi ACR beacons.
  6. **Stale `nav.js` & Incomplete Footer (`lines 279–295`):** Loads `nav.js?v=e9ff01fc` (disk `91af9eb5`); `<footer>` omits `/terms` and `/warrant-canary`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence |
|---|---|---|---|
| B1 | Front-load information / Inverted Pyramid | **Needs Work** | `#direct-answer` (`144`) front-loads the third-party WireGuard tvOS app workaround, but hides the critical `"SWEEPR native iOS/tvOS App Store build is pre-launch"` fact in small muted `<dd>` text at `line 150`. |
| B2 | Scannability | **Needs Work** | `1440px` prose hits **`122ch` max / `104ch` median** (`9/10 >75ch`). Step 1 (`212`) is a single 47-word sentence. `238–259` dumps **20 ungrouped links**. |
| B3 | Plain language for networking jargon | **Needs Work** | `NEPacketTunnelProvider` (`158, 182`), `mDNS/Bonjour` (`225`), `HEVC/Dolby Atmos` (`194`), `hairpinning` (`217`) lack quick plain-English explanations for living-room Apple TV buyers (typically less technical than RHEL admins). |
| B4 | Action-oriented labels | **Fail** | `line 176` `"Run Free Wi-Fi Radar"` (`-> /download`) and `line 110` `"Download (~723 KB)"` pitch Windows desktop tools instead of `"Export Apple TV .conf"` / `"Get Router + TV Plan"`. |
| B5 | User outcomes over features | **Needs Work** | `155–168` stat boxes (`NEPacketTunnelProvider`, `720+ Mbps WireGuard`, `10.64.0.1 Sinkhole`) emphasize API names rather than concrete living-room benefits (no 4K HDR buffer, AirPlay/HomeKit intact, TV trackers blocked). |
| B6 | Progressive disclosure | **Fail** | `238–259` lists **20 ungrouped links** mixing `almalinux-9`, `freebsd-14`, `eduroam`, and `gigaclear` alongside living-room TV guides. |
| B7 | Helpful microcopy at friction points | **Fail** | `line 202` `<APPLE_TV_UNIQUE_PRIVATE_KEY>` gives zero microcopy on *where* to mint it (`/order` -> `/dashboard`), what plan limit applies (`3 direct seats + unlimited behind router`), or that iPhone/Mac is needed to paste via Continuity Keyboard (`212`). |
| B8 | Consistent voice / context-adapted tone | **Needs Work** | Oscillates between helpful living-room advice (`212, 229`) and hyper-technical kernel prose (`NEPacketTunnelProvider`, `182`) + overstated lead promise (`141` `"zero ACR tracking"` vs `219`). |
| B9 | Conversational "you/your" framing | **Pass** | Good direct address in `200, 212, 219` (`"your Apple TV"`, `"your iPhone"`). |
| B10 | Eliminate redundancy | **Fail** | `.grid-3` (`155–168`) repeats `<dl>` (`149–153`); FAQ Q2 (`228–229`) & Q3 (`232–233`) repeat Section 1 (`200, 212`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio & Visual Craft:**
  - `390px` table (`183–197`) overflows `397px` vs `350px` parent without `.edge-scroll-mask`.
  - `768px` sticky header wraps to `160.6px` tall (`M2`), compressing above-the-fold view.
  - `1440px` prose reaches `122ch` (`9/10 >75ch`).
- **AI Template Tells:**
  - Repetitive 3-stat `.grid-3` card strip (`155–168`) duplicating `<dl>` (`149–153`).
  - Unverified `"Measured WireGuard Rate"` table (`183–197`) presented without test methodology or caveats.
- **Live M2 Visual Defects:**
  - Unstyled `.sweepr-pre-copy` button below `<pre>` (`201–211`) with dual `39×39px` visible SVGs under human UA (`nav.js:173-199`).
  - `#mobileInstallHelperSheet` (`nav.js:652`) drops into static flow below `<footer>`.
- **Mandatory "What to Delete / Cut" List:**
  - **Delete `lines 155–168` (`.grid-3`):** Duplicates `<dl>` (`149–153`) and embeds unverified `720+ Mbps` claim (`162`).
  - **Cut `16` off-topic links from `lines 238–259` (`20` -> `4` links):** Remove `almalinux-9`, `freebsd-14`, `linux-cli`, `steam-deck`, `eduroam`, `gigaclear`, `synology-nas`, etc.; keep only 4 living-room/TV links (`gl-inet-travel-router`, `nvidia-shield-tv-pro-wireguard`, `guides/stop-samsung-smart-tv-acr-tracking`, `tools/smart-tv-tracking-check`).
  - **Cut Desktop Wi-Fi Radar CTA in `.cta-strip` (`lines 170–179`):** Replace with Apple TV `.conf` portal export + router-unlimited clarification, or cut `.cta-strip` so `<aside>` (`262–274`) carries the primary action cleanly.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law | Verdict | Evidence / Notes |
|---|---|---|---|---|
| Perception | 1 | Aesthetic-Usability Effect | **Fail** | Broken `<pre>` dual-SVG copy button (`201`, `nav.js:173-199`), static `#mobileInstallHelperSheet`, and `397px` unmasked table overflow (`390px`) degrade perceived craft. |
| Perception | 2 | Common Region | **Pass** | `.card`, `#direct-answer`, and `.journey-card` group sections clearly (`142, 223, 262`). |
| Perception | 3 | Proximity | **Needs Work** | `<dl>` (`149–153`) and `.grid-3` (`155–168`) share identical `.stat-box` borders back-to-back. |
| Perception | 4 | Prägnanz | **Needs Work** | 6 stacked `.stat-box` cards (`149–168`) and 20-link list (`238–259`) create excessive box/link density. |
| Perception | 5 | Similarity | **Needs Work** | `.btn` in nav (`110`) and `.cta-strip` (`176`) point to `/download`, while `<aside>` `.btn` (`270`) points to `/tools/smart-tv-tracking-check` — primary button role shifts across the page. |
| Perception | 6 | Uniform Connectedness | **Pass** | Numbered headings (`1.`, `2.`) and `<ul>` bullets (`216–220`) connect setup steps. |
| Perception | 7 | Von Restorff Effect | **Needs Work** | Three green `.btn` actions (`110, 176, 270`) plus bright `.stat-val` boxes (`158, 162, 166`) compete for attention. |
| Memory/Dec | 8 | Choice Overload | **Fail** | `238–259` presents 20 ungrouped cross-links right before `<aside>` (`262`). |
| Memory/Dec | 9 | Chunking | **Needs Work** | `212` packs Continuity setup into one dense paragraph instead of numbered 1–2–3 taps; `238–259` is an unchunked 20-link wall. |
| Memory/Dec | 10 | Cognitive Bias | **Needs Work** | `"Measured WireGuard Rate: 720+ Mbps"` (`188, 193`) exploits precision/authority bias for uncaptured benchmarks (`Pending Capture`). |
| Memory/Dec | 11 | Cognitive Load | **Needs Work** | `122ch` desktop prose lines (`182, 200, 212`) + contradictory ACR claims (`141` vs `219`) force re-reading. |
| Memory/Dec | 12 | Flow | **Fail** | Visiting `/download` from `176` (`"Run Free Wi-Fi Radar"`) dead-ends iPhone/Mac users looking to paste a `.conf` onto Apple TV (`nav.js:616` triggers `.mobileconfig` on iPhone instead of WireGuard `.conf` guidance!). |
| Memory/Dec | 13 | Goal-Gradient Effect | **Needs Work** | No explicit `Step 1 of 3` or prerequisite cue (`Active Account -> Generate .conf -> Paste on Apple TV`). |
| Memory/Dec | 14 | Hick's Law | **Fail** | `20` related links (`238–259`) + `4` competing CTAs (`176, 177, 270, 271`) create choice paralysis. |
| Memory/Dec | 15 | Mental Model | **Needs Work** | Title says `"Native WireGuard VPN Setup"` (`6, 139`), priming users to search the tvOS App Store for `"SWEEPR VPN"` (which is pre-launch!) before reading `line 144/150`. |
| Memory/Dec | 16 | Miller's Law | **Needs Work** | 20 ungrouped links (`238–259`) and 6 stat cards (`149–168`) exceed 7±2 chunks. |
| Memory/Dec | 17 | Peak-End Rule | **Needs Work** | Ends with an ACR tool link (`270`) instead of confirming Apple TV tunnel success or explaining multi-room router protection. |
| Memory/Dec | 18 | Selective Attention | **Needs Work** | Bold `"Measured WireGuard Rate"` and `"720+ Mbps"` (`162, 188`) distract from the crucial pre-launch tvOS app caveat (`150`). |
| Memory/Dec | 19 | Serial Position Effect | **Needs Work** | Top CTA (`176`) pushes Windows/macOS Wi-Fi Radar instead of Apple TV `.conf` provisioning. |
| Memory/Dec | 20 | Working Memory | **Needs Work** | Users must remember `<APPLE_TV_UNIQUE_PRIVATE_KEY>` (`202`) & Continuity Keyboard instructions across sections without an inline portal link. |
| Memory/Dec | 21 | Zeigarnik Effect | **Pass** | Clear 2-step progression (`Generate Key` -> `Configure DNS/MTU`). |
| System | 22 | Doherty Threshold | **Pass** | Static HTML loads instantly; `speculationrules` (`296–330`) prefetches `/pricing` and tools. |
| System | 23 | Fitts's Law | **Fail** | `390px`: `1` target `<24px`, `3 <44px` (`a.brand`, byline, footer links); table (`183–197`) requires tiny horizontal swipe without scroll cue. |
| System | 24 | Jakob's Law | **Needs Work** | `<pre>` copy button sits below block with dual icons (`nav.js:173-199`); `table` (`183`) overflows at `390px` with no `.edge-scroll-mask`. |
| System | 25 | Occam's Razor | **Fail** | Duplicate `.grid-3` (`155–168`), redundant FAQ items (`228–233`), and 16 irrelevant links (`244–258`). |
| System | 26 | Paradox of Active User | **Needs Work** | Users scanning straight to `<pre>` (`201`) see `<APPLE_TV_UNIQUE_PRIVATE_KEY>` with no link to `/order` or `/dashboard` to obtain it. |
| System | 27 | Pareto Principle | **Needs Work** | Most Apple TV users either paste via iPhone Continuity (`212`) or use an upstream router (when sharing with TV panel ACR); the router option is buried as a footnote (`219`). |
| System | 28 | Parkinson's Law | **Needs Work** | No time estimate (`~3 mins`) given in badge/lead (`138, 141`). |
| System | 29 | Postel's Law | **Pass** | Explains iPhone Continuity Keyboard fallback cleanly since Apple TV lacks a camera for QR codes (`229`). |
| System | 30 | Tesler's Law | **Needs Work** | Missing `pricing-config.js` forces non-UK visitors to convert `£1.99` (`107`) manually; `<pre>` (`201`) could link directly to `/dashboard` key export. |
| Interaction | 31 | Information Scent | **Fail** | H1 `"Apple TV 4K ... Native WireGuard Setup"` (`139`) + `.cta-strip` `"Run Free Wi-Fi Radar"` (`176`) misleads users expecting either a native SWEEPR tvOS app or an Apple TV `.conf` generator. |
| Interaction | 32 | Visibility of System Status | **Fail** | Dual `.icon-copy`/`.icon-check` SVGs on `<pre>` copy button (`nav.js:173-199`) fail to communicate idle vs copied state. |
| Interaction | 33 | Error Prevention | **Needs Work** | Warns against key reuse (`200`), which is great, **but** omits warning that iPhone must stay on the same Wi-Fi & Apple ID for Continuity Keyboard (`212`) and lacks `Pending Capture` note on `720+ Mbps`. |
| Interaction | 34 | Fogg Behavior Model | **Needs Work** | Pre-launch native app confusion (`139` vs `150`) and `/download` detour (`176`) erode prompt clarity. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery -> Evaluation:* High search intent, **but** title/H1 (`6, 139`) risk bounce when users realize SWEEPR's own tvOS App Store app is pre-launch (`150`).
  - *Signup/Checkout -> Onboarding:* `.cta-strip` (`176`) routes to `/download` instead of `/order` -> `/dashboard` `.conf` generation; `<aside>` (`270`) routes to `/tools/smart-tv-tracking-check` rather than key export.
- **4 SaaS Concepts:**
  1. *Time to Value:* Slowed by manual Continuity paste + missing direct `/order` / `/dashboard` link above `<pre>` (`201`).
  2. *Self-Serve to Support Handoffs:* `/support` in footer (`289`), no direct tvOS troubleshooting escalation if Continuity Keyboard fails to pop up.
  3. *Lifecycle Messaging Alignment:* Hardcoded `£1.99 Trial` (`107`), no multi-currency `pricing-config.js`, omits 14-day refund & price-lock reassurance.
  4. *Involuntary Churn Prevention:* N/A on static pSEO page.
- **Responsiveness (`1440 / 768 / 390`):**
  - `390px`: Table (`183–197`) overflows **`397px` vs `350px`** without `.edge-scroll-mask`; `1` tap target `<24px`, `3 <44px`.
  - `768px`: Header wraps to `160.6px` height.
  - `1440px`: `9/10` prose blocks `>75ch` (max `122ch`, med `104ch`).
- **Privacy / Legal Irony Check:**
  - Honest pre-launch disclosure in `<dl>` (`150`), contradicted by `line 25` JSON-LD `iOS`. Footer (`278–294`) omits `/terms` and `/warrant-canary`. GA4 (`89–95`) disclosed in `/privacy`.
- **VPN & OS Edge States:**
  - Apple TV visitors are browsing on iPhone, iPad, Mac, or Windows. On iPhone, `nav.js:616,655` rewrites `/download` (`110, 176`) to `/download/SWEEPRVPN.mobileconfig` and opens `#mobileInstallHelperSheet` statically below `<footer>` — a jarring detour from Apple TV `.conf` setup!
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` `51c` (`<=60` pass), `<meta>` `156c` (`<=160` pass), `#direct-answer` `47` words (`40–60` pass), `0` `FAQPage`/`HowTo`, `speculationrules` present (`296–330`).
  - **Critical Held-Gate Status:** `protected-registry.json:26` marks this URL as a **P2-1 held `CONSOLIDATE_301` merge** (`stabilization_freeze_gate: LOCKED`). Do NOT remove from `sitemap.xml` or 301-redirect until GSC indexed URLs `> 47/94`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: H1 & Lead (`lines 139, 141`)
- **Before:** H1: `"Apple TV 4K (tvOS 17 & tvOS 18) Native WireGuard Setup"` (`139`) | Lead: `"Configure SWEEPR VPN on Apple TV 4K via native tvOS Network Extension or router policy routing for zero-buffering 4K Dolby Vision and zero ACR tracking."` (`141`)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Removed `"Native"` ambiguity from H1/Lead so users aren't misled into thinking SWEEPR has a tvOS App Store app yet (`protected-registry.json:2335`), and fixed `"zero ACR tracking"` exaggeration (`141` vs `219`).
  - *Round 2 (Critique):* Kept `Apple TV 4K (tvOS 17 & 18)` + `WireGuard` for SEO intent while clarifying `"third-party WireGuard tvOS app or router"` and `"10.64.0.1 DNS"`.
  - *Round 3 (Refine):* Tightened lead to active, outcome-led phrasing (`<25` words).
- **A-Grade Final Iterated Rewrite:**
  - *H1:* `"Apple TV 4K (tvOS 17 & 18) WireGuard Setup via tvOS App or Router"`
  - *Lead:* `"Tunnel Apple TV 4K streaming traffic with a dedicated SWEEPR .conf profile via the WireGuard tvOS app or your router, filtering tvOS telemetry through 10.64.0.1."`

### Item 2: `#direct-answer` GEO Summary (`line 144`)
- **Before (`line 144`):** `"Install the official WireGuard client from the tvOS App Store on Apple TV 4K running tvOS 17 or 18, paste a dedicated SWEEPR peer configuration using iPhone Universal Clipboard, and set DNS to 10.64.0.1. Native NetworkExtension tunneling strips tvOS telemetry beacons without throttling 4K HDR playback bitrates."` (`47` words)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Explicitly surfaced `pre-launch` status of SWEEPR's native tvOS app right in `#direct-answer` while explaining the working third-party WireGuard tvOS app + Continuity Keyboard flow.
  - *Round 2 (Critique):* Verified `45` words (`40–60` CI gate) and checked 5-gram distinctiveness from sibling `/setup/*` pages.
  - *Round 3 (Refine):* Clarified `10.64.0.1 DNS` without overclaiming panel-level ACR blocking.
- **A-Grade Final Iterated Rewrite (`45` words):**
  `"SWEEPR's native tvOS App Store app is pre-launch, so pair Apple TV 4K (tvOS 17 or 18) using the third-party WireGuard tvOS app or an upstream router. Generate a dedicated SWEEPR .conf in your portal, paste it via iPhone Continuity Keyboard, and use 10.64.0.1 DNS."`

### Item 3: `.cta-strip` + `<aside>` CTA & B7 Microcopy (`lines 170–178, 200, 265–272`)
- **Before (`lines 171–177`):** `"Also Want Unknown-Device Alerts for Your Living Room Wi-Fi? Scan your home network in 30 seconds from macOS or Windows and cover your Apple TV alongside 2 more devices. [Run Free Wi-Fi Radar] [See Apple TV + Router Plans]"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Switched primary conversion from desktop Wi-Fi Radar (`/download`) to minting a dedicated Apple TV `.conf` (`/order?plan=annual`) with explicit 3-seat + router-unlimited framing.
  - *Round 2 (Critique):* Added B7 microcopy before `<pre>` (`200`) clarifying iPhone Continuity Keyboard + same Apple ID requirement and 14-day refund terms.
  - *Round 3 (Refine):* Used verb-first CTA labels (`Export Apple TV .conf`, `Test TV ACR Domains`).
- **A-Grade Final Iterated Rewrite:**
  - *Step 1 B7 Helper (`200`):* `"SWEEPR's tvOS App Store app is pre-launch—grab a dedicated Apple TV .conf from your Customer Portal (1 of 3 direct seats, or unlimited TVs behind a router). Keep your iPhone on the same Wi-Fi and Apple ID to paste via Continuity Keyboard."`
  - *Journey Card CTA (`266–272`):* Headline: `"Mint a Dedicated .conf for Apple TV 4K"` | Body: `"Cover Apple TV plus two more devices—or unlimited living-room screens via router—with 14-day money-back protection and locked renewal pricing."` | Primary CTA (`/order?plan=annual` `rel="nofollow"`): `"Export Apple TV .conf →"` | Secondary CTA (`/tools/smart-tv-tracking-check`): `"Check TV ACR Trackers"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]` — `/setup/apple-tv-tvos-17-wireguard` is a **P2-1 held `CONSOLIDATE_301` merge** (`protected-registry.json:26`). Do NOT consolidate/301-redirect or alter `sitemap.xml` until GSC indexed URLs `> 47/94`.
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 25` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS`, and `#direct-answer` (`144`) + H1 (`139`) imply native tvOS availability without stating SWEEPR's iOS/tvOS app is pre-launch (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `lines 162, 188, 193–195` present `720+ / 510+ / 160+ Mbps` as `"Measured WireGuard Rate"` without `Pending Capture` caveat (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Keep `#direct-answer` within 40–60 words (`45`w rewrite), `<title>` `<=60c`, `<meta>` `<=160c`, `0` `FAQPage`/`HowTo`, `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P0] Disclose Pre-Launch Native tvOS/iOS Status in JSON-LD, Lead & `#direct-answer`** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/apple-tv-tvos-17-wireguard.html:25,139,141,144`
   - *Fix:* Remove `iOS` from JSON-LD `operatingSystem` (`25`), fix `downloadUrl` to `https://sweeprvpn.com/download/SWEEPRVPN.exe`, and apply Phase 3B rewrites to H1/Lead/`#direct-answer` (respecting `stabilization_freeze_gate` — keep URL live on disk & in sitemap).
2. **[P0] Fix Inline-Dark `<pre>` Dual-SVG Copy Bug, Static `#mobileInstallHelperSheet`, & `390px` Table Overflow** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/apple-tv-tvos-17-wireguard.html:26-82,183-197,295`
   - *Fix:* Add `.copy-spring-btn`/`.sweepr-pre-wrap` CSS + fixed `#mobileInstallHelperSheet` rules (or load `style.css?v=a9a7265c`), wrap `table` (`183–197`) in `.edge-scroll-mask` (`397px -> 350px`), and bump `nav.js?v=91af9eb5`.
3. **[P1] Add `Pending Capture` Caveat to Apple TV Throughput Claims & Reconcile ACR Promise** (`Effort: Low`, `Impact: High`)
   - *Target:* `website/setup/apple-tv-tvos-17-wireguard.html:141,188,193-195,219`
   - *Fix:* Rename `"Measured WireGuard Rate"` (`188`) to `"Estimated A-Series WireGuard Ceiling (Pending Capture)"` with an explicit `Pending Capture` note; align `141` lead with `219` regarding HDMI panel Wi-Fi ACR.
4. **[P1] Load `pricing-config.js` Multi-Currency & Replace Desktop `.exe` CTA** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/apple-tv-tvos-17-wireguard.html:107,170-178,262-274`
   - *Fix:* Include `pricing-config.js?v=aa3a77f1` + `#currencySelectorMount`, add `rel="nofollow"` to `/order` CTAs, and replace `"Run Free Wi-Fi Radar"` (`176`) with Apple TV `.conf` portal export.
5. **[P2] Delete `.grid-3`, Trim 20-Link List to 4, Fix `768px` Header Wrap & `122ch` Prose** (`Effort: Low`, `Impact: Med`)
   - *Target:* `website/setup/apple-tv-tvos-17-wireguard.html:32,51,58,155-168,238-259,279-294`
   - *Fix:* Delete `.grid-3` (`155–168`), trim `238–259` to 4 living-room/TV links, cap prose at `68ch`, stop `768px` nav wrap, and add `/terms` + `/warrant-canary` to `<footer>`.
