# Page Audit: `guides--public-hotel-airport-wifi-security`

## 1. Header Metadata
- **Slug:** `guides--public-hotel-airport-wifi-security`
- **URL Route:** `/guides/public-hotel-airport-wifi-security`
- **File Path:** `website/guides/public-hotel-airport-wifi-security.html` (`456` lines)
- **Category:** `landing-seo` (`/guides/*` travel & captive-portal security pSEO spoke)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, warm mineral paper, `tailwind.min.css?v=fbbf784c` matching disk, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`)
- **Overall Grade:** **D** (*Visibly AI-Generated / High Friction* — leaks internal SEO prompt label `(GEO Answer Block)` directly to users at `line 206`, duplicates the exact `line 208` paragraph verbatim at `line 278`, renders literal markdown backticks `` `10.64.0.1` `` in `<td>` at `line 249`, contradicts itself between `"Smart captive-portal detection"` (`254`) and manual login instructions (`283`), contains wrong link anchor text on `lines 346 & 354`, clips `<article>` by `9–29px` under fixed `.glass-nav`, fails unmasked `390px` table overflow, and uses `<h3>` on a standalone banner heading (`314`))
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D+**
  - **Pillar B (Content Quality & UX Writing):** **D**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15`, **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`** (`firstMainChildTop: 64px`), `6 / 14` prose blocks `>75ch` (`max: 116ch`, `median: 75ch`), `minContrast` (`0` real failures), `13 / 39` non-prose targets `<44px` (`12 <24px`), table `846px` vs `846px`.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`** (`top: 64px`), `3 / 14` prose blocks `>75ch` (`max: 88ch`, `median: 73ch`), `13 / 39` targets `<44px` (`12 <24px`), table `703px` vs `703px`.
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`** (`top: 48px`), prose `max: 44ch` (`median: 37ch`), `13 / 36` non-prose targets `<44px` (`11 <24px`), `1 / 1` table (`lines 231–270`) overflows parent without `.edge-scroll-mask` (`425px` vs `340px`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Line 206 (`Quick Technical Summary (GEO Answer Block)`):** Exposes internal AI-SEO scaffolding directly in the public `<h2>`, destroying brand authenticity.
  - **Line 208 & Line 278:** Verbatim duplicate paragraph (`"Unencrypted hotel, airport, train, and coffee-shop Wi-Fi networks allow anyone on the same access point to run ARP spoofing... SWEEPR VPN wraps all traffic in 256-bit ChaCha20-Poly1305 WireGuard encryption within 1 second of connecting."`)—pure commodity VPN copy with an unverified `"within 1 second"` handshake claim.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Line `289` accurately references SWEEPR's canonical `~723 KB Windows C#/WebView2 local Wi-Fi scanner`; lines `195, 284, 303` specify concrete travel transport parameters (`alternate UDP 443`, `MTU = 1380`, `10.64.0.1` DNS).
  - **Gaps:**
    1. Zero actual hotel/airport captive-portal walkthrough artifact or Wireshark/ARP-cache snippet showing what an Evil Twin / unisolated `/24` guest subnet looks like before vs after WireGuard.
    2. Zero sample `.conf` snippet (`MTU = 1380`, `Endpoint = 78.141.205.68:443`) for readers configuring GL.iNet travel routers (`line 288`).
    3. Unverified `"within 1 second of connecting"` (`lines 208, 278`) and `"Smart captive-portal detection"` (`254`).
