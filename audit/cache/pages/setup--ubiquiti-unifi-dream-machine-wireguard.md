# Audit: `setup--ubiquiti-unifi-dream-machine-wireguard`

## 1. Header Metadata
- **Slug:** `setup--ubiquiti-unifi-dream-machine-wireguard`
- **URL Route:** `/setup/ubiquiti-unifi-dream-machine-wireguard`
- **File Path:** `website/setup/ubiquiti-unifi-dream-machine-wireguard.html` (`331` lines)
- **Category:** `landing-seo` (`inline-dark` template)
- **Overall Grade:** `D+`
- **Pillar Grades:** Pillar A: `C-` | Pillar B: `C-` | Pillar C: `D` | Pillar D: `D+` | Pillar E: `D`
- **Viewport Status (`M2` Chrome 158 CDP):**
  - HTTP `200`, horizontal page overflow `0 / 0 / 0`, nav overlap `0 / 0 / 0` (`1440 / 768 / 390`), `navHeight: 77px / 160.6px / 77px` (**`768px` `navHeight: 160.6px`** — `.nav-links` wraps to 2 rows, `firstMainChildTop: 202.6px`)
  - **Desktop prose width (`1440px`):** `7 / 9` blocks exceed `75ch` (`max 127ch`, `median 94ch`)
  - **Mobile tap targets (`390px`):** `1` non-prose target `< 24×24px` (`a#eeat-author-byline` link `277.3×22px`), `3 < 44×44px` (includes `a.brand` `116.2×30.9px` and `#direct-answer` link `266.3×40.6px`), `0` spacing collisions (`39` total interactive); at `1440/768px`, `7` nav/inline targets `< 44px` (`2` `< 24px`)
  - **Mobile table (`390px`):** `1` table (`183–197`), **`scrollWidth: 439px` vs `350px` parent (`overflowsParent: true`, `withoutMaskCount: 1` — lacks `.edge-scroll-mask`)**
  - **Live M2 Human-UA Bugs (`inline-dark` omits `style.css` & `tailwind.min.css`):**
    1. `nav.js:173-199` injects unstyled `.sweepr-pre-copy` button below `<pre>` (`201–211`) rendering **both** `.icon-copy` and `.icon-check` SVGs visible at **`39×39px`** each
    2. `nav.js:652` `#mobileInstallHelperSheet` lacks Tailwind fixed classes and drops into `position: static` flow below `<footer>`
  - **Asset hash drift:** `nav.js?v=e9ff01fc` (`line 294`) is stale vs disk `91af9eb5`; omits `pricing-config.js` and `style.css` entirely

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 139` H1 (`Ubiquiti UniFi Dream Machine (UDM-Pro / UDM-SE / UDR) WireGuard Setup`): generic hardware list — works identically for Proton, Mullvad, or NordVPN.
  - `lines 213–220` Policy-Based Routing (`IoT TV VLAN` vs `Work MacBook Pro`, `DHCP Service Management -> 10.64.0.1` override, `wg show wgclt1`): strong mechanism specificity, though `lines 155–179` (`.grid-3` + `.cta-strip`) feel templated and misrouted (`"Get Desktop Client"`).
- **Proof of Work Gaps:**
  - **Unverified benchmark claim (`lines 158, 182, 188, 193–195`):** Table column header explicitly claims **`"Tested WireGuard Client Rate"`** (`750–900 Mbps` UDM-Pro/SE, `500–580 Mbps` UCG-Ultra, `240–300 Mbps` UDR) without hardware/date/payload capture or `Pending Capture` disclosure (`protected-registry.json:2585`, P2-1 / P3-3 / ACT#313).
  - Zero UniFi Network 8.x/9.x Web UI screenshots (`Settings -> Teleport & VPN -> VPN Client` or `Traffic Routes`) and zero real `wg show wgclt1` terminal output.
- **Mechanism Over Adjectives:** Good UniFi-specific edge details (`wgclt1`, stripping `::/0` when WAN lacks IPv6 so UniFi's `.conf` schema validator doesn't reject the file at `200, 225`, stripping inline `#` comments & `MTU =` at `225`, overriding VLAN `dnsmasq` to `10.64.0.1` at `218`). **However:**
  - **Literal Markdown Backticks (`line 141`):** Lead `<p class="lead">` renders raw backticks literally: `` (`Settings -> VPN -> VPN Client`) ``!
  - **Internal MTU vs MSS Terminology Conflict (`line 152` vs `line 219`):** `.sweepr-geo-specs` (`line 152`) says **`"Match WAN MSS clamping (1412 PPPoE / 1420 DHCP)"`** — `1412` and `1420` are **MTU** values, not MSS! Setting MSS Clamping to `1412` on PPPoE breaks frames; `line 219` correctly specifies **`MSS Clamping to Custom 1352`** (`1412 - 60` IPv4+TCP/WG headroom, or `1352` PPPoE MSS).
  - **Contradiction in `<pre>` (`line 201`):** Comment inside `<pre>` (`# Clean UniFi-ready sweepr-lon01.conf (no inline comments):`) uses a `#` comment right after warning at `225` that UniFi rejects `#` comments! A user pasting lines `201–211` into a `.conf` file could trigger the exact parser rejection warned against!
