# Page Audit: `guides--prevent-webrtc-ip-leak-chromium-firefox`

## 1. Header Metadata
- **Slug:** `guides--prevent-webrtc-ip-leak-chromium-firefox`
- **URL Route:** `/guides/prevent-webrtc-ip-leak-chromium-firefox`
- **File Path:** `website/guides/prevent-webrtc-ip-leak-chromium-firefox.html` (`329` lines)
- **Category:** `landing-seo` (`/guides/*` pSEO cluster)
- **Template Architecture:** `inline-dark` (`<html lang="en-GB">`, `#070b14` inline `<style>`, omits `tailwind.min.css`, `style.css`, and `pricing-config.js`; loads `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **C+** *(Functional with Strong Mechanism — clear breakdown of ICE `host`/`srflx`/`relay` leaks, Firefox `about:config`, and Chromium Registry/JSON policies, held back by the widest `390px` table overflow of the 6 guides (`495px` vs `350px`), inconsistent Windows vs. Linux `WebRtcIPHandlingPolicy` snippets, OS/driver conflation (`WFP/nftables`), unstyled human-UA `<pre>` copy/mobile-sheet bugs, `127ch` lines, and `iOS` pre-launch JSON-LD conflict)*
- **Pillar Grades:** Pillar A: **C+** | Pillar B: **C+** | Pillar C: **C-** | Pillar D: **C** | Pillar E: **C+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`), `0px` nav overlap (`header` sticky `77px`, `article` top `119px`), `9 / 12` prose blocks `>75ch` (`max: 127ch`, `median: 104ch`), `0` contrast failures (`min: 5.7:1`), `2` non-prose tap targets `<24px`, `7` `<44px`.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), `0px` nav overlap (`header` wraps to `160.6px`, `article` top `202.6px`), `5 / 12` prose blocks `>75ch` (`max: 89ch`, `median: 75ch`), `2` targets `<24px`, `7` `<44px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), `0px` nav overlap (`header` `77px`), `1 / 1` table overflows parent without `.edge-scroll-mask` (**`495px` vs `350px` — widest overflow across all 6 guides**), `2` non-prose tap targets `<24px` (`a` Canary `277.3×22px` line `139`; `a` `#direct-answer` `276.8×18px` line `145`), `3` `<44px`. Human-UA defects (hidden under `webdriver`): **two** `<pre>` blocks (`170–176`, `181–190`) render unstyled `.sweepr-pre-copy` buttons with dual `39×39px` SVGs (`nav.js:173-199`), and `#mobileInstallHelperSheet` (`nav.js:652`) drops to `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Explains why browser HTTP/SOCKS5 VPN extensions still leak raw C++ UDP STUN sockets (`234`), pairs enterprise Chromium Registry/JSON policies (`181–190`) with SWEEPR's kernel WireGuard UDP routing (`152, 234`), and links to the live browser leak test (`145, 191, 235, 267`).
  - **Fails Swap Test (Commodity Copy):** Pill badge (`137`), `"Download Native VPN"` (`155`), `"View Pro Pricing"` (`156`), `"our pricing page"` (`230`), and appended TechArticle suffix `"Free 30-second Home Wi-Fi scanner and 10Gbps WireGuard telemetry blocklist guide."` (`94` — Smart-TV telemetry blocklist copy pasted onto a WebRTC guide!).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Exact Firefox `about:config` keys (`171–176`), Windows `HKLM` Registry `reg add` / `reg delete` commands (`182–184`), Linux `/etc/opt/chrome/policies/managed/webrtc.json` (`186–190`), and `chrome://webrtc-internals` / `chrome://policy` verification paths (`191, 235`).
  - **Gaps:**
    1. **Missing Sample `srflx` Output:** Shows no before/after `chrome://webrtc-internals` `srflx` candidate snippet proving ISP WAN IP exposure vs. `78.141.205.68` (`UK-LON-01`) exit IP.
    2. **Installer Footprint Missing in `.cta-strip`:** `.cta-strip` (`151–156`) claims `"SWEEPR's native desktop"` without stating `~723 KB Windows / ~7.6 MB macOS`, Authenticode signing, or SHA-256 (`B2D1A295...`).
