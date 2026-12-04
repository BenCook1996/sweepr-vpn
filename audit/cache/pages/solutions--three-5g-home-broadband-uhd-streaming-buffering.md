# Page Audit: `solutions--three-5g-home-broadband-uhd-streaming-buffering`

## 1. Header Metadata
- **Slug:** `solutions--three-5g-home-broadband-uhd-streaming-buffering`
- **URL Route:** `/solutions/three-5g-home-broadband-uhd-streaming-buffering`
- **File Path:** `website/solutions/three-5g-home-broadband-uhd-streaming-buffering.html` (`272` lines, `22,866` bytes)
- **Category:** `landing-seo` (`/solutions/*` ISP / 5G Streaming Buffering pSEO spoke)
- **Template Architecture:** Self-contained `#070b14` inline stylesheet (`inline-dark` spoke) lacking `style.css`, `tailwind.min.css`, and `pricing-config.js`, paired with out-of-date `nav.js?v=e9ff01fc` (`91af9eb5` on disk).
- **Overall Grade:** **C-** (*Functional but Generic / Compliance & Hardware Friction* — accurate `ZTE MC888` + `MTU 1380` + SNI encryption mechanism, **but** carries `AGENTS.md` Principle 2 `"IPTV drops"` ad-review risk (`lines 7, 13, 21`), links to P2-1 held `/setup/apple-tv-tvos-17-wireguard` (`line 198`), shows `21.84%` 5-gram overlap with `o2`, omits plain-English clarity that `ZTE MC888 / Huawei CPE Pro 2` lack native WireGuard, cites unverified `4–8 Mbps` stats (`line 168`), and suffers `inline-dark` `<pre>` dual-SVG + `#mobileInstallHelperSheet` + `/download` nav bugs)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C-**
  - **Pillar B (Content Quality & UX Writing):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C-**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - `1440×900` — `HTTP 200` | scrollWidth `1425px` (`-15px` X-delta) | `77px` sticky header (`0px` overlap) | `3/6` prose containers past `75ch` (`122ch` max / `97ch` med) | `5.7:1` contrast floor (`0` fails) | `7/28` non-prose controls `<44px` (`2 <24px`) | unmasked `978/980px` table (`withoutMaskCount: 1`).
  - `768×1024` — `HTTP 200` | scrollWidth `753px` (`-15px` delta) | wrapped header `160.6px` (`0px` overlap) | `2/6` blocks past `75ch` (`92ch` max / `72ch` med) | `5.7:1` floor | `7/28` controls `<44px` (`2 <24px`) | `711/713px` table (`withoutMaskCount: 1`).
  - `390×844` — `HTTP 200` | scrollWidth `390px` (`0px` overflow) | `77px` bar (`0px` overlap) | prose `40ch` max (`37ch` med) | `3/24` targets `<44px` with `2 <24px` (`#eeat-author-byline` `277×22px`, `#direct-answer` link `284×18px`) | `348/350px` table (`overflowsParent: false`, `withoutMaskCount: 1`).
  - **Real-UA Script Regressions:** Chrome without `webdriver` (`nav.js:173-199`) paints unstyled `39×39px` twin-SVG triggers (`.icon-copy` plus `.icon-check`) underneath the `ZTE MC888` `ping`/`curl` (`160–163`) and `1380`-MTU (`171–180`) boxes; mobile UAs leave `#mobileInstallHelperSheet` (`nav.js:652`) in static footer flow, and `#mobileNavDrawer` persists across resizes (`nav.js:530`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **H1 (`line 139`) & `.cta-strip` (`lines 182–190`):** `"Eliminate Three 5G Home Broadband UK 4K UHD Streaming Buffering & CDN Throttling"` and `"Stabilize Three 5G Home Speeds"` (`187`) read like generic VPN SEO copy; only `ZTE MC888`, `AS206067`, `lon01.wg.sweeprvpn.com`, and `~723 KB` in nav differentiate SWEEPR.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Names `AS206067`, `ZTE MC888 / Huawei CPE Pro 2` (`151`), `464XLAT`, `HTTPS SNI`, `MTU = 1380`, `20s` keepalive, `10.64.0.1` DNS, and `GL.iNet` DMZ bridge option (`168, 188`).
  - **Gaps:** Zero real Three UK 5G throughput/jitter trace before vs. after WireGuard (`protected-registry.json:2585` Pending Capture); zero explanation of how `ZTE MC888` DMZ/Bridge actually connects to a `GL.iNet` router (`168` says `"Hub DMZ + GL.iNet bridgeable -> One-click WireGuard config"`, hiding the extra router hardware needed for Smart TVs!).
- **Mechanism Over Adjectives:** Solid SNI / token-bucket / 464XLAT explanation (`lines 144, 157`), slightly overstated by `"One-click WireGuard config"` (`168`) for a multi-router DMZ setup and `"Eliminate ... Buffering"` (`139`)—a VPN cannot eliminate 5G radio mast RF congestion itself, only carrier SNI throttling and MTU fragmentation!
- **Opinionated POV:** Useful angle on evening `18:00–23:30` SNI throttling (`157`), **but** misses the practical distinction between *"laptop/Android/TV box running SWEEPR directly"* vs. *"living-room Smart TV needing a downstream GL.iNet router"*.
- **AI Clichés Detected:** `0` em-dashes, `0` banned hype buzzwords (`seamless`/`elevate`), `rounded-full` pill (`138`), generic `.grid-3` (`150–153`). Note **`21.84%` intra-cluster 5-gram overlap** with `solutions--o2-uk-mobile-tethering-uhd-streaming-buffering` (`15.29%` with `ee`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **`AGENTS.md` Principle 2 Ad-Policy Risk (`lines 7, 13, 21`):** `<meta description>`, `og:description`, and `twitter:description` mention **`& IPTV drops`**. Paid ad reviewers (Google/Reddit/Meta) routinely flag `"IPTV"` alongside VPNs under *"Circumventing Systems"* / copyright piracy policy (`AGENTS.md` Principle 2).
  - **P2-1 Held Cross-Link (`line 198`):** Links to `/setup/apple-tv-tvos-17-wireguard` (`[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]`).
  - **Unverified `P3-3` Stat (`line 168`):** Claims `"Throttled 4–8 Mbps dips"` -> `"Full clean sector capacity"` without real Three UK 5G capture.
  - **`iOS` Pre-Launch & Legacy `.exe` (`line 25`):** Lists `iOS` unconditionally (`#220/#240`) and `https://sweeprvpn.com/SWEEPRVPN.exe`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Pass** | `#direct-answer` (`142–148`, 49w) front-loads `ZTE MC888`, `MTU 1380`, `20s keepalive`, `HTTPS SNI`, and `10.64.0.1` cleanly. |
| **B2. Scannability** | **Needs Work** | `3 / 6` prose blocks at `1440px` exceed `75ch` (`max: 122ch`, `median: 97ch`). Section 1 (`157–158`) and `.cta-strip` (`184`) are unbulleted prose blocks. |
| **B3. Plain Everyday Language** | **Needs Work** | `HTTPS SNI negotiation`, `token-bucket rate smoothing` (`157`), `464XLAT frame splits` (`144`), and `Hub DMZ + GL.iNet bridgeable` (`168`) lack plain-English explanations for ordinary Three 5G home broadband renters. |
| **B4. Action-Oriented Labels** | **Needs Work** | `Stabilize Three 5G Home Speeds` (`187` -> `/download`) overpromises on RF mast congestion; `GL.iNet Bridge Setup` (`188`) is noun-only. |
| **B5. User Outcomes Over Features** | **Pass** | Keeps focus on stopping evening 4K UHD buffering on living-room TVs and renters' home setups (`141, 158`). |
| **B6. Progressive Disclosure** | **Needs Work** | Mixes desktop app, travel router, and Smart TV setups without clearly splitting: *"Watching on laptop/PC? Download app. Watching on Smart TV? Bridge a GL.iNet router."* |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Fails to clarify that **`ZTE MC888` and `Huawei CPE Pro 2` stock firmware cannot install WireGuard** (`151`), so Smart TVs need a `GL.iNet` router (`188`) or Android TV / Nvidia Shield app; gives **Linux-only** `ping -M do -s 1352` (`162`) without Windows (`-f -l`) or macOS (`-D -s`) flags. |
| **B8. Consistent Voice / Tone** | **Needs Work** | Clean technical voice, slightly undermined by `"IPTV drops"` (`7, 13, 21`) and `"One-click WireGuard config"` oversimplification (`168`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Zero `"you/your"` in `.lead` (`141`), `#direct-answer` (`144`), and Section 1 (`157–158`) until `aside` (`207`) / `.cta-strip`. |
| **B10. Eliminate Redundancy** | **Needs Work** | High `21.84%` 5-gram overlap with `o2`; repeats `MTU 1380` 6 times (`7, 144, 152, 161, 171, 174, 207`); nav `Free 30s Wi-Fi Scanner` (`106`) links to `/download` just like `110` and `187`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Ad-Policy Risk, `P3-3` Clutter & Held Link:**
  - Metadata triplets (`7, 13, 21`) advertise `"& IPTV drops"`, triggering paid-media review risks (`AGENTS.md` Principle 2), while the comparison grid (`168`) fabricates `"Throttled 4–8 Mbps dips"` (`P3-3`).
  - Related guide list (`198`) points directly at P2-1 held `/setup/apple-tv-tvos-17-wireguard`.
- **Desktop Line Length & Real-UA `nav.js` Glitches:**
  - Desktop prose expands to `122ch` peak (`97ch` median across `3/6` wide containers); `768px` nav stacks to `160.6px`.
  - Under live Chrome (`nav.js:173-199`), `39×39px` twin-SVG copy buttons render awkwardly under `ZTE MC888` `ping`/`curl` (`160–163`) and `1380` `.conf` (`171–180`) snippets; mobile UAs drop `#mobileInstallHelperSheet` (`652`) statically beneath `<footer>`.
  - Mobile `390px` misses `24px` height on `140` (`22px`) and `146` (`18px`), omits `.edge-scroll-mask` on `166` (`348/350px`), and keeps `rounded-full` badge (`138`), empty gaps (`192–193`), stray pipe (`231`), and incomplete footer (`217–234`).

### What to Delete / Cut (Exact Line Ranges)
- **Purge `"& IPTV drops"` across `<meta>`, `og:description`, and `twitter:description` (`lines 7, 13, 21`)** — swap for `"SNI video shaping"` to comply with `AGENTS.md` Principle 2.
- **Strip unverified `"Throttled 4–8 Mbps dips"` benchmark (`line 168`)** lacking real `AS206067` captures (`P3-3`).
- **Replace `/download` destination on `"Free 30s Wi-Fi Scanner"` (`line 106`)** with `/tools/whats-on-my-wifi`, and delete orphan `|` (`line 231`).
- **Swap out held P2-1 link `/setup/apple-tv-tvos-17-wireguard` (`line 198`)** toward `/setup/nvidia-shield-tv-pro-wireguard` or `/setup/gl-inet-travel-router`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Over-wide `122ch` paragraphs (`1440px`), broken `ping`/`curl` copy triggers (`160, 171`), and white drawer (`119`) break 5G landing-page craft. |
| | 2. Common Region | **Pass** | Clear dark card borders wrap `#direct-answer` (`142`), `AS206067` analysis (`157`), `.cta-strip` (`182`), and `<aside>` (`202`). |
| | 3. Proximity | **Needs Work** | Small mobile controls at `140` (`22px`) and `146` (`18px`) plus tight `220–232` footer rows crowd touch areas. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Forty-word pricing paragraph (`184`) squashes four plans, `+£14.99/yr` add-on, and 14-day refund into one dense string. |
| | 5. Similarity | **Needs Work** | Four-tier `.cta-strip` copy (`184`) clashes with `<aside>` intro button (`211`), while `#070b14` diverges from light Tailwind pages. |
| | 6. Uniform Connectedness | **Pass** | `Three UK 5G Hub Evening Flow Profile` table cells (`165–169`) and `#direct-answer` rule (`145`) visually link streaming metrics. |
| | 7. Von Restorff Effect | **Needs Work** | Competing emerald `.btn` buttons (`110`, `187` `"Stabilize Three 5G Home Speeds"`, `210` `"Test Three 5G Hub"`) flatten primary CTA focus. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | Header (`106–110`), `4` cross-links (`O2`, `EE`, `Apple TV`, `Roku/Vizio`, `196–199`), `.cta-strip` (`187–188`), `<aside>` (`210–211`), and `12` footer anchors crowd choices. |
| | 9. Chunking | **Needs Work** | `122ch` peak / `97ch` median `<p>` blocks (`1440px`) span well past readable `75ch` chunks. |
| | 10. Cognitive Bias (Trust/Honesty) | **Needs Work** | Overpromising `"Eliminate ... Buffering"` (`139`), `"One-click WireGuard config"` (`168`), and unsourced `4–8 Mbps` (`168`) ignores 5G cell-tower contention. |
| | 11. Cognitive Load | **Needs Work** | Dense `SNI`, `token-bucket`, `464XLAT`, `Hub DMZ`, and `ping -M do` jargon overwhelms non-technical 5G renters. |
| | 12. Flow | **Needs Work** | Smart-TV viewers clicking `"download"` (`187`) hit a dead end once they discover `ZTE MC888` requires a downstream `GL.iNet` router (`188`) or Android TV client. |
| | 13. Goal-Gradient Effect | **Pass** | Moves cleanly from `AS206067` probe (`160`) -> flow table (`165`) -> `1380` `.conf` (`171`) -> bitrate check (`210`). |
| | 14. Hick's Law | **Needs Work** | Three adjacent primary paths—`Stabilize Three 5G Home Speeds` (`187`), `GL.iNet Bridge Setup` (`188`), and `Test Three 5G Hub` (`210`)—split intent. |
| | 15. Mental Model | **Needs Work** | Hides the `ZTE MC888` lack of native WireGuard (`168`), sending renters hunting inside Three's hub admin panel for a VPN setting that isn't there. |
| | 16. Miller's Law | **Needs Work** | Five pricing figures in `184`, four manual links (`196–199`), and `12` footer links (`220–232`) exceed 7-item working limits. |
| | 17. Peak-End Rule | **Pass** | Finishes cleanly on `Test Three 5G Hub →` paired with `Start £1.99 1st Month` (`210–211`). |
| | 18. Selective Attention | **Pass** | Top `#direct-answer` summary (`142–148`) captures eye-tracking focus immediately above the fold. |
| | 19. Serial Position Effect | **Pass** | Opens on `1380` MTU + SNI concealment (`144`) and closes with low-barrier `£1.99` intro trial (`211`). |
| | 20. Working Memory | **Needs Work** | Expects renters to calculate `1352 + 28 = 1380` mentally from `ping -M do -s 1352` (`162`). |
| | 21. Zeigarnik Effect | **Pass** | Pinpointing `18:00–23:30` evening SNI rate-limiting (`157`) creates strong motivation to run `/tools/isp-throttling-test` (`210`). |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static `22.9 KB` file size plus `speculationrules` (`236–270`) ensures rapid page transitions. |
| | 23. Fitts's Law | **Fail** | `#eeat-author-byline` (`277×22px`) and `#direct-answer` (`284×18px`) fail `24px` mobile floors, `7` controls sit `<44px` on tablet/desktop, and copy triggers stack dual SVGs. |
| | 24. Jakob's Law | **Needs Work** | `Free 30s Wi-Fi Scanner` (`106`) redirects unexpectedly to `/download`, while `768px` header stacks to `160.6px`. |
| | 25. Occam's Razor | **Needs Work** | Repeats full tier breakdown (`184`) above `<aside>` trial button (`211`) and duplicates `/download` on `106`, `110`, and `187`. |
| | 26. Paradox of the Active User | **Needs Work** | Windows users pasting `ping -M do -s 1352` (`162`) into cmd hit parameter errors (`-f -l 1352` required). |
| | 27. Pareto Principle | **Pass** | Targets `MTU = 1380`, `20s` keepalive, and SNI shielding as the essential 5G streaming fixes. |
| | 28. Parkinson's Law | **Pass** | Focused `272`-line structure keeps setup concise. |
| | 29. Postel's Law | **Needs Work** | Fails to support Windows/macOS `ping` flags (`162`) or dynamic currency localization (`pricing-config.js` absent). |
| | 30. Tesler's Law | **Needs Work** | Leaves renters to unravel `ZTE MC888` DMZ + `GL.iNet` bridging complexity without an upfront laptop-vs-TV split. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `Start £1.99 1st Month` (`211`) omits the `£12.49/mo` renewal rate, and `Free 30s Wi-Fi Scanner` (`106` -> `/download`) mis-scents. |
| | 32. Visibility of System Status | **Fail** | Unstyled `39×39px` copy triggers (`160, 171`) render `.icon-copy` and `.icon-check` together in real Chrome (`nav.js:173-199`). |
| | 33. Error Prevention | **Needs Work** | Omits warnings that `ZTE MC888 / Huawei CPE Pro 2` lack native WireGuard and that `£1.99` (`211`) auto-renews at `£12.49/mo`; stale `nav.js?v=e9ff01fc`. |
| | 34. Fogg Behavior Model | **Needs Work** | UHD buffering creates strong motivation, **yet** uncertainty over PC app vs. `GL.iNet` router dampens ability to act. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 1 (5G UHD buffering discovery) routes smoothly to Stage 2 (`/tools/isp-throttling-test` `210` or `/order?plan=monthly&offer=intro` `211`), though `<aside>` (`211`) must disclose `£12.49/mo` renewal beside `£1.99`.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast via `/tools/isp-throttling-test` (`146, 210`) and `~723 KB` desktop install on laptops, slower for living-room Smart TVs needing a `GL.iNet` DMZ bridge or Android TV app.
  2. **Self-Serve to Support Handoffs:** Cross-links `/setup/gl-inet-travel-router` (`188`) and footer `/support` (`229`), while needing a P2-1 swap on `apple-tv` (`198`).
  3. **Lifecycle Messaging Alignment:** Hardcodes UK GBP rates (`£1.99 / £74.99`) without `pricing-config.js` (`data-price`), fitting UK Three 5G buyers cleanly except dynamic currency overrides won't run.
  4. **Involuntary Churn Prevention:** Acquisition spoke (N/A directly), yet disclosing `renews at £12.49/mo, 1-click cancel` at `211` prevents first-renewal chargebacks.
- **Responsive Telemetry (`1440 / 768 / 390`):** Zero horizontal overflow; `768px` header stacks (`160.6px`); desktop prose hits `122ch` max (`97ch` med); `390px` carries `2 <24px` links (`140, 146`) and an unmasked `348/350px` table (`166`).
- **Privacy & Legal Irony Check:** GA4 (`90–96`) disclosed in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`98, 218`) canonical; footer (`217–234`) skips `/terms` and `/warrant-canary`.
- **OS & Smart-TV Edge States:** `SoftwareApplication` (`25`) names pre-launch `iOS` (`#220/#240`) and `/SWEEPRVPN.exe`; living-room Smart TV vs. `ZTE MC888` DMZ topology requires clear OS branching.
- **Technical SEO, CWV & Accessibility:** `<title>` (`55c <=60`), `<meta>` (`157c <=160`), `#direct-answer` (`49w`), `og-solutions.png`, `speculationrules` (`236–270`), zero `FAQPage`/`HowTo`, zero heading skips; **Ad-Policy Risk** (`"IPTV drops"` on `7, 13, 21`); **outdated** `nav.js?v=e9ff01fc` (`91af9eb5`); **WCAG 2.2 AA Fail** on SC 2.5.8 (`22px`/`18px` at `390px`) and broken `<pre>` copy icons.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Meta Description & H1 Compliance + Accuracy (`website/solutions/three-5g-home-broadband-uhd-streaming-buffering.html:7, 139`)
- **Before (`lines 7, 139`):**
  > `Meta`: `Eliminate Three 5G Home Broadband (AS206067) evening 4K streaming buffering, CGNAT throttling & IPTV drops with calibrated 1380 MTU 10Gbps WireGuard routing.` (157 chars)
  > `H1`: `Eliminate Three 5G Home Broadband UK 4K UHD Streaming Buffering & CDN Throttling` (80 chars)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove `"& IPTV drops"` (`AGENTS.md` Principle 2 risk) and soften `"Eliminate"` to `"Stop Evening 4K Buffering"` (VPNs stop SNI throttling/fragmentation, not RF tower congestion).
  - *Round 2 (Critique — Pillar A + SEO/CRO):* Keep `meta <= 160` chars (`148c`), target `AS206067` + `ZTE MC888` + `MTU 1380`, and ensure distinct phrasing from `o2` (`21.84%` overlap).
  - *Round 3 (Refine — Critic Sign-off):* Approved — compliant, realistic, and concise.
- **A-grade Final Iterated Rewrite:**
  > `Meta` (148 chars): `Stop Three 5G Home Broadband (AS206067) evening 4K buffering and SNI video shaping on ZTE MC888 hubs using calibrated 1380 MTU WireGuard encryption.`
  > `H1` (63 chars): `Stop Three 5G Home Broadband Evening 4K Buffering & SNI Shaping`

### Item 2: `#direct-answer` GEO Block (`website/solutions/three-5g-home-broadband-uhd-streaming-buffering.html:144`)
- **Before (`line 144`, 49 words):**
  > `Encapsulating Three 5G Hub ZTE MC888 traffic inside SWEEPR VPN (lon01.wg.sweeprvpn.com, MTU 1380, 20s keepalive) hides HTTPS SNI headers from carrier video rate-limiters during busy evenings. Avoiding 464XLAT frame splits and routing encrypted DNS through 10.64.0.1 restores smooth 4K streaming playback across three simultaneous connected devices and travel routers.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Clarify that ZTE MC888 / Huawei CPE Pro 2 lack native WireGuard (install on PC/Android TV or bridge a GL.iNet router) while keeping `lon01.wg.sweeprvpn.com`, `MTU 1380`, `20s`, `10.64.0.1`, and `3` devices.
  - *Round 2 (Critique — Pillar B1/B3 + CI Gate):* Reduce word count inside `[40, 60]` words and differentiate syntax from `o2`.
  - *Round 3 (Refine — Critic Sign-off):* Verified at **45 words** (`40–60`w CI compliant). Approved.
- **A-grade Final Iterated Rewrite (45 words):**
  > `Three's ZTE MC888 and Huawei hubs lack native WireGuard, so run SWEEPR on your PC, Android TV, or a bridged GL.iNet router via lon01.wg.sweeprvpn.com (MTU 1380, 20s keepalive, 10.64.0.1 DNS). Encrypting HTTPS SNI hides video streams from carrier shaping across three devices and home routers.`

### Item 3: Hardware Friction, CLI & Unverified Table Row (`website/solutions/three-5g-home-broadband-uhd-streaming-buffering.html:162-163, 168`)
- **Before (`lines 162–163, 168`):**
  > `<pre>`: `ping -M do -s 1352 lon01.wg.sweeprvpn.com` / `curl -sI https://speed.cloudflare.com/__down?bytes=10000000`
  > `Table (168)`: `Evening CDN Single-Stream Pace | Throttled 4–8 Mbps dips | Full clean sector capacity` and `Whole-Home Router Support | Hub DMZ + GL.iNet bridgeable | One-click WireGuard config`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add Windows/macOS `ping` flags, cut unverified `4–8 Mbps` (`P3-3`), and replace `"One-click WireGuard config"` with honest PC-app vs. GL.iNet-DMZ guidance.
  - *Round 2 (Critique — Pillar A + B3/B7):* Note that `-sI` (`HEAD`) on Cloudflare `__down` doesn't actually measure sustained single-stream throughput (`-o /dev/null -w "%{speed_download}\n"` does!). Fix the diagnostic command too.
  - *Round 3 (Refine — Critic Sign-off):* Approved — technically accurate and multi-OS.
- **A-grade Final Iterated Rewrite:**
  > *Pre-code microcopy:* `Three's ZTE MC888 and Huawei CPE Pro 2 cannot install WireGuard directly. Run SWEEPR on your Windows/macOS/Android device, or place the hub in Bridge/DMZ mode ahead of a GL.iNet router for Smart TVs.`
  > `# Check 1380-byte 464XLAT path limit (1352 + 28B header = 1380)`
  > `# Windows: ping -n 5 -f -l 1352 lon01.wg.sweeprvpn.com`
  > `# macOS:   ping -c 5 -D -s 1352 lon01.wg.sweeprvpn.com`
  > `# Linux:   ping -c 5 -M do -s 1352 lon01.wg.sweeprvpn.com`
  > `Table Row 1`: `Evening Video CDN Shaping` | `Visible SNI throttled per stream` | `Encrypted SNI at clean mast capacity`
  > `Table Row 3`: `Living-Room Smart TV Setup` | `No WireGuard UI on ZTE/Huawei hub` | `Android TV app or GL.iNet router in DMZ`

### Item 4: `.cta-strip` & `<aside>` Renewal Transparency (`website/solutions/three-5g-home-broadband-uhd-streaming-buffering.html:184, 211`)
- **Before (`lines 184, 211`):**
  > `line 184`: `First-month trial starts at £1.99 (£12.49 standard), semi-annual runs £48.99 (35% lower), and annual coverage saves half at £74.99/yr alongside an optional +£14.99/yr Smart-TV ACR & Wi-Fi Scanner shield across 3 devices under a 14-day refund commitment.`
  > `line 211`: `Start £1.99 1st Month`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Disclose `renews at £12.49/mo, 1-click cancel` on the `£1.99` intro offer and lead with the `£74.99/yr` anchor (`£6.25/mo eq`).
  - *Round 2 (Critique — Pillar B4/B7/B10):* Trim dense sentence structure and clarify that Smart-TV ACR Shield (`+£14.99/yr`) pairs well when running SWEEPR on a GL.iNet router.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `line 184`: `Lock £74.99/yr (£6.25/mo, 50% off with 0% renewal hikes) or test Month 1 for £1.99 (renews at £12.49/mo, cancel in 1 click). Covers 3 devices plus a GL.iNet router with a 14-day refund guarantee. Add Smart-TV ACR Shield & Wi-Fi Radar for +£14.99/yr.`
  > `line 211`: `Try Month 1 (£1.99 → £12.49/mo)`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `line 25` SoftwareApplication Array:** Exposes unreleased `iOS` client string and points toward `/SWEEPRVPN.exe`.
- **`[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — Unverified `4–8 Mbps` Table Stat (`line 168`):** Breaches `protected-registry.json:2585` prohibition on unsourced throughput claims.
- **`[TRIBUNAL_CANDIDATE: #203]` — P2-1 Held Destination (`line 198`):** Replacing `/setup/apple-tv-tvos-17-wireguard` touches `#203` cross-link routing.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`:** Updated `meta` (`7`), `H1` (`139`), and `#direct-answer` (`144`) hold `<=160c`, `45w` (`40–60w`), and `<30%` overlap (`21.84%` vs `o2` lowered).

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** **Strip `"& IPTV drops"` from `<meta>`, `og:description`, and `twitter:description` (`lines 7, 13, 21`).** Eliminates paid-ad *"Circumventing Systems"* review risk (`AGENTS.md` Principle 2).
2. **[P1 | Effort: Low | Impact: High]** **Fix `ZTE MC888 / Huawei CPE Pro 2` no-WireGuard topology (`151, 168`), repair `curl -sI` + add Windows/macOS `ping` flags (`162–163`), wrap `166` in `.edge-scroll-mask`, and drop `4–8 Mbps` (`168`).**
3. **[P1 | Effort: Low | Impact: High]** **Fix `.sweepr-pre-copy` dual-SVG render & `#mobileInstallHelperSheet` footer drop (`lines 26–82, 235` via `nav.js:173-199, 652`), bumping `nav.js?v=91af9eb5`.**
4. **[P1 | Effort: Low | Impact: Med]** **Redirect `"Free 30s Wi-Fi Scanner"` (`106`) to `/tools/whats-on-my-wifi`, add `/terms` + `/warrant-canary` (`217–234`), remove pipe (`231`), and expand `140`/`146` mobile targets `>=24×24px`.**
5. **[P2 | Effort: Low | Impact: Med]** **Replace P2-1 `/setup/apple-tv-tvos-17-wireguard` (`198`) post-gate (`[TRIBUNAL_CANDIDATE: #203]`), qualify `iOS` (`25`), prevent `768px` header wrap (`160.6px`), and clamp desktop `<p>` at `68ch`.**