- **AI Clichés & Formatting Tells:**
  - `1` em-dash (`line 217`).
  - `line 138` pill badge (`rounded-full` `UniFi OS 4.x Gateway Setup Guide • WireGuard 10Gbps`).
  - `line 248` `"AlmaLinux 9 enterprise gateway"` in link list.
- **Cross-Page & Product Truth Inconsistencies (`protected-registry.json`):**
  1. **Wrong JSON-LD Download URL & Pre-launch `iOS` (`line 25`):** `SoftwareApplication` uses legacy root alias `https://sweeprvpn.com/SWEEPRVPN.exe` (canonical is `/download/SWEEPRVPN.exe`) and lists `iOS` without pre-launch qualifier (`#220/#240`).
  2. **Hardcoded GBP & Missing `pricing-config.js` (`line 107`):** Nav hardcodes `Pricing (£1.99 Trial)` with no `#currencySelectorMount`; body has **zero pricing disclosure** (`0` mention of `£74.99/yr`, `£48.99/6mo`, `£12.49/mo` renewal, or `14-day refund`), and `<aside>` (`261–273`) links only to `/tools/leak-test` + `/tools/smart-tv-tracking-check` with no `/order` checkout path!
  3. **Misleading Top Nav & `.cta-strip` CTAs (`lines 106, 110, 176`):** Nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download` instead of `/tools/whats-on-my-wifi`; `.cta-strip` (`176`) pushes `"Get Desktop Client"` (`-> /download`) on a UniFi Dream Machine router page.
  4. **3-Seat + Unlimited Router Ambiguity (`line 177`):** `"Explore Router + 2 Devices"` implies the limit accurately but fails to explain that unlimited Smart TVs/devices behind `wgclt1` consume only 1 of the 3 seats (`protected-registry.json:2485-2486`).
  5. **Footer omits `/terms` and `/warrant-canary` (`lines 278–292`)** and has a bare stray `|` before `Google Preferred Sources` (`290`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence (`website/setup/ubiquiti-unifi-dream-machine-wireguard.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | `Pass` | `#direct-answer` (`142–148`) summarizes UniFi OS 3.x/4.x upload path, per-VLAN Traffic Routes, and `10.64.0.1` DHCP DNS override immediately. |
