# Audit: `setup--synology-nas-docker-vpn`

## 1. Header Metadata
- **Slug:** `setup--synology-nas-docker-vpn`
- **URL Route:** `/setup/synology-nas-docker-vpn`
- **File Path:** `website/setup/synology-nas-docker-vpn.html` (`451` lines)
- **Category:** `landing-seo` (`glass-nav/TW` light template)
- **Overall Grade:** `D+`
- **Pillar Grades:** Pillar A: `C-` | Pillar B: `D+` | Pillar C: `D` | Pillar D: `D+` | Pillar E: `D+`
- **Viewport Status (`M2` Chrome 158 CDP):**
  - HTTP `200`, horizontal page overflow `0 / 0 / 0` (`1440 / 768 / 390`)
  - **Fixed `.glass-nav` overlap (`style.css:119`):** Clips `<article>` by **`9px` at `1440px`**, **`13px` at `768px`**, **`29px` at `390px`**
  - **Desktop prose width (`1440px`):** `12 / 17` blocks exceed `75ch` (`max 114ch`, `median 89ch`)
  - **Mobile tap targets (`390px`):** `11` non-prose targets `< 24×24px` (WCAG 2.2), `13 < 44×44px` (Fitts), `0` spacing collisions (`31` total interactive)
  - **Mobile tables (`390px`):** `0` tables on page
  - **Contrast (`M2`):** `realFailureCount: 0`
  - **Asset hash drift:** `tailwind.min.css?v=fbbf784c` matches disk; `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`) are stale

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 186` H1 (`WireGuard Synology NAS, Gluetun Docker & Router Setup (DSM 7.2)`): clear keyword scope, though fails Swap Test until paired with SWEEPR's static keypair differentiator (unlike rotating-token NordLynx/Surfshark). Notice that differentiator is buried at the very bottom inside `#enriched-install-nordvpn-on-synology-nas` (`lines 365–368`)!
  - `lines 311–325` Dark banner (`Isolate Homelab Containers Behind a Zero-Leak Gluetun Kill-Switch`): `"Standard WireGuard variables—zero proprietary token scripts"` passes the Swap Test well against NordVPN/PIA, though `"Download Desktop Scanner"` (`line 318`) immediately breaks homelab credibility.
- **Proof of Work Gaps:**
  - Zero DSM 7.2 Container Manager / Task Scheduler screenshots, zero real `docker logs gluetun` startup output showing `10.64.0.1` DNS & `95.179.181.53` handshake, and zero speed/throughput metrics (not even a table!).
  - **Internal Time Conflict:** `<meta description>` (`lines 8, 21, 29`) and badge (`line 183`) promise **`90 Seconds`** (`90-second`), whereas `#direct-answer` (`line 195`) says **`3 minutes`**.
  - **Internal Technical Contradiction (`line 203` vs `lines 246–257`):** `.sweepr-geo-specs` (`line 203`) explicitly states `"Sets DNS_ADDRESS=10.64.0.1 and PersistentKeepalive=25"`, **yet** the `docker-compose.yml` (`lines 246–257`) completely omits `WIREGUARD_PERSISTENT_KEEPALIVE_INTERVAL=25s`!
- **Mechanism Over Adjectives:** Good Synology-specific mechanics (`mknod /dev/net/tun c 10 200`, `FIREWALL_VPN_INPUT_PORTS=8080`, `FIREWALL_OUTBOUND_SUBNETS=192.168.1.0/24`, `network_mode: "service:gluetun"`, SRM 1.3 `RT6600ax` / `WRX560` Policy Route). **However:**
  - **Critical Copy-Paste Trap (`lines 232–264`):** Merges DSM Task Scheduler shell script (`lines 232–235`) AND `docker-compose.yml` (`lines 237–264`) inside a **single `<pre>` block**! Clicking the auto-injected `Copy` button (`nav.js:173-199`) copies bash commands into YAML (breaking Container Manager YAML validation) or YAML into DSM Task Scheduler!
  - `line 251` hardcodes Amsterdam `95.179.181.53` (`NL-AMS-01`) while `line 288` mentions Amsterdam or Stockholm (`SE-STO-01`) without noting the `/dashboard` key/endpoint selector.