- **Mechanism Over Adjectives:** Mentions `ARP spoofing`, `Evil Twin SSID clones`, `Layer-2 client isolation`, `/24 subnet`, `UDP 443`, and `MTU 1380` (`279, 284`), **but** omits how ARP spoofing works on open hotel Wi-Fi (gratuitous ARP replies poisoning victim caches) and how `MTU 1380` prevents fragmentation over roaming wireless links.
- **Opinionated POV:** Good practical travel-router angle (`line 288`: one GL.iNet `.conf` covers an entire hotel room without burning the 3-device slot limit), buried near the bottom of Section 3 instead of leading as a differentiator.
- **AI Clichés Detected:** Leaked `(GEO Answer Block)` (`206`), verbatim copy-paste block (`208` = `278`), literal markdown backticks `` (`10.64.0.1`) `` (`249`), and generic `Verified 2026 Summary` corner pill (`204`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Line 254 vs Line 283 (Self-Contradiction):** Table cell `254` claims `"Smart captive-portal detection + UDP 443 fallback"`, yet `line 283` and FAQ `line 299` instruct users to manually connect off-VPN first, complete the hotel browser login, and *then* toggle SWEEPR VPN on (`no automated captive-portal detection` described in `sweepr-wireguard-and-lan-radar/SKILL.md`).
  - **Line 346 (Wrong Anchor Text):** Links `/solutions/virgin-media-remote-dev-ssh` with mismatched anchor `"How to Fix Virgin Media Low-Latency Gaming & Packet Loss (AS5089)"` (wrong topic—SSH vs Gaming!).
  - **Line 354 (Wrong Anchor Text):** Links `/guides/fix-wireguard-mtu-fragmentation-pppoe` with mismatched anchor `"How to Fix UDP Bufferbloat & Packet Loss with 1420 MTU WireGuard"`.
  - **Line 316 Hardcoded Pricing:** `"£1.99 for month one"` lacks `<span data-price="introStr">` (and omits `£12.49/mo` standard renewal rate!) while `£74.99` uses `data-price="annualStr"`.
  - **Line 33 (`SoftwareApplication.operatingSystem`):** Unconditionally lists `iOS` and `Linux` (`#220`/`#240` pre-launch conflict).
  - **Line 2 (`<html lang="en">`) vs Line 18 (`og:locale="en_GB"`):** Locale mismatch.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Fail** | Repeats three overlapping intro boxes before Section 1: hero subhead (`189–191`) -> `#direct-answer` (`193–199`, 48w) -> `Quick Technical Summary (GEO Answer Block)` (`202–222`), and Section 1 (`278`) pastes the exact `208` paragraph a fourth time. |
| **B2. Scannability** | **Needs Work** | Sections 1–3 (`276–291`) are flat 2-paragraph prose blocks with zero `<ol>` steps, bullets, or `<pre>` config snippets; at `1440px`, `6 / 14` prose blocks exceed `75ch` (`max: 116ch`). |
| **B3. Plain Everyday Language** | **Needs Work** | `Evil Twin SSID clones`, `ARP spoofing`, `Layer-2 client isolation`, `/24 subnet` (`279`), and `QUIC/HTTP3` (`303`) are used without brief plain-English mental pictures (*"a fake `Hotel_Free_WiFi` hotspot broadcasting from a nearby laptop"*). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Get Pro (£6.25/mo — Save 50%) ->` (`216`) vs `Protect Laptop & Router ->` (`320`) vs `Try 1st Month (£1.99)` (`395`) lack consistent action clarity; `Free Download (30s Wi-Fi & Speed Scan)` (`212`) doesn't clarify Windows/macOS. |
| **B5. User Outcomes Over Features** | **Needs Work** | Banner (`314`) `"Encrypt Public & Hotel Wi-Fi in One Click"` is decent, but `206` (`Quick Technical Summary (GEO Answer Block)`) and `235` (`Metric / Capability`) expose internal template wording rather than traveler outcomes. |
| **B6. Progressive Disclosure** | **Needs Work** | Captive-portal order of operations (`connect -> click Accept -> enable VPN -> verify leak`) is buried at `line 283` and FAQ `299` instead of a crisp 1-2-3 checklist above the fold; `13` Related cards (`328–379`) dump 4 unrelated Smart-TV guides first. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Line `316` offers `"£1.99 for month one"` and `line 395` offers `"Try 1st Month (£1.99)"` without disclosing the Month-2 standard rate (`£12.49/mo`) or `14-day refund` terms near the CTA; `/download` CTA (`212`) lacks OS/Authenticode clarity for iPhone/Mac travelers. |
| **B8. Consistent Voice / Tone** | **Fail** | Leaked prompt tag `(GEO Answer Block)` (`206`), raw markdown `` (`10.64.0.1`) `` (`249`), and unverified `"within 1 second"` (`208, 278`) break credible engineering tone. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `#direct-answer` (`195`), `208`, `278–280`, and `288–289` read largely in third-person (`"allows anyone"`, `"Many guest hotspots omit"`, `"When traveling with laptops"`), shifting inconsistently to `"you"` only in FAQs (`298–308`). |
| **B10. Eliminate Redundancy** | **Fail** | `Line 208` and `line 278` are **100% character-for-character duplicates**. `#direct-answer` (`195`), `283–284`, and FAQs `299, 303` repeat the exact same captive-portal + `UDP 443` + `MTU 1380` advice four times. `328–339` dump 4 off-topic Smart-TV cards. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Fixed `.glass-nav` Overlap (`9px` / `13px` / `29px`):**
  - Identical systemic `style.css:119` bug: `position: fixed` navbar (`73–77px`) clips `<article>` inside `<main class="max-w-4xl mx-auto px-6 py-12 md:py-16">` (`178`) by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **Visible Markup & Hierarchy Bugs:**
  - **Literal Backticks (`line 249`):** `` (`10.64.0.1`) `` renders raw backtick characters instead of `<code>10.64.0.1</code>`.
  - **Heading Hierarchy Bug (`line 314`):** Conversion Banner uses `<h3>` (`<h3 class="text-2xl md:text-3xl font-black mb-3">`) instead of `<h2>`, semantically nesting the entire site conversion banner inside the FAQ `<h2>` (`line 295`).
  - **Leaked Internal Label (`line 206`):** `Quick Technical Summary (GEO Answer Block)` + `Verified 2026 Summary` corner ribbon (`203–205`) look visibly AI-templated.
  - **Empty Whitespace (`lines 224–225`):** Minor raw formatting gap, while Related Guides (`328–379`) mix two card sub-templates (`328–355` vs `356–379`) and place 4 irrelevant Smart-TV ACR cards at the top of a travel Wi-Fi guide.
- **Mobile Table, Line-Length & Tap Targets:**
  - `390px` table (`231–270`) overflows `340px` parent (`425px`, `withoutMaskCount: 1`).
  - `1440px`: `6 / 14` prose blocks `>75ch` (`max: 116ch`); `390px`: `11` non-prose targets `<24px` (`13 <44px`).

### What to Delete / Cut (Exact Line Ranges)
- **Delete the entire redundant `Quick Technical Summary (GEO Answer Block)` card (`lines 201–222`)**—it leaks an internal SEO label (`(GEO Answer Block)`), uses generic `"Verified 2026 Summary"` ribbon fluff, and duplicates `#direct-answer` (`193–199`) and `line 278` verbatim.
- **Delete the duplicate opening paragraph at `line 278`** (`Unencrypted hotel, airport, train... within 1 second of connecting.`) and let `line 279` lead Section 1 directly.
- **Cut off-topic Smart-TV ACR cards (`lines 328–339`: LG, Samsung, Roku) and unrelated Virgin Media gaming anchor (`line 344–347`)** from Related Guides (`325–381`), subject to `#203` Tribunal approval.
- **Delete literal backticks around `10.64.0.1` (`line 249`)** and replace with `<code>10.64.0.1</code>`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | Leaked `(GEO Answer Block)` (`206`), literal backticks `` `10.64.0.1` `` (`249`), `29px` mobile nav overlap (`178`), and verbatim duplicate prose (`208` = `278`) shatter polish. |
| | 2. Common Region | **Pass** | Distinct bordered sections (`193, 227, 276, 294, 383`) separate diagnostic summary, matrix, deep dive, FAQ, and next step. |
| | 3. Proximity | **Needs Work** | Inline links (`188, 197`) and footer links (`407–415`) sit below `24px` vertical tap size on `390px`. |
| | 4. Prägnanz (Simplicity) | **Fail** | Two nearly identical summary boxes (`#direct-answer` `193` + `Quick Technical Summary` `202`) stacked back-to-back increase visual complexity with zero new information. |
| | 5. Similarity | **Needs Work** | Related Guides (`328–355`) use mixed-case category labels (`Smart-TV Privacy Guide`) while `356–379` switch to all-caps (`FREE WI-FI DIAGNOSTIC`, `ISP & NETWORK FIX`). |
| | 6. Uniform Connectedness | **Pass** | Comparison columns (`236–267`) and `<aside>` (`383–398`) visually link status and CTA buttons. |
| | 7. Von Restorff Effect | **Needs Work** | `Verified 2026 Summary` ribbon (`203`) competes with `#direct-answer` (`193`) above it, diluting top-of-page focus. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `13` Related cards (`328–379`) + `3` buttons inside `Quick Technical Summary` (`211–220`) + `2` banner CTAs (`319–320`) + `2` `<aside>` CTAs (`394–395`). |
| | 9. Chunking | **Needs Work** | `116ch` desktop paragraphs and `13`-card ungrouped mesh (`328–379`). |
| | 10. Cognitive Bias (Trust/Credibility) | **Fail** | Self-contradiction between `"Smart captive-portal detection"` (`254`) and `"connect... complete the portal login... then toggle SWEEPR VPN on"` (`283`) plus leaked `(GEO Answer Block)` (`206`) erodes engineering credibility. |
| | 11. Cognitive Load | **Needs Work** | Repeats the same captive-portal + `UDP 443` + `MTU 1380` message four times without a clean numbered 3-step travel checklist or `.conf` snippet. |
| | 12. Flow | **Fail** | Reading `line 208` and then hitting the exact same paragraph word-for-word at `line 278` stalls reading flow completely. |
| | 13. Goal-Gradient Effect | **Needs Work** | Travelers want step-by-step sequence (1. Hotel login -> 2. Enable UDP 443/MTU 1380 -> 3. Verify `/tools/leak-test`), which is fragmented across prose and FAQs instead of a unified checklist. |
| | 14. Hick's Law | **Needs Work** | Quick Verdict offers 3 competing actions (`Free Download` `212`, `Get Pro` `216`, `Run Browser Throttling Test` `219`) while `<aside>` offers `Check Hotspot Devices` (`394`) and `Try 1st Month` (`395`). |
| | 15. Mental Model | **Pass** | Explaining *why* enabling a VPN kill-switch before clicking hotel "Accept" breaks captive portals (`283`) corrects a super-common user mistake. |
| | 16. Miller's Law | **Needs Work** | `13` Related cards (`328–379`) and `9` footer links (`407–415`) push past `7 ± 2` scan chunks. |
| | 17. Peak-End Rule | **Pass** | `<aside>` (`383–398`) closes cleanly with direct `/order?plan=monthly&offer=intro` (`£1.99`) and `/tools/whats-on-my-wifi` links. |
| | 18. Selective Attention | **Needs Work** | `29px` fixed nav overlap on `390px` clips the top of `<article>` (`178`); top of Related Guides (`328–339`) hijacks attention with Smart-TV cards. |
| | 19. Serial Position Effect | **Fail** | Slots 1–3 of Related Guides (`328–339`) are LG, Samsung, and Roku Smart-TV guides—completely irrelevant to hotel/airport travelers—while `/solutions/hotel-captive-portal-wifi-wireguard` sits at slot #10 (`364`)! |
| | 20. Working Memory | **Needs Work** | Mentions `10.64.0.1`, `UDP 443`, `UDP 51820`, `MTU 1380`, and `GL.iNet` across prose without a copyable WireGuard travel `.conf` box. |
| | 21. Zeigarnik Effect | **Pass** | Warns about Evil Twin clones and Airbnb hidden cameras (`289`), motivating users to check their hotspot via `/tools/whats-on-my-wifi` (`394`) or `/tools/leak-test` (`319`). |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Lightweight HTML + `speculationrules` (`420–454`) renders instantaneously. |
| | 23. Fitts's Law | **Fail** | `11` non-prose targets `<24×24px` (`13 <44×44px`) at `390px` (`188, 197, 407–415`). |
| | 24. Jakob's Law | **Needs Work** | `9–29px` fixed navbar overlap (`58, 178`), `<h3>` banner heading (`314`), and literal backticks (`249`) violate expected web polish. |
| | 25. Occam's Razor | **Fail** | Entire `Quick Technical Summary` card (`202–222`) + duplicate `line 278` + 4 Smart-TV links (`328–339`) are pure bloat. |
| | 26. Paradox of the Active User | **Needs Work** | Travelers on an airport phone right now see `Free Download (30s Wi-Fi & Speed Scan)` (`212`) pointing to a Windows-first `/download` flow without an upfront mobile QR / GL.iNet `.conf` path. |
| | 27. Pareto Principle | **Pass** | Captive-portal sequence + `UDP 443` + `MTU 1380` + travel router `.conf` covers the 20% of tweaks that solve 80% of hotel Wi-Fi failures. |
| | 28. Parkinson's Law | **Pass** | Page stays focused at `456` lines with concise 3-item FAQ (`297–309`). |
| | 29. Postel's Law | **Pass** | `/order?plan=monthly&offer=intro` (`395`) correctly passes the supported intro query parameter (`order.html:2240` / `pricing-config.js:459`). |
| | 30. Tesler's Law | **Pass** | Simplifies hotel Wi-Fi protection into one `GL.iNet` router `.conf` (`288`) rather than per-device firewall hacking. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Fail** | Wrong anchor text on `line 346` (`Virgin Media Gaming` pointing to `-remote-dev-ssh`) and `line 354` (`1420 MTU` pointing to `PPPoE 1412 / 5G 1380` guide); `line 316` & `395` omit Month-2 `£12.49/mo` renewal price on `£1.99` intro CTAs. |
| | 32. Visibility of System Status | **Needs Work** | `#mobileNavDrawer` desktop resize leak (`nav.js:530`). |
| | 33. Error Prevention | **Fail** | Unmasked `390px` table overflow (`425px` vs `340px`); `SoftwareApplication` `iOS` claim (`33`) risks App Store dead-end for iPhone travelers; `Smart captive-portal detection` (`254`) misleads users into turning VPN on *before* portal login. |
| | 34. Fogg Behavior Model | **Needs Work** | Strong traveler motivation + `£1.99` 1st-month intro trigger (`395`), **but** contradictions (`254` vs `283`), missing iOS/macOS clarity at `212`, and visible template errors (`206, 249`) reduce trust before click. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 (Discovery)** and **Stage 2 (Trial Checkout)** cleanly via `/order?plan=monthly&offer=intro` (`line 395`)—matching the £1.99 1st-month travel trial use case—and `/tools/whats-on-my-wifi` (`394`) for Airbnb camera / hotspot checks. However, fails to clarify non-Windows mobile onboarding (Android Google Play `com.sweepr.vpn` vs iOS pre-launch Safari `.mobileconfig` + WireGuard QR `.conf`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast browser TTV via `/tools/leak-test` (`197, 319`) and `/tools/whats-on-my-wifi` (`394`), undermined at `212` where `Free Download` emphasizes desktop `.exe` without OS guidance for phone/iPad travelers sitting in a hotel lobby.
  2. **Self-Serve to Support Handoffs:** Links `/setup/gl-inet-travel-router` (`307`), yet omits `/support` inline if a hotel blocks *all* UDP traffic (including UDP 443) or requires captive-portal MAC spoofing.
  3. **Lifecycle Messaging Alignment:** Line `316` hardcodes `£1.99` without `<span data-price="introStr">` while the same sentence uses `<span data-price="annualStr">£74.99</span>`, causing mixed-currency output (`£1.99` alongside `$95.99`!) when USD/EUR is selected! Also omits `£12.49/mo` post-intro renewal rate at `316` & `395`.
  4. **Involuntary Churn Prevention:** N/A (acquisition spoke).
- **Responsiveness (`1440/768/390`):**
  - `0px` viewport horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`9px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` clips `<article>` across all 3 viewports (`main` `py-12` at `178`).
  - **Table Overflow (`390px`):** `231–270` (`425px` vs `340px`, `withoutMaskCount: 1`).
  - **Prose Measure (`1440px`):** `6 / 14` blocks `>75ch` (`max: 116ch`, `med: 75ch`); `768px`: `3 / 14` `>75ch` (`max: 88ch`).
  - **Tap Targets (`390px`):** `11 <24×24px` (`13 <44×44px`).
- **Privacy & Legal Irony Check:** GA4 (`G-7D28EEMNXX`, `45–51`) disclosed in `privacy.html`; zero unconsented pixels; entity `SWEEPR VPN (UK Sole Trader)` (`33, 405`) and `SWEEPR VPN Engineering` (`188`) compliant. Zero geo-unblocking/Netflix bypass claims (`AGENTS.md` Principle 2 compliant).
- **OS/Desktop Edge States:** Travelers on iPhones/iPads reading this guide see `iOS` in `SoftwareApplication.operatingSystem` (`33`) and zero note near `212` that native iOS is pre-launch (use WireGuard iOS `.conf` QR or GL.iNet travel router).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`55` chars `<=60` ✅), `<meta description>` (`145` chars `<=160` ✅), `#direct-answer` (`48` words in `40–60`w ✅), `og:image` (`og-guides.png` ✅), `speculationrules` (`420–454` ✅), `0` `FAQPage`/`HowTo` JSON-LD ✅, `0` heading skips reported by M2 (though `line 314` `<h3>` is semantically misnested under FAQ `<h2>` `295`).
  - **HTML `lang` mismatch:** `<html lang="en">` (`2`) vs `og:locale="en_GB"` (`18`).
  - **Stale Asset Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Fails SC 2.5.8 Target Size (`11` targets `<24×24px` at `390px`) and heading outline (`<h3>` banner at `314`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Leaked `(GEO Answer Block)` Card & Duplicate Paragraph (`lines 201-222, 278`)
- **Before (`lines 206, 208` & verbatim duplicate `278`):**
  > `206`: `Quick Technical Summary (GEO Answer Block)`
  > `208` (= `278`): `Unencrypted hotel, airport, train, and coffee-shop Wi-Fi networks allow anyone on the same access point to run ARP spoofing, Evil Twin SSID clones, and DNS hijacking. SWEEPR VPN wraps all traffic in 256-bit ChaCha20-Poly1305 WireGuard encryption within 1 second of connecting.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Delete the redundant `Quick Technical Summary` card (`202–222`) completely—or repurpose Section 1's opening (`278`) to eliminate the verbatim duplication and remove `(GEO Answer Block)` and unverified `"within 1 second"`.
  - *Round 2 (Critique — Pillar A + B1/B8/B10):* Deleting `202–222` trims above-the-fold clutter cleanly, leaving `#direct-answer` (`193–199`) as the single executive summary; rewrite `line 278` so Section 1 immediately explains *how* ARP spoofing and Evil Twin SSIDs actually steal sessions on open guest Wi-Fi.
  - *Round 3 (Refine — Critic Sign-off):* Approved—zero template leak, zero duplication, concrete mechanism.
- **A-grade Final Iterated Rewrite (`line 278`, after deleting `202–222`):**
  > `On open hotel, airport, and cafe Wi-Fi, anyone sharing the same network name can broadcast a stronger fake "Hotel_Free_WiFi" hotspot (an Evil Twin) or send forged ARP replies that route your laptop's traffic through their device first. Wrapping every packet inside ChaCha20-Poly1305 WireGuard prevents anyone on the local hotspot from reading cookies, logins, or DNS lookups.`

### Item 2: Contradictory Captive-Portal Cell & Literal Backticks (`lines 249, 254`)
- **Before (`line 249` & `line 254`):**
  > `249`: `Encrypted in-tunnel DNS (\`10.64.0.1\`) verifies every lookup`
  > `254`: `Smart captive-portal detection + UDP 443 fallback`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix literal markdown backticks on `line 249` to `<code>10.64.0.1</code>`; rewrite `line 254` so it matches `line 283` & FAQ `299` instead of claiming unverified `"Smart captive-portal detection"`.
  - *Round 2 (Critique — Pillar A + B7 + Pillar D Error Prevention):* Make `line 254` explicitly guide the exact sequence (`Connect -> sign in on portal -> toggle WireGuard UDP 443`) so readers never lock themselves out of a hotel splash screen.
  - *Round 3 (Refine — Critic Sign-off):* Approved—accurate, truthful, and eliminates self-contradiction.
- **A-grade Final Iterated Rewrite:**
  > `249`: `Encrypted in-tunnel DNS (<code>10.64.0.1</code>) keeps hotel routers from hijacking lookups`
  > `254`: `Sign in via portal first, then connect over UDP 443 (MTU 1380) to bypass firewall blocks`

### Item 3: Conversion Banner Mixed-Currency, Missing Intro Renewal Rate & `<h3>` Bug (`lines 314-321`)
- **Before:**
  > `<h3 class="text-2xl md:text-3xl font-black mb-3">Encrypt Public & Hotel Wi-Fi in One Click</h3>`
  > `Protect laptops, phones, and travel routers on untrusted hotspots for £1.99 for month one or <span data-price="annualStr">£74.99</span>/yr flat.`
  > CTAs: `Run Free IP & WebRTC Leak Test` | `Protect Laptop & Router →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Upgrade `<h3>` -> `<h2>`, wrap `£1.99` in `<span data-price="introStr">`, and disclose standard monthly renewal (`£12.49/mo` after month one) plus 14-day refund guarantee.
  - *Round 2 (Critique — Pillar B4/B7 + Pillar E Lifecycle):* Link primary CTA to `/order?plan=monthly&offer=intro` (matching `<aside>` `395`) or keep `/tools/leak-test` alongside clear `Try 1st Month` pricing transparency, and mention 3 devices + unlimited GL.iNet travel router `.conf`.
  - *Round 3 (Refine — Critic Sign-off):* Approved—no mixed-currency bug, no hidden renewal surprise, valid heading level.
- **A-grade Final Iterated Rewrite:**
  > `<h2 class="text-2xl md:text-3xl font-black mb-3">Lock Down Your Laptop, Phone &amp; Travel Router Before Your Next Trip</h2>`
  > `Test your current hotspot for leaks first, or protect 3 devices plus a pocket GL.iNet travel router from <span data-price="introStr">£1.99</span> for your 1st month (renews at <span data-price="monthlyStr">£12.49</span>/mo, cancel in 1 click) or <span data-price="annualStr">£74.99</span>/yr flat—14-day refund guarantee.`
  > CTAs: `Run Free IP & WebRTC Leak Test` (`/tools/leak-test`) | `Try 1st Month (<span data-price="introStr">£1.99</span>) →` (`/order?plan=monthly&offer=intro`)

### Item 4: Mismatched Related-Link Anchors (`lines 344-355`) `[TRIBUNAL_CANDIDATE: #203]`
- **Before (`lines 346` & `354`):**
  > `346` (linking to `/solutions/virgin-media-remote-dev-ssh`): `How to Fix Virgin Media Low-Latency Gaming & Packet Loss (AS5089)`
  > `354` (linking to `/guides/fix-wireguard-mtu-fragmentation-pppoe`): `How to Fix UDP Bufferbloat & Packet Loss with 1420 MTU WireGuard`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Align both anchor labels with their actual destination slugs (`Virgin Media Remote SSH & Persistent WireGuard` and `Fix WireGuard MTU Fragmentation (PPPoE 1412 & 5G 1380)`).
  - *Round 2 (Critique — Pillar D Information Scent + B4):* Keep concise (`<=9` words) so cards don't wrap onto 3 lines at `390px`.
  - *Round 3 (Refine — Critic Sign-off):* Approved (log `#203` anchor alignment).
- **A-grade Final Iterated Rewrite:**
  > `346`: `Fix Dropping Virgin Media SSH & Remote Dev Sessions`
  > `354`: `Fix WireGuard MTU Fragmentation (1412 PPPoE / 1380 5G)`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 33`):** Unconditionally lists `iOS` (pre-launch) and `Linux` (CLI `.conf` only).
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — `title` (`7`), `meta description` (`8`), `H1` (`185–187`), `#direct-answer` (`193–199`, 48w), `#eeat-author-byline` (`188`), `<aside>` (`383–398`):** Protected SEO & E-E-A-T blocks.
- **`[TRIBUNAL_CANDIDATE: #203]` — Related Guides Mesh (`lines 328–379`):** Removing the 3 off-topic Smart-TV cards (`328–339`) or fixing mismatched anchor text (`346, 354`) touches the 5-Phase Internal Linking Mesh.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Delete leaked `(GEO Answer Block)` card (`lines 201–222`) and duplicate paragraph (`line 278`)** (`website/guides/public-hotel-airport-wifi-security.html:201-222, 278`). Eliminates visible AI-prompt artifact and verbatim duplicate copy; rewrite `278` per Phase 3B Item 1.
2. **[P1 | Effort: Low | Impact: High]** **Fix fixed `.glass-nav` `9px`/`13px`/`29px` `<article>` overlap** (`website/guides/public-hotel-airport-wifi-security.html:58, 178` or `website/style.css:119`). Add `pt-24 md:pt-28` on `<main>` so navbar never clips content.
3. **[P1 | Effort: Low | Impact: High]** **Resolve `"Smart captive-portal detection"` contradiction (`line 254` vs `283`) & fix literal backticks (`line 249`)** (`website/guides/public-hotel-airport-wifi-security.html:249, 254`). Replace `` `10.64.0.1` `` with `<code>10.64.0.1</code>` and align `254` with actual manual portal-first workflow.
4. **[P1 | Effort: Low | Impact: High]** **Add `.edge-scroll-mask` to table wrapper (`line 231`) & fix `11` `<24×24px` tap targets at `390px` (`lines 188, 197, 407–415`)**. Eliminates unmasked `425px` vs `340px` mobile table overflow (`withoutMaskCount: 1 -> 0`) and passes WCAG 2.2 SC 2.5.8.
5. **[P1 | Effort: Low | Impact: Med]** **Fix `<h3>` Conversion Banner heading (`line 314` -> `<h2>`), mixed-currency `£1.99` hardcode (`line 316` -> `data-price="introStr"` + Month-2 `£12.49/mo` disclosure), and `lang="en"` -> `lang="en-GB"` (`line 2`)**.
6. **[P1 | Effort: Low | Impact: Med]** **Qualify `iOS` pre-launch in JSON-LD `operatingSystem` (`line 33`)** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
7. **[P2 | Effort: Low | Impact: Med]** **Fix mismatched link anchors (`lines 346, 354`), reorder/prune off-topic Smart-TV cards (`328–339`), constrain prose `max-w-[68ch]` (`116ch -> <=68ch`), and update stale `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`)** `[TRIBUNAL_CANDIDATE: #203]`.