| **B2. Scannability** | `Fail` | `7/9` prose blocks exceed `75ch` (`max 127ch`, `median 94ch`); `lines 238–258` dump **19 ungrouped cross-links** in a flat `<ul>`; `.grid-3` (`155–168`) repeats `<dl>` (`149–153`). |
| **B3. Plain Language for Jargon** | `Needs Work` | Mixes up `MSS clamping (1412 PPPoE / 1420 DHCP)` (`152`) vs `Custom 1352` (`219`); assumes user understands UniFi `schema validator` (`200`) and `dnsmasq` WAN DNS bypass (`218`) without quick plain-English outcome framing. |
| **B4. Action-Oriented Labels** | `Needs Work` | `"Get Desktop Client"` (`176`) and `"Explore Router + 2 Devices"` (`177`) misroute a UDM admin; `"Audit Guest TVs"` (`270`) is clearer than `"Free 30s Wi-Fi Scanner"` (`106` linking to `/download`). |
| **B5. User Outcomes Over Features** | `Pass` | `lines 213–218` nails the real dual-VLAN outcome: isolate Smart TVs on an IoT VLAN with ACR blocking while keeping Work MacBook Zoom/corporate SSO on direct WAN1. |
| **B6. Progressive Disclosure** | `Needs Work` | Forces UDM-Pro/SE/UDR benchmark table (`183–197`) before Step 1 `.conf` upload (`199`), and dumps 19 unrelated links (`238–258`) including `AlmaLinux 9`, `FreeBSD 14`, and `Steam Deck`. |
| **B7. Helpful Friction Microcopy** | `Fail` | (1) `line 201` includes a `#` comment inside the "no inline comments" `<pre>` block; (2) no instruction on where to download the `.conf` (`Upload your exported .conf` assumes user already bought and generated it); (3) zero pricing/14-day refund/3-seat+unlimited-VLAN terms anywhere in the main flow. |
| **B8. Consistent Voice / Tone** | `Needs Work` | Strong UniFi network-engineer voice interrupted by generic `"Need Instant Wi-Fi Reconnaissance..."` `.cta-strip` (`172–178`) and raw backticks (`141`). |
| **B9. Conversational "You/Your" Framing** | `Pass` | Direct second-person framing (`"your exported .conf"`, `"your IoT TV VLAN"`, `"your Work MacBook Pro"`). |
| **B10. Eliminate Redundancy** | `Fail` | `.grid-3` (`155–168`) repeats `<dl>` (`149–153`) (`UDM Pro/SE`, `Traffic Routes`, `Teleport & VPN Client`); `750–900 Mbps` is repeated at `158`, `182`, and `193`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio:** Poor above the fold (`149–168` duplicates 3 stat boxes right beneath 3 `<dl>` boxes) and poor at the bottom (`236–259` 19-link bullet dump).
- **AI Template Tells:**
  - `rounded-full` pill badge (`138`).
  - Dual stacked 3-column bento grids (`149–153` `<dl>` + `155–168` `.grid-3`).
  - Unstyled legacy `inline-dark` shell omitting `style.css` and `tailwind.min.css`.
- **Live M2 Visual Defects:**
  - **Broken `<pre>` copy button (`nav.js:173-199`):** Unstyled gray button below `<pre>` (`201–211`) with **two simultaneous `39×39px` SVGs** under real human UA.
  - **Broken `#mobileInstallHelperSheet` (`nav.js:652`):** Drops into static flow below `<footer>` on mobile iOS/Android UAs.
  - **`768px` header wrap (`navHeight: 160.6px`):** `.nav-links` wraps to two rows at tablet width (`768px`, vs `77px` at `1440px`/`390px`).
  - **Mobile table overflow (`183–197`):** `439px` vs `350px` parent at `390px` (`overflowsParent: true`, `withoutMaskCount: 1`).
  - **Raw markdown backticks (`141`):** `` `Settings -> VPN -> VPN Client` `` rendered visibly.

