# Page Audit: `solutions--nhs-guest-wifi-voip-teams-zoom-jitter`

## 1. Header Metadata
- **Slug:** `solutions--nhs-guest-wifi-voip-teams-zoom-jitter`
- **URL Route:** `/solutions/nhs-guest-wifi-voip-teams-zoom-jitter`
- **File Path:** `website/solutions/nhs-guest-wifi-voip-teams-zoom-jitter.html` (`272` lines, `22,768` B, `inline-dark` template)
- **Category:** `landing-seo`
- **Overall Grade:** **C-**
- **Pillar Grades:** A: **C-** | B: **D+** | C: **D+** | D: **C-** | E: **D+**
- **Viewport Status (M2 Chrome 158 CDP):**
  - *Waiting-room desktop (`1440×900`):* Scroll width `1425px` (`-15px` X-margin); sticky top bar `77px` (`0px` overlap); four paragraphs stretch beyond `75ch` (`109ch` peak, `93ch` median readability); contrast stays `>=5.7:1` (`0` real failures); `7` controls under `44px` (`2` below `24px`); `Guest Clinical VLAN Connectivity Summary` spans `978px` of `980px` (`ov:false, mask:false`).
  - *Tablet view (`768×1024`):* Width `753px` (`-15px` delta); wrapped header inflates to `160.6px` (`0px` overlap); `3` wide prose containers (`82ch` peak, `76ch` median); `7` controls `<44px` (`2 <24px`); table `711px` in `713px` (`ov:false, mask:false`).
  - *Phone waiting-room (`390×844`):* Zero horizontal bleed (`390px`, `0px` overflow); `77px` bar (`0px` overlap); narrow `41ch` peak / `38ch` median lines; `3` controls `<44px` including `2` under `24px` (`140` byline, `146` `#direct-answer` link); table `348px` in `350px` (`ov:false, mask:false`).
  - **Real-Browser `nav.js` Defects:** Non-webdriver Chrome (`nav.js:173-199`) attaches unstyled `.sweepr-pre-copy` triggers beneath `captive.apple.com` (`161`) and `UDP 443` (`172`) snippets showing twin `39×39px` SVGs; mobile UA drops `#mobileInstallHelperSheet` (`652`) inline beneath `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **`<h1>` (`line 139`):** `"How to Fix Microsoft Teams, Zoom & VoIP Jitter on NHS & Hospital Guest Wi-Fi Using Low-Latency WireGuard"` (`104` chars) — identical template structure to `ee`, `brsk`, `toob`.
  - **`<meta description>` (`lines 7, 13, 21`):** Literally repeats `"How to Fix Microsoft Teams, Zoom & VoIP Jitter on NHS & Hospital Guest Wi-Fi (AS-GUEST-WLAN) using low-latency WireGuard."` (`121c`) — reads like an unedited H1 clone, and `"AS-GUEST-WLAN"` is a synthetic placeholder ASN rather than a real BGP ASN (unlike `AS12576` on EE or `AS5607` on Sky!).
- **Proof of Work Gaps:**
  - Table (`line 168`) cites `"Bursty packet loss > 4%"` (`P3-3` unverified figure) and `"Stable low-jitter fq_codel queue"` with zero hospital Wi-Fi capture trace.
- **Mechanism Over Adjectives:** Accurately describes hospital guest firewall blocking of `UDP 500/4500/51820` (`line 151`) and traversal via SWEEPR's `UDP 443` listener (`line 178`), plus `MTU 1380` (`174`).
- **AI Clichés Detected:** `0` banned buzzwords (`"seamless"`/`"elevate"`), `0` em-dashes — however, **synthetic `"AS-GUEST-WLAN"` (`lines 7, 13, 21`)** and H1 cloning (`line 139`) are clear pSEO generation tells.
- **Cross-Page / Product Truth Inconsistencies (`protected-registry.json` & Trust/Compliance):**
  - **NHS Clinical / HSCN Scope Risk (`lines 138, 141, 156, 158`):** Badge says `"HSCN Edge"`, `.lead` mentions `"frozen consultation screens and garbled telehealth audio"`, and `<h2>` (`156`) says `"Encrypted Telehealth & Staff Personal Device Calls"`. SWEEPR VPN is a consumer UK Sole Trader VPN — **not** NHS DSPT/HSCN-accredited clinical infrastructure. Copy must clearly scope this to *personal visitor, patient, and staff off-duty/guest-Wi-Fi calls* without implying clinical HSCN compliance!
  - **`line 25` JSON-LD `SoftwareApplication`:** Lists `"iOS"` without pre-launch qualifier (`#220/#240`) and legacy `/SWEEPRVPN.exe`.
  - **`line 188` `.cta-strip` Secondary CTA:** Links to `/public-wifi` (held `P2-1 CONSOLIDATE_301` candidate).
  - **`line 235` Stale Asset Hash:** `nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)
| Principle | Verdict | Evidence & Line/Selector Notes |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`line 144`, 45w) puts `UDP 443` upfront, but `<meta desc>` (`line 7`) and `<h1>` (`line 139`, 104c) bury `"UDP 443"` behind a cloned `"How to Fix..."` template. |
| **B2. Scannability** | **Needs Work** | `109ch` max prose (`median 93ch`) at `1440px`; `.cta-strip` (`line 184`) packs 4 GBP prices + add-on + refund into 1 dense paragraph. |
| **B3. Plain Language for Jargon** | **Fail** | Uses `Wi-Fi Spark / HSCN Edge`, `UDP/443 Capsule` (`138`), `STUN/TURN media exchanges`, `symmetric NAT policies` (`157`), and `open guest PSK` (`168`) for patients, visitors, and staff sitting in a hospital waiting room. |
| **B4. Action-Oriented Labels** | **Pass** | `"Encrypt Clinic Guest Wi-Fi"` (`187`), `"Probe Guest Hotspot →"` (`210`), `"Get Desktop / APK"` (`211`) are clear and honest. |
| **B5. Outcomes Over Features** | **Needs Work** | Bento (`lines 151–153`) uses backend terms (`Tunnel Transport`, `UK Sovereign PoP`) rather than visitor outcomes (`Connect where standard VPNs get blocked`). |
| **B6. Progressive Disclosure** | **Needs Work** | Doesn't place the captive-portal login step (`Accept Wi-Fi Spark terms in browser first`) ahead of the `.conf` block (`172`). |
| **B7. Helpful Microcopy at Friction** | **Fail** | `lines 162–163`: `curl -I http://captive.apple.com/hotspot-detect.html` + `wg show all endpoint` fails both Windows/Android users (`wg show` is Linux CLI only, and an Apple URL confuses Windows patients) AND ignores the real friction: **Wi-Fi Spark / NHS guest portals disconnect VPNs unless you accept the browser terms page *before* toggling WireGuard ON** (plus some trusts block all outbound UDP 443 except HTTP/TCP, which SWEEPR cannot bypass without TCP 443!). |
| **B8. Consistent Voice & Tone** | **Needs Work** | Shifts between consumer waiting-room empathy (`157`) and clinical/HSCN jargon (`138, 156`) + promotional pricing (`184`). |
| **B9. Conversational "You/Your"** | **Needs Work** | Zero `"you/your"` across `lines 139–190` (`"hundreds of concurrent patients"`, `"personal patient/clinician browsing"`). |
| **B10. Eliminate Redundancy** | **Needs Work** | `<meta desc>` (`7`) nearly duplicates `<h1>` (`139`), and `UDP 443` / `MTU 1380` repeats across every block. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Clinical-Scope & Waiting-Room Layout Defects:**
  - `109ch` wide waiting-room paragraphs (`1440px`), `104`-char cloned `<h1>` (`139`), pill badge (`138`), `.grid-3` cards (`150–154`), and gradient strip (`59`) carry heavy `inline-dark` template weight.
  - Real-UA `nav.js:173-199` draws twin `39×39px` SVG buttons under `161` and `172` code boxes; mobile UA puts `#mobileInstallHelperSheet` (`652`) statically beneath `<footer>`; `768px` header stacks to `160.6px`.
  - Unmasked `Guest Clinical VLAN Connectivity Summary` (`166`, `348/350px`), `22px`/`18px` mobile links (`140, 146`), stray pipe (`231`), and missing `/terms` + `/warrant-canary` (`219–233`) weaken trust.

