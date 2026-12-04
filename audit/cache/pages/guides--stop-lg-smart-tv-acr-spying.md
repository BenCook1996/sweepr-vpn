# Page Audit: `guides--stop-lg-smart-tv-acr-spying`

## 1. Header Metadata
- **Slug:** `guides--stop-lg-smart-tv-acr-spying`
- **URL Route:** `/guides/stop-lg-smart-tv-acr-spying`
- **File Path:** `website/guides/stop-lg-smart-tv-acr-spying.html` (`450` lines)
- **Category:** `landing-seo` (`/guides/*` Smart-TV ACR privacy pSEO spoke)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, warm mineral paper, `tailwind.min.css?v=fbbf784c` matching disk, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`)
- **Overall Grade:** **C-** (*Functional with Critical Factual/Technical Bugs* — features authentic LG webOS 22–25 menu paths and runnable `dnsmasq` rules, **but** suffers a domain typo `ibis.lgappstv.com` inside `<aside>` (`line 385`), a cross-artifact truth conflict claiming `ngfts.lge.com` is `"Safelisted"` (`lines 251–252, 302`) while `website/smart-tv-acr-blocklist.txt:32` actively sinkholes `0.0.0.0 ngfts.lge.com`, literal markdown backticks at `line 189`, fixed `.glass-nav` `9–29px` overlap, unmasked `390px` table overflow, `124ch` desktop prose lines, and `11` `<24×24px` tap targets)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C+**
  - **Pillar B (Content Quality & UX Writing):** **C**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C-**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C-**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15`, **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`** (`firstMainChildTop: 64px`), `11 / 13` prose blocks `>75ch` (`max: 124ch`, `median: 80ch`), `minContrast` (`0` real failures), `12 / 31` non-prose targets `<44px` (`11 <24px`), table `846px` vs `846px`.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`** (`top: 64px`), `9 / 13` prose blocks `>75ch` (`max: 92ch`, `median: 78ch`), `12 / 31` targets `<44px` (`11 <24px`), table `703px` vs `703px`.
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`** (`top: 48px`), prose `max: 42ch` (`median: 35ch`), `12 / 28` non-prose targets `<44px` (`11 <24px`), `1 / 1` table (`lines 224–256`) overflows parent without `.edge-scroll-mask` (`428px` vs `340px`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Lines 204–207 & 263–283:** Genuinely specific to LG webOS (`Live Plus`, `Magic Remote`, `C2/C3/C4/G4 OLED and QNED`, `ibs.lgappstv.com`, `cdpbeacon.lgtvcommon.com`, `homeprv.lgtvcommon.com`, `nudge.lgtvcommon.com`, `lgad.cjpowercast.com`). Fails Competitor Swap Test only on generic framing elements (`Smart-TV Privacy Guide` badge `183`, `Start Annual Shield Plan ->` `323`, `LG webOS 22–25 Audited` ribbon `202` without linking an actual audit capture).
- **Proof of Work Artifacts & Gaps:**
  - **Present (Strong):** Exact LG Magic Remote path (`General -> System -> Additional Settings -> Live Plus` & `Home Settings` & `Support -> Privacy & Terms -> User Agreements`, `lines 265–267`) plus a copy-ready `/etc/dnsmasq.d/lg-acr.conf` blocklist (`lines 275–282`) and `text-emerald-300` contrast-safe styling.
  - **Gaps:**
    1. Claims `LG webOS 22–25 Audited` (`202`) without a real Pi-hole/router DNS query log capture proving `cdpbeacon.lgtvcommon.com` still fires after toggling *Live Plus* off.
    2. Never links directly to SWEEPR's public verifiable blocklist artifact (`/smart-tv-acr-blocklist.txt`)—which ironically exposes a major truth mismatch below!
    3. Banner mentions `~723 KB Win / ~7.6 MB Mac` (`329`) without SHA-256 or Authenticode proof.
- **Mechanism Over Adjectives:** Strong explanation of *why* UI opt-outs fail (OTA firmware updates re-prompt *Terms & Conditions* where `Agree All` silently re-enables *Live Plus*, `line 287`; launcher firmware polls `cdpbeacon.lgtvcommon.com` even with *Live Plus* off, `line 273`).
- **Opinionated POV:** Clear thesis: TV menu toggles are temporary hygiene; only router-level DNS sinkholing survives webOS OTA resets (`line 287`).
- **AI Clichés Detected:** Literal markdown backticks `` (`lgtvcommon.com`, `ad.lgappstv.com`) `` leaked inside `<p>` (`line 189`); generic `LG webOS 22–25 Audited` card badge (`202`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **CRITICAL Domain Typo (`line 385` inside `<aside>`):** Misspells `ibs.lgappstv.com` as **`ibis.lgappstv.com`** (`Inspect lgtvcommon.com and ibis.lgappstv.com telemetry endpoints directly`)! Every other reference (`lines 8, 193, 206, 236, 273, 276, 302, 315`) spells it `ibs.lgappstv.com`.
  - **CRITICAL Cross-Artifact Blocklist Conflict (`lines 250–253, 302` vs `website/smart-tv-acr-blocklist.txt:32-33`):** The table (`lines 250–252`) and FAQ (`line 302`) explicitly state **`ngfts.lge.com`** is **`Safelisted — 4K HDR playback & app updates stay intact`** and tell users to *"keep `snu.lge.com` and `ngfts.lge.com` accessible"*. **However, `website/smart-tv-acr-blocklist.txt` lines `32–33` actively block `0.0.0.0 ngfts.lge.com` and `0.0.0.0 aic-ngfts.lge.com`!** Either `smart-tv-acr-blocklist.txt` breaks LG Content Store app updates/icons (`ngfts.lge.com`), or this guide's `"Safelisted"` claim contradicts SWEEPR's own shipped blocklist!
  - **Line 288 Hardcoded Pricing & No Add-on Clarification:** Hardcodes `(£74.99/yr Annual Plan — £6.25/mo ... +£14.99/yr)` without `<span data-price="...">` tags (desyncing when currency selector changes), while `lines 214, 315` say `Activate Smart-TV Shield (£6.25/mo)` / `from £6.25/mo` without mentioning the `+£14.99/yr` add-on price!
  - **Line 33 (`SoftwareApplication.operatingSystem`):** Unconditionally lists `iOS` and `Linux` (`#220`/`#240` pre-launch conflict).
  - **Line 2 (`<html lang="en">`) vs Line 18 (`og:locale="en_GB"`):** Locale mismatch.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`191–197`, 49w) summarizes the menu path + `10.64.0.1` sinkhole immediately, **but** the Quick Verdict card (`200–217`) immediately repeats the exact same two points (`Live Plus` off + sinkhole `cdpbeacon.lgtvcommon.com` & `ibs.lgappstv.com` at `10.64.0.1`) before Section 1 (`262`) even starts. |