- **AI Clichés & Formatting Tells:**
  - `5` em-dashes (`lines 33, 209, 267, 307, 314`).
  - `line 182–184` `rounded-full` pill badge (`2026 WireGuard Setup Guide • 90 Seconds`).
  - **THREE bolted-on `#enriched-*` sections (`lines 365–376`):** `#enriched-install-nordvpn-on-synology-nas` (dark `rgba(15,23,42,0.88)`), `#enriched-synology-vpn-server-setup` (emerald `bg-emerald-50`), `#enriched-synology-nas-wireguard-vpn` (dark `rgba(15,23,42,0.88)`), alternating dark -> light -> dark -> light before `<aside>` (`378`).
- **Cross-Page & Product Truth Inconsistencies (`protected-registry.json`):**
  1. **Pre-launch `iOS` JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`#220/#240`).
  2. **OS-Mismatched Primary CTAs (`lines 212–215, 317–320`):** `"Download Desktop Scanner"` -> `/download` on a headless Synology NAS Docker guide!
  3. **`<aside>` `/order` link (`line 389`):** Missing `rel="nofollow"` (unlike `lines 216, 321`).
  4. **3-Seat + Unlimited Router Rule (`lines 217, 314`):** `line 217` says `"NAS + 2 Workstation Peers"` (accurate for 3 seats) and `line 314` says `"covering 3 peers"`, while Option B (`line 280` Synology Router SRM 1.3) omits mentioning that a router consumes 1 peer slot for unlimited LAN devices.
  5. **Footer omits `/warrant-canary` (`lines 401–409`)** and `<html lang="en">` (`line 2`) mismatches `og:locale="en_GB"` (`line 18`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence (`website/setup/synology-nas-docker-vpn.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | `Pass` | `#direct-answer` (`193–199`) summarizes `/dev/net/tun` boot task, `FIREWALL_VPN_INPUT_PORTS`, and `network_mode: service:gluetun`. |
| **B2. Scannability** | `Fail` | `12/17` prose blocks exceed `75ch` (`max 114ch`, `median 89ch`); single `<pre>` (`232–264`) fuses two unrelated files (bash + YAML); three tacked-on `#enriched-*` blocks (`365–376`) after Related Guides destroy reading flow. |
| **B3. Plain Language for Jargon** | `Needs Work` | Drops `PUID` (`202` — note `PUID` isn't even used in `docker-compose.yml`!), `namespace` (`209, 286`), `mknod c 10 200` (`234`), and `FIREWALL_OUTBOUND_SUBNETS` (`257`) with dense inline code instead of plain cause-effect summaries. |
| **B4. Action-Oriented Labels** | `Fail` | `"Download Desktop Scanner"` (`213, 318`) misleads NAS admins; `<aside>` (`389`) `"Get Gluetun-Ready Key →"` is the right label, buried at line 389! |
| **B5. User Outcomes Over Features** | `Pass` | `lines 207–210` clearly frames the real user pain: keeping QuickConnect and Plex on your LAN IP while isolating specific Docker microservices. |
| **B6. Progressive Disclosure** | `Needs Work` | Splits essential Docker operational guidance (`PPPoE MTU=1412` at `369–372` and `healthcheck` at `373–376`) *below* the 8-card Related Guides grid (`327–363`) instead of inside Sections 1–3. |
| **B7. Helpful Friction Microcopy** | `Fail` | Severe friction omissions: (1) fused bash + YAML `<pre>` (`232–264`) creates guaranteed copy-paste failure; (2) missing `WIREGUARD_PERSISTENT_KEEPALIVE_INTERVAL=25s` env var despite line `203` claiming it; (3) `<WIREGUARD_PUBLIC_KEY>` / `<NAS_CLIENT_PRIVATE_KEY>` (`249–250`) lacks `/dashboard` extraction instructions until line `386`; (4) zero `14-day refund` or `£12.49/mo` intro renewal disclosure near `/order` CTAs (`216, 291, 321, 389`). |
| **B8. Consistent Voice / Tone** | `Needs Work` | Sharp homelab engineering voice broken by mismatched `"Download Desktop Scanner"` CTAs (`213, 318`) and 3 patchwork `#enriched-*` sections (`365–376`). |
| **B9. Conversational "You/Your" Framing** | `Pass` | Consistently uses `"your Synology NAS"`, `"your DiskStation"`, `"your home LAN CIDR"` (`190, 209, 303`). |
| **B10. Eliminate Redundancy** | `Fail` | Repeats `90 Seconds` vs `3 minutes` (`183` vs `195`), has 3 conversion boxes (`206, 311, 378`), and bolts on 3 `#enriched-*` blocks (`365–376`) that overlap Section 1 (`PPPoE MTU`, `Gluetun`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio:** Poor below line `310` — the 3 `#enriched-*` sections (`365–376`) add dark-slate / emerald / dark-slate patchwork noise after the 8-card Related Guides grid (`327–363`). Also `line 202` `<dt>` mentions `Non-Root PUID` even though `PUID` does not appear anywhere in `docker-compose.yml` (`238–264`)!
- **AI Template Tells:**
  - `rounded-full` pill badge (`182–184`).
  - `bg-gradient-to-r from-gray-900 to-gray-800` dark banner (`311–325`).
  - **Three bolted-on `#enriched-*` cards (`365–376`)** creating a striped dark/emerald/dark/emerald stack (`365, 369, 373, 378`).
- **Live M2 Visual Defects:**
  - `9px / 13px / 29px` fixed `.glass-nav` overlap (`style.css:119`).
  - `12/17` prose blocks exceed `75ch` at `1440px` (`max 114ch`, `median 89ch`).
  - `11` non-prose tap targets `< 24px` at `390px`.

### Mandatory: What to Delete / Cut
1. **Delete all THREE bolted-on `#enriched-*` sections (`lines 365–376`):**
   - Fold the `Native Gluetun Keys vs. Proprietary NordLynx Token Scripts` point (1 sentence) into the snapshot card (`209`).
   - Fold `WIREGUARD_MTU=1412` for PPPoE into a 1-line note under `docker-compose.yml` (`267`).
   - Fold `/gluetun-entrypoint healthcheck` into Section 3 (`288`).
2. **Split the fused `<pre>` block (`lines 232–264`):** Separate the DSM Task Scheduler bash script (`232–235`) from `docker-compose.yml` (`237–264`) so one-click Copy never corrupts YAML or shell execution.
3. **Delete dark gradient banner (`lines 311–325`):** Redundant with snapshot (`206–223`) and `<aside>` (`378–393`).
4. **Cut `"Download Desktop Scanner"` CTAs (`lines 212–215, 317–320`):** Replace with `"Get Gluetun-Ready Key →"` (`/order?plan=annual`).
5. **Cut phantom `Non-Root PUID` mention (`line 202`)** or actually add `PUID=1026` / `PGID=100` to `archiver` (`260–264`); cut `4` of the `8` Related Guide cards (`330–361`), keeping 4 directly relevant NAS/Docker/router guides (`linux-cli-wireguard`, `pfsense-opnsense-router`, `gl-inet-travel-router`, `tools/whats-on-my-wifi`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | Law | Verdict | Evidence & Notes (`synology-nas-docker-vpn.html`) |
|---|---|---|---|---|
| 1 | Perception | Aesthetic-Usability Effect | `Fail` | 3 striped `#enriched-*` sections (`365–376`) + `.glass-nav` `9/13/29px` overlap severely degrade visual craft. |
| 2 | Perception | Common Region | `Pass` | `#direct-answer` (`193`), Option A/B grid (`273–282`), and `<aside>` (`378`) separate content clearly. |
| 3 | Perception | Proximity | `Fail` | `line 232–264` fuses two different environments (DSM Task Scheduler root bash + `docker-compose.yml`) in one `<pre>`, while `PPPoE MTU=1412` (`371`) sits 110 lines away. |
| 4 | Perception | Prägnanz | `Fail` | Alternating dark/emerald/dark/emerald cards (`311, 327, 365, 369, 373, 378`) break layout simplicity. |
| 5 | Perception | Similarity | `Fail` | Secondary CTAs use 3 conflicting styles (`216`, `321`, `390`) plus inconsistent `#enriched-*` dark vs emerald cards (`365` vs `369`). |
| 6 | Perception | Uniform Connectedness | `Pass` | Numbered `1. -> 2. -> 3.` sections and two-column Option A/B comparison (`271–283`) connect cleanly. |
| 7 | Perception | Von Restorff Effect | `Needs Work` | Competing dark banner (`311`), 2 dark `#enriched` cards (`365, 373`), emerald `#enriched` (`369`), and emerald `<aside>` (`378`) eliminate any single focal CTA. |
| 8 | Memory/Dec | Choice Overload | `Needs Work` | 8 related cards (`330–361`) + 3 conversion boxes (`206, 311, 378`) + 3 `#enriched` cards create high visual clutter. |
| 9 | Memory/Dec | Chunking | `Fail` | `12/17` prose blocks `>75ch` (`max 114ch`); `lines 232–264` unchunked bash+YAML `<pre>`; missing comparison table. |
| 10 | Memory/Dec | Cognitive Bias | `Pass` | Honest about zero fabricated throughput claims and clearly contrasts static `.conf` vs proprietary token scripts (`367`). |
| 11 | Memory/Dec | Cognitive Load | `Fail` | Fused `<pre>` (`232–264`), `90 Seconds` (`183`) vs `3 minutes` (`195`) conflict, and missing `WIREGUARD_PERSISTENT_KEEPALIVE_INTERVAL` (`203` vs `246`) spike troubleshooting load. |
| 12 | Memory/Dec | Flow | `Fail` | Top CTA (`213`) sends a Synology Docker user to `/download` (Windows/macOS app picker) instead of `/order` / `/dashboard` key export. |
| 13 | Memory/Dec | Goal-Gradient | `Pass` | `1. Boot -> 2. DSM vs SRM -> 3. Verify` shows clear step progression. |
| 14 | Memory/Dec | Hick's Law | `Needs Work` | 3 actions in snapshot (`212–221`), 2 in banner (`317–323`), 2 in `<aside>` (`389–390`), 8 related links (`330–361`). |
| 15 | Memory/Dec | Mental Model | `Needs Work` | `90 Seconds` (`183`) vs `3 minutes` (`195`) and `Non-Root PUID` (`202`, unused in YAML) erode technical precision. |
| 16 | Memory/Dec | Miller's Law | `Needs Work` | `8` related cards (`330–361`) and `9` footer links (`402–410`); `11`-var Gluetun env block (`247–257`) could be grouped (Auth / Tunnel / Firewall). |
| 17 | Memory/Dec | Peak-End Rule | `Fail` | Bottom of article devolves into 3 tacked-on `#enriched-*` SEO patches (`365–376`) before `<aside>` (`378`). |
| 18 | Memory/Dec | Selective Attention | `Needs Work` | Good `#direct-answer` (`193`), but attention scatters across 3 `#enriched-*` blocks (`365–376`). |
| 19 | Memory/Dec | Serial Position | `Needs Work` | Top CTA (`213` `"Download Desktop Scanner"`) and bottom `<aside>` (`389` missing `rel="nofollow"`) mismatch intent/hygiene. |
| 20 | Memory/Dec | Working Memory | `Fail` | `<SWEEPR_AMS01_PUBKEY>` and `<NAS_CLIENT_PRIVATE_KEY>` (`249–250`) aren't linked to `/dashboard` key export until line `386` at the bottom! |
| 21 | Memory/Dec | Zeigarnik Effect | `Pass` | Clear `docker exec archiver wget -qO- https://ifconfig.me` (`288`) verification loop. |
| 22 | System | Doherty Threshold | `Pass` | Static HTML + `speculationrules` (`415–449`). |
| 23 | System | Fitts's Law | `Fail` | `11` non-prose targets `< 24×24px` and `13 < 44×44px` at `390px` (`188` `244×16px`, `197` `299.1×32px`? actually `189.2×16px` at `220`, footer `20px` high). |
| 24 | System | Jakob's Law | `Pass` | Standard top nav, `#direct-answer`, numbered steps, FAQ, and footer. |
| 25 | System | Occam's Razor | `Fail` | Dark banner (`311–325`) + 3 `#enriched-*` blocks (`365–376`) add massive unnecessary markup. |
| 26 | System | Paradox of Active User | `Fail` | A user copying the `<pre>` block (`232–264`) directly into Container Manager will copy `# 1) DSM Task Scheduler` bash lines into `docker-compose.yml` and fail immediately! |
| 27 | System | Pareto Principle | `Pass` | Prioritizes Docker Gluetun (`226–268`) as the 80% DSM 7.2 path while offering SRM 1.3 (`279–281`) cleanly alongside. |
| 28 | System | Parkinson's Law | `Needs Work` | Conflicting `90 Seconds` (`8, 183`) vs `3 minutes` (`195`) time estimates. |
| 29 | System | Postel's Law | `Pass` | Uses `data-price` spans across all price mentions (`209, 217, 291, 314`), preserving multi-currency accuracy. |
| 30 | System | Tesler's Law | `Needs Work` | Forces users to manually map `95.179.181.53`, strip missing `Keepalive`, and translate `PUID` (`202`) themselves. |
| 31 | Interaction | Information Scent | `Fail` | `"Download Desktop Scanner"` (`213, 318`) contradicts Synology NAS Docker provisioning; `<aside>` (`389`) has the right CTA (`"Get Gluetun-Ready Key →"`) but sits at the very bottom. |
| 32 | Interaction | Visibility of System Status | `Pass` | Provides `docker exec ... ifconfig.me` (`288`) + `/tools/leak-test` (`197, 288, 390`) + healthcheck mention (`375`). |
| 33 | Interaction | Error Prevention | `Fail` | Fused bash+YAML `<pre>` (`232–264`), omitted `WIREGUARD_PERSISTENT_KEEPALIVE_INTERVAL=25s` (`246–257`), and missing `14-day refund` / `£12.49/mo` renewal microcopy (`291`). |
| 34 | Interaction | Fogg Behavior Model | `Needs Work` | Strong motivation (isolate torrent/archiver containers without breaking Plex/QuickConnect), hindered by fused `<pre>` (`232–264`) and `/download` detour (`213`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery:* Captures `Synology DSM 7.2 Gluetun` high-LTV homelab buyers, and smartly contrasts static keys vs NordLynx token scripts (`367`, though buried).
  - *Signup & Trial/Checkout:* Top/mid CTAs (`213, 318`) misdirect to `/download`; `line 389` (`/order?plan=annual`) lacks `rel="nofollow"`.
  - *Onboarding & Activation:* Fused bash+YAML `<pre>` (`232–264`) + missing `Keepalive` env var + missing `/dashboard` key-export explanation before `<pre>` will cause failed Docker Compose deployments on first run.
  - *Habit/Retention:* Good `FIREWALL_OUTBOUND_SUBNETS` LAN preservation and `/gluetun-entrypoint healthcheck` tip (`375`).
- **4 SaaS Concepts:**
  - *TTV:* Severely harmed by copy-paste YAML failure (`232–264`) and conflicting `90s` (`183`) vs `3 min` (`195`) estimates.
  - *Self-Serve to Support Handoffs:* FAQ (`296–308`) covers `/dev/net/tun` after DSM updates and LAN WebUI reachability well, reducing support tickets if paired with clean split `<pre>` blocks.
  - *Lifecycle Messaging Alignment:* Consistent `data-price` usage (`209, 217, 291, 314`), **but** omits `14-day refund`, `0% renewal hike`, and `£12.49/mo` intro renewal terms near `/order` CTAs (`216, 291, 321, 389`).
  - *Involuntary Churn Prevention:* N/A on page beyond missing pricing-lock disclosure.
- **`1440 / 768 / 390` Responsiveness:**
  - Fixed `.glass-nav` clips `<article>` by `9px / 13px / 29px`.
  - `12/17` prose blocks exceed `75ch` at `1440px` (`max 114ch`, `median 89ch`).
  - `11` mobile targets `< 24×24px` at `390px`.
- **Privacy / Legal Irony Check:** Canonical entity `SWEEPR VPN (UK Sole Trader)` (`33, 188, 400`); GA4 `G-7D28EEMNXX` (`45–51`) matches `privacy.html`; zero unconsented pixels or forbidden claims.
- **OS-Aware Edge States:** Fails NAS/Linux edge state (`"Download Desktop Scanner"` at `213, 318`); `nav.js:617` redirects Linux UAs to `/setup/linux-cli-wireguard` instead of a `.conf`/Gluetun env generator.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` (`56c`), `<meta description>` (`152c`), `#direct-answer` (`50` words), `0` `FAQPage`/`HowTo`.
  - `<html lang="en">` (`2`) mismatches `og:locale="en_GB"` (`18`).
  - Stale asset hashes (`style.css?v=a5eea768`, `pricing-config.js?v=d45fc2a8`, `nav.js?v=e9ff01fc`).
  - WCAG 2.2 AA: `11` mobile targets `< 24×24px` (`188, 197, 220, 402–410`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero Lead & Setup Time Consistency (`lines 8, 183, 190, 195`)
- **Before:**
  - Badge (`183`): `2026 WireGuard Setup Guide • 90 Seconds` (conflicts with `#direct-answer` `195` `3 minutes`)
  - Lead (`190`): `Bind your Synology NAS, Synology Router (SRM 1.3), or homelab Docker containers to a dedicated SWEEPR VPN WireGuard tunnel with built-in firewall kill-switch protection inside gluetun so container traffic never touches your raw ISP IP.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Unify time estimate to `3 Minutes` across `<meta>`, badge, and `#direct-answer`; bring the NordLynx/rotating-token advantage (`367`) into the Lead so it passes the Competitor Swap Test immediately.
  - *Round 2 (Critique — Pillar A + B1–B10):* Trim Lead sentence length (`41` words -> crisp 2-sentence outcome).
  - *Round 3 (Refine — Critic Approved):* Distinct anti-token-script positioning right in the Hero; consistent `3-Minute` expectation.
- **A-Grade Final Iterated Rewrite:**
  - **Badge:** `Synology DSM 7.2 & SRM 1.3 · 3-Minute Setup`
  - **Lead:** `Isolate sensitive Docker containers inside Gluetun without breaking Plex or QuickConnect on your main LAN. Unlike providers requiring rotating token scripts, SWEEPR gives you static WireGuard keys ready to paste straight into Container Manager.`

### Item 2: `#direct-answer` (`line 195`) — *Word-Count Locked (`40–60` words)*
- **Before (`50` words):**
  `Setting up WireGuard on Synology DSM 7.2 via Docker Gluetun takes 3 minutes using an exported 10.64.0.1 SWEEPR .conf profile with automatic kill-switch rules. Schedule a root boot task creating /dev/net/tun, configure FIREWALL_VPN_INPUT_PORTS, and attach sibling containers via network_mode: service:gluetun while your local LAN SMB shares remain direct.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Keep `3 minutes`, `/dev/net/tun`, `FIREWALL_VPN_INPUT_PORTS`, `network_mode: service:gluetun`, and `10.64.0.1`, while adding SRM 1.3 + static key clarity.
  - *Round 2 (Critique — CI Gate + B3):* Verify exact `40–60` word budget and `<30%` 5-gram overlap.
  - *Round 3 (Refine — Critic Approved):* Exact `45` words; crystal-clear mechanism and direct SMB preservation.
- **A-Grade Final Iterated Rewrite (`45` words):**
  `Configure WireGuard on Synology DSM 7.2 in 3 minutes using Gluetun and static SWEEPR keys from your dashboard. Schedule a root boot task to create /dev/net/tun, set 10.64.0.1 DNS and FIREWALL_VPN_INPUT_PORTS, and link containers via network_mode: service:gluetun so QuickConnect and local SMB shares stay untouched.`

### Item 3: Snapshot Card CTA & Trust Microcopy (`lines 207–222`)
- **Before:**
  - Primary CTA (`213`): `Download Desktop Scanner` (`-> /download`)
  - Secondary CTA (`217`): `NAS + 2 Workstation Peers (£74.99) →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Promote `"Get Gluetun-Ready Key →"` (`/order?plan=annual`) to the primary CTA (`212`) and eliminate the em-dash in line `209`.
  - *Round 2 (Critique — B4, B7, Pricing Truth):* Add explicit `14-day refund`, `0% renewal hike`, `£1.99` intro (`£12.49/mo` renewal), and 3-seat NAS + 2 workstation clarity.
  - *Round 3 (Refine — Critic Approved):* Action-first, OS-accurate, full pricing transparency.
- **A-Grade Final Iterated Rewrite:**
  - **Heading:** `Isolate Docker Apps on DSM 7.2 Without Touching Plex or QuickConnect`
  - **Body:** `Route privacy-sensitive containers through a Gluetun WireGuard namespace while keeping DSM and local media streaming on your LAN IP. Uses 1 of your 3 seats (leaving 2 for laptops or phones) from <span data-price="annualPerMonthStr">£6.25</span>/mo—backed by a 14-day refund window and 0% Year-2 renewal hikes.`
  - **Primary CTA:** `Get Gluetun-Ready WireGuard Keys →` (`/order?plan=annual`)
  - **Secondary CTA:** `Try 1st Month (<span data-price="introStr">£1.99</span>, then <span data-price="monthlyStr">£12.49</span>/mo)` (`/order?plan=monthly&offer=intro`)

### Item 4: Section 1 Split `<pre>` + Missing Env & Key Source Microcopy (`lines 228–268`)
- **Before:**
  - Single fused `<pre>` (`232–264`) combining DSM Task Scheduler root bash and `docker-compose.yml`; omits `WIREGUARD_PERSISTENT_KEEPALIVE_INTERVAL=25s` (`203` vs `246`); omits `/dashboard` key-export instructions (`249–250`).
- **Rounds (1–3):**
  - *Round 1 (Draft):* Separate Step 1A (DSM Boot Script) and Step 1B (`docker-compose.yml`), add `WIREGUARD_PERSISTENT_KEEPALIVE_INTERVAL=25s`, and add a PPPoE `WIREGUARD_MTU=1412` note folded from deleted `#enriched-synology-vpn-server-setup` (`371`).
  - *Round 2 (Critique — B3, B7, Error Prevention):* Tell users explicitly to grab `WIREGUARD_PRIVATE_KEY` and `WIREGUARD_PUBLIC_KEY` from `/dashboard` -> `.conf` export and warn against pasting bash into Container Manager YAML.
  - *Round 3 (Refine — Critic Approved):* Zero copy-paste failure path; complete env-var parity with line `203`.
- **A-Grade Final Iterated Rewrite:**
  `Step 1A — DSM Boot Script (Task Scheduler only, run as root): create /dev/net/tun once and schedule it at Boot-up so DSM updates never break container startup. Step 1B — Container Manager YAML (docker-compose.yml): copy your static PublicKey, PrivateKey, and Endpoint IP from your SWEEPR dashboard, add WIREGUARD_PERSISTENT_KEEPALIVE_INTERVAL=25s, and set WIREGUARD_MTU=1412 if your home fibre uses UK PPPoE.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Deleting the 3 `#enriched-*` sections (`365–376`) and editing `<meta description>` / `#direct-answer` (`50w` -> `45w`) requires running `node scripts/ci-seo-quality-gate.mjs` (`5-gram <30%`, `#direct-answer 40–60w`).

---

## 9. Actionable Fixes
1. **[P0] Split fused bash + YAML `<pre>` (`232–264`) into two separate `<pre>` blocks & add `WIREGUARD_PERSISTENT_KEEPALIVE_INTERVAL=25s` to `docker-compose.yml`** — `Effort: Low` | `Impact: High` — `website/setup/synology-nas-docker-vpn.html:202–203, 230–265`. Also remove phantom `Non-Root PUID` claim (`202`) or add `PUID`/`PGID` to YAML.
2. **[P1] Delete all 3 bolted-on `#enriched-*` sections (`365–376`) & fold key tips into Sections 1–3** — `Effort: Low` | `Impact: High` — `website/setup/synology-nas-docker-vpn.html:209, 267, 288, 365–376`. Eliminates alternating dark/emerald visual whiplash.
3. **[P1] Fix `.glass-nav` `9/13/29px` top overlap & replace `"Download Desktop Scanner"` CTAs (`213, 318`) with Gluetun `.conf` key export (`/order?plan=annual`)** — `Effort: Low` | `Impact: High` — `website/setup/synology-nas-docker-vpn.html:178, 212–218, 317–323, 389`. Add `rel="nofollow"` on line `389`.
4. **[P1] Reconcile `90 Seconds` (`8, 183`) vs `3 minutes` (`195`), update stale asset hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`), and fix `iOS` JSON-LD (`33`)** — `Effort: Low` | `Impact: Med` — `website/setup/synology-nas-docker-vpn.html:8, 21, 29, 33, 41–43, 183, 195`.
5. **[P2] Delete dark banner (`311–325`), trim 8-card grid (`330–361`) to 4 cards, enlarge `< 24px` mobile targets (`188, 197, 220, 402–410`), and cap desktop prose at `max-w-[70ch]`** — `Effort: Med` | `Impact: Med` — `website/setup/synology-nas-docker-vpn.html:188, 197, 220, 311–361, 402–410`.
