# Page Audit: `es--tools--leak-test`

## 1. Header Metadata
- **Slug:** `es--tools--leak-test`
- **URL Route:** `/es/tools/leak-test`
- **File Path:** `website/es-leak-test.html` (`285` lines)
- **Category:** `landing-seo` (Localized Diagnostic Tool — Spanish)
- **Overall Grade:** **D+** *(Visibly Template-Stripped & High Friction — promises IPv4/IPv6, DNS, and WebRTC STUN diagnostics in Spanish, yet executes only an HTTP IPv4 fetch, ships a 100% untranslated English `#mobileNavDrawer`, omits Honest Scope & `#direct-answer`, and suffers 13–29px fixed-nav overlap across all viewports)*
- **Pillar Grades:** Pillar A: **D** | Pillar B: **D+** | Pillar C: **D+** | Pillar D: **D+** | Pillar E: **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), **13px `.glass-nav` overlap** (`navHeight: 77px` vs `mainPaddingTop: 64px` overlapping `div.text-center.max-w-3xl`), `2` prose blocks `>75ch` (`max: 101ch`, `median: 60ch`), typography `h1=48px / h2=20px / h3=14px`, `0` real contrast failures, `0` tables, `0` lazy unloaded images.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), **13px `.glass-nav` overlap** (`77px` vs `64px`), `1` prose block `>75ch` (`max: 76ch`, `median: 39ch`), `0` contrast failures.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), **29px `.glass-nav` overlap** (`77px` vs `48px` from `py-12`), `0` prose blocks `>75ch` (`max: 47ch`), `h1=30px / h2=18px / h3=14px`, **`9` non-prose interactive targets `<24×24px`** (WCAG 2.5.8 fail: inline links at lines `193, 195`, footer links `227-233`), **`11` targets `<44×44px`** (Fitts fail).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Specific Spanish ISP names (`Movistar, Orange, Digi, Vodafone` at lines `8, 132, 170`), `~723 KB` Windows client (`188, 215`), `10.64.0.1` in-tunnel DNS (`183`), `MTU = 1412` PPPoE tip (`188`), and `30s` home Wi-Fi scanner (`157`).
  - **Fails Swap Test (Commodity Copy):** `"Protección en 1 Clic..."` (`154`), `"Precio fijo..."` without mechanism (`157`), and generic `"Descarga gratuita"` (`162`) could sit on Surfshark or CyberGhost unchanged.
- **Proof of Work Artifacts & Gaps:**
  1. **Critical False-Promise Tool Parity Defect (`lines 7, 129, 132, 239-247`):** `<title>`, `<h1>`, and hero subhead (`132`) explicitly promise an **IPv4/IPv6, DNS, and WebRTC STUN** leak test (`"si tu dirección IPv4/IPv6 pública, tu proveedor de internet ... o tus consultas WebRTC STUN están visibles"`). In reality, lines `239-247` only run a single `fetch('/api/tools/network-check')` HTTP IPv4 call (`#esIp`, `#esIsp`)—completely omitting `detectWebRtcCandidates()` (`RTCPeerConnection`), DNS resolver disclosure/caveat, a `#retestBtn` re-run button, captured proof screenshots (`tool-leak-test.webp` / `desktop-dark-mode.webp`), and the **Honest Scope & Limitations** block present on `/tools/leak-test` (`leak-test.html:387`).
  2. **Static Fake-Live Node Card (`line 148`):** Card 3 (`"Nodo WireGuard Cercano"`) hardcodes static text `"Ámsterdam / Fráncfort (10 Gbps)"` without calling `/api/proof/live-stats` or displaying a real latency/load probe.
  3. **Missing `.rack-telemetry-bar` & `#direct-answer`:** Unlike English `/tools/leak-test` (`leak-test.html:222-248`), this localized page omits both the telemetry status strip and the `40–60`-word `#direct-answer` GEO summary.
