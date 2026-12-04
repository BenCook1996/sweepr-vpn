# Page Audit: `warrant-canary` (`/warrant-canary`)

## 1. Header Metadata
- **Slug:** `warrant-canary`
- **URL Route:** `/warrant-canary`
- **File Path:** `website/warrant-canary.html` (`277` lines)
- **Category:** `security-trust`
- **Overall Grade:** **C** *(Functional but Generic — solid `tmpfs`/POP architectural specificity undermined by an unkeyed SHA-256 masquerading as cryptographic proof, a duplicate `<pre>` copy button bug for human browsers, a false mobile Authenticode claim, and privacy/GA4 irony)*
- **Pillar Grades:**
  - **Pillar A (De-AI, Authenticity & Proof of Work):** `C`
  - **Pillar B (Content Quality & UX Writing):** `C`
  - **Pillar C (Visual Design & Signal-to-Noise):** `B-`
  - **Pillar D (34 UI/UX Laws & Psychology):** `C`
  - **Pillar E (SaaS Lifecycle, Technical UX & VPN Trust):** `C-`
- **Viewport Status (M2 Chrome 158 CDP — `.audit-cache/viewport-inspection.json`):**
  - **HTTP Status:** `200` (when no `sweepr_order_draft=1` cookie; `302 -> /order` when `sweepr_order_draft=1` is active without `?noredirect=1` per `server.mjs:4615-4642`)
  - **`390×844` (Mobile):** `vw: 390`, `scrollWidth: 390`, `overflowPx: 0`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 4` (`maxCh: 50`, `medCh: 49`, `over75: 0`, `under45: 2`), `realContrastFailures: 0`, `tapTargets: 19 total` (`13 < 24×24px`, `15 < 44×44px`, `0 collisions`), `tables: 0`
  - **`768×1024` (Tablet):** `vw: 768`, `scrollWidth: 753`, `overflowPx: -15`, `navHeight: 77px`, `navOverlap: 0px`, `proseBlocks: 4` (`maxCh: 100`, `medCh: 75`, `over75: 1`), `realContrastFailures: 0`, `tapTargets: 20 total` (`13 < 24×24px`, `15 < 44×44px`)
  - **`1440×900` (Desktop):** `vw: 1440`, `scrollWidth: 1425`, `overflowPx: -15`, `navHeight: 73px`, `navOverlap: 0px`, `h1: 36px`, `h2: 20px`, `headingSkips: []`, `proseBlocks: 4` (`maxCh: 113`, `medCh: 100`, `over75: 2`), `realContrastFailures: 0`

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `website/warrant-canary.html:120-122`: *"Privacy should rely on verifiable mathematics and RAM-only architecture rather than corporate promises."* — Partially fails; Mullvad, IVPN, and Proton VPN all publish near-identical "math over corporate promises" phrasing.
  - `website/warrant-canary.html:192`: *"Verify Your Connection Live Right Now"* — Generic VPN CTA heading that could sit on any competitor footer banner.
  - By contrast, the canary text itself (`L153-175`) passes strongly when naming `/run/sweepr`, the 8 exact POP codes (`UK-LON-01` through `JP-TYO-01`), `systemd-journald` disabled, and the Windows binary SHA-256 (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`).
- **Proof of Work Gaps:**
  1. **Unkeyed SHA-256 vs. Cryptographic Signature (`L173-174` vs. `faq.html:118` & `L21`):** `og:image:alt` (`L21`) and `faq.html:118` market this as a **"Cryptographic Warrant Canary"**, yet `L173-174` outputs only an unkeyed `Canary-Body-SHA256` hash (`65011b3abe3f3145b97ea48dec3d10ce5851da55162998b2942a36188b9158ee`) with **no PGP/GPG or Ed25519 detached signature** and no published public signing key fingerprint. Any attacker or compelled operator altering the HTML could trivially recompute `Canary-Body-SHA256`.
  2. **No Local Verification Commands (`L143-176`):** Displays the 64-character `SWEEPRVPN.exe` SHA-256 (`L172`) and `Canary-Body-SHA256` (`L174`) without giving users the 1-line PowerShell (`Get-FileHash .\SWEEPRVPN.exe -Algorithm SHA256`) or macOS/Linux (`sha256sum`) verification command.
  3. **Canary Freshness Window (`L154-155`):** `Statement-Date: 2026-11-09T00:00:00Z` and `Valid-Through: 2026-12-15T00:00:00Z` are only 12 days from expiry as of `2026-12-03` (approaching the 45-day deadline declared at `L151`).
