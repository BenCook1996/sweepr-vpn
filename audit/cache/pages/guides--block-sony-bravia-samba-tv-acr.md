# Page Audit: `guides--block-sony-bravia-samba-tv-acr`

## 1. Header Metadata
- **Slug:** `guides--block-sony-bravia-samba-tv-acr`
- **URL Route:** `/guides/block-sony-bravia-samba-tv-acr`
- **File Path:** `website/guides/block-sony-bravia-samba-tv-acr.html` (`332` lines)
- **Category:** `landing-seo` (`/guides/*` pSEO cluster)
- **Template Architecture:** `inline-dark` (`<html lang="en-GB">`, `#070b14` inline `<style>`, omits `tailwind.min.css`, `style.css`, and `pricing-config.js`; loads `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **C+** *(Functional with Strong Technical Proof — genuine ADB `pm disable-user` commands and Samba domain matrix raise credibility above commodity VPN guides, but held back by unstyled human-UA `<pre>` copy/mobile-sheet bugs, `123ch` line lengths, `/smart-tv-acr-blocklist.txt` mismatch, mismatched anchor text, and `iOS` pre-launch JSON-LD conflict)*
- **Pillar Grades:** Pillar A: **B-** | Pillar B: **C+** | Pillar C: **C-** | Pillar D: **C** | Pillar E: **C+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`), `0px` nav overlap (`header` sticky `77px`, `article` top `119px`), `10 / 11` prose blocks `>75ch` (`max: 123ch`, `median: 97ch`), `0` contrast failures (`min: 5.7:1`), `2` non-prose tap targets `<24px`, `7` `<44px`.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), `0px` nav overlap (`header` wraps to `160.6px`, `article` top `202.6px`), `8 / 11` prose blocks `>75ch` (`max: 94ch`, `median: 80ch`), `2` targets `<24px`, `7` `<44px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), `0px` nav overlap (`header` `77px`), `1 / 1` table overflows parent without `.edge-scroll-mask` (`386px` vs `350px`), `2` non-prose tap targets `<24px` (`a` Canary `277.3×22px` line `140`; `a` `#direct-answer` `254.3×18px` line `146`), `3` `<44px`. Human-UA defects (suppressed under `webdriver`): unstyled `.sweepr-pre-copy` button below `<pre>` (`174–191`) showing dual `39×39px` SVGs (`nav.js:173-199`), and `#mobileInstallHelperSheet` (`nav.js:652`) falling into `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Genuine ADB package-disabling commands (`tv.samba.interactive`, `com.sony.dtv.braviasyncservice`, `178–182`), Samba cross-device ID domains (`api.cid.samba.tv`, `agn.fe.ca.sambatv.com`), and Sony Bravia `bdcore-apr-lb.bda.ndmdhs.com` telemetry mapping (`225`).
  - **Fails Swap Test (Commodity Copy):** Pill badge `"Home Wi-Fi & WireGuard Security Guide • 2026"` (`138`), `"See Subscription Options"` (`157`), `"the SWEEPR pricing page"` (`231`), and appended JSON-LD `description` boilerplate `"Free 30-second Home Wi-Fi scanner and 10Gbps WireGuard telemetry blocklist guide."` (`98`).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Real ADB commands (`174–182`), 7 sinkhole host rules (`185–191`), `nslookup tracking.samba.tv 10.64.0.1` (`236`), and mDNS Cast safety explanation (`224.0.0.251:5353`, `235`).
  - **Gaps:**
    1. **Cross-Page `/smart-tv-acr-blocklist.txt` Drift:** `website/smart-tv-acr-blocklist.txt` (`lines 76–80, 96–99`) includes `sonyselect.tv`, `bdcore-apr-lb.bda.ndmdhs.com`, `api-mf1.meta.ndmdhs.com`, `flingo.tv`, `agn.fe.ca.sambatv.com`, `api.cid.samba.tv`, `preferences.cid.samba.tv`, `config.cid.samba.tv`, and `ads.samba.tv`—yet omits **`sambametrics.com`** and **`tracking.samba.tv`** featured in this guide (`144, 163, 185–186, 207, 235`), and this guide never links to `/smart-tv-acr-blocklist.txt`.
    2. **Hardcoded ADB IP Placeholder (`line 175`):** `adb connect 192.168.1.45:5555` uses a literal private IP without noting `<TV_IP>` (risking copy-paste confusion for beginners).
    3. **Missing Scanner / SHA-256 Proof:** `153` mentions `~723 KB Windows (~7.6 MB macOS)` without showing a sample Bravia LAN socket scan or installer SHA-256 (`B2D1A295...`).
