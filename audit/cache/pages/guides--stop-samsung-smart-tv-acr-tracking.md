# Page Audit: `guides--stop-samsung-smart-tv-acr-tracking`

## 1. Header Metadata
- **Slug:** `guides--stop-samsung-smart-tv-acr-tracking`
- **URL Route:** `/guides/stop-samsung-smart-tv-acr-tracking`
- **File Path:** `website/guides/stop-samsung-smart-tv-acr-tracking.html` (`457` lines)
- **Category:** `landing-seo` (`/guides/*` Samsung Smart-TV ACR privacy pillar spoke)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, warm mineral paper, `tailwind.min.css?v=fbbf784c` matching disk, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`)
- **Overall Grade:** **C-** (*Functional with Schema/Fact/Layout Bugs* — features crisp Tizen 7–9 menu paths, PSID reset steps, and `text-emerald-300` `dnsmasq` rules, **but** suffers a **truncated JSON-LD `TechArticle.description` mid-sentence (`line 33`: `"...SWEEPR Wi-Fi."`)**, a `"six Samsung ACR tracking hosts"` vs `7` table hosts / `6` `dnsmasq` rules / `10` blocklist hosts count mismatch (`line 392`), unverified `"Full 4K HDR Bitrate"` badge (`line 338`) and `"60-second heartbeat"` polling cadence claims lacking packet log proof, fixed `.glass-nav` `9–29px` overlap, unmasked `390px` table overflow, `110ch` desktop prose, `11` `<24×24px` tap targets, and a `P2-1`-held `/setup/apple-tv-tvos-17-wireguard` link (`line 346`))
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C+**
  - **Pillar B (Content Quality & UX Writing):** **C+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **C-**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15`, **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`** (`firstMainChildTop: 64px`), `9 / 13` prose blocks `>75ch` (`max: 110ch`, `median: 85ch`), `minContrast` (`0` real failures), `12 / 31` non-prose targets `<44px` (`11 <24px`), table `846px` vs `846px`.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`** (`top: 64px`), `4 / 13` prose blocks `>75ch` (`max: 94ch`, `median: 68ch`), `12 / 31` targets `<44px` (`11 <24px`), table `703px` vs `703px`.
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`** (`top: 48px`), prose `max: 40ch` (`median: 36ch`), `12 / 28` non-prose targets `<44px` (`11 <24px`), `1 / 1` table (`lines 224–261`) overflows parent without `.edge-scroll-mask` (`396px` vs `340px`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Lines 204–296:** Authentically grounded in Samsung Tizen 7–9 specifics (`SyncPlus ACR`, `SolarCell remote`, `Viewing Information Services`, `Privacy Choices -> Reset PSID`, `gpm.samsungqbe.com`, `samsungacr.com`, `acr0.samsungcloudsolution.com`, `otn.samsungcloudcdn.com`). Generic only on framing labels (`Smart-TV Privacy Guide` `183`, `Deploy TV Shield (£6.25/mo) ->` `214`, `Activate Smart-TV Shield ->` `330`).
- **Proof of Work Artifacts & Gaps:**
  - **Present (Strong):** Clean `/etc/dnsmasq.d/samsung-tizen-acr.conf` blocklist + `nslookup gpm.samsungqbe.com 10.64.0.1` verification command (`lines 285–294`) rendered in contrast-safe `text-emerald-300`, plus specific menu path (`276–278`) and firmware CDN allowlist warning (`otn.samsungcloudcdn.com`, `295, 313`).
  - **Gaps:**
    1. Claims `"Tizen OS 7–9 Audited"` (`202`) and `"60-second heartbeat"` (`237`, `"roughly once per minute"` `268`, `"every 60 seconds"` `309`) without attaching an actual Pi-hole/tcpdump query log sample showing `gpm.samsungqbe.com` timestamps after opt-out.
    2. Note `website/smart-tv-acr-blocklist.txt:3` sets `# Homepage: https://sweeprvpn.com/guides/stop-samsung-smart-tv-acr-tracking`—yet this canonical pillar page never links directly to `/smart-tv-acr-blocklist.txt`!
    3. Banner cites `Full 4K HDR Bitrate` (`338`) without measurement context and omits `~723 KB` Windows Authenticode / SHA-256 verification.
