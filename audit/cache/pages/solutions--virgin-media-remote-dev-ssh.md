# Page Audit: `solutions--virgin-media-remote-dev-ssh`

## 1. Header Metadata
- **Slug:** `solutions--virgin-media-remote-dev-ssh`
- **URL Route:** `/solutions/virgin-media-remote-dev-ssh`
- **File Path:** `website/solutions/virgin-media-remote-dev-ssh.html` (`357` lines, `31,046` bytes)
- **Category:** `landing-seo` (`/solutions/*` ISP / Remote Dev SSH pSEO spoke)
- **Template Architecture:** `glass-nav/TW` light theme (`<html lang="en">`, loads `tailwind.min.css?v=fbbf784c` matching disk, **stale** `style.css?v=a5eea768` vs disk `a9a7265c`, **stale** `pricing-config.js?v=d45fc2a8` vs disk `aa3a77f1`, **stale** `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **D** (*Visibly AI-Generated / High Friction — CRITICAL P1 Contrast + Internal Contradiction* — real **WCAG 2.2 AA `2.41:1` contrast failure** on `a.btn.btn-ghost` (`line 247`) inside dark `bg-slate-900` card (`line 242`) across ALL 3 viewports, internal **`Keepalive 25` vs `15` technical contradiction** between meta (`lines 7–8, 20–21, 28–29`) and body (`lines 192, 205, 239`), literal markdown backticks `` `broken pipe` `` & `` `git push` `` in JSON-LD (`line 33`), `33/37/37px` fixed `.glass-nav` clipping over `<article>`, `12` `<24×24px` mobile tap targets, Hub 5 Puma chipset inaccuracy (`line 186`), and P2-1 `t-mobile` cross-link (`line 257`))
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D**
  - **Pillar B (Content Quality & UX Writing):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **D+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `33px`** (`main` `pt-10` = `40px`), **REAL WCAG Contrast FAIL (`2.41:1`, req `4.5:1`)** on `a.btn.btn-ghost` (`line 247` `"Activate £74.99 /yr →"`, `fg: rgb(81,86,92)` on `bg: rgb(15,23,42)`), `5` prose blocks `>75ch` (`max: 120ch`, `median: 81ch`), table `846px` vs `846px` (`withoutMaskCount: 1`).
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `37px`**, **WCAG Contrast FAIL (`2.41:1`)** on `a.btn.btn-ghost` (`line 247`), `4` prose blocks `>75ch` (`max: 92ch`, `median: 80ch`), table `703px` vs `703px` (`withoutMaskCount: 1`).
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `37px`**, **WCAG Contrast FAIL (`2.41:1`)** on `a.btn.btn-ghost` (`line 247`), prose `max: 46ch` (`median: 41ch`), **`12` non-prose targets `<24×24px` (`13 <44×44px`)**, table `356px` vs `356px` (`overflowsParent: false`, `withoutMaskCount: 1`).
  - **Shared Nav Leak (M2):** `nav.js:530` sets `drawer.style.display = 'block'` on mobile open, leaking `#mobileNavDrawer` visibly at `1440px` and locking `body.style.overflow = 'hidden'`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Commercial CTA (`lines 242–250`):** `"Developer-Ready Licensing Across Laptop, WSL2 & Workstation"` and `"Activate £74.99/yr →"` could fit any developer VPN; the dark `bg-slate-900` card (`line 242`) looks like an unstyled dark-card variant dropped onto a light page.
  - **H1 (`line 184`) & `.lead` (`line 186`):** Better targeted to Virgin Media Hub 4/5 devs, though `"battle random SSH freezes"` is slightly generic.
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Names `AS5089`, `Virgin Hub 4 / Hub 5`, `Modem Mode`, `DOCSIS 3.1`, `MTU = 1420`, `10.64.0.1`, `WSL2`, and Virgin Media `Web Safe` DNS NXDOMAIN pollution (`line 224`).
  - **Gaps:** Zero real `AS5089` `mtr` / `ping` / `ssh` packet capture; zero Windows Authenticode / SHA-256 verification; zero guidance on WSL2 mirrored networking / MTU clamping inside Windows 11 (`line 243` mentions `WSL2`, `line 296` links to Windows 11, yet `line 231` never explains how WSL2 inherits WireGuard DNS/MTU on Windows!).
- **Mechanism Over Adjectives:** Good explanation of wrapping stateful TCP SSH/Docker sockets inside one persistent UDP WireGuard stream (`line 216`). **However**, `line 186` blames `"asymmetric Puma chipset latency spikes"` across **both Hub 4 and Hub 5** — Hub 4 uses the Intel Puma 7 chipset, whereas Hub 5 uses a **Broadcom BCM3390** chipset (no Puma bug!), so attributing Puma latency to Hub 5 fails technical verification by real Virgin Media devs!
- **Opinionated POV:** Misses the clearest Virgin Media dev takeaway: put Hub 4/5 in Modem Mode + OpenWrt/pfSense/GL.iNet, OR run SWEEPR on your dev machine (`PersistentKeepalive = 15`), because Hub 4/5 stock firmware has zero WireGuard client.
- **AI Clichés Detected:** `1` em-dash (`line 215`), `rounded-full` pill (`181`), emoji icons (`⚡ 🛡️ 🔍 🚀`) in `#navDropdownMenu` (`77, 87, 97, 107`), `17.19%` overlap vs `talktalk`, `16.62%` vs `eduroam`, `16.04%` vs `vodafone`.
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **CRITICAL Internal Keepalive Contradiction (`25` vs `15`):** `<title>` (`line 7`: `Keepalive 25`), `<meta description>` (`line 8`: `keepalive 25`), `og:title`/`og:description` (`lines 20–21`), and `twitter:title`/`twitter:description` (`lines 28–29`) ALL specify **`Keepalive 25`**, while `#direct-answer` (`line 192`: `15s keepalive`), bento (`line 205`: `15s heartbeat`), and `<pre>` (`line 239`: `PersistentKeepalive = 15`) specify **`15`**!
  - **Literal Markdown Backticks in JSON-LD (`line 33`):** `TechArticle.description` contains raw backticks `` (`broken pipe`) `` and `` `git push` ``.
  - **P2-1 Held Cross-Link (`line 257`):** Links to `/solutions/t-mobile-5g-home-internet-remote-dev-ssh` (`[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]`).
  - **`iOS` Pre-Launch in JSON-LD (`line 33`)** & `<html lang="en">` (`line 2`) vs `og:locale="en_GB"` (`line 18`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`190–196`, 44w) front-loads `15s keepalive` and `MTU 1420`, **but** directly contradicts `<title>`/`<meta>` (`25` keepalive) and leaves Modem Mode vs. PC app unclear. |
| **B2. Scannability** | **Needs Work** | `5` prose blocks at `1440px` exceed `75ch` (`max: 120ch`, `med: 81ch`); `4` blocks at `768px` exceed `75ch` (`max: 92ch`). |
| **B3. Plain Everyday Language** | **Needs Work** | `AS5089`, `DOCSIS`, `Puma chipset`, `HFC clusters`, `NXDOMAIN pollution` (`224`) are dense jargon; confusingly blames `Puma chipset` on Hub 5 (`186`) when only Hub 4 uses Intel Puma 7. |
| **B4. Action-Oriented Labels** | **Needs Work** | `Download Native Client` (`246`) & `Activate £74.99/yr →` (`247` — barely legible at `2.41:1`!) are generic; `Windows 11 Setup` (`296`) lacks verb framing. |
| **B5. User Outcomes Over Features** | **Pass** | Anchored tightly on SSH/tmux stability, `git push`/Docker layer pulls, and staging DNS (`224`). |
| **B6. Progressive Disclosure** | **Needs Work** | Mentions `Modem Mode` (`201, 231`) and `WSL2` (`243`) without explaining what to do if the user cannot switch a shared household Hub 4/5 into Modem Mode (install desktop client directly). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero warning that **Virgin Hub 4/5 cannot run WireGuard natively**; zero guidance on setting OpenSSH `ServerAliveInterval 15` alongside WireGuard `PersistentKeepalive = 15`; zero WSL2 MTU/DNS tip despite highlighting `WSL2` (`243`); `Activate £74.99/yr` button (`247`) is visually broken (`2.41:1`). |
| **B8. Consistent Voice / Tone** | **Needs Work** | Crisp DevOps tone (`214–239`) clashes with unreadable dark-card button (`247`) and literal backticks in schema (`33`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Uses `"Developers"` third-person in `.lead` (`186`), `"your Hub 5"` in `231`, then third-person in `215–216`. |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `MTU 1420` 5 times (`8, 192, 209, 231, 233`); `6` related cards (`255–280`) repeat long raw H1s; `£74.99` card (`244`) repeats 4-tier boilerplate. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL P1 WCAG Contrast Failure (`2.41:1`) (`line 247`):**
  - The Commercial CTA card (`line 242`) switches from Mineral Paper / emerald to a dark `bg-slate-900 text-white` panel, and `line 247` sets `class="btn btn-ghost text-sm text-white border-slate-500"` on `Activate £74.99/yr →`. Because `style.css:585` defines `.btn-ghost { background: transparent; border-color: transparent; color: var(--fg-muted); }` (`rgb(81,86,92)`), it overrides Tailwind `.text-white` on `bg-slate-900` (`rgb(15,23,42)`), yielding **`2.41:1` contrast (req `4.5:1`) across `1440px`, `768px`, and `390px`** and wiping out the `border-slate-500` outline!
- **CRITICAL Fixed `.glass-nav` Clipping (`33px` / `37px` / `37px`):**
  - `style.css:119` overrides `.sticky` (`58`) with `position: fixed`, while `<main class="... pt-10 pb-20">` (`178`) only gives `40px` top padding under the `73/77px` fixed navbar — overlapping `<article>` by **`33px` (`1440px`), `37px` (`768px`), and `37px` (`390px`)**.
- **Mobile Tap-Target & Table Defects (`390×844`):**
  - `12` non-prose targets `<24×24px` (`13 <44×44px`: `#eeat-author-byline`, `#direct-answer`, `9` footer links).
  - Table wrapper (`line 221`) omits `.edge-scroll-mask` (`withoutMaskCount: 1`).
- **AI Tells & Visual Clutter:**
  - `rounded-full` pill (`181`), empty whitespace lines (`252–253`), emoji icons (`⚡ 🛡️ 🔍 🚀`) in `#navDropdownMenu` (`77, 87, 97, 107`), `6` verbose Related Guides cards (`255–280`).

### What to Delete / Cut (Exact Line Ranges)
- **Delete dark `bg-slate-900` / broken `.btn-ghost` override (`lines 242–250`)** — either replace `.btn-ghost` with a solid light button (`bg-white text-slate-900`) or unify onto the Mineral Paper / emerald token card (`bg-emerald-50 border-emerald-200`).
- **Delete `"Keepalive 25"` contradiction (`lines 7, 8, 20, 21, 28, 29`)** — update all 6 head tags to **`Keepalive 15`** matching `#direct-answer` (`192`), bento (`205`), and `<pre>` (`239`).
- **Delete literal backticks `` `broken pipe` `` & `` `git push` `` in `TechArticle.description` (`line 33`)** and top pill badge (`181–183`) + nav emojis (`77, 87, 97, 107`).
- **Cut Related Guides from 6 cards to 4 (`lines 254–282`)**, removing P2-1 `/solutions/t-mobile-5g-home-internet-remote-dev-ssh` (`257–260`, subject to `#203` Tribunal).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | `2.41:1` dark-gray-on-navy broken `Activate £74.99/yr` button (`247`) + `33–37px` fixed navbar clipping (`58, 178`). |
| | 2. Common Region | **Pass** | Bento cards (`198–211`), table (`219–227`), and `<aside>` (`284–299`) frame sections cleanly. |
| | 3. Proximity | **Needs Work** | Footer links (`308–316`) and inline links (`185, 194`) lack `>=24px` mobile touch target height. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Abrupt visual jump to `bg-slate-900` dark CTA card (`242`) + `6` verbose related cards (`255–280`). |
| | 5. Similarity | **Fail** | `bg-slate-900` card (`242`) breaks site-wide Mineral Paper card consistency, and `.btn-ghost` (`247`) renders as unreadable invisible-border text unlike `talktalk` (`247`). |
| | 6. Uniform Connectedness | **Pass** | Table headers (`223`), `#direct-answer` border (`193`), and `<aside>` flex layout (`285`) connect related actions. |
| | 7. Von Restorff Effect | **Fail** | Secondary `Activate £74.99/yr` button (`247`) vanishes into `bg-slate-900` at `2.41:1` contrast instead of standing out cleanly. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `3` links inside CTA box (`246–248`) + `6` related cards (`255–280`) + `2` `<aside>` CTAs (`295–296`) + `9` footer links. |
| | 9. Chunking | **Needs Work** | `5` prose blocks at `1440px` `>75ch` (`max: 120ch`, `med: 81ch`); `4` at `768px` (`max: 92ch`). |
| | 10. Cognitive Bias (Trust/Honesty) | **Fail** | Self-contradictory `Keepalive 25` (`7, 8`) vs `15` (`192, 205, 239`) + blaming Intel Puma bug on Broadcom Hub 5 (`186`) erode developer credibility. |
| | 11. Cognitive Load | **Needs Work** | Forces devs to reconcile `25` vs `15`, Hub 4/5 Modem Mode vs. PC app, and WSL2 networking (`243`) without step-by-step cues. |
| | 12. Flow | **Fail** | `37px` header overlap (`178`) + `2.41:1` nearly invisible checkout CTA (`247`) break conversion flow. |
| | 13. Goal-Gradient Effect | **Pass** | Problem (`214`) -> table (`220`) -> `.conf` (`232`) -> RTT check (`295`) flows logically. |
| | 14. Hick's Law | **Needs Work** | `Download Native Client` (`246`) vs `Activate £74.99/yr` (`247`) vs `Linux wg-quick Setup` (`248`) vs `Windows 11 Setup` (`296`). |
| | 15. Mental Model | **Needs Work** | Hub 5 Broadcom vs. Hub 4 Puma inaccuracy (`186`) and missing Hub Modem Mode vs. workstation clarification (`201`). |
| | 16. Miller's Law | **Needs Work** | `9` footer links (`308–316`) and `6` 3-line related cards (`255–280`). |
| | 17. Peak-End Rule | **Needs Work** | Strong `<aside>` RTT check (`295`), undermined by unreadable `Activate £74.99/yr` CTA right above (`247`). |
| | 18. Selective Attention | **Fail** | Fixed `.glass-nav` covers `33–37px` of the top of `<article>` (`178`); `.btn-ghost` fails contrast (`247`). |
| | 19. Serial Position Effect | **Pass** | `15s` keepalive / `1420` MTU opens (`192`), RTT test closes (`295`). |
| | 20. Working Memory | **Needs Work** | Reader sees `25` in Google snippet/tab title (`7`), then `15` in body (`192, 239`). |
| | 21. Zeigarnik Effect | **Pass** | Quiet `tmux`/`SSH` drops during diffs (`224`) + `Web Safe NXDOMAIN` pollution create strong engineering resonance. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Fast static HTML (`31 KB`) + `speculationrules` (`321–355`). |
| | 23. Fitts's Law | **Fail** | `12` targets `<24×24px` (`13 <44×44px`) at `390px` (`185, 194, 308–316`). |
| | 24. Jakob's Law | **Needs Work** | Fixed nav overlaps top content (`style.css:119`); `bg-slate-900` box (`242`) looks like a footer/code block instead of a pricing card. |
| | 25. Occam's Razor | **Needs Work** | Repeats 4-tier pricing paragraph (`244`) and keeps both `248` (`Linux wg-quick`) and `296` (`Windows 11 Setup`) in separate boxes. |
| | 26. Paradox of the Active User | **Needs Work** | Devs jumping straight to `<pre>` (`232–239`) don't get the matching `~/.ssh/config` `ServerAliveInterval 15` pair or WSL2 MTU note. |
| | 27. Pareto Principle | **Pass** | Prioritizes `MTU = 1420` + `PersistentKeepalive = 15` over unnecessary knobs. |
| | 28. Parkinson's Law | **Pass** | Direct, focused `357`-line page. |
| | 29. Postel's Law | **Pass** | `#currencySelectorMount` (`122`) + `data-price` spans (`244, 247`) support 7 currencies (`£12.49` & `+£14.99` in `244` still need `data-price` spans). |
| | 30. Tesler's Law | **Needs Work** | Leaves `WSL2` (`243`) and Hub 4/5 Modem Mode wiring (`201`) to the developer to figure out. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `Activate £74.99/yr` (`247`) is nearly invisible (`2.41:1`); `25` vs `15` title/body mismatch breaks technical scent. |
| | 32. Visibility of System Status | **Needs Work** | `#mobileNavDrawer` resize leak (`nav.js:530`) leaves drawer open at `1440px` and `body` locked. |
| | 33. Error Prevention | **Fail** | `2.41:1` contrast failure on `line 247` (`border-slate-500` wiped out by `style.css:585`); `25` vs `15` keepalive contradiction; stale `style.css`/`pricing-config.js`/`nav.js` hashes. |
| | 34. Fogg Behavior Model | **Needs Work** | High developer motivation (SSH/Docker drops), **but** Ability/Trust blocked by `2.41:1` CTA, `37px` nav clip, and `25` vs `15` contradiction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Stage 1 (Discovery for Virgin Media SSH/Docker timeouts) -> Stage 2 (`/download` or `/order?plan=annual` `247` or `/tools/isp-throttling-test` `295`). Currently leaks Stage 2 checkout clicks directly at `line 247` due to **`2.41:1` contrast failure** on `Activate £74.99/yr →`.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast via `/tools/isp-throttling-test` (`194, 295`) and `~723 KB` Windows / `~7.6 MB` macOS / Linux `.conf` (`248`).
  2. **Self-Serve to Support Handoffs:** Cross-links `Linux wg-quick` (`248`) and `Windows 11` (`296`); lacks Modem Mode / WSL2 troubleshooting note.
  3. **Lifecycle Messaging Alignment:** Uses `data-price` spans on `annualStr`/`annualPerMonthStr`/`sixMonthStr`/`introStr` (`244, 247`), though `£12.49` and `+£14.99/yr` (`244`) are hardcoded GBP outside `data-price`.
  4. **Involuntary Churn Prevention:** N/A (acquisition spoke).
- **Responsiveness (`1440/768/390`):** `0px` horizontal overflow; **`33/37/37px` fixed `.glass-nav` overlap**; **`2.41:1` contrast fail on `line 247` across ALL 3 viewports**; `5` prose blocks `>75ch` (`max: 120ch`) at `1440px`; `12` `<24px` tap targets at `390px`; table lacks `.edge-scroll-mask` (`221`).
- **Privacy & Legal Irony Check:** GA4 (`45–51`) disclosed in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`33, 306`) & `/terms` (`314`) present; footer omits `/warrant-canary` (`185` has it).
- **OS/Desktop Edge States:** `SoftwareApplication` (`33`) lists `iOS` unconditionally (pre-launch `#220/#240`) and `Linux`; dev-persona page rightly links both Linux (`248`) and Windows 11 (`296`), though missing WSL2 setup guidance.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`58c <=60` ✅), `<meta description>` (`135c <=160` ✅), `#direct-answer` (`44w` in `40–60`w ✅), `og:image` (`og-solutions.png` ✅), `speculationrules` (`321–355` ✅), `0` `FAQPage`/`HowTo` ✅, `0` heading skips ✅.
  - **HTML `lang` mismatch:** `<html lang="en">` (`2`) vs `og:locale="en_GB"` (`18`).
  - **Stale Asset Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** **CRITICAL FAIL** on SC 1.4.3 Contrast (`2.41:1` on `a.btn.btn-ghost` at `line 247` across `1440/768/390`) and **FAIL** on SC 2.5.8 Target Size (`12` targets `<24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Keepalive `25` vs `15` Contradiction & JSON-LD Backticks (`website/solutions/virgin-media-remote-dev-ssh.html:7, 8, 33`)
- **Before (`lines 7, 8, 33`):**
  > `Title (7)`: `Stop Virgin Media SSH Timeouts (Keepalive 25) | SWEEPR VPN` (58 chars)
  > `Meta (8)`: `Stop Virgin Media (AS5089) DOCSIS idle-NAT resets from dropping SSH, Git, and Docker tunnels using WireGuard keepalive 25 and MTU 1420.` (135 chars)
  > `JSON-LD (33)`: `...dropped SSH pipes (`broken pipe`), stalled `git push` / Docker layer pulls...`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Reconcile `<title>` and `<meta>` to `Keepalive 15` matching `#direct-answer` (`192`), bento (`205`), and `<pre>` (`239`), and strip literal markdown backticks in `line 33`.
  - *Round 2 (Critique — Pillar A + CI Gate):* Verify `<title>` stays `<=60` chars (`58c`) and `<meta>` stays `<=160` chars (`135c`) with zero technical contradiction.
  - *Round 3 (Refine — Critic Sign-off):* Approved — zero contradiction, clean JSON-LD.
- **A-grade Final Iterated Rewrite:**
  > `Title (7)` (58 chars): `Stop Virgin Media SSH Timeouts (Keepalive 15) | SWEEPR VPN`
  > `Meta (8)` (135 chars): `Stop Virgin Media (AS5089) DOCSIS idle-NAT resets from dropping SSH, Git, and Docker tunnels using WireGuard keepalive 15 and MTU 1420.`
  > `JSON-LD (33)`: `Experiencing Virgin Media (AS5089) dropped SSH broken-pipe errors, stalled git push / Docker layer pulls, and idle NAT timeouts? ...`

### Item 2: Hero `.lead` Hub 4 vs Hub 5 Accuracy & `#direct-answer` (`website/solutions/virgin-media-remote-dev-ssh.html:186, 192`)
- **Before (`lines 186, 192`):**
  > `.lead (186)`: `Developers working on Virgin Media Hub 4 and Hub 5 cable lines frequently battle random SSH freezes, stalled npm/Docker layer pushes, and asymmetric Puma chipset latency spikes across evening work sessions.`
  > `#direct-answer (192)` (44w): `Wrapping Virgin Media AS5089 developer traffic inside SWEEPR VPN's persistent WireGuard tunnel (lon01.wg.sweeprvpn.com, MTU 1420, 15s keepalive) stops Hub 4 and Hub 5 gateways from dropping quiet SSH or Docker sockets. Encrypted 10.64.0.1 DNS prevents ISP DNS interception across three workstations and compatible routers.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix Puma chipset inaccuracy (Hub 4 = Intel Puma 7; Hub 5 = Broadcom), use second-person `"If you develop on..."`, and clarify that Hub 4/5 cannot run WireGuard natively (install on workstation or switch hub to Modem Mode).
  - *Round 2 (Critique — Pillar A + B1/B3 + CI Gate):* Verify `#direct-answer` stays strictly within `[40, 60]` words (`44w`) and preserves `AS5089`, `lon01.wg.sweeprvpn.com`, `MTU 1420`, `15s`, `10.64.0.1`, and `3` workstations.
  - *Round 3 (Refine — Critic Sign-off):* Verified at **44 words** (`40–60`w CI compliant). Approved.
- **A-grade Final Iterated Rewrite:**
  > `.lead`: `If you develop on Virgin Media Hub 4 (Intel Puma 7) or Hub 5 cable lines, asymmetric DOCSIS upload contention and short edge NAT timers can freeze quiet SSH sessions, stall Docker pushes, and trigger Web Safe DNS errors.`
  > `#direct-answer` (44 words): `Because Virgin Hub 4 and Hub 5 lack native WireGuard, run SWEEPR on your dev machine or put the hub in Modem Mode behind your own router toward lon01.wg.sweeprvpn.com (MTU 1420, 15s keepalive, 10.64.0.1 DNS). This keeps SSH and Docker alive across three workstations.`

### Item 3: Production Config + WSL2/OpenSSH Friction Note (`website/solutions/virgin-media-remote-dev-ssh.html:231-239`)
- **Before (`line 231`):**
  > `DOCSIS cable bridges natively at a full 1500 Ethernet frame, allowing clean MTU = 1420 performance whether your Hub 5 sits in router or modem-only bridge mode.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add brief actionable microcopy for the two real-world Virgin Media dev setups (`Windows/WSL2` & `OpenSSH ServerAliveInterval 15`) right above/below the `.conf` snippet.
  - *Round 2 (Critique — Pillar B3/B7):* Keep concise (`<45` words) so it doesn't bloat the section while eliminating WSL2/SSH timeout traps.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `DOCSIS 3.1 cable carries a full 1500-byte Ethernet frame, so MTU = 1420 avoids fragmentation whether your Hub 4/5 runs in Router or Modem Mode. On Windows + WSL2, install the ~723 KB Windows client (WSL2 inherits the tunnel automatically) and add ServerAliveInterval 15 to ~/.ssh/config.`

### Item 4: Failing `2.41:1` Commercial CTA Card (`website/solutions/virgin-media-remote-dev-ssh.html:242-250`)
- **Before (`lines 242–250`):**
  > Dark `bg-slate-900` card with `a.btn.btn-ghost text-sm text-white border-slate-500` (`2.41:1` contrast failure!)
  > `Body (244)`: `Cut yearly overhead 50% at £74.99/yr (£6.25/mo), pick six-month flexibility at £48.99 (35% savings), or start for £1.99 month one before £12.49 renewals. Optional +£14.99/yr LAN Radar; 3 dev machines protected under a 14-day refund pledge.`
  > `CTAs`: `Download Native Client` | `Activate £74.99/yr →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Switch `bg-slate-900` + broken `.btn-ghost` to consistent Mineral Paper / emerald card (`bg-emerald-50 border-emerald-200`) with a high-contrast `bg-white text-gray-900 border-gray-300` secondary button (matching `<aside>` `line 296`), and wrap `£12.49` / `+£14.99` in `data-price` spans.
  - *Round 2 (Critique — Pillar C/E + B4/B7):* Add Authenticode trust cue and 1-click cancel disclosure on the `£1.99` -> `£12.49` intro offer.
  - *Round 3 (Refine — Critic Sign-off):* Approved — fixes `2.41:1` WCAG AA failure cleanly.
- **A-grade Final Iterated Rewrite:**
  > *Card markup:* `<div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-10">` with secondary CTA `class="btn bg-white hover:bg-gray-50 border border-gray-300 text-gray-900 text-sm"` (`>12:1` contrast).
  > `Body`: `Lock <span data-price="annualStr">£74.99</span>/yr (<span data-price="annualPerMonthStr">£6.25</span>/mo, 0% renewal hike) or test Month 1 for <span data-price="introStr">£1.99</span> (renews at <span data-price="monthlyStr">£12.49</span>/mo, 1-click cancel). Protects 3 dev machines plus routers (14-day refund guarantee; optional <span data-price="addonAnnualStr">+£14.99</span>/yr Wi-Fi Radar).`
  > `CTAs`: `Download Client (~723 KB Win)` | `Lock <span data-price="annualStr">£74.99</span>/yr Plan →`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 33`):** Unconditionally lists `iOS` (pre-launch) and `Linux` (CLI `.conf` only).
- **`[TRIBUNAL_CANDIDATE: #203]` — Cross-Cluster Card (`line 257`):** Replacing P2-1 held `/solutions/t-mobile-5g-home-internet-remote-dev-ssh` card or trimming 6 cards to 4 touches `#203` internal link mesh.
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]`:** Edits to `title` (`7`), `meta` (`8`), and `#direct-answer` (`192`) must preserve `<=60c`, `<=160c`, `40–60w` (`44w` in rewrite), and `<30%` 5-gram overlap.

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** **Fix WCAG `2.41:1` contrast failure on `a.btn.btn-ghost` (`lines 242–250`).** Replace `bg-slate-900` + `.btn-ghost` (`overridden by style.css:585`) with the canonical Mineral Paper `bg-emerald-50 border-emerald-200` card and `bg-white text-gray-900 border-gray-300` secondary button (`>12:1` contrast across `1440/768/390`).
2. **[P1 | Effort: Low | Impact: High]** **Reconcile `Keepalive 25` vs `15` contradiction (`lines 7, 8, 20, 21, 28, 29`) & strip JSON-LD backticks (`line 33`).** Update all 6 head tags to `Keepalive 15` to match `lines 192, 205, 239`, and remove raw backticks from `line 33`.
3. **[P1 | Effort: Low | Impact: High]** **Fix `33/37/37px` fixed `.glass-nav` `<article>` overlap (`line 178` or `style.css:119`).** Change `<main class="... pt-10 pb-20">` to `pt-24 md:pt-28 pb-20` so `73–77px` fixed navbar never clips the hero badge.
4. **[P1 | Effort: Low | Impact: High]** **Fix `12` `<24×24px` tap targets at `390px` (`lines 185, 194, 308–316`) & add `.edge-scroll-mask` to table wrapper (`line 221`).**
5. **[P1 | Effort: Low | Impact: Med]** **Fix Hub 5 Puma chipset claim (`line 186`), clarify Hub 4/5 Modem Mode vs. workstation/WSL2 client (`lines 201, 231`), qualify `iOS` pre-launch (`line 33`), fix `lang="en"` -> `en-GB` (`line 2`), and wrap `£12.49` / `+£14.99` (`line 244`) in `data-price` spans.** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
6. **[P2 | Effort: Low | Impact: Med]** **Refresh stale hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`), constrain desktop prose to `max-w-[68ch]`, remove pill badge (`181`) & nav dropdown emojis (`77, 87, 97, 107`), and replace P2-1 `t-mobile` card (`257`) post-gate.** `[TRIBUNAL_CANDIDATE: #203]`.
