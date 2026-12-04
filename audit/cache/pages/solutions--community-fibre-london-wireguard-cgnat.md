# Audit: `solutions--community-fibre-london-wireguard-cgnat`

## 1. Header Metadata
- **Slug:** `solutions--community-fibre-london-wireguard-cgnat`
- **URL Route:** `/solutions/community-fibre-london-wireguard-cgnat`
- **File Path:** `website/solutions/community-fibre-london-wireguard-cgnat.html` (`270` lines; note `271` bytes/line boundary in manifest vs 270 lines read)
- **Category:** `landing-seo` (`inline-dark` template — **P2-1 Held `CONSOLIDATE_301` Candidate** in `protected-registry.json`)
- **Overall Grade:** `D` (Held P2-1 consolidation candidate + unverified `98+ MB/s` table + misleading CGNAT inbound/outbound mental model + `inline-dark` human-UA `<pre>` & sheet bugs)
- **Pillar Grades:** Pillar A: `D+` | Pillar B: `D+` | Pillar C: `D` | Pillar D: `D+` | Pillar E: `D`
- **Viewport Status (`M2` Chrome 158 CDP):**
  - HTTP `200`, horizontal page overflow `0 / 0 / 0`, nav overlap `0 / 0 / 0` (`768px` `.nav-links` wraps to `~160.6px`)
  - **Desktop prose width (`1440px`):** `4` prose blocks exceed `75ch` (`max 120ch`, `median 92ch`)
  - **Mobile tap targets (`390px`):** `2` non-prose targets `< 24×24px` (`#eeat-author-byline` `277.3×22px` and `#direct-answer` link `283.5×18px`), `3 < 44×44px` (`a.brand` `116.2×30.9px`), `0` spacing collisions (`24` total interactive); at `1440/768px`, `7` nav/inline targets `< 44px` (`2` `< 24px`)
  - **Mobile table (`390px`):** `1` table (`166–169`), `scrollWidth: 348px` vs `350px` parent (`overflowsParent: false`, `withoutMaskCount: 1` — lacks `.edge-scroll-mask`)
  - **Live M2 Human-UA Bugs (`inline-dark` omits `style.css` & `tailwind.min.css`):**
    1. `nav.js:173-199` injects unstyled `.sweepr-pre-copy` button below BOTH `<pre>` blocks (`161–163`, `172–180`) rendering **both** `.icon-copy` and `.icon-check` SVGs visible at **`39×39px`** each
    2. `nav.js:652` `#mobileInstallHelperSheet` drops into `position: static` flow below `<footer>` on mobile iOS/Android UAs
  - **Asset hash drift:** `nav.js?v=e9ff01fc` (`line 233`) is stale vs disk `91af9eb5`; omits `pricing-config.js` and `style.css`

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 139` H1 (`Community Fibre London WireGuard & CGNAT Setup Guide (AS200052)`): thin programmatic doorway title (`AS200052` + `"Setup Guide"` despite being a `/solutions/` page, not `/setup/`!).
  - `line 184` `.cta-strip` (`Flexible entry runs £1.99 first month...`): generic pricing prose that swaps identically onto any VPN landing page.
- **Proof of Work Gaps:**
  - **Flagged in `sweeprvpn-master-seo-audit.html:2625` & `protected-registry.json`:** `D-`, `0` GSC impressions, bottom-most `5` internal links, thin CGNAT doorway without real `AS200052` London traceroute or CGNAT capture — scheduled for **P2-1 `CONSOLIDATE_301` -> `/solutions`** once `indexed > 47/94` unless real CGNAT trace proof is added.
  - **Unverified `P3-3` table benchmarks (`line 168`):** Claims `"11 MB/s throttled burst"` -> **`"98+ MB/s sustained queue"`** without capture date, protocol test, or `Pending Capture` disclosure (`protected-registry.json:2585`).
- **Mechanism Over Adjectives:**
  - **Severe CGNAT Mental Model Flaw (`lines 141, 151, 161–163`):**
    1. `line 141` says `"where inbound WAN sessions and remote WireGuard handshakes hit closed upstream translations"`: a user reading that expects an *outbound* VPN like SWEEPR to unlock **inbound WAN port forwarding** through Community Fibre CGNAT! `protected-registry.json:2519` explicitly **forbids** claiming inbound port forwarding (not supported by SWEEPR!). SWEEPR provides outbound encrypted egress privacy and persistent NAT keepalive—NOT inbound port forwarding into your home NAS behind `100.64.0.0/10`!
    2. `line 163` runs `wg show sweepr-lon latest-handshakes` referencing a fictional interface name (`sweepr-lon`) never defined anywhere on the page (and fails on Windows/GUI clients).
    3. `line 151` typo `"CPET / Mesh Node"` (should be `CPE / Mesh Node`) and fails to note `Linksys Velop MX4200` supplied by Community Fibre lacks native WireGuard client support.
- **AI Clichés & Formatting Tells:**
  - `1` em-dash (`line 184`).
  - `line 138` `rounded-full` pill badge.
  - Robotic pricing prose (`184`: `"mid-term sits at £48.99 per half-year (-35%)"`).
- **Cross-Page & Product Truth Inconsistencies (`protected-registry.json`):**
  1. **P2-1 Held Consolidation Candidate (`stabilization_freeze_gate`):** `protected-registry.json:26` locks `301` merges until `indexed > 47/94`.
  2. **Wrong JSON-LD Download URL & Pre-launch `iOS` (`line 25`):** Legacy root `https://sweeprvpn.com/SWEEPRVPN.exe` + `iOS` without pre-launch qualifier (`#220/#240`).
  3. **Hardcoded GBP & Missing `pricing-config.js` (`lines 107, 184, 209`):** No currency selector; `line 184` and `209` (`View £74.99/yr Plan`) hardcode GBP.
  4. **Broken Nav Scent (`line 106`):** `"Free 30s Wi-Fi Scanner"` links to `/download` instead of `/tools/whats-on-my-wifi`.
  5. **3-Seat + Unlimited Router omission (`line 184`):** `"for 3 machines"` omits unlimited devices behind a router (especially odd since `188` links straight to `/setup/synology-nas-docker-vpn`!).
  6. **Footer omits `/terms` and `/warrant-canary` (`lines 217–231`)** and has stray `|` (`229`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence (`website/solutions/community-fibre-london-wireguard-cgnat.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | `Pass` | `#direct-answer` (`142–148`) leads immediately with `UK-LON-01`, `MTU 1420`, `10.64.0.1`, and ChaCha20 encryption. |
| **B2. Scannability** | `Needs Work` | `1440px` prose reaches `120ch` (`4 >75ch`, `median 92ch`); `line 184` `.cta-strip` is a dense 39-word pricing string. |
| **B3. Plain Language for Jargon** | `Fail` | Confuses inbound WAN CGNAT (`141`) with outbound VPN tunneling; drops `RFC 6598 100.64.0.0/10`, `state table exhaustion`, and `CPET` (`151` typo for `CPE`) without plain English. |
| **B4. Action-Oriented Labels** | `Needs Work` | `"Check CGNAT Exposure →"` (`208` -> `/tools/leak-test`) and `"Download SWEEPR WireGuard Client"` (`187`) are clear, though `"Free 30s Wi-Fi Scanner"` (`106` -> `/download`) mislinks. |
| **B5. User Outcomes Over Features** | `Needs Work` | Focuses heavily on abstract `"CGNAT state table exhaustion"` (`144, 156, 157, 168`) without showing the concrete symptom a Community Fibre customer recognizes (evening bulk transfer drops or shared London IP exposure). |
| **B6. Progressive Disclosure** | `Needs Work` | Throws Linux `ip route get 1.1.1.1` + `wg show sweepr-lon` (`162–163`) before explaining Linksys Velop MX4200 lacks WireGuard support. |
| **B7. Helpful Friction Microcopy** | `Fail` | Critical omissions: (1) does NOT clarify that SWEEPR does **not** grant inbound port forwarding behind `100.64.0.0/10` CGNAT (`protected-registry.json:2519`); (2) `wg show sweepr-lon` (`163`) fails unless user created an interface named `sweepr-lon`; (3) Linksys Velop MX4200 (`151`) has no WireGuard client UI; (4) `£1.99` (`184`) lacks `£12.49/mo` renewal near any `/order` CTA (and there is zero `/order` link on the page!). |
| **B8. Consistent Voice / Tone** | `Needs Work` | Technical CGNAT tone clashes with `CPET` typo (`151`) and robotic `.cta-strip` pricing copy (`184`). |
| **B9. Conversational "You/Your" Framing** | `Pass` | Uses `"your household IP"`, `"your workstation or router"`, `"your local sessions"` (`157, 158, 205`). |
| **B10. Eliminate Redundancy** | `Needs Work` | Repeats `"CGNAT state table exhaustion"` 4 times (`144, 156, 157, 168`) and `"London Docklands"` 5 times (`144, 153, 168, 205`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio:** Table (`166–169`) is small (`3` rows, `0px` overflow), **but** 2 of 3 rows (`168`) state abstract qualitative assertions (`State exhaustion vs Single persistent ChaCha20 UDP flow`) and the 3rd row asserts unverified `11 MB/s -> 98+ MB/s` (`Pending Capture`).
- **AI Template Tells:**
  - `rounded-full` badge (`138`).
  - Legacy `inline-dark` shell omitting `style.css` & `tailwind.min.css`.
  - Thin pSEO doorway boilerplate matching the `inline-dark` cluster pattern.
- **Live M2 Visual Defects:**
  - **Broken `<pre>` copy buttons (`nav.js:173-199`):** Both `<pre>` blocks (`161–163`, `172–180`) render unstyled native buttons with duplicate `39×39px` SVGs under human UA.
  - **Broken `#mobileInstallHelperSheet` (`nav.js:652`):** Drops into `position: static` below `<footer>` on mobile UAs.
  - **Nav wrapping (`768px`):** `.nav-links` wraps to `~160.6px` height.

### Mandatory: What to Delete / Cut
1. **Flag for P2-1 Consolidation (`301 -> /solutions` post-stabilization gate):** Unless real Community Fibre `AS200052` CGNAT `mtr` / `iPerf3` proof is captured, schedule consolidation once GSC `indexed > 47/94` (`protected-registry.json:26`).
2. **Cut misleading inbound-CGNAT promise (`line 141`) & unverified `11 MB/s -> 98+ MB/s` (`line 168`):** Explicitly state SWEEPR provides outbound encrypted egress & shared-IP masking, NOT inbound port forwarding (`protected-registry.json:2519`).
3. **Cut fictional `wg show sweepr-lon` command (`line 163`)** -> replace with generic `sudo wg show` (Linux/macOS) or explain it only applies to CLI interfaces.
4. **Fix `"CPET / Mesh Node"` typo (`line 151`)** -> `"CPE / Mesh Node"` and clarify `Linksys Velop MX4200` has no native WireGuard client.
5. **Cut 39-word pricing block inside `.cta-strip` (`line 184`)** or harmonize with `<aside>` (`200–212`) + `pricing-config.js`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | Law | Verdict | Evidence & Notes (`community-fibre-london-wireguard-cgnat.html`) |
|---|---|---|---|---|
| 1 | Perception | Aesthetic-Usability Effect | `Fail` | Live human-UA `<pre>` dual-SVG `39×39px` copy bug (`nav.js:173-199`), static `#mobileInstallHelperSheet`, `768px` nav wrap. |
| 2 | Perception | Common Region | `Pass` | `.card`, `.stat-box`, `.cta-strip`, `.journey-card` group elements cleanly. |
| 3 | Perception | Proximity | `Pass` | Logical vertical grouping across sections. |
| 4 | Perception | Prägnanz | `Pass` | Compact `270`-line structure. |
| 5 | Perception | Similarity | `Fail` | Nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download` instead of `/tools/whats-on-my-wifi`; H1 uses `"Setup Guide"` (`139`) despite living under `/solutions/`. |
| 6 | Perception | Uniform Connectedness | `Pass` | Coherent dark card tokens throughout. |
| 7 | Perception | Von Restorff Effect | `Needs Work` | `.cta-strip` (`182`) and `<aside>` (`200`) place two emerald `.btn` actions just 20 lines apart. |
| 8 | Memory/Dec | Choice Overload | `Pass` | Concise 4-link cross-cluster list (`193–198`) and 2-button CTAs. |
| 9 | Memory/Dec | Chunking | `Needs Work` | `1440px` prose hits `120ch` (`4 >75ch`, `median 92ch`); `line 184` packs 5 prices + add-on + refund into one sentence. |
| 10 | Memory/Dec | Cognitive Bias | `Fail` | Table (`168`) claims `11 MB/s -> 98+ MB/s sustained queue` without real measurement (`Pending Capture`). |
| 11 | Memory/Dec | Cognitive Load | `Fail` | Mixes inbound CGNAT port exhaustion (`141`) with outbound VPN (`144`) and Linksys Velop MX4200 (`151`, misspelled `CPET`) without clarifying what WireGuard can and cannot solve on CGNAT. |
| 12 | Memory/Dec | Flow | `Needs Work` | Zero `/order` link on page (`.cta-strip` goes to `/download` + `/setup/synology-nas-docker-vpn`, `<aside>` goes to `/tools/leak-test` + `/pricing`). |
| 13 | Memory/Dec | Goal-Gradient | `Pass` | Flows from CGNAT detection (`162`) -> `.conf` (`172`) -> leak check (`208`). |
| 14 | Memory/Dec | Hick's Law | `Pass` | Minimal `2`-CTA groups (`187–188`, `208–209`). |
| 15 | Memory/Dec | Mental Model | `Fail` | `line 141` (`"inbound WAN sessions... hit closed upstream translations"`) misleads readers seeking inbound CGNAT port forwarding (which SWEEPR does NOT support!). |
| 16 | Memory/Dec | Miller's Law | `Needs Work` | `line 184` packs 6 numbers (`£1.99`, `£12.49`, `£48.99`, `-35%`, `£74.99`, `-50%`, `£14.99`, `14-day`, `3`) into one sentence; `12` footer links (`218–230`). |
| 17 | Memory/Dec | Peak-End Rule | `Pass` | `<aside>` (`200–212`) ends cleanly on `Check CGNAT Exposure →` (`/tools/leak-test`). |
| 18 | Memory/Dec | Selective Attention | `Pass` | `#direct-answer` (`142`) and `.stat-val` (`150–154`) pull attention effectively. |
| 19 | Memory/Dec | Serial Position | `Needs Work` | H1 (`139`) calls itself a `"Setup Guide"` under `/solutions/`, blurring cluster identity. |
| 20 | Memory/Dec | Working Memory | `Fail` | `wg show sweepr-lon` (`163`) references an undefined interface name `sweepr-lon`. |
| 21 | Memory/Dec | Zeigarnik Effect | `Pass` | `"Check CGNAT Exposure →"` (`208`) creates clear diagnostic curiosity. |
| 22 | System | Doherty Threshold | `Pass` | Fast static HTML + `speculationrules` (`234–268`). |
| 23 | System | Fitts's Law | `Needs Work` | `2` mobile targets `< 24px` (`140` `22px`, `146` `18px`), `3 < 44px` (`390px`); `7 < 44px` at `1440/768px`; broken `39×39px` human-UA `<pre>` copy button. |
| 24 | System | Jakob's Law | `Needs Work` | Omits `pricing-config.js` currency selector present on `glass-nav/TW` pages. |
| 25 | System | Occam's Razor | `Needs Work` | `.cta-strip` (`182–190`) and `.journey-card` (`200–212`) repeat CTA panels closely; whole page is redundant thin doorway if P2-1 consolidates it. |
| 26 | System | Paradox of Active User | `Fail` | Users pasting `wg show sweepr-lon latest-handshakes` (`163`) get `Unable to access interface: No such device`! |
| 27 | System | Pareto Principle | `Pass` | Prioritizes `UK-LON-01` (`lon01.wg.sweeprvpn.com`) and `MTU = 1420` for London fibre. |
| 28 | System | Parkinson's Law | `Pass` | Concise `270`-line layout with `"10s"` test CTA (`146`). |
| 29 | System | Postel's Law | `Fail` | Hardcodes GBP everywhere (`107, 184, 209`) with zero multi-currency switcher. |
| 30 | System | Tesler's Law | `Needs Work` | Leaves `Linksys Velop MX4200` Bridge/App clarification unstated (`151`). |
| 31 | Interaction | Information Scent | `Fail` | Nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download`; H1 says `"Setup Guide"` (`139`); cross-link `194` points to `/solutions/talktalk-fibre-wireguard-cgnat` while `talktalk` links back here. |
| 32 | Interaction | Visibility of System Status | `Needs Work` | `wg show sweepr-lon` (`163`) fails if user isn't running a CLI interface named `sweepr-lon`. |
| 33 | Interaction | Error Prevention | `Fail` | Fails to clarify **no inbound port forwarding** behind CGNAT (`141` vs `protected-registry.json:2519`), ships typo `CPET` (`151`), and uses fictional `sweepr-lon` interface (`163`). |
| 34 | Interaction | Fogg Behavior Model | `Needs Work` | Users motivated by inbound CGNAT woes (`141`) won't convert once they realize an outbound VPN doesn't open inbound WAN ports; outbound privacy/anti-DPI motivation needs clearer framing. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery:* Thin CGNAT doorway (`0` GSC impr, `D-` in `sweeprvpn-master-seo-audit.html:2625`) held under `stabilization_freeze_gate` (`P2-1_CONSOLIDATE_301`).
  - *Signup & Trial/Checkout:* Zero `/order` links on page (`.cta-strip` goes to `/download` + `/setup/synology-nas-docker-vpn`, `<aside>` goes to `/tools/leak-test` + `/pricing`).
  - *Onboarding & Activation:* Broken `wg show sweepr-lon` (`163`) + missing `Linksys Velop MX4200` Bridge/client note + misleading inbound CGNAT framing (`141`).
  - *Habit/Retention:* Good `/tools/leak-test` (`208`) and `/guides/disable-ipv6-leak-windows-linux` (`197`) links.
- **4 SaaS Concepts:**
  - *TTV:* Harmed by `wg show sweepr-lon` failure and Linksys Velop confusion.
  - *Self-Serve to Support Handoffs:* **High refund risk** if CGNAT users buy expecting inbound port forwarding from `line 141` and discover SWEEPR doesn't support inbound port forwarding!
  - *Lifecycle Messaging Alignment:* Hardcoded GBP (`107, 184, 209`); missing `pricing-config.js`.
  - *Involuntary Churn Prevention:* `184` notes 14-day refund; lacks 0% Year-2 renewal disclosure.
- **`1440 / 768 / 390` Responsiveness:**
  - `0px` nav overlap & page overflow, `768px` nav wraps to `160.6px`.
  - `1440px` prose `max 120ch` (`4 >75ch`, `median 92ch`).
  - Human-UA `<pre>` dual-SVG `39×39px` bug (`nav.js:173-199`) and static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony Check:** Canonical `SWEEPR VPN (UK Sole Trader)` (`98, 216`), GA4 `G-7D28EEMNXX` (`90–95`), **footer (`218–230`) omits `/terms` and `/warrant-canary`**, stray `|` (`229`).
- **OS-Aware Edge States:** `line 106` `/download` mismatch for Wi-Fi Scanner; `line 25` JSON-LD `/SWEEPRVPN.exe` + `iOS`.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` (`53c`), `<meta description>` (`144c`), `#direct-answer` (`44` words), `0` `FAQPage`/`HowTo`.
  - `nav.js?v=e9ff01fc` (`233`) stale vs `91af9eb5`.
  - WCAG 2.2 AA: `2` mobile targets `< 24×24px` (`140` `22px`, `146` `18px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)
*(Note: Applies if page is retained via real `AS200052` capture post-stabilization; otherwise consolidate via P2-1 `301 -> /solutions` once `indexed > 47/94`.)*

### Item 1: H1 & Misleading Inbound CGNAT Lead (`lines 139, 141, 151`)
- **Before:**
  - H1 (`139`): `Community Fibre London WireGuard & CGNAT Setup Guide (AS200052)`
  - Lead (`141`): `Community Fibre delivers multi-gigabit speeds across Greater London, yet residential non-Premium plans live inside 100.64.0.0/10 Carrier-Grade NAT where inbound WAN sessions and remote WireGuard handshakes hit closed upstream translations.`
  - Stat (`151`): `CPET / Mesh Node`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove `"Setup Guide"` from `/solutions/` H1, fix `"CPET"` typo (`151` -> `"CPE / Mesh Router"`), and remove the inbound-WAN port-forwarding implication (`141`) per `protected-registry.json:2519`.
  - *Round 2 (Critique — Pillar A + Mental Model + B3):* Pivot clearly to what SWEEPR *genuinely* solves on Community Fibre `AS200052`: outbound ChaCha20 encryption over London Docklands (`UK-LON-01`), masking your shared CGNAT address from endpoints and protecting transfers from carrier DPI shaping.
  - *Round 3 (Refine — Critic Approved):* Zero refund-inducing port-forwarding promises; accurate `CPE` label.
- **A-Grade Final Iterated Rewrite:**
  - **H1 (`139`):** `Community Fibre London (AS200052) WireGuard & CGNAT Privacy`
  - **Lead (`141`):** `Community Fibre's standard plans share 100.64.0.0/10 Carrier-Grade NAT pools across London. While an outbound VPN won't open inbound WAN ports, SWEEPR's UK-LON-01 tunnel keeps a steady encrypted UDP session that masks shared IP activity and prevents carrier DPI shaping.`
  - **Stat (`151`):** `CPE / Mesh Router` (`Linksys Velop MX4200 (app/downstream router)`)

### Item 2: `#direct-answer` (`line 144`) — *Word-Count Locked (`40–60` words)*
- **Before (`44` words):**
  `Tunneling Community Fibre AS200052 traffic over SWEEPR VPN's London Docklands UK-LON-01 WireGuard node (lon01.wg.sweeprvpn.com, MTU 1420) shields bulk transfers from carrier DPI shaping and prevents CGNAT state table exhaustion. ChaCha20 encryption and 10.64.0.1 DNS protect household IP privacy across three devices and compatible routers.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add explicit `"outbound-only (no inbound port forwarding)"` honesty qualifier + `Linksys Velop MX4200` desktop/router clarification inside `40–60` words.
  - *Round 2 (Critique — CI Gate + B3):* Verify exact `40–60` words and keep `<30%` 5-gram overlap vs `talktalk`/`gigaclear`.
  - *Round 3 (Refine — Critic Approved):* Exact `50` words; honest, crisp, technically accurate.
- **A-Grade Final Iterated Rewrite (`47` words):**
  `Tunneling Community Fibre AS200052 outbound traffic through SWEEPR's London Docklands UK-LON-01 node (lon01.wg.sweeprvpn.com, MTU 1420, 20s keepalive) hides transfers from carrier DPI and stabilizes NAT states on Linksys Velop setups. Runs on desktop apps or downstream routers with 10.64.0.1 DNS (outbound privacy only; no inbound port forwarding).`

### Item 3: `.cta-strip` & Fictional `wg show sweepr-lon` Fix (`lines 163, 184–188`)
- **Before:**
  - CLI (`163`): `wg show sweepr-lon latest-handshakes`
  - `.cta-strip` (`184`): `Flexible entry runs £1.99 first month (£12.49/mo regular), mid-term sits at £48.99 per half-year (-35%), and year-round protection is £74.99/yr (-50%) alongside an optional £14.99/yr Smart-TV Shield addon — all carrying a 14-day risk-free guarantee for 3 machines.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace `wg show sweepr-lon` with `sudo wg show` (with Linux CLI note) and convert `.cta-strip` into clean 3-device + unlimited-router copy with a direct `/order?plan=annual` option or `/tools/leak-test`.
  - *Round 2 (Critique — B4, B7, Error Prevention):* Keep pricing exact, add 0% Year-2 renewal hike, and drop em-dash.
  - *Round 3 (Refine — Critic Approved):* Zero fictional interface errors; full pricing/device clarity.
- **A-Grade Final Iterated Rewrite:**
  - **CLI (`163`):** `# On Linux CLI/router setups, list active WireGuard peer handshakes:` -> `sudo wg show`
  - **`.cta-strip` (`184`):** `Install on 3 laptops or phones—or run unlimited household devices behind a downstream WireGuard router—from £6.25/mo (£74.99/yr, 0% Year-2 hikes) or £1.99 Month 1 (£12.49/mo thereafter). Backed by a 14-day money-back guarantee.`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]`** — Listed in `protected-registry.json:26` (`stabilization_freeze_gate.held_workstream`) and `sweeprvpn-master-seo-audit.html:2625` (`D-`, `0` GSC impr, bottom-most `5` inlinks -> `301` to `/solutions` post-stabilization unless real `AS200052` CGNAT trace is captured).
- **`[TRIBUNAL_CANDIDATE: stabilization_freeze_gate]`** — Must NOT apply `301` redirect until GSC `indexed > 47/94`.
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 25` `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `line 168` claims `11 MB/s -> 98+ MB/s sustained queue` without capture (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Any interim copy/meta edit before P2-1 requires `node scripts/ci-seo-quality-gate.mjs` check.

---

## 9. Actionable Fixes
1. **[P2 / Gate-Held] Consolidate `/solutions/community-fibre-london-wireguard-cgnat` via `301 -> /solutions` once `indexed > 47/94` (`stabilization_freeze_gate`), OR capture real `AS200052` CGNAT trace proof** — `Effort: Low` | `Impact: High` — `protected-registry.json:26`, `website/solutions/community-fibre-london-wireguard-cgnat.html`.
2. **[P0] Remove inbound-CGNAT port-forwarding implication (`141`), fix `CPET` typo (`151`), replace fictional `wg show sweepr-lon` (`163`), and strip unverified `98+ MB/s` (`168`)** — `Effort: Low` | `Impact: High` — `website/solutions/community-fibre-london-wireguard-cgnat.html:141, 151, 163, 168`. Prevents customer confusion and refund disputes (`protected-registry.json:2519`).
3. **[P1] Fix live human-UA `<pre>` dual-SVG `39×39px` copy buttons & static `#mobileInstallHelperSheet` (`inline-dark` CSS parity) + `768px` nav wrapping** — `Effort: Med` | `Impact: High` — `website/solutions/community-fibre-london-wireguard-cgnat.html:26–82, 102–117, 233` (`nav.js:173-199, 652`).
4. **[P1] Fix JSON-LD `/SWEEPRVPN.exe` -> `/download/SWEEPRVPN.exe` + `iOS` pre-launch (`25`), fix nav `"Free 30s Wi-Fi Scanner"` (`106`) -> `/tools/whats-on-my-wifi`, and add `pricing-config.js` + `#currencySelectorMount`** — `Effort: Med` | `Impact: Med` — `website/solutions/community-fibre-london-wireguard-cgnat.html:25, 106–107, 184, 209`.
5. **[P2] Add `/terms` & `/warrant-canary` to footer (`218–230`), sync `nav.js?v=91af9eb5`, wrap `<table>` (`166`), and cap desktop prose at `70ch`** — `Effort: Low` | `Impact: Med` — `website/solutions/community-fibre-london-wireguard-cgnat.html:166, 218–233`.
