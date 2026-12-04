# Page Audit: `sv--tools--leak-test`

## 1. Header Metadata
- **Slug:** `sv--tools--leak-test`
- **URL Route:** `/sv/tools/leak-test`
- **File Path:** `website/sv-leak-test.html` (`287` lines)
- **Category:** `landing-seo` (Localized Diagnostic Tool — Swedish)
- **Overall Grade:** **D** *(Currency/Language Drift & False-Promise Tool Parity — header & banner quote `2,99 €` (`EUR`) while `<aside>` line `221` displays `£74.99/år` (`GBP`), `pricing-config.js` completely omits `sv`, card 3 displays untranslated English `"SE-STO-01 (Live check)"`, `#mobileNavDrawer` is 100% English, WebRTC/DNS probes are absent, and `.glass-nav` clips `13–29px`)*
- **Pillar Grades:** Pillar A: **D** | Pillar B: **D+** | Pillar C: **D+** | Pillar D: **D+** | Pillar E: **D+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), **13px `.glass-nav` overlap** (`navHeight: 77px` vs `mainPaddingTop: 64px` overlapping `div.text-center.max-w-3xl`), `4` prose blocks `>75ch` (`max: 135ch`, `median: 59ch`), typography `h1=48px / h2=20px / h3=14px`, `0` real contrast failures, `0` tables, `0` lazy unloaded images.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), **13px `.glass-nav` overlap** (`77px` vs `64px`), `1` prose block `>75ch` (`max: 97ch`, `median: 39ch`), `0` contrast failures.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), **29px `.glass-nav` overlap** (`77px` vs `48px` from `py-12`), `0` prose blocks `>75ch` (`max: 45ch`), `h1=30px / h2=18px / h3=14px`, **`10` non-prose interactive targets `<24×24px`** (WCAG 2.5.8 fail: inline links `193, 195, 197`, footer links `229-235`), **`12` targets `<44×44px`** (Fitts fail).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Swedish ISPs (`Telia, Tele2, Telenor, Bahnhof` at lines `8, 170`), real Stockholm node `SE-STO-01` (`37, 132, 148, 175`), `~723 KB` Windows binary (`188`), `10.64.0.1` DNS (`183`), and GL.iNet/OpenWrt/SteamOS `.conf` export (`157`).
  - **Fails Swap Test (Commodity Copy):** `"Dölj din IP-adress och blockera Smart-TV-spårning på 30 sekunder"` (`155`) and `"Gratis Nedladdning"` (`162`) are generic VPN phrases.
- **Proof of Work Artifacts & Gaps:**
  1. **False-Promise Tool Parity (`lines 7, 129, 132, 241-249`):** Promises a browser test for `"IP-, DNS- & WebRTC-läckagetest"` (`129`) and `"IPv4/IPv6-adress ... eller WebRTC STUN-anrop"` (`132`), yet lines `241-249` only execute `fetch('/api/tools/network-check')` (HTTP IPv4 + ISP). Zero `RTCPeerConnection` WebRTC STUN probe, zero DNS disclaimer, zero `#retestBtn`, zero Honest Scope block (`leak-test.html:387`), and zero `#direct-answer` / `.rack-telemetry-bar`.
  2. **English Fake-Live Card (`line 148`):** Card 3 (`"Stockholm WireGuard"`) renders hardcoded English **`SE-STO-01 (Live check)`** without fetching `/api/proof/live-stats`! Ironically, `SE-STO-01` is one of SWEEPR's real `8` POPs (`70.34.208.107`), yet the page fakes a `"Live check"` label in English instead of hydrating real probe status.
- **Mechanism Over Adjectives:** Accurately cites `SE-STO-01`, kernel WireGuard UDP/STUN routing (`179`), `10.64.0.1` (`183`), and `AllowedIPs = 0.0.0.0/0, ::/0` + `MTU = 1420` (`188`), though `132` implies connecting via `SE-STO-01` directly in the browser test when it is just an HTTP check.
- **Opinionated POV:** Correctly explains why browser proxy extensions leak WebRTC UDP (`170, 179`).
- **AI Clichés & Language Integrity Defects:**
  - **Untranslated English `#mobileNavDrawer` (`lines 81-121`):** 100% English menu (`Features`, `Pricing`, `Install Now`, `Customer Login`, `Help & Support`).
  - **English strings in body/footer:** `"SE-STO-01 (Live check)"` (`148`), footer `"Public Wi-Fi Hub"` (`235`), `og:image:alt` (`29`), `<aside aria-label="Recommended Next Step">` (`209`), and `nav.js:817-838` Export Bar.
