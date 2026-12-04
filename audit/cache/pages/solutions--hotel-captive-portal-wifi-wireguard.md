# Page Audit: `solutions--hotel-captive-portal-wifi-wireguard`

## 1. Header Metadata
- **Slug:** `solutions--hotel-captive-portal-wifi-wireguard`
- **URL Route:** `/solutions/hotel-captive-portal-wifi-wireguard`
- **File Path:** `website/solutions/hotel-captive-portal-wifi-wireguard.html` (`271` lines, `22,915` B, `inline-dark` template — **P2-1 Held `CONSOLIDATE_301` Candidate**)
- **Category:** `landing-seo`
- **Overall Grade:** **D+**
- **Pillar Grades:** A: **C-** | B: **D+** | C: **D+** | D: **D+** | E: **D+**
- **Viewport Status (M2 Chrome 158 CDP):**
  - `1440×900`: `overflowPx: -15` (`0px` overflow), `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 128ch` (**widest in `/solutions/*` cluster!**, `median: 97ch`, `3` prose blocks `>75ch`), `minContrast: 5.7:1` (`0` real failures), `tap<24: 2` (`tap<44: 7`), `table: 978/980 (ov:false, mask:false)`.
  - `768×1024`: `overflowPx: -15`, `navHeight: 160.6px` (header wraps to 2 rows), `overlapPx: 0`, `maxCharsPerLine: 81ch` (`median: 75ch`, `2` `>75ch`), `tap<24: 2` (`tap<44: 7`), `table: 711/713 (ov:false, mask:false)`.
  - `390×844`: `overflowPx: 0`, `navHeight: 77px`, `overlapPx: 0`, `maxCharsPerLine: 40ch` (`median: 37ch`), `tap<24: 2` (`tap<44: 3`), `table: 348/350 (ov:false, mask:false)`.
  - **Human-UA / Mobile-UA M2 Bugs:** `nav.js:173-199` injects unstyled `.sweepr-pre-copy` button below `<pre>` (`lines 161, 173`) with duplicate `39×39px` SVGs; `nav.js:652` `#mobileInstallHelperSheet` drops into `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **`<h1>` (`line 139`):** `"Hotel Wi-Fi WireGuard Guide (Premier Inn, Travelodge, Hilton): Captive Portals & WireGuard UDP 443"` (`98` chars) — mentions specific UK chains (`Premier Inn, Travelodge, Hilton`), which improves local relevance, yet `.cta-strip` (`line 185`) and table (`line 169`) are generic public-Wi-Fi VPN claims that overlap 3-way with `/public-wifi` and `/guides/public-hotel-airport-wifi-security` (flagged `D-` in `sweeprvpn-master-seo-audit.html:2681`).
- **Proof of Work Gaps:**
  - `.lead` (`line 141`) claims `"Premier Inn, Travelodge, and Hilton cap guest VLANs at 3–10 Mbps per MAC"` with zero measurement citation (`P3-3` unverified).
  - Diagnostic `<pre>` (`line 164`) uses `nslookup whoami.akamai.net 10.64.0.1` — `10.64.0.1` is SWEEPR's **in-tunnel** DNS resolver (not an external hijack detector), and `whoami.akamai.net` returns the tunnel PoP IP rather than diagnosing captive-portal DNS hijacking!
- **Mechanism Over Adjectives:** Accurately pairs `http://neverssl.com` (`line 158`) with `UDP/443` (`nftables UDP 443 -> 51820` is shipped per `protected-registry.json`) and `MTU = 1380` (`line 175`). However, `.card` (`line 158`) claims `"SWEEPR's local ARP monitor to drop hostile rogue-gateway redirects immediately"` — SWEEPR's local scanner *detects* unknown LAN devices/ARP anomalies, it does not automatically block L2 gateway ARP packets at the hotel AP!
- **AI Clichés Detected:** `0` banned buzzwords (`"seamless"`/`"elevate"`), `1` em-dash (`line 185`), but severe semantic cannibalization (`3-way Public Wi-Fi overlap`, `0` GSC impressions).
- **Cross-Page / Product Truth Inconsistencies (`protected-registry.json`):**
  - **`[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]`:** Scheduled in `protected-registry.json` (`held_workstream`) and `sweeprvpn-master-seo-audit.html:2681` to `301` -> `/guides/public-hotel-airport-wifi-security` once GSC `indexed > 47/94`.
  - **`line 25` JSON-LD `SoftwareApplication`:** Lists `"iOS"` without pre-launch qualifier (`#220/#240`) and legacy `/SWEEPRVPN.exe`.
  - **`line 234` Stale Asset Hash:** `nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)
| Principle | Verdict | Evidence & Line/Selector Notes |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`line 144`, 51w) states the correct order (`portal first, then UDP 443`), but the critical warning against Kill Switch deadlock sits buried inside a code comment at `line 173`. |
| **B2. Scannability** | **Fail** | Worst prose line width in cluster: `128ch` max (`median 97ch`) at `1440px`. `.cta-strip` (`line 185`) packs 4 GBP prices + add-on + refund into 1 dense paragraph. |
| **B3. Plain Language for Jargon** | **Needs Work** | `shared L2 wireless broadcast domains` (`141`), `SMB/SSH shares via multicast discovery` (`157`), `Cleartext SNI & DNS`, and `AEAD encrypted` (`169`) overload business travelers trying to sign into Premier Inn Wi-Fi. |
| **B4. Action-Oriented Labels** | **Pass** | `"Lock Down Hotel Wi-Fi"` (`188`), `"Read Hotel Security Guide"` (`189`), `"Audit Hotel Wi-Fi →"` (`209`) are clear verb-first labels. |
| **B5. Outcomes Over Features** | **Needs Work** | Bento (`lines 151–153`) uses backend labels (`Throttled Port Space`, `Encapsulation Tuning`) instead of traveler outcomes (`Pass hotel firewalls on port 443`). |
| **B6. Progressive Disclosure** | **Needs Work** | Captive-portal login (`neverssl.com`, `158`) is split from the WireGuard config warning (`173`), forcing readers to piece together the safe sequence. |
| **B7. Helpful Microcopy at Friction** | **Fail** | **Captive Portal Chicken-and-Egg Trap:** When Kill Switch / `AllowedIPs = 0.0.0.0/0` (`line 180`) is active before connecting to hotel Wi-Fi, the Premier Inn/Hilton splash page fails to load (`DNS/HTTP blocked`). Only a faint `# ... (run AFTER splash login)` comment at `line 173` warns the user, with zero step-by-step recovery if they are already stuck offline! Also `nslookup whoami.akamai.net 10.64.0.1` (`164`) misleads users on how to test portal DNS. |
| **B8. Consistent Voice & Tone** | **Needs Work** | Mixes terse RFC phrasing (`L2 wireless broadcast domains`) with travel-marketing `.cta-strip` (`185`). |
| **B9. Conversational "You/Your"** | **Needs Work** | `lines 139–181` use abstract third-person (`"fellow guests"`, `"laptops"`) with zero `"you/your"` outside `line 206`. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `Premier Inn, Travelodge, and Hilton` (`7, 139, 141, 144`) and `MTU 1380 + UDP 443` (`7, 139, 144, 153, 173, 175, 179, 206`) while overlapping heavily with `/guides/public-hotel-airport-wifi-security` (`line 189`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & AI Tells:** `inline-dark` shell with pill badge (`138`), 3-card `.grid-3` (`150–154`), and gradient `.cta-strip` (`59`). High visual monotony vs `/guides/public-hotel-airport-wifi-security` (`glass-nav/TW` canonical target).
- **Live M2 Visual Defects:**
  - `128ch` prose width (`1440px`) — widest single line measure across all 23 `/solutions/*` pages.
  - Human-UA `<pre>` dual-SVG `39×39px` copy button (`nav.js:173-199`) on `lines 161, 173`.
  - Mobile human-UA `#mobileInstallHelperSheet` (`nav.js:652`) drops to static position below `<footer>`.
  - `768px` header wraps to `160.6px`; `<table>` (`167`) lacks `.edge-scroll-mask`.
  - Footer (`230`) has stray `|` and omits `/terms` and `/warrant-canary`.

### What to Delete / Cut
1. **Flag entire route for `P2-1` consolidation (`301` -> `/guides/public-hotel-airport-wifi-security`) post-GSC gate (`>47/94` indexed)** — eliminates 3-way Public Wi-Fi cannibalization.
2. **Delete `nslookup whoami.akamai.net 10.64.0.1` (`line 164`)** — testing `10.64.0.1` only works *after* the WireGuard tunnel is up and does not diagnose captive-portal hijacking.
3. **Cut unverified `"3–10 Mbps per MAC"` (`line 141`)** — replace with accurate behaviour (`per-device bandwidth caps and blocked VPN ports`).
4. **Cut overclaiming `"drop hostile rogue-gateway redirects immediately"` (`line 158`)** — SWEEPR alerts on unknown LAN devices; WireGuard encrypts traffic over the hostile AP.
5. **Cut duplicated pricing prose (`line 185`) & stray footer `|` (`line 230`)**, and qualify `iOS` in `line 25`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology
| Category | Law | Status | Page-Specific Evidence |
|---|---|---|---|
| **Perception (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Unstyled dual-SVG `<pre>` copy button (`nav.js:173-199` on `161, 173`) and `128ch` wide text (`1440px`) weaken visual craft. |
| | 2. Common Region | **Pass** | `.card` (`157`), `.cta-strip` (`183`), and `<aside>` (`201`) form distinct regions. |
| | 3. Proximity | **Needs Work** | `768px` nav wraps (`160.6px`), separating nav items vertically. |
| | 4. Prägnanz | **Needs Work** | `.cta-strip` (`183`) and `<aside>` (`201`) both pitch hotel Wi-Fi safety + `/download` within 18 lines. |
| | 5. Similarity | **Needs Work** | Mixed link styling between `#direct-answer` (`#34d399`), `.card` (`158` unstyled `<code>`), and `<ul>` (`#38bdf8`). |
| | 6. Uniform Connectedness | **Pass** | `.grid-3` stat boxes (`150–154`) share consistent bordered cards. |
| | 7. Von Restorff | **Needs Work** | Multiple emerald `.btn` links (`110, 188, 209`) plus `Install Now` (`133`) split focal emphasis. |
| **Memory & Decision (14)** | 8. Choice Overload | **Needs Work** | `.cta-strip` (`185`) dumps 4 prices + add-on + 2 links, followed by 4 manual links (`194–199`) and 2 `<aside>` links (`209–210`). |
| | 9. Chunking | **Needs Work** | Captive-portal login (`158`), diagnostic shell (`161`), and WireGuard config (`173`) aren't chunked into a clear 1-2-3 traveler sequence. |
| | 10. Cognitive Bias | **Pass** | Framing around real UK chains (`Premier Inn, Travelodge, Hilton`) triggers immediate situational recognition. |
| | 11. Cognitive Load | **Fail** | `128ch` desktop prose (`1440px`) + jargon (`L2 broadcast domains`, `AEAD`, `SMB/SSH multicast`) + chicken-and-egg portal ordering confusion (`158 vs 173`). |
| | 12. Flow | **Fail** | Nav `"Free 30s Wi-Fi Scanner"` (`106`) routes to `/download` instead of `/tools/whats-on-my-wifi`, while `<aside>` (`209`) routes `"Audit Hotel Wi-Fi →"` to `/tools/whats-on-my-wifi` (contradictory!). |
| | 13. Goal-Gradient | **Needs Work** | Missing a clean Step 1 -> Step 2 -> Step 3 checklist for clearing the hotel splash page before turning on VPN. |
| | 14. Hick's Law | **Needs Work** | Competing paths across `/download` (`188, 210`), `/guides/public-hotel-airport-wifi-security` (`189`), and `/tools/whats-on-my-wifi` (`209`). |
| | 15. Mental Model | **Fail** | Fails to explain **why** a VPN must stay **OFF** until the browser finishes the hotel splash screen (`AllowedIPs = 0.0.0.0/0` blocks local `10.x`/`172.16.x` captive portal DNS/redirects) and overstates ARP blocking vs ARP detection (`158`). |
| | 16. Miller's Law | **Pass** | 3 bento cards (`150–154`), 3 table rows (`169`), 4 cross-links (`194–199`). |
| | 17. Peak-End Rule | **Needs Work** | Ends on static `#mobileInstallHelperSheet` (`nav.js:652`) under mobile human UA and footer missing `/terms` (`218–233`). |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`142`) and `.cta-strip` (`183`) draw attention cleanly. |
| | 19. Serial Position | **Needs Work** | Key `"Clear splash page first"` warning (`173`) is buried mid-page in a code comment instead of the opening step. |
| | 20. Working Memory | **Needs Work** | User has to remember `neverssl.com` (`158`), `UDP/443`, `MTU 1380`, and `after splash login` (`173`) across separate blocks. |
| | 21. Zeigarnik Effect | **Pass** | `"Audit Hotel Wi-Fi →"` (`209`) creates an immediate next action after reading about neighbor snooping. |
| **System (9)** | 22. Doherty Threshold | **Pass** | `22.9 KB` static HTML loads cleanly without external CSS/JS blockers. |
| | 23. Fitts's Law | **Fail** | `390px`: `2` targets `<24px` (`tap44: 3` — `/warrant-canary` `22px` at `140`, `#direct-answer` link `18px` at `146`). `768/1440px`: `7` targets `<44px`. |
| | 24. Jakob's Law | **Fail** | Nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download` while `<aside>` (`209`) links to `/tools/whats-on-my-wifi`; footer omits `/terms`. |
| | 25. Occam's Razor | **Needs Work** | Page itself duplicates `/guides/public-hotel-airport-wifi-security` (`P2-1` consolidation target). |
| | 26. Paradox of Active User | **Fail** | Travelers skimming straight to WireGuard `.conf` (`173–181`) or clicking Connect with Kill Switch on get locked out of the hotel login screen. |
| | 27. Pareto Principle | **Pass** | Focuses rightly on UDP `443` + `MTU 1380`, the two settings needed behind hotel firewalls. |
| | 28. Parkinson's Law | **Needs Work** | `128ch` prose and duplicated pricing sentence (`185`) slow reading. |
| | 29. Postel's Law | **Needs Work** | Recommends `http://neverssl.com` (`158`) without noting built-in OS triggers (`captive.apple.com` / `msftconnecttest.com` / `192.168.1.1`) if `neverssl.com` is cached. |
| | 30. Tesler's Law | **Needs Work** | Doesn't clarify GL.iNet travel router (`197`) vs laptop client for Fire TV/Apple TV in hotel rooms (where captive portal MAC cloning is required). |
| **Interaction (4)** | 31. Information Scent | **Fail** | `line 106` (`/download` labeled as Scanner) and `line 210` (`"Download Travel Client"` -> `/download` without noting iOS pre-launch) create broken scent. |
| | 32. Visibility of System Status | **Fail** | Human-UA `<pre>` copy button (`nav.js:173-199`) displays both copy and checkmark SVGs at once (`39×39px`). |
| | 33. Error Prevention | **Fail** | Missing prominent pre-tunnel warning: *"Pause Kill Switch / VPN until hotel Wi-Fi splash screen says Connected — otherwise the login page will time out."* |
| | 34. Fogg Behavior Model | **Needs Work** | Urgent hotel-room trigger, but Kill Switch deadlock + confusing `nslookup ... 10.64.0.1` (`164`) lower ability. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle:** **Discovery** overlaps directly with `/guides/public-hotel-airport-wifi-security` (`P2-1` consolidation); **Onboarding** misses the pre-tunnel captive-portal Kill Switch trap (`173–180`) and travel-router MAC cloning edge case.
- **4 SaaS Concepts:**
  - *Time to Value:* Drops sharply if a traveler hits a stalled Premier Inn/Hilton splash page with Kill Switch enabled (`lines 173–180`).
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`line 228`), yet body lacks a `"Stuck on hotel login page? Disconnect VPN -> open http://neverssl.com -> reconnect on UDP 443"` recovery flow.
  - *Lifecycle Messaging Alignment:* Matches canonical GBP prices & 3-device limit (`185`), except `iOS` JSON-LD (`25`) and `<aside>` `"Download Travel Client"` (`line 210`).
  - *Involuntary Churn Prevention:* `.cta-strip` (`line 185`) states `£1.99 first month (£12.49 regular)` and `"14-day refund covered"`, **but** omits `1-click cancellation` and `0% Year-2 renewal price-lock` messaging for intermittent business travelers; additionally, hotel Kill Switch lockouts (`line 173`) and unflagged iOS pre-launch status behind `"Download Travel Client"` (`line 210`) risk early Day-1 abandonment and refund churn.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow, but `128ch` max prose (`1440px`), `160.6px` wrapped header (`768px`), missing `.edge-scroll-mask` (`167`), and static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony & Compliance:** `G-7D28EEMNXX` disclosed (`90–96`), `SWEEPR VPN (UK Sole Trader)` accurate (`98, 140, 217`), **missing `/terms` in `<footer>` (`218–232`)**. Ad-policy safe (`AGENTS.md` Principle 2: hotel Wi-Fi encryption & port 443 stability only).