- **Mechanism Over Adjectives:** Solid explanation of why `Reset PSID` (`278, 305`) plus DNS sinkholing (`284–294`) is required (PSID token persistence + Tizen OTA Terms re-prompts `269`).
- **Opinionated POV:** Clear stance that Samsung TV menu opt-outs are reversible by Tizen firmware updates and leave `gpm.samsungqbe.com` active (`268–269`).
- **AI Clichés Detected:** Generic corner ribbon (`Tizen OS 7–9 Audited` `202`), plus truncated JSON-LD fragment `"...SWEEPR Wi-Fi."` (`line 33`) from an incomplete script/LLM generation pass.
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **CRITICAL Truncated JSON-LD (`line 33`):** `TechArticle.description` ends mid-sentence: `"Samsung Tizen Smart TVs transmit viewing telemetry to samsungacr.com and samsungads.com every minute to build household advertising profiles. SWEEPR Wi-Fi."`
  - **Host Count Mismatch (`line 392` vs `lines 236–254`, `286–291`, and `smart-tv-acr-blocklist.txt:11-20`):** `<aside>` (`392`) says `"Check all six Samsung ACR tracking hosts"`, whereas the table (`236–254`) lists **7** hosts (`gpm.samsungqbe.com`, `samsungacr.com`, `log-config.samsungacr.com`, `acr0.samsungcloudsolution.com`, `lcprd1.samsungcloudsolution.net`, `config.samsungads.com`, `ads.samsung.com`), `dnsmasq` (`286–291`) lists **6** `address=/...` lines, and `smart-tv-acr-blocklist.txt:11-20` lists **10** Samsung domains!
  - **Line 295 vs `smart-tv-acr-blocklist.txt:14`:** Line `295` wisely warns `"keep otn.samsungcloudcdn.com allowlisted temporarily if you install official Tizen OS firmware updates"`, yet doesn't mention SWEEPR's automated 65-domain blocklist (`smart-tv-acr-blocklist.txt:14`) blocks `otn.samsungcloudcdn.com` by default.
  - **Line 346 (`P2-1` Stabilization Freeze Link):** Links `/setup/apple-tv-tvos-17-wireguard`, scheduled for 301 consolidation in held `P2-1` (`protected-registry.json:26`).
  - **Line 295 Hardcoded Pricing & No Add-On Transparency:** Hardcodes `£6.25/mo (£74.99/yr Annual Plan... +£14.99/yr)` without `<span data-price="...">` wrappers, and `lines 214, 322` say `Deploy TV Shield (£6.25/mo)` / `for £6.25/mo` without surfacing `+£14.99/yr`.
  - **Line 33 (`SoftwareApplication.operatingSystem`):** Unconditionally lists `iOS` and `Linux` (`#220`/`#240` pre-launch conflict).
  - **Line 2 (`<html lang="en">`) vs Line 18 (`og:locale="en_GB"`):** Locale mismatch.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`191–197`, 45w) is direct and concrete, **but** Quick Verdict (`200–217`) repeats the same summary (`gpm.samsungqbe.com`, `samsungacr.com`, `samsungcloudsolution.com`) before getting to Section 1 (`266`). |