- **Mechanism Over Adjectives:** Excellent hardware-framebuffer & mDNS Cast explanation (`163, 235`); minor weak phrasing `"frequently ship"` (`162`) and `"completely frozen"` (`173`).
- **Opinionated POV:** Strongly recommends combining ADB `pm disable-user` with router DNS sinkholing (`192, 234`) rather than trusting on-screen toggles across Android TV updates.
- **AI Clichés Detected:** `3` em-dashes (`162, 231` [×2]); `"frequently"` (`162`); verbatim `.lead` (`141`) = `<meta description>` (`7`).
- **Cross-Page / Product Truth Inconsistencies:**
  1. **Pre-Launch `iOS` Conflict (`line 25`):** `SoftwareApplication.operatingSystem` lists `iOS` and `Linux` unconditionally, conflicting with `#220`/`#240` (`iOS` App Store pre-launch; Linux CLI-only).
  2. **Mismatched Related-Link Anchor (`line 250`):** Links to `/guides/stop-roku-vizio-firetv-spying` using partial anchor `"Stop Vizio SmartCast Inscape ACR Data Harvesting & Viewing Tracking"` (drops Roku & Fire TV).
  3. **Pricing & Spec Compliance (Verified Clean):** `~723 KB` Windows (`25, 110, 153, 256, 271`), `~7.6 MB` macOS (`153`), `10.64.0.1` (`144, 184, 192, 234, 236`), `3 simultaneous devices plus your router` (`231, 267`), `£74.99/yr — £6.25/mo`, `+£14.99/yr`, `14-day money-back guarantee` (`231`), `£1.99 Trial` (`107`), `SWEEPR VPN (UK Sole Trader)` (`98, 278`). Omits `pricing-config.js`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`142–148`) summarizes the 3 layers well, but `.lead` (`141`) repeats `<meta description>` (`7`) verbatim instead of previewing the ADB + DNS outcome. |
