# Page Audit: `pt-br--tools--leak-test`

## 1. Header Metadata
- **Slug:** `pt-br--tools--leak-test`
- **URL Route:** `/pt-br/tools/leak-test`
- **File Path:** `website/pt-br-leak-test.html` (`287` lines)
- **Category:** `landing-seo` (Localized Diagnostic Tool — Brazilian Portuguese)
- **Overall Grade:** **D** *(Credibility-Harming Currency Drift & Stripped Tool Parity — advertises `US$ 2,99` in nav/banner while `<aside>` line `221` displays `£74.99/ano` GBP, `pricing-config.js` completely omits `pt-br`, WebRTC/DNS probes are absent despite promising them, `#mobileNavDrawer` is 100% English, and `.glass-nav` overlaps the hero by `13–29px`)*
- **Pillar Grades:** Pillar A: **D** | Pillar B: **D+** | Pillar C: **D+** | Pillar D: **D+** | Pillar E: **D+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`, `vw: 1440`), **13px `.glass-nav` overlap** (`navHeight: 77px` vs `mainPaddingTop: 64px` overlapping `div.text-center.max-w-3xl`), `3` prose blocks `>75ch` (`max: 137ch`, `median: 59ch`), typography `h1=48px / h2=20px / h3=14px`, `0` real contrast failures, `0` tables, `0` lazy unloaded images.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), **13px `.glass-nav` overlap** (`77px` vs `64px`), `0` prose blocks `>75ch` (`max: 75ch`, `median: 39ch`), `0` contrast failures.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), **29px `.glass-nav` overlap** (`77px` vs `48px` from `py-12`), `0` prose blocks `>75ch` (`max: 43ch`), `h1=30px / h2=18px / h3=14px`, **`10` non-prose interactive targets `<24×24px`** (WCAG 2.5.8 fail: inline links at `193, 195, 197`, footer links `229-235`), **`12` targets `<44×44px`** (Fitts fail).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Brazilian ISPs (`Vivo, Claro, TIM, Oi` at line `170`), `~723 KB` Windows binary (`188`), `10.64.0.1` DNS (`183, 217`), GL.iNet/OpenWrt `.conf` export (`157`), and Smart-TV ACR blocker (`157, 197`).
  - **Fails Swap Test (Commodity Copy):** `"Proteção WireGuard Nativa + Scanner de Wi-Fi Gratuito"` (`154`) and `"Download Gratuito"` (`162`) are generic VPN clichés.
- **Proof of Work Artifacts & Gaps:**
  1. **False-Promise Tool Parity (`lines 7, 129, 132, 241-249`):** Promises a browser test for `"IP, DNS e WebRTC"` (`129`) and `"chamadas WebRTC STUN"` (`132`), yet `241-249` only runs `fetch('/api/tools/network-check')` (HTTP IPv4 + ISP). Zero `RTCPeerConnection` WebRTC STUN candidate inspection, zero DNS caveat, zero `#retestBtn`, zero Honest Scope block (`leak-test.html:387`), and zero `#direct-answer` / `.rack-telemetry-bar`.
  2. **Static Fake-Live Card (`line 148`):** `"Túnel WireGuard 10 Gbps: Pronto (UDP 443)"` is static text without `/api/proof/live-stats` latency/POP proof, and cites `UDP 443` without noting which POPs are closest to Brazil (`US-NYC-01` / `US-LAX-01` / `UK-LON-01`, since SWEEPR has no South American POP among its `8` bare-metal POPs!).
- **Mechanism Over Adjectives:** Accurately names kernel UDP encapsulation (`179`), `10.64.0.1` (`183`), and `AllowedIPs = 0.0.0.0/0, ::/0` (`188`), though lacks the South America latency honesty disclosure (`no São Paulo POP`).
- **Opinionated POV:** Correctly calls out browser-only HTTP proxies leaking UDP/WebRTC (`170, 179`).
- **AI Clichés & Language Integrity Defects:**
  - **100% English `#mobileNavDrawer` (`lines 81-121`):** `"Features"`, `"Pricing"`, `"Free Privacy & Speed Tools"`, `"Install Now"`, `"Customer Login"`, `"Help & Support"` break Portuguese immersion.
  - **English strings in head/footer/aside:** `og:image:alt` (`29`), `<aside aria-label="Recommended Next Step">` (`209`), footer `"Public Wi-Fi Hub"` (`235`), and `nav.js:817-838` Export Bar.
