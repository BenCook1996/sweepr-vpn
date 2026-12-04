# Audit: `setup--raspberry-pi-home-gateway`

## 1. Header Metadata
- **Slug:** `setup--raspberry-pi-home-gateway`
- **URL Route:** `/setup/raspberry-pi-home-gateway`
- **File Path:** `website/setup/raspberry-pi-home-gateway.html` (`449` lines)
- **Category:** `landing-seo` (`glass-nav/TW` light template)
- **Overall Grade:** `C-`
- **Pillar Grades:** Pillar A: `C` | Pillar B: `C-` | Pillar C: `C-` | Pillar D: `C` | Pillar E: `D+`
- **Viewport Status (`M2` Chrome 158 CDP):**
  - HTTP `200`, horizontal page overflow `0 / 0 / 0` (`1440 / 768 / 390`)
  - **Fixed `.glass-nav` overlap (`style.css:119`):** Clips `<article>` by **`9px` at `1440px` (`73px` nav vs `48px` `py-12` padding? Actually `1440`: `73px` nav vs `md:py-16` `64px` = `9px`)**, **`13px` at `768px` (`77px` nav vs `64px`)**, **`29px` at `390px` (`77px` nav vs `48px`)**
  - **Desktop prose width (`1440px`):** `7 / 12` blocks exceed `75ch` (`max 122ch`, `median 92ch`)
  - **Mobile tap targets (`390px`):** `11` non-prose targets `< 24×24px` (WCAG 2.2), `13 < 44×44px` (Fitts), `0` spacing collisions (`32` total interactive)
  - **Mobile table (`390px`):** `1` table (`275–288`), `scrollWidth: 338px` vs `292px` parent (`overflowsParent: true`, `withoutMaskCount: 1` — lacks `.edge-scroll-mask`)
  - **Contrast (`M2`):** `realFailureCount: 0` (5 raw DOM hits on `.logo-box` / dark gradient card are false-positive parent-bg probes)
  - **Asset hash drift:** `tailwind.min.css?v=fbbf784c` matches disk; `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`) are all stale

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 186` H1 (`WireGuard VPN Setup for Raspberry Pi 5 Whole-Home WireGuard Gateway & TV Shield`): fails swap test on structure and repeats `"WireGuard"` twice in 12 words.
  - `line 207–210` Snapshot card (`Silent 5-Watt LAN Sidecar for Locked Virgin, BT & Sky Hubs`): passes moderately because it names Virgin/BT/Sky locked hubs and Smart-TV ACR filtering, though `line 213` primary CTA `"Download Desktop Scanner"` breaks the Pi identity immediately.
  - `line 318–322` Dark gradient banner (`5-Watt Always-On WireGuard & ACR Shield for Locked ISP Routers`): swaps cleanly into Mullvad/IVPN/Tailscale boilerplate except for `"ACR Shield"`.
- **Proof of Work Gaps:**
  - **Unverified throughput claims (`lines 285–286`):** Table claims `910–935 Mbps` (Pi 5) and `520–590 Mbps` (Pi 4) as `"Sustained WireGuard"` without hardware harness metadata, packet-size conditions, or `Pending Capture` disclosure (`protected-registry.json:2585`, P2-1 / P3-3 / ACT#313). Unlike `gl-inet-travel-router.html:286`, there is no `Honest Hardware & Benchmark Caveats` block.
  - **Missing `.webp` topology/terminal proof:** Zero annotated network diagram (`ISP Hub 192.168.1.1 -> Pi 5 192.168.1.2 (wg0 + dnsmasq) -> Smart TV`) or real Pi 5 `wg show` / `nft list ruleset` capture.
  - **Missing ACR blocklist proof link:** Claims `"ACR DNS shielding"` (`lines 195, 232, 319, 384`) without linking `/smart-tv-acr-blocklist.txt` (65 verified domains / 43 safelisted CDNs).
- **Mechanism Over Adjectives:** Strong technical grounding (`debian bookworm`, `eth0` `192.168.1.2/24`, `dhcp-option=3` / `dhcp-option=6`, `dnsmasq` `no-resolv` + `server=10.64.0.1`, `nftables` `tcp flags syn tcp option maxseg size set rt mtu`, `send_redirects=0` at `line 314`), **but** undermines its own craft with:
  - **Stripped line-continuation whitespace (`line 236`):** `192.168.1.2/24   ipv4.gateway` (triple space where a `\` + newline was stripped).
  - **Missing `wg0` profile creation step:** `line 272` enables `wg-quick@wg0` without ever showing `/etc/wireguard/wg0.conf` or explaining where the user downloads it!
- **AI Clichés & Formatting Tells:**
  - `3` em-dashes (`lines 190, 209, 298`).
  - `line 183` uppercase tracked pill badge (`2026 WireGuard Setup Guide • 2 Minutes` in `rounded-full`).
  - `line 186` duplicate `"WireGuard"` in H1 (`WireGuard VPN Setup for Raspberry Pi 5 Whole-Home WireGuard Gateway & TV Shield`).
- **Cross-Page & Product Truth Inconsistencies (`protected-registry.json`):**
  1. **Pre-launch `iOS` JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`#220/#240`).
  2. **OS-Mismatched Primary CTA (`lines 212–215, 324–327`):** Primary CTA is `"Download Desktop Scanner"` -> `/download` on a Raspberry Pi Linux ARM64 setup page. Linux has no hosted binaries (`protected-registry.json:2361`), and `nav.js:617` redirects Linux desktop UAs to `/setup/linux-cli-wireguard` (not `/dashboard` `.conf` export).
  3. **Hardcoded GBP in `<aside>` (`line 388`):** `"Claim £74.99/yr Plan"` lacks `data-price="annualStr"` (unlike `lines 209, 217, 298, 321`) and omits `rel="nofollow"`, breaking multi-currency switching for USD/EUR/CAD/AUD/CHF/JPY visitors.
  4. **Device Seat Ambiguity (`lines 298, 321`):** `line 298` says `"Your Pi gateway takes just 1 peer seat"` and `line 321` says `"plus 2 mobile peers"`, which matches the 3-seat rule numerically but fails to explain that **unlimited living-room TVs/consoles** behind that single Pi gateway share that 1 peer slot (`protected-registry.json:2485-2486`).
  5. **Footer omits `/warrant-canary` (`lines 399–409`)** and `<html lang="en">` (`line 2`) conflicts with `og:locale="en_GB"` (`line 18`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence (`website/setup/raspberry-pi-home-gateway.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | `Pass` | `#direct-answer` (`193–199`) summarizes Debian Bookworm static IP, `dnsmasq` option 3/6, and `nftables` masquerade + `10.64.0.1` DNS before Section 1. |
| **B2. Scannability** | `Needs Work` | `1440px` prose hits `122ch` (`7/12` blocks `>75ch`); `line 236` merges an ultra-long single-line `nmcli` command (`123` chars) with `dnsmasq.conf` inside one `<pre>` (`236–244`); `336–373` stacks 9 equal cards. |
| **B3. Plain Language for Jargon** | `Needs Work` | Terms like `dhcp-option=3`, `router-on-a-stick hairpinning` (`251`), `maxseg size set rt mtu` (`264`), and `ICMP redirect warnings` (`313`) are dropped without quick plain-English "why this matters" callouts (e.g., why TV traffic won't leak if `wg0` drops). |
| **B4. Action-Oriented Labels** | `Fail` | `lines 213, 325` `"Download Desktop Scanner"` misstates the action for a headless Pi gateway; `line 387` `"Check Smart-TV Domains →"` and `line 388` `"Claim £74.99/yr Plan"` mix two unrelated funnels in `<aside>`. |
| **B5. User Outcomes Over Features** | `Needs Work` | Hero & `.sweepr-geo-specs` (`201–203`) lean on mechanism specs (`ARMv8 Cortex-A76`, `net.ipv4.ip_forward=1`) before stating the household outcome (every Samsung/LG/Roku TV stops sending ACR screenshots without buying a new router). |
| **B6. Progressive Disclosure** | `Needs Work` | Immediately presents whole-LAN DHCP takeover (`dnsmasq`) alongside single-TV static gateway mode (`231–232`) inside the same `<pre>` (`236–244`), forcing casual TV-only users to parse DHCP range flags they don't need. |
| **B7. Helpful Friction Microcopy** | `Fail` | Critical omissions: (1) `line 236` sets `ipv4.dns "1.1.1.1"` on `eth0` while `line 243` sets `dnsmasq` `server=10.64.0.1` + `no-resolv` with zero explanation that `1.1.1.1` is only for host apt/NTP bootstrap before `wg0` connects; (2) `line 272` runs `wg-quick@wg0` without telling users where to place `/etc/wireguard/wg0.conf`; (3) zero `14-day refund` or `£12.49/mo` intro renewal disclosure near `/order` CTAs (`216, 328, 388`). |
| **B8. Consistent Voice / Tone** | `Needs Work` | Authoritative homelab tone in Sections 1–2 shifts into generic promotional copy in the dark banner (`318–332`) and mismatched Windows desktop CTA (`213, 325`). |
| **B9. Conversational "You/Your" Framing** | `Pass` | Uses direct `"your ISP hub"`, `"your Samsung/LG/Sony TV"`, `"your Pi gateway"` (`190, 228, 231, 298`). |
| **B10. Eliminate Redundancy** | `Fail` | **3 competing conversion boxes** (`206–223` snapshot, `318–332` dark banner, `376–391` `<aside>`), plus duplicated `10.64.0.1` & `Pi 5` framing across `#direct-answer` (`195`), `<dl>` (`201–203`), and snapshot (`207–210`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio:** Moderate in Sections 1–2 (`<pre>` + 2-row Pi 5/Pi 4 table `275–288`), poor across page chrome: `<dl>` 3-card row (`200–204`) + snapshot card (`206–223`) + dark banner (`318–332`) + 9-card grid (`336–373`) + `<aside>` (`376–391`) create five separate boxed interruptions around 3 short instructional sections.
- **AI Template Tells:**
  - Centered hero with `rounded-full` uppercase pill badge (`182–184`).
  - `bg-gradient-to-r from-gray-900 to-gray-800` dark banner (`318`) with secondary `.btn.btn-big` (`328`) that clashes visually with the light `#fafafa` surface.
  - 9-card symmetric 2-column grid (`336–373`) leaving an **orphan 9th card** (`freebsd-14-wireguard-kmod` at `369–372`) on a single row at desktop/tablet!
- **Live M2 Visual Defects:**
  - `9px / 13px / 29px` top clipping under fixed `.glass-nav` (`style.css:119`).
  - Mobile table (`275–288`) overflows parent (`338px` vs `292px`) with no `.edge-scroll-mask`.
  - `11` mobile tap targets `< 24px` (including inline text links `188, 197, 220` and footer links `400–408`).

### Mandatory: What to Delete / Cut
1. **Delete duplicate `"WireGuard"` in H1 (`line 186`):** Cut the second `"WireGuard"` (`WireGuard VPN Setup for Raspberry Pi 5 Whole-Home WireGuard Gateway & TV Shield` -> `Raspberry Pi 5 Whole-Home WireGuard Gateway & TV Shield`).
2. **Delete dark gradient CTA banner (`lines 318–332`):** Redundant with snapshot card (`206–223`) and `<aside>` (`376–391`); its removal cuts a full-viewport visual interruption and eliminates the awkward `.btn.btn-big` light-on-dark secondary button (`328`).
3. **Cut `"Download Desktop Scanner"` CTAs (`lines 212–215, 324–327`):** Replace with `.conf` / router-key acquisition (`Get Pi Gateway .conf` -> `/order?plan=annual` or `/pricing`), keeping desktop scanner strictly as a secondary text mention.
4. **Cut 5 of the 9 Related Guide cards (`lines 336–373`), eliminating the orphan 9th card:** Keep the 4 directly relevant living-room/gateway links (`gl-inet-travel-router`, `linux-cli-wireguard`, `tools/smart-tv-tracking-check`, `solutions/virgin-media-remote-dev-ssh`) and cut `pfsense-opnsense`, `steam-deck`, `whats-on-my-wifi`, `almalinux-9`, and `freebsd-14` (`369–372` orphan slot).
5. **Cut unverified raw `"910–935 Mbps"` / `"520–590 Mbps"` claims (`lines 285–286`)** or tag explicitly as `ARMv8 Cortex-A76/A72 hardware ceiling (live iPerf3 capture pending)` per `protected-registry.json:2585`.
6. **Cut uppercase tracked pill badge (`lines 182–184`)** or convert to plain metadata text (`Debian Bookworm · ~2 min setup`) to remove AI template tell.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | Law | Verdict | Evidence & Notes (`raspberry-pi-home-gateway.html`) |
|---|---|---|---|---|
| 1 | Perception | Aesthetic-Usability Effect | `Needs Work` | Fixed `.glass-nav` clips top of hero by `9/13/29px`; orphan 9th grid card (`369–372`) and `338/292px` mobile table overflow degrade polish. |
| 2 | Perception | Common Region | `Pass` | Cards, `#direct-answer` (`193`), `<pre>` containers (`234, 253`), and `<aside>` (`376`) use distinct borders/backgrounds. |
| 3 | Perception | Proximity | `Needs Work` | Snapshot card (`219–221`) places `Benchmark Pi Gateway Throughput →` (`ml-auto`) at `16px` height away from primary buttons; `<pre>` header (`235`) groups unrelated `nmcli` + `dnsmasq` together. |
| 4 | Perception | Prägnanz | `Needs Work` | `<dl>` (`200–204`) + snapshot (`206–223`) + dark banner (`318–332`) add competing borders before Section 1. |
| 5 | Perception | Similarity | `Fail` | Secondary CTAs vary unpredictably across boxes: `.btn.btn-ghost` (`216`), plain `.btn.btn-big` (`328`), `.btn bg-white` (`388`), and `16px` text links (`219`). |
| 6 | Perception | Uniform Connectedness | `Pass` | Numbered sections (`1.`, `2.`, `3.`) and dark code blocks keep command steps visually unified. |
| 7 | Perception | Von Restorff Effect | `Needs Work` | 3 emerald `.btn-go` primary buttons (`212, 324, 387`) plus 2 emerald-tinted callout boxes (`193, 376`) dilute visual salience across the scroll. |
| 8 | Memory/Dec | Choice Overload | `Needs Work` | 9 related guide cards (`336–373`) plus 3 inline pricing/CTA blocks (`211–222, 323–331, 386–389`) present 15+ exit choices. |
| 9 | Memory/Dec | Chunking | `Fail` | `line 236` puts a 123-char `nmcli` command inside the same `<pre>` as `dnsmasq.conf` (`238–244`); `1440px` prose hits `122ch` (`7/12 >75ch`). |
| 10 | Memory/Dec | Cognitive Bias | `Needs Work` | Unverified `910–935 Mbps` (`285`) reads as a measured lab claim rather than chipset ceiling (`Pending Capture`). |
| 11 | Memory/Dec | Cognitive Load | `Needs Work` | Forces beginners to parse `nmcli` + `dnsmasq` + `nftables` + `sysctl` (`314`) without a 3-step checklist or diagram. |
| 12 | Memory/Dec | Flow | `Fail` | Primary CTA (`213`) sends a Pi builder to `/download` (desktop `.exe/.dmg` picker) instead of `.conf` generation, breaking task flow. |
| 13 | Memory/Dec | Goal-Gradient | `Pass` | Numbered `1. -> 2. -> 3.` progression gives clear completion momentum toward leak-testing (`295`). |
| 14 | Memory/Dec | Hick's Law | `Needs Work` | 3 CTAs in snapshot (`212–221`), 2 in banner (`324–330`), 2 in `<aside>` (`387–388`), and 9 related cards (`336–373`) slow next-step selection. |
| 15 | Memory/Dec | Mental Model | `Needs Work` | Setting `ipv4.dns "1.1.1.1"` (`236`) right above `server=10.64.0.1` (`243`) breaks a privacy buyer's mental model without explaining bootstrap vs tunnel DNS. |
| 16 | Memory/Dec | Miller's Law | `Needs Work` | `9` related cards (`336–373`) and `9` footer links (`400–408`) exceed 5–7 item scan limits. |
| 17 | Memory/Dec | Peak-End Rule | `Needs Work` | Ends on `<aside>` (`376–391`) with hardcoded `£74.99/yr` (`388`) instead of confirming `"Your entire Smart-TV LAN now uses 1 peer seat"`. |
| 18 | Memory/Dec | Selective Attention | `Pass` | `#direct-answer` (`193`) and code `<pre>` blocks (`234, 253`) capture scan attention effectively. |
| 19 | Memory/Dec | Serial Position | `Needs Work` | First CTA above the fold (`213` `"Download Desktop Scanner"`) and last `<aside>` CTA (`388` hardcoded `£74.99/yr`) underperform. |
| 20 | Memory/Dec | Working Memory | `Fail` | `line 272` enables `wg-quick@wg0` without showing how/where to save `/etc/wireguard/wg0.conf`, forcing users to leave and remember steps. |
| 21 | Memory/Dec | Zeigarnik Effect | `Pass` | `1. -> 2. -> 3.` + final `/tools/leak-test` (`295`) creates an open verification loop that drives testing. |
| 22 | System | Doherty Threshold | `Pass` | Static HTML + `speculationrules` prefetch/prerender (`413–447`); zero blocking third-party checkout scripts. |
| 23 | System | Fitts's Law | `Fail` | `11` targets `< 24×24px` and `13 < 44×44px` at `390px` (e.g., `188` `244×16px`, `220` `213.9×16px`, footer links `20px` high). |
| 24 | System | Jakob's Law | `Pass` | Standard top nav, `#direct-answer`, numbered steps, `<pre>` copy pattern, FAQ, and footer match technical doc conventions. |
| 25 | System | Occam's Razor | `Fail` | Duplicate `.glass-nav`-clipped top margin, dark banner (`318–332`), 5 excess related cards (`345–372`), and dual-mode `<pre>` add unnecessary parts. |
| 26 | System | Paradox of Active User | `Needs Work` | Users skip straight to `<pre>` (`234, 253`) and will hit missing `/etc/wireguard/wg0.conf` (`272`) and triple-space wrap confusion (`236`). |
| 27 | System | Pareto Principle | `Needs Work` | 80% of Pi buyers want *Targeted Smart-TV Mode* (`231`) without breaking household Wi-Fi, yet whole-LAN DHCP (`238–244`) dominates the first `<pre>`. |
| 28 | System | Parkinson's Law | `Pass` | Sets explicit `"2 Minutes"` expectation (`line 8, 183`) and keeps commands concise. |
| 29 | System | Postel's Law | `Pass` | `nav.js` reads/syncs currency dynamically where `data-price` exists (`209, 217, 298, 321`), though `<aside>` (`388`) misses `data-price`. |
| 30 | System | Tesler's Law | `Needs Work` | Leaves `wg0.conf` assembly, `192.168.1.x` subnet adaptation, and `send_redirects=0` (`314` buried in FAQ!) on the user instead of one ready script. |
| 31 | Interaction | Information Scent | `Fail` | `"Download Desktop Scanner"` (`213, 325`) leads Pi users to `/download` (Windows `.exe` / macOS `.dmg` picker) rather than a `.conf` key portal. |
| 32 | Interaction | Visibility of System Status | `Pass` | `wg-quick@wg0` + `/tools/leak-test` verification links (`197, 295`) tell users how to confirm tunnel state. |
| 33 | Interaction | Error Prevention | `Fail` | Buries `net.ipv4.conf.all.send_redirects=0` in FAQ (`313–314`) instead of `254–255`; omits warning that disabling ISP hub DHCP (`232`) cuts LAN Wi-Fi if Pi powers off; fuses `nmcli` + `dnsmasq.conf` in `<pre>` (`236–244`). |
| 34 | Interaction | Fogg Behavior Model | `Needs Work` | Motivation is high (locked Virgin/BT/Sky hub + TV spying), but Ability drops when `wg0.conf` creation (`272`) and `send_redirects=0` (`314`) are missing from the main `<pre>`. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery & Evaluation:* Targets high-intent homelab/Smart-TV privacy buyers on locked ISP hubs.
  - *Signup & Trial/Checkout:* **Broken** — primary CTAs (`213, 325`) divert to `/download` instead of `/order?plan=annual` with clear 3-seat + unlimited-behind-Pi framing (`lines 216, 328` lack `rel="nofollow"` check? `216, 328` have `rel="nofollow"`, **`line 388` lacks `rel="nofollow"`**).
  - *Onboarding & Activation:* Missing `/etc/wireguard/wg0.conf` download/export step before `systemctl enable --now wg-quick@wg0` (`272`), creating immediate activation failure.
  - *Habit / Retention / Expansion:* Links cleanly to `/tools/leak-test`, `/tools/isp-throttling-test`, and `/tools/smart-tv-tracking-check`, but omits `/warrant-canary` in footer (`399–409`).
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Delayed by missing `wg0.conf` instructions and `/download` detour.
  - *Self-Serve to Support Handoffs:* FAQ (`303–315`) answers dongle/DNS/ICMP questions well, though `send_redirects=0` should be inside Section 2 (`254–255`), not hidden in FAQ (`314`).
  - *Lifecycle Messaging Alignment:* `<aside>` (`388`) hardcodes `£74.99/yr` while body (`209, 217, 298, 321`) uses `data-price` spans — breaks currency continuity.
  - *Involuntary Churn Prevention:* Zero mention of 0% Year-2 renewal hike or 14-day refund rules near `/order` CTAs (`216, 328, 388`).
- **`1440 / 768 / 390` Responsiveness:**
  - `0px` horizontal page overflow, **but** `.glass-nav` overlaps `<article>` by **`9px / 13px / 29px`** (`style.css:119` vs `main.py-12 md:py-16` at `178`).
  - Table (`275–288`) overflows `338px / 292px` at `390px` without `.edge-scroll-mask`.
  - `7/12` prose blocks exceed `75ch` at `1440px` (`max 122ch`, `median 92ch`).
- **Privacy / Legal Irony Check:** Canonical entity `SWEEPR VPN (UK Sole Trader)` (`33, 188, 398`) is clean; GA4 `G-7D28EEMNXX` (`45–51`) matches `privacy.html` disclosure; `<!--email_off-->` (`272`) properly wraps `@`. No third-party ad pixels.
- **OS-Aware & Router Edge States:** Fails OS-awareness: primary CTAs push `"Download Desktop Scanner"` on a Linux/ARM64 Raspberry Pi gateway guide; `nav.js:617` redirects Linux UAs to `/setup/linux-cli-wireguard` rather than a portal `.conf` workflow.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` (`58c` decoded `<=60`), `<meta description>` (`150c` `<=160`), `#direct-answer` (`47` words, inside `40–60` window), `0` `FAQPage`/`HowTo` schema.
  - `<html lang="en">` (`2`) mismatches `og:locale="en_GB"` (`18`).
  - Stale asset hashes (`style.css?v=a5eea768`, `pricing-config.js?v=d45fc2a8`, `nav.js?v=e9ff01fc`).
  - WCAG 2.2 AA: `11` mobile targets `< 24×24px` (`SC 2.5.8` fail on `188, 197, 220, 400–408`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: H1 & Hero Lead (`lines 186, 190`)
- **Before:**
  - H1 (`186`): `WireGuard VPN Setup for Raspberry Pi 5 Whole-Home WireGuard Gateway & TV Shield`
  - Lead (`190`): `Turn a Raspberry Pi 4 or Pi 5 into a silent, 5-watt whole-home WireGuard gateway and Smart-TV ACR DNS sinkhole—even when your ISP forces you to use a locked-down Virgin Hub, BT Smart Hub, or Sky Hub.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove duplicate `"WireGuard"` in H1; lead with the household TV privacy outcome and cut the em-dash.
  - *Round 2 (Critique — Pillar A + B1–B10):* Ensure Virgin/BT/Sky locked-hub specificity stays intact (Swap Test pass) and translate `"ACR DNS sinkhole"` for B3 plain language.
  - *Round 3 (Refine — Critic Approved):* Tightened H1 to 62 chars with zero word repetition; Lead frames outcome + 10.64.0.1 ACR domain blocking in plain English.
- **A-Grade Final Iterated Rewrite:**
  - **H1:** `Raspberry Pi 5 Whole-Home WireGuard Gateway & Smart-TV Shield`
  - **Lead:** `Plug a Raspberry Pi 4 or Pi 5 into one spare LAN port on your locked Virgin, BT, or Sky hub to encrypt living-room Smart TVs and consoles over WireGuard while blocking 65 ACR telemetry domains at 10.64.0.1.`

### Item 2: `#direct-answer` GEO Block (`line 195`) — *Word-Count Locked (`40–60` words)*
- **Before (`47` words):**
  `Turn a Raspberry Pi 5 or Pi 4 running Debian Bookworm into a headless drop-in WireGuard gateway behind any locked ISP hub. Assign a static Ethernet IP, configure dnsmasq DHCP option 3 router injection or static TV gateways, and enable nftables masquerading with 10.64.0.1 ACR DNS shielding.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add the missing `/etc/wireguard/wg0.conf` + 1-seat unlimited-LAN-client fact while trimming dense DHCP jargon.
  - *Round 2 (Critique — Pillar A + B1–B10 + CI Gate):* Verify word count stays strictly inside 40–60 words (`ci-seo-quality-gate.mjs`) and phrasing remains unique vs other `/setup/*` pages (`<30%` 5-gram overlap).
  - *Round 3 (Refine — Critic Approved):* Exact `50` words; preserves Debian Bookworm, static `eth0`, `dnsmasq` option 3/6, `nftables`, `wg-quick@wg0`, and `10.64.0.1`.
- **A-Grade Final Iterated Rewrite (`50` words):**
  `Configure a Debian Bookworm Raspberry Pi 5 or Pi 4 as a drop-in WireGuard gateway behind any locked ISP router. Set a static Ethernet IP, export your SWEEPR wg0.conf profile, point Smart TVs to the Pi via static gateway or dnsmasq option 3, and route encrypted nftables NAT through 10.64.0.1.`

### Item 3: Snapshot Card CTA & Trust Microcopy (`lines 207–222`)
- **Before:**
  - Heading (`207`): `Silent 5-Watt LAN Sidecar for Locked Virgin, BT & Sky Hubs`
  - Primary CTA (`213`): `Download Desktop Scanner` (`-> /download`)
  - Secondary CTA (`217`): `Whole-Home Pi Plan (£74.99) →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace desktop `.exe` CTA with Pi `.conf` key acquisition (`/order?plan=annual`) as primary, moving desktop Wi-Fi scanner to optional text link.
  - *Round 2 (Critique — Pillar B4, B7, Pillar E):* Add explicit 1-seat = unlimited downstream TVs behind the Pi + 14-day refund + 0% renewal hike microcopy (`B7`).
  - *Round 3 (Refine — Critic Approved):* Clear action-oriented primary verb, dynamic `data-price` preservation, and zero OS mismatch.
- **A-Grade Final Iterated Rewrite:**
  - **Heading:** `Cover Every Smart TV Behind One 5-Watt Raspberry Pi Peer`
  - **Body:** `Locked Virgin, BT, and Sky hubs block native VPN setup. Route unlimited living-room TVs and consoles through a single Pi WireGuard peer from <span data-price="annualPerMonthStr">£6.25</span>/mo, keeping 2 direct seats free for laptops or phones. Includes 14-day refund protection and 0% Year-2 renewal hikes.`
  - **Primary CTA:** `Get Pi Gateway .conf Keys →` (`/order?plan=annual`)
  - **Secondary CTA:** `Try 1st Month (<span data-price="introStr">£1.99</span>, then <span data-price="monthlyStr">£12.49</span>/mo)` (`/order?plan=monthly&offer=intro`)

### Item 4: Section 1/2 Friction & Error-Prevention Microcopy (`lines 235–245, 254–273`)
- **Before:**
  - Combined `nmcli` (triple-space stripped `192.168.1.2/24   ipv4.gateway` + unexplained `1.1.1.1`) with `dnsmasq.conf` (`236–244`); `wg-quick@wg0` (`272`) lacks `/etc/wireguard/wg0.conf` placement note and buries `send_redirects=0` in FAQ (`314`).
- **Rounds (1–3):**
  - *Round 1 (Draft):* Split `nmcli` static IP from `dnsmasq`, explain why `1.1.1.1` is bootstrap-only, and add `send_redirects=0` + `wg0.conf` callout before enabling `wg-quick@wg0`.
  - *Round 2 (Critique — B3, B6, B7, Error Prevention):* Add warning about ISP hub DHCP disablement cutting Wi-Fi if the Pi is unplugged.
  - *Round 3 (Refine — Critic Approved):* Clean two-block progressive disclosure (`Targeted TV Mode` first, optional `Whole-LAN DHCP` second) with zero copy-paste traps.
- **A-Grade Final Iterated Rewrite:**
  `First, save your exported SWEEPR profile to /etc/wireguard/wg0.conf (chmod 600). Keep ipv4.dns "1.1.1.1" on eth0 solely so the Pi can fetch Debian updates and NTP time before wg0 starts—once dnsmasq runs with no-resolv, all LAN queries forward exclusively through 10.64.0.1 inside the tunnel. Start with Targeted Smart-TV Mode before disabling DHCP on your ISP hub, so household Wi-Fi stays online if you reboot the Pi.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `lines 285–286` present `910–935 Mbps` / `520–590 Mbps` as `"Sustained WireGuard"` without `Pending Capture` / chipset-ceiling qualification (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Rewriting `<title>`, `<meta description>`, `#direct-answer` (`47w` -> `50w`), or `nav.js` hash bumps requires `node scripts/ci-seo-quality-gate.mjs` validation (`5-gram <30%`, `#direct-answer 40–60w`).

---

## 9. Actionable Fixes
1. **[P0] Fix `nmcli` stripped line-continuation whitespace & add missing `wg0.conf` + `send_redirects=0` steps** — `Effort: Low` | `Impact: High` — `website/setup/raspberry-pi-home-gateway.html:236, 254–272, 314`. Split `<pre>` (`236–244`) into static IP vs optional `dnsmasq`, fix `192.168.1.2/24 ipv4.gateway`, include `send_redirects=0` in `99-pi-gateway.conf`, and document saving `/etc/wireguard/wg0.conf` before `wg-quick@wg0`.
2. **[P1] Fix `.glass-nav` `9/13/29px` top overlap & unmasked `338/292px` mobile table overflow** — `Effort: Low` | `Impact: High` — `website/setup/raspberry-pi-home-gateway.html:178, 274–289` (`website/style.css:119`). Change `<main>` top padding from `py-12` to `pt-24 md:pt-24` and wrap `<table>` in `.edge-scroll-mask`.
3. **[P1] Replace OS-mismatched `"Download Desktop Scanner"` CTAs with Pi `.conf` / `/order` flow & dynamic `data-price` in `<aside>`** — `Effort: Low` | `Impact: High` — `website/setup/raspberry-pi-home-gateway.html:212–218, 388`. Add `data-price="annualStr"` + `rel="nofollow"` on line `388` and clarify 1-seat = unlimited downstream TVs.
4. **[P1] Sync stale asset cache-busters & fix JSON-LD `iOS` pre-launch + `Pending Capture` benchmark disclosure** — `Effort: Low` | `Impact: Med` — `website/setup/raspberry-pi-home-gateway.html:33, 41–43, 285–286`. Update hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`), remove/qualify `iOS` in line `33`, and label Pi 5/4 throughput as chipset ceilings (`Pending Capture`).
5. **[P2] Delete dark gradient banner (`318–332`), deduplicate H1 (`186`), trim 9-card grid to 4 cards (`336–373`), and expand mobile tap targets `>=24×24px` (`188, 197, 220, 400–408`)** — `Effort: Med` | `Impact: Med` — `website/setup/raspberry-pi-home-gateway.html:186, 188, 197, 220, 318–373, 400–408`. Also constrain desktop prose container to `max-w-[70ch]` (`currently 122ch`) and align `<html lang="en-GB">`.
