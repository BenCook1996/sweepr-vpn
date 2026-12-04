# Page Audit: `solutions--national-rail-train-wifi-remote-dev-ssh`

## 1. Header Metadata
- **Slug:** `solutions--national-rail-train-wifi-remote-dev-ssh`
- **URL Route:** `/solutions/national-rail-train-wifi-remote-dev-ssh`
- **File Path:** `website/solutions/national-rail-train-wifi-remote-dev-ssh.html` (`272` lines, `22,889` B, `inline-dark` template)
- **Category:** `landing-seo`
- **Overall Grade:** **C**
- **Pillar Grades:** A: **C** | B: **C-** | C: **D+** | D: **C** | E: **C-**
- **Viewport Status (M2 Chrome 158 CDP):**
  - *Desktop rail-terminal layout (`1440×900`):* `1425px` width (`-15px` X-delta, zero scrollbars); `77px` bar (`0px` overlap); `3` paragraphs exceed `75ch` (`122ch` max SSH prose / `95ch` median); `5.7:1` contrast floor (`0` real fails); `7` controls `<44px` (`2 <24px`); `Icomera` table `978px` inside `980px` (`ov:false, mask:false`).
  - *Tablet corridor layout (`768×1024`):* `753px` width (`-15px` delta); wrapped dual-row header hits `navHeight: 160.6px` (`0px` overlap); `3` wide prose containers (`89ch` max / `78ch` med); `7` controls `<44px` (`2 <24px`); table `711px` inside `713px` (`ov:false, mask:false`).
  - *Mobile commuter layout (`390×844`):* `390px` width (`0px` overflow); `77px` bar (`0px` overlap); prose `39ch` max (`38ch` med); `3` controls `<44px` including `2 <24px`; `Icomera` table `348px` in `350px` (`ov:false, mask:false`).
  - **Chrome Real-UA & Mobile-UA Findings:** Live Chromium (`nav.js:173-199`) renders `.sweepr-pre-copy` below the `ssh` (`161`) and `1360`-MTU (`172`) code boxes with twin visible `39×39px` SVGs; mobile UAs drop `#mobileInstallHelperSheet` (`nav.js:652`) statically beneath `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Stronger Specifics:** Naming `LNER, GWR, Avanti`, `Icomera / Nomad` rail aggregation (`line 138`), `client_loop: send disconnect: Broken pipe` (`line 157`), and `MTU = 1360` + `UDP/443` gives real developer credibility that passes the Competitor Swap Test better than generic broadband pages.
  - **Weak Generic Blocks:** `.cta-strip` (`line 184`) and `<footer>` remain commodity pricing/template boilerplate.
- **Proof of Work Gaps:**
  - Table (`line 168`) claims `"Tunnel re-binds silently in <1s"` and `"Zero socket teardown across swaps"` — while WireGuard rebinds fast when the uplink *recovers*, claiming `<1s` during a 30-second rail tunnel blackout is misleading (`P3-3` unverified).
  - No reproducible `tmux`/`mosh` or `ServerAliveCountMax` test trace attached.
- **Mechanism Over Adjectives:** Good explanation of NAT tuple eviction when carriage gateways rotate between EE and Vodafone SIMs (`line 157`), yet undercut by `"pick up seamlessly"` (`line 158`).
- **AI Clichés Detected:**
  - **`"seamlessly"`** at `line 158`: `"letting SSH and tmux workflows pick up seamlessly the instant trackside 4G returns"`.
  - Awkward double parentheticals in `<meta description>` (`lines 7, 13, 21`): `"(LNER, GWR, Avanti) (AS-ICOMERA)"`.
  - `1` em-dash (`line 157`).
- **Cross-Page / Product Truth Inconsistencies (`protected-registry.json`):**
  - **`line 25` JSON-LD `SoftwareApplication`:** Lists `"iOS"` without pre-launch qualifier (`#220/#240`) and legacy `/SWEEPRVPN.exe`.
  - **`line 174` `MTU = 1360`:** Differs from `protected-registry.json` three standard presets (`1420/1412/1380`). Technically defensible for nested multi-SIM rail encapsulation, **but** must be explicitly labeled as a custom rail override rather than contradicting `/download` app presets.
  - **`line 196` Cross-Cluster Link:** Links to `/solutions/hotel-captive-portal-wifi-wireguard` (held `P2-1 CONSOLIDATE_301` candidate).
  - **`line 211` `<aside>` Secondary CTA:** `"Try Travel Pass (£1.99)"` -> `/order?plan=monthly&offer=intro` fails to state standard `£12.49/mo` renewal rate next to the intro price (`B7` / checkout transparency).
  - **`line 235` Stale Asset Hash:** `nav.js?v=e9ff01fc` vs disk `91af9eb5`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles)