| **B2. Scannability** | **Pass (Minor Width Issue)** | Uses a clean 3-step `<ol>` (`275–279`), code block (`285–294`), and 4-row table (`225–260`), **though** `9 / 13` prose blocks at `1440px` exceed `75ch` (`max: 110ch`, `med: 85ch`). |
| **B3. Plain Everyday Language** | **Needs Work** | `PSID`, `ACR signature matching` (`249`), `sinkhole` (`189, 284`), and `Tizen OTA` (`244`) work for hobbyists, **but** non-technical Samsung TV buyers need a 5-word gloss for `PSID` (`"your TV's hidden advertising ID"`) earlier than FAQ #1 (`305`). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Deploy TV Shield (£6.25/mo) ->` (`214`) and `Activate Smart-TV Shield ->` (`330`) obscure that TV Shield is a `+£14.99/yr` add-on to `£74.99/yr` VPN Pro; `Test Samsung ACR Rules ->` (`395`) and `Audit Samsung TV on LAN (~723 KB Win)` (`210`) are strong. |
| **B5. User Outcomes Over Features** | **Pass** | Leads clearly with stopping living-room screen-capture telemetry and Home Menu ads without breaking 4K Netflix/BBC iPlayer (`lines 8, 186, 313`). |
| **B6. Progressive Disclosure** | **Pass** | Good sequence: why opt-out fails (`267`) -> 3 remote steps (`273–279`) -> router `dnsmasq` (`283–296`) -> FAQs (`300–316`) -> host checker (`384`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | Line `285` (`# /etc/dnsmasq.d/samsung-tizen-acr.conf`) omits non-CLI / router-UI guidance and omits a direct link to `/smart-tv-acr-blocklist.txt` (whose `Homepage:` header points right here!). Lines `214, 322` omit `+£14.99/yr` add-on pricing. |
| **B8. Consistent Voice / Tone** | **Needs Work** | Consistent, authoritative tone across body copy, marred by truncated JSON-LD (`33`) and unverified `"Full 4K HDR Bitrate"` badge (`338`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Section 2 (`274–279`) and Section 3 (`284, 295`) address `"you/your"` effectively, whereas Verdict (`206`) and Section 1 (`268–269`) fall back into third-person `"Samsung QLED..."` / `"Even when users reject..."`. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `gpm.samsungqbe.com` + `samsungacr.com` + `10.64.0.1` + `"every 60 seconds"` 6 times (`193, 206, 237, 268, 309, 322`), and mixes 2 card styles in Related Guides (`346–379`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Fixed `.glass-nav` Overlap (`9px` / `13px` / `29px`):**
  - `style.css:119` (`position: fixed`) clips `<article>` (`main` `py-12` at `line 178`) by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **Markup, Schema & Visual Consistency Issues:**
  - **Truncated JSON-LD (`line 33`):** `TechArticle.description` ends abruptly with `"...SWEEPR Wi-Fi."`.
  - **Host-Count Mismatch (`line 392`):** `"Check all six Samsung ACR tracking hosts"` vs `7` hosts in the table (`236–254`).
  - **Inconsistent Related-Cards Template (`lines 346–379`):** First 2 cards (`346–355`) have mixed-case labels + subtitles (`Apple TV Setup`, `Shield Pro Guide`); cards 3–8 (`356–379`) use uppercase pills (`FREE SMART-TV TOOL`, `NETWORK SECURITY GUIDE`) with verbose raw H1 titles (`366, 370, 374, 378`).
  - **Table Overflow (`390px`):** `lines 224–261` (`396px` vs `340px`, `withoutMaskCount: 1`) lacks `.edge-scroll-mask`.
  - **Line Length & Tap Targets:** `1440px`: `9 / 13` prose blocks `>75ch` (`max: 110ch`, `med: 85ch`); `768px`: `4 / 13` `>75ch` (`max: 94ch`); `390px`: `11` non-prose targets `<24×24px` (`12 <44×44px`).
  - *(Positive Contrast Check)*: `<pre>` at `line 285` uses `text-emerald-300`, passing contrast (`0` real contrast failures!).

### What to Delete / Cut (Exact Line Ranges)
- **Delete truncated fragment `SWEEPR Wi-Fi.` inside JSON-LD `TechArticle.description` (`line 33`)** and complete the sentence cleanly (`[TRIBUNAL_CANDIDATE: #250]`).
- **Delete unverified `"Full 4K HDR Bitrate"` micro-badge (`line 338`)** (or replace with `"4K Streaming CDNs Unblocked"`).
- **Delete `"Tizen OS 7–9 Audited"` corner ribbon (`lines 201–203`)** or trim overlapping intro prose between `line 206` and `line 268`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Clean emerald-on-slate `<pre>` (`285`) and emerald consistency, **but** `9–29px` fixed nav clipping (`178`) and mixed Related card styles (`346–379`) hurt finish. |
| | 2. Common Region | **Pass** | Distinct bordered cards (`191, 200, 220, 266, 272, 282, 300, 384`) cleanly group sections. |
| | 3. Proximity | **Needs Work** | `11` non-prose links (`188, 195, 408–416`) fail `>=24px` vertical tap height on `390px`. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Overlapping `#direct-answer` (`191`) + Verdict Card (`200`) + Section 1 (`266`) repeat the same 3 domain names. |
| | 5. Similarity | **Needs Work** | Related Guides (`346–355` vs `356–379`) mix two card designs. |
| | 6. Uniform Connectedness | **Pass** | Table (`225–260`) and `<aside>` (`384–399`) clearly link status and actions. |
| | 7. Von Restorff Effect | **Pass** | Section 2 (`id="turn-off-acr-samsung-tv-steps"`, `border-emerald-200`, `272`) and `<pre>` (`285`) draw visual attention to actionable steps. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `8` Related cards (`346–379`) + `9` footer links + dual CTAs in Verdict (`209–215`), Banner (`325–331`), and `<aside>` (`395–396`). |
| | 9. Chunking | **Pass** | `3`-step `<ol>` (`275–279`), `4`-row table (`235–258`), `6`-line `dnsmasq` block (`286–291`), and `3` FAQs (`303–315`) chunk well despite `110ch` desktop prose width. |
| | 10. Cognitive Bias (Trust/Accuracy) | **Needs Work** | Claiming `"60-second heartbeat"` (`237, 309`) / `"Tizen OS 7–9 Audited"` (`202`) without a sample log screenshot, and saying `"six"` hosts (`392`) when the table lists `7` (`236–254`), slightly undercuts rigor. |
| | 11. Cognitive Load | **Pass** | Clear progression from TV remote steps (`272`) to router `dnsmasq` (`282`) keeps mental load manageable. |
| | 12. Flow | **Needs Work** | `29px` fixed nav clipping (`178`) and unmasked `396px` mobile table (`224–261`) disrupt mobile flow. |
| | 13. Goal-Gradient Effect | **Pass** | Actionable arc: Why opt-out fails (`267`) -> 3 remote steps (`273`) -> `dnsmasq` (`283`) -> `nslookup` verification (`294`) -> interactive checker (`395`). |
| | 14. Hick's Law | **Needs Work** | Verdict (`209–215`), Banner (`325–331`), and `<aside>` (`395–396`) offer two competing actions each (`Download` vs `Order`/`Test`/`Pi Gateway`). |
| | 15. Mental Model | **Pass** | Explains *why* resetting PSID (`278, 305`) AND blocking `gpm.samsungqbe.com` (`309`) are both needed after Tizen updates (`269`). |
| | 16. Miller's Law | **Pass** | `8` Related cards (`346–379`), `3` remote steps (`276–278`), `3` FAQs (`303–315`) stay within `7 ± 2`. |
| | 17. Peak-End Rule | **Needs Work** | `<aside>` (`384–399`) ends cleanly on `/tools/smart-tv-tracking-check`, slightly dinged by `"all six"` vs `7` host count mismatch (`392`). |
| | 18. Selective Attention | **Needs Work** | `29px` mobile header overlap clips top of `<article>`. |
| | 19. Serial Position Effect | **Needs Work** | Slot #1 of Related Guides (`346`) links `/setup/apple-tv-tvos-17-wireguard` (slated for `P2-1` consolidation) ahead of `/tools/smart-tv-tracking-check` (`356`) and LG/Roku guides (`364–371`). |
| | 20. Working Memory | **Needs Work** | Mentions 7 Samsung domains + `otn.samsungcloudcdn.com` across prose; linking `/smart-tv-acr-blocklist.txt` directly would offload memory entirely. |
| | 21. Zeigarnik Effect | **Pass** | Highlighting that `gpm.samsungqbe.com` keeps pinging every 60s even after opting out (`238, 268, 309`) prompts immediate `nslookup` verification (`294`). |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`421–455`) renders rapidly. |
| | 23. Fitts's Law | **Fail** | `11` non-prose targets `<24×24px` (`12 <44×44px`) at `390px` (`188, 195, 408–416`). |
| | 24. Jakob's Law | **Needs Work** | `9–29px` fixed navbar overlap (`58, 178`). |
| | 25. Occam's Razor | **Needs Work** | Overlapping Verdict card (`200–217`) repeats `#direct-answer` (`191–197`); `"Tizen OS 7–9 Audited"` ribbon (`202`) adds clutter. |
| | 26. Paradox of the Active User | **Needs Work** | Users wanting the raw 1-click blocklist (`/smart-tv-acr-blocklist.txt`—whose own `Homepage:` points to this page!) have no link to download it from Section 3 (`284–295`). |
| | 27. Pareto Principle | **Pass** | Focuses squarely on the 3 TV menu toggles (`276–278`) + `dnsmasq` rules (`286–291`) + `otn.samsungcloudcdn.com` exception (`295`). |
| | 28. Parkinson's Law | **Pass** | Compact `457`-line guide with scannable steps and `nslookup` check. |
| | 29. Postel's Law | **Pass** | Warns about `otn.samsungcloudcdn.com` for Wi-Fi firmware updates vs USB (`295, 313`) so users don't break OTA updates unknowingly. |
| | 30. Tesler's Law | **Pass** | Provides both manual `dnsmasq` (`285`) and automated SWEEPR DNS `10.64.0.1` (`295`). |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `Deploy TV Shield (£6.25/mo)` (`214`) and `for £6.25/mo (£74.99/yr)` (`322`) omit `+£14.99/yr` add-on pricing; `line 346` points to `P2-1` pending merge URL; `line 392` says `"six"` vs 7 table hosts. |
| | 32. Visibility of System Status | **Needs Work** | `#mobileNavDrawer` desktop resize leak (`nav.js:530`). |
| | 33. Error Prevention | **Needs Work** | Unmasked `390px` table overflow (`396px` vs `340px`); `otn.samsungcloudcdn.com` is blocked in `/smart-tv-acr-blocklist.txt:14` without telling automated Shield users; unconditional `iOS` JSON-LD (`33`). |
| | 34. Fogg Behavior Model | **Pass (Needs Polish)** | Strong motivation (`stop living-room screen capture`), clear DIY steps (`275–294`), and low-friction `/tools/smart-tv-tracking-check` trigger (`395`), needing only transparent `+£14.99/yr` add-on copy (`214, 322`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Serves as the primary Smart-TV ACR pillar (**Stage 1 Discovery** -> **Lead Magnet** `/download` LAN scanner & `/tools/smart-tv-tracking-check` -> **Stage 2 Pro + Smart-TV Shield Add-on**). Also linked as canonical `Homepage:` inside `website/smart-tv-acr-blocklist.txt:3`.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast DIY TTV (`60`-second Tizen opt-out + `dnsmasq` + `nslookup` check), though missing a direct link to `/smart-tv-acr-blocklist.txt` slows copy-paste for Pi-hole/AdGuard users.
  2. **Self-Serve to Support Handoffs:** Links `/setup/raspberry-pi-home-gateway` (`396`) and footer `/support` (`415`), plus explains firmware CDN allowlisting (`295, 313`).
  3. **Lifecycle Messaging Alignment:** Line `295` hardcodes GBP (`£6.25/mo`, `£74.99/yr`, `+£14.99/yr`) without `data-price` spans, breaking localization when currency switches.
  4. **Involuntary Churn Prevention:** N/A (acquisition spoke).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`9px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` overlaps `<article>` (`main` `py-12` at `178`).
  - **Table Overflow (`390px`):** `224–261` (`396px` vs `340px`, `withoutMaskCount: 1`).
  - **Prose Measure (`1440px` & `768px`):** `9 / 13` blocks `>75ch` at `1440px` (`max: 110ch`, `med: 85ch`); `4 / 13` `>75ch` at `768px` (`max: 94ch`).
  - **Tap Targets (`390px`):** `11 <24×24px` (`12 <44×44px`).
- **Privacy & Legal Irony Check:** GA4 (`G-7D28EEMNXX`, `45–51`) disclosed in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`33, 406`) and `SWEEPR VPN Engineering` (`188`) compliant; zero geo-unblocking claims.
- **OS/Desktop Edge States:** `SoftwareApplication.operatingSystem` (`line 33`) lists `iOS` unconditionally (`#220`/`#240` conflict).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`53` chars `<=60` ✅), `<meta description>` (`143` chars `<=160` ✅), `#direct-answer` (`45` words in `40–60`w ✅), `og:image` (`og-guides.png` ✅), `speculationrules` (`421–455` ✅), `0` `FAQPage`/`HowTo` JSON-LD ✅, `0` heading skips ✅, `0` real contrast failures ✅ (`text-emerald-300` compiled).
  - **Truncated Schema:** `TechArticle.description` (`line 33`) ends mid-sentence (`"...SWEEPR Wi-Fi."`).
  - **HTML `lang` mismatch:** `<html lang="en">` (`2`) vs `og:locale="en_GB"` (`18`).
  - **Stale Asset Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Fails SC 2.5.8 Target Size (`11` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Truncated JSON-LD `TechArticle.description` (`line 33`) `[TRIBUNAL_CANDIDATE: #250]`
- **Before:**
  > `Samsung Tizen Smart TVs transmit viewing telemetry to samsungacr.com and samsungads.com every minute to build household advertising profiles. SWEEPR Wi-Fi.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove the broken `"SWEEPR Wi-Fi."` stub and finish the summary cleanly with actionable scope (Tizen Privacy Choices + PSID reset + `10.64.0.1` router DNS sinkhole).
  - *Round 2 (Critique — Pillar A + SEO Parity):* Ensure the description matches `meta description` (`line 8`) intent without triggering 5-gram boilerplate overlap.
  - *Round 3 (Refine — Critic Sign-off):* Approved (route through M4 Tribunal under `#250`).
- **A-grade Final Iterated Rewrite:**
  > `Samsung Tizen Smart TVs send viewing telemetry to samsungacr.com and samsungads.com after menu opt-outs; reset your PSID and sinkhole ACR hosts via 10.64.0.1 router DNS without breaking 4K streaming.`

### Item 2: `<aside>` Host Count Mismatch (`line 392`) `[TRIBUNAL_CANDIDATE: #250]`
- **Before:**
  > `Check all six Samsung ACR tracking hosts in our interactive inspector and cover unlimited Smart TVs via router .conf.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Resolve the `"six"` vs `7` (table `236–254`) vs `10` (`smart-tv-acr-blocklist.txt:11-20`) discrepancy by removing the inaccurate hardcoded numeral `"six"`.
  - *Round 2 (Critique — Pillar A + Pillar D Trust):* Reference `"Samsung ACR tracking hosts"` and link directly to the inspector (`65` total domains in blocklist) cleanly within P2-4a `<aside>` budget.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `Inspect every Samsung Tizen ACR tracking host in our interactive checker and cover unlimited Smart TVs via a single router .conf.`

### Item 3: Section 3 Hardcoded Pricing & Missing Blocklist Link (`line 295`)
- **Before:**
  > `Note: keep otn.samsungcloudcdn.com allowlisted temporarily if you install official Tizen OS firmware updates over Wi-Fi rather than via USB flash drive. SWEEPR VPN automates Samsung, LG, Sony, Roku, and Fire TV sinkholing across 3 devices plus your router from £6.25/mo (£74.99/yr Annual Plan, 14-day money-back guarantee) with the Wi-Fi Radar & Smart-TV Shield add-on (+£14.99/yr).`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Wrap all GBP figures in `data-price` spans, clarify that `smart-tv-acr-blocklist.txt` blocks `otn.samsungcloudcdn.com` by default, and add a direct link to `/smart-tv-acr-blocklist.txt`.
  - *Round 2 (Critique — Pillar A + B7 + Pillar E):* Add `0% Year-2 renewal hikes` and frame in second person (`your`).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `Note: our free 65-domain <a href="/smart-tv-acr-blocklist.txt" class="text-emerald-700 font-semibold underline">/smart-tv-acr-blocklist.txt</a> list blocks <code>otn.samsungcloudcdn.com</code> by default, so allowlist it temporarily when updating Tizen firmware over Wi-Fi (or update via USB). SWEEPR VPN automates Samsung, LG, Sony, Roku, and Fire TV sinkholing across 3 devices plus unlimited routers (<span data-price="annualStr">£74.99</span>/yr — <span data-price="annualPerMonthStr">£6.25</span>/mo flat, 0% renewal hikes, 14-day refund guarantee) with the Wi-Fi Radar &amp; Smart-TV Shield add-on (<span data-price="addonAnnualStr">+£14.99</span>/yr).`

### Item 4: Conversion Banner Add-On Transparency & Unverified Badge (`lines 320-339`)
- **Before:**
  > Body (`322`): `Identify every Samsung display on your home subnet in 30 seconds, then sinkhole gpm.samsungqbe.com and samsungacr.com across 3 devices plus your router for £6.25/mo (£74.99/yr).`
  > CTA (`330`): `Activate Smart-TV Shield →`
  > Badge (`338`): `Full 4K HDR Bitrate`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Disclose `+£14.99/yr` add-on fee on `322`, clarify `330` button (`View VPN + TV Shield Plans ->`), and replace unverified `"Full 4K HDR Bitrate"` (`338`) with `"4K Streaming CDNs Safelisted"`.
  - *Round 2 (Critique — Pillar B4/B7 + Pillar A):* Keep `Download Subnet Auditor` (`326`) clear by adding `(~723 KB Win)` or `"Scan Home Wi-Fi Free"` so desktop visitors recognize the zero-cost entry point.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > Body (`322`): `Find every Samsung TV on your home Wi-Fi in 30 seconds, then block <code>gpm.samsungqbe.com</code> and <code>samsungacr.com</code> across 3 devices plus unlimited routers from <span data-price="annualPerMonthStr">£6.25</span>/mo (<span data-price="annualStr">£74.99</span>/yr) + <span data-price="addonAnnualStr">+£14.99</span>/yr Smart-TV Shield.`
  > CTAs: `Scan Home Wi-Fi Free (~723 KB Win)` (`/download`) | `Get VPN + TV Shield →` (`/order?plan=annual`)
  > Badge (`338`): `4K Streaming CDNs Safelisted`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Truncated JSON-LD `TechArticle.description` (`line 33`) & `<aside>` (`line 392`):** Fixing the broken `"SWEEPR Wi-Fi."` truncation (`33`) and `"all six"` host count mismatch (`392`) touches `#250`-protected structured data and P2-4a `<aside>`. Also covers `title` (`7`), `meta description` (`8`), `H1` (`185–187`), `#direct-answer` (`191–197`, 45w), and `#eeat-author-byline` (`188`).
- **`[TRIBUNAL_CANDIDATE: #129 / #310 / #203]` — Related Guides Link (`line 346`):** Links `/setup/apple-tv-tvos-17-wireguard`, which is slated for 301 consolidation under held workstream `P2-1` (`protected-registry.json:26`).
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 33`):** Unconditionally lists `iOS` (pre-launch) and `Linux` (CLI `.conf` only).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix truncated JSON-LD `TechArticle.description` (`line 33`) & `<aside>` host count mismatch (`line 392`)** (`website/guides/stop-samsung-smart-tv-acr-tracking.html:33, 392`) `[TRIBUNAL_CANDIDATE: #250]`. Complete the broken sentence (`"...SWEEPR Wi-Fi."`) and remove inaccurate `"all six"` count.
2. **[P1 | Effort: Low | Impact: High]** **Fix fixed `.glass-nav` `9px`/`13px`/`29px` `<article>` overlap** (`website/guides/stop-samsung-smart-tv-acr-tracking.html:58, 178` or `website/style.css:119`). Add `pt-24 md:pt-28` on `<main>`.
3. **[P1 | Effort: Low | Impact: High]** **Add `.edge-scroll-mask` to table wrapper (`line 224`) & fix `11` `<24×24px` tap targets at `390px` (`lines 188, 195, 408–416`)**. Eliminates unmasked `396px` vs `340px` mobile table overflow (`withoutMaskCount: 1 -> 0`) and satisfies WCAG 2.2 SC 2.5.8.
4. **[P1 | Effort: Low | Impact: Med]** **Qualify `iOS` pre-launch in JSON-LD `operatingSystem` (`line 33`) and fix `lang="en"` -> `lang="en-GB"` (`line 2`)** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
5. **[P1 | Effort: Low | Impact: Med]** **Wrap `line 295` GBP prices in `data-price` spans, disclose `+£14.99/yr` add-on fee on `lines 214, 322`, and replace unverified `"Full 4K HDR Bitrate"` (`338`)**.
6. **[P2 | Effort: Low | Impact: Med]** **Link `/smart-tv-acr-blocklist.txt` in Section 3 (`line 295`), update `/setup/apple-tv-tvos-17-wireguard` (`346`) once `P2-1` freeze lifts, constrain prose `max-w-[68ch]` (`110ch -> <=68ch`), and refresh stale `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`)** `[TRIBUNAL_CANDIDATE: #129 / #310 / #203]`.