- **Mechanism Over Adjectives:** Guide cards (`173-184`) accurately explain `10.64.0.1` DNS, `AllowedIPs = 0.0.0.0/0, ::/0`, and `MTU = 1412` for PPPoE fibre, yet the live widget above them provides zero ICE candidate or STUN socket output.
- **Opinionated POV:** Appropriately calls out browser-only VPN extensions leaking UDP/WebRTC (`170, 179`), though misses an honest caveat that no browser JS page can inspect OS-level DNS tables directly.
- **AI Clichés & Language Integrity Defects:**
  - **100% Untranslated English `#mobileNavDrawer` (`lines 81-121`):** Mobile users tapping the hamburger icon see `"Features"`, `"Pricing"`, `"Free Privacy & Speed Tools"`, `"Free IP, DNS & WebRTC Leak Test"`, `"Install Now"`, `"Customer Login"`, `"Help & Support"` in English inside an `<html lang="es">` page.
  - **Untranslated Footer Link (`line 233`):** `"Public Wi-Fi Hub"` left in English.
  - **Untranslated `og:image:alt` (`line 29`) & `<aside aria-label="Recommended Next Step">` (`line 207`).**
- **Cross-Page / Truth Inconsistencies:**
  1. **iOS App Store Pre-Launch Violation (`line 154`):** Lists `"iOS (WireGuard / .mobileconfig)"` without explicitly marking the native iOS App Store client as pre-launch / not yet live (`#220`/`#240`).
  2. **Intro Renewal Omission (`line 161`):** `"Proteger ahora (2,99 € prueba)"` links to `/order?plan=monthly&offer=intro&currency=EUR` without stating the standard `14,99 €/mes` post-month-1 rate beside the button.
  3. **In-Tunnel DNS Drift (`website/nav.js:882`):** The injected `#sweeprDiagnosticExportBar` runbook generator on `/es/tools/leak-test` emits `10.66.0.1` instead of `10.64.0.1` (`line 183`) and renders exclusively in English.
  4. **Missing GA4 Conversion Event (`website/pricing-config.js:590`):** `leak_test_completed` only checks `/tools/leak-test` and `/leak-test.html`, never firing on `/es/tools/leak-test`.
  5. **Cache-Buster Drift (`lines 40, 48, 49, 50`):** References `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), and `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `<h1>` (`129`) and 3-card widget (`137–150`) sit above the fold, but `.glass-nav` clips the top `13–29px` of the badge (`125`), and there is no `#direct-answer` `40–60`-word summary above or below the widget. |