| **B2. Scannability** | **Needs Work** | Section 1 (`264–268`) uses a clean 3-item `<ol>`, **but** `11 / 13` prose blocks at `1440px` exceed `75ch` (`max: 124ch`, `med: 80ch`), and `line 189` renders literal backticks. |
| **B3. Plain Everyday Language** | **Needs Work** | Uses `frame-hash ACR sampling` (`206`), `sinkhole` (`193, 206, 274`), `OTA firmware resets` (`286`), and `HDMI pixel fingerprinting` (`298`) without a quick 1-line explanation of *what* ACR actually sends (audio/visual screen fingerprints to match ads to what's on your HDMI cable). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Start Annual Shield Plan ->` (`323`) and `Activate Smart-TV Shield (£6.25/mo) ->` (`214`) sound like Smart-TV Shield is standalone at `£6.25/mo`, whereas `Scan LG TV on LAN (~723 KB Win)` (`210`) and `Check LG ACR Domains ->` (`388`) are clear and specific. |
| **B5. User Outcomes Over Features** | **Pass** | H1 (`How to Stop LG webOS Smart TVs From Taking Screenshots of What You Watch`) and Section 3 (`Stopping webOS OTA Firmware Resets Permanently`) directly address user outcomes (no ads/spying, 4K Dolby Vision intact). |
| **B6. Progressive Disclosure** | **Pass** | Orders cleanly from immediate TV remote steps (`262–268`) -> persistent router `dnsmasq` rules (`272–283`) -> OTA reset protection (`286–289`) -> FAQs (`293–309`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | Line `275` (`# /etc/dnsmasq.d/lg-acr.conf`) provides zero hint on how non-CLI users actually run `dnsmasq` or apply `/tools/smart-tv-tracking-check` without SSHing into a router; `lines 214, 323` omit `+£14.99/yr` add-on pricing and `14-day refund` next to `/order`. |
| **B8. Consistent Voice / Tone** | **Needs Work** | Sharp engineering tone undermined by literal markdown backticks `` `lgtvcommon.com` `` (`189`) and `ibis.lgappstv.com` typo (`385`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Hero (`186, 189`), Verdict (`206`), and FAQ (`298, 302`) lean heavily on third-person descriptions (`"Turning off Live Plus inside LG's TV menus"`, `"LG bundles revised User Agreements"`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `cdpbeacon.lgtvcommon.com` + `ibs.lgappstv.com` + `10.64.0.1` + `"Live Plus"` 5 times across `#direct-answer` (`193`), Verdict (`206`), Table (`235–243`), Section 2 (`272–282`), and FAQ (`297–298`); Related Guides (`349–353`) injects an unrelated TalkTalk ISP card. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Fixed `.glass-nav` Overlap (`9px` / `13px` / `29px`):**
  - `style.css:119` (`position: fixed`) clips `<article>` (`main` `py-12` at `line 178`) by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **Markup, Typo & Visual Polish Issues:**
  - **Literal Backticks (`line 189`):** `` (`lgtvcommon.com`, `ad.lgappstv.com`) `` rendered as plain text instead of `<code>` elements.
  - **Domain Typo (`line 385`):** `ibis.lgappstv.com` instead of `ibs.lgappstv.com`.
  - **Inconsistent Related-Cards Template (`lines 339–373`):** First 3 cards (`339–353`) have mixed-case labels + subtitles (`Samsung Guide`, `Shield Pro Guide`, `ISP Optimization`); cards 4–8 (`354–373`) switch to uppercase pills (`FREE SMART-TV TOOL`, `NETWORK SECURITY GUIDE`) with zero subtitles and verbose raw H1s (`364, 368, 372`).
  - **Table Overflow (`390px`):** `lines 224–256` (`428px` vs `340px`, `withoutMaskCount: 1`) lacks `.edge-scroll-mask`.
  - **Line Length & Tap Targets:** `11 / 13` prose blocks `>75ch` at `1440px` (`max: 124ch`, `med: 80ch`) and `9 / 13` `>75ch` at `768px` (`max: 92ch`); `11` non-prose targets `<24×24px` (`12 <44×44px`) at `390px`.
  - *(Positive Contrast Check)*: `<pre>` at `line 275` uses `text-emerald-300` (compiled in `tailwind.min.css`), so it passes contrast (`0` real contrast failures!).

### What to Delete / Cut (Exact Line Ranges)
- **Delete/fix typo `ibis.lgappstv.com` (`line 385`)** -> `ibs.lgappstv.com` (factual bug inside `<aside>`).
- **Delete literal backticks `` `lgtvcommon.com`, `ad.lgappstv.com` `` (`line 189`)** and wrap in `<code>` tags.
- **Delete the off-topic TalkTalk ISP card (`lines 349–353`)** in Related Guides (`337–375`), subject to `#203` Tribunal guardrails.
- **Trim redundant Verdict summary (`lines 200–217`)** or collapse `"LG webOS 22–25 Audited"` corner ribbon + duplicate `ibs.lgappstv.com`/`10.64.0.1` prose already stated in `#direct-answer` (`193`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Clean emerald-on-slate `<pre>` (`275`), **but** `9–29px` fixed nav clipping (`178`), literal backticks (`189`), and two mismatched Related card styles (`339–373`) lower polish. |
| | 2. Common Region | **Pass** | Bordered cards (`200, 220, 261, 271, 285, 293, 377`) neatly isolate each module. |
| | 3. Proximity | **Needs Work** | Byline (`188`), `#direct-answer` link (`195`), and footer links (`401–409`) fail `24px` vertical tap spacing at `390px`. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Overlapping `#direct-answer` (`191`) + Verdict Card (`200`) + Endpoint Table (`220`) duplicate domain names before actionable steps (`262`). |
| | 5. Similarity | **Needs Work** | Related Guides (`339–353` vs `354–373`) break card visual uniformity. |
| | 6. Uniform Connectedness | **Pass** | Table columns (`228–253`) and `<aside>` (`377–392`) connect threat hosts to actions cleanly. |
| | 7. Von Restorff Effect | **Pass** | Emerald `#direct-answer` (`191`) and dark `<pre>` block (`275`) create strong visual anchors. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `8` Related cards + `9` footer links + `2` Verdict CTAs + `2` Banner CTAs + `2` `<aside>` CTAs. |
| | 9. Chunking | **Needs Work** | `11 / 13` prose blocks exceed `75ch` on desktop (`max: 124ch`); FAQ answers (`298–306`) list 4–6 domains inline without bullets. |
| | 10. Cognitive Bias (Trust/Truth) | **Fail** | Telling users `ngfts.lge.com` is `"Safelisted"` (`251–252, 302`) while SWEEPR's live `/smart-tv-acr-blocklist.txt:32` blocks `0.0.0.0 ngfts.lge.com`—plus misspelling `ibis.lgappstv.com` (`385`)—risks eroding technical trust if inspected. |
| | 11. Cognitive Load | **Needs Work** | Technical users get `/etc/dnsmasq.d/lg-acr.conf` (`275`), but non-technical LG TV owners get zero 1-sentence bridge explaining *where* to paste `dnsmasq` or how SWEEPR automates it. |
| | 12. Flow | **Needs Work** | Literal backticks in the hero (`189`), `29px` mobile nav overlap (`178`), and unmasked `428px` mobile table (`224–256`) interrupt scanning. |
| | 13. Goal-Gradient Effect | **Pass** | Logical progression: TV remote opt-out (`262`) -> router `dnsmasq` (`272`) -> OTA update protection (`286`) -> tool verification (`388`). |
| | 14. Hick's Law | **Needs Work** | Hero card (`209–215`) splits attention between `.exe` LAN scan and paid Smart-TV Shield without clarifying why you'd do either first; bottom `<aside>` (`388–389`) adds a GL.iNet setup link alongside the ACR checker. |
| | 15. Mental Model | **Pass** | Explaining that webOS OTA updates reset User Agreements (`287, 306`) gives TV owners a clear "why" for router-level blocking. |
| | 16. Miller's Law | **Pass** | `8` Related cards (`339–373`), `3` remote steps (`265–267`), `3` FAQs (`297–307`) stay within `7 ± 2`. |
| | 17. Peak-End Rule | **Needs Work** | `<aside>` (`377–392`) closes strongly with `/tools/smart-tv-tracking-check`, marred by the `ibis.lgappstv.com` typo at `385`. |
| | 18. Selective Attention | **Needs Work** | `29px` mobile header overlap clips the top edge of `<article>`. |
| | 19. Serial Position Effect | **Pass** | Most relevant cross-link (`/guides/stop-samsung-smart-tv-acr-tracking` `339`) sits first in Related Guides, and `/tools/smart-tv-tracking-check` sits cleanly in `<aside>` (`388`). |
| | 20. Working Memory | **Needs Work** | Expects reader to keep `ibs.lgappstv.com`, `cdpbeacon.lgtvcommon.com`, `homeprv.lgtvcommon.com`, `nudge.lgtvcommon.com`, `snu.lge.com`, `ngfts.lge.com` straight across prose. |
| | 21. Zeigarnik Effect | **Pass** | Highlighting that *Live Plus* off still leaves `cdpbeacon.lgtvcommon.com` firing (`206, 273`) compels action on router blocking. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`414–448`) renders instantaneously. |
| | 23. Fitts's Law | **Fail** | `11` non-prose targets `<24×24px` (`12 <44×44px`) at `390px` (`188, 195, 401–409`). |
| | 24. Jakob's Law | **Needs Work** | `9–29px` fixed navbar overlap (`58, 178`) and literal markdown backticks (`189`) break standard web expectations. |
| | 25. Occam's Razor | **Needs Work** | Verdict card (`200–217`) duplicates `#direct-answer` (`191–197`); TalkTalk card (`349–353`) is irrelevant. |
| | 26. Paradox of the Active User | **Needs Work** | Users who just want the 1-click blocklist URL (`/smart-tv-acr-blocklist.txt`) or browser domain check (`/tools/smart-tv-tracking-check`) have to scroll past the `.exe` CTA (`210`) down to line `354` or `388`. |
| | 27. Pareto Principle | **Pass** | Focuses on the exact 3 webOS settings + 7 `dnsmasq` lines that kill Live Plus & launcher beacons. |
| | 28. Parkinson's Law | **Pass** | Tight `450`-line guide with concrete 3-step remote instructions. |
| | 29. Postel's Law | **Pass** | Handles `webOS 22–25` menu variations and safe CDN allowlists (`Netflix, iPlayer, YouTube`). |
| | 30. Tesler's Law | **Pass** | Offers copyable `dnsmasq` config (`275–282`) for DIY routers while offering SWEEPR DNS `10.64.0.1` for 1-click setup. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `Activate Smart-TV Shield (£6.25/mo)` (`214`) hides the `+£14.99/yr` add-on price (`£74.99/yr + £14.99/yr`); `ibis.lgappstv.com` (`385`) hurts domain-lookup scent. |
| | 32. Visibility of System Status | **Needs Work** | `#mobileNavDrawer` resize leak (`nav.js:530`). |
| | 33. Error Prevention | **Fail** | Contradictory `ngfts.lge.com` safelist claim (`251, 302`) vs `smart-tv-acr-blocklist.txt:32` (`0.0.0.0 ngfts.lge.com`) could cause users importing SWEEPR's blocklist to break LG app installs/icons unexpectedly; `ibis.lgappstv.com` typo (`385`) causes copy-paste error if a user searches/blocks that string; unmasked `390px` table overflow (`224–256`). |
| | 34. Fogg Behavior Model | **Needs Work** | High privacy motivation ("taking screenshots of what you watch"), **but** Ability/Trust drops when `£6.25/mo` vs `+£14.99/yr` pricing (`214` vs `288`) is unclear and `dnsmasq` lacks non-CLI guidance. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Strong **Stage 1 (Discovery)** -> **Lead Magnet** (`/tools/smart-tv-tracking-check` + `/download` 30s LAN scanner) -> **Stage 2 (Pro + Smart-TV Shield Add-on Upgrade)**. Weakened by pricing opacity on `lines 214, 315, 323` (quotes `£6.25/mo` without surfacing `+£14.99/yr` Wi-Fi Radar & Smart-TV Shield add-on).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Excellent DIY TTV via Magic Remote steps (`265–267`) and `dnsmasq` snippet (`275–282`), plus zero-install `/tools/smart-tv-tracking-check` (`354, 388`), though `/smart-tv-acr-blocklist.txt` isn't linked directly from Section 2 (`274`).
  2. **Self-Serve to Support Handoffs:** Links `/setup/gl-inet-travel-router` (`389`) and `/support` in footer (`408`), but lacks troubleshooting if LG Content Store fails to load app icons when `ngfts.lge.com` is blocked (`smart-tv-acr-blocklist.txt:32`).
  3. **Lifecycle Messaging Alignment:** Line `288` hardcodes `£74.99/yr`, `£6.25/mo`, `+£14.99/yr` without `data-price` spans, breaking currency parity when USD/EUR/etc. is selected.
  4. **Involuntary Churn Prevention:** N/A (acquisition spoke).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`9px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` overlaps `<article>` (`main` `py-12` at `178`).
  - **Table Overflow (`390px`):** `224–256` (`428px` vs `340px`, `withoutMaskCount: 1`).
  - **Prose Measure (`1440px` & `768px`):** `11 / 13` blocks `>75ch` at `1440px` (`max: 124ch`, `med: 80ch`); `9 / 13` `>75ch` at `768px` (`max: 92ch`, `med: 78ch`).
  - **Tap Targets (`390px`):** `11 <24×24px` (`12 <44×44px`).
- **Privacy & Legal Irony Check:** GA4 (`G-7D28EEMNXX`, `45–51`) disclosed in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`33, 399`) and `SWEEPR VPN Engineering` (`188`) compliant; zero geo-unblocking claims (`4K HDR streaming` framed purely as preserving existing paid apps without breaking CDNs).
- **OS/Desktop Edge States:** `SoftwareApplication.operatingSystem` (`line 33`) lists `iOS` unconditionally (`#220`/`#240` conflict).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`52` chars `<=60` ✅), `<meta description>` (`131` chars `<=160` ✅), `#direct-answer` (`49` words in `40–60`w ✅), `og:image` (`og-guides.png` ✅), `speculationrules` (`414–448` ✅), `0` `FAQPage`/`HowTo` JSON-LD ✅, `0` heading skips ✅, `0` real contrast failures ✅ (`text-emerald-300` compiled).
  - **HTML `lang` mismatch:** `<html lang="en">` (`2`) vs `og:locale="en_GB"` (`18`).
  - **Stale Asset Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Fails SC 2.5.8 Target Size (`11` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Subhead Literal Backticks (`website/guides/stop-lg-smart-tv-acr-spying.html:189`)
- **Before:**
  > `Prevent LG webOS LivePlus from recording screen fingerprints, block tracking endpoints (\`lgtvcommon.com\`, \`ad.lgappstv.com\`), and encrypt your home network.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace literal markdown backticks with `<code>` elements and fix `LivePlus` -> `Live Plus` consistency (LG's official menu label used in `lines 193, 206, 265`).
  - *Round 2 (Critique — Pillar B3/B5/B8):* Clarify the user benefit (*keep 4K HDR apps working while blocking TV screenshot ads*) instead of vague `"encrypt your home network"`.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `Turn off LG webOS Live Plus frame-hashing, sinkhole background beacons like <code>cdpbeacon.lgtvcommon.com</code> and <code>ad.lgappstv.com</code>, and keep Netflix, YouTube, and BBC iPlayer running cleanly.`

### Item 2: `<aside>` Typo `ibis.lgappstv.com` (`website/guides/stop-lg-smart-tv-acr-spying.html:384-386`) `[TRIBUNAL_CANDIDATE: #250]`
- **Before:**
  > Heading: `Export LG webOS LivePlus Blocklists for Your Home Router`
  > Body: `Inspect lgtvcommon.com and ibis.lgappstv.com telemetry endpoints directly, then block 65 ACR domains across your household.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix factual typo `ibis.lgappstv.com` -> `ibs.lgappstv.com` and wrap domain strings in `<code>`.
  - *Round 2 (Critique — Pillar A + B3 + P2-4a Intent Card):* Keep `<aside>` concise and preserve `#250` P2-4a journey-card structure (`smart_tv_acr_check`), adding a direct mention of the free 65-domain blocklist.
  - *Round 3 (Refine — Critic Sign-off):* Approved (flag `#250` Tribunal for `<aside>` edit).
- **A-grade Final Iterated Rewrite:**
  > Heading: `Export LG webOS Live Plus Blocklists for Your Home Router`
  > Body: `Inspect <code>lgtvcommon.com</code> and <code>ibs.lgappstv.com</code> telemetry endpoints directly, then copy our 65-domain ACR blocklist for your household router.`

### Item 3: `ngfts.lge.com` Safelist Truth Conflict (`lines 250-252` & `301-302`)
- **Before (`line 251–252` & `line 302`):**
  > `251–252`: `ngfts.lge.com, Netflix/iPlayer/YouTube CDNs` -> `Safelisted — 4K HDR playback & app updates stay intact`
  > `302`: `If you sinkhole ibs.lgappstv.com and ad.lgappstv.com, keep snu.lge.com and ngfts.lge.com (or update servers selectively) accessible when pulling new webOS app binaries, and avoid blocking playback CDNs like Netflix, Disney+, BBC iPlayer, or YouTube.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Reconcile the contradiction against `website/smart-tv-acr-blocklist.txt:32-33` (which currently blocks `ngfts.lge.com` and `aic-ngfts.lge.com`!). Note: either remove `ngfts.lge.com` from the `"Safelisted"` claim here (explaining it handles LG Content Store promotional assets/app thumbnails and should be temporarily unblocked if installing new apps) OR remove `ngfts.lge.com` from `smart-tv-acr-blocklist.txt` in engineering.
  - *Round 2 (Critique — Pillar A + Pillar D Error Prevention):* Since this audit is read-only and cannot assume whether engineering wants `ngfts.lge.com` blocked or unblocked, make the guide copy explicitly warn readers that `ngfts.lge.com` is included in SWEEPR's aggressive blocklist (`/smart-tv-acr-blocklist.txt`) and must be allowlisted when installing/updating webOS apps—matching how Samsung's `otn.samsungcloudcdn.com` (`line 295`) is handled!
  - *Round 3 (Refine — Critic Sign-off):* Approved—eliminates factual contradiction cleanly.
- **A-grade Final Iterated Rewrite (`lines 251–252` & `302`):**
  > `251–252`: `Netflix/iPlayer/YouTube CDNs (temporarily allow ngfts.lge.com / snu.lge.com for app installs)` -> `Playback CDNs safelisted — 4K HDR streaming stays intact; allowlist ngfts.lge.com briefly for LG Store updates`
  > `302`: `Our 65-domain /smart-tv-acr-blocklist.txt list blocks ngfts.lge.com by default to silence LG launcher assets, while keeping Netflix, Disney+, BBC iPlayer, and YouTube CDNs safelisted. If you install or update webOS apps, temporarily allowlist snu.lge.com and ngfts.lge.com on your router or SWEEPR shield.`

### Item 4: Hardcoded Pricing & Add-On Transparency (`lines 213-215, 288, 315, 323`)
- **Before (`line 214`, `288`, `315`, `323`):**
  > `214`: `Activate Smart-TV Shield (£6.25/mo) →`
  > `288`: `SWEEPR VPN covers 3 simultaneous devices plus your router (£74.99/yr Annual Plan — £6.25/mo, backed by a 14-day money-back guarantee), with automated LG/Samsung/Sony/Roku blocking available in the Wi-Fi Radar & Smart-TV Shield add-on (+£14.99/yr).`
  > `323`: `Start Annual Shield Plan →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Wrap all prices in `line 288` with `data-price` spans (`annualStr`, `annualPerMonthStr`, `addonAnnualStr`) so international currency switching works, and make `line 214` / `323` transparent about VPN Pro (`£74.99/yr`) + Smart-TV Shield add-on (`+£14.99/yr`).
  - *Round 2 (Critique — Pillar B4/B7 + Pillar E):* Keep CTA button concise (`<=6` words) while placing add-on cost transparency in the supporting line right above it (`315`).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `214`: `Get VPN + TV Shield (<span data-price="annualPerMonthStr">£6.25</span>/mo + <span data-price="addonAnnualStr">+£14.99</span>/yr) →`
  > `288`: `SWEEPR VPN covers 3 simultaneous devices plus unlimited routers (<span data-price="annualStr">£74.99</span>/yr — <span data-price="annualPerMonthStr">£6.25</span>/mo, 0% Year-2 renewal hikes, 14-day money-back guarantee), with automated LG, Samsung, Sony, and Roku ACR blocking via the Wi-Fi Radar &amp; Smart-TV Shield add-on (<span data-price="addonAnnualStr">+£14.99</span>/yr).`
  > `315`: `Detect your LG webOS TV on your LAN in 30 seconds, then sinkhole <code>ibs.lgappstv.com</code> and <code>cdpbeacon.lgtvcommon.com</code> across 3 devices plus your router from <span data-price="annualPerMonthStr">£6.25</span>/mo (<span data-price="annualStr">£74.99</span>/yr) + <span data-price="addonAnnualStr">+£14.99</span>/yr Smart-TV Shield.`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 33`):** Unconditionally lists `iOS` (pre-launch) and `Linux` (CLI `.conf` only).
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — `<aside data-journey-intent>` (`lines 377–392`):** Fixing the factual `ibis.lgappstv.com` -> `ibs.lgappstv.com` typo inside the P2-4a journey card (`385`) touches a `#250`-deployed component (pure bugfix). Also covers `title` (`7`), `meta description` (`8`), `H1` (`185–187`), `#direct-answer` (`191–197`, 49w), and `#eeat-author-byline` (`188`).
- **`[TRIBUNAL_CANDIDATE: #203]` — Related Guides Mesh (`lines 339–373`):** Removing the off-topic TalkTalk ISP card (`349–353`) or normalizing card titles impacts `#203` internal link counts.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `ibis.lgappstv.com` domain typo (`line 385` -> `ibs.lgappstv.com`) and literal markdown backticks (`line 189`)** (`website/guides/stop-lg-smart-tv-acr-spying.html:189, 385`) `[TRIBUNAL_CANDIDATE: #250]`.
2. **[P1 | Effort: Low | Impact: High]** **Reconcile `ngfts.lge.com` `"Safelisted"` contradiction (`lines 251–252, 302`) against `website/smart-tv-acr-blocklist.txt:32-33`** (`0.0.0.0 ngfts.lge.com`). Either update the guide copy to match `smart-tv-acr-blocklist.txt` (temporarily allowlist for app updates) or remove `ngfts.lge.com` from `smart-tv-acr-blocklist.txt`.
3. **[P1 | Effort: Low | Impact: High]** **Fix fixed `.glass-nav` `9px`/`13px`/`29px` `<article>` overlap** (`website/guides/stop-lg-smart-tv-acr-spying.html:58, 178` or `website/style.css:119`). Add `pt-24 md:pt-28` on `<main>`.
4. **[P1 | Effort: Low | Impact: High]** **Add `.edge-scroll-mask` to table wrapper (`line 224`) & fix `11` `<24×24px` tap targets at `390px` (`lines 188, 195, 401–409`)**. Eliminates unmasked `428px` vs `340px` mobile table overflow (`withoutMaskCount: 1 -> 0`) and satisfies WCAG 2.2 SC 2.5.8.
5. **[P1 | Effort: Low | Impact: Med]** **Qualify `iOS` pre-launch in JSON-LD `operatingSystem` (`line 33`) and fix `lang="en"` -> `lang="en-GB"` (`line 2`)** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
6. **[P1 | Effort: Low | Impact: Med]** **Wrap `line 288` GBP prices in `data-price` spans and disclose `+£14.99/yr` add-on price alongside `£6.25/mo` CTAs (`lines 214, 315`)**.
7. **[P2 | Effort: Low | Impact: Med]** **Constrain prose `max-w-[68ch]` (`124ch -> <=68ch`), refresh stale `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`), link `/smart-tv-acr-blocklist.txt` in Section 2 (`274`), and remove/standardize TalkTalk card (`349–353`)** `[TRIBUNAL_CANDIDATE: #203]`.
