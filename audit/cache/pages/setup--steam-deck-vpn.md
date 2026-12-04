# Audit: `setup--steam-deck-vpn`

## 1. Header Metadata
- **Slug:** `setup--steam-deck-vpn`
- **URL Route:** `/setup/steam-deck-vpn`
- **File Path:** `website/setup/steam-deck-vpn.html` (`418` lines)
- **Category:** `landing-seo` (`glass-nav/TW` light template)
- **Overall Grade:** `C-`
- **Pillar Grades:** Pillar A: `C` | Pillar B: `C` | Pillar C: `D+` | Pillar D: `C` | Pillar E: `D+`
- **Viewport Status (`M2` Chrome 158 CDP):**
  - HTTP `200`, horizontal page overflow `0 / 0 / 0` (`1440 / 768 / 390`)
  - **Fixed `.glass-nav` overlap (`style.css:119`):** Clips `<article>` by **`9px` at `1440px`**, **`13px` at `768px`**, **`29px` at `390px`**
  - **Desktop prose width (`1440px`):** `9 / 13` blocks exceed `75ch` (`max 100ch`, `median 85ch`)
  - **Mobile tap targets (`390px`):** `12` non-prose targets `< 24×24px` (WCAG 2.2), `13 < 44×44px` (Fitts), `0` spacing collisions (`29` total interactive)
  - **Mobile table (`390px`):** `1` table (`249–262`), `scrollWidth: 335px` vs `292px` parent (`overflowsParent: true`, `withoutMaskCount: 1` — lacks `.edge-scroll-mask`)
  - **Contrast (`M2`):** `realFailureCount: 0`
  - **Asset hash drift:** `tailwind.min.css?v=fbbf784c` matches disk; `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`) are stale

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 186` H1 (`SteamOS & Steam Deck WireGuard Setup (No Root Unlock)`): passes moderately — `"No Root Unlock"` (`steamos-readonly disable`) is genuinely SteamOS-specific, though it doesn't include SWEEPR's differentiator (UDP 443 campus/hotel traversal + 1412/1380 MTU).
  - `lines 207–210` Snapshot card (`Zero-Rootfs-Unlock WireGuard That Survives SteamOS OTA Updates`): swaps cleanly to any WireGuard provider that exports `.conf` files; `"Get Companion PC Scanner"` (`line 213`) adds zero Steam Deck relevance.
  - `lines 292–296` Dark gradient banner (`Zero-Bloat NetworkManager WireGuard That Survives SteamOS Updates`): repeats `lines 207–210` almost verbatim and swaps easily into Mullvad/Proton.
- **Proof of Work Gaps:**
  - Zero SteamOS Desktop Mode NetworkManager screenshots, Decky/TunnelDeck toggle captures, or real `wg show` / `Valve SDR` latency traces (`protected-registry.json:2585`).
  - Does not clarify that `TunnelDeck` (`line 242`) is an independent third-party Decky Loader plugin (not an official SWEEPR binary).
- **Mechanism Over Adjectives:** Strong SteamOS domain accuracy (`steamos-readonly`, `/etc/NetworkManager/system-connections/`, `pacman` wipe on A/B OTA updates, `nmcli connection import type wireguard`, `Moonlight`/`Sunshine` `192.168.0.0/16` split-tunnel exclusion at `line 284`, `UDP 443` campus traversal). Minor contradiction: `.sweepr-geo-specs` (`line 203`) specifies **`MTU = 1380`** for handheld Wi-Fi, while `#direct-answer` (`line 195`) and `nmcli` (`line 234`) prescribe **`MTU 1412`**, and the table (`lines 258–260`) lists `1412` (Home) vs `1380` (Eduroam/5G) without explaining why the quick command uses `1412`.
- **AI Clichés & Formatting Tells:**
  - `2` em-dashes (`lines 209, 242`) + `1` in `<meta>`/JSON-LD? No, `2` in body (`209, 242`, plus `284` `"Yes—either"` = `3` em-dashes).
  - `line 182–184` `rounded-full` uppercase badge (`2026 WireGuard Setup Guide • 60 Seconds`).
  - **Bolted-on dark `#enriched-*` block (`lines 338–343`):** `#enriched-steamos-install-wireguard` injects inline dark slate (`rgba(15,23,42,0.88)`) and a second `#020617` `<pre>` directly between the light Related Guides grid (`308–336`) and the emerald `<aside>` (`345–360`), creating jarring visual whiplash.