| **B2. Scannability** | **Needs Work** | Clean `<ol>` (`166–170`), `<pre>` (`174–191`), and table (`195–230`), but `10 / 11` prose blocks at `1440px` hit `123ch` (`median: 97ch`), and Related Guides (`240–259`) is an unsorted 18-bullet dump. |
| **B3. Plain Everyday Language** | **Needs Work** | `"hardware framebuffer"` (`163`), `"frozen in userspace"` (`173`), `"multicast mDNS (224.0.0.251:5353)"` (`235`), and `"household IP-to-mobile ad graph linkage"` (`214`) lack crisp 1-line explanations for ordinary Bravia TV owners. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"See Subscription Options"` (`157`) and `"the SWEEPR pricing page"` (`231`) are passive/generic; `"Check Sony Samba Domains →"` (`270`) is strong. |
| **B5. User Outcomes Over Features** | **Needs Work** | `152–153` leads with `"Identify active Bravia LAN sockets"` instead of `"Stop your Sony Bravia from fingerprinting your HDMI devices"`. |
| **B6. Progressive Disclosure** | **Pass** | Progresses cleanly from easy remote menus (`165–170`) to optional ADB power-user hardening (`172–192`), matrix (`194`), and FAQs (`233`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | `173–175` jumps straight to `adb connect 192.168.1.45:5555` without telling non-developers how to install `adb` or replace `192.168.1.45` with their TV's IP from *Network & Internet*, and omits how to re-enable (`pm enable`) if needed. |
| **B8. Consistent Voice / Tone** | **Pass** | Measured UK-calibrated engineering voice (`Personalization` minor US spelling at `169` vs `en-GB` `<html lang>`, otherwise clean). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `.lead` (`141`) and Section 1 (`162–163`) speak in detached third-person (`"users"`, `"Sony Bravia XR..."`) rather than addressing `"your living room TV"`. |
| **B10. Eliminate Redundancy** | **Fail** | `<meta description>` (`7`) == `.lead` (`141`) verbatim; `.cta-strip` (`150–159`) overlaps with `<aside>` (`262–274`); `18` Related Guides (`241–258`) include 3 irrelevant gaming/campus links (`245, 247, 248`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Data-Ink:** High contrast (`minContrast: 5.7:1`), clean dark-mode hierarchy. Desktop prose is overly wide (`10 / 11 >75ch`, `max: 123ch` at `1440px`; `8 / 11` at `768px`).
- **Systemic `inline-dark` Rendering Defects (M2 Verified):**
  - **Human-UA `<pre>` Copy Button (`lines 174–191`):** `nav.js:173-199` injects `.copy-spring-btn.sweepr-pre-copy` without `style.css`, showing a gray native button below `<pre>` with both `.icon-copy` and `.icon-check` (`39×39px` each).
  - **Static `#mobileInstallHelperSheet` (`nav.js:652`):** Falls into `position: static` below `<footer>` on mobile iOS/Android UAs.
  - **390px Table Overflow (`lines 195–230`):** `386px` vs `350px` parent without `.edge-scroll-mask` (`withoutMaskCount: 1`).
  - **Tap Targets (`lines 140, 146`):** `2` targets `<24px` (`22px`h Canary link, `18px`h `#direct-answer` link), `3` `<44px` at `390px`; `7` `<44px` at `768px`/`1440px`.
  - **768px Nav Wrap:** `.nav` wraps to `160.6px` height (`768px` tablet).
  - **Stale Asset Hash:** `nav.js?v=e9ff01fc` (`295`) vs disk `91af9eb5`.