- **Cross-Page / Truth Inconsistencies (Severe Currency Drift):**
  1. **Mixed USD + GBP Pricing on the Same Screen (`lines 68, 155, 161` vs `221`):** Nav (`68`) and CTA (`155, 161`) quote **`US$ 2,99`** (`currency=USD`, JSON-LD `37` sets `priceCurrency: "USD"`), yet `<aside>` (`line 221`) reads **`Ver planos (£74.99/ano)`** in British Pounds (`£`) instead of **`US$ 95,99/ano`** (`protected-registry.json:2405`)!
  2. **`pricing-config.js` Locale Blind Spot (`lines 174-217`):** `getActiveCurrency()` (`174-176`) only maps `/de|/fr|/es` to `EUR`—leaving `/pt-br/` defaulting to `GBP`; `LANG_FLAGS` (`186`) defines `pt` (`🇵🇹 PT`) instead of `pt-BR`; `getLocalizedRoutesForPath()` (`199-201`) omits `pt-br` completely.
  3. **Title vs `og:title` Drift (`line 7` vs `26, 33`):** `<title>` is `"Teste Grátis de Vazamento de IP, DNS e WebRTC | SWEEPR VPN"` (`58` ch) whereas `og:title` and `twitter:title` say `"Teste Gratuito ... Online | SWEEPR VPN"`.
  4. **In-Tunnel DNS Drift (`nav.js:882`) & Missing GA4 (`pricing-config.js:590`):** Runbook `.txt` emits `10.66.0.1` instead of `10.64.0.1` (`183, 217`), and `leak_test_completed` ignores `/pt-br/tools/leak-test`.
  5. **Renewal & iOS Scope Omissions (`lines 154-161`):** Fails to state the post-month-1 `$15.99/mês` renewal rate beside `US$ 2,99` (`155, 161`) and omits platform/iOS pre-launch status.
  6. **Cache-Buster Drift (`lines 40, 48-50`):** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `<h1>` (`129`) and 3 metric boxes (`137–150`) sit up top, but `.glass-nav` clips `13–29px` of the badge (`125`), and `#direct-answer` is missing. |