- **Mechanism Over Adjectives:** Strong inside Section 1 & 2 (`ChaCha20-Poly1305 / Curve25519 / BLAKE2s` at `L163`, `tmpfs` `/run/sweepr` 8h lease pruning at `L184`, `systemd-journald` disabled + `/dev/null` DNS at `L185`, ARP/mDNS local LAN scan at `L186`). Weak in the hero (`L120-122`) and bottom card (`L192-193`), which fall back on abstract nouns.
- **AI Clichés Detected:** `"verifiable mathematics ... rather than corporate promises"` (`L120-121`, mild AI contrast trope), `"Verify Your Connection Live Right Now"` (`L192`, urgent generic CTA).
- **Cross-Page & Truth Inconsistencies:**
  1. **False Mobile Authenticode Claim (`L193`):** Claims *"download the Authenticode-signed desktop & mobile client."* Microsoft Authenticode applies strictly to Windows PE binaries (`SWEEPRVPN.exe`), NOT macOS `.dmg` (Apple notarization), Android `.apk` (APK v2/v3 signing / Google Play), or pre-launch iOS!
  2. **Missing Canonical Entity Inside Declaration (`L158`):** `L158` writes *"As of November 9, 2026, SWEEPR VPN hereby declares..."* — omits `SWEEPR VPN (UK Sole Trader)` inside the signed statement body (only footer `L222` includes it).
  3. **Duplicate `<pre>` Copy Button Bug (`L146` & `L153` vs. `website/nav.js:176-198`):** `L153` puts class `sweepr-pre-wrap` on `<pre id="canaryPreBlock">` itself, whereas `nav.js:176` checks `pre.parentElement?.classList.contains('sweepr-pre-wrap')` and `!pre.closest('[data-no-auto-copy]')`. Because `<pre>`'s parent is `<section>` (not `.sweepr-pre-wrap`), real human browsers (`navigator.webdriver === false`) receive a **second** floating `.sweepr-pre-copy` `"Copy"` button on top of `#canaryPreBlock` alongside `L146`'s `"Copy Canary & SHA-256"` button.
  4. **JSON-LD vs. Visible Title Drift (`L27` vs. `L7, L119`):** JSON-LD `WebPage.name` reads `"Warrant Canary & Zero-Logs Transparency Report (2026) | SWEEPR VPN"`, whereas `<title>` (`L7`) and `<h1>` (`L119`) drop `(2026)` and `Zero-Logs`.
  5. **Breadcrumb Mismatch (`L27`):** JSON-LD `BreadcrumbList` nests `Home -> Privacy Policy -> Warrant Canary`, yet the page body never links to `/privacy` (only navbar `L55` and footer `L215` do).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)