### Mandatory: What to Delete / Cut
1. **Delete duplicate `.grid-3` (`lines 155–168`):** Purely repeats `.sweepr-geo-specs` `<dl>` (`149–153`) and duplicates unverified `750–900 Mbps` (`158`).
2. **Cut `15` of the `19` cross-links (`lines 238–258`):** Keep 4 directly relevant UniFi/VLAN/TV guides (`openwrt-wireguard-router`, `guides/fix-wireguard-mtu-fragmentation-pppoe`, `guides/stop-samsung-smart-tv-acr-tracking`, `tools/smart-tv-tracking-check`) and cut unrelated `almalinux-9`, `freebsd-14`, `steam-deck`, `windows-11`, `synology-nas`, `gigaclear`, `eduroam`, etc.
3. **Cut the `#` comment inside `<pre>` (`line 201`):** Move `# Clean UniFi-ready sweepr-lon01.conf` to an HTML label above `<pre>` so copying the `.conf` doesn't trip UniFi's parser (`225`).
4. **Cut `"Tested WireGuard Client Rate"` (`line 188`)** -> replace with `"Expected SoC WireGuard Ceiling (Pending Capture)"` (`protected-registry.json:2585`).
5. **Cut literal backticks (`line 141`)** and replace with `<code>Settings &rarr; Teleport &amp; VPN &rarr; VPN Client</code>`.
6. **Cut `"Get Desktop Client"` (`line 176`)** in `.cta-strip` -> replace with `"Get UniFi .conf Keys"` (`/order?plan=annual`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | Law | Verdict | Evidence & Notes (`ubiquiti-unifi-dream-machine-wireguard.html`) |
|---|---|---|---|---|
| 1 | Perception | Aesthetic-Usability Effect | `Fail` | Live human-UA `<pre>` dual-SVG `39×39px` copy bug (`nav.js:173-199`), static `#mobileInstallHelperSheet`, `439/350px` mobile table overflow, and literal backticks (`141`). |
| 2 | Perception | Common Region | `Pass` | `.card`, `.stat-box`, `.cta-strip`, and `.journey-card` group content clearly. |
| 3 | Perception | Proximity | `Needs Work` | `.sweepr-geo-specs` (`149–153`) and `.grid-3` (`155–168`) stack adjacent identical-looking boxes; `19` links (`238–258`) sit ungrouped in one `.card`. |
| 4 | Perception | Prägnanz | `Needs Work` | Duplicate 3-box rows (`149–168`) and 19-item link wall (`238–258`) add structural clutter. |
| 5 | Perception | Similarity | `Needs Work` | `.sweepr-geo-specs` (`149–153`) and `.grid-3` (`155–168`) both use `.stat-box` class for different roles (feature spec vs metric); nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download` instead of scanner tool. |
| 6 | Perception | Uniform Connectedness | `Pass` | FAQ cards (`223–234`) and `.journey-card` (`261–273`) bind titles, text, and actions inside coherent borders. |
| 7 | Perception | Von Restorff Effect | `Needs Work` | Emerald `.btn` appears in nav (`110`), `.cta-strip` (`176`), and `.journey-card` (`269`), while `176` pushes the wrong desktop download action. |
| 8 | Memory/Dec | Choice Overload | `Fail` | `19` cross-links (`238–258`) + `12` footer links (`279–291`) + dual bento grids overwhelm decision making. |
| 9 | Memory/Dec | Chunking | `Fail` | `7/9` prose blocks exceed `75ch` (`max 127ch`, `median 94ch`); 19-link list (`238–258`) has zero thematic grouping. |
| 10 | Memory/Dec | Cognitive Bias | `Fail` | `"Tested WireGuard Client Rate"` (`188`) asserts empirical testing that `protected-registry.json:2585` confirms is `Pending Capture`. |
| 11 | Memory/Dec | Cognitive Load | `Needs Work` | Conflicting `MSS clamping (1412/1420)` (`152`) vs `MSS Clamping Custom 1352` (`219`) creates technical confusion. |
| 12 | Memory/Dec | Flow | `Fail` | Primary CTA (`176` `"Get Desktop Client"`) sends a UniFi router admin to `/download` (`.exe`/`.dmg`) with zero `/order` -> `/dashboard` `.conf` export path on the entire page! |
| 13 | Memory/Dec | Goal-Gradient | `Pass` | `1. Upload .conf -> 2. Traffic Routes -> Leak Test` establishes sequential completion. |
| 14 | Memory/Dec | Hick's Law | `Needs Work` | `19` ungrouped related links (`238–258`) + `5` nav links + `2` CTA pairs slow navigation. |
| 15 | Memory/Dec | Mental Model | `Fail` | Calling `1412/1420` "MSS clamping" (`152`) violates TCP/IP mental models (those are MTU values; MSS is `1352` at `219`). |
| 16 | Memory/Dec | Miller's Law | `Fail` | `19` links in one list (`238–258`) and `12` footer links (`279–291`) far exceed 7-item working memory bounds. |
| 17 | Memory/Dec | Peak-End Rule | `Needs Work` | Ends with `<aside>` (`261–273`) testing leaks/TVs without offering a router subscription CTA or confirming unlimited IoT VLAN protection under 1 seat. |
| 18 | Memory/Dec | Selective Attention | `Pass` | `#direct-answer` (`142`) and `<pre>` (`201`) draw attention to the key UniFi path. |
| 19 | Memory/Dec | Serial Position | `Needs Work` | Above-fold `.cta-strip` (`176`) pushes desktop client; `<aside>` (`269–270`) omits `/order` conversion path. |
| 20 | Memory/Dec | Working Memory | `Fail` | `<UDM_CLIENT_PRIVATE_KEY>` (`203`) assumes user already holds a SWEEPR `.conf` without explaining where to buy/export it; `#` comment at `201` contradicts `225`. |
| 21 | Memory/Dec | Zeigarnik Effect | `Pass` | `Test VLAN Egress →` (`269`) and `Audit Guest TVs` (`270`) prompt post-config verification. |
| 22 | System | Doherty Threshold | `Pass` | Static `inline-dark` HTML with `speculationrules` (`295–329`) renders instantly. |
| 23 | System | Fitts's Law | `Needs Work` | `1` target `< 24px` (`140` `277.3×22px`) and `3 < 44px` at `390px` (`7 < 44px` at `1440/768px`); `<pre>` copy button renders broken `39×39px` dual-SVG button under human UA (`nav.js:173-199`). |
| 24 | System | Jakob's Law | `Needs Work` | `inline-dark` template omits the shared currency selector (`pricing-config.js`) and `style.css` copy-button styling used on `glass-nav/TW` pages. |
| 25 | System | Occam's Razor | `Fail` | Dual 3-card grids (`149–168`) and 19-link dump (`238–258`) bloat the page unnecessarily. |
| 26 | System | Paradox of Active User | `Fail` | A UDM user jumping straight to `<pre>` (`201–211`) will copy line `201`'s `#` comment—causing the exact UniFi parser rejection warned about at line `225`! |
| 27 | System | Pareto Principle | `Pass` | Focuses rightly on VLAN Traffic Routes (`IoT TV VLAN` vs `Work Mac`) rather than whole-home forced tunneling. |
| 28 | System | Parkinson's Law | `Needs Work` | No setup time estimate anywhere in hero/badge (`unlike 2-minute / 60-second` on sibling setup pages). |
| 29 | System | Postel's Law | `Fail` | Hardcodes GBP `Pricing (£1.99 Trial)` (`107`) without `pricing-config.js` or multi-currency support. |
| 30 | System | Tesler's Law | `Needs Work` | Makes users hand-edit `.conf` to strip `::/0`, `#` comments, and `MTU =` (`200, 225`) without clearly flagging whether SWEEPR's portal `.conf` export already includes or omits them. |
| 31 | Interaction | Information Scent | `Fail` | Nav `"Free 30s Wi-Fi Scanner"` (`106`) links to `/download` instead of `/tools/whats-on-my-wifi`; `.cta-strip` (`176`) links `"Get Desktop Client"` on a UDM router page. |
| 32 | Interaction | Visibility of System Status | `Pass` | Mentions `wg show wgclt1` (`219`) and `/tools/leak-test` (`146, 269`) for live verification. |
| 33 | Interaction | Error Prevention | `Fail` | Includes `#` comment inside UniFi `<pre>` (`201` vs `225`), confuses `MSS` (`152` `1412/1420`) vs `1352` (`219`), and omits `dnsmasq` DNS warning visibility until bullet 3 (`218`). |
| 34 | Interaction | Fogg Behavior Model | `Needs Work` | High motivation (isolate noisy Smart TVs on IoT VLAN), but zero direct `/order` `.conf` conversion CTA and broken `<pre>` copy button create friction. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery:* Strong UDM-Pro/UDM-SE/UDR VLAN search intent.
  - *Signup & Trial/Checkout:* **Absent/Misrouted** — Zero `/order` links on the entire page! `.cta-strip` (`176–177`) sends to `/download` and `/pricing`, and `<aside>` (`269–270`) sends only to tools.
  - *Onboarding & Activation:* `#` comment in `<pre>` (`201`) + missing `.conf` source instruction + `152` vs `219` `MSS` conflict risk activation failure.
  - *Habit/Retention:* Strong IoT VLAN + Work Mac split (`215–218`) + `/tools/smart-tv-tracking-check` (`270`).
- **4 SaaS Concepts:**
  - *TTV:* Delayed by missing `.conf` download flow and `MTU`/`MSS` ambiguity.
  - *Self-Serve to Support Handoffs:* FAQ (`222–234`) answers UniFi `.conf` rejection (`225`), multi-tunnel `wgclt1/2` (`229`), and Teleport coexistence (`233`) well.
  - *Lifecycle Messaging Alignment:* Hardcoded GBP (`107`), zero pricing disclosure in body, zero `pricing-config.js`.
  - *Involuntary Churn Prevention:* Zero mention of 14-day refund or 0% Year-2 renewal hike.
- **`1440 / 768 / 390` Responsiveness:**
  - `0px` nav overlap and `0px` page overflow across `1440 / 768 / 390`, **but `768px` header wraps to `navHeight: 160.6px`** (vs `77px` at `1440px`/`390px`), and mobile table (`183–197`) overflows `439px` vs `350px` without `.edge-scroll-mask`.
  - Desktop prose (`1440px`) hits `127ch` (`7/9 >75ch`, `median 94ch`).
  - Live human-UA `<pre>` dual-SVG `39×39px` bug (`nav.js:173-199`) and static `#mobileInstallHelperSheet` (`nav.js:652`).
- **Privacy / Legal Irony Check:** Canonical `SWEEPR VPN (UK Sole Trader)` (`98, 277`), GA4 `G-7D28EEMNXX` (`90–95`). **Footer (`278–292`) omits `/terms` and `/warrant-canary`**, and has stray `|` (`290`).
- **OS-Aware Edge States:** Fails router/non-Windows framing (`106` `/download` for Wi-Fi Scanner, `176` `"Get Desktop Client"`, `25` `/SWEEPRVPN.exe`).
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` (`52c`), `<meta description>` (`148c`), `#direct-answer` (`50` words), `0` `FAQPage`/`HowTo` (note: separate `SoftwareApplication` `25`, `BreadcrumbList` `97`, `TechArticle` `98` JSON-LD blocks).
  - `nav.js?v=e9ff01fc` (`294`) stale vs `91af9eb5`.
  - WCAG 2.2 AA: `1` mobile tap target `< 24px` (`140` `22px` tall) plus broken human-UA `<pre>` button (`39×39px` icons).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Lead Paragraph (`line 141`) — *Raw Backticks + Swap Test*
- **Before (`line 141`):**
  `Upload your SWEEPR VPN WireGuard configuration into UniFi Network 8.x (`Settings -> VPN -> VPN Client`) and route Apple TV, Smart TVs, or specific VLANs through 10Gbps RAM-only endpoints.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace literal backticks with `<code>` HTML and state the concrete UDM outcome (isolate Smart-TV ACR on IoT VLAN while keeping Work Mac on direct WAN).
  - *Round 2 (Critique — Pillar A + B1–B10):* Remove generic `"10Gbps RAM-only endpoints"` fluff in lead, highlight `10.64.0.1` ACR filtering + unlimited VLAN devices on 1 peer seat.
  - *Round 3 (Refine — Critic Approved):* Clean HTML markup, strong UniFi differentiation.
- **A-Grade Final Iterated Rewrite:**
  `Import one SWEEPR WireGuard profile into UniFi Network 8.x (<code>Settings &rarr; Teleport &amp; VPN &rarr; VPN Client</code>) to isolate Smart TVs and guest devices on an encrypted IoT VLAN with 10.64.0.1 ACR blocking—covering unlimited VLAN hosts on a single peer seat while keeping your Work Mac on direct WAN.`

### Item 2: `#direct-answer` (`line 144`) — *Word-Count Locked (`40–60` words)*
- **Before (`50` words):**
  `Import your SWEEPR WireGuard configuration inside UniFi OS 3.x or 4.x under Settings, Teleport & VPN, VPN Client, WireGuard. Attach Policy-Based Traffic Routes per VLAN on your UDM Pro or UDM SE so your IoT Smart-TV subnet tunnels exclusively with 10.64.0.1 DNS while Work Macs keep low-latency direct WAN access.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Keep the exact UniFi OS 3.x/4.x menu path and VLAN split while incorporating the critical `::/0` strip / `1352` MSS clamping fix for PPPoE UDM users.
  - *Round 2 (Critique — CI Gate + B3):* Ensure `40–60` words and `<30%` 5-gram overlap with other `/setup/*` pages.
  - *Round 3 (Refine — Critic Approved):* Exact `50` words; fixes both setup steps and router-seat clarity.
- **A-Grade Final Iterated Rewrite (`50` words):**
  `Upload your SWEEPR WireGuard .conf in UniFi OS 3.x/4.x under Settings, Teleport & VPN, VPN Client (omitting ::/0 if WAN lacks IPv6). Bind Policy-Based Traffic Routes to your IoT Smart-TV VLAN with DHCP DNS set to 10.64.0.1 and MSS Clamping at 1352 on PPPoE, keeping work laptops on direct WAN.`

### Item 3: `.cta-strip` Copy & CTA (`lines 170–179`)
- **Before:**
  - Heading (`172`): `Need Instant Wi-Fi Reconnaissance Alongside UniFi Topology?`
  - Body (`173`): `Pair your UDM gateway with our ~723 KB Windows (~7.6 MB macOS) workstation app for laptop travel protection and rogue device checks.`
  - Primary CTA (`176`): `Get Desktop Client` (`-> /download`)
  - Secondary CTA (`177`): `Explore Router + 2 Devices` (`-> /pricing`)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Switch primary CTA to UDM `.conf` provisioning (`/order?plan=annual`) with clear 1-router-seat + 2-laptop/phone-seats explanation.
  - *Round 2 (Critique — B4, B7):* Add transparent GBP/multi-currency context (once `pricing-config.js` is loaded), 14-day refund window, and 0% Year-2 renewal guarantee.
  - *Round 3 (Refine — Critic Approved):* Directly matches UniFi admin intent instead of pushing a Windows `.exe`.
- **A-Grade Final Iterated Rewrite:**
  - **Heading:** `Provision Your UDM VLAN Tunnel + 2 Travel Devices on One Plan`
  - **Body:** `Cover unlimited Smart TVs and IoT hosts behind your UniFi console using 1 WireGuard peer, and keep 2 seats for Windows or macOS laptops—from £6.25/mo (£74.99/yr), backed by a 14-day refund guarantee and 0% Year-2 renewal hikes.`
  - **Primary CTA:** `Get UniFi .conf Keys →` (`/order?plan=annual`)
  - **Secondary CTA:** `Try 1st Month (£1.99, then £12.49/mo)` (`/order?plan=monthly&offer=intro`)

### Item 4: `<dl>` `MSS` vs `MTU` Correction & `<pre>` Friction (`lines 152, 201`)
- **Before:**
  - `line 152`: `Match WAN MSS clamping (1412 PPPoE / 1420 DHCP) and direct VLAN DNS to 10.64.0.1.`
  - `line 201`: `# Clean UniFi-ready sweepr-lon01.conf (no inline comments):`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Correct `MSS` (`1352` PPPoE / `1360` DHCP) vs `MTU` (`1412` / `1420`), and strip the `#` comment out of `<pre>`.
  - *Round 2 (Critique — B3, B7, Error Prevention):* Explicitly add `"Copy clean .conf below with no # comments or MTU= lines"` above `<pre>` and link `/dashboard` as the `.conf` source.
  - *Round 3 (Refine — Critic Approved):* Eliminates both the technical inaccuracy and the UniFi parser rejection trap.
- **A-Grade Final Iterated Rewrite:**
  - **Line 152:** `Set WAN MSS Clamping to 1352 on PPPoE (1360 on DHCP, matching 1412/1420 MTU) and override IoT VLAN DHCP DNS to 10.64.0.1.`
  - **Pre-block label above line 201:** `UniFi-ready sweepr-lon01.conf (exported from your SWEEPR dashboard — keep free of # comments, MTU = lines, or ::/0 if WAN lacks IPv6):`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 25` `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `lines 158, 182, 188, 193–195` label `750–900 / 500–580 / 240–300 Mbps` as `"Tested WireGuard Client Rate"` without `Pending Capture` disclosure (`protected-registry.json:2585`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Updating `<meta>`, `#direct-answer` (`50w` -> `50w`), or `nav.js` hash requires `node scripts/ci-seo-quality-gate.mjs` check.

---

## 9. Actionable Fixes
1. **[P0] Fix `MSS` vs `MTU` contradiction (`152` vs `219`) & strip `#` comment out of UniFi `<pre>` (`201` vs `225`)** — `Effort: Low` | `Impact: High` — `website/setup/ubiquiti-unifi-dream-machine-wireguard.html:152, 201`. Prevents broken PPPoE clamping and UniFi `.conf` parser errors.
2. **[P1] Fix live human-UA `<pre>` dual-SVG copy button & static `#mobileInstallHelperSheet` (`inline-dark` template migration or inline CSS parity) + wrap `<table>` (`183–197`) for `439/350px` mobile overflow** — `Effort: Med` | `Impact: High` — `website/setup/ubiquiti-unifi-dream-machine-wireguard.html:26–82, 183–197, 294` (`nav.js:173-199, 652`).
3. **[P1] Fix JSON-LD `/SWEEPRVPN.exe` -> `/download/SWEEPRVPN.exe` + `iOS` pre-launch (`25`), fix nav `"Free 30s Wi-Fi Scanner"` (`106`) -> `/tools/whats-on-my-wifi`, add `pricing-config.js` + `#currencySelectorMount`, and replace `.cta-strip` `/download` (`176`) with `/order` `.conf` keys** — `Effort: Med` | `Impact: High` — `website/setup/ubiquiti-unifi-dream-machine-wireguard.html:25, 106–110, 176–177, 268–271`.
4. **[P1] Fix literal backticks (`141`) & add `Pending Capture` qualifier to `"Tested WireGuard Client Rate"` (`188, 193–195`)** — `Effort: Low` | `Impact: Med` — `website/setup/ubiquiti-unifi-dream-machine-wireguard.html:141, 158, 182, 188, 193–195`.
5. **[P2] Delete duplicate `.grid-3` (`155–168`), trim 19-link dump (`238–258`) to 4 UniFi/TV links, add `/terms` & `/warrant-canary` to footer (`278–292`), sync `nav.js?v=91af9eb5`, and cap prose at `70ch`** — `Effort: Low` | `Impact: Med` — `website/setup/ubiquiti-unifi-dream-machine-wireguard.html:155–168, 238–258, 278–294`.