| **B2. Scannability** | **Needs Work** | Desktop `1440px` prose reaches `137ch` (`3` blocks `>75ch`: `132`, `188`, `189`), and there is no summary matrix table. |
| **B3. Plain Everyday Language** | **Needs Work** | `"chamadas WebRTC STUN"` (`132`), `"encapsula todo tráfego UDP direto no kernel"` (`179`), and `"AllowedIPs = 0.0.0.0/0, ::/0 e kill-switch"` (`188`) need plain-Portuguese glosses. |
| **B4. Action-Oriented Labels** | **Needs Work** | `"Ativar Agora (US$ 2,99)"` (`161`) and `"Download Gratuito"` (`162`) are generic; no `"Testar novamente"` retest button exists. |
| **B5. User Outcomes Over Features** | **Needs Work** | Hero card (`154–155`) mixes `10 Gbps`, `UDP 443` (`148`), and `30 segundos` without tying them to the user's detected IP/ISP risk. |
| **B6. Progressive Disclosure** | **Needs Work** | Skips raw WebRTC candidate details and Honest Scope limits (`leak-test.html:387`) straight to a dark purchase banner (`152`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Conflicting `US$ 2,99` (`161`) vs `£74.99/ano` (`221`) creates instant checkout distrust; omits `$15.99/mês` renewal disclosure, Windows SmartScreen/Authenticode note, and lack of a Brazil POP (`8` POPs in US/EU/APAC). |
| **B8. Consistent Voice / Tone** | **Fail** | Mixes Brazilian Portuguese (`"você"`, `"Verificando..."`) with untranslated English in `#mobileNavDrawer` (`84–118`), `"Public Wi-Fi Hub"` (`235`), and `nav.js` Export Bar (`817`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Natural Brazilian Portuguese second-person (`"seu endereço IP"`, `"seu Wi-Fi"`, `"seus dados"` at `132, 155, 189`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Redundant language links at `199–206` and `229–234`; two competing conversion blocks (`152–164` and `209–224`) both push `/download` + `/pricing`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:** Clean light layout (`0` contrast errors), but `<main class="... py-12 md:py-16">` (`line 123`) collides with `style.css:119` fixed `.glass-nav` (`77px` tall), clipping **`13px` at `1440px`/`768px` and `29px` at `390px`**. At `1440px`, `maxCharsPerLine` hits **`137ch`** (`188–189`), the widest of the localized leak tests.
- **AI Tells:** Emoji `🛡️` (`154`), flag badge (`126`), dark gradient upsell card (`152`) stacked above emerald `<aside>` (`209`), and static `"Pronto (UDP 443)"` (`148`) card.
- **Tap Targets (`390px`):** `10` targets `<24px` (`193, 195, 197` are `16px` tall; footer links `229–235`), `12` `<44px`.

### Mandatory "What to Delete / Cut" List
1. **Delete hardcoded `£74.99/ano` on `line 221`** — replace with `US$ 95,99/ano` (with `<span data-price="annualStr">` once `pricing-config.js` adds `pt-br` -> `USD` support).
2. **Delete unmet IPv6 / WebRTC STUN / DNS probe claims (`lines 129, 132, 170`)** *unless* `detectWebRtcCandidates()` and Honest Scope caveats are implemented in `241–249`.
3. **Delete static `"Pronto (UDP 443)"` placeholder (`line 148`)** — replace with live `/api/proof/live-stats` latency (`US-NYC-01` / `UK-LON-01`) or live WebRTC ICE candidate status.
4. **Delete untranslated English `#mobileNavDrawer` strings (`lines 84–118`) and footer `"Public Wi-Fi Hub"` (`line 235`)** — localize fully to `pt-BR`.
5. **Cut `py-12 md:py-16` (`line 123`)** -> `pt-28 pb-16`, and consolidate duplicate footer/in-card language links (`199–206` vs `229–234`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Fail** | `29px` nav clipping over the `🇧🇷` pill (`125`), GBP/USD currency clash (`161` vs `221`), and English mobile drawer (`84–118`) break polish. |
| | Common Region | **Pass** | Result grid (`137–150`), guide section (`167`), and `<aside>` (`209`) have clear card boundaries. |
| | Proximity | **Pass** | Diagnostic output and next-step banner sit together inside `.glass-card` (`136–165`). |
| | Prägnanz | **Pass** | Simple 3-column layout without extraneous charts. |
| | Similarity | **Pass** | Consistent emerald `.btn-go` primary vs outline secondary CTAs. |
| | Uniform Connectedness | **Pass** | Bordered summary card and guide sections connect related items cleanly. |
| | Von Restorff Effect | **Needs Work** | Dark gradient banner (`152`), emerald `<aside>` (`209`), and dark `nav.js` Export Bar (`817`) compete sequentially. |
| **Memory & Decisions (14)** | Choice Overload | **Pass** | Two primary actions per CTA container (`161–162, 220–221`). |
| | Chunking | **Needs Work** | `3` prose blocks exceed `75ch` (`max: 137ch` at `1440px`, lines `132, 188, 189`). |
| | Cognitive Bias | **Needs Work** | Currency mismatch (`US$ 2,99` vs `£74.99/ano`) triggers skepticism/ambiguity aversion right before checkout. |
| | Cognitive Load | **Needs Work** | Switching between Portuguese body copy, English drawer/export bar, USD header (`68`), and GBP aside (`221`) creates unnecessary cognitive friction. |
| | Flow | **Fail** | No WebRTC probe, no Retest button, and conflicting currency links (`/pricing` in `68, 221` defaults to GBP!). |
| | Goal-Gradient | **Needs Work** | No live WebRTC/DNS step completion state or re-test loop after enabling VPN. |
| | Hick's Law | **Pass** | Limited CTA choices in hero and aside. |
| | Mental Model | **Fail** | Advertises IPv4/IPv6 + WebRTC + DNS leak testing (`129, 132`) while running only an HTTP IPv4 lookup (`244`). |
| | Miller's Law | **Pass** | 3 status cards + 3 explanation tiles stay within `7±2`. |
| | Peak-End Rule | **Needs Work** | Ends with `£74.99/ano` currency shock (`221`), English `nav.js` export bar, and English `"Public Wi-Fi Hub"` (`235`). |
| | Selective Attention | **Needs Work** | Top pill (`125`) clipped `13–29px` by `.glass-nav`. |
| | Serial Position | **Pass** | Live IP card first (`137`), remediation second (`152`), guide/FAQ last (`167`). |
| | Working Memory | **Needs Work** | Visitors must reconcile `US$ 2,99` (`161`) vs `£74.99` (`221`) and remember there is no `$15.99/mês` figure shown on-page. |
| | Zeigarnik Effect | **Needs Work** | Missing `"Testar novamente"` button leaves the exposed-IP diagnostic unresolved. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Lightweight HTML + fast `/api/tools/network-check` + `speculationrules` (`251–285`). |
| | Fitts's Law | **Fail** | `10` targets `<24px` (`193, 195, 197, 229–235`) and `12` `<44px` at `390px`. |
| | Jakob's Law | **Needs Work** | Lacks header `#langDropdownBtn` (`leak-test.html:141`) and retest control expected on leak-test tools. |
| | Occam's Razor | **Needs Work** | Redundant language links (`199–206` & `229–234`) and stacked CTA cards (`152` & `209`). |
| | Paradox of the Active User | **Needs Work** | Users wanting a quick post-VPN re-check have to reload the tab manually. |
| | Pareto Principle | **Needs Work** | Omits WebRTC (`RTCPeerConnection`), which is the key browser-level leak test. |
| | Parkinson's Law | **Pass** | Compact `287`-line single-page utility. |
| | Postel's Law | **Fail** | `catch {}` (`248`) swallows network errors silently, leaving `"Verificando..."` (`140, 144`) frozen. |
| | Tesler's Law | **Needs Work** | Fails to disclose Honest Scope (browser JS cannot read OS DNS resolvers) or nearest-POP geography for Brazil (`no São Paulo POP`). |
| **Interaction & Friction (4)** | Information Scent | **Fail** | `"Ver planos (£74.99/ano)"` (`221`) links to `/pricing` in GBP while `"Planos (US$ 2,99 1º Mês)"` (`68`) also links to `/pricing` (which opens in GBP unless `?currency=USD` is passed!). |
| | Visibility of System Status | **Fail** | Static `"Pronto (UDP 443)"` (`148`), no WebRTC status, frozen `"Verificando..."` on error (`248`), `#mobileNavDrawer` resize `display: block` leak (`nav.js:530`). |
| | Error Prevention | **Needs Work** | No Honest Scope warning that clean IPv4 doesn't verify DNS/IPv6; no `$15.99/mês` renewal disclosure (`161`). |
| | Fogg Behavior Model | **Needs Work** | Currency contradiction (`US$` vs `£`) + English drawer erode trust right at the action prompt. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 (Discovery & Evaluation)** Portuguese search entry -> **Stage 2 (Signup/Checkout)** (`/order?plan=monthly&offer=intro&currency=USD` at `161`, `/pricing` at `68, 221`). Note that `/pricing` has no `/pt-br/pricing` route, and `/pricing` without `?currency=USD` renders GBP because `pricing-config.js:174-176` lacks `pt-br`!
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Quick passive IP/ISP readout (`244`), but broken TTV for verification (no WebRTC, no Retest button, and no South American POP disclosure).
  - *Self-Serve to Support Handoffs:* Zero `/support` link in `<main>`; only inside English `#mobileNavDrawer` (`117`).
  - *Lifecycle Messaging Alignment:* **Fails** due to `US$ 2,99` (`68, 155, 161`) vs `£74.99/ano` (`221`) contradiction, missing `$15.99/mês` renewal rate, missing `pt-br` in `pricing-config.js`, and missing GA4 `leak_test_completed` (`pricing-config.js:590`).
  - *Involuntary Churn Prevention:* Transparent `$15.99/mês` renewal microcopy needed at `161` to prevent post-trial billing disputes.
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow across breakpoints, but **`.glass-nav` clips `13px` (`1440/768px`) and `29px` (`390px`)**, `3` prose blocks `>75ch` (`137ch` at `1440px`), `10` targets `<24px` / `12` `<44px` at `390px`, and `#mobileNavDrawer` desktop leak (`nav.js:530`).
- **Privacy / Legal Irony Check:** `gtag.js` (`51–57`) bot-gated (`nav.js:18-48`) and disclosed in `/privacy`; canonical `SWEEPR VPN (UK Sole Trader)` (`237`); zero ad pixels or founder names.
- **OS / Desktop Edge States:** `nav.js:598-750` rewrites `/download` (`73, 162, 220`), but `nav.js:741-746` lacks `pt` Play label and `#mobileInstallHelperSheet` (`655–691`) renders in English on Brazilian phones.
- **CWV / SEO / OG / WCAG 2.2 AA:** `<title>` `58` ch (`<=60` PASS); `<meta desc>` `137` ch (`<=160` PASS); reciprocal `hreflang` (`11–17`, PASS); JSON-LD (`37`, `pt-BR` + `USD`, breadcrumb root `https://sweeprvpn.com/`); `og:title` (`26`) mismatches `<title>` (`7`); `speculationrules` (`251–285`, PASS). Fails WCAG 2.5.8 (`10` targets `<24px`) and stale cache-busters (`40, 48–50`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite` — Native Brazilian Portuguese)

### Item 1 — `<aside>` Currency Drift CTA (`line 221`) — GBP `£74.99/ano` vs USD `US$ 95,99/ano`
- **Before (`website/pt-br-leak-test.html:221`):**
  > `Ver planos (£74.99/ano)` (linking to `/pricing`)
- **Round 1 Critique (Editorial Critic):** Critical Pillar A & E truth defect: the page header (`68`) and CTA (`155, 161`) use `USD` (`US$ 2,99`), while line `221` suddenly prints GBP `£74.99/ano` and drops visitors onto GBP `/pricing`.
- **Round 2 Draft & Critique (PT-BR):** *"Ver planos (US$ 95,99/ano)"* linking to `/pricing?currency=USD` and binding `data-price="annualStr"` once `pricing-config.js` supports `pt-br`.
- **Round 3 Critique (Critic A-Grade Check):** Ensure action-oriented comparison verb (`"Comparar planos"`) and clean BRL/USD clarity without currency confusion.
- **A-Grade Final Iterated Rewrite (PT-BR):**
  > `Comparar planos (US$ 95,99/ano)` *(href `/pricing?currency=USD`, wrapped with `<span data-price="annualStr">US$ 95,99</span>/ano`)*

### Item 2 — Hero Subhead (`line 132`) — Unmet WebRTC STUN / IPv6 Claims
- **Before (`website/pt-br-leak-test.html:132`):**
  > `Descubra instantaneamente se o seu endereço IP público, localização ou chamadas WebRTC STUN estão visíveis para o seu provedor de internet e sites.`
- **Round 1 Critique:** Fails Pillar A & D Mental Model if WebRTC is not probed (`241–249` only runs HTTP IPv4). Also `"chamadas WebRTC STUN"` is unexplained jargon (`B3`).
- **Round 2 Draft & Critique (PT-BR):** Pair with porting `detectWebRtcCandidates()` to `241–249` and explain WebRTC in everyday Brazilian Portuguese (`"conexões WebRTC de áudio e vídeo no navegador"`).
- **Round 3 Critique:** Keep sentence crisp (`<=75ch` wrapping support) and mention major Brazilian ISPs naturally or keep focus clear.
- **A-Grade Final Iterated Rewrite (PT-BR):**
  > `Veja em segundos qual endereço IP público e provedor os sites enxergam e se chamadas WebRTC do navegador revelam sua rede local ou residencial.`

### Item 3 — `#mobileNavDrawer` (`lines 84–118`) — Untranslated English Drawer
- **Before (`website/pt-br-leak-test.html:84-118`):**
  > `Features` | `Pricing` | `Free Privacy & Speed Tools` | `Free IP, DNS & WebRTC Leak Test` | `Free ISP Speed Slowdown Checker` | `Comparisons & Guides` | `Install Now` | `Customer Login` | `Help & Support`
- **Round 1 Critique:** Fails B8 (100% English drawer on a `lang="pt-BR"` page) and routes `Pricing` to un-currencied `/pricing`.
- **Round 2 Draft & Critique (PT-BR):** Translate every drawer label into natural Brazilian Portuguese, route `Preços` to `/pricing?currency=USD`, and label English-only hub links transparently (`(EN)`).
- **Round 3 Critique:** Keep button labels short so the 2-column grid stays balanced at `390px`.
- **A-Grade Final Iterated Rewrite (PT-BR):**
  > `Recursos` (`/#features`) | `Preços` (`/pricing?currency=USD`) | `Ferramentas gratuitas de rede` | `Teste de vazamento IP e WebRTC — Veja em 5 s se seu IP está exposto` (`Grátis`) | `Teste de lentidão do provedor — Verifique bloqueios em horário de pico` (`Grátis`) | `Guias e comparativos (EN)` (`Provedores`, `Roteadores`, `Guias`, `Comparativos`) | `Baixar SWEEPR VPN` | `Área do cliente` | `Suporte`

### Item 4 — Trial Offer & Renewal Microcopy (`lines 155, 161`) — Missing `$15.99/mês` Renewal Disclosure
- **Before (`website/pt-br-leak-test.html:155, 161`):**
  > `Oculte seu IP e proteja seu Wi-Fi em 30 segundos (US$ 2,99 no 1º mês)` | Button: `Ativar Agora (US$ 2,99)`
- **Round 1 Critique:** Fails B7 & Pillar A: omits standard `US$ 15,99/mês` renewal rate and `US$ 95,99/ano` flat option, and omits iOS pre-launch notice (`154`).
- **Round 2 Draft & Critique (PT-BR):** Rewrite button to specific action (`"Ocultar meu IP (US$ 2,99 1º mês)"`) and display clear renewal terms directly below.
- **Round 3 Critique:** Verify exact canonical USD prices (`$2.99` intro, `$15.99/mo`, `$95.99/yr`, 14-day guarantee).
- **A-Grade Final Iterated Rewrite (PT-BR):**
  > **Eyebrow (`154`):** `Cliente Windows (~723 KB), macOS, Android e roteadores · iOS via perfil DNS / WireGuard (app em pré-lançamento)`
  > **Button (`161`):** `Ocultar meu IP (US$ 2,99 1º mês)`
  > **Sub-CTA Microcopy:** `Renova a US$ 15,99/mês (ou US$ 95,99/ano fixo) · Cancele em 1 clique · Garantia de 14 dias`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Adding a `40–60`-word `pt-BR` `#direct-answer` GEO block + `"SWEEPR VPN Engineering"` byline must satisfy `<30%` 5-gram Dice uniqueness.
- `[TRIBUNAL_CANDIDATE: #220 / #240]` — Marking iOS App Store pre-launch status cleanly at `line 154` and `nav.js` iOS helper sheet.
- `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels (#250 P1-CRO)]` — Updating `pricing-config.js:174-217` (`pt-br` -> `USD` currency + `LANG_FLAGS` + `getLocalizedRoutesForPath()`) and `pricing-config.js:590` (`leak_test_completed` on `/pt-br/tools/leak-test`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** Fix GBP currency drift at `website/pt-br-leak-test.html:221` (`£74.99/ano` -> `US$ 95,99/ano` linking `/pricing?currency=USD` + `<span data-price="annualStr">`) and update `website/pricing-config.js:174-217` so `/pt-br` resolves to `USD` and `pt-br` appears in `LANG_FLAGS` & `getLocalizedRoutesForPath()` `[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]`. Also update `68` to `/pricing?currency=USD`.
2. **[P0 | Effort: Med | Impact: High]** Port `detectWebRtcCandidates()` (`RTCPeerConnection`), `"Testar novamente"` (`#retestBtn`), DNS caveat, and Honest Scope & Limitations (including nearest US/EU/APAC POP disclosure) into `website/pt-br-leak-test.html:136-249`, and fix silent `catch {}` (`248`).
3. **[P0 | Effort: Low | Impact: High]** Replace `py-12 md:py-16` with `pt-28 pb-16` on `<main>` (`website/pt-br-leak-test.html:123`) to fix `13px`/`29px` `.glass-nav` overlap (`style.css:119`).
4. **[P0 | Effort: Low | Impact: High]** Translate `#mobileNavDrawer` (`81–121`), footer `"Public Wi-Fi Hub"` (`235`), `og:image:alt` (`29`), `<aside aria-label>` (`209`), and `nav.js` mobile/export UI into `pt-BR`.
5. **[P1 | Effort: Low | Impact: Med]** Hydrate card 3 (`148`, `"Pronto (UDP 443)"`) from `/api/proof/live-stats` instead of static placeholder text, fix `nav.js:882` DNS `10.66.0.1` -> `10.64.0.1`, and add `$15.99/mês` renewal disclosure (`155, 161`) + iOS pre-launch disclosure (`154`).
6. **[P1 | Effort: Low | Impact: Med]** Align `og:title`/`twitter:title` (`26, 33`) with `<title>` (`7`), fix `#mobileNavDrawer` resize leak (`nav.js:530`), enlarge `10` mobile tap targets `<24px` (`193, 195, 197, 229–235`) to `min-h-[44px]`, constrain desktop prose `max-w-prose` (`137ch` -> `<=75ch`), and update stale cache-busters (`40, 48–50`) to `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
7. **[P2 | Effort: Low | Impact: Med]** Add `pt-BR` `#direct-answer` (`40–60` words) + byline `[TRIBUNAL_CANDIDATE: #250]`, add header `#langDropdownBtn` parity, and wire `leak_test_completed` in `pricing-config.js:590`.