- **Mechanism Over Adjectives:** Crisp distinction between `host` (mDNS `.local`), `srflx` (STUN raw UDP), and `relay` (TURN UDP/TCP 443) (`163–165`), plus why mDNS obfuscation alone doesn't hide public WAN IPs (`233`). *(Note: `TCP/443` at `165` refers solely to WebRTC TURN relays, NOT SWEEPR VPN transport—truth-safe.)*
- **Opinionated POV:** Strongly argues against browser VPN extensions (`234`) and single-profile browser extensions in favor of OS-wide kernel WireGuard + enterprise browser policies (`180`).
- **AI Clichés Detected:** `3` em-dashes (`152, 163, 233` [no em-dash in 233, `152` and `163` have em-dashes; wait—let's check: `152` has 1, `163` has 1, `180`? No, line `177` has 1 = `3` em-dashes total]); `.lead` (`140`) duplicates `<meta description>` (`7`) + `TechArticle.description` (`94`).
- **Cross-Page / Product Truth & Technical Inconsistencies:**
  1. **Windows vs. Linux Chromium Policy Mismatch (`lines 182 vs 188`):** Line `182` sets Windows Chrome to `"default_public_interface_only"` (preserves Meet/Discord), whereas line `188` sets Linux Chrome JSON to `"disable_non_proxied_udp"` (breaks TURN-less WebRTC calls per row 3 `220`) without explaining the deliberate mismatch!
  2. **OS Driver Conflation (`lines 140, 152`):** Line `140` says `"native Windows/macOS kernel kill-switch"` and `152` says `"SWEEPR's native desktop + WFP/nftables tunnel"` (`nftables` is Linux CLI/router, whereas Windows uses WireGuardNT + WFP and macOS uses Tauri v2 + PF/utun).
  3. **Title vs. H1 Scope Drift (`line 6 vs line 138`):** `<title>` says `"in Chrome"` (`52` chars) while `H1` says `"in All Browsers"` and the URL is `chromium-firefox`.
  4. **Pre-Launch `iOS` Conflict (`line 25`):** `SoftwareApplication.operatingSystem` lists `iOS` and `Linux` unconditionally (`#220`/`#240`).
  5. **Incongruous JSON-LD Suffix (`line 94`):** Appends `"telemetry blocklist guide"` on a WebRTC leak guide.
  6. **Pricing & Spec Compliance (Verified Clean):** `~723 KB Win` (`25, 109, 255`), `3 devices plus router`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee` (`230`), `£1.99 Trial` (`106`), `SWEEPR VPN (UK Sole Trader)` (`94, 275`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`141–147`) front-loads Firefox & Chromium settings well, but `.lead` (`140`) duplicates `<meta description>` (`7`) verbatim in sentence 1. |
| **B2. Scannability** | **Needs Work** | Clean 3-bullet ICE breakdown (`163–165`) and 4-row matrix (`194–229`), but `9 / 12` prose blocks at `1440px` exceed `75ch` (`max: 127ch`, `median: 104ch`), and Related Guides (`239–256`) is an ungrouped 16-item list. |
| **B3. Plain Everyday Language** | **Needs Work** | `"Interactive Connectivity Establishment (ICE)"` (`161`), `"srflx"` (`143, 164`), `"RFC 1918 LAN IP"` (`233`), and `"C++ UDP socket layer"` (`234`) lack a 1-sentence everyday hook ("websites can silently ask a STUN server for your real IP behind your browser's back"). |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Download Native VPN"` (`155`), `"View Pro Pricing"` (`156`), and `"our pricing page"` (`230`) are generic; `"Inspect Live WebRTC ICE Candidates Now →"` (`145`) and `"Inspect WebRTC Candidates →"` (`267`) are sharp. |
| **B5. User Outcomes Over Features** | **Needs Work** | `151–152` leads with `"Bind Browser WebRTC UDP Sockets Inside Kernel WireGuard"` instead of `"Keep video calls working while hiding your real IP from WebRTC leaks"`. |
| **B6. Progressive Disclosure** | **Pass** | Logical arc: Why ICE leaks (`160–166`) -> Firefox `about:config` (`168–177`) -> Chromium Policies (`179–191`) -> Browser matrix (`193–229`) -> FAQs (`232–235`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | `182–184` runs `HKLM` Registry edits (requires Admin prompt + browser restart, plus `reg delete` fails if `WebRtcLocalIpsAllowedUrls` doesn't exist yet) and `188` silently switches policy to `disable_non_proxied_udp` without warning it can mute WebRTC calls lacking TURN TCP. |
| **B8. Consistent Voice / Tone** | **Pass** | Consistent, authoritative UK technical register (`behaviour` `199`, `en-GB`, zero hype). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `.lead` (`140`) and Section 1 (`161–165`) lean impersonal until `"your true ISP public IP"` (`164`) and FAQs (`233–235`). |
| **B10. Eliminate Redundancy** | **Needs Work** | `<meta description>` (`7`) repeated inside `.lead` (`140`) & `TechArticle.description` (`94`); `16` Related Guides (`240–255`) include 6 unrelated Smart-TV/Eduroam/Steam Deck articles (`240, 241, 244, 246, 247, 251`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Data-Ink:** High contrast (`minContrast: 5.7:1`), clean monospace policy snippets. Desktop measure is wide (`9 / 12 >75ch`, `max: 127ch` at `1440px`), and the 4-column policy matrix overflows worst on mobile (`495px` vs `350px` because long `<code>` strings like `media.peerconnection.ice.default_address_only` force wide column widths).
- **Systemic `inline-dark` Rendering Bugs (M2 Verified):**
  - **Double `<pre>` Copy-Button Bug (`lines 170–176`, `181–190`):** `nav.js:173-199` injects **two** unstyled native gray `.sweepr-pre-copy` buttons with duplicate `39×39px` SVGs (`style.css` absent).
  - **Static `#mobileInstallHelperSheet` (`nav.js:652`):** Falls below `<footer>` on mobile iOS/Android UAs.
  - **390px Table Overflow (`lines 194–229`):** `495px` vs `350px` (`withoutMaskCount: 1`, widest of all 6 guides).
  - **Tap Targets (`lines 139, 145`):** `2` targets `<24px` (`22px`h Canary link, `18px`h `#direct-answer` link), `3` `<44px` at `390px`.
  - **768px Nav Wrap:** `.nav` wraps to `160.6px` height.
  - **Stale Asset Hash:** `nav.js?v=e9ff01fc` (`292`) vs disk `91af9eb5`.

### Mandatory "What to Delete / Cut" List
1. **Delete `.lead` verbatim duplication of `<meta description>`** (`line 140` vs `line 7`).
2. **Delete incongruous `"telemetry blocklist guide"` suffix in TechArticle JSON-LD `description`** (`line 94`).
3. **Cut 6 off-topic Smart-TV, Eduroam, Gigaclear, and Steam Deck links** (`lines 240, 241, 244, 246, 247, 251`) from Related Guides (`237–257`, subject to Tribunal `#203`).
4. **Cut `nftables` from `"native desktop + WFP/nftables tunnel"`** (`line 152`) or scope it accurately to Linux CLI/routers.
5. **Cut trailing orphaned pipe & crowded 12-link flat footer** (`lines 277–290`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Clean dark layout marred by two unstyled dual-SVG `<pre>` copy buttons (`170–190`) and `495px` unmasked mobile table (`194–229`). |
| | Common Region | **Pass** | `#direct-answer` (`141`), `.cta-strip` (`149`), `.card` FAQs (`233–235`), and `.journey-card` (`259`) create distinct visual regions. |
| | Proximity | **Needs Work** | `16` unrelated links (`240–255`) are dumped into one ungrouped list. |
| | Prägnanz | **Needs Work** | Long unbreakable `<code>` identifiers in `194–229` push the table to `495px` on `390px` screens without `.edge-scroll-mask`. |
| | Similarity | **Pass** | Consistent `--accent` / `--accent2` roles across buttons and links. |
| | Uniform Connectedness | **Pass** | Three ICE candidate definitions (`163–165`) and browser policy matrix (`194–229`) connect concepts visually. |
| | Von Restorff Effect | **Needs Work** | `.cta-strip` (`149`) and `.journey-card` (`259`) compete visually with identical emerald borders and `.btn` hierarchy. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `39` interactive targets at `390px` (`16` related links + `12` footer links + dual promo strips). |
| | Chunking | **Needs Work** | `9 / 12` prose blocks at `1440px` exceed `75ch` (`max: 127ch`), and Windows Registry + Linux JSON share one `<pre>` (`181–190`). |
| | Cognitive Bias | **Pass** | Explains browser VPN extension blind spots (`234`) objectively without FUD. |
| | Cognitive Load | **Needs Work** | Switching between `about:config` (`170–176`), Windows `HKLM` Registry (`182–184`), and Linux JSON (`186–190`) inside hybrid snippets adds unnecessary load. |
| | Flow | **Needs Work** | Clicking Copy on `<pre>` (`181–190`) copies both Windows `reg add` commands AND Linux JSON `{ ... }` into the clipboard together! |
| | Goal-Gradient | **Pass** | Clear path: Understand ICE -> Harden Firefox/Chromium -> Verify at `chrome://webrtc-internals` & `/tools/leak-test`. |
| | Hick's Law | **Needs Work** | `16` mixed-topic links (`240–255`) compete with the primary WebRTC diagnostic CTA. |
| | Mental Model | **Pass** | Clearly distinguishes private LAN `host` masking (`mDNS .local`) from public `srflx` STUN leaks (`233`). |
| | Miller's Law | **Needs Work** | `16` related links (`240–255`) and `12` footer links (`277–289`) exceed `7±2` limits. |
| | Peak-End Rule | **Pass** | `<aside>` (`259–271`) closes strongly with `"Inspect Live Chromium & Firefox WebRTC ICE Exposure"` -> `/tools/leak-test`. |
| | Selective Attention | **Pass** | `#direct-answer` (`141–147`) and `163–165` bolded candidate types guide scanning. |
| | Serial Position | **Needs Work** | Relevant Windows 11 DNS & DPI guides (`248, 250`) sit below unrelated Smart-TV/Steam Deck links (`240–247`). |
| | Working Memory | **Needs Work** | Distinguishing `default_public_interface_only` vs `disable_non_proxied_udp` vs `default_address_only` across `104ch` median lines taxes memory. |
| | Zeigarnik Effect | **Pass** | `"Check if STUN requests leak your local LAN or broadband IPv4 address"` (`264`) drives diagnostic completion. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Instant static HTML + `speculationrules` (`293–327`). |
| | Fitts's Law | **Needs Work** | `2` targets `<24px` (`139`: `22px`h; `145`: `18px`h) and `3` `<44px` at `390px`; `7` `<44px` at `768px`/`1440px`. |
| | Jakob's Law | **Needs Work** | Unstyled `.sweepr-pre-copy` below `<pre>` violates standard top-right copy button conventions. |
| | Occam's Razor | **Needs Work** | Separating Windows Registry (`182–184`) and Linux JSON (`186–190`) into distinct `<pre>` blocks avoids mixed-OS copy errors. |
| | Paradox of the Active User | **Fail** | Users copying `<pre>` (`181–190`) get both Windows `reg` commands and Linux JSON in one paste; Windows users running `reg delete` (`184`) without an existing key see `ERROR: The system was unable to find the specified registry key`. |
| | Pareto Principle | **Pass** | Highlights `default_address_only` (Firefox) and `default_public_interface_only` (Chromium) as the 20% fix preserving video calls (`205–215`). |
| | Parkinson's Law | **Pass** | Compact `329`-line reference without bloat. |
| | Postel's Law | **Needs Work** | Doesn't note admin elevation requirement for `HKLM` (`182`) or explain why Linux JSON (`188`) uses `disable_non_proxied_udp` instead of `default_public_interface_only`. |
| | Tesler's Law | **Pass** | Preserves real browser trade-off between full WebRTC compatibility (`214`) and strict UDP blocking (`220`). |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | `<title>` says `"in Chrome"` (`6`) while H1/content cover Chrome, Edge, Brave, and Firefox; `"our pricing page"` (`230`) has weak scent. |
| | Visibility of System Status | **Fail** | `.sweepr-pre-copy` (`nav.js:173-199`) shows both `.icon-copy` and `.icon-check` (`39×39px`) simultaneously on human browsers. |
| | Error Prevention | **Needs Work** | Missing admin prompt + browser restart warning before `reg add`/`reg delete` (`182–184`) and missing TURN-less Meet/Discord warning on `disable_non_proxied_udp` (`188`). |
| | Fogg Behavior Model | **Needs Work** | High motivation (stopping silent IP leaks on calls), but mixed Windows/Linux `<pre>` (`181–190`) and static `#mobileInstallHelperSheet` (`nav.js:652`) add friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 (Discovery)** & **Stage 2 (Signup/Trial)** with direct diagnostic funneling into `/tools/leak-test` (`145, 191, 235, 267`) and `/download` (`109, 155, 255, 268`).
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast 5-second browser leak test (`145, 267`) lets users verify `srflx` leaks immediately with zero install.
  - *Self-Serve to Support Handoffs:* Points users to `chrome://webrtc-internals` & `chrome://policy` (`191, 235`) for self-verification before contacting `/support` (`286`).
  - *Lifecycle Messaging Alignment:* Canonical `~723 KB Win` (`25, 109, 255`), `3 devices plus router`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee` (`230`), `£1.99 Trial` (`106`).
  - *Involuntary Churn Prevention:* N/A on acquisition guide.
- **Responsiveness (`1440/768/390`):** `0px` page overflow, `0px` nav overlap. Desktop `9/12 >75ch` (`max: 127ch`); `390px` table overflow (`495px` vs `350px`, `withoutMaskCount: 1`); `2` targets `<24px` (`139, 145`).
- **Privacy / Legal Irony Check:** `G-7D28EEMNXX` disclosed (`86–91` + `privacy.html`); canonical `SWEEPR VPN (UK Sole Trader)` (`94, 275`); zero unconsented ad pixels or founder names.
- **OS / Desktop Edge States:** Clarify OS scope (`140, 152`: Windows WFP vs macOS Tauri v2 vs Linux CLI `.conf` + `nftables`).
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `title`: `52` chars (`<=60` PASS); `meta description`: `110` chars (`<=160` PASS); `#direct-answer`: `50` words (`40–60` PASS); `0` `FAQPage`/`HowTo` JSON-LD (PASS); `og:image`: `og-guides.png` (PASS); `speculationrules` (`293–327`, PASS).
  - **JSON-LD Conflict:** `SoftwareApplication.operatingSystem` (`25`) unconditionally lists `iOS` (`#220`/`#240`).
  - **WCAG 2.2 AA:** Contrast passes (`>=5.7:1`); `2` targets `<24×24px` (`139, 145`) fail WCAG 2.5.8 Target Size (Minimum).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — `.lead` Subhead (`line 140`) — Duplicated Opener & OS Conflation
- **Before (`website/guides/prevent-webrtc-ip-leak-chromium-firefox.html:140`):**
  > `WebRTC STUN requests bypass standard browser proxy settings to expose your real public and local IP addresses. SWEEPR VPN’s native Windows/macOS kernel kill-switch forces STUN requests through the tunnel.`
- **Round 1 Critique:** Repeats `<meta description>` (`7`) verbatim (B10) and uses passive/third-person framing (B9) without explaining *why* browser extensions fail.
- **Round 2 Draft & Critique:** *"Browser VPN extensions only proxy web pages, leaving WebRTC UDP probes free to leak your real IP. Lock down Chrome, Brave, Edge, and Firefox and force every UDP socket through WireGuard."*
- **Round 3 Critique:** Tighten to punchy active voice mentioning `srflx` STUN probes and preserving video-call compatibility.
- **A-Grade Final Iterated Rewrite:**
  > `Browser VPN extensions only proxy HTTP web traffic, leaving raw WebRTC UDP STUN probes free to expose your real ISP IP. Harden Firefox, Chrome, Brave, and Edge—and wrap every UDP socket inside kernel WireGuard without breaking video calls.`

### Item 2 — `.cta-strip` Copy & OS Accuracy (`lines 151–156`)
- **Before (`website/guides/prevent-webrtc-ip-leak-chromium-firefox.html:151-156`):**
  > `Bind Browser WebRTC UDP Sockets Inside Kernel WireGuard`
  > `Browser proxy extensions cannot intercept raw STUN/ICE UDP handshakes—SWEEPR's native desktop + WFP/nftables tunnel routes every UDP flow safely.`
  > Buttons: `Download Native VPN` | `View Pro Pricing`
- **Round 1 Critique:** Conflates desktop (`WFP` Windows, `Tauri` macOS) with Linux `nftables`, uses em-dash, and generic CTAs (`B4`: `"Download Native VPN"`, `"View Pro Pricing"`).
- **Round 2 Draft & Critique:** *"Stop WebRTC UDP Leaks Across Every App & Browser Tab"* / *"SWEEPR's ~723 KB Windows (WFP) and ~7.6 MB macOS WireGuard clients tunnel raw STUN/ICE UDP sockets at the OS driver layer—no browser extension gaps."* + `Get SWEEPR (~723 KB Win)` | `Compare Plans (£6.25/mo)`.
- **Round 3 Critique:** Remove em-dash, verify canonical footprint (`~723 KB Windows / ~7.6 MB macOS`), and keep action CTAs sharp.
- **A-Grade Final Iterated Rewrite:**
  > **Headline:** `Trap Raw WebRTC UDP Probes Inside Your WireGuard Tunnel`
  > **Subcopy:** `Proxy extensions leave browser C++ UDP sockets exposed. SWEEPR's ~723 KB Windows (WFP) and ~7.6 MB macOS clients route every STUN and ICE packet through encrypted WireGuard.`
  > **CTAs:** `Get SWEEPR (~723 KB Win)` | `Compare Annual Plans (£6.25/mo)`

### Item 3 — Chromium Policy Snippet & Friction Microcopy (`lines 180–190`)
- **Before (`website/guides/prevent-webrtc-ip-leak-chromium-firefox.html:180-190`):**
  > `...Unlike extension-only toggles that only apply inside a single profile, enterprise policies lock down every profile including Guest sessions:`
  > `reg add "HKLM\SOFTWARE\Policies\Google\Chrome" /v WebRtcIPHandlingPolicy /t REG_SZ /d "default_public_interface_only" /f`
  > `reg delete "HKLM\SOFTWARE\Policies\Google\Chrome\WebRtcLocalIpsAllowedUrls" /f`
  > `# Linux Chromium / Chrome policy JSON (/etc/opt/chrome/policies/managed/webrtc.json):`
  > `{ "WebRtcIPHandlingPolicy": "disable_non_proxied_udp", "WebRtcLocalIpsAllowedUrls": [] }`
- **Round 1 Critique:** Combines Windows `reg` and Linux JSON into one `<pre>` copy target (`Paradox of the Active User`), uses different policies (`default_public_interface_only` vs `disable_non_proxied_udp`) without warning about Meet/Discord breakage, and omits admin/restart microcopy (`B7`, `Error Prevention`).
- **Round 2 Draft & Critique:** Split into two `<pre>` blocks, align both to `default_public_interface_only` (with comment showing `disable_non_proxied_udp` for strict mode), and note Admin Command Prompt + browser restart.
- **Round 3 Critique:** Ensure clean, copy-ready syntax for both Windows and Linux.
- **A-Grade Final Iterated Rewrite:**
  > **Intro addition (`180`):** `Run the Windows block in an Administrator Command Prompt, then restart your browser (use default_public_interface_only to keep Google Meet/Discord working, or disable_non_proxied_udp for maximum lockdown):`
  > **Split into `<pre>` A (Windows) & `<pre>` B (Linux):** Align Linux JSON `"WebRtcIPHandlingPolicy": "default_public_interface_only"` (with comment noting `"disable_non_proxied_udp"` for strict mode) and wrap `reg delete` with `2>nul` or note `"ignore if key not yet created"`.

### Item 4 — Pricing CTA (`line 230`)
- **Before (`website/guides/prevent-webrtc-ip-leak-chromium-firefox.html:230`):**
  > `Pair browser hardening with SWEEPR VPN's kernel-level WireGuard client (covering 3 devices plus router from £6.25/mo on the £74.99/yr Annual Plan with a 14-day money-back guarantee); compare options on our pricing page.`
- **Round 1 Critique:** Semicolon-heavy (`>120ch` desktop line), generic `"our pricing page"` anchor (`B4`, `Information Scent`).
- **Round 2 Draft & Critique:** Simplify sentence structure and give a specific, benefit-driven pricing link.
- **Round 3 Critique:** Verify canonical specs (`3 devices + router`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee`).
- **A-Grade Final Iterated Rewrite:**
  > `Pair browser policies with SWEEPR VPN's OS-level WireGuard tunnel across 3 devices plus unlimited router setups—£6.25/mo on the £74.99/yr Annual Plan with a 14-day money-back guarantee. ` `<a href="/pricing">Compare Annual &amp; Trial Plans →</a>`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Any edits touching `<title>` (`6`), `<meta description>` (`7`), `H1` (`138`), `#direct-answer` (`141–147`, 50w), `#eeat-author-byline` (`139`), `speculationrules` (`293–327`), or `<aside data-journey-intent>` (`259–271`).
- `[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`25`) unconditionally listing `iOS` (pre-launch).
- `[TRIBUNAL_CANDIDATE: #203]` — Pruning 6 off-topic Smart-TV/Eduroam/Steam Deck links (`240, 241, 244, 246, 247, 251`) from the 16-link Related Technical Guides mesh (`240–255`).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** Inline or import `.copy-spring-btn`, `.sweepr-pre-wrap`, `.edge-scroll-mask`, and `#mobileInstallHelperSheet` CSS into `website/guides/prevent-webrtc-ip-leak-chromium-firefox.html` (`26–82`) to fix dual-SVG `<pre>` copy buttons (`170–190`) and static `#mobileInstallHelperSheet` (`nav.js:652`) on human UAs.
2. **[P1 | Effort: Low | Impact: High]** Wrap `<table>` (`194–229`) in `<div class="edge-scroll-mask">` and add `overflow-wrap: anywhere` on table `<code>` cells to tame the `495px` vs `350px` overflow at `390px` (`withoutMaskCount: 1`).
3. **[P1 | Effort: Low | Impact: High]** Split `<pre>` (`181–190`) into separate Windows Registry and Linux JSON `<pre>` blocks, align both to `default_public_interface_only` (documenting `disable_non_proxied_udp` as strict option), and add Admin prompt / browser restart microcopy.
4. **[P1 | Effort: Low | Impact: Med]** Add `article p, article li { max-width: 68ch; }` (`53`) to fix `9 / 12` desktop blocks `>75ch` (`max: 127ch`) and enlarge `<24px` links (`139, 145`) to `min-height: 44px`.
5. **[P1 | Effort: Low | Impact: Med]** Qualify `iOS` in `SoftwareApplication.operatingSystem` (`25`) `[TRIBUNAL_CANDIDATE: #220 / #240]`, remove `"telemetry blocklist guide"` from TechArticle JSON-LD (`94`), fix `nftables` scoping (`152`), and update `nav.js?v=e9ff01fc` (`292`) to `?v=91af9eb5`.
6. **[P2 | Effort: Low | Impact: Med]** Apply Phase 3B rewrites (`.lead` `140`, `.cta-strip` `151–156`, pricing anchor `230`) and prune off-topic links (`240, 241, 244, 246, 247, 251`) pending Tribunal `#203`.