| Principle | Verdict | Evidence & Line/Selector Notes |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`line 144`, 48w) pairs `ServerAliveInterval 15` + `UDP 443` upfront, though `<h1>` (`line 139`) is a 107-char marathon string. |
| **B2. Scannability** | **Needs Work** | `122ch` max prose (`median 95ch`) at `1440px`; `.cta-strip` (`line 184`) packs 4 prices + add-on + refund into 1 dense paragraph. |
| **B3. Plain Language for Jargon** | **Needs Work** | Appropriate dev register (`NAT tuple`, `tmux`, `ServerAliveInterval`), yet `line 153` (`10–15s PersistentKeepalive`) contradicts `<pre>` (`172`, `15s`) and doesn't explain why `MTU 1360` is lower than standard `1380`. |
| **B4. Action-Oriented Labels** | **Pass** | `"Keep Commute SSH Alive"` (`187`), `"Setup Linux CLI WireGuard"` (`188`), and `"Check Train Wi-Fi IP →"` (`210`) are action-first. |
| **B5. Outcomes Over Features** | **Pass** | Leads directly with SSH, Kubernetes, and Git session survival rather than abstract cipher marketing. |
| **B6. Progressive Disclosure** | **Pass** | Moves smoothly from `#direct-answer` (`144`) -> bento (`150`) -> NAT tuple explanation (`157`) -> SSH flags (`161`) -> `.conf` (`172`). |
| **B7. Helpful Microcopy at Friction** | **Fail** | **Two critical dev-UX gaps:** (1) `ssh -o ServerAliveInterval=15` (`line 162`) uses OpenSSH default `ServerAliveCountMax=3`, meaning SSH still **kills the connection after 45s** in a long Pennine/GWR tunnel unless paired with `-o ServerAliveCountMax=12` (180s grace) or `mosh`! (2) Omits train captive-portal login sequence (`Icomera` splash page must be cleared before turning on `AllowedIPs = 0.0.0.0/0`), and `wg show` (`163`) doesn't work in the Windows GUI app. Also `line 211` `"Try Travel Pass (£1.99)"` hides `£12.49/mo` renewal. |
| **B8. Consistent Voice & Tone** | **Pass** | Developer-to-developer tone stays cohesive across hero, `.card`, and `<aside>` (except `.cta-strip` `184`). |
| **B9. Conversational "You/Your"** | **Needs Work** | Uses `"your source NAT tuple"` (`157`) and `"your terminal"` (`207` omitted), but `lines 139–144` remain third-person (`"Onboard train Wi-Fi..."`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Repeats `"LNER, GWR, and Avanti"` (`7, 139, 141, 144`) and `"MTU 1360"` (`7, 144, 152, 167, 171, 174`) while `.cta-strip` (`184`) repeats nav pricing (`107`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Dev Terminal Readability & AI Template Noise:**
  - `122ch` desktop line measure (`1440px`) paired with a `107`-char `<h1>` (`139`) and pill badge (`138`) cramps long-train scanning; `3` `.grid-3` cards (`150–154`) and gradient banner (`59`) repeat generic `inline-dark` chrome.
- **M2 Interactive & Responsive Failures:**
  - `ssh` (`161`) and `MTU 1360` (`172`) `<pre>` boxes spawn broken `39×39px` twin-SVG `.sweepr-pre-copy` triggers (`nav.js:173-199`).
  - Phone emulation pushes `#mobileInstallHelperSheet` (`nav.js:652`) into static flow below `<footer>`, tablet `768px` doubles `.nav` height to `160.6px`, and `Rail Corridor Dev Session Survivability` (`166`) omits `.edge-scroll-mask`.
  - Footer (`219–233`) keeps a stray `|` (`231`) while omitting `/terms` and `/warrant-canary`.

### What to Delete / Cut
1. **Remove `"seamlessly"` (`line 158`)** — swap for exact terminal behavior (`without re-authenticating SSH`).
2. **Strip double parentheticals `"(LNER, GWR, Avanti) (AS-ICOMERA)"` (`lines 7, 13, 21`)** from head/social descriptions.
3. **Replace unsourced `"<1s"` rebind claim (`line 168`)** with honest peer-key resumption once trackside signal returns.
4. **Trim 4-tier `.cta-strip` wall (`line 184`)**, stray footer pipe (`line 231`), and unqualified `iOS` schema (`line 25`), plus condense `107c` `<h1>` (`line 139`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology
| Category | Law | Status | Page-Specific Evidence |
|---|---|---|---|
| **Perception (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | Twin-SVG `.sweepr-pre-copy` buttons (`nav.js:173-199`) under `ssh` (`161`) and `.conf` (`172`) undermine engineering polish. |
| | 2. Common Region | **Pass** | Dark-slate boxes clearly separate `#direct-answer` (`142`), Icomera NAT analysis (`157`), `.cta-strip` (`182`), and `<aside>` (`202`). |
| | 3. Proximity | **Needs Work** | Tablet `768px` navbar breaks onto two rows (`160.6px`), crowding top navigation rhythm. |
| | 4. Prägnanz | **Needs Work** | Stacking `.cta-strip` (`182`) right above `<aside>` (`202`) flanks `<ul>` (`195`) with competing banners. |
| | 5. Similarity | **Needs Work** | Inline `<code>` (`157`) lacks matching dark contrast against `<pre>` (`161`), while `#34d399` and `#38bdf8` links clash against `Install Now` (`133`). |
| | 6. Uniform Connectedness | **Pass** | Matching borders bind `.grid-3` (`150–154`) and `Rail Corridor Dev Session Survivability` rows (`166–169`). |
| | 7. Von Restorff | **Needs Work** | Four green actions—nav (`110`), `Keep Commute SSH Alive` (`187`), `Check Train Wi-Fi IP` (`210`), and `Install Now` (`133`)—dilute focal contrast. |
| **Memory & Decision (14)** | 8. Choice Overload | **Needs Work** | `.cta-strip` (`184`) bundles 4 GBP prices + add-on + 2 links ahead of `4` manuals (`Hotel`, `Virgin`, `macOS`, `Public Wi-Fi`, `195–199`) and `2` `<aside>` buttons (`210–211`). |
| | 9. Chunking | **Needs Work** | Dense pricing copy (`184`) and combined `ssh` + `wg show` commands (`161–163`) resist quick carriage skimming. |
| | 10. Cognitive Bias | **Pass** | Verbatim `client_loop: send disconnect: Broken pipe` error (`157`) builds immediate recognition trust with commuting engineers. |
| | 11. Cognitive Load | **Needs Work** | Over-wide `122ch` lines (`1440px`) plus omitted `ServerAliveCountMax` / portal login sequencing force commuter trial-and-error. |
| | 12. Flow | **Needs Work** | Top-bar `Free 30s Wi-Fi Scanner` (`106`) routes to `/download` instead of `/tools/whats-on-my-wifi`. |
| | 13. Goal-Gradient | **Pass** | Steps logically from Icomera NAT drop -> SSH keepalive -> `UDP 443` `.conf` -> `/setup/linux-cli-wireguard`. |
| | 14. Hick's Law | **Needs Work** | Four competing CTAs across `Keep Commute SSH Alive` (`187`), `Setup Linux CLI WireGuard` (`188`), `Check Train Wi-Fi IP` (`210`), and `Try Travel Pass` (`211`). |
| | 15. Mental Model | **Needs Work** | Omits two vital rail truths: `Icomera` captive portal must clear before `AllowedIPs = 0.0.0.0/0`, and `ServerAliveInterval 15` drops at 45s without higher `ServerAliveCountMax` (`162`). |
| | 16. Miller's Law | **Pass** | Bounded `3` bento boxes (`150–154`), `3` table rows (`168`), and `5` nav links (`106–110`). |
| | 17. Peak-End Rule | **Needs Work** | `"Try Travel Pass (£1.99)"` (`211`) hides `£12.49/mo` renewal risk near page end while mobile `#mobileInstallHelperSheet` falls below `<footer>`. |
| | 18. Selective Attention | **Pass** | Exact `Broken pipe` string (`157`) and `#direct-answer` (`142`) draw developer eyes immediately. |
| | 19. Serial Position | **Needs Work** | `107c` `<h1>` (`139`) pushes `"With Persistent WireGuard"` behind long train-operator parentheticals. |
| | 20. Working Memory | **Needs Work** | Commuters must juggle SSH flags (`162`) alongside custom `.conf` `MTU = 1360` and `UDP 443` (`174–180`). |
| | 21. Zeigarnik Effect | **Pass** | `"Check Train Wi-Fi IP →"` (`210`) opens a pre-SSH diagnostic loop. |
| **System (9)** | 22. Doherty Threshold | **Pass** | Single `22.9 KB` static file loads rapidly even over spotty trackside 4G. |
| | 23. Fitts's Law | **Fail** | Mobile `390px` renders `2` targets `<24px` (`tap44: 3` — `#eeat-author-byline` `140` at `22px`, `#direct-answer` link `146` at `18px`), while `768/1440px` show `7 <44px`. |
| | 24. Jakob's Law | **Fail** | Top-left `Free 30s Wi-Fi Scanner` (`106`) hits `/download` instead of `/tools/whats-on-my-wifi`, and footer drops `/terms`. |
| | 25. Occam's Razor | **Needs Work** | Dual bottom banners (`.cta-strip` `182` + `<aside>` `202`) and verbose tier text (`184`) add duplication. |
| | 26. Paradox of Active User | **Needs Work** | Copying `ssh -o TCPKeepAlive=yes -o ServerAliveInterval=15` (`162`) still disconnects inside 45s+ rail tunnels without `ServerAliveCountMax 12`. |
| | 27. Pareto Principle | **Pass** | Focuses on `UDP 443` + `MTU 1360` + `15s` keepalive as the high-leverage rail settings. |
| | 28. Parkinson's Law | **Needs Work** | Verbose `107c` H1 and `122ch` lines slow quick mobile skimming on trains. |
| | 29. Postel's Law | **Needs Work** | `wg show` (`163`) assumes Linux/macOS CLI, failing Windows commuters using SWEEPR's GUI app without a CLI `wg` binary. |
| | 30. Tesler's Law | **Needs Work** | Fails to explain that `MTU 1360` (`174`) is a custom rail `.conf` override beyond standard `1420/1412/1380` presets. |
| **Interaction (4)** | 31. Information Scent | **Fail** | `106` (`/download` disguised as Scanner), `211` (`"Try Travel Pass (£1.99)"` hiding `£12.49/mo`), and held P2-1 `/solutions/hotel-captive-portal-*` (`196`) weaken scent. |
| | 32. Visibility of System Status | **Fail** | Live Chrome (`nav.js:173-199`) paints both `.icon-copy` and `.icon-check` (`39×39px`) together under `161, 172`. |
| | 33. Error Prevention | **Fail** | Fails to warn against the 45s `ServerAliveCountMax` cutoff (`162`) and pre-tunnel `Icomera` captive login requirement (`172`). |
| | 34. Fogg Behavior Model | **Pass** | Strong commuter-dev pain + clear SSH/WireGuard mechanism drive action once CLI/portal ordering is clarified. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle:** Targets niche commuting developers in **Discovery**, yet **Signup/Trial** (`line 211` `"Try Travel Pass (£1.99)"`) risks billing distrust unless `£12.49/mo` renewal is visible right beside the button.
- **4 SaaS Concepts:**
  - *Time to Value:* Fast when importing `.conf` (`172–180`), **but** omitting `ServerAliveCountMax=12` (`162`) causes 45s tunnel drops on long LNER/GWR stretches.
  - *Self-Serve to Support Handoffs:* Footer links `/support` (`229`) and `<aside>` links `/tools/leak-test` (`210`), yet the page needs explicit handoffs for signing into `Icomera`/`Nomad` portals before raising `AllowedIPs = 0.0.0.0/0` (`179`), clarifying `wg show` (`163`) is CLI-only, and linking `/setup/linux-cli-wireguard` (`188`) with rail `MTU 1360` context.
  - *Lifecycle Messaging Alignment:* Clarify that `MTU 1360` (`174`) is a rail-specific `.conf` override outside standard `1420/1412/1380` presets, and replace `"Try Travel Pass (£1.99)"` (`211`) with explicit Month-1 -> `£12.49/mo` copy.
  - *Involuntary Churn Prevention:* `.cta-strip` (`184`) notes `£1.99 month one (£12.49 standard)` and `"14-day money-back warranty"`, **but** `<aside>` (`211`) frames `/order?plan=monthly&offer=intro` as `"Try Travel Pass (£1.99)"` without `£12.49/mo` auto-renewal, `1-click cancellation`, or `0% Year-2 renewal hike` assurances—risking commuter chargebacks if mistaken for a single-journey ticket.
- **Responsiveness (`1440 / 768 / 390`):** Zero X-overflow; `122ch` max SSH prose (`1440px`); `160.6px` wrapped tablet bar (`768px`); unmasked `Icomera` table (`166`); static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony & Compliance:** GA4 `G-7D28EEMNXX` disclosed (`90–96`), `SWEEPR VPN (UK Sole Trader)` accurate (`98, 140, 218`), **footer (`219–233`) lacks `/terms`**; ad-policy clean (`AGENTS.md` Principle 2).
- **CWV / SEO / WCAG 2.2 AA & CI Gate:** Title `58c` (`<=60`), Desc `121c` (`<=160`), `#direct-answer` `48w` (`40–60`), `0` `FAQPage`/`HowTo`; `2` `<24px` mobile links (`140, 146`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: `<meta description>` + `<h1>` + `.lead` (`lines 7, 139, 141`)
- **Before:**
  - `Meta (line 7)`: `"Fix Dropping SSH, Kubernetes & Git Sessions on UK Train Wi-Fi (LNER, GWR, Avanti) (AS-ICOMERA) with persistent WireGuard."` (`121c`)
  - `H1 (line 139)`: `"Fix Dropping SSH, Kubernetes & Git Sessions on UK Train Wi-Fi (LNER, GWR, Avanti) With Persistent WireGuard"` (`107c`)
  - `.lead (line 141)`: `"Onboard train Wi-Fi along LNER, GWR, and Avanti West Coast corridors bridges multiple SIM uplinks through rural blackspots, breaking stateful TCP SSH consoles, Terraform runs, and Kubernetes tunnels every few minutes."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove nested parentheticals in meta (`lines 7, 13, 21`), trim 107c H1 to punchy outcome, and switch `.lead` to direct `"you/your"` dev framing.
  - *Round 2 (Critique — Pillar A, B1, B9):* Retain specific rail networks (`LNER, GWR, Avanti`) and `Icomera` so Swap Test stays ironclad.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `Meta`: `"Stop SSH, Git & kubectl broken-pipe drops on LNER, GWR & Avanti train Wi-Fi (Icomera) using persistent WireGuard over UDP 443."` (`128` chars)
  - `H1`: `"Stop Dropping SSH & Git Sessions on UK Train Wi-Fi"` (`50` chars)
  - `.lead`: `"On LNER, GWR, and Avanti routes, onboard Icomera gateways switch between trackside SIMs every few miles—resetting your public IP and killing stateful SSH, Terraform, and kubectl sessions mid-command."`

### Item 2: `#direct-answer` (`line 144`, `40–60` words)
- **Before (`48` words):** `"Pair ServerAliveInterval 15 in SSH with SWEEPR VPN's alternate UDP 443 endpoint (lon01.wg.sweeprvpn.com, MTU 1360, 15s keepalive) to survive LNER, GWR, and Avanti multi-SIM handovers. Cryptographic peer keys keep terminal, Git, and Kubernetes sockets alive across cellular mast transitions using encrypted 10.64.0.1 DNS on three travel devices."`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add `ServerAliveCountMax 12` (`180s` tunnel blackout tolerance) and clarify `MTU = 1360` is a custom rail `.conf` setting.
  - *Round 2 (Critique — B7, CI Gate 40–60w):* Verify word count stays in `40–60` (`43` words) and retains `UDP 443`, `lon01.wg.sweeprvpn.com`, `10.64.0.1`, `3 devices`.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite (`43` words):** `"Pair SSH ServerAliveInterval 15 with ServerAliveCountMax 12 inside SWEEPR VPN's UDP 443 tunnel (lon01.wg.sweeprvpn.com, custom MTU 1360, 15s keepalive). Cryptographic peer keys keep LNER, GWR, and Avanti terminal, Git, and kubectl sockets alive across SIM swaps with encrypted 10.64.0.1 DNS on three devices."`

### Item 3: `.card` + Diagnostic `<pre>` + Table (`lines 158, 161–163, 168`)
- **Before:**
  - `line 158`: `"...letting SSH and tmux workflows pick up seamlessly the instant trackside 4G returns."`
  - `lines 161–163`: `# Pair ~/.ssh/config ServerAliveInterval 15 with SWEEPR UDP/443 / ssh -o TCPKeepAlive=yes -o ServerAliveInterval=15 prod-bastion / wg show | grep -E "endpoint|latest handshake"`
  - `line 168`: `"Trackside Blackspot Recovery | Forces fresh SSH re-auth | Tunnel re-binds silently in <1s"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove `"seamlessly"` (`158`), fix `ServerAliveCountMax 12` + captive-portal order (`161–163`), and replace unverified `"<1s"` (`168`, `P3-3`).
  - *Round 2 (Critique — Pillar A, B7, Error Prevention):* Explicitly label `wg show` as Linux/macOS CLI (not Windows GUI).
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 158`: `"...allowing SSH and tmux sessions to resume without re-authenticating the instant trackside 4G/5G returns."`
  - `lines 161–163`:
    `# Clear train splash login first, then tolerate 3-min rail tunnels without dropping SSH`
    `ssh -o TCPKeepAlive=yes -o ServerAliveInterval=15 -o ServerAliveCountMax=12 prod-bastion`
    `# Linux/macOS CLI peer check: wg show | grep -E "endpoint|latest handshake"`
  - `line 168`: `"Trackside Blackspot Recovery | Source IP change kills SSH socket | Peer key resumes session once signal returns"`

### Item 4: `.cta-strip` (`line 184`) + `<aside>` CTA (`line 211`)
- **Before:**
  - `line 184`: `"Stay online across commutes starting at £1.99 month one (£12.49 standard), £48.99 semi-annually (35% lower), or £74.99 per year (half price) plus optional +£14.99/yr LAN Radar. Covers 3 work machines with a 14-day money-back warranty."`
  - `line 211`: `"Try Travel Pass (£1.99)"`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Trim `.cta-strip` pricing wall (`B2`) and fix misleading `"Travel Pass (£1.99)"` (`211`, sounds like a non-renewing pass rather than Month 1 of a £12.49/mo plan).
  - *Round 2 (Critique — B7, Pillar E Trust):* Explicitly surface `Month 1 (£12.49/mo after)` on `<aside>` button or description so checkout holds zero billing surprises.
  - *Round 3 (Refine — Critic Approved A-grade):*
- **Final Iterated Rewrite:**
  - `line 184`: `"Keep your commute builds online from £1.99 for Month 1 (renews £12.49/mo) or £74.99/yr (50% off, 0% renewal hike) across 3 laptops. Covered by a 14-day refund guarantee."`
  - `line 211`: `"Start £1.99 Month-1 Trial"` (with `"£12.49/mo after, cancel in 1 click"` in `<aside>` `<p>` at `line 207`)

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: CRM_220_240_IOS_PRELAUNCH]` — `SoftwareApplication.operatingSystem` (`line 25`) includes `iOS` ahead of App Store availability.
- `[TRIBUNAL_CANDIDATE: P3-3_NO_FABRICATION]` — Table (`line 168`) asserts `"Tunnel re-binds silently in <1s"` lacking trackside capture proof.
- `[TRIBUNAL_CANDIDATE: CRM_203_LINK_MESH]` — Related link (`line 196`) points toward held `P2-1 CONSOLIDATE_301` target `/solutions/hotel-captive-portal-wifi-wireguard`.
- `[TRIBUNAL_CANDIDATE: CI_GATE_DIRECT_ANSWER_40_60]` — Updated `#direct-answer` (`43w`, HTML `line 144` / `.md` `line 146`) stays strictly inside `40–60` words.

---

## 9. Actionable Fixes
1. **[P1] Add `ServerAliveCountMax 12` & pre-tunnel `Icomera` splash sequence** (`Effort: Low`, `Impact: High`) — `lines 144, 161–163, 172`: Stops 45-second SSH dropouts in long rail tunnels and documents custom `MTU = 1360`.
2. **[P1] Repair `.sweepr-pre-copy` twin SVGs & static `#mobileInstallHelperSheet`** (`Effort: Low`, `Impact: High`) — `lines 26–82, 235` via `website/nav.js:173-199,652`: Style copy triggers and mobile sheet properly, bumping `nav.js?v=91af9eb5`.
3. **[P1] Correct `"Free 30s Wi-Fi Scanner"` nav route & `"Travel Pass (£1.99)"` renewal text** (`Effort: Low`, `Impact: High`) — `lines 106, 207, 211`: Route `106` to `/tools/whats-on-my-wifi` and pair Month-1 intro with `£12.49/mo` renewal disclosure.
4. **[P1] Enlarge `140`/`146` mobile targets `>=44px`, clamp `122ch` prose, unwrap `768px` bar, & mask table** (`Effort: Low`, `Impact: Med`) — `lines 35, 58, 60, 140, 146, 166`: Cap paragraphs at `68ch` and wrap `166` in `.edge-scroll-mask`.
5. **[P2] Apply Phase 3B rewrites, drop `"seamlessly"` & double parens, swap P2-1 link, & repair footer** (`Effort: Low`, `Impact: Med`) — `lines 7, 13, 21, 25, 139, 141, 158, 168, 184, 196, 219–233`: Replace `196` with `/guides/public-hotel-airport-wifi-security` post-gate, strip `|` (`231`), add `/terms` + `/warrant-canary`, qualify `iOS` (`25`).