- **Cross-Page & Product Truth Inconsistencies (`protected-registry.json`):**
  1. **Pre-launch `iOS` JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`#220/#240`).
  2. **OS-Mismatched Primary CTAs (`lines 212–215, 298–301`):** `"Get Companion PC Scanner"` and `"Download Companion App"` both route to `/download` on a SteamOS/Arch Linux page. `protected-registry.json:2361` confirms Linux has no hosted binaries yet (`nav.js:617` redirects Linux UAs back to `/setup/linux-cli-wireguard`!).
  3. **Hardcoded GBP in `<aside>` (`line 357`):** `"Try 1st Month (£1.99)"` omits `data-price="introStr"` (unlike `line 272`), omits `rel="nofollow"`, and does not disclose the `£12.49/mo` standard renewal rate.
  4. **In-text `UDP 443` vs `AGENTS.md` Principle 2 Ad-Policy Risk (`line 202`):** Properly frames `UDP 443` (`lines 202, 259`) matching shipped `nftables UDP 443 -> 51820` redirect (`protected-registry.json:2514`), though lacks caveat that if a hotel/campus blocks *all* UDP 443 (QUIC), SWEEPR has no TCP 443 fallback. **Crucially, `line 202` prints `"alternate UDP 443 bypass campus Eduroam game port blocks"`** — `"bypass ... blocks"` violates `AGENTS.md` Principle 2 paid-ad/landing-page compliance (`Circumventing Systems`) and must be replaced with `"use alternate UDP 443 over restrictive Eduroam Wi-Fi"`.
  5. **Footer omits `/warrant-canary` (`lines 369–377`)** and `<html lang="en">` (`line 2`) conflicts with `og:locale="en_GB"` (`line 18`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence (`website/setup/steam-deck-vpn.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | `Pass` | `#direct-answer` (`193–199`) immediately delivers the exact `nmcli connection import type wireguard` path and why it survives OTA updates. |
| **B2. Scannability** | `Needs Work` | `9/13` prose blocks exceed `75ch` (`max 100ch`, `median 85ch`); `#enriched-steamos-install-wireguard` (`338–343`) tacks a second disconnected code block onto the bottom of the page. |
| **B3. Plain Language for Jargon** | `Needs Work` | Uses `immutable A/B read-only root partition` (`209`), `pacman` (`209`), `Valve SDR` (`258`), and `TunnelDeck` (`242`) without explaining what Decky Loader is or how a non-Linux gamer gets `.conf` onto the Deck. |
| **B4. Action-Oriented Labels** | `Fail` | `"Get Companion PC Scanner"` (`213`) and `"Download Companion App"` (`299`) misroute SteamOS readers; `"Measure Public Wi-Fi Jitter →"` (`220`) has low visual weight. |
| **B5. User Outcomes Over Features** | `Pass` | Hero (`190`) and FAQ (`279–289`) center on real Deck outcomes: zero battery-draining Electron bloat, surviving SteamOS 3.6/3.7 updates, keeping Moonlight LAN streaming, and zero anti-cheat interference. |
| **B6. Progressive Disclosure** | `Needs Work` | Hides `chmod 600` & `autoconnect no` troubleshooting in `#enriched-steamos-install-wireguard` at the very bottom (`338–343`) instead of right after `nmcli` (`232–240`). |
| **B7. Helpful Friction Microcopy** | `Fail` | Missing 4 essential friction notes: (1) where `~/Downloads/sweepr-lon01.conf` comes from (`/order` -> `/dashboard` export); (2) hotel/campus captive portal splash login *before* `nmcli connection up` (`235`); (3) `TunnelDeck` (`242`) is third-party Decky Loader; (4) `£1.99` intro (`272, 357`) renews at `£12.49/mo` (`14-day` refund window omitted everywhere on page!). |
| **B8. Consistent Voice / Tone** | `Needs Work` | Clean handheld-gamer engineering voice until generic dark banner (`292–306`) and tacked-on `#enriched-*` section (`338–343`). |
| **B9. Conversational "You/Your" Framing** | `Pass` | Consistently addresses `"your Steam Deck OLED or LCD"`, `"your SWEEPR .conf"`, `"your home Wi-Fi"` (`190, 228, 284`). |
| **B10. Eliminate Redundancy** | `Fail` | Repeats `"survives SteamOS OTA updates"` + `NetworkManager` across `#direct-answer` (`195`), `.sweepr-geo-specs` (`201`), snapshot (`207–209`), Section 1 (`226–232`), FAQ (`279–280`), and dark banner (`293`) — 6 repetitions! |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio:** Section 2 table (`249–262`) is genuinely high signal (`Play Environment | MTU & Port | Why It Eliminates Frame Drops`). However, stacking `#direct-answer` (`193`), 3-card `<dl>` (`200`), snapshot (`206`), dark banner (`292`), 6 related cards (`310`), dark `#enriched-*` (`338`), and `<aside>` (`345`) creates 7 boxed chrome sections around 2 short core steps.
- **AI Template Tells:**
  - `rounded-full` uppercase badge (`182–184`).
  - `bg-gradient-to-r from-gray-900 to-gray-800` banner (`292–306`) with light secondary `.btn.btn-big` (`302`).
  - **Bolted-on dark `#enriched-steamos-install-wireguard` (`338–343`):** Light `#fafafa` -> 6 light cards -> sudden dark `rgba(15,23,42,0.88)` card -> light emerald `<aside>` (`345`). Clear post-hoc SEO injection artifact.
- **Live M2 Visual Defects:**
  - `9px / 13px / 29px` fixed `.glass-nav` overlap (`style.css:119`).
  - Mobile table (`249–262`) overflows `335px` vs `292px` at `390px` without `.edge-scroll-mask`.
  - `12` non-prose tap targets `< 24px` (`188, 197, 220, 369–377`).

### Mandatory: What to Delete / Cut
1. **Delete `#enriched-steamos-install-wireguard` (`lines 338–343`):** Fold its single useful command (`chmod 600` + `connection.autoconnect no`) cleanly into Section 1 (`lines 232–243`) and eliminate the dark-in-light visual clash.
2. **Delete dark gradient CTA banner (`lines 292–306`):** Duplicates snapshot (`206–223`) and `<aside>` (`345–360`) word-for-word (`"Zero-Bloat NetworkManager WireGuard That Survives SteamOS Updates"`).
3. **Cut `"Get Companion PC Scanner"` (`line 213`) and `"Download Companion App"` (`line 299`)** -> `/download`: Replace with `"Get SteamOS .conf Keys"` -> `/order?plan=annual` (with `/pricing` or `/dashboard` option).
4. **Cut uppercase tracked pill badge (`lines 182–184`)** and 2 non-handheld/redundant cards from Related Guides (`lines 319–322` `pfsense-opnsense`, `lines 327–330` `virgin-media`) if trimming to 4 high-intent portable/Linux links.
5. **Cut repetitive `"survives SteamOS updates"` phrasing** from at least 3 of the 6 blocks (`207, 232, 293`) to eliminate template repetition.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | Law | Verdict | Evidence & Notes (`steam-deck-vpn.html`) |
|---|---|---|---|---|
| 1 | Perception | Aesthetic-Usability Effect | `Fail` | `#enriched-steamos-install-wireguard` (`338–343`) breaks light-theme visual continuity; `.glass-nav` overlaps `9/13/29px`; mobile table overflows `335/292px`. |
| 2 | Perception | Common Region | `Pass` | `#direct-answer` (`193`), `<pre>` (`230`), table (`249`), and `<aside>` (`345`) maintain distinct regions. |
| 3 | Perception | Proximity | `Needs Work` | `chmod 600` / `autoconnect no` (`338–343`) sits 100 lines away from `nmcli import` (`233`) below Related Guides. |
| 4 | Perception | Prägnanz | `Needs Work` | Alternating light/dark/light footer bands (`292, 308, 338, 345`) raise parsing noise. |
| 5 | Perception | Similarity | `Fail` | Three different secondary CTA button styles (`216` `.btn-ghost`, `302` `.btn.btn-big`, `357` `bg-white border-gray-300`) plus `16px` link (`220`). |
| 6 | Perception | Uniform Connectedness | `Pass` | Numbered `1. -> 2. -> 3.` sections and card borders connect related content cleanly. |
| 7 | Perception | Von Restorff Effect | `Needs Work` | Multiple emerald `.btn-go` CTAs (`212, 298, 356`) plus emerald `<aside>` (`345`) and dark banner (`292`) compete for focus. |
| 8 | Memory/Dec | Choice Overload | `Needs Work` | 3 separate CTA panels + 6 related cards + `#enriched-*` provide too many branching exits before `.conf` import. |
| 9 | Memory/Dec | Chunking | `Needs Work` | `9/13` prose blocks exceed `75ch` at `1440px` (`max 100ch`, `median 85ch`); `nmcli` steps (`232–240`) lack sub-labels separating import vs verify. |
| 10 | Memory/Dec | Cognitive Bias | `Pass` | Avoids unverified Mbps throughput numbers in the table (`249–262`), relying on real MTU/port mechanisms (`1412/1380`, `UDP 443`). |
| 11 | Memory/Dec | Cognitive Load | `Needs Work` | Switching between `MTU 1412` (`195, 234, 258`) and `MTU 1380` (`203, 259–260`) creates ambiguity over which value to run on hotel/campus Wi-Fi. |
| 12 | Memory/Dec | Flow | `Fail` | Primary CTA (`213` `"Get Companion PC Scanner"` -> `/download`) forces a Steam Deck user onto a desktop installer page (`nav.js:617` loops Linux UAs to `/setup/linux-cli-wireguard`). |
| 13 | Memory/Dec | Goal-Gradient | `Pass` | `"60 Seconds"` framing + 3 numbered steps + `/tools/leak-test` (`269`) establish clear progress. |
| 14 | Memory/Dec | Hick's Law | `Needs Work` | 3 CTA choices in snapshot (`212–221`) plus 2 in dark banner (`298–304`) and 2 in `<aside>` (`356–357`). |
| 15 | Memory/Dec | Mental Model | `Needs Work` | Mentions `TunnelDeck` (`242`) without explaining Decky Loader prerequisite, and omits captive-portal sequence (`login first -> toggle WireGuard second`). |
| 16 | Memory/Dec | Miller's Law | `Needs Work` | `9` footer links (`369–377`) and `6` repeating SteamOS OTA mentions overload key takeaways. |
| 17 | Memory/Dec | Peak-End Rule | `Fail` | Ends with bolted-on dark `#enriched-*` block (`338–343`) and hardcoded `£1.99` `<aside>` (`357`) without `£12.49/mo` renewal or 14-day refund clarity. |
| 18 | Memory/Dec | Selective Attention | `Pass` | Code block (`230`) and MTU table (`249`) draw the eye to actionable values. |
| 19 | Memory/Dec | Serial Position | `Needs Work` | First CTA (`213`) pushes irrelevant PC Scanner; last section before `<aside>` (`338`) is an unstyled dark SEO patch. |
| 20 | Memory/Dec | Working Memory | `Fail` | `line 233` references `~/Downloads/sweepr-lon01.conf` without telling users how to generate/download it from `/dashboard` after `/order`. |
| 21 | Memory/Dec | Zeigarnik Effect | `Pass` | `1. -> 2. -> 3.` + browser leak check (`269`) creates clear step completion drive. |
| 22 | System | Doherty Threshold | `Pass` | Fast static HTML + `speculationrules` (`382–416`). |
| 23 | System | Fitts's Law | `Fail` | `12` targets `< 24×24px` and `13 < 44×44px` at `390px` (`188` `244×16px`, `197` `280.6×16px`, `220` `165.7×16px`, footer `20px` high). |
| 24 | System | Jakob's Law | `Pass` | Follows standard setup guide structure with `#direct-answer`, CLI block, table, and FAQ. |
| 25 | System | Occam's Razor | `Fail` | Dark banner (`292–306`) and bolted-on `#enriched-steamos-install-wireguard` (`338–343`) add redundant DOM nodes and visual noise. |
| 26 | System | Paradox of Active User | `Needs Work` | Gamers jumping straight to `Konsole` (`233`) won't know where to get `.conf` or why `1412` vs `1380` differs on hotel Wi-Fi. |
| 27 | System | Pareto Principle | `Pass` | Prioritizes `nmcli` persistent import (zero rootfs unlock) over ephemeral `wg-quick` installs. |
| 28 | System | Parkinson's Law | `Pass` | `"60 Seconds"` expectation (`183`) and single `nmcli` command set keep setup brisk. |
| 29 | System | Postel's Law | `Needs Work` | `<aside>` (`357`) hardcodes `£1.99` without `data-price`, ignoring user's selected currency from `#currencySelectorMount`. |
| 30 | System | Tesler's Law | `Needs Work` | Leaves `autoconnect` vs hotel captive-portal conflict and MTU selection (`1412` vs `1380`) on the user instead of providing a crisp rule-of-thumb. |
| 31 | Interaction | Information Scent | `Fail` | `"Get Companion PC Scanner"` (`213`) and `"Download Companion App"` (`299`) contradict a handheld SteamOS workflow. |
| 32 | Interaction | Visibility of System Status | `Pass` | Includes `wg show` (`238`) and browser leak test (`269`) to confirm handshake and egress IP. |
| 33 | Interaction | Error Prevention | `Fail` | Omits captive-portal login warning (turning WireGuard on *before* hotel Wi-Fi splash auth locks out the portal), omits `chmod 600` (`341`) until the bottom, and omits `14-day refund` / `£12.49/mo` renewal microcopy. |
| 34 | Interaction | Fogg Behavior Model | `Needs Work` | High Motivation (campus/hotel Wi-Fi packet loss), blocked by missing `.conf` source link and OS-mismatched `/download` CTA. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery:* Captures high-intent Steam Deck / Eduroam / hotel Wi-Fi searchers.
  - *Trial/Checkout:* **Broken** — Primary CTAs (`213, 299`) route to `/download` instead of `/order`; `line 357` links `/order?plan=monthly&offer=intro` without `rel="nofollow"`, without `data-price`, and without disclosing `£12.49/mo` renewal.
  - *Onboarding/Activation:* `nmcli` assumes `~/Downloads/sweepr-lon01.conf` already exists (`233`) without linking `/dashboard` export or explaining the 3-seat share across Deck + PC + phone (`272`).
  - *Habit/Retention:* Good `Moonlight`/`Sunshine` LAN exclusion tip (`284`) and `/tools/leak-test` verification (`269`).
- **4 SaaS Concepts:**
  - *TTV:* Strong 3-line `nmcli` import, delayed by missing `.conf` generation link and contradictory `1412` vs `1380` MTU guidance.
  - *Self-Serve to Support Handoffs:* Separating `#enriched-steamos-install-wireguard` (`338–343`) from Section 1 (`230–243`) forces users to scroll past Related Guides to find `chmod 600` troubleshooting.
  - *Lifecycle Messaging Alignment:* Hardcoded `£1.99` at `357` vs `data-price="introStr"` at `272`.
  - *Involuntary Churn Prevention:* Missing 14-day refund guarantee and 0% renewal hike reassurance on the entire page (`0` mentions in body!).
- **`1440 / 768 / 390` Responsiveness:**
  - Fixed `.glass-nav` clips `<article>` by `9px / 13px / 29px`.
  - Table (`249–262`) overflows `335px / 292px` at `390px` without `.edge-scroll-mask`.
  - `9/13` prose blocks `>75ch` at `1440px` (`max 100ch`, `median 85ch`).
- **Privacy / Legal Irony Check:** Canonical `SWEEPR VPN (UK Sole Trader)` (`33, 188, 367`); GA4 `G-7D28EEMNXX` (`45–51`) aligned with `privacy.html`; zero forbidden claims (`AmneziaWG`, `TCP 443`, `Rust/Tauri`). **Ad-Policy Compliance (`AGENTS.md` Principle 2):** `line 202` (`"alternate UDP 443 bypass campus Eduroam game port blocks"`) triggers `"Circumventing Systems"` risk via `"bypass ... blocks"` phrasing; replace with `"use alternate UDP 443 over restrictive Eduroam Wi-Fi"`.
- **OS-Aware Edge States:** Fails Linux/SteamOS edge state: pushes Windows/macOS `"Companion PC Scanner"` (`213, 299`); `nav.js:617` loops Linux desktop UAs to `/setup/linux-cli-wireguard` instead of `.conf` provisioning.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` (`49c`), `<meta description>` (`148c`), `#direct-answer` (`46` words), `0` `FAQPage`/`HowTo`.
  - `<html lang="en">` (`2`) mismatches `og:locale="en_GB"` (`18`).
  - Stale asset hashes (`style.css?v=a5eea768`, `pricing-config.js?v=d45fc2a8`, `nav.js?v=e9ff01fc`).
  - WCAG 2.2 AA: `12` targets `< 24×24px` at `390px`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Hero H1 & Lead (`lines 186, 190`)
- **Before:**
  - H1 (`186`): `SteamOS & Steam Deck WireGuard Setup (No Root Unlock)`
  - Lead (`190`): `Eliminate hotel, train, and campus Wi-Fi packet loss on your Steam Deck OLED or LCD. Import SWEEPR VPN directly into SteamOS NetworkManager without unlocking the read-only root filesystem.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Keep `"No Root Unlock"` USP while adding UDP 443 campus/hotel firewall traversal and zero-Electron battery advantage.
  - *Round 2 (Critique — Pillar A + B1–B10):* Remove generic `"Eliminate"` hype (`B3`/`Pillar A`), anchor with concrete mechanisms (`NetworkManager`, `UDP 443`, `1412/1380 MTU`).
  - *Round 3 (Refine — Critic Approved):* Distinct SteamOS voice, passes Swap Test cleanly.
- **A-Grade Final Iterated Rewrite:**
  - **H1:** `Steam Deck & SteamOS WireGuard Setup (Zero Root Unlock)`
  - **Lead:** `Keep your SteamOS A/B system partition locked and skip battery-draining Electron apps. Import SWEEPR's .conf straight into NetworkManager with UDP 443 campus traversal so your OLED or LCD Deck stays connected across OS updates.`

### Item 2: `#direct-answer` (`line 195`) — *Word-Count Locked (`40–60` words)*
- **Before (`46` words):**
  `Import your SWEEPR profile directly into SteamOS NetworkManager via nmcli connection import type wireguard without running sudo steamos-readonly disable. Stored persistently inside /etc/NetworkManager/system-connections/, the encrypted tunnel survives every SteamOS OTA update intact and supports low-jitter MTU 1412 toggling cleanly from Desktop Mode or Decky Gaming Mode.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Resolve the `1412` vs `1380` MTU contradiction directly inside `#direct-answer` (`1412` fibre, `1380` hotel/campus/5G).
  - *Round 2 (Critique — Pillar A + B3 + CI Gate):* Confirm exact `40–60` word budget and keep `<30%` 5-gram overlap vs sibling setup pages.
  - *Round 3 (Refine — Critic Approved):* Exact `45` words; crystal-clear persistent path and MTU split.
- **A-Grade Final Iterated Rewrite (`45` words):**
  `Import your exported SWEEPR .conf into SteamOS Desktop Mode using nmcli connection import type wireguard without unlocking steamos-readonly. Saved in /etc/NetworkManager/system-connections/, the tunnel persists across SteamOS updates; use MTU 1412 on home fibre or MTU 1380 on UDP 443 over Eduroam, hotels, and 5G hotspots.`

### Item 3: Snapshot Card CTA & Trust Microcopy (`lines 207–222`)
- **Before:**
  - Heading (`207`): `Zero-Rootfs-Unlock WireGuard That Survives SteamOS OTA Updates`
  - Primary CTA (`213`): `Get Companion PC Scanner` (`-> /download`)
  - Secondary CTA (`217`): `Handheld + Desktop (£74.99) →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Pivot primary CTA to SteamOS `.conf` export (`/order?plan=annual`) and cut the em-dash in body (`209`).
  - *Round 2 (Critique — B4, B7):* Add 3-device share clarity (Deck + PC + phone), 14-day refund pledge, and `£12.49/mo` renewal transparency on the intro link.
  - *Round 3 (Refine — Critic Approved):* Zero OS mismatch; concise, scannable action labels.
- **A-Grade Final Iterated Rewrite:**
  - **Heading:** `One Persistent .conf File for Your Steam Deck, PC, and Phone`
  - **Body:** `Valve overwrites /usr packages on major SteamOS upgrades, wiping manual installs. Importing SWEEPR into NetworkManager preserves your keys across updates with zero background CPU bloat, covering 3 devices from <span data-price="annualPerMonthStr">£6.25</span>/mo with a 14-day refund guarantee and 0% renewal hikes.`
  - **Primary CTA:** `Get SteamOS .conf Keys →` (`/order?plan=annual`)
  - **Secondary CTA:** `Try Month 1 (<span data-price="introStr">£1.99</span>, renews <span data-price="monthlyStr">£12.49</span>/mo)` (`/order?plan=monthly&offer=intro`)

### Item 4: Captive Portal & `TunnelDeck` Friction Microcopy (`lines 233–243`)
- **Before (`242`):**
  `Once imported, you can toggle the tunnel anytime from the KDE Plasma tray Wi-Fi applet in Desktop Mode—or install the open-source TunnelDeck plugin inside Decky Loader to flip WireGuard on and off directly from the Quick Access Menu inside Gaming Mode.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fold `chmod 600` + `autoconnect no` from deleted `#enriched-*` (`341–342`) here, plus captive-portal ordering (`splash login first, WireGuard second`).
  - *Round 2 (Critique — B3, B7, Error Prevention):* Explicitly label `TunnelDeck` as a community Decky Loader plugin (not SWEEPR-maintained) and link `/order` -> `/dashboard` for `.conf` download.
  - *Round 3 (Refine — Critic Approved):* Prevents both hotel portal lockouts and missing-`.conf` dead ends.
- **A-Grade Final Iterated Rewrite:**
  `Download your .conf from your SWEEPR dashboard after signup to ~/Downloads/sweepr-lon01.conf, then run chmod 600 on the generated .nmconnection file and keep autoconnect off. On hotel or campus captive portals, sign in through the browser first before toggling WireGuard on—either from the KDE tray or the community Decky Loader TunnelDeck plugin.`

### Item 5: `.sweepr-geo-specs` Ad-Policy `"bypass ... blocks"` Wording (`line 202`)
- **Before (`line 202`):**
  `Low-jitter 10Gbps UK/EU/US POPs plus alternate UDP 443 bypass campus Eduroam game port blocks.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace `"bypass campus Eduroam game port blocks"` (`AGENTS.md` Principle 2 `"Circumventing Systems"` risk) while preserving `UDP 443` and `Eduroam` technical context.
  - *Round 2 (Critique — Pillar A, B3, Policy):* Keep concise `<dd>` formatting and leave `#direct-answer` (`line 195`, `45w`) untouched inside `40–60` words.
  - *Round 3 (Refine — Critic Approved):* Policy-compliant, plain, accurate.
- **A-Grade Final Iterated Rewrite (`line 202`):**
  `Low-jitter 10Gbps UK/EU/US POPs that use alternate UDP 443 over restrictive Eduroam Wi-Fi.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: AGENTS_MD_AD_POLICY]` — `line 202` states `"alternate UDP 443 bypass campus Eduroam game port blocks"`; replace `"bypass ... blocks"` with `"use alternate UDP 443 over restrictive Eduroam Wi-Fi"` per `AGENTS.md` Principle 2 (`Circumventing Systems` ad-policy safety).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Edits to `<title>`, `#direct-answer` (`46w` -> `45w`), and deleting `#enriched-steamos-install-wireguard` (`338–343`) require `node scripts/ci-seo-quality-gate.mjs` check (`5-gram <30%`, `#direct-answer 40–60w`).

---

## 9. Actionable Fixes
1. **[P1] Replace Ad-Policy-Risky `"bypass ... blocks"` Wording (`line 202`)** — `Effort: Low` | `Impact: High` — `website/setup/steam-deck-vpn.html:202`. Replace `"alternate UDP 443 bypass campus Eduroam game port blocks"` with `"use alternate UDP 443 over restrictive Eduroam Wi-Fi"` per `AGENTS.md` Principle 2.
2. **[P1] Delete `#enriched-steamos-install-wireguard` (`338–343`) & fold `chmod 600` / `autoconnect no` + captive-portal warning into Section 1 (`232–243`)** — `Effort: Low` | `Impact: High` — `website/setup/steam-deck-vpn.html:232–243, 338–343`. Eliminates visual dark/light whiplash and prevents hotel portal lockouts.
3. **[P1] Fix `.glass-nav` `9/13/29px` overlap & wrap mobile table (`249–262`) in `.edge-scroll-mask`** — `Effort: Low` | `Impact: High` — `website/setup/steam-deck-vpn.html:178, 248–263` (`website/style.css:119`). Stops header clipping and `335/292px` mobile table overflow.
4. **[P1] Replace `"Get Companion PC Scanner"` / `"Download Companion App"` CTAs (`213, 299`) with `/order` `.conf` acquisition & fix hardcoded `£1.99` in `<aside>` (`357`)** — `Effort: Low` | `Impact: High` — `website/setup/steam-deck-vpn.html:212–218, 298–304, 357`. Add `data-price="introStr"`, `rel="nofollow"`, and `£12.49/mo` renewal + 14-day refund disclosure.
5. **[P1] Reconcile `MTU 1380` (`203`) vs `MTU 1412` (`195, 234`), sync stale asset hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`), and remove/qualify `iOS` in JSON-LD (`33`)** — `Effort: Low` | `Impact: Med` — `website/setup/steam-deck-vpn.html:33, 41–43, 195, 203, 234`.
6. **[P2] Delete dark banner (`292–306`), remove pill badge (`182–184`), enlarge `< 24px` mobile links (`188, 197, 220, 369–377`), and cap desktop prose at `max-w-[70ch]`** — `Effort: Med` | `Impact: Med` — `website/setup/steam-deck-vpn.html:182–188, 197, 220, 292–306, 369–377`.
