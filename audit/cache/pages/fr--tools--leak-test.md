# Page Audit: `fr--tools--leak-test`

## 1. Header Metadata
- **Slug:** `fr--tools--leak-test`
- **URL Route:** `/fr/tools/leak-test`
- **File Path:** `website/fr-leak-test.html` (`285` lines)
- **Category:** `landing-seo` (Localized French Leak-Test Tool)
- **Template Architecture:** `tailwind+style.css` (`<html lang="fr">`, `tailwind.min.css?v=fbbf784c`, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`, `gtag.js` `G-7D28EEMNXX`)
- **Overall Grade:** **D** (*False-Promise Tool Parity, Internal Server Path Leak, `.glass-nav` Clipping & Untranslated English Drawer* — promises IPv4/IPv6 + DNS + WebRTC STUN inspection (`lines 7–8, 129, 132, 189`) while inline script (`239–247`) **only calls HTTP IPv4 `/api/tools/network-check`** with zero `RTCPeerConnection` probe, zero DNS disclaimer, zero Honest Scope block, zero retest button, and static `Amsterdam / Francfort (10 Gbps)` (`148`); **leaks internal daemon filesystem path `tmpfs (/run/sweepr)` in consumer copy (`line 175`)**; `.glass-nav` clips the hero by **`13/13/29px`**; `#mobileNavDrawer` (`81–121`) is **100% untranslated English**; omits iOS pre-launch & `14,99 €/mois` renewal disclosure)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D+**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **D**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), **fixed `.glass-nav` (`77px`) overlaps `div.text-center.max-w-3xl` by `13px`** (`<main>` uses `py-12 md:py-16` at `line 123`), `h1/h2/h3: 48px / 20px / 14px` (`0` heading skips, but `h3` `14px` `<` `16px` body), `2` prose blocks `>75ch` (`max: 100ch`, `median: 59ch`), `9` non-prose targets `<24×24px` (`11 <44×44px`), `0` tables, `0` real contrast failures.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `div.text-center.max-w-3xl` by `13px`** (`top: 64px`), `2` prose blocks `>75ch` (`max: 100ch`, `median: 39ch`), `9` targets `<24px` (`11 <44px`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `div.text-center.max-w-3xl` by `29px`** (`top: 48px`), `h1/h2/h3: 30px / 18px / 14px`, `maxCharsPerLine: 47` (`median: 39`), `9` non-prose targets `<24×24px` (`11 <44×44px`), `0` tables.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Hero & ISP Localization (`lines 8, 132, 170`):** Referencing French ISPs (`Orange, Free, SFR, Bouygues Telecom`) grounds the copy locally—**but** the tool doesn't run the WebRTC or DNS tests it promises.
  - **CTAs (`lines 161–162`):** `"Protéger maintenant"` / `"Téléchargement gratuit"` are generic.
- **Proof of Work Artifacts & CRITICAL Honesty / Leak Defects:**
  1. **Internal Server Filesystem Path Leak (`line 175`):** Writes *"seule l’IP de notre nœud WireGuard tmpfs (/run/sweepr) est exposée"*. Exposing raw internal daemon runtime path `(/run/sweepr)` inside consumer-facing French marketing copy is unpolished and leaks internal node layout (`sweepr_agent.py` runtime directory).
  2. **False-Promise Tool Parity Defect (`lines 7–8, 129, 132, 189` vs `239–247`):** Promises *"Test de Fuite IP, DNS & WebRTC"* and claims (`line 189`) *"L’inspection WebRTC s’exécute localement dans votre navigateur"*, **yet `lines 239–247` only call `/api/tools/network-check` (HTTP IPv4)!** Zero `RTCPeerConnection` STUN check, zero DNS disclaimer card, zero retest button, zero `.webp` captures, zero Honest Scope & Limitations block (`leak-test.html:387`).
  3. **Static Card 3 (`line 148`):** `Amsterdam / Francfort (10 Gbps)` is static copy rather than a live WebRTC probe readout or `/api/proof/live-stats` latency readout.
  4. **Runbook DNS Drift (`website/nav.js:882`):** Exported `.txt` runbook from `#sweeprDiagnosticExportBar` renders in **English** and outputs `10.66.0.1` instead of `10.64.0.1` (`line 183`).
- **Mechanism Over Adjectives:** Good technical mechanisms (`WebRTC STUN`, `AllowedIPs = 0.0.0.0/0, ::/0`, `10.64.0.1`), damaged by missing client WebRTC execution and the leaked `(/run/sweepr)` path.
- **Opinionated POV:** Weakened because the page lacks the English tool's Honest Scope (`leak-test.html:387`) and proxy-extension vs. kernel-tunnel contrast.
- **AI Clichés Detected:** `0` overt French fluff clichés; `#mobileNavDrawer` (`81–121`) is an unedited English copy-paste; emojis (`🇫🇷` `126`, `🛡️` `154`, `🇬🇧` `72`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Untranslated `#mobileNavDrawer` (`lines 81–121`):** All mobile nav items (`Features`, `Pricing`, `Free Privacy & Speed Tools`, `Install Now`, `Customer Login`, `Help & Support`) are **100% English** on a `lang="fr"` French page; `<aside aria-label="Recommended Next Step">` (`207`) and footer link `Public Wi-Fi Hub` (`233`) are also English.
  - **iOS Pre-Launch Omission (`line 154`):** Lists `iOS (WireGuard / .mobileconfig)` without noting that the native iOS App Store app is pre-launch (`#220/#240`).
  - **Missing Monthly Renewal Disclosure (`lines 68, 155, 161`):** Promotes `2,99 € le 1er mois` / `2,99 € essai` without disclosing the standard `14,99 €/mois` monthly renewal rate (`157` states `89,99 €/an`).
  - **Missing GA4 & Tool Telemetry Parity:** `pricing-config.js:590-595` excludes `/fr/tools/leak-test` from `leak_test_completed`, and `fr-leak-test.html:239-247` never posts to `/api/tools/telemetry`.
  - **Missing `#direct-answer` & `.rack-telemetry-bar`.**

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | Hero + 3-card readout sit at top (`124–150`), **but** `.glass-nav` clips `div.text-center.max-w-3xl` by `13–29px`, and `#direct-answer` (`40–60`w) is missing. |
| **B2. Scannability** | **Needs Work** | `2` prose blocks `>75ch` at `1440px` (`max: 100ch` at `170, 175`); FAQ (`186–190`) is two plain `<p>` lines with `h3` (`14px`) smaller than body text (`16px`). |
| **B3. Plain Everyday Language** | **Fail** | `line 175` exposes `tmpfs (/run/sweepr)` internal server path jargon; `line 188` drops `AllowedIPs = 0.0.0.0/0, ::/0` without explaining what it protects (`IPv4 + IPv6`). |
| **B4. Action-Oriented Labels** | **Needs Work** | Missing `"Relancer le test"` (Retest) button; `line 161` (`"Protéger maintenant (2,99 € essai)"`) is static and generic. |
| **B5. User Outcomes Over Features** | **Pass** | Connects clearly to Orange/Free/SFR/Bouygues privacy and Smart-TV tracking (`132, 155`). |
| **B6. Progressive Disclosure** | **Needs Work** | Stripped template omits the WebRTC STUN status card, DNS scope card, retest button, ICE reference table, and Honest Scope box. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Omits iOS App Store pre-launch note (`154`), omits `14,99 €/mois` standard renewal rate (`155, 161`), and omits browser JS scope limitations (no IPv6 STUN / no OS DNS access). |
| **B8. Consistent Voice / Tone** | **Fail** | Professional French (`Vous`) in `<main>` collides with **100% English** `#mobileNavDrawer` (`81–121`), English `Public Wi-Fi Hub` (`233`), and English `#sweeprDiagnosticExportBar` (`nav.js:810`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistent formal French `"votre adresse IP"`, `"vos requêtes"`. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `"Sans Inscription"` / `"gratuitement"` (`7, 8, 126`) and `"2,99 €"` (`68, 155, 161, 195, 219`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Visual Bug — `.glass-nav` Clipping (`13px` / `13px` / `29px`):**
  - `website/style.css:119` (`position: fixed`) overrides `sticky` (`line 60`), while `<main class="... py-12 md:py-16">` (`line 123`) gives only `48px` (`390px`) / `64px` (`768px`, `1440px`), clipping `div.text-center.max-w-3xl` (`124`) by **`13px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **AI Tells & Visual Inconsistency:**
  - `line 152` uses `bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950` + emoji icons (`🇫🇷` `126`, `🛡️` `154`).
  - **Inverted `<h3>` Size (`14px` vs `16px` body):** Guide card headings (`lines 174, 178, 182`) render at `14px` inside `div.grid.text-sm` (`172`).
  - **Prose Measure (`1440px`):** `2` blocks `>75ch` (`max: 100ch`).
  - **Tap Targets (`390px`):** `9 <24×24px` (`11 <44×44px` — `193, 195`, `227–233` footer links, `62` logo link).

### What to Delete / Cut
- **Delete Internal Filesystem Path `(/run/sweepr)` (`website/fr-leak-test.html:175`):** Never expose internal server runtime directory paths in consumer copy—use plain French (`"serveur WireGuard sans disque (en mémoire vive)"`).
- **Delete static Card 3 `"Amsterdam / Francfort (10 Gbps)"` (`line 148`):** Replace with real `detectWebRtcCandidates()` WebRTC STUN status (`#frWebrtc`) or live `/api/proof/live-stats` latency.
- **Delete untranslated English `#mobileNavDrawer` copy (`lines 81–121`) and English `Public Wi-Fi Hub` (`233`):** Replace with native French labels and `/fr` routes.
- **Delete false WebRTC claim (`line 189`)** *until* `detectWebRtcCandidates()` is implemented on `/fr/tools/leak-test`.
- **Delete decorative emojis (`🇫🇷` `126`, `🛡️` `154`).**

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | `.glass-nav` clips hero by `13/13/29px` (`60, 123`); `h3` (`14px`) `<` `16px` body (`174–182`). |
| | 2. Common Region | **Pass** | Diagnostic panel (`136`) and guide (`167`) sit in clear rounded cards. |
| | 3. Proximity | **Needs Work** | Footer links (`227–233`) and guide links (`193–195`) are `<24px` tall at `390px`. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Stripped of WebRTC STUN probe, retest button, and DNS scope card. |
| | 5. Similarity | **Pass** | Consistent 3-column diagnostic readout (`137–150`) and 3-column guide (`172–185`). |
| | 6. Uniform Connectedness | **Pass** | Language bar (`197–204`) and `<aside>` (`207–222`) match site tokens. |
| | 7. Von Restorff Effect | **Pass** | Dark CTA banner (`152`) stands out clearly. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Pass** | Compact page with 2 clear actions (`161–162`). |
| | 9. Chunking | **Needs Work** | `100ch` prose (`170, 175`) and uncarded FAQ (`187–190`). |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | **Critical honesty breach:** Promises IPv6, DNS & WebRTC testing (`129, 132, 189`) while running ONLY HTTP IPv4 (`242`); leaks internal `(/run/sweepr)` path (`175`). |
| | 11. Cognitive Load | **Needs Work** | Opening mobile menu reveals 100% English drawer (`81–121`); `tmpfs (/run/sweepr)` (`175`) mystifies everyday buyers. |
| | 12. Flow | **Fail** | No retest button (`Relancer le test`) for before/after verification; `29px` mobile header overlap (`123`). |
| | 13. Goal-Gradient Effect | **Fail** | Static CTA banner (`152–164`) never updates when `d.encrypted === true`. |
| | 14. Hick's Law | **Pass** | Two clear options (`Protéger maintenant` vs `Téléchargement gratuit`). |
| | 15. Mental Model | **Fail** | Promises `"Test de Fuite IP, DNS & WebRTC"` (`129`), yet provides zero WebRTC card, zero DNS disclaimer, and zero retest button. |
| | 16. Miller's Law | **Pass** | `3` metric tiles, `5` language links, `7` footer links. |
| | 17. Peak-End Rule | **Needs Work** | `nav.js:810–928` injects an **English** `#sweeprDiagnosticExportBar` at the bottom of `<main>`. |
| | 18. Selective Attention | **Needs Work** | `13–29px` `.glass-nav` overlap clips top badge (`125–126`). |
| | 19. Serial Position Effect | **Pass** | Live IP readout sits immediately above the fold (`137–150`). |
| | 20. Working Memory | **Needs Work** | Does not echo detected `d.ip` into the conversion headline (unlike `leak-test.html:704`). |
| | 21. Zeigarnik Effect | **Pass** | Prompts checking whether Orange/Free/SFR/Bouygues or WebRTC leaks user IP. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Fast static load + quick `/api/tools/network-check` fetch. |
| | 23. Fitts's Law | **Fail** | `9` targets `<24×24px` (`11 <44×44px`) at `390px` (`62, 193–195, 227–233`). |
| | 24. Jakob's Law | **Fail** | Drops `#langDropdownBtn` for a single `🇬🇧 EN` link (`72`) and shows English `#mobileNavDrawer` (`81–121`). |
| | 25. Occam's Razor | **Needs Work** | Stripped functional WebRTC probe and scope box instead of bloat. |
| | 26. Paradox of the Active User | **Pass** | Auto-runs IP check on load (`239–247`). |
| | 27. Pareto Principle | **Pass** | Speaks directly to major French ISPs (`Orange, Free, SFR, Bouygues`, `8, 132, 170`). |
| | 28. Parkinson's Law | **Pass** | Instant readout (`<1s`). |
| | 29. Postel's Law | **Pass** | `/fr/` path maps to `EUR` (`pricing-config.js:175`) and passes `currency=EUR` (`161`). |
| | 30. Tesler's Law | **Fail** | Omits client-side `RTCPeerConnection` STUN check despite full browser capability. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `154` omits iOS pre-launch disclosure; `155, 161` omit `14,99 €/mois` standard renewal rate. |
| | 32. Visibility of System Status | **Fail** | Static `Amsterdam / Francfort (10 Gbps)` (`148`) + no `#frIp` encrypted state change; `nav.js:530` desktop drawer leak. |
| | 33. Error Prevention | **Fail** | No Honest Scope box explaining IPv6/OS DNS limits; `py-12` causes `13–29px` nav overlap (`123`); leaks `/run/sweepr` (`175`). |
| | 34. Fogg Behavior Model | **Needs Work** | Good ISP framing, **but** missing WebRTC proof, leaked server path, and English mobile nav reduce trust. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 (Discovery)** -> **Stage 2 (`/order?plan=monthly&offer=intro&currency=EUR`)** French funnel. Weakened by missing WebRTC/retest/Honest Scope parity and missing `leak_test_completed` (`pricing-config.js:590`) + `/api/tools/telemetry`.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast IP/ISP readout (`239–247`), **but** only delivers `1` of `3` promised checks (`IPv4` only).
  2. **Self-Serve to Support Handoffs:** Missing `/support` link outside the English mobile drawer (`117`) and missing remediation links.
  3. **Lifecycle Messaging Alignment:** EUR pricing (`2,99 €` / `89,99 €/an`) aligns, **but** omits `14,99 €/mois` renewal disclosure (`155, 161`) and iOS pre-launch status (`154`).
  4. **Involuntary Churn Prevention:** N/A (acquisition tool).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`13px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` clips `div.text-center.max-w-3xl` (`124`) because `<main>` uses `py-12 md:py-16` (`123`).
  - **Typography & Tap Targets:** `h3` (`14px`) `<` `16px` body (`174–182`); `2` prose blocks `>75ch` (`max: 100ch`); `9 <24×24px` (`11 <44×44px`) at `390px`.
- **Privacy & Legal Irony Check:** `line 175` leaks `tmpfs (/run/sweepr)` internal path and `line 189` promises local WebRTC browser inspection that isn't executed! Canonical `SWEEPR VPN (UK Sole Trader)` (`235`) and `gtag.js` (`51–57`) align with `privacy.html`.
- **OS/Desktop Edge States:** `line 154` lists `iOS (WireGuard / .mobileconfig)` without stating native iOS App Store is pre-launch (`#220/#240`).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`51` chars ✅), `<meta desc>` (`160` chars ✅), `hreflang` (`7` links ✅), `speculationrules` (`249–283` ✅), `WebApplication` + `BreadcrumbList` JSON-LD (`37` ✅).
  - **Missing `#direct-answer`:** Needs `40–60`w French GEO block (`ci_quality_gate_invariants`).
  - **Stale Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Contrast passes (`0` real failures), **FAIL** on SC 2.5.8 Target Size (`9` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`, Native French)

### Item 1: Internal Server Path Leak & Unmet WebRTC/IPv6 Promise (`website/fr-leak-test.html:132, 148, 175`)
- **Before (`lines 132, 148, 175`):**
  > `132`: `Vérifiez instantanément dans votre navigateur si votre adresse IPv4/IPv6 publique, votre opérateur (Orange, Free, SFR, Bouygues) ou vos requêtes WebRTC STUN sont visibles sans chiffrement.`
  > `148`: `Amsterdam / Francfort (10 Gbps)`
  > `175`: `Affiche l’adresse IP publique détectée côté serveur. Avec le tunnel WireGuard 10 Gbps de SWEEPR VPN, seule l’IP de notre nœud WireGuard tmpfs (/run/sweepr) est exposée.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Purge `tmpfs (/run/sweepr)` (`175`) immediately and replace with consumer-friendly French (`"serveur WireGuard en mémoire vive (sans disque)"`); wire `detectWebRtcCandidates()` (`RTCPeerConnection` IPv4 STUN check) + `#retestBtn` (`Relancer le test`) into `fr-leak-test.html`, replacing static Card 3 (`148`) with `#frWebrtc` (`WebRTC IPv4 STUN`).
  - *Round 2 (Critique — Pillar A + B3/B7):* Scope `line 132` accurately to *IPv4 publique & WebRTC STUN* and add a French Honest Scope block (`Portée et limites du test`) explaining IPv6 & OS DNS limitations so there is zero false promise.
  - *Round 3 (Refine — Critic Sign-off):* Approved—natural native French, zero leaked infra paths, honest parity with English tool.
- **A-grade Final Iterated Rewrite (French):**
  > `132`: `Vérifiez en 5 secondes dans votre navigateur si votre adresse IPv4 publique, votre opérateur (Orange, Free, SFR, Bouygues) ou vos candidats WebRTC STUN restent visibles sans chiffrement.`
  > Card 3 (`147–148`): `WebRTC navigateur (IPv4)` -> `<div id="frWebrtc">Test STUN...</div>` + `<div class="text-xs text-gray-600 mt-1">Vérifiez IPv6 et DNS 10.64.0.1 dans votre config</div>`
  > `175`: `Affiche l’adresse IPv4 détectée côté serveur. Avec le tunnel WireGuard 10 Gbps de SWEEPR VPN, seule l’IP de notre serveur sans disque (100 % en mémoire vive) reste visible.`
  > Honest Scope (`new block`): `<strong>Portée et limites du test :</strong> JavaScript dans le navigateur détecte uniquement votre IPv4 publique et les candidats WebRTC STUN IPv4. Ce test ne sonde pas IPv6 et ne peut pas lire la table DNS de votre système—vérifiez <code>AllowedIPs = 0.0.0.0/0, ::/0</code> et <code>DNS = 10.64.0.1</code> dans votre profil WireGuard.`

### Item 2: Untranslated English `#mobileNavDrawer` (`website/fr-leak-test.html:81–121`)
- **Before (`lines 84–118`):**
  > `Features` | `Pricing` | `Free Privacy & Speed Tools` | `Free IP, DNS & WebRTC Leak Test` | `Free ISP Speed Slowdown Checker` | `Comparisons & Guides` | `ISP Solutions` | `Router Setups` | `Privacy Guides` | `Comparisons` | `Install Now` | `Customer Login` | `Help & Support`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Translate all 13 drawer strings into idiomatic French and link `/fr` / `/fr/pricing` / `/fr/tools/leak-test`.
  - *Round 2 (Critique — Pillar B8 + UX Copy):* Keep tile labels compact (`2` columns at `390px`).
  - *Round 3 (Refine — Critic Sign-off):* Approved—100% localized French drawer.
- **A-grade Final Iterated Rewrite (French):**
  > `Fonctions` (`/fr#features`) | `Tarifs` (`/fr/pricing`) | `Outils Gratuits de Confidentialité` | `Test de Fuite IP, DNS & WebRTC` (`/fr/tools/leak-test`) | `Test de Bridage FAI` (`/tools/isp-throttling-test`) | `Guides & Comparatifs` | `Solutions FAI` | `Routeurs` | `Guides` | `Comparatifs` | `Installer Maintenant` (`/download`) | `Espace Client` (`/login`) | `Aide & Support` (`/support`)

### Item 3: Missing iOS Pre-Launch & Renewal Disclosure (`website/fr-leak-test.html:154–163`)
- **Before (`lines 154, 155, 161`):**
  > `154`: `🛡️ Protection 1-Clic pour Windows, macOS, Android, iOS (WireGuard / .mobileconfig) & Routeurs`
  > `155`: `Masquez votre IP & Bloquez le Tracking Smart-TV (dès 2,99 € le 1er mois)`
  > `161`: `Protéger maintenant (2,99 € essai)`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove shield emoji (`154`), clarify native iOS App Store is *"bientôt disponible / profil .mobileconfig & QR WireGuard"*, and disclose `14,99 €/mois` standard renewal alongside `2,99 €` (`155`).
  - *Round 2 (Critique — Pillar A + B4/B7):* Keep `89,99 €/an` anchor clear and tighten CTA verb (`Masquer mon IP`).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite (French):**
  > `154`: `Protection 1-Clic sur Windows (~723 Ko), macOS, Android, routeurs (.conf) &amp; iOS (App Store en pré-lancement — QR WireGuard / .mobileconfig)`
  > `155`: `Masquez votre IP &amp; bloquez le suivi Smart-TV (2,99 € le 1er mois, puis 14,99 €/mois — ou tarif bloqué à 89,99 €/an)`
  > `161`: `Masquer mon IP (2,99 € le 1er mois)`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — iOS Pre-Launch Disclosure (`line 154`):** Must explicitly mark native iOS App Store as pre-launch / not yet live alongside `.mobileconfig` / WireGuard QR fallback.
- **`[TRIBUNAL_CANDIDATE: crm_hooks_and_funnels]` — Missing GA4 `leak_test_completed` (`pricing-config.js:590`) & `/api/tools/telemetry`:** Adding `/fr/tools/leak-test` tracking aligns French funnel telemetry with `/tools/leak-test` (`#250`).
- **`[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Missing `#direct-answer` (`40–60`w) & `#leak-test-guide-fr` (`167–206`):** Adding a French `40–60`w `#direct-answer` block must preserve `<=60`ch `<title>`, `<=160`ch meta desc, and `<30%` intra-cluster 5-gram overlap (`#207`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `13px`/`13px`/`29px` `.glass-nav` overlap (`website/fr-leak-test.html:123`):** Change `py-12 md:py-16` to `pt-28 pb-16` so the hero clears the `77px` fixed navbar across `1440/768/390px`.
2. **[P0 | Effort: Low | Impact: High]** **Remove leaked internal server path `(/run/sweepr)` (`website/fr-leak-test.html:175`):** Replace with plain consumer French (`serveur sans disque en mémoire vive`).
3. **[P0 | Effort: Med | Impact: High]** **Restore full WebRTC & scope parity (`website/fr-leak-test.html:136–150, 239–247`):** Port `detectWebRtcCandidates()`, `#retestBtn` (`Relancer le test`), DNS `10.64.0.1` disclaimer card, dynamic `isProtected` CTA states, and the French Honest Scope block (`leak-test.html:387` equivalent).
4. **[P0 | Effort: Low | Impact: High]** **Translate `#mobileNavDrawer` (`lines 81–121`), `<aside aria-label>` (`207`), and `Public Wi-Fi Hub` (`233`) into French + mark iOS pre-launch (`154`) + disclose `14,99 €/mois` renewal (`155`).**
5. **[P1 | Effort: Low | Impact: High]** **Fix `9` `<24×24px` tap targets at `390px` (`lines 62, 193–195, 227–233`), fix `h3` `14px` < body `16px` (`lines 174–182` -> add `text-base`), and restore 6-language `#langDropdownBtn` (`72`) + localized `#sweeprDiagnosticExportBar` (`nav.js:810`, fixing `nav.js:882` `10.66.0.1` -> `10.64.0.1`).**
6. **[P2 | Effort: Low | Impact: Med]** **Add French `40–60`w `#direct-answer` (`ci_quality_gate_invariants`), constrain `100ch` prose (`max-w-[68ch]`), wire `/fr/tools/leak-test` into `leak_test_completed` (`pricing-config.js:590`), and refresh `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`).**