| **B2. Scannability** | **Needs Work** | Clean 3-column summary (`137–150`) and 3-column guide cards (`172–185`), but FAQ `<p>` blocks (`188–189`) and `132` hit `101ch` at `1440px` (`2` blocks `>75ch`), and zero comparison table exists. |
| **B3. Plain Everyday Language** | **Needs Work** | `"consultas WebRTC STUN"` (`132`), `"sockets WebRTC STUN"` (`170`), `"candidatos WebRTC"` (`189`), and `"MTU = 1412 para fibra PPPoE"` (`188`) lack 1-clause plain-Spanish explanations for non-network-engineers. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Proteger ahora (2,99 € prueba)"` (`161`) and `"Descarga gratuita"` (`162`) are generic; no `"Volver a comprobar"` (retest) button exists on the diagnostic card (`136–150`). |
| **B5. User Outcomes Over Features** | **Needs Work** | Banner (`154–155`) stacks platform names and `"Bloquea el Rastreo Smart-TV"` before clarifying what the test just found on the user's connection (e.g., whether their ISP IP is exposed). |
| **B6. Progressive Disclosure** | **Needs Work** | Jumps straight from 3 static-looking result boxes (`137–150`) to purchase CTA (`152–164`) without showing candidate-level WebRTC/ICE rows or Honest Scope limits (`leak-test.html:387`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Omits post-trial renewal rate (`14,99 €/mes` after `2,99 €` month 1) at `161`, omits Windows SmartScreen / Authenticode trust note at `162`/`218`, omits iOS pre-launch clarification at `154`, and fails to explain why the page cannot read OS DNS resolvers. |
| **B8. Consistent Voice / Tone** | **Fail** | Switches abruptly from natural Castilian Spanish (`"tu operador"`, `"Comprobando..."`) to 100% English in `#mobileNavDrawer` (`84–118`), `"Public Wi-Fi Hub"` (`233`), and `nav.js:817-838` Export Bar. |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistent informal Spanish *tú* (`"tu dirección"`, `"tu operador"`, `"Sella tus fugas"` at `132, 170, 214`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Dual conversion banners (`152–164` inside tool card + `207–222` `<aside>`) both pitch `~723 KB` Windows + `2,99 €` without differentiating action context; duplicate 6-language lists at `197–204` and `227–232`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:** Crisp light card layout (`#fafafa` bg, `#ffffff` cards), high contrast (`0` real WCAG failures). However, `<main>` (`line 123`) uses `py-12 md:py-16` (`48px`/`64px`), colliding with `style.css:119` `.glass-nav { position: fixed }` (`77px` tall) for a **`13px` overlap at `1440px`/`768px` and `29px` at `390px`**, slicing into the `🇪🇸 Diagnóstico Gratuito...` pill badge (`125`).
- **AI Tells:** Generic dark gradient banner (`152`) with emoji shield (`154`), stacked above a second emerald `<aside>` banner (`207`), plus emoji flag pill (`126`) and static `"Ámsterdam / Fráncfort (10 Gbps)"` badge (`148`) posing as a live probe result.
- **Line Measure & Tap Targets:** `2` prose blocks exceed `75ch` (`max: 101ch` at `1440px`, `1` at `768px`); `9` non-prose links are `<24px` tall (`16px` inline links `193, 195`, footer links `227–233`), `11` `<44px`.

### Mandatory "What to Delete / Cut" List
1. **Delete false IPv6 / WebRTC STUN / DNS probe claims in `129, 132, 170`** *unless* `detectWebRtcCandidates()` (`RTCPeerConnection`) and DNS Honest Scope caveats from `website/leak-test.html` are ported here—never claim tests that `lines 239–247` do not execute.
2. **Delete static placeholder `"Ámsterdam / Fráncfort (10 Gbps)"` (`line 148`)** — replace with live `/api/proof/live-stats` latency/POP hydration (`data-live-proof`) or an honest `"Estado WebRTC / ICE"` card populated by real browser STUN probing.
3. **Delete untranslated English strings in `#mobileNavDrawer` (`lines 84–118`) and footer `"Public Wi-Fi Hub"` (`line 233`)** — replace with native Spanish navigation labels.
4. **Cut duplicate bottom language list (`lines 227–232`) or `197–204`** — keep one accessible `>=44px` language switcher (ideally `#langDropdownBtn` parity in header + single footer row) instead of two competing language bars 25 lines apart.
5. **Delete `py-12 md:py-16` on `<main>` (`line 123`)** — replace with `pt-28 pb-16` to eliminate the `13–29px` fixed-navbar clipping.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Fail** | `29px` fixed-nav clipping over the top pill badge (`125`) on `390px` and English mobile drawer (`84–118`) immediately signal an unfinished template. |
| | Common Region | **Pass** | Diagnostic card (`136`), guide section (`167`), and `<aside>` (`207`) use distinct surface borders and radii. |
| | Proximity | **Pass** | 3-metric result grid (`137–150`) groups IP, ISP, and gateway cleanly above its action banner. |
| | Prägnanz | **Pass** | Simple 3-card + 3-column guide hierarchy without extraneous widgets. |
| | Similarity | **Pass** | Consistent emerald `.btn-go` primary vs white/outline secondary CTAs (`161–162, 218–219`). |
| | Uniform Connectedness | **Pass** | Result grid and dark remediation banner share one outer `.glass-card` container (`136–165`). |
| | Von Restorff Effect | **Needs Work** | Dark gradient CTA (`152`) dominates inside the tool card while `<aside>` (`207`) and `nav.js:817` Export Bar also vie for post-test attention. |
| **Memory & Decisions (14)** | Choice Overload | **Pass** | Focused tool + 2 primary CTAs (`161–162`), avoiding mega-menus or excessive grids. |
| | Chunking | **Needs Work** | `2` prose blocks exceed `75ch` (`101ch` max at `1440px`); `188–189` cram CLI flags and privacy policy into dense 2-line paragraphs. |
| | Cognitive Bias | **Pass** | Uses real ISP/IP exposure feedback (`244–245`) rather than countdown timers or fake scarcity. |
| | Cognitive Load | **Needs Work** | Unexplained `WebRTC STUN/ICE`, `MTU = 1412 PPPoE`, and `AllowedIPs = 0.0.0.0/0, ::/0` (`178, 188`) alongside English mobile drawer copy (`84–118`) spike extraneous load. |
| | Flow | **Fail** | Users expecting an interactive leak test land on a page that runs silently once (`239`), shows no WebRTC/DNS breakdown, has no Retest button, and opens an English menu on mobile. |
| | Goal-Gradient | **Needs Work** | Shows 3 diagnostic boxes (`137–150`) with zero completion progress indicator or post-VPN re-check loop (`#retestBtn` missing). |
| | Hick's Law | **Pass** | Two clear actions per CTA block (`Proteger ahora` / `Descarga gratuita`). |
| | Mental Model | **Fail** | Headline promises `"Test de Fuga IP, DNS y WebRTC"` (`129`), yet `242` only checks HTTP IPv4 and `148` shows static Frankfurt/Amsterdam text—breaking user expectations of what a leak test actually probed. |
| | Miller's Law | **Pass** | 3 metric cards and 3 explanation cards stay well within `7±2`. |
| | Peak-End Rule | **Needs Work** | Page ends on `<aside>` (`207–222`) + English `nav.js` Export Bar (`817`) + English `"Public Wi-Fi Hub"` footer link (`233`). |
| | Selective Attention | **Needs Work** | Top badge (`125`) is partially occluded (`13–29px`) by `.glass-nav`; `"Comprobando..."` (`140, 144`) never updates for bots or failed fetches (`catch {}` swallows errors silently at `246`). |
| | Serial Position | **Pass** | Diagnostic results sit first (`137–150`), followed by remediation (`152–164`) and educational FAQ (`167–206`). |
| | Working Memory | **Needs Work** | Users must remember `"2,99 € 1.er mes"` from nav (`68`) and check `es/pricing` to learn the `14,99 €/mes` renewal price, since `161` omits it. |
| | Zeigarnik Effect | **Needs Work** | Unprotected IP detection should prompt a verifiable before/after retest; missing `#retestBtn` leaves the loop incomplete. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Fast static HTML + lightweight `/api/tools/network-check` fetch + `speculationrules` (`249–283`). |
| | Fitts's Law | **Fail** | `9` targets `<24px` (`16px` inline links `193, 195`, footer links `227–233`) and `11` `<44px` on `390px` mobile; language pills (`199–203`) correctly use `min-h-[48px] min-w-[48px]`. |
| | Jakob's Law | **Needs Work** | Nav omits the standard `#langDropdownBtn` switcher found on `/tools/leak-test` (`leak-test.html:141`) in favor of a hard-coded `🇬🇧 EN` link (`72`). |
| | Occam's Razor | **Needs Work** | Redundant conversion banner (`152–164`) + `<aside>` (`207–222`) + redundant language bars (`197–204` and `227–232`). |
| | Paradox of the Active User | **Needs Work** | Users wanting to re-run after toggling a VPN have no `"Repetir test"` button and must refresh the whole browser tab. |
| | Pareto Principle | **Needs Work** | Captures the 20% IP/ISP check (`242`) but skips WebRTC (`RTCPeerConnection`), which is the #1 browser-only leak vector in Chrome/Firefox. |
| | Parkinson's Law | **Pass** | Concise `285`-line single-screen utility without bloat. |
| | Postel's Law | **Fail** | `catch {}` (`246`) fails silently—leaving `"Comprobando..."` stuck on screen forever if `/api/tools/network-check` times out or ad-blockers intercept it. |
| | Tesler's Law | **Needs Work** | Does not transparently separate what browser JS *can* test (IPv4, WebRTC ICE) from what requires OS/DNS inspection (`leak-test.html:387`). |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | Header `Seguridad Wi-Fi` (`67`) and footer `Public Wi-Fi Hub` (`233`) route to English `/public-wifi` without `(EN)` language warning. |
| | Visibility of System Status | **Fail** | No WebRTC probe status, static `"Ámsterdam / Fráncfort"` card masquerading as live node status (`148`), silent failure leaving `"Comprobando..."` (`246`), and `#mobileNavDrawer` desktop `display: block` resize leak (`nav.js:530`). |
| | Error Prevention | **Needs Work** | No Honest Scope warning that a green/clean HTTP IPv4 check does *not* prove DNS or IPv6 safety; no `14,99 €/mes` renewal disclosure at `161`. |
| | Fogg Behavior Model | **Needs Work** | High privacy motivation, but weak ability/trust when promised WebRTC/DNS checks don't run and mobile menu opens in English. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 (Discovery & Evaluation)** for Spanish-speaking organic searchers, bridging to **Stage 2 (Checkout/Trial)** (`/order?plan=monthly&offer=intro&currency=EUR`) and **Download** (`/download`).
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast passive IP/ISP check on load (`242`), but incomplete TTV because WebRTC STUN and Retest are absent—users testing after connecting SWEEPR cannot click "Retest" without a manual reload.
  - *Self-Serve to Support Handoffs:* Zero `/support` or `/guides/prevent-webrtc-ip-leak-chromium-firefox` link in `<main>`; `/support` only appears inside the untranslated English mobile drawer (`117`).
  - *Lifecycle Messaging Alignment:* Correctly routes to `EUR` pricing (`2,99 €` intro, `89,99 €/año`, `/es/pricing`), but omits the `14,99 €/mes` renewal disclosure (`161`) and iOS pre-launch caveat (`154`), and `nav.js:590` excludes `/es/tools/leak-test` from GA4 `leak_test_completed`.
  - *Involuntary Churn Prevention:* N/A on acquisition tool; transparent renewal copy (`161`) prevents early chargeback/cancellation surprise.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow across all 3 breakpoints, but **`.glass-nav` overlaps hero by `13px` (`1440px`/`768px`) and `29px` (`390px`)**, `2` blocks `>75ch` (`101ch` at `1440px`), `9` targets `<24px` / `11` `<44px` at `390px`, and `#mobileNavDrawer` leaks `display: block` at `1440px` after mobile resize (`nav.js:530`).
- **Privacy / Legal Irony Check:** `gtag.js` (`51–57`, `G-7D28EEMNXX`) disclosed in `/privacy` and masked for bots/headless crawlers in `nav.js:18-48`; canonical entity `SWEEPR VPN (UK Sole Trader)` (`235`); zero unconsented ad pixels or founder personal names.
- **OS / Desktop Edge States:** `nav.js:598-750` rewrites `/download` links (`73, 162, 218`) to OS binaries/Google Play/iOS `.mobileconfig`, **but `nav.js:741-746` only maps `osBtnLbl` (not present here) and `#mobileInstallHelperSheet` (`655-691`) renders in English for Spanish mobile visitors**!
- **CWV / SEO / OG / WCAG 2.2 AA:** `<title>` `49` ch (`<=60` PASS); `<meta desc>` `148` ch (`<=160` PASS); reciprocal `hreflang` (`11–17`, 7 tags PASS); JSON-LD `WebApplication` + `BreadcrumbList` (`37`, PASS); `og:locale="es_ES"`, `og-tools.png` (`24, 28`, PASS); `speculationrules` (`249–283`, PASS). Fails WCAG 2.5.8 (`9` targets `<24px`), missing `#direct-answer`, and stale `?v=` cache-busters (`40, 48–50`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite` — Native Spanish)

### Item 1 — Hero Subhead (`line 132`) — Unmet IPv6/WebRTC/DNS Probe Promise
- **Before (`website/es-leak-test.html:132`):**
  > `Comprueba al instante en tu navegador si tu dirección IPv4/IPv6 pública, tu proveedor de internet (Movistar, Digi, Orange, Vodafone) o tus consultas WebRTC STUN están visibles sin cifrado.`
- **Round 1 Critique (Editorial Critic):** Fails Pillar A Proof Honesty & Pillar D Mental Model: the script (`239–247`) only inspects HTTP IPv4 via `/api/tools/network-check` and never runs `RTCPeerConnection` or DNS queries.
- **Round 2 Draft & Critique (ES):** *"Comprueba qué dirección IP pública y operador (Movistar, Digi, Orange, Vodafone) detectan los sitios web y analiza tus candidatos WebRTC en el navegador."* -> Needs explicit Honest Scope clarity if WebRTC is added, plus B3 plain-Spanish explanation of WebRTC.
- **Round 3 Critique (Critic A-Grade Check):** Assumes `detectWebRtcCandidates()` is ported to match `/tools/leak-test` parity (see P0 Action #1), uses conversational *tú*, explains WebRTC in plain Spanish, and stays `<75ch` cleanly.
- **A-Grade Final Iterated Rewrite (ES):**
  > `Comprueba en segundos qué dirección IP pública y operador (Movistar, Digi, Orange, Vodafone) ven las webs que visitas y si tu navegador filtra direcciones reales mediante llamadas WebRTC.`

### Item 2 — `#mobileNavDrawer` (`lines 84–118`) — 100% Untranslated English Drawer
- **Before (`website/es-leak-test.html:84-118`):**
  > `Features` | `Pricing` | `Free Privacy & Speed Tools` | `Free IP, DNS & WebRTC Leak Test — Check if your real IP is visible in 5 seconds` | `Free ISP Speed Slowdown Checker` | `Comparisons & Guides` (`ISP Solutions`, `Router Setups`, `Privacy Guides`, `Comparisons`) | `Install Now` | `Customer Login` | `Help & Support`
- **Round 1 Critique:** Fails Pillar B8 (language split breaks trust on a Spanish security tool) and Pillar B4 (`Features` / `Install Now` are generic).
- **Round 2 Draft & Critique (ES):** Translate every item into natural Castilian Spanish with action-oriented verbs (`"Probar velocidad de tu operador"`, `"Descargar para tu equipo"`, `"Área de clientes"`) and point `Precios` to `/es/pricing` rather than `/pricing`.
- **Round 3 Critique:** Verify concise mobile drawer widths (`2`-column grid) so labels never wrap awkwardly at `390px` and keep `/es` localized routes where available.
- **A-Grade Final Iterated Rewrite (ES):**
  > `Funciones` (`/es#features`) | `Precios` (`/es/pricing`) | `Herramientas gratuitas de red` | `Test de fuga IP y WebRTC — Comprueba en 5 s qué IP expone tu navegador` (`Gratis`) | `Test de limitación de tu operador — Mide la latencia en hora punta` (`Gratis`) | `Guías y comparativas (EN)` (`Soluciones ISP`, `Configurar router`, `Guías de privacidad`, `Comparativas`) | `Descargar SWEEPR VPN` | `Área de clientes` | `Soporte técnico`

### Item 3 — Banner Platform Claim (`line 154`) — iOS Pre-Launch Omission
- **Before (`website/es-leak-test.html:154`):**
  > `🛡️ Protección en 1 Clic para Windows, macOS, Android, iOS (WireGuard / .mobileconfig) y Routers`
- **Round 1 Critique:** Violates Protected Registry `#220`/`#240` (`apple_app_store: PRE-LAUNCH / NOT YET LIVE`), Pillar C (emoji shield tell), and Pillar B3 (`.mobileconfig` unexplained).
- **Round 2 Draft & Critique (ES):** Remove emoji shield, mark iOS clearly as profile/WireGuard pre-launch, and surface `~723 KB` Windows proof.
- **Round 3 Critique:** Keep banner eyebrow crisp (`<=95` chars) and honest across all 5 platforms.
- **A-Grade Final Iterated Rewrite (ES):**
  > `Cliente nativo Windows (~723 KB), macOS, Android y routers · iOS vía perfil DNS / WireGuard (app en prelanzamiento)`

### Item 4 — Trial CTA & Renewal Disclosure (`line 161`) — Hidden Standard Monthly Rate
- **Before (`website/es-leak-test.html:161`):**
  > `Proteger ahora (2,99 € prueba)`
- **Round 1 Critique:** Fails Pillar B7 (omits standard `14,99 €/mes` renewal price beside the intro button) and Pillar A (generic `"Proteger ahora"`).
- **Round 2 Draft & Critique (ES):** Make the button label specific (`"Ocultar mi IP (2,99 € 1.er mes)"`) and add exact renewal microcopy directly underneath (`"Después 14,99 €/mes · Cancela en 1 clic · Garantía de 14 días"`).
- **Round 3 Critique:** Verify exact canonical EUR pricing (`€2.99` intro, `€14.99/mo` monthly, `€89.99/yr` annual) and action-first CTA verb.
- **A-Grade Final Iterated Rewrite (ES):**
  > **Button:** `Ocultar mi IP (2,99 € 1.er mes)`
  > **Sub-CTA Microcopy:** `Después 14,99 €/mes (o 89,99 €/año fijo) · Cancela en 1 clic · Garantía de 14 días`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Adding a `40–60`-word Spanish `#direct-answer` block + `"SWEEPR VPN Engineering"` E-E-A-T byline to `/es/tools/leak-test` must pass `<30%` intra-cluster 5-gram Dice uniqueness across localized pages.
- `[TRIBUNAL_CANDIDATE: #220 / #240]` — Clarifying iOS App Store pre-launch status at `line 154` (`apps/mobile-ios` not yet live).
- `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels (#250 P1-CRO)]` — Fixing `pricing-config.js:590` so `leak_test_completed` fires on genuine diagnostic completion on `/es/tools/leak-test` (not only a `3500ms` timer on English `/tools/leak-test`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Med | Impact: High]** Port `detectWebRtcCandidates()` (`RTCPeerConnection`), a `"Repetir test"` (`#retestBtn`) button, DNS resolver limitation caveat, and the **Honest Scope & Limitations** box from `website/leak-test.html` into `website/es-leak-test.html:136-247` (in Spanish) so the tool genuinely delivers the WebRTC + IPv4 checks promised at `lines 7, 129, 132`. Also fix `catch {}` at `line 246` to show a recoverable Spanish error state instead of leaving `"Comprobando..."`.
2. **[P0 | Effort: Low | Impact: High]** Replace `py-12 md:py-16` with `pt-28 pb-16` on `<main>` (`website/es-leak-test.html:123`) to eliminate the `13px` (`1440px`/`768px`) and `29px` (`390px`) fixed `.glass-nav` overlap (`style.css:119`).
3. **[P0 | Effort: Low | Impact: High]** Translate `#mobileNavDrawer` (`website/es-leak-test.html:81-121`), footer `"Public Wi-Fi Hub"` (`233`), `og:image:alt` (`29`), `<aside aria-label>` (`207`), and `nav.js:647-700, 810-927` sheets/export bars into Spanish when `document.documentElement.lang === 'es'`.
4. **[P1 | Effort: Low | Impact: High]** Hydrate card 3 (`line 148`, `"Ámsterdam / Fráncfort (10 Gbps)"`) from `/api/proof/live-stats` via `data-live-proof` instead of static fake-live text, and fix `website/nav.js:882` runbook `.txt` DNS `10.66.0.1` -> `10.64.0.1`.
5. **[P1 | Effort: Low | Impact: Med]** Disclose `iOS` pre-launch status (`line 154`) `[TRIBUNAL_CANDIDATE: #220/#240]` and add standard `14,99 €/mes` post-intro renewal microcopy under `line 161`.
6. **[P1 | Effort: Low | Impact: Med]** Fix `#mobileNavDrawer` desktop resize leak (`website/nav.js:530` clearing `style.display` / `body.style.overflow` above `768px`), enlarge `9` mobile tap targets `<24px` (`lines 193, 195, 227-233`) to `min-h-[44px] inline-flex items-center`, constrain prose `max-w-prose` (`1440px` `101ch` -> `<=75ch`), and update stale `?v=` query hashes (`lines 40, 48-50`) to `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
7. **[P2 | Effort: Low | Impact: Med]** Add a `40–60`-word Spanish `#direct-answer` GEO block + E-E-A-T byline `[TRIBUNAL_CANDIDATE: #250]`, port `#langDropdownBtn` parity (`leak-test.html:141-165`), and wire `leak_test_completed` in `pricing-config.js:590` `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]`.