### Mandatory "What to Delete / Cut" List
1. **Delete verbatim `.lead` duplication of `<meta description>`** (`line 141` vs `line 7`).
2. **Cut off-topic Eduroam, Gigaclear, and Steam Deck links** (`lines 245, 247, 248`) from Related Technical Guides (`240–259`) and fix the incomplete anchor on `line 250` (subject to Tribunal `#203`).
3. **Cut duplicate generic button `"See Subscription Options"`** (`line 157`) in `.cta-strip` or differentiate `.cta-strip` (instant ADB/LAN audit) from `<aside>` (`262–274`).
4. **Cut trailing orphaned pipe character & overstuffed 12-link footer row** (`lines 280–293`, especially line `291`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Clean dark cards, degraded by unstyled `<pre>` dual-SVG copy button (`174–191`) and `160.6px` wrapped `768px` header. |
| | Common Region | **Pass** | `.card`, `#direct-answer`, `.cta-strip`, and `.journey-card` group related actions and FAQs cleanly. |
| | Proximity | **Needs Work** | `18` flat `<li>` links (`241–258`) mix TV ACR, campus gaming, and Windows setup without subheadings. |
| | Prägnanz | **Needs Work** | `386px` table (`195–230`) overflows `350px` mobile column without `.edge-scroll-mask` affordance. |
| | Similarity | **Pass** | Consistent button/link token contrast (`#10b981` primary vs `#38bdf8` secondary). |
| | Uniform Connectedness | **Pass** | Sequential `<ol>` steps (`166–170`) and `#direct-answer` container (`142–148`) connect workflow cleanly. |
| | Von Restorff Effect | **Needs Work** | `.cta-strip` (`150`) and `.journey-card` (`262`) compete visually with identical emerald borders and primary `.btn` styling. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `40` interactive targets at `390px` (`18` related links + `12` footer links + `2` CTA strips). |
| | Chunking | **Needs Work** | `10 / 11` desktop prose blocks `>75ch` (`max: 123ch`) and ungrouped 18-link dump (`241–258`). |
| | Cognitive Bias | **Pass** | Highlights real risk of firmware updates re-enabling Samba (`162, 192, 234`) without manipulative dark patterns. |
| | Cognitive Load | **Needs Work** | `hardware framebuffer`, `userspace`, and unglossed `ADB` setup (`173–182`) plus literal `192.168.1.45` placeholder (`175`) add mental friction for TV owners. |
| | Flow | **Needs Work** | Non-technical users trying Section 3 (`173–191`) hit a dead end if they don't know where `adb` comes from or how to find their TV's IP. |
| | Goal-Gradient | **Pass** | 3-tier progression (TV menu -> optional ADB -> router DNS + `nslookup` verify) provides clear momentum. |
| | Hick's Law | **Needs Work** | `18` unsorted Related Guides links (`241–258`) slow post-read navigation. |
| | Mental Model | **Pass** | Correctly distinguishes local mDNS Cast (`224.0.0.251:5353`) from cloud Samba DNS endpoints (`235`) and uses valid hostnames (`185–191`). |
| | Miller's Law | **Needs Work** | `18` related links and `12` footer links exceed working-memory chunk bounds (`7±2`). |
| | Peak-End Rule | **Needs Work** | Ends with an 18-item link wall before the `<aside>` (`262–274`) and dense pipe footer. |
| | Selective Attention | **Pass** | `#direct-answer` (`142–148`) captures immediate attention above the fold. |
| | Serial Position | **Needs Work** | `/tools/smart-tv-tracking-check` (`257`) sits at position #17 in Related Guides instead of top 3. |
| | Working Memory | **Needs Work** | Combining 7 domains (`185–191`), 2 Android package names (`181–182`), and `<TV_IP>` across `123ch` lines taxes recall. |
| | Zeigarnik Effect | **Pass** | `"Inspect Google TV & Samba Interactive Telemetry Domains"` (`266`) hooks readers to verify their living room TV. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Inline-dark static HTML + `speculationrules` (`296–330`) yields instant navigation. |
| | Fitts's Law | **Needs Work** | `2` targets `<24px` (`140`: `22px`h; `146`: `18px`h) and `3` `<44px` at `390px`; `7` `<44px` at `768px`/`1440px`. |
| | Jakob's Law | **Needs Work** | Unstyled `.sweepr-pre-copy` below `<pre>` violates standard top-right code-copy placement. |
| | Occam's Razor | **Needs Work** | Dual promo blocks (`150` + `262`) and 18-link mesh (`241–258`) add avoidable clutter. |
| | Paradox of the Active User | **Needs Work** | Users copy-pasting the `<pre>` block (`175`) will run `adb connect 192.168.1.45:5555` verbatim unless `<TV_IP>` is clearly marked. |
| | Pareto Principle | **Pass** | Menu opt-out + `10.64.0.1` sinkhole (`167, 185–191`) solves 80%+ of Samba tracking cleanly. |
| | Parkinson's Law | **Pass** | Focused `332`-line scope without fluff sections. |
| | Postel's Law | **Needs Work** | Doesn't clarify that `adb` requires Android Platform-Tools installed or show how to undo `pm disable-user` (`pm enable`) if a Bravia feature breaks. |
| | Tesler's Law | **Pass** | Explicitly notes why mDNS Cast keeps working (`235`) and why router DNS catches future firmware package renames (`234`). |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | `line 250` anchor mentions only Vizio while linking to Roku/Vizio/Fire TV; `"See Subscription Options"` (`157`) and `"the SWEEPR pricing page"` (`231`) lack specificity. |
| | Visibility of System Status | **Fail** | `.sweepr-pre-copy` (`nav.js:173-199`) renders both `.icon-copy` and `.icon-check` simultaneously on human UAs. |
| | Error Prevention | **Needs Work** | Missing `<TV_IP>` placeholder and rollback command (`adb shell pm enable tv.samba.interactive`) in `174–182`. |
| | Fogg Behavior Model | **Needs Work** | High motivation (privacy + keeping Cast/4K apps), but missing ADB prerequisite microcopy and broken `#mobileInstallHelperSheet` (`nav.js:652`) lower mobile/beginner execution ability. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Serves **Stage 1 (Discovery)** & **Stage 2 (Signup/Trial)** with clear bridge to `/tools/smart-tv-tracking-check` (`270`) and `/download` (`110, 156, 271`).
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast diagnostic TTV via `nslookup` (`236`) and `<aside>` tool link (`270`), but top `.cta-strip` (`156`) pushes desktop download before checking domains.
  - *Self-Serve to Support Handoffs:* Footer `/support` (`289`) only; adding ADB rollback (`pm enable`) prevents unnecessary support tickets.
  - *Lifecycle Messaging Alignment:* Consistent `£74.99/yr` (`£6.25/mo`), `+£14.99/yr` Wi-Fi Radar & Smart-TV Shield, `3 devices + router`, `14-day money-back guarantee` (`231`), `£1.99` trial (`107`).
  - *Involuntary Churn Prevention:* N/A on acquisition guide.
- **Responsiveness (`1440/768/390`):** `0px` page overflow, `0px` nav overlap. Desktop `10/11` prose blocks `>75ch` (`max: 123ch`); `390px` table overflows parent (`386px` vs `350px`, `withoutMaskCount: 1`); `2` targets `<24px` (`140, 146`).
- **Privacy / Legal Irony Check:** `G-7D28EEMNXX` disclosed (`90–95` + `privacy.html`); canonical entity `SWEEPR VPN (UK Sole Trader)` (`98, 278`); zero unconsented ad pixels or founder names.
- **OS / Desktop Edge States:** Top nav `"Download (~723 KB)"` (`110`) assumes Windows desktop until `nav.js` rewrites `/download` on mobile, where `#mobileInstallHelperSheet` breaks without Tailwind CSS.
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `title`: `54` chars (`<=60` PASS); `meta description`: `158` chars (`<=160` PASS); `#direct-answer`: `53` words (`40–60` PASS); `0` `FAQPage`/`HowTo` JSON-LD (PASS); `og:image`: `og-guides.png` (PASS); `speculationrules` (`296–330`, PASS).
  - **JSON-LD Conflict:** `SoftwareApplication.operatingSystem` (`25`) unconditionally lists `iOS` (pre-launch `#220`/`#240`).
  - **WCAG 2.2 AA:** Contrast passes (`>=5.7:1`); `2` targets `<24×24px` (`140, 146`) violate WCAG 2.5.8 Target Size (Minimum).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — `.lead` Subhead (`line 141`) — Duplicated `<meta description>`
- **Before (`website/guides/block-sony-bravia-samba-tv-acr.html:141`):**
  > `Sony Bravia Google TV sets bundle Samba TV Interactive TV Services, which fingerprints every frame on HDMI inputs to build cross-device household ad profiles.`
- **Round 1 Critique:** Verbatim duplicate of `<meta description>` (`7`, violates B10), passive third-person framing (`B9`), and doesn't tell the reader what they will accomplish (`B5`).
- **Round 2 Draft & Critique:** *"Your Sony Bravia TV uses Samba TV to fingerprint every HDMI frame. Turn it off in 3 minutes without breaking Google Cast or 4K apps."* -> Good outcome, needs sharper mechanism/router detail.
- **Round 3 Critique:** Combine "your Sony Bravia", the 2-part fix (ADB + router DNS), and explicit safety for Cast/PlayStation/Netflix.
- **A-Grade Final Iterated Rewrite:**
  > `Your Sony Bravia Google TV uses Samba TV to fingerprint every HDMI input—including PlayStation and cable boxes. Shut down the background service via menu toggles, ADB, and 10.64.0.1 DNS without breaking Google Cast or 4K streaming.`

### Item 2 — `.cta-strip` Diagnostic Pitch (`lines 152–157`) — Feature-First & Weak CTA
- **Before (`website/guides/block-sony-bravia-samba-tv-acr.html:152-157`):**
  > `Inspect Sony Bravia Google TV & Samba Interactive Beacons Locally`
  > `Identify active Bravia LAN sockets with the ~723 KB Windows (~7.6 MB macOS) Wi-Fi Scanner and isolate Samba ACR telemetry over WireGuard.`
  > Buttons: `Install Wi-Fi Scanner` | `See Subscription Options`
- **Round 1 Critique:** Fails B5 (`"Identify active Bravia LAN sockets"` is internal developer framing), B4 (`"See Subscription Options"` is generic), and B7 (missing zero-upload privacy & Authenticode reassurance).
- **Round 2 Draft & Critique:** *"Spot Samba TV Connections on Your Home Wi-Fi in 30 Seconds"* / *"Run SWEEPR's local ~723 KB Windows (~7.6 MB macOS) scanner—zero data uploaded—to confirm your Bravia's LAN IP and block Samba domains at 10.64.0.1."*
- **Round 3 Critique:** Remove em-dash, add clear outcome-oriented secondary CTA (`/pricing` with Smart-TV Shield price).
- **A-Grade Final Iterated Rewrite:**
  > **Headline:** `Find Your Sony Bravia's LAN IP & Stop Samba Tracking in 30 Seconds`
  > **Subcopy:** `Run SWEEPR's signed local Wi-Fi scanner (~723 KB Windows / ~7.6 MB macOS, zero data uploaded) to spot active Bravia connections before locking Samba domains at 10.64.0.1.`
  > **CTAs:** `Scan Home Wi-Fi (~723 KB)` | `Add Smart-TV Shield (£14.99/yr)`

### Item 3 — ADB Code Block & Rollback Microcopy (`lines 173–183`) — Literal IP & Missing Undo
- **Before (`website/guides/block-sony-bravia-samba-tv-acr.html:173-182`):**
  > `Power users who want the Samba daemon completely frozen in userspace can enable Developer Options on Bravia Google TV (press Build seven times under Settings -> System -> About), turn on USB / Network Debugging, and inspect telemetry packages over Android Debug Bridge (ADB) from any workstation on the same subnet:`
  > `# Connect to your Sony Bravia TV IP over local LAN`
  > `adb connect 192.168.1.45:5555`
- **Round 1 Critique:** Fails B3 (`"completely frozen in userspace"`), B7 (`192.168.1.45` looks like a fixed command instead of TV's LAN IP; no prerequisite or undo command), and Error Prevention.
- **Round 2 Draft & Critique:** Replace `userspace` with plain language, switch IP to `<BRAVIA_TV_IP>`, and add `# Undo if needed: adb shell pm enable tv.samba.interactive`.
- **Round 3 Critique:** Check scannability and verify code block remains clean for copy-paste.
- **A-Grade Final Iterated Rewrite:**
  > **Intro (`173`):** `To stop the Samba background app from running even after reboots (without rooting your TV), install Android Platform-Tools on your PC/Mac, enable Developer Options on your Bravia (press Build 7 times under Settings -> System -> About), turn on Network Debugging, and replace <BRAVIA_TV_IP> with your TV's IP from Network Settings:`
  > **Code snippet addition (`174–183`):** `adb connect <BRAVIA_TV_IP>:5555` + `# Re-enable anytime if needed: adb shell pm enable tv.samba.interactive`

### Item 4 — Pricing Paragraph & Mismatched Mesh Anchor (`lines 231, 250`)
- **Before (`website/guides/block-sony-bravia-samba-tv-acr.html:231, 250`):**
  > `231:` `To automate Samba, Google TV, and multi-device protection across 3 simultaneous devices plus your router, SWEEPR VPN's Annual Plan (£74.99/yr — £6.25/mo) and Wi-Fi Radar & Smart-TV Shield add-on (+£14.99/yr, backed by a 14-day money-back guarantee) can be reviewed on the SWEEPR pricing page.`
  > `250:` `Stop Vizio SmartCast Inscape ACR Data Harvesting & Viewing Tracking` -> `/guides/stop-roku-vizio-firetv-spying`
- **Round 1 Critique:** Line `231` is passive (`"can be reviewed"`), uses an em-dash, and weak anchor `"the SWEEPR pricing page"` (`B4`). Line `250` omits Roku & Fire TV from the link text (`Information Scent`).
- **Round 2 Draft & Critique:** Rewrite `231` in active voice linking to `/pricing` and `/smart-tv-acr-blocklist.txt`; align `250` anchor to the target H1 (`Roku, Vizio Inscape & Fire TV`).
- **Round 3 Critique:** Verify canonical specs (`£74.99/yr`, `£6.25/mo`, `+£14.99/yr`, `3 devices + router`, `14-day guarantee`).
- **A-Grade Final Iterated Rewrite:**
  > **Line 231:** `Automate Samba, Google TV, and household router blocking across 3 devices plus unlimited router clients with SWEEPR VPN Annual (£74.99/yr, £6.25/mo) and the Wi-Fi Radar & Smart-TV Shield add-on (+£14.99/yr, 14-day money-back guarantee). ` `<a href="/pricing">Compare Annual &amp; Router Shield Plans →</a>`
  > **Line 250:** `How to Block Roku, Vizio Inscape &amp; Fire TV ACR Spying on Your Home Wi-Fi`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Any edits touching `<title>` (`6`), `<meta description>` (`7`), `H1` (`139`), `#direct-answer` (`142–148`, 53w), `#eeat-author-byline` (`140`), `speculationrules` (`296–330`), or `<aside data-journey-intent>` (`262–274`).
- `[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`25`) unconditionally listing `iOS` (pre-launch).
- `[TRIBUNAL_CANDIDATE: #203]` — Pruning 3 off-topic links (`245, 247, 248`) and updating anchor text (`250`) in the 18-link Related Technical Guides mesh (`241–258`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Inline or import `.copy-spring-btn`, `.sweepr-pre-wrap`, `.edge-scroll-mask`, and `#mobileInstallHelperSheet` CSS rules inside `website/guides/block-sony-bravia-samba-tv-acr.html` (lines `26–82`) so human-UA `<pre>` copy buttons (`174–191`) and mobile install sheets (`nav.js:652`) render cleanly without dual `39×39px` SVGs or static footer drop.
2. **[P1 | Effort: Low | Impact: High]** Wrap `<table>` (`195–230`) in `<div class="edge-scroll-mask">` so the `386px` table on `390px` mobile gets edge-fade scroll cues (`withoutMaskCount: 0`).
3. **[P1 | Effort: Low | Impact: Med]** Sync `sambametrics.com` and `tracking.samba.tv` into `website/smart-tv-acr-blocklist.txt` (`Section 6/8`) and add a direct download link (`<a href="/smart-tv-acr-blocklist.txt">Download 65-Domain Smart-TV ACR Blocklist (.txt)</a>`) in Section 3 (`192`).
4. **[P1 | Effort: Low | Impact: Med]** Add `article p, article li { max-width: 68ch; }` (`53`) to fix `10 / 11` desktop prose blocks `>75ch` (`max: 123ch`), and enlarge `390px` `<24px` links (`140, 146`) to `min-height: 44px`.
5. **[P1 | Effort: Low | Impact: Med]** Qualify or remove `iOS` in `SoftwareApplication.operatingSystem` (`25`) `[TRIBUNAL_CANDIDATE: #220 / #240]` and bump `nav.js?v=e9ff01fc` (`295`) to `?v=91af9eb5`.
6. **[P2 | Effort: Low | Impact: Med]** Apply Phase 3B rewrites (`.lead` `141`, `.cta-strip` `152–157`, ADB `<BRAVIA_TV_IP>` + `pm enable` rollback `173–183`, pricing anchor `231`, anchor text `250`) and trim off-topic links (`245, 247, 248`) pending Tribunal `#203`.