- **Cross-Page / Truth Inconsistencies:**
  1. **Mixed EUR + GBP Currency Drift (`lines 68, 157, 161` vs `221`):** Header (`68`) and CTA (`157, 161`) use **`2,99 €`** (`currency=EUR`, JSON-LD `37` sets `priceCurrency: "EUR"`), while `<aside>` (`line 221`) says **`Jämför priser (£74.99/år)`** in GBP (`£`) instead of **`89,99 €/år`** (`protected-registry.json:2416`)!
  2. **`pricing-config.js` Locale Blind Spot (`lines 174-217`):** `getActiveCurrency()` (`174-176`) only maps `/de|/fr|/es` to `EUR`—leaving `/sv/` defaulting to `GBP` (`£74.99`); `LANG_FLAGS` (`180-189`) omits `sv` completely (falling back to `🇬🇧 EN`); `getLocalizedRoutesForPath()` (`199-201`) omits `sv` completely.
  3. **Renewal & iOS Scope Omissions (`lines 154-161`):** Line `157` quotes `"2,99 €"` without stating the standard `14,99 €/mån` renewal rate or `89,99 €/år` price beside the button (`161`), and `154` omits platform/iOS pre-launch clarity.
  4. **In-Tunnel DNS Drift (`nav.js:882`) & Missing GA4 (`pricing-config.js:590`):** Runbook `.txt` emits `10.66.0.1` instead of `10.64.0.1` (`183`), and `leak_test_completed` ignores `/sv/tools/leak-test`.
  5. **Cache-Buster Drift (`lines 40, 48-50`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `<h1>` (`129`) and 3 metric boxes (`137–150`) sit up top, but `.glass-nav` clips `13–29px` of the top badge (`125`), and `#direct-answer` is missing. |
| **B2. Scannability** | **Needs Work** | Desktop `1440px` has **`4` prose blocks `>75ch`** (`max: 135ch`: `132, 170, 188, 189`) and `768px` has `1` (`97ch`); no structured comparison table exists. |
| **B3. Plain Everyday Language** | **Needs Work** | `"WebRTC STUN-anrop"` (`132, 170`), `"kärnbaserad WireGuard"` (`179`), and `"AllowedIPs = 0.0.0.0/0, ::/0 och MTU = 1420"` (`188`) lack brief plain-Swedish context. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Skydda Nu (2,99 € Prova)"` (`161`) and `"Gratis Nedladdning"` (`162`) are generic; no `"Kör testet igen"` retest button exists. |
| **B5. User Outcomes Over Features** | **Needs Work** | Banner (`154–158`) jumps to specs (`10 Gbps`, `.conf`, `SteamOS`) before relating to the exposed IP/ISP result just shown above. |
| **B6. Progressive Disclosure** | **Needs Work** | Skips candidate-level WebRTC ICE output and Honest Scope limits (`leak-test.html:387`) straight to pricing CTA (`152`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Contradictory `2,99 €` (`161`) vs `£74.99/år` (`221`), missing `14,99 €/mån` renewal disclosure, missing Windows Authenticode/SmartScreen reassurance, and missing iOS pre-launch notice. |
| **B8. Consistent Voice / Tone** | **Fail** | Mixes Swedish (`"du"`, `"Kontrollerar..."`) with English `"SE-STO-01 (Live check)"` (`148`), 100% English `#mobileNavDrawer` (`84–118`), `"Public Wi-Fi Hub"` (`235`), and English `nav.js` Export Bar (`817`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Natural Swedish *du/din* (`"din publika IP"`, `"ditt hemma-Wi-Fi"` at `132, 183, 216`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Two separate language strips (`200–206` and `229–234`) plus two competing conversion panels (`152–164` and `209–224`) both pushing `/download` + `/pricing`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:** Light card layout (`0` contrast errors), but `<main class="... py-12 md:py-16">` (`line 123`) collides with `style.css:119` fixed `.glass-nav` (`77px`), clipping **`13px` at `1440px`/`768px` and `29px` at `390px`**. Prose reaches **`135ch`** at `1440px` (`4` blocks `>75ch`) and `97ch` at `768px`.
- **AI Tells:** Emoji `🛡️` (`154`), flag badge (`126`), dark gradient upsell card (`152`) stacked above emerald `<aside>` (`209`), and static English `"SE-STO-01 (Live check)"` (`148`).
- **Tap Targets (`390px`):** `10` targets `<24px` (`193, 195, 197, 229–235`), `12` `<44px`.

### Mandatory "What to Delete / Cut" List
1. **Delete English `"SE-STO-01 (Live check)"` (`line 148`)** — replace with real `/api/proof/live-stats` Stockholm/London probe hydration or Swedish WebRTC ICE status.
2. **Delete hardcoded `£74.99/år` GBP on `line 221`** — replace with `89,99 €/år` (linking `/pricing?currency=EUR` + `<span data-price="annualStr">`) to match `2,99 €` (`68, 157, 161`).
3. **Delete false IPv6 / WebRTC STUN / DNS probe claims (`lines 129, 132, 170`)** *unless* `detectWebRtcCandidates()` and Honest Scope caveats are implemented in `241–249`. Also remove misleading `"Anslut via ... SE-STO-01"` wording (`132`) that implies the browser page routes through Stockholm.
4. **Delete untranslated English `#mobileNavDrawer` (`lines 84–118`) and footer `"Public Wi-Fi Hub"` (`line 235`)** — localize to Swedish.
5. **Cut `py-12 md:py-16` (`line 123`)** -> `pt-28 pb-16`, and merge redundant language bars (`200–206` vs `229–234`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Fail** | `29px` nav clipping over the `🇸🇪` pill (`125`), English `"Live check"` (`148`), GBP/EUR clash (`221`), and English mobile drawer (`84–118`) break craft. |
| | Common Region | **Pass** | Diagnostic card (`136`), guide section (`167`), and `<aside>` (`209`) have clear card borders. |
| | Proximity | **Pass** | Result boxes (`137–150`) and CTA banner (`152`) sit cleanly inside `.glass-card`. |
| | Prägnanz | **Pass** | Clean 3-column structure. |
| | Similarity | **Pass** | Consistent emerald primary vs white/outline secondary buttons. |
| | Uniform Connectedness | **Pass** | Related diagnostic metrics and explanation tiles share clear container boundaries. |
| | Von Restorff Effect | **Needs Work** | Dark gradient banner (`152`), `<aside>` (`209`), and dark `nav.js` Export Bar (`817`) compete sequentially. |
| **Memory & Decisions (14)** | Choice Overload | **Pass** | Two primary actions per CTA container (`161–162, 220–221`). |
| | Chunking | **Needs Work** | `4` prose blocks `>75ch` at `1440px` (`max: 135ch`) and `1` at `768px` (`97ch`). |
| | Cognitive Bias | **Needs Work** | Mixing `€` (`161`) and `£` (`221`) plus English `"Live check"` (`148`) creates skepticism right before checkout. |
| | Cognitive Load | **Needs Work** | Code-switching between Swedish, English (`84–118, 148, 235`), EUR (`68, 161`), and GBP (`221`) raises extraneous load. |
| | Flow | **Fail** | No WebRTC probe, no `"Kör om test"` button, and `/pricing` links (`68, 221`) load in GBP instead of EUR. |
| | Goal-Gradient | **Needs Work** | Missing live WebRTC check state and retest verification loop. |
| | Hick's Law | **Pass** | Minimal CTA count in hero and aside. |
| | Mental Model | **Fail** | Promises IPv4/IPv6 + WebRTC + DNS leak testing (`129, 132`) while running only an HTTP IPv4 lookup (`244`), and `132` implies connecting through `SE-STO-01`. |
| | Miller's Law | **Pass** | 3 status cards + 3 guide cards stay within `7±2`. |
| | Peak-End Rule | **Needs Work** | Ends with GBP price clash (`221`), English `nav.js` Export Bar (`817`), and English `"Public Wi-Fi Hub"` (`235`). |
| | Selective Attention | **Needs Work** | Top pill (`125`) is clipped `13–29px` by `.glass-nav`. |
| | Serial Position | **Pass** | Diagnostic output first (`137`), remediation second (`152`), FAQ last (`167`). |
| | Working Memory | **Needs Work** | Omits `14,99 €/mån` renewal rate and `89,99 €/år` next to `2,99 €` (`161`). |
| | Zeigarnik Effect | **Needs Work** | Without a retest button, users cannot close the diagnostic loop after turning on a VPN. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Static HTML + lightweight `/api/tools/network-check` + `speculationrules` (`251–285`). |
| | Fitts's Law | **Fail** | `10` targets `<24px` (`193, 195, 197, 229–235`) and `12` `<44px` at `390px`. |
| | Jakob's Law | **Needs Work** | Lacks header `#langDropdownBtn` (`leak-test.html:141`) and retest button expected on leak tests. |
| | Occam's Razor | **Needs Work** | Duplicate language lists (`200–206` & `229–234`) and stacked CTA boxes (`152` & `209`). |
| | Paradox of the Active User | **Needs Work** | Active testers toggling WireGuard must manually reload the page to re-check. |
| | Pareto Principle | **Needs Work** | Skips `RTCPeerConnection` WebRTC leak check, missing the key browser-only leak vector. |
| | Parkinson's Law | **Pass** | Compact `287`-line single-screen tool. |
| | Postel's Law | **Fail** | `catch {}` (`248`) silently ignores errors, leaving `"Kontrollerar..."` (`140, 144`) frozen. |
| | Tesler's Law | **Needs Work** | Omits Honest Scope limits (browser JS cannot read OS DNS resolvers). |
| **Interaction & Friction (4)** | Information Scent | **Fail** | `"Jämför priser (£74.99/år)"` (`221`) links to GBP `/pricing` while `"Priser (€2,99 1:a mån)"` (`68`) quotes EUR. |
| | Visibility of System Status | **Fail** | Static English `"SE-STO-01 (Live check)"` (`148`), silent fetch error freeze (`248`), no WebRTC status, `#mobileNavDrawer` `display: block` resize leak (`nav.js:530`). |
| | Error Prevention | **Needs Work** | No Honest Scope warning; no `14,99 €/mån` renewal disclosure (`161`). |
| | Fogg Behavior Model | **Needs Work** | Currency/language mismatches (`148, 221, 84–118`) reduce trust right at the conversion prompt. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 (Discovery)** Swedish search intent -> **Stage 2 (Trial/Checkout)** (`/order?plan=monthly&offer=intro&currency=EUR` at `161`, `/pricing` at `68, 221`). Because `pricing-config.js:174-217` omits `sv`, `/pricing` falls back to `GBP` unless `?currency=EUR` is appended.
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast IP/ISP readout (`244`), but incomplete diagnostic TTV (no WebRTC, no Retest, static `SE-STO-01` label).
  - *Self-Serve to Support Handoffs:* Zero `/support` link in `<main>`; only inside English `#mobileNavDrawer` (`117`).
  - *Lifecycle Messaging Alignment:* **Fails** due to `2,99 €` (`68, 157, 161`) vs `£74.99/år` (`221`) currency contradiction, missing `14,99 €/mån` renewal rate, missing `sv` in `pricing-config.js`, and missing GA4 `leak_test_completed` (`pricing-config.js:590`).
  - *Involuntary Churn Prevention:* Explicit `14,99 €/mån` renewal microcopy needed at `161`.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow across breakpoints, but **`.glass-nav` clips `13px` (`1440/768px`) and `29px` (`390px`)**, `4` prose blocks `>75ch` (`135ch` at `1440px`, `1` at `768px`), `10` targets `<24px` / `12` `<44px` at `390px`, and `#mobileNavDrawer` desktop leak (`nav.js:530`).
- **Privacy / Legal Irony Check:** `gtag.js` (`51–57`) bot-gated (`nav.js:18-48`) and disclosed in `/privacy`; canonical `SWEEPR VPN (UK Sole Trader)` (`237`); zero ad pixels or founder names.
- **OS / Desktop Edge States:** `nav.js:598-750` rewrites `/download` (`73, 162, 220`), but `nav.js:741-746` omits `sv` Play label and `#mobileInstallHelperSheet` (`655–691`) renders in English on Swedish iOS/Android devices.
- **CWV / SEO / OG / WCAG 2.2 AA:** `<title>` `50` ch (`<=60` PASS); `<meta desc>` `134` ch decoded / `138` raw (`<=160` PASS); reciprocal `hreflang` (`11–17`, PASS); JSON-LD (`37`, `sv` + `EUR`, `SE-STO-01`); `og:locale="sv_SE"`, `og-tools.png` (`24, 28`, PASS); `speculationrules` (`251–285`, PASS). Fails WCAG 2.5.8 (`10` targets `<24px`) and stale cache-busters (`40, 48–50`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite` — Native Swedish)

### Item 1 — `<aside>` Currency Drift (`line 221`) — `£74.99/år` vs `89,99 €/år`
- **Before (`website/sv-leak-test.html:221`):**
  > `Jämför priser (£74.99/år)` (linking to `/pricing`)
- **Round 1 Critique (Editorial Critic):** Critical currency drift: nav (`68`), JSON-LD (`37`), and CTA (`157, 161`) quote `EUR` (`2,99 €`), whereas line `221` displays GBP `£74.99/år` and sends users to GBP `/pricing`.
- **Round 2 Draft & Critique (SV):** *"Jämför priser (89,99 €/år)"* linking to `/pricing?currency=EUR` with `<span data-price="annualStr">` once `pricing-config.js` supports `sv`.
- **Round 3 Critique (Critic A-Grade Check):** Keep crisp Swedish phrasing (`89,99 €/år`) and exact EUR price parity.
- **A-Grade Final Iterated Rewrite (SV):**
  > `Jämför priser (89,99 €/år)` *(href `/pricing?currency=EUR`, wrapped with `<span data-price="annualStr">89,99 €</span>/år`)*

### Item 2 — Static English Node Card (`line 148`) — `"SE-STO-01 (Live check)"`
- **Before (`website/sv-leak-test.html:148`):**
  > `SE-STO-01 (Live check)`
- **Round 1 Critique:** Fails B8 (English text on Swedish page) and Pillar A Proof Honesty (static `"Live check"` string without `/api/proof/live-stats` hydration).
- **Round 2 Draft & Critique (SV):** Bind to `/api/proof/live-stats` (`data-live-proof="online-pops"`) with an honest Swedish fallback (`"SE-STO-01 • Stockholm 10 Gbps"`), avoiding fake `"Live check"` wording until hydrated.
- **Round 3 Critique:** Verify concise single-line fit inside the 3-column card (`146–149`).
- **A-Grade Final Iterated Rewrite (SV):**
  > `SE-STO-01 · Stockholm (10 Gbps)` *(populated dynamically with live status from `/api/proof/live-stats`, e.g., `SE-STO-01 · Online (8/8 noder)`)*

### Item 3 — Hero Subhead (`line 132`) — Unmet WebRTC/IPv6 Claims & Misleading Routing Wording
- **Before (`website/sv-leak-test.html:132`):**
  > `Se direkt om din publika IPv4/IPv6-adress, din internetleverantör eller WebRTC STUN-anrop är synliga. Anslut via vår RAM-baserade 10 Gbps WireGuard-gateway i Stockholm (SE-STO-01).`
- **Round 1 Critique:** Fails Pillar A & Mental Model: `241–249` never tests WebRTC STUN or IPv6, and `"Anslut via..."` reads as if the web test itself connects you to `SE-STO-01`.
- **Round 2 Draft & Critique (SV):** Pair with `detectWebRtcCandidates()` parity (`Action #2`), use plain Swedish for WebRTC, and separate the live check from the WireGuard Stockholm gateway recommendation.
- **Round 3 Critique:** Keep under `75ch` per line on desktop (`max-w-2xl`) and ensure natural idiomatic Swedish.
- **A-Grade Final Iterated Rewrite (SV):**
  > `Kontrollera direkt vilken publik IP-adress och internetleverantör webbplatser ser, och om webbläsarens WebRTC-samtal avslöjar din verkliga anslutning utanför tunneln.`

### Item 4 — `#mobileNavDrawer` (`lines 84–118`) & Renewal Microcopy (`157, 161`)
- **Before (`website/sv-leak-test.html:84-118, 161`):**
  > Drawer: `Features` | `Pricing` | `Free Privacy & Speed Tools` | `Free IP, DNS & WebRTC Leak Test` | `Free ISP Speed Slowdown Checker` | `Comparisons & Guides` | `Install Now` | `Customer Login` | `Help & Support`
  > Line `161`: `Skydda Nu (2,99 € Prova)`
- **Round 1 Critique:** Fails B8 (100% English drawer) and B7 (`161` omits `14,99 €/mån` standard renewal price and `89,99 €/år` option).
- **Round 2 Draft & Critique (SV):** Translate drawer into idiomatic Swedish (routing `Priser` to `/pricing?currency=EUR`), rewrite `161` with specific action verb (`"Dölj min IP (2,99 € 1:a mån)"`), and add renewal microcopy + iOS pre-launch clarity (`154`).
- **Round 3 Critique:** Verify exact canonical EUR numbers (`2,99 €` intro, `14,99 €/mån`, `89,99 €/år`, 14 days refund).
- **A-Grade Final Iterated Rewrite (SV):**
  > **Drawer:** `Funktioner` (`/#features`) | `Priser` (`/pricing?currency=EUR`) | `Gratis nätverksverktyg` | `IP- & WebRTC-läckagetest — Se på 5 s om din IP är synlig` (`Gratis`) | `ISP-strypningstest — Kontrollera kvällshastighet` (`Gratis`) | `Guider & jämförelser (EN)` (`ISP-lösningar`, `Routerguider`, `Integritetsguider`, `Jämförelser`) | `Ladda ner SWEEPR VPN` | `Kundinloggning` | `Support`
  > **Eyebrow (`154`):** `Windows (~723 KB), macOS, Android & routrar · iOS via DNS-profil / WireGuard (app före lansering)`
  > **Button (`161`) + Sub-CTA:** `Dölj min IP (2,99 € 1:a mån)` — `Därefter 14,99 €/mån (eller 89,99 €/år fast pris) · Avsluta med 1 klick · 14 dagars garanti`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Adding a `40–60`-word Swedish `#direct-answer` GEO block + `"SWEEPR VPN Engineering"` byline must preserve `<30%` 5-gram Dice uniqueness.
- `[TRIBUNAL_CANDIDATE: #220 / #240]` — Clarifying iOS App Store pre-launch status (`line 154` and `nav.js` mobile sheet).
- `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels (#250 P1-CRO)]` — Extending `pricing-config.js:174-217` for `/sv` (`EUR` default until SEK is added, `sv` flag in `LANG_FLAGS`, `sv` in `getLocalizedRoutesForPath()`) and wiring `leak_test_completed` (`pricing-config.js:590`) on `/sv/tools/leak-test`.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** Fix GBP drift at `website/sv-leak-test.html:221` (`£74.99/år` -> `89,99 €/år` linking `/pricing?currency=EUR`, update `68` to `/pricing?currency=EUR`), and extend `website/pricing-config.js:174-217` with `sv` (`EUR` fallback or SEK table, `LANG_FLAGS.sv`, and `getLocalizedRoutesForPath()`) `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]`.
2. **[P0 | Effort: Med | Impact: High]** Port `detectWebRtcCandidates()` (`RTCPeerConnection`), `"Kör om test"` (`#retestBtn`), DNS caveat, and Honest Scope & Limitations into `website/sv-leak-test.html:136-249`, and fix silent `catch {}` (`248`).
3. **[P0 | Effort: Low | Impact: High]** Replace `py-12 md:py-16` with `pt-28 pb-16` on `<main>` (`website/sv-leak-test.html:123`) to fix `13px`/`29px` `.glass-nav` overlap (`style.css:119`).
4. **[P0 | Effort: Low | Impact: High]** Replace English `"SE-STO-01 (Live check)"` (`148`) with `/api/proof/live-stats` hydration, and translate `#mobileNavDrawer` (`81–121`), footer `"Public Wi-Fi Hub"` (`235`), `og:image:alt` (`29`), `<aside aria-label>` (`209`), and `nav.js` sheets/export bar into Swedish.
5. **[P1 | Effort: Low | Impact: Med]** Fix `nav.js:882` DNS `10.66.0.1` -> `10.64.0.1`, add `14,99 €/mån` renewal microcopy under `161`, and mark iOS pre-launch status at `154` `[TRIBUNAL_CANDIDATE: #220/#240]`.
6. **[P1 | Effort: Low | Impact: Med]** Fix `#mobileNavDrawer` resize leak (`nav.js:530`), enlarge `10` mobile tap targets `<24px` (`193, 195, 197, 229–235`) to `min-h-[44px]`, constrain desktop prose `max-w-prose` (`135ch` -> `<=75ch`), and update stale cache-busters (`40, 48–50`) to `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
7. **[P2 | Effort: Low | Impact: Med]** Add Swedish `#direct-answer` (`40–60` words) + byline `[TRIBUNAL_CANDIDATE: #250]`, add header `#langDropdownBtn` parity, and wire `leak_test_completed` (`pricing-config.js:590`).