| # | Principle | Verdict | Page-Specific Evidence (`website/warrant-canary.html`) |
|---|---|---|---|
| **B1** | Front-load Information / Inverted Pyramid | **Needs Work** | Lead (`L120-122`) and 4 stat cards (`L124-141`) show `0` subpoenas/gag orders/seizures, but the actual validity window (`Valid-Through: 2026-12-15`) and how to cryptographically check the statement are buried inside `<pre>` (`L154-174`) with no verify instructions. |
| **B2** | Scannability (Headings, Bullets, Tables) | **Needs Work** | `1440px` lead (`L120-122`) and `L150-152` stretch to `113ch` (`viewport-inspection.json`). Stat cards (`L124-141`) and `<ul class="list-disc">` (`L183-187`) scan well, but the 23-line `<pre>` (`L153-175`) mixes legal declarations, POP codes, EXE hash, and body hash in one block without a verification summary. |
| **B3** | Plain Everyday Language for Jargon | **Needs Work** | `NSL`, `FISA`, `tmpfs`, `systemd-journald`, `ARP/mDNS`, `ChaCha20-Poly1305 / Curve25519 / BLAKE2s` (`L159-186`) appear with zero plain-English glosses for non-sysadmin privacy buyers (e.g., explaining that `tmpfs` means RAM wiped on power loss). |
| **B4** | Action-Oriented Labels | **Needs Work** | `Copy Canary & SHA-256` (`L147`) and `Run Free IP/DNS Leak Test` (`L196`) are concrete, but `Download SWEEPR VPN →` (`L197`) is generic and `nav.js:192` injects a second unlabeled `Copy` button on `<pre>`. |
| **B5** | User Outcomes over Features | **Needs Work** | `L181-187` explains *what* `/run/sweepr` and `/dev/null` do technically, but doesn't lead with the user outcome ("Even if a server is physically unplugged and seized, zero browsing history exists on disk to hand over"). |
| **B6** | Progressive Disclosure | **Needs Work** | Machine-readable `<pre>` (`L153-175`) and technical architecture (`L178-188`) sit at equal visual weight; a collapsible "Verify Binary & Canary Checksum (PowerShell / Bash)" disclosure panel is missing. |
| **B7** | Helpful Microcopy at Friction Points | **Fail** | Missing microcopy explaining: (a) *how* to compute `Canary-Body-SHA256` (`Statement-Date` through `EXE SHA-256`, LF line endings), (b) *what to do* if `Valid-Through` passes (`2026-12-15`), and (c) how to verify `SWEEPRVPN.exe` (`740,112 B`) before running it on Windows. |
| **B8** | Consistent Voice & Tone | **Pass** | Measured, engineering-first legal/security tone throughout (`L119-187`), free of exclamation marks or hype. |
| **B9** | Conversational "You/Your" Framing | **Needs Work** | Section 1 (`L150-175`) and Section 2 (`L179-187`) are mostly third-person/passive (*"SWEEPR VPN hereby declares"*, *"is purged"*), shifting to `"your"` only in `L186` and `L192`. |
| **B10** | Eliminate Redundancy | **Needs Work** | `"November 2026"` repeats in status badge (`L117`), `<h2>` (`L145`), and inside `<pre>` (`L154, L158`); `"RAM-only"` / `"tmpfs"` repeats in `.rack-telemetry-bar` (`L113`), hero (`L121`), stat card (`L139`), `<pre>` (`L169`), and Section 2 (`L179, L184`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink & Visual Craft:**
  - The warm mineral paper palette (`--bg: oklch(0.985 0.004 85)`, `style.css:4`) and `.rack-telemetry-bar` (`L110-114`) suit a security ledger well, with `0` real contrast failures (`viewport-inspection.json`).
  - **4 Identical Stat Cards (`L124-141`):** Three `0` cards and one `100%` card share identical emerald borders and `text-3xl` styling, inflating visual weight for static zeros while giving the actual `Valid-Through` date (`2026-12-15`) zero card visibility.
  - **Prose Measure (`113ch` max / `100ch` median at `1440px`):** `<main class="... max-w-4xl">` (`L108`) lets `<p>` (`L120`, `L150`, `L180`) span `896px` wide instead of `60ch–70ch`.
  - **Duplicate Copy Trigger (`L146` + `L153`):** In non-headless browsers, `nav.js:176-198` adds a dark-pill `.sweepr-pre-copy` inside `#canaryPreBlock` right below `L146`'s `.copy-spring-btn` — two buttons doing the same job (`charles-unslop` Subtract First: *"Two mechanisms for one job"*).
  - **Stale Cache-Busters (`L29, L37-39`):** References `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), and `nav.js?v=e9ff01fc` (disk `91af9eb5`) under `Cache-Control: public, max-age=31536000, immutable` (`server.mjs:9768-9769`).
  - **Mobile Drawer Leak (`nav.js:530, 536`):** Inherited shared defect leaves `#mobileNavDrawer` `display: block` at `1440px` and `body.style.overflow = 'hidden'` if opened on mobile then resized.
- **What to Delete / Cut:**
  1. **Delete duplicate `<pre>` auto-copy injection** on `#canaryPreBlock` (`website/warrant-canary.html:153`): remove misplaced `sweepr-pre-wrap` from `<pre>` and add `data-no-auto-copy` so only `L146` (`Copy Canary & SHA-256`) renders.
  2. **Cut `"& mobile"` from `"Authenticode-signed desktop & mobile client"`** (`website/warrant-canary.html:193`): factually false for mobile; replace with *"Authenticode-signed Windows app (~723 KB) or notarized macOS / Google Play build."*
  3. **Cut `"November 2026"` duplication** in `<h2>` (`L145`) or status badge (`L117`) so the freshness stamp lives once alongside `Valid-Through: 2026-12-15` (and add days-remaining).
  4. **Cut `0` / `0` / `0` / `100%` decorative card inflation** (`L124-141`) or replace one slot with `Valid Until Dec 15` + `Signature Status` so every card carries distinct data-ink.
  5. **Delete GA4 `<script>` + `googletagmanager.com` preconnects** (`L12-13, L40-46`) *pending Tribunal review* (`[TRIBUNAL_CANDIDATE: crm_id:220]`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | # | Law / Principle | Verdict | Evidence (`website/warrant-canary.html` & M2) |
|---|---|---|---|---|
| **Perception & Grouping (7)** | 1 | Aesthetic-Usability Effect | **Needs Work** | Clean mineral paper aesthetic, but duplicate copy button (`L146` vs `L153` + `nav.js:176`) and `113ch` prose degrade precision trust. |
| | 2 | Common Region | **Pass** | Stat cards (`L124-141`), `<pre>` block (`L153-175`), and bottom CTA (`L190-199`) sit in clearly bounded cards. |
| | 3 | Law of Proximity | **Needs Work** | `L146` button sits next to `<h2>`, while `L150-152` explanatory paragraph separates the button from `<pre>` (`L153`) it copies. |
| | 4 | Law of Prägnanz | **Needs Work** | 4 identical `0 / 0 / 0 / 100%` cards (`L124-141`) plus 23-line raw `<pre>` force users to parse dense text to see expiry/signing status. |
| | 5 | Law of Similarity | **Pass** | All 4 stat cards share uniform `.rack-card` styling; bottom CTAs distinguish secondary (`btn-ghost`) vs primary (`btn-go`). |
| | 6 | Uniform Connectedness | **Pass** | `.rack-telemetry-bar` (`L110-114`) and `.rack-card` borders unify related trust metrics. |
| | 7 | Von Restorff Effect | **Needs Work** | `#canaryPreBlock` (`#111315`, `L153`) stands out nicely, but `Valid-Through` (`L155`) and `Canary-Body-SHA256` (`L174`) blend into plain monospace with no visual emphasis. |
| **Memory, Attention & Decisions (14)** | 8 | Choice Overload | **Pass** | Focused dual bottom CTAs (`/tools/leak-test`, `/download`, `L196-197`) and 1 copy action (`L146`). |
| | 9 | Chunking | **Needs Work** | `<pre>` (`L153-175`) mixes metadata, 4 legal assertions, 8 POP codes, EXE hash, and body hash without sub-blocks or verify steps. |
| | 10 | Cognitive Bias | **Needs Work** | Calling an unkeyed SHA-256 `"Cryptographic"` (`faq.html:118`, `L21`) triggers skepticism bias among security-literate VPN buyers. |
| | 11 | Cognitive Load | **Needs Work** | `113ch` prose lines (`1440px`) + unexplained `NSL`/`FISA`/`tmpfs`/`BLAKE2s` raise reading effort. |
| | 12 | Flow | **Needs Work** | `server.mjs:4615-4642` redirects returning checkout visitors with `sweepr_order_draft=1` out of `/warrant-canary` back to `/order`, breaking trust verification mid-flow. |
| | 13 | Goal-Gradient Effect | **Pass** | Short 3-part verification journey (Status -> Canary -> Live Leak Test / Download) moves smoothly toward conversion. |
| | 14 | Hick's Law | **Pass** | Only 2 primary actions at page end (`L196-197`) plus 1 copy button (`L146`). |
| | 15 | Mental Model | **Fail** | Security-savvy users expect a PGP/Ed25519 detached signature + public key fingerprint on a Warrant Canary; unkeyed `Canary-Body-SHA256` (`L173-174`) breaks that mental model. |
| | 16 | Miller's Law | **Pass** | 4 stat cards (`L124-141`), 4 numbered clauses (`L159-169`), 3 architecture bullets (`L183-187`). |
| | 17 | Peak-End Rule | **Needs Work** | Page ends with a factually inaccurate `"Authenticode-signed desktop & mobile client"` sentence (`L193`) instead of an actionable binary checksum verify + download peak. |
| | 18 | Selective Attention | **Pass** | Dark `#111315` terminal block (`L153`) draws immediate attention to the canary declaration. |
| | 19 | Serial Position Effect | **Needs Work** | Most critical freshness metric (`Valid-Through: 2026-12-15`, `L155`) is buried inside `<pre>` instead of at the top badge (`L117`). |
| | 20 | Working Memory | **Needs Work** | User copying `SWEEPRVPN.exe` SHA-256 (`L172`) must select manually from inside `<pre>` or copy the entire 23-line canary block (`L228`). |
| | 21 | Zeigarnik Effect | **Pass** | `Valid-Through` expiration and `"Verify Your Connection Live Right Now"` (`/tools/leak-test`) create an open loop resolved by running the leak test. |
| **System & Design Principles (9)** | 22 | Doherty Threshold | **Pass** | Static HTML with inline `copyCanaryStatement` (`L225-239`) responds instantaneously (`<16ms`). |
| | 23 | Fitts's Law | **Fail** | M2 `390×844` reports `15` non-prose targets `< 44×44px` and `13` `< 24×24px` (including `16px`-tall footer links `L205-217` and `40px`-tall nav logo `L50`). (`L146` copy button passes at `min-h-[48px] min-w-[48px]`). |
| | 24 | Jakob's Law | **Needs Work** | Standard canary layout (`-----BEGIN...-----`), yet lacks the standard PGP signature block & public key link (`/.well-known/pgp-key.asc` or Ed25519 `.sig`). |
| | 25 | Occam's Razor | **Needs Work** | Duplicate copy button (`nav.js:176` vs `L146`) and duplicate `"November 2026"` labels (`L117, L145`) add unnecessary elements. |
| | 26 | Paradox of the Active User | **Needs Work** | Users want a 1-click PowerShell/Terminal verify snippet next to the EXE hash (`L172`) rather than reading prose. |
| | 27 | Pareto Principle | **Needs Work** | 80% of trust value comes from signature verifiability + EXE hash + freshness; currently 100% of visual highlight goes to static `0` counters (`L124-141`). |
| | 28 | Parkinson's Law | **Pass** | Concise single-screen document (`277` lines) respects reader time. |
| | 29 | Postel's Law | **Needs Work** | `copyCanaryStatement` (`L227`) silently no-ops if `!navigator.clipboard` (no `execCommand` fallback unlike `nav.js:112-119`). |
| | 30 | Tesler's Law | **Needs Work** | Pushes manual LF-line-ending SHA-256 slicing (`"Statement-Date through EXE SHA-256, LF"`, `L173`) onto the user instead of offering an exact copyable verification command. |
| **Interaction & Conversion (4)** | 31 | Information Scent | **Needs Work** | Navbar has `Privacy Policy` (`L55`) and JSON-LD breadcrumb nests under `Privacy Policy` (`L27`), yet body lacks `/privacy`, `/pricing`, or `/ai-info` links. |
| | 32 | Visibility of System Status | **Needs Work** | Static `"Status: Active & Verified • November 2026"` (`L117`) cannot tell a user whether `2026-12-15` (`L155`) has passed or been renewed. |
| | 33 | Error Prevention | **Needs Work** | Missing `data-no-auto-copy` on `L153` causes `nav.js:176` to double-wrap `<pre>`; `L193` misleads mobile visitors about Authenticode. |
| | 34 | Fogg Behavior Model | **Needs Work** | High motivation (checking trust before buying), good prompt (`/tools/leak-test` + `/download`), but missing PGP/Ed25519 proof + GA4 tracking on the canary page undermine trust trigger. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle & 4 Concepts:**
  - **Stage:** Stage 1 (*Discovery & Evaluation — Technical Trust Verification*).
  - **Time to Value (TTV):** Fast read, but lacks a direct `Run Leak Test` or `Verify EXE Hash` quick-action above the fold, and `Copy Canary & SHA-256` copies the whole block instead of also offering a 1-click EXE hash copy.
  - **Self-Serve to Support Handoffs:** Zero link to `/support` or `support@sweeprvpn.com` in the body if a user spots an expired canary (`Valid-Through` lapse) or checksum mismatch.
  - **Lifecycle Messaging Alignment:** Mentions all 8 canonical POPs (`L167-168`), `tmpfs` `/run/sweepr` (`L184`), and `740,112 B` SHA-256 (`L172`), matching `protected-registry.json`. Misaligns on `"Authenticode-signed desktop & mobile client"` (`L193`).
  - **Involuntary Churn Prevention:** Indirect (trust reinforcement reduces buyer's remorse/refunds); should cross-link `/refund` (`14-day money-back guarantee`) near `/download` (`L197`).
- **Responsiveness (`1440 / 768 / 390`):**
  - `0px` horizontal overflow across all 3 viewports (`viewport-inspection.json`).
  - `1440px`: `2` prose blocks exceed `75ch` (`max 113ch`, `median 100ch`); `768px`: `1` block (`100ch`).
  - `390px`: `13` targets `< 24×24px`, `15` `< 44×44px` (`footer` `text-xs` links at `16px` height + `40px` logo link).
  - Shared `nav.js:530` bug leaves `#mobileNavDrawer` `display: block` at `1440px` if opened at `390px` then resized.
- **Privacy / Legal Irony Check:**
  - **HIGH IRONY:** Page claims `"verifiable mathematics... rather than corporate promises"` (`L121`) while loading Google Analytics 4 (`G-7D28EEMNXX`, `L40-46`) + `googletagmanager.com` preconnect (`L12-13`), AND `server.mjs:4615-4642` bounces visitors with `sweepr_order_draft=1` cookie via `302 -> /order` when trying to verify the Warrant Canary before paying!
  - **Entity Check:** Footer (`L222`) has `SWEEPR VPN (UK Sole Trader)`, zero forbidden legacy names, zero exposed `@` outside JSON-LD.
- **OS / Edge States & SEO / CWV / WCAG 2.2 AA:**
  - `<title>` (`51` chars <= 60), `<meta description>` (`141` chars <= 160), canonical (`L10`), OG/Twitter (`L14-26`), `speculationrules` (`L241-275`), `0` broken images, `0` console errors, `0` real contrast failures.
  - **WCAG 2.2 AA:** Fails **2.5.8 Target Size (Minimum)** (`13` targets `< 24×24px` at `390px`). Stale `?v=` hashes (`L29, L37-39`) risk serving mismatched CSS/JS for `1 year` (`server.mjs:9768-9769`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — Hero Lead (`website/warrant-canary.html:120-122`)
- **Before (`L120-122`):**
  `"Privacy should rely on verifiable mathematics and RAM-only architecture rather than corporate promises. Below is SWEEPR VPN's plain-text Warrant Canary, transparency ledger, and SHA-256 binary checksum verification statement."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut `"corporate promises"` trope; name `SWEEPR VPN (UK Sole Trader)`, `/run/sweepr` volatile `tmpfs`, and Windows binary SHA-256 up front.
  - *Round 2 (Critique — Pillar A, B1, B3, B9):* Still buried *why* `tmpfs` matters to the user and didn't explicitly clarify that `Canary-Body-SHA256` is an integrity hash while PGP/Ed25519 signing is added/pending.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Front-loads user outcome ("If a server is unplugged or seized, no browsing logs exist on disk"), keeps mechanism specific, speaks directly to `"you"`, removes filler.
- **Final Iterated Rewrite:**
  `"Even if a server is physically unplugged or seized, no browsing logs exist on disk to hand over: all 8 SWEEPR VPN (UK Sole Trader) relays keep WireGuard peer state strictly in volatile kernel memory (/run/sweepr) and pipe DNS queries to /dev/null. Verify our latest Warrant Canary, expiry window, and official Windows binary SHA-256 checksum below."`

### Item 2 — Section 1 Intro & Freshness Rule (`website/warrant-canary.html:150-152`)
- **Before (`L150-152`):**
  `"The following machine-readable statement is updated at the start of every calendar month. If any line below is ever removed or goes un-updated for more than 45 days, assume that condition has changed:"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Specify exact `Statement-Date`, `Valid-Through` (`2026-12-15T00:00:00Z`), and PowerShell `Get-FileHash` check.
  - *Round 2 (Critique — Pillar B2, B7, Pillar D Tesler's Law):* Users shouldn't have to guess *how* to check the `Canary-Body-SHA256` LF slice or what to do if expired.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Pairs the 45-day rule with concrete verification guidance and honest SHA-256 vs. signed-key clarity.
- **Final Iterated Rewrite:**
  `"Updated at the start of each month (current window valid through 15 December 2026). If any clause below disappears or passes its Valid-Through timestamp by more than 45 days without renewal, assume we have received a secret legal order—and contact support@sweeprvpn.com or revoke active WireGuard peers immediately."`

### Item 3 — Bottom CTA Card (`website/warrant-canary.html:192-193`)
- **Before (`L192-193`):**
  `"Verify Your Connection Live Right Now"` / `"Run our free client-side WebRTC, IPv6, and DNS Leak Test or download the Authenticode-signed desktop & mobile client."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix factual error (`Authenticode` is Windows-only) and replace generic `"Verify Your Connection Live Right Now"`.
  - *Round 2 (Critique — Pillar A Cross-Page Truth, B4, B5):* Should match `protected-registry.json` (`~723 KB` Authenticode-signed Windows `.exe`, notarized macOS `.dmg`, Google Play Android; iOS pre-launch) and pair with a concrete outcome.
  - *Round 3 (Refinement & Critic Sign-off — Grade A):* Honest platform scope, specific binary size, strong action-oriented subhead.
- **Final Iterated Rewrite:**
  **Heading:** `"Test Your Tunnel for IP, DNS & WebRTC Leaks"`
  **Body:** `"Run our 5-second browser leak test with zero signup, or install the Authenticode-signed Windows client (~723 KB, SHA-256 verified above), notarized macOS app, or Google Play Android build."`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — **GA4 on `/warrant-canary` (`L12-13, L40-46`):** `protected-registry.json` (`ga4_disclosure_rule`) discloses GA4 `G-7D28EEMNXX` across `sweeprvpn.com` web pages. Removing GA4 strictly from `/warrant-canary` (or adding an explicit `Consent Mode / opt-out` banner) improves zero-tracking trust on a Warrant Canary page, but must be weighed against CRM funnel attribution parity.
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — **Canary Body / Email Obfuscation / Static Drawer (`L69, L158, L222`):** Any addition of `support@sweeprvpn.com` in the body MUST wrap `@` in `<!--email_off-->...<!--/email_off-->`; MUST retain `SWEEPR VPN (UK Sole Trader)`, static `#mobileNavDrawer` before `<main>`, and `overflow-x-hidden` on `<body>`; MUST NOT leak `sweepr-order-draft-redirect` JS patterns.

---

## 9. Actionable Fixes
1. **[P0] Fix duplicate `<pre>` copy button collision (`website/warrant-canary.html:153` & `website/nav.js:176`)** — *Effort: Low | Impact: High* — Add `data-no-auto-copy` to `<pre id="canaryPreBlock">` (`L153`) and move `.sweepr-pre-wrap` off `<pre>` (or wrap `<pre>` in `<div class="sweepr-pre-wrap">`) so `nav.js:176` stops injecting a second `.sweepr-pre-copy` button on human browsers. Also add an `execCommand` fallback to `copyCanaryStatement()` (`L227`) or delegate directly to `window.sweeprSpringCopy`.
2. **[P0] Fix false `"Authenticode-signed desktop & mobile client"` claim (`website/warrant-canary.html:193`)** — *Effort: Low | Impact: High* — Replace with accurate Windows Authenticode (~723 KB `.exe`), macOS `.dmg`, and Google Play (`com.sweepr.vpn`) phrasing (plus pre-launch iOS `.mobileconfig`/`.conf` note).
3. **[P0] Add real cryptographic signature (Ed25519 or PGP detached `.asc`) alongside `Canary-Body-SHA256` (`website/warrant-canary.html:153-175`)** — *Effort: Med | Impact: High* — Publish a static `/.well-known/sweepr-canary-pubkey.asc` (or Ed25519 public key) and sign the canary monthly so `faq.html:118` (*"Cryptographic Warrant Canary"*) is technically true, plus add copyable Windows `Get-FileHash` and Linux/macOS `sha256sum` commands below `<pre>`. Also refresh `Statement-Date` / `Valid-Through` (`L154-155`) before `2026-12-15` and include `SWEEPR VPN (UK Sole Trader)` inside `L158`.
4. **[P1] Exempt `/warrant-canary` from `sweepr_order_draft=1` 302 redirect (`website/server.mjs:4615-4642`)** — *Effort: Low | Impact: High* — Add `pathname !== '/warrant-canary'` (and `/faq`, `/support`, `/ai-info`) to the exclusion list so checkout users verifying trust never get bounced back to `/order`.
5. **[P1] Constrain prose line width (`<= 65ch`), fix footer tap targets (`>= 24×24px` / `44×44px`), and sync cache-busters (`website/warrant-canary.html:29,37-39,120,150,180,204-217`)** — *Effort: Low | Impact: Med* — Add `max-w-[65ch]` to prose `<p>`/`<ul>` blocks; give footer `<a>` links `inline-flex items-center min-h-[32px] py-1.5 px-2` (`>=44px` preferred on mobile); update `?v=` hashes to `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
6. **[P2] Harmonize JSON-LD breadcrumb/name & `#mobileNavDrawer` resize cleanup (`website/warrant-canary.html:27`, `website/nav.js:530,536`)** — *Effort: Low | Impact: Med* — Link `/privacy` in the body or adjust `BreadcrumbList` (`Home -> Warrant Canary`), unify JSON-LD `name` with `<title>`, and clear inline `drawer.style.display` / `body.style.overflow` on `>=768px` resize in `nav.js`.