### What to Delete / Cut
1. **Remove synthetic ASN `"(AS-GUEST-WLAN)"` (`lines 7, 13, 21`) and `"HSCN Edge"` badge (`line 138`)** — neither reflects a real BGP ASN nor SWEEPR's consumer scope.
2. **Eliminate `"Telehealth"` / `"consultation screens"` medical framing (`lines 141, 156`)** — clarify this covers personal patient, visitor, and off-duty staff calls on guest hotspots rather than NHS DSPT/HSCN clinical IT.
3. **Replace `curl -I http://captive.apple.com/hotspot-detect.html` and `wg show all endpoint` (`lines 162–163`)** with browser splash-login guidance plus `/tools/isp-throttling-test`.
4. **Strip unsourced `"Bursty packet loss > 4%"` (`line 168`)** (`P3-3`).
5. **Simplify 4-tier pricing paragraph (`line 184`), drop stray `|` (`line 231`), qualify `iOS` (`line 25`), and trim `104c` `<h1>` (`line 139`).**

---

## 5. Pillar D — 34 UI/UX Laws & Psychology
| Category | Law | Status | Page-Specific Evidence |
|---|---|---|---|
| **Perception (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Twin-SVG copy triggers (`nav.js:173-199` on `161, 172`) undermine polish for hospital visitors seeking reliable calls. |
| | 2. Common Region | **Pass** | Distinct containers frame `#direct-answer` (`142`), `Wi-Fi Spark` analysis (`157`), `.cta-strip` (`182`), and `<aside>` (`202`). |
| | 3. Proximity | **Needs Work** | Two-row `160.6px` header wrap at `768px` crowds top-bar links vertically. |
| | 4. Prägnanz | **Needs Work** | Stacking `.cta-strip` (`182`) and `<aside>` (`202`) creates redundant bottom banners around `195`. |
| | 5. Similarity | **Needs Work** | Link hues shift inconsistently across `#direct-answer` (`#34d399`), related guides (`#38bdf8`), and footer (`#38bdf8`). |
| | 6. Uniform Connectedness | **Pass** | Dark border styling binds the three `.grid-3` feature cards (`150–154`) cleanly. |
| | 7. Von Restorff | **Needs Work** | Multiple emerald buttons (`110`, `187` `"Encrypt Clinic Guest Wi-Fi"`, `210` `"Probe Guest Hotspot"`) plus `Install Now` (`133`) dilute primary CTA prominence. |
| **Memory & Decision (14)** | 8. Choice Overload | **Needs Work** | Four GBP tiers (`184`) plus two `.cta-strip` buttons (`187–188`), four guides (`Eduroam`, `EE`, `Windows 11`, `WebRTC`, `196–199`), and two `<aside>` links (`210–211`) pack too many options. |
| | 9. Chunking | **Needs Work** | Unbroken pricing copy (`184`) and unnumbered portal-to-tunnel steps (`157–172`) slow mobile reading. |
| | 10. Cognitive Bias | **Needs Work** | Fake `"AS-GUEST-WLAN"` (`7`) and implied `"HSCN Edge"` / `"Telehealth"` authority (`138, 156`) risk immediate credibility loss. |
| | 11. Cognitive Load | **Fail** | Wide `109ch` paragraphs (`1440px`), networking acronyms (`STUN/TURN`, `symmetric NAT`, `PSK`, `HSCN`), and Apple/Linux CLI (`162–163`) burden stressed hospital visitors. |
| | 12. Flow | **Needs Work** | Top nav `"Free 30s Wi-Fi Scanner"` (`106`) leads to `/download` rather than `/tools/whats-on-my-wifi`. |
| | 13. Goal-Gradient | **Needs Work** | Lacks a numbered 1-2-3 waiting-room splash-screen sequence ahead of the `.conf` snippet. |
| | 14. Hick's Law | **Needs Work** | Competing actions span `Encrypt Clinic Guest Wi-Fi` (`187`), `/public-wifi` (`188`), `Probe Guest Hotspot` (`210`), and `Get Desktop / APK` (`211`). |
| | 15. Mental Model | **Fail** | Blurs personal guest-Wi-Fi use with NHS clinical IT (`138, 156`) and hides that hospital firewalls blocking **all** UDP defeat WireGuard (no TCP 443 fallback). |
| | 16. Miller's Law | **Pass** | Keeps `3` bento boxes (`150–154`), `3` VLAN table rows (`168`), and `5` top links (`106–110`) within working-memory limits. |
| | 17. Peak-End Rule | **Needs Work** | Mobile UAs end with `#mobileInstallHelperSheet` stuck below `<footer>` (`nav.js:652`) and no `/terms` link (`219–233`). |
| | 18. Selective Attention | **Pass** | `#direct-answer` (`142`) and `Guest Clinical VLAN Connectivity Summary` (`166–168`) spotlight `UDP 443` cleanly. |
| | 19. Serial Position | **Needs Work** | Wordy `104c` `<h1>` (`139`) pushes WireGuard / port 443 all the way to word 16. |
| | 20. Working Memory | **Needs Work** | Patients must retain portal acceptance ordering (`161`) separately while copying `.conf` settings (`172`). |
| | 21. Zeigarnik Effect | **Pass** | `"Probe Guest Hotspot →"` (`210`) nudges visitors to check port/speed blocks before installing. |
| **System (9)** | 22. Doherty Threshold | **Pass** | Lean `22.8 KB` single-file payload opens quickly over throttled guest APs. |
| | 23. Fitts's Law | **Fail** | Mobile `390px` leaves `#eeat-author-byline` (`140`, `22px`) and `#direct-answer` (`146`, `18px`) below `24px` (`tap44: 3`), while `768/1440px` show `7 <44px`. |
| | 24. Jakob's Law | **Fail** | Header `"Free 30s Wi-Fi Scanner"` (`106`) points unexpectedly to `/download` instead of `/tools/whats-on-my-wifi`, and footer omits `/terms`. |
| | 25. Occam's Razor | **Needs Work** | Adjacent `.cta-strip` (`182`) and `<aside>` (`202`) repeat intent, while `<meta desc>` (`7`) mirrors `<h1>`. |
| | 26. Paradox of Active User | **Needs Work** | Waiting-room visitors jumping to `<pre>` (`162–163`) hit `captive.apple.com` curl and Linux `wg show`, unusable on Windows/Android handsets. |
| | 27. Pareto Principle | **Pass** | Focuses on `UDP 443` traversal and `MTU 1380` right inside `#direct-answer` (`144`). |
| | 28. Parkinson's Law | **Needs Work** | Overlong `104c` headline and `109ch` desktop copy slow rapid triage. |
| | 29. Postel's Law | **Needs Work** | Diagnostic `<pre>` (`162–163`) ignores the Windows/Android audience promoted right below at `Get Desktop / APK` (`211`). |
| | 30. Tesler's Law | **Needs Work** | Doesn't state that Windows/Android apps already handle UDP 443 selection without manual `.conf` edits. |
| **Interaction (4)** | 31. Information Scent | **Fail** | `106` (`/download` as Scanner), held P2-1 `/public-wifi` (`188`), and `211` (`"Get Desktop / APK"` omitting iOS QR pairing) break scent. |
| | 32. Visibility of System Status | **Fail** | Real Chrome (`nav.js:173-199`) shows `.icon-copy` and `.icon-check` together (`39×39px`) on `<pre>` triggers (`161, 172`). |
| | 33. Error Prevention | **Fail** | Fails to warn users to accept `Wi-Fi Spark` splash terms *before* enabling Kill Switch / WireGuard, and omits TCP-only hospital firewall limits. |
| | 34. Fogg Behavior Model | **Needs Work** | Motivation is urgent for private patient/staff calls, **but** clinical jargon, wrong-OS CLI, and captive-portal deadlocks hurt ability. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle:** Captures genuine UK **Discovery** traffic (`Wi-Fi Spark` hospital guest APs), **but** synthetic `"AS-GUEST-WLAN"` (`7`) and ambiguous `"HSCN Edge"` / `"Telehealth"` labels (`138, 156`) erode **Evaluation** trust; **Onboarding** (`211` `"Get Desktop / APK"`) surfaces Windows/Android well while omitting macOS and iOS `.conf` QR pairing.
- **4 SaaS Concepts:**
  - *Time to Value:* Degraded by captive-portal lockups when visitors toggle Kill Switch before clicking through `Wi-Fi Spark` terms (`161–163`).
  - *Self-Serve to Support Handoffs:* Links `/support` (`229`) and `/tools/isp-throttling-test` (`210`), **but** needs plain guidance to switch onto 4G/5G mobile data when a Trust firewall blocks every UDP port (`no TCP 443 fallback`) instead of showing `captive.apple.com` + `wg show` (`162–163`).
  - *Lifecycle Messaging Alignment:* Aligns with canonical GBP tiers and 3-device policy (`184`), aside from unqualified `iOS` JSON-LD (`25`) and `Get Desktop / APK` (`211`) missing macOS/iOS QR wording.
  - *Involuntary Churn Prevention:* `.cta-strip` (`184`) lists `£1.99 first month (£12.49 regular monthly)` and `"14-day refund promise"`, yet leaves out `1-click cancellation`, `0% Year-2 renewal price-lock`, and an upfront UDP-only firewall boundary—exposing waiting-room subscribers on UDP-blocked trusts to immediate non-connection and refund churn.
- **Responsiveness (`1440 / 768 / 390`):** Zero X-bleed; `109ch` max lines (`1440px`); `160.6px` wrapped bar (`768px`); missing `.edge-scroll-mask` (`166`); static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony & Compliance:** GA4 `G-7D28EEMNXX` disclosed (`90–96`); `SWEEPR VPN (UK Sole Trader)` canonical (`98, 140, 218`); **footer (`219–233`) skips `/terms`**; ad-policy compliant (`AGENTS.md` Principle 2) once clinical/telehealth wording (`156`) narrows strictly to *personal devices on guest Wi-Fi*.
- **CWV / SEO / WCAG 2.2 AA & CI Gate:** Title **`60c`** (at exact ceiling—preserve `<=60c`), Desc `121c`, `#direct-answer` `45w` (`40–60`), zero `FAQPage`/`HowTo`, `2` `<24px` phone links (`140, 146`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<meta description>` + `<h1>` + `.lead` (`lines 7, 139, 141`)
- **Before:**
  - `Meta (line 7)`: `"How to Fix Microsoft Teams, Zoom & VoIP Jitter on NHS & Hospital Guest Wi-Fi (AS-GUEST-WLAN) using low-latency WireGuard."` (`121c`)
  - `H1 (line 139)`: `"How to Fix Microsoft Teams, Zoom & VoIP Jitter on NHS & Hospital Guest Wi-Fi Using Low-Latency WireGuard"` (`104c`)
  - `.lead (line 141)`: `"Hospital and GP clinic guest Wi-Fi portals restrict outbound non-web protocols while aggressively shaping sustained video frames, causing frozen consultation screens and garbled telehealth audio unless encapsulated over port 443."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove fake `"AS-GUEST-WLAN"` and `"telehealth/consultation"` clinical implication; rewrite H1 in plain outcome-first language.
  - *Round 2 (Critique — Pillar A, B1, B3, B9):* Switch `.lead` to `"you/your"` voice and scope strictly to personal/visitor devices on guest Wi-Fi (`Wi-Fi Spark`).
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `Meta`: `"Fix Teams, Zoom & personal calls on NHS and hospital guest Wi-Fi (Wi-Fi Spark) using WireGuard on UDP 443 and MTU 1380."` (`123` chars)
  - `H1`: `"Fix Teams & Zoom Calls on Hospital Guest Wi-Fi"` (`46` chars)
  - `.lead`: `"When you join a hospital or clinic guest Wi-Fi portal on a personal phone or laptop, firewalls often block standard VPN ports and throttle video calls. Running WireGuard over UDP 443 keeps your personal calls private after portal sign-in."`

### Item 2: `#direct-answer` (`line 144`, `40–60` words)
- **Before (`45` words):** `"Connecting via SWEEPR VPN's alternate UDP 443 endpoint (lon01.wg.sweeprvpn.com, MTU 1380) traverses strict hospital Wi-Fi firewalls that block UDP 51820 while concealing WebRTC traffic from middlebox shaping. In-tunnel 10.64.0.1 DNS and ChaCha20 encryption keep Teams and Zoom calls crisp across three mobile or laptop devices."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Put the portal-first order and personal-device scope inside `#direct-answer` while staying strictly within `40–60` words.
  - *Round 2 (Critique — B7, CI Gate 40–60w):* Verify `42` words (`40–60` compliant) and zero shared 5-grams with `ee` or `hotel`.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`42` words):** `"Accept the hospital guest splash screen first, then connect SWEEPR VPN on UDP 443 (lon01.wg.sweeprvpn.com, MTU 1380) to pass firewalls that block port 51820. ChaCha20 encryption and 10.64.0.1 DNS shield personal Teams and Zoom calls on open waiting-room Wi-Fi across three devices."`

### Item 3: Section Heading (`line 156`) + Diagnostic `<pre>` (`lines 161–163`) + Table (`line 168`)
- **Before:**
  - `line 156`: `"Encrypted Telehealth & Staff Personal Device Calls on Clinic Guest APs"`
  - `lines 161–163`: `# Confirm portal authorization before enabling UDP 443 tunnel / curl -I http://captive.apple.com/hotspot-detect.html / wg show all endpoint`
  - `line 168`: `"Audio Frame Playout Stability | Bursty packet loss > 4% | Stable low-jitter fq_codel queue"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Scope `156` to personal/visitor devices (never NHS HSCN clinical IT), replace Apple/Linux CLI (`162–163`) with universal browser + Windows/Android check, and cut unverified `> 4%` (`168`).
  - *Round 2 (Critique — Pillar A, B3, B7):* Disclose upfront that TCP-only guest networks (blocking all UDP) won't pass WireGuard (`honesty`).
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 156`: `"Private Personal Calls on Open Hospital Waiting-Room Wi-Fi"`
  - `lines 161–163`:
    `# Step 1: Open any non-HTTPS page (e.g. http://neverssl.com) to accept guest Wi-Fi terms`
    `# Step 2: Connect SWEEPR on UDP 443 (if the trust blocks all UDP, use mobile 4G/5G hotspot)`
    `nslookup sweeprvpn.com`
  - `line 168`: `"Audio Frame Playout Stability | Oversubscribed guest NAT spikes | Pinned UDP/443 socket with fq_codel"`

### Item 4: `.cta-strip` (`line 184`) + `<aside>` CTA (`line 211`)
- **Before:**
  - `line 184`: `"Flexible pricing starts at £1.99 first month (£12.49 regular monthly), drops 35% semi-annually to £48.99, or saves 50% at £74.99 annually (+£14.99/yr optional Wi-Fi Radar defense). Protected by our 14-day refund promise for 3 devices."`
  - `line 211`: `"Get Desktop / APK"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Condense `.cta-strip` (`184`) and clarify Windows/macOS/Android Play Store + iOS `.conf` QR on `211`.
  - *Round 2 (Critique — B2, B4, CRM #220/#240):* Keep canonical GBP pricing clean and mention Google Play alongside Windows.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 184`: `"Protect personal hospital Wi-Fi calls from £1.99 for Month 1 (renews £12.49/mo) or £74.99/yr (50% off, 0% renewal hike) across 3 devices. Covered by a 14-day refund guarantee."`
  - `line 211`: `"Get Windows / Android App"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: CRM_220_240_IOS_PRELAUNCH]` — `SoftwareApplication.operatingSystem` (`line 25`) exposes `iOS` prior to App Store launch.
- `[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — Table (`line 168`) reports unsourced `"Bursty packet loss > 4%"` figure.
- `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — Button (`line 188`) points to held `P2-1 CONSOLIDATE_301` target `/public-wifi`.
- `[TRIBUNAL_CANDIDATE: CI_GATE_DIRECT_ANSWER_40_60]` — `<title>` (`line 6`) hits `60/60` ceiling; updated `#direct-answer` (`42w`, HTML `line 144` / `.md` `line 140`) fits within `40–60` words.

---

## 9. Actionable Fixes
1. **[P1] Strip clinical `"HSCN Edge"` / `"Telehealth"` wording & synthetic `"AS-GUEST-WLAN"` ASN** (`Effort: Low`, `Impact: High`) — `lines 7, 13, 21, 138, 141, 156`: Narrow copy to personal/visitor devices on guest Wi-Fi and note UDP-only hospital firewall limits.
2. **[P1] Repair `.sweepr-pre-copy` twin SVGs & static `#mobileInstallHelperSheet`** (`Effort: Low`, `Impact: High`) — `lines 26–82, 235` via `website/nav.js:173-199,652`: Style copy triggers and mobile sheet properly, updating `nav.js?v=91af9eb5`.
3. **[P1] Route `"Free 30s Wi-Fi Scanner"` (`106`) to `/tools/whats-on-my-wifi` & swap held `/public-wifi` (`188`)** (`Effort: Low`, `Impact: High`) — point `188` to `/guides/public-hotel-airport-wifi-security` post-gate.
4. **[P1] Enlarge `140`/`146` mobile targets `>=44px`, cap `109ch` prose, unwrap `768px` bar, & mask table** (`Effort: Low`, `Impact: Med`) — `lines 35, 58, 60, 140, 146, 166`: Clamp `<p>` at `68ch` and add `.edge-scroll-mask` around `166`.
5. **[P2] Apply Phase 3B rewrites, mark `iOS` pre-launch (`line 25`), & fix footer** (`Effort: Low`, `Impact: Med`) — `lines 25, 139, 144, 161–163, 168, 184, 211, 219–233`: Delete `|` (`231`) and restore `/terms` + `/warrant-canary`.