- **CWV / SEO / WCAG 2.2 AA & CI Gate:** Title `49c`, Desc `141c`, `#direct-answer` `51w`, `0` `FAQPage`/`HowTo`. `2` `<24px` mobile tap targets (`140, 146`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<h1>` + `.lead` (`lines 139, 141`)
- **Before:**
  - `H1 (line 139)`: `"Hotel Wi-Fi WireGuard Guide (Premier Inn, Travelodge, Hilton): Captive Portals & WireGuard UDP 443"` (`98c`)
  - `.lead (line 141)`: `"Budget and business hotels including Premier Inn, Travelodge, and Hilton cap guest VLANs at 3–10 Mbps per MAC, block non-HTTP ports, and leave room neighbors on shared L2 wireless broadcast domains vulnerable to ARP spoofing."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Shorten H1, remove unverified `"3–10 Mbps"` (`P3-3`), and translate `"shared L2 wireless broadcast domains"` (`B3`).
  - *Round 2 (Critique — Pillar A, B1, B3, B9):* Switch to `"you/your"` voice and lead with the 2-step hotel sequence (portal login first, then UDP 443 tunnel).
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `H1`: `"Premier Inn, Travelodge & Hilton Wi-Fi: Captive Portals on UDP 443"` (`66` chars)
  - `.lead`: `"Hotel guest Wi-Fi often blocks standard VPN ports and puts nearby rooms on the same open wireless network. Once you clear the hotel login screen, running WireGuard over UDP 443 locks down your traffic against local snooping."`

### Item 2: `#direct-answer` (`line 144`, `40–60` words)
- **Before (`51` words):** `"Authenticate through the hotel splash portal first, then launch SWEEPR VPN over WireGuard UDP 443 (lon01.wg.sweeprvpn.com, MTU 1380, 10.64.0.1 DNS) to route securely past hospitality port restrictions and per-MAC throttling. ChaCha20 encryption isolates laptops from shared guest-floor ARP snooping across Premier Inn, Travelodge, and Hilton Wi-Fi networks across three travel devices."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Keep `40–60` word constraint (`45w`), put the Kill Switch warning inline so travelers don't lock themselves out of the splash screen.
  - *Round 2 (Critique — Pillar A, B3, B7, CI Gate):* Confirm accurate claim (ChaCha20 encrypts traffic over shared APs; doesn't falsely claim L2 ARP blocking).
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`45` words):** `"Keep VPN and Kill Switch paused until you sign into the hotel splash page, then connect SWEEPR VPN over UDP 443 (lon01.wg.sweeprvpn.com, MTU 1380, 10.64.0.1 DNS). ChaCha20 encryption shields your laptop from neighboring-room packet snooping across Premier Inn, Travelodge, and Hilton Wi-Fi on three devices."`

### Item 3: `.card` Mechanism + Diagnostic `<pre>` (`lines 157–158, 161–164`)
- **Before:**
  - `line 158`: `"First authenticate through the captive splash portal (http://neverssl.com), then engage UDP/443 encapsulation plus SWEEPR's local ARP monitor to drop hostile rogue-gateway redirects immediately."`
  - `lines 161–164`: `# 1. Inspect local gateway ARP entry prior to connecting / arp -a / # 2. Authenticate splash screen, then validate DNS privacy / nslookup whoami.akamai.net 10.64.0.1`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix inaccurate `"drop hostile rogue-gateway redirects immediately"` (`Pillar A`) and broken `nslookup ... 10.64.0.1` (`B7`).
  - *Round 2 (Critique — B3, B7, Error Prevention):* Add explicit splash-page recovery sequence (`http://neverssl.com` + Kill Switch off first) and test real `/tools/leak-test` or `ipconfig /all` rather than confusing `10.64.0.1` nslookup.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 158`: `"Step 1: Pause your VPN/Kill Switch and open http://neverssl.com to finish the hotel splash login. Step 2: Connect over UDP 443 (lon01.wg.sweeprvpn.com:443) so all traffic is encrypted end-to-end, then run SWEEPR's 30-second local scanner to flag unfamiliar devices on your floor."`
  - `lines 161–164`:
    `# 1. BEFORE connecting VPN: verify gateway IP & clear splash login at http://neverssl.com`
    `arp -a`
    `# 2. AFTER connecting UDP/443 tunnel: confirm DNS points only to 10.64.0.1`
    `nslookup sweeprvpn.com`

### Item 4: `.cta-strip` (`line 185`) + `<aside>` CTA (`line 210`)
- **Before:**
  - `line 185`: `"Protect frequent work trips for £1.99 first month (£12.49 regular), save 35% semi-annually at £48.99, or grab our annual tier at £74.99 (50% off) plus +£14.99/yr Wi-Fi Radar & Smart-TV ACR blocker for 3 travel devices — 14-day refund covered."`
  - `line 210`: `"Download Travel Client"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Trim redundant 4-tier pricing wall (`B2`, `Hick's Law`) and clarify OS support on `line 210` (`CRM #220/#240` iOS pre-launch).
  - *Round 2 (Critique — B4, B7, B10):* Keep `£1.99` intro + `£74.99/yr` anchor + `14-day refund` cleanly separated.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 185`: `"Protect your hotel sessions from £1.99 for Month 1 (renews £12.49/mo) or lock £74.99/yr (50% off, 0% renewal hike) across 3 travel devices + router. Backed by a 14-day refund guarantee."`
  - `line 210`: `"Get Windows / Android App"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` — `protected-registry.json:26` & `sweeprvpn-master-seo-audit.html:2681`: Held `CONSOLIDATE_301` -> `/guides/public-hotel-airport-wifi-security` (`0` GSC impr, 3-way Public Wi-Fi overlap; locked until GSC `indexed > 47/94`).
- `[TRIBUNAL_CANDIDATE: CRM_220_240_IOS_PRELAUNCH]` — `line 25` JSON-LD `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier; `line 210` `"Download Travel Client"` lacks iOS `.conf` QR distinction.
- `[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — `line 141` claims `"3–10 Mbps per MAC"` without source trace.
- `[TRIBUNAL_CANDIDATE: CI_GATE_DIRECT_ANSWER_40_60]` — `#direct-answer` rewrite (`45w`) remains strictly within `40–60` words.

---

## 9. Actionable Fixes
1. **[P2-Held] Execute P2-1 `301` Redirect to `/guides/public-hotel-airport-wifi-security` Post-Gate** (`Effort: Low`, `Impact: High`) — `protected-registry.json:26` & `website/server.mjs`: Once GSC `indexed > 47/94`, consolidate this page into `/guides/public-hotel-airport-wifi-security` (preserving Premier Inn/Travelodge/Hilton captive-portal section there).
2. **[P1] Fix `inline-dark` `<pre>` dual-SVG copy button & static `#mobileInstallHelperSheet`** (`Effort: Low`, `Impact: High`) — `lines 26-82, 234` & `website/nav.js:173-199,652`: Style `.sweepr-pre-copy` and `#mobileInstallHelperSheet`, bump `nav.js?v=91af9eb5`.
3. **[P1] Fix Captive-Portal Kill-Switch Deadlock & Broken `nslookup 10.64.0.1` Microcopy** (`Effort: Low`, `Impact: High`) — `lines 144, 158, 161–164, 173`: Place explicit `"Pause VPN/Kill Switch until splash login finishes"` instructions before `<pre>` config and replace `nslookup whoami.akamai.net 10.64.0.1`.
4. **[P1] Fix Nav `"Free 30s Wi-Fi Scanner"` scent, `128ch` measure, table mask & `<24px` taps** (`Effort: Low`, `Impact: Med`) — `lines 58, 60, 106, 140, 146, 167`: Point `line 106` to `/tools/whats-on-my-wifi`, cap prose at `68ch`, wrap `<table>` in `.edge-scroll-mask`, enlarge mobile byline/tool link tap targets to `>=44px`, and fix `768px` header wrap.
5. **[P2] Apply Phase 3B rewrites, qualify `iOS` JSON-LD (`line 25`), & fix footer** (`Effort: Low`, `Impact: Med`) — `lines 25, 139, 141, 185, 210, 218–232`: Remove stray `|` (`230`) and add `/terms` + `/warrant-canary`.
