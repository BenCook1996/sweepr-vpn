# Page Audit: `de--tools--leak-test`

## 1. Header Metadata
- **Slug:** `de--tools--leak-test`
- **URL Route:** `/de/tools/leak-test`
- **File Path:** `website/de-leak-test.html` (`285` lines)
- **Category:** `landing-seo` (Localized German Leak-Test Tool)
- **Template Architecture:** `tailwind+style.css` (`<html lang="de">`, `tailwind.min.css?v=fbbf784c`, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`, `gtag.js` `G-7D28EEMNXX`)
- **Overall Grade:** **D** (*False-Promise Tool Parity, `.glass-nav` Hero Clipping & Untranslated English Drawer* — promises **`IPv4-/IPv6-Adresse, DNS-Abfragen oder WebRTC-STUN-Anfragen`** (`lines 7–8, 129, 132`), yet inline script (`239–247`) **only calls HTTP IPv4 `/api/tools/network-check`** with zero `RTCPeerConnection` WebRTC probe, zero DNS disclaimer, zero Honest Scope block, zero retest button, and static fake-live `DE-FRA-01 (Live-Check)` (`148`); `.glass-nav` clips the hero by **`13/13/29px`**; `#mobileNavDrawer` (`81–121`) is **100% untranslated English**; omits iOS pre-launch & `14,99 €/Monat` renewal disclosure; `pricing-config.js:590` excludes `/de/tools/leak-test` from `leak_test_completed`)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **D**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), **fixed `.glass-nav` (`77px`) overlaps `div.text-center.max-w-3xl` by `13px`** (`<main>` uses `py-12 md:py-16` at `line 123`), `h1/h2/h3: 48px / 20px / 14px` (`0` heading skips, but `h3` `14px` `<` body `16px`), `3` prose blocks `>75ch` (`max: 129ch`, `median: 59ch`), `9` non-prose targets `<24×24px` (`11 <44×44px`), `0` tables, `0` real contrast failures.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `div.text-center.max-w-3xl` by `13px`** (`top: 64px`), `3` prose blocks `>75ch` (`max: 93ch`, `median: 39ch`), `9` targets `<24px` (`11 <44px`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `div.text-center.max-w-3xl` by `29px`** (`top: 48px`), `h1/h2/h3: 30px / 18px / 14px`, `maxCharsPerLine: 43` (`median: 39`), `9` non-prose targets `<24×24px` (`11 <44×44px`), `0` tables.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Hero & Guide (`lines 128–133, 167–185`):** Localizing for German ISPs (`Telekom, Vodafone Kabel DS-Lite, 1&1, O2`) and `FRITZ!Box` (`188`) is smart and market-specific—**if the tool actually executed the promised tests!**
  - **CTAs (`lines 161–162`):** `"Jetzt schützen"` / `"Kostenloser Download"` are generic when disconnected from live test findings.
- **Proof of Work Artifacts & CRITICAL Honesty Failures:**
  1. **False-Promise Tool Parity Defect (`lines 7, 8, 129, 132` vs `239–247`):** Promises *"IP-, DNS- & WebRTC-Lecks im Browser prüfen"* and *"ob Ihre öffentliche IPv4-/IPv6-Adresse, DNS-Abfragen oder WebRTC-STUN-Anfragen... sichtbar bleiben"*, **yet `lines 239–247` only run a single `fetch('/api/tools/network-check')` (IPv4 + ISP)!** Unlike English `leak-test.html:573-603`, `de-leak-test.html` omits `detectWebRtcCandidates()` (`RTCPeerConnection` STUN check), omits the DNS-scope disclaimer card (`leak-test.html:289-292`), omits both proof `.webp` figures (`leak-test.html:360-385`), and omits the **Honest Scope & Limitations** box (`leak-test.html:387`)! Even `line 189` (`"Alle WebRTC-Kandidaten werden lokal in Ihrem Browser ermittelt"`) claims local WebRTC candidate inspection that does not exist in `de-leak-test.html`!
  2. **Static Fake-Live Metric (`line 148`):** `DE-FRA-01 (Live-Check)` is hardcoded static text—unlike `/api/proof/live-stats` `data-live-proof` hooks used on the English tool.
  3. **Runbook DNS Drift (`website/nav.js:882`):** Exported `.txt` runbook from `#sweeprDiagnosticExportBar` (`nav.js:810`) renders in **English** and prints `10.66.0.1`, contradicting `10.64.0.1` (`line 183`).
- **Mechanism Over Adjectives:** Good German networking terminology (`DS-Lite`, `UDP-STUN-Verkehr`, `AllowedIPs = 0.0.0.0/0, ::/0`, `FRITZ!Box`, `10.64.0.1`), completely undercut by the missing WebRTC JS implementation.
- **Opinionated POV:** Strong DACH DS-Lite IPv6 leak thesis (`line 170`), waiting for the actual diagnostic parity to back it up.
- **AI Clichés Detected:** `0` overt German fluff words; `#mobileNavDrawer` (`lines 81–121`) is an unedited English copy-paste; `line 154` uses emoji shield (`🛡️`) and `line 126` flag (`🇩🇪`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Untranslated `#mobileNavDrawer` (`lines 81–121`):** Every mobile menu item (`Features`, `Pricing`, `Free Privacy & Speed Tools`, `Free IP, DNS & WebRTC Leak Test`, `ISP Solutions`, `Router Setups`, `Privacy Guides`, `Comparisons`, `Install Now`, `Customer Login`, `Help & Support`) is in **100% English** on a `lang="de"` German page! Also `<aside aria-label="Recommended Next Step">` (`line 207`) and footer link `Public Wi-Fi Hub` (`line 233`) remain in English.
  - **iOS Pre-Launch Omission (`line 154`):** Lists `iOS (WireGuard / .mobileconfig)` without noting that the native iOS App Store app is pre-launch (`#220/#240`).
  - **Missing Monthly Renewal Disclosure (`lines 68, 155, 161`):** Advertises `2,99 € im 1. Monat` / `2,99 € Testmonat` without stating the standard `14,99 €/Monat` monthly renewal rate (`157` states `89,99 €/Jahr (CHF 83.99)`).
  - **Missing GA4 & Tool Telemetry Parity:** `pricing-config.js:590-595` fires `leak_test_completed` only on `/tools/leak-test` (not `/de/tools/leak-test`), and `de-leak-test.html:239-247` never posts to `/api/tools/telemetry`.
  - **Missing `#direct-answer` & `.rack-telemetry-bar`:** Stripped 285-line template drops both GEO `#direct-answer` and hardware `.rack-telemetry-bar`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | Hero + 3-card IP box sit at top (`124–150`), **but** `.glass-nav` clips `div.text-center.max-w-3xl` by `13–29px`, and `#direct-answer` (`40–60`w) is absent. |
| **B2. Scannability** | **Needs Work** | `3` prose blocks `>75ch` at `1440px` (`max: 129ch` at `170, 188, 189`); FAQ (`186–190`) is two plain `<p>` blocks without cards or bullet formatting (`h3` `14px` is smaller than `16px` body text). |
| **B3. Plain Everyday Language** | **Needs Work** | `line 170` (`"Dual-Stack-Lite-Anschlüssen"`, `"WebRTC-STUN-Sockets"`) and `line 188` (`"AllowedIPs = 0.0.0.0/0, ::/0"`) are solid for engineers, yet lack quick plain-German glosses for ordinary `FRITZ!Box` households. |
| **B4. Action-Oriented Labels** | **Needs Work** | Missing `"Erneut prüfen"` (Retest) button (`#retestBtn`); `line 161` (`"Jetzt schützen (2,99 € Testmonat)"`) precedes any actual WebRTC scan result; `line 152` banner never updates dynamically based on IP/VPN state. |
| **B5. User Outcomes Over Features** | **Pass** | Good focus on stopping Telekom/Vodafone DS-Lite leaks, Smart-TV tracking, and protecting FRITZ!Box routers (`155, 170, 188`). |
| **B6. Progressive Disclosure** | **Needs Work** | Stripped template omits the diagnostic WebRTC card, DNS scope card, retest control, ICE candidate reference table, and Honest Scope box present on `/tools/leak-test`. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Omits iOS App Store pre-launch note (`154`), omits `14,99 €/Monat` renewal disclosure after `2,99 €` intro (`155, 161`), and completely omits browser JS limitations (no IPv6 STUN / no OS DNS table access). |
| **B8. Consistent Voice / Tone** | **Fail** | Polished formal German (`Sie`-Anrede) in `<main>` collides starkly with **100% English** `#mobileNavDrawer` (`81–121`), English `Public Wi-Fi Hub` (`233`), and English `#sweeprDiagnosticExportBar` (`nav.js:810`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistent formal German `"Sie / Ihr"` throughout `132, 170, 188, 215`. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `"ohne Anmeldung"` (`126, 132`) and `"2,99 €"` (`68, 155, 161, 195, 219`), while lacking actual interactive controls. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Visual Bug — `.glass-nav` Clipping (`13px` / `13px` / `29px`):**
  - `website/style.css:119` (`position: fixed`) overrides `sticky` (`line 60`), while `<main class="... py-12 md:py-16">` (`line 123`) gives only `48px` (`390px`) / `64px` (`768px`, `1440px`) top padding, clipping `div.text-center.max-w-3xl` (`124`) by **`13px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **AI Tells & Visual Inconsistency:**
  - `line 152` uses `bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950` (diverging from the cleaner `#111315` surface on English `/tools/leak-test:296`), and retains emoji icons (`🇩🇪` `126`, `🛡️` `154`, `🇬🇧` `72`).
  - **Inverted `<h3>` Size (`14px` vs `16px` body):** Guide subheadings (`lines 174, 178, 182`) sit inside `div.grid.text-sm` (`14px`) without `text-base`, rendering `h3` at `14px`—smaller than standard `16px` body text!
  - **Prose Measure (`1440px`):** `3` blocks `>75ch` (`max: 129ch`).
  - **Tap Targets (`390px`):** `9 <24×24px` (`11 <44×44px` — `193, 195`, `227–233` footer links, `62` logo link).

### What to Delete / Cut
- **Delete static fake-live `"DE-FRA-01 (Live-Check)"` text (`website/de-leak-test.html:148`):** Replace with either real `detectWebRtcCandidates()` WebRTC STUN status (matching English `leak-test.html:284-287`) or live `/api/proof/live-stats` `frankfurtLatencyMs` binding.
- **Delete untranslated English `#mobileNavDrawer` strings (`lines 81–121`) and English `Public Wi-Fi Hub` (`233`):** Replace with native German navigation links (`/de`, `/de/pricing`, `/de/tools/leak-test`).
- **Delete unsubstantiated `"WebRTC-Kandidaten werden lokal in Ihrem Browser ermittelt"` claim (`line 189`)** *until* `detectWebRtcCandidates()` is wired into `de-leak-test.html`.
- **Delete decorative emojis (`🇩🇪` `126`, `🛡️` `154`)** in favor of `.rack-led` / crisp SVG shield icons matching `leak-test.html:299`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | `.glass-nav` overlaps hero badge/container by `13/13/29px` (`60, 123`); `h3` (`14px`) is smaller than body (`16px`). |
| | 2. Common Region | **Pass** | Diagnostic box (`136`) and guide (`167`) are cleanly framed. |
| | 3. Proximity | **Needs Work** | Footer links (`227–233`) and guide links (`193–195`) are `<24px` tall at `390px`. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Simpler than English `/tools/leak-test` only because core WebRTC/retest/scope features were stripped out! |
| | 5. Similarity | **Pass** | Consistent 3-card diagnostic row (`137–150`) and 3-card explainer (`172–185`). |
| | 6. Uniform Connectedness | **Pass** | Language bar (`197–204`) and `<aside>` (`207–222`) maintain visual cohesion. |
| | 7. Von Restorff Effect | **Pass** | Dark CTA strip (`152`) stands out against `#fafafa`. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Pass** | Focused 1-panel view with 2 CTAs (`161–162`). |
| | 9. Chunking | **Needs Work** | `129ch` prose (`170, 188, 189`) and dense 3-line FAQ (`187–190`) need visual breaks. |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | **Critical honesty breach:** Promises IPv6, DNS & WebRTC STUN testing (`129, 132, 189`), runs ONLY HTTP IPv4 (`242`), and shows static `"DE-FRA-01 (Live-Check)"` (`148`). |
| | 11. Cognitive Load | **Needs Work** | Opening `#mobileNavDrawer` on German mobile dumps an entire **English** navigation menu (`81–121`), spiking confusion. |
| | 12. Flow | **Fail** | No retest button (`#retestBtn`) to verify before/after connecting SWEEPR VPN; `29px` mobile header overlap (`123`). |
| | 13. Goal-Gradient Effect | **Fail** | Static banner (`152–164`) never adapts to `isProtected` (`encrypted === true`), breaking the `Exposed -> Connect VPN -> Retest -> Verified` loop. |
| | 14. Hick's Law | **Pass** | Two clear actions (`Jetzt schützen` vs `Kostenloser Download`). |
| | 15. Mental Model | **Fail** | German users expecting a full `"IP-, DNS- & WebRTC-Leak-Test"` (`129`) see no WebRTC card, no DNS card, and no retest button. |
| | 16. Miller's Law | **Pass** | Compact layout (`3` cards, `5` language switches, `7` footer links). |
| | 17. Peak-End Rule | **Needs Work** | `nav.js:810–928` injects an **English** `#sweeprDiagnosticExportBar` (`Save or Share Your Network Audit Snapshot`) at the bottom of `<main>`. |
| | 18. Selective Attention | **Needs Work** | `13–29px` `.glass-nav` overlap clips the top badge (`125–126`). |
| | 19. Serial Position Effect | **Pass** | Live IP/ISP readout appears immediately at top (`137–150`). |
| | 20. Working Memory | **Needs Work** | Does not echo detected `d.ip` into the CTA headline (unlike English `leak-test.html:704`). |
| | 21. Zeigarnik Effect | **Pass** | Highlighting Telekom/Vodafone DS-Lite IPv6 leaks motivates checking and protecting. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Fast static load + quick `/api/tools/network-check` fetch. |
| | 23. Fitts's Law | **Fail** | `9` targets `<24×24px` (`11 <44×44px`) at `390px` (`62, 193–195, 227–233`). |
| | 24. Jakob's Law | **Fail** | Top nav replaces `#langDropdownBtn` with a solitary `🇬🇧 EN` link (`72`) and drops `#mobileNavDrawer` into English (`81–121`). |
| | 25. Occam's Razor | **Needs Work** | Stripped too aggressively—cut essential WebRTC probe & Honest Scope instead of decorative bloat. |
| | 26. Paradox of the Active User | **Pass** | Auto-runs IP check on load (`239–247`). |
| | 27. Pareto Principle | **Pass** | Targets Germany's exact DS-Lite & FRITZ!Box pain points (`132, 170, 188`). |
| | 28. Parkinson's Law | **Pass** | Instant readout (`<1s`) with zero input forms. |
| | 29. Postel's Law | **Pass** | `/de/` path auto-triggers `EUR` currency (`pricing-config.js:175`) and `currency=EUR` on `/order` (`161`). |
| | 30. Tesler's Law | **Fail** | Fails to perform client-side `RTCPeerConnection` STUN discovery even though the browser supports it. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `154` omits iOS App Store pre-launch status; `155, 161` omit `14,99 €/Monat` standard renewal rate after `2,99 €` month 1. |
| | 32. Visibility of System Status | **Fail** | Static `"DE-FRA-01 (Live-Check)"` (`148`) never reflects real probe state; `#deIp` never changes style when `d.encrypted === true`; `nav.js:530` desktop drawer leak. |
| | 33. Error Prevention | **Fail** | No Honest Scope box (`leak-test.html:387`) warning that IPv6 & OS DNS cannot be probed; `py-12` causes `13–29px` nav overlap (`123`). |
| | 34. Fogg Behavior Model | **Needs Work** | Strong local ISP motivation, **but** missing WebRTC proof, English mobile nav, and missing retest friction reduce trust. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 (Discovery)** -> **Stage 2 (`/order?plan=monthly&offer=intro&currency=EUR`)** localized funnel. Severely weakened by missing WebRTC/retest/Honest Scope parity and missing `leak_test_completed` (`pricing-config.js:590`) + `/api/tools/telemetry` tracking.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast IP/ISP readout (`239–247`), **but** delivers only 1 of the 3 promised checks (`IPv4` only—no `WebRTC`, no `DNS scope`).
  2. **Self-Serve to Support Handoffs:** Missing `/support` link outside the untranslated English mobile drawer (`117`) and missing remediation links (`/guides/disable-ipv6-leak-windows-linux`, `/guides/prevent-webrtc-ip-leak-chromium-firefox`).
  3. **Lifecycle Messaging Alignment:** EUR pricing (`2,99 €` / `89,99 €/Jahr` / `CHF 83.99`) matches canonical truth, **but** omits `14,99 €/Monat` monthly renewal disclosure (`155, 161`) and iOS pre-launch status (`154`).
  4. **Involuntary Churn Prevention:** N/A (acquisition tool).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`13px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` clips `div.text-center.max-w-3xl` (`124`) because `<main>` uses `py-12 md:py-16` (`123`).
  - **Typography & Tap Targets:** `h3` (`14px`) `<` `16px` body (`174, 178, 182`); `3` prose blocks `>75ch` (`max: 129ch`); `9 <24×24px` (`11 <44×44px`) at `390px`.
- **Privacy & Legal Irony Check:** `line 189` promises `"Alle WebRTC-Kandidaten werden lokal in Ihrem Browser ermittelt"`, while no WebRTC script runs on this page! Canonical `SWEEPR VPN (UK Sole Trader)` (`235`) and `gtag.js` (`51–57`) align with `privacy.html`.
- **OS/Desktop Edge States:** `line 154` lists `iOS (WireGuard / .mobileconfig)` without stating Apple App Store is pre-launch (`#220/#240`).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`44` chars ✅), `<meta desc>` (`133` chars decoded / `145` raw ✅), `hreflang` (`7` links ✅), `speculationrules` (`249–283` ✅), `WebApplication` + `BreadcrumbList` JSON-LD (`37` ✅).
  - **Missing `#direct-answer`:** Needs `40–60`w German GEO block (`ci_quality_gate_invariants`).
  - **Stale Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Contrast passes (`0` real failures), **FAIL** on SC 2.5.8 Target Size (`9` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`, Native German)

### Item 1: Unmet IPv6/WebRTC/DNS Scope & Static Card (`website/de-leak-test.html:132, 148, 189`)
- **Before (`lines 132, 148, 189`):**
  > `132`: `Prüfen Sie in 5 Sekunden ohne Anmeldung, ob Ihre öffentliche IPv4-/IPv6-Adresse, DNS-Abfragen oder WebRTC-STUN-Anfragen an Telekom-, Vodafone-DS-Lite- oder 1&1-Anschlüssen sichtbar bleiben.`
  > `148`: `DE-FRA-01 (Live-Check)`
  > Honest Scope: *(completely missing)*
- **Rounds (1–3):**
  - *Round 1 (Draft):* Wire `detectWebRtcCandidates()` (`RTCPeerConnection` IPv4 STUN check) + `#retestBtn` (`Erneut prüfen`) into `de-leak-test.html` so WebRTC testing is genuine, replace static `DE-FRA-01 (Live-Check)` with live WebRTC status (`#deWebrtc`), and add an honest German scope box (`Ehrlicher Testumfang`).
  - *Round 2 (Critique — Pillar A + B3/B7):* Ensure `line 132` accurately states *browser IPv4 & WebRTC STUN* while explaining in the scope block that browser JS cannot read OS DNS tables or probe IPv6 STUN (mirroring `leak-test.html:387` in natural German).
  - *Round 3 (Refine — Critic Sign-off):* Approved—natural native German, 100% technically honest.
- **A-grade Final Iterated Rewrite (German):**
  > `132`: `Prüfen Sie in 5 Sekunden ohne Anmeldung im Browser, ob Ihre öffentliche IPv4-Adresse oder WebRTC-STUN-Kandidaten (z. B. an Telekom-, Vodafone-DS-Lite- oder 1&1-Anschlüssen) sichtbar bleiben.`
  > Card 3 (`147–148`): `Browser-WebRTC (IPv4)` -> `<div id="deWebrtc">Prüfe STUN...</div>` + `<div class="text-xs text-gray-600 mt-1">IPv6 &amp; OS-DNS per Client-Config prüfen</div>`
  > Honest Scope (`new block`): `<strong>Ehrlicher Testumfang:</strong> Browser-JavaScript prüft nur Ihren öffentlichen IPv4-Egress und IPv4-WebRTC-STUN-Kandidaten. IPv6-Lecks und lokale OS-DNS-Resolver kann ein Browser-Skript technisch nicht direkt auslesen—prüfen Sie in Ihrer WireGuard-<code>.conf</code> oder App auf <code>AllowedIPs = 0.0.0.0/0, ::/0</code> und <code>DNS = 10.64.0.1</code>.`

### Item 2: Untranslated English `#mobileNavDrawer` (`website/de-leak-test.html:81–121`)
- **Before (`lines 84–118`):**
  > `Features` | `Pricing` | `Free Privacy & Speed Tools` | `Free IP, DNS & WebRTC Leak Test` | `Free ISP Speed Slowdown Checker` | `Comparisons & Guides` | `ISP Solutions` | `Router Setups` | `Privacy Guides` | `Comparisons` | `Install Now` | `Customer Login` | `Help & Support`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Translate every single mobile drawer label into crisp, idiomatic German and route `/de` links to `/de` / `/de/pricing` / `/de/tools/leak-test`.
  - *Round 2 (Critique — Pillar B8 + UX Copy):* Keep button labels short so 2-column grid tiles (`grid-cols-2`) never wrap awkwardly at `390px`.
  - *Round 3 (Refine — Critic Sign-off):* Approved—100% localized German drawer.
- **A-grade Final Iterated Rewrite (German):**
  > `Funktionen` (`/de#features`) | `Preise` (`/de/pricing`) | `Kostenlose Datenschutz-Tools` | `IP-, DNS- & WebRTC-Leak-Test` (`/de/tools/leak-test`) | `ISP-Drosselungstest` (`/tools/isp-throttling-test`) | `Anleitungen & Vergleiche` | `ISP-Lösungen` | `Router-Setup` | `Guides` | `Vergleiche` | `Jetzt installieren` (`/download`) | `Kunden-Login` (`/login`) | `Hilfe & Support` (`/support`)

### Item 3: Missing iOS Pre-Launch & Renewal Disclosure (`website/de-leak-test.html:154–163`)
- **Before (`lines 154, 155, 161`):**
  > `154`: `🛡️ 1-Klick-Schutz für Windows, macOS, Android, iOS (WireGuard / .mobileconfig) & GL.iNet Router`
  > `155`: `IP-Adresse verbergen & Smart-TV-Tracking stoppen (ab 2,99 € im 1. Monat)`
  > `161`: `Jetzt schützen (2,99 € Testmonat)`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove decorative shield emoji (`154`), mark iOS App Store explicitly as *"in Vorbereitung / .mobileconfig & QR"*, and disclose standard `14,99 €/Monat` monthly renewal rate alongside `2,99 €`.
  - *Round 2 (Critique — Pillar A + B4/B7):* Keep `89,99 €/Jahr (CHF 83.99)` anchor visible so buyers see the 50% annual savings alongside the monthly test option.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite (German):**
  > `154`: `1-Klick-Schutz für Windows (~723 KB), macOS, Android, Router (.conf) &amp; iOS (App Store in Vorbereitung — WireGuard QR / .mobileconfig)`
  > `155`: `IP-Adresse verbergen &amp; Smart-TV-Tracking stoppen (2,99 € im 1. Monat, danach 14,99 €/Monat — oder 89,99 €/Jahr Festpreis)`
  > `161`: `IP jetzt schützen (2,99 € 1. Monat)`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — iOS Pre-Launch Disclosure (`line 154`):** Must explicitly mark native iOS App Store as pre-launch / not yet live alongside `.mobileconfig` / WireGuard QR fallback.
- **`[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]` — Missing GA4 `leak_test_completed` (`pricing-config.js:590`) & `/api/tools/telemetry`:** Adding `/de/tools/leak-test` tracking aligns localized funnel attribution with English `/tools/leak-test` (`#250`).
- **`[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Missing `#direct-answer` (`40–60`w) & `#leak-test-guide-de` (`167–206`):** Adding a German `40–60`w `#direct-answer` block must preserve `<=60`ch `<title>`, `<=160`ch meta desc, and `<30%` intra-cluster 5-gram overlap (`#207`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `13px`/`13px`/`29px` `.glass-nav` overlap (`website/de-leak-test.html:123`):** Change `py-12 md:py-16` to `pt-28 pb-16` so the hero clears the `77px` fixed navbar across `1440/768/390px`.
2. **[P0 | Effort: Med | Impact: High]** **Restore full WebRTC & scope parity (`website/de-leak-test.html:136–150, 239–247`):** Port `detectWebRtcCandidates()`, `#retestBtn` (`Erneut prüfen`), DNS `10.64.0.1` disclaimer card, dynamic `isProtected` CTA states, and the German Honest Scope block (`line 387` equivalent) so the tool delivers what `<title>` and `<h1>` promise.
3. **[P0 | Effort: Low | Impact: High]** **Translate `#mobileNavDrawer` (`lines 81–121`), `<aside aria-label>` (`207`), and `Public Wi-Fi Hub` (`233`) into German + mark iOS pre-launch (`154`) + disclose `14,99 €/Monat` renewal (`155`):** Eliminates language whiplash and aligns with `#220/#240` compliance.
4. **[P1 | Effort: Low | Impact: High]** **Fix `9` `<24×24px` tap targets at `390px` (`lines 62, 193–195, 227–233`) and fix `h3` `14px` < body `16px` (`lines 174, 178, 182` -> add `text-base`):** Restores WCAG 2.2 SC 2.5.8 target sizing and proper heading hierarchy.
5. **[P1 | Effort: Low | Impact: Med]** **Replace plain `🇬🇧 EN` (`72`) with full 6-language `#langDropdownBtn` (matching `pricing-config.js`) and localize `#sweeprDiagnosticExportBar` (`nav.js:810`, plus fix `nav.js:882` `10.66.0.1` -> `10.64.0.1`).**
6. **[P2 | Effort: Low | Impact: Med]** **Add German `40–60`w `#direct-answer` (`ci_quality_gate_invariants`), constrain `129ch` prose (`max-w-[68ch]`), wire `/de/tools/leak-test` into `leak_test_completed` (`pricing-config.js:590`), and refresh `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`).**
