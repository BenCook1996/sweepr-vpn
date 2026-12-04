# Audit: `solutions--eduroam-campus-wifi-gaming-packet-loss`

## 1. Header Metadata
- **Slug:** `solutions--eduroam-campus-wifi-gaming-packet-loss`
- **URL Route:** `/solutions/eduroam-campus-wifi-gaming-packet-loss`
- **File Path:** `website/solutions/eduroam-campus-wifi-gaming-packet-loss.html` (`357` lines)
- **Category:** `landing-seo` (`glass-nav/TW` light template)
- **Overall Grade:** `C-`
- **Pillar Grades:** Pillar A: `C` | Pillar B: `C` | Pillar C: `D+` | Pillar D: `C` | Pillar E: `D+`
- **Viewport Status (`M2` Chrome 158 CDP):**
  - HTTP `200`, horizontal page overflow `0 / 0 / 0` (`1440 / 768 / 390`)
  - **Fixed `.glass-nav` overlap (`style.css:119`):** Clips `<article>` by **`33px` at `1440px` (`73px` nav vs `40px` `pt-10`)**, **`37px` at `768px` (`77px` nav vs `40px`)**, **`37px` at `390px` (`77px` nav vs `40px`)** — hides most of the top badge (`181–183`)!
  - **Desktop prose width (`1440px`):** `6 / 7` prose blocks exceed `75ch` (`max 104ch`, `median 97ch`)
  - **Mobile tap targets (`390px`):** `12` non-prose targets `< 24×24px` (WCAG 2.2), `13 < 44×44px` (Fitts), `0` spacing collisions (`25` total interactive)
  - **Mobile table (`390px`):** `1` table (`222–225`), `scrollWidth: 356px` vs `356px` parent (`overflowsParent: false`, `withoutMaskCount: 1` — lacks `.edge-scroll-mask`)
  - **Contrast (`M2`):** `realFailureCount: 0`
  - **Asset hash drift:** `tailwind.min.css?v=fbbf784c` matches disk; `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`) are stale

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 184` H1 (`How to Fix Eduroam Campus Wi-Fi Low-Latency Gaming & Packet Loss (AS786 (Jisc Janet))`): awkward nested parentheses `(AS786 (Jisc Janet))` and generic `"How to Fix..."` template prefix; fails to highlight SWEEPR's `UDP/443` listener (`lon01.wg.sweeprvpn.com:443`) directly in H1.
  - `line 231–239` (`lon01.wg.sweeprvpn.com:443`, `MTU = 1400`, `802.1X RADIUS encryption headers`, `Cisco or Aruba campus APs`): passes Swap Test cleanly—genuinely specific to Eduroam/Jisc Janet egress filtering!
- **Proof of Work Gaps:**
  - No real campus hall traceroute / UDP 51820 vs UDP 443 handshake log capture (`Pending Capture`, `protected-registry.json:2585`).
  - **Technical Honesty Gap (`lines 192, 205, 231`):** `protected-registry.json:2514` confirms `nftables UDP 443 -> 51820` redirect IS shipped (and `0` TCP 443 claims are made, which is truthful!), **however** the page never warns students that if a strict university firewall blocks **all outbound UDP (even UDP 443 / QUIC)** and only allows TCP 443 TLS, standard WireGuard over UDP 443 will still fail (and SWEEPR has no TCP 443 fallback!).
  - **Internal MTU Conflict (`line 192` vs `lines 8, 209, 231, 233`):** `#direct-answer` (`line 192`) says **`MTU 1380`** + `TCPMSS 1340`, whereas `<meta>` (`8`), bento (`209`), Section 2 prose (`231`), and `<pre>` (`233`) all specify **`MTU 1400`**!
- **AI Clichés & Formatting Tells:**
  - `1` em-dash (`line 33`).
  - `line 181–183` `rounded-full` uppercase badge (`University Campus Network • AS786 Jisc Janet • Alternate UDP/443`).
  - Robotic `"SOLUTIONS RESOURCE"` / `"SETUP RESOURCE"` / `"VS RESOURCE"` eyebrows (`258–278`).
  - **Off-palette card (`line 242`):** Uses `bg-indigo-50 border-indigo-200` + `text-indigo-800` (`248`) instead of the site-wide emerald/Mineral Paper palette (breaks visual similarity across `/solutions/*`).
- **Cross-Page & Product Truth Inconsistencies (`protected-registry.json`):**
  1. **Pre-launch `iOS` Drift (`line 33` + `line 246`):** `line 33` JSON-LD lists `iOS`, AND `line 246` CTA says **`"Get Desktop / Mobile App"`** -> `/download` to university students (many on iPhone/iPad!) even though Apple App Store is **`PRE-LAUNCH / NOT YET LIVE`** (`#220/#240`)!
  2. **Links to TWO P2-1 Held `CONSOLIDATE_301` Candidates (`lines 248, 269`):** `line 248` links to `/public-wifi` and `line 269` links to `/setup/apple-tv-tvos-17-wireguard` (`protected-registry.json:26`).
  3. **Non-canonical Checkout Query (`line 247`):** Uses `?plan=6month` + `sessionStorage('sweepr_selected_plan','6month')` (works via `order.html:2290` fallback alias, though canonical slug is `six_month`).
  4. **Hardcoded GBP (`lines 244, 296`):** `line 244` hardcodes `£12.49 standard` and `+£14.99/yr LAN Radar` without `data-price` spans, and `<aside>` (`296`) hardcodes `Student Trial (£1.99)` without `data-price="introStr"`, `rel="nofollow"`, or `£12.49/mo` renewal disclosure!
  5. **Footer omits `/warrant-canary` (`lines 308–316`)** and `<html lang="en">` (`line 2`) mismatches `og:locale="en_GB"` (`line 18`).
  6. **Ad-Policy Eyebrow (`line 289`):** `<aside data-journey-intent="isp_remediation">` prints `<span>EDUROAM CAMPUS • UDP 443 BYPASS</span>`, triggering `AGENTS.md` Principle 2 (`Circumventing Systems`) paid-ad/landing-page review risk; replace `"BYPASS"` with `"ALTERNATE UDP 443"`.

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence (`website/solutions/eduroam-campus-wifi-gaming-packet-loss.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | `Pass` | `#direct-answer` (`190–196`) puts `UDP 443` endpoint traversal and `AS786` UDP/443 traversal right at the top. |
| **B2. Scannability** | `Needs Work` | `6/7` prose blocks exceed `75ch` (`max 104ch`, `median 97ch`); H1 (`184`) has awkward nested parentheses `(AS786 (Jisc Janet))`; `.glass-nav` clips top `33/37/37px`. |
| **B3. Plain Language for Jargon** | `Needs Work` | Drops `stateful ACL`, `802.1X RADIUS encryption headers`, `NAC quarantine alerts` (`224`), and `TCPMSS 1340` (`192`) without briefly explaining *why* UDP 443 disguises WireGuard alongside normal web/QUIC traffic (and what happens if campus IT blocks UDP 443 too). |
| **B4. Action-Oriented Labels** | `Needs Work` | `"Check Campus Shaping →"` (`295`) is good, **but** `"Get Desktop / Mobile App"` (`246`) misleads iOS students (`PRE-LAUNCH`) and `"SOLUTIONS RESOURCE"` (`258–278`) is robotic. |
| **B5. User Outcomes Over Features** | `Pass` | Clearly frames the student dorm pain: Steam Relay, Discord Voice, and Strict NAT Type 3 disconnects (`186, 192, 216`). |
| **B6. Progressive Disclosure** | `Needs Work` | Shows raw `.conf` (`232–239`) without explaining how a student activates Alternate UDP 443 inside the Windows/macOS/Android app vs importing `.conf` on Steam Deck. |
| **B7. Helpful Friction Microcopy** | `Fail` | Missing 4 essential friction notes: (1) if a campus blocks *all* UDP (including UDP 443/QUIC), WireGuard cannot connect (`protected-registry.json:2517` no TCP 443); (2) iOS App Store is pre-launch (`246` says `"Mobile App"` without `.mobileconfig`/WireGuard QR caveat); (3) `AllowedIPs = 0.0.0.0/0` (`238`) omits IPv6 `::/0` while table (`224`) warns about `IPv6 Dual-Stack Tunnel Leak` triggering `NAC quarantine alerts`—needs 1-line explanation of why IPv6 is excluded or disabled (`guides/disable-ipv6-leak-windows-linux`); (4) `£1.99` (`296`) omits `£12.49/mo` renewal. |
| **B8. Consistent Voice / Tone** | `Pass` | Helpful student-gamer network tone, apart from robotic `"SOLUTIONS RESOURCE"` labels (`258–278`) and nested parens (`184`). |
| **B9. Conversational "You/Your" Framing** | `Needs Work` | Heavy third-person (`"University halls"`, `"Campus IT administrators"`, `"dorm consoles"`); uses `"your 3-device seat"` once (`244`). |
| **B10. Eliminate Redundancy** | `Needs Work` | `Alternate UDP/443` repeated across badge (`182`), `#direct-answer` (`192`), bento (`205`), Section 2 (`230–231`), `<pre>` (`237`), and `<aside>` (`289, 292`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio:** Table (`222–225`) is clean (`3` rows, `0` fabricated numeric stats — good honesty!), though lacks `.edge-scroll-mask` (`withoutMaskCount: 1`). Off-palette `bg-indigo-50` CTA box (`242`) clashes with the emerald/Mineral Paper system.
- **AI Template Tells:**
  - `rounded-full` pill badge (`181–183`) — clipped `33/37/37px` behind `.glass-nav`.
  - Off-palette `bg-indigo-50 border-indigo-200` (`242`) + `text-indigo-800` (`248`).
  - Robotic `"SOLUTIONS RESOURCE"` / `"SETUP RESOURCE"` / `"VS RESOURCE"` eyebrows (`258–278`).
- **Live M2 Visual Defects:**
  - **Severe `33px / 37px / 37px` fixed `.glass-nav` overlap (`style.css:119` vs `pt-10` at `178`).**
  - `12` mobile tap targets `< 24px` (`185, 194, 248, 308–316`).
  - `6/7` prose blocks exceed `75ch` at `1440px` (`max 104ch`, `median 97ch`).

### Mandatory: What to Delete / Cut
1. **Cut nested parentheses in H1 (`line 184`) & JSON-LD (`line 33`):** `(AS786 (Jisc Janet))` -> `Eduroam Campus Wi-Fi Gaming & Packet Loss Fix (Jisc Janet AS786)`.
2. **Cut off-palette `bg-indigo-50` styling (`lines 242, 248`):** Standardize to `bg-emerald-50 border-emerald-200` and `text-emerald-800`.
3. **Cut links to P2-1 held `CONSOLIDATE_301` pages (`lines 248, 269`):** Swap `/public-wifi` (`248`) -> `/guides/public-hotel-airport-wifi-security` and `/setup/apple-tv-tvos-17-wireguard` (`269`) -> `/setup/gl-inet-travel-router` (or `/guides/disable-ipv6-leak-windows-linux`).
4. **Cut robotic `"SOLUTIONS RESOURCE"` / `"SETUP RESOURCE"` eyebrows (`lines 258, 262, 266, 270, 274, 278`):** Trim 6-card grid to 4 high-intent student/Wi-Fi cards.
5. **Cut `rounded-full` pill badge (`lines 181–183`)** (currently clipped behind `.glass-nav`).
6. **Cut `"BYPASS"` from `<aside>` eyebrow (`line 289`):** Rename `"EDUROAM CAMPUS • UDP 443 BYPASS"` -> `"EDUROAM CAMPUS • ALTERNATE UDP 443"` for `AGENTS.md` Principle 2 compliance.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | Law | Verdict | Evidence & Notes (`eduroam-campus-wifi-gaming-packet-loss.html`) |
|---|---|---|---|---|
| 1 | Perception | Aesthetic-Usability Effect | `Fail` | **Severe `33px / 37px / 37px` `.glass-nav` clipping** hides the top of `<article>` across all 3 viewports; `bg-indigo-50` (`242`) clashes with Mineral Paper/emerald. |
| 2 | Perception | Common Region | `Pass` | Bento cards (`198–211`), table (`219–227`), CTA (`242`), and `<aside>` (`284`) group cleanly. |
| 3 | Perception | Proximity | `Needs Work` | `Campus Wi-Fi Hardening Checklist →` (`248`) sits isolated (`ml-auto`) at `16px` height. |
| 4 | Perception | Prägnanz | `Pass` | Clean single-column Mineral Paper layout without dark-banner interruptions. |
| 5 | Perception | Similarity | `Fail` | `bg-indigo-50` (`242`) & `text-indigo-800` (`248`) break the emerald/slate color system; secondary CTA styles shift (`247` `.btn-ghost` vs `296` `bg-white`). |
| 6 | Perception | Uniform Connectedness | `Pass` | Cards and `<aside>` hold related metadata and CTAs together. |
| 7 | Perception | Von Restorff Effect | `Pass` | Single emerald `.btn-go` inside CTA card (`246`) and `<aside>` (`295`). |
| 8 | Memory/Dec | Choice Overload | `Pass` | Focused 2-CTA groups (`246–247`, `295–296`). |
| 9 | Memory/Dec | Chunking | `Needs Work` | `6/7` prose blocks exceed `75ch` (`max 104ch`, `median 97ch`); `line 244` packs 4 prices + add-on + refund into one paragraph. |
| 10 | Memory/Dec | Cognitive Bias | `Pass` | Table (`222–225`) avoids fabricated throughput numbers and frames architectural differences honestly. |
| 11 | Memory/Dec | Cognitive Load | `Needs Work` | Contradicts itself on **`MTU 1380`** (`192`) vs **`MTU 1400`** (`8, 209, 231, 233`) and omits explanation for why `<pre>` (`238`) drops IPv6 `::/0`. |
| 12 | Memory/Dec | Flow | `Needs Work` | `"Get Desktop / Mobile App"` (`246` -> `/download`) surprises iPhone/iPad students when iOS App Store is pre-launch; `248` & `269` point to held `CONSOLIDATE_301` pages. |
| 13 | Memory/Dec | Goal-Gradient | `Pass` | Flows logically from port 51820 block -> UDP 443 traversal -> `.conf` -> `Check Campus Shaping →` (`295`). |
| 14 | Memory/Dec | Hick's Law | `Pass` | Clean 2-button CTAs and 6-card grid (`257–280`). |
| 15 | Memory/Dec | Mental Model | `Needs Work` | Needs plain-English explanation that UDP 443 works when firewalls block `>1024` UDP (`215`) but permit QUIC/UDP 443—and won't bypass a campus firewall that blocks ALL UDP! |
| 16 | Memory/Dec | Miller's Law | `Needs Work` | `9` footer links (`308–316`) + dense pricing paragraph (`244`). |
| 17 | Memory/Dec | Peak-End Rule | `Pass` | `<aside>` (`284–299`) ends cleanly on `Check Campus Shaping →` + `Student Trial (£1.99)`. |
| 18 | Memory/Dec | Selective Attention | `Pass` | `#direct-answer` (`190`) and `<pre>` (`232`) focus attention on `UDP/443`. |
| 19 | Memory/Dec | Serial Position | `Needs Work` | Top element clipped `33–37px` by `.glass-nav`; H1 (`184`) contains nested parens `(AS786 (Jisc Janet))`. |
| 20 | Memory/Dec | Working Memory | `Pass` | Keeps `MTU = 1400`, `DNS = 10.64.0.1`, `Endpoint = lon01.wg.sweeprvpn.com:443`, `PersistentKeepalive = 15` together in `<pre>` (`232–239`). |
| 21 | Memory/Dec | Zeigarnik Effect | `Pass` | `Run Free 10s ISP Throttling & Latency Test →` (`194`) & `Check Campus Shaping →` (`295`) prompt test execution. |
| 22 | System | Doherty Threshold | `Pass` | Static HTML + `speculationrules` (`321–355`). |
| 23 | System | Fitts's Law | `Fail` | `12` targets `< 24×24px` and `13 < 44×44px` at `390px` (`185` `244×16px`, `194` `253.1×16px`, `248` `208.6×16px`, footer `20px`). |
| 24 | System | Jakob's Law | `Pass` | Standard layout, `#direct-answer`, table, `<pre>`, CTA, footer. |
| 25 | System | Occam's Razor | `Needs Work` | `"SOLUTIONS RESOURCE"` eyebrows (`258–278`) and 6 related cards (including `apple-tv` `269`!). |
| 26 | System | Paradox of Active User | `Needs Work` | Students copying `<pre>` (`232–239`) won't know if their Windows/macOS client supports port 443 selection via GUI or needs `.conf` import, and won't expect `MTU 1380` (`192`) vs `1400` (`233`). |
| 27 | System | Pareto Principle | `Pass` | Focuses cleanly on `UDP/443` campus firewall traversal and 6-month student term pricing (`247`). |
| 28 | System | Parkinson's Law | `Pass` | Clear `"10s"` test expectation (`194`). |
| 29 | System | Postel's Law | `Needs Work` | `£12.49` & `£14.99` (`244`) and `£1.99` (`296`) lack `data-price` spans; `?plan=6month` (`247`) relies on `order.html:2290` fallback alias rather than canonical `six_month`. |
| 30 | System | Tesler's Law | `Needs Work` | Leaves students to discover whether `UDP 443` is open on their dorm AP before subscribing (`14-day refund` helps mitigate, though upfront test framing is better). |
| 31 | Interaction | Information Scent | `Needs Work` | `"Get Desktop / Mobile App"` (`246`) misleads iOS students; `248` & `269` link to P2-1 `CONSOLIDATE_301` pages (`/public-wifi` and `/setup/apple-tv-tvos-17-wireguard`). |
| 32 | Interaction | Visibility of System Status | `Pass` | Links to `/tools/isp-throttling-test` (`194, 295`). |
| 33 | Interaction | Error Prevention | `Fail` | Does NOT warn students to test `UDP 443` reachability / use 14-day refund if their university blocks *all* UDP (`no TCP 443`), fails to mark iOS App Store as pre-launch (`246`), and leaves `MTU 1380` (`192`) vs `1400` (`233`) unresolved. |
| 34 | Interaction | Fogg Behavior Model | `Needs Work` | Strong student motivation (campus Strict NAT Type 3 + Steam/Discord blocks), nicely matched with 6-month semester plan (`247`), slightly dulled by `iOS` ambiguity (`246`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery:* Strong niche student/dorm intent (`Eduroam AS786 Jisc Janet`).
  - *Signup & Trial/Checkout:* Smart semester framing (`£48.99/6mo` at `247` + `£1.99` intro at `296`), **but** `247` uses non-canonical `?plan=6month` and `296` lacks `rel="nofollow"`, `data-price`, and `£12.49/mo` renewal disclosure.
  - *Onboarding & Activation:* Needs clear `iOS` pre-launch note (`246`), `UDP 443`-vs-`TCP 443` honesty caveat, and `MTU 1400` vs `1380` reconciliation (`192` vs `233`).
  - *Habit/Retention:* Links cleanly to `/setup/steam-deck-vpn` (`265`) and `/tools/isp-throttling-test` (`194, 295`).
- **4 SaaS Concepts:**
  - *TTV:* Fast for Windows/macOS/Android students if UDP 443 works on their hall Wi-Fi; needs pre-purchase caveat for all-UDP-blocked networks.
  - *Self-Serve to Support Handoffs:* Adding the 14-day refund fallback if a university blocks all UDP 443 traffic reduces frustrated student refund tickets.
  - *Lifecycle Messaging Alignment:* Partial `data-price` drift (`244` `£12.49`/`£14.99` and `296` `£1.99` hardcoded).
  - *Involuntary Churn Prevention:* `244` notes 14-day refund; lacks `0% renewal hike` mention.
- **`1440 / 768 / 390` Responsiveness:**
  - **P1 Fixed `.glass-nav` overlap (`33px / 37px / 37px`)** across all 3 viewports (`178` `pt-10` vs `73/77px` nav).
  - `6/7` prose blocks `>75ch` at `1440px` (`max 104ch`, `median 97ch`).
  - Table (`222–225`) fits `356/356px` at `390px` but lacks `.edge-scroll-mask`.
- **Privacy / Legal Irony Check:** Canonical `SWEEPR VPN (UK Sole Trader)` (`33, 185, 306`), GA4 `G-7D28EEMNXX` (`45–51`), footer (`308–316`) omits `/warrant-canary`. **Ad-Policy Compliance (`AGENTS.md` Principle 2):** `line 289` (`<span>EDUROAM CAMPUS • UDP 443 BYPASS</span>`) risks `"Circumventing Systems"` ad-policy flags; change to `"EDUROAM CAMPUS • ALTERNATE UDP 443"`.
- **OS-Aware Edge States:** `line 246` says `"Get Desktop / Mobile App"` while iOS is `PRE-LAUNCH` (`#220/#240`); `nav.js:616` handles iOS click with `.mobileconfig` + `/dashboard` `.conf` sheet, which should be stated honestly in `244–246`.
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` (`56c`), `<meta description>` (`154c`), `#direct-answer` (`46` words), `0` `FAQPage`/`HowTo`.
  - `<html lang="en">` (`2`) mismatches `og:locale="en_GB"` (`18`).
  - Stale asset hashes (`style.css?v=a5eea768`, `pricing-config.js?v=d45fc2a8`, `nav.js?v=e9ff01fc`).
  - WCAG 2.2 AA: `12` mobile targets `< 24×24px` (`185, 194, 248, 308–316`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: H1 & Hero Lead (`lines 184, 186`)
- **Before:**
  - H1 (`184`): `How to Fix Eduroam Campus Wi-Fi Low-Latency Gaming & Packet Loss (AS786 (Jisc Janet))`
  - Lead (`186`): `University halls wired into eduroam and Jisc Janet typically apply stateful campus firewalls that throttle or drop high-numbered UDP ports required by Steam Relay, Discord Voice, and Unreal networking.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove nested parentheses `(AS786 (Jisc Janet))` and generic `"How to Fix ... Low-Latency Gaming"` phrasing; put `UDP 443` traversal upfront in H1.
  - *Round 2 (Critique — Pillar A + B2 + B5):* Keep `eduroam`, `Jisc Janet AS786`, `Steam Relay`, and `Discord Voice`, and make the Lead speak directly to `"your dorm"` (`B9`).
  - *Round 3 (Refine — Critic Approved):* Clean syntax, zero nested parens, crisp student outcome.
- **A-Grade Final Iterated Rewrite:**
  - **H1 (`184`):** `Fix Eduroam Gaming Packet Loss Over UDP 443 (Jisc Janet AS786)`
  - **Lead (`186`):** `Dorm networks on eduroam and Jisc Janet often drop high-numbered UDP ports needed for Steam Relay, Discord Voice, and Unreal lobbies—leaving your matches stuck on Strict NAT unless WireGuard rides over port 443.`

### Item 2: `#direct-answer` (`line 192`) — *Word-Count Locked (`40–60` words) + MTU Reconciliation*
- **Before (`46` words):**
  `Eduroam gaming packet loss and campus firewall blocks disappear when WireGuard traffic runs over alternate UDP 443 with MTU 1380. Using SWEEPR VPN's alternate UDP 443 endpoint with TCPMSS 1340 clamping resolves Jisc Janet AS786 UDP 51820 filtering, Strict NAT Type 3, and Steam Relay drops.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Reconcile the `MTU 1380` (`192`) vs `MTU 1400` (`8, 209, 231, 233`) conflict to `MTU 1400` (matching the `<pre>` and `<meta>`), AND add the honest caveat that SWEEPR uses alternate UDP 443 (no TCP 443).
  - *Round 2 (Critique — CI Gate + B3 + Truth):* Verify `40–60` word window and `<30%` 5-gram overlap.
  - *Round 3 (Refine — Critic Approved):* Exact `48` words; fixes MTU contradiction, port-443 honesty, and `AGENTS.md` Principle 2 wording.
- **A-Grade Final Iterated Rewrite (`48` words):**
  `Route around strict eduroam port 51820 filtering on Jisc Janet AS786 using SWEEPR's alternate UDP/443 listener (lon01.wg.sweeprvpn.com:443) at MTU 1400 with TCPMSS 1340 clamping. Works on campus networks permitting QUIC/UDP 443 to clear Strict NAT Type 3 across Windows, macOS, Android, and Steam Deck (no TCP 443 fallback).`

### Item 3: Student CTA Card & `iOS` Pre-Launch Microcopy (`lines 242–249`)
- **Before:**
  - `line 244`: `Split your 3-device seat across MacBook, Windows desktop, and Steam Deck: grab half off with £74.99/yr (£6.25/mo value), stay term-flexible at £48.99/6mo (35% off), or sample Month 1 for £1.99 (£12.49 standard). Includes 14-day money-back protection; optional +£14.99/yr LAN Radar.`
  - `line 246`: `Get Desktop / Mobile App` (`-> /download`)
  - `line 247`: `Pick Semester 6-Mo (£48.99)` (`?plan=6month`)
  - `line 248`: `Campus Wi-Fi Hardening Checklist →` (`-> /public-wifi`)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix `246` label so it doesn't promise a live iOS App Store app (`#220/#240`), swap `?plan=6month` -> canonical `?plan=six_month`, swap `/public-wifi` (`P2-1`) -> `/guides/public-hotel-airport-wifi-security`, and add `data-price` spans to `£12.49` & `£14.99`.
  - *Round 2 (Critique — B4, B7, Error Prevention):* Add explicit `"Test UDP 443 on your hall Wi-Fi risk-free with our 14-day refund—if your university blocks all UDP, cancel in 1 click"` reassurance!
  - *Round 3 (Refine — Critic Approved):* High-trust, zero App Store misrepresentation, zero dead-end refund surprise.
- **A-Grade Final Iterated Rewrite:**
  - **Body (`244`):** `Split 3 seats across Windows, macOS, Steam Deck, or Android (iOS App Store is pre-launch; iPhone pairs via WireGuard QR): pay <span data-price="annualStr">£74.99</span>/yr (<span data-price="annualPerMonthStr">£6.25</span>/mo), <span data-price="sixMonthStr">£48.99</span>/6mo for term-time flexibility, or <span data-price="introStr">£1.99</span> Month 1 (renews <span data-price="monthlyStr">£12.49</span>/mo, 0% annual hike). If your dorm blocks all UDP 443, our 14-day refund covers you.`
  - **Primary CTA (`246`):** `Download Windows / Mac / Android` (`-> /download`)
  - **Secondary CTA (`247`):** `Pick 6-Month Term (<span data-price="sixMonthStr">£48.99</span>)` (`-> /order?plan=six_month`, `rel="nofollow"`)
  - **Text Link (`248`):** `Public & Dorm Wi-Fi Security Guide →` (`-> /guides/public-hotel-airport-wifi-security`)

### Item 4: IPv6 NAC Quarantine & `AllowedIPs` Microcopy (`lines 231, 238`)
- **Before (`231`):**
  `SWEEPR’s Alternate UDP/443 campus listener receives WireGuard datagrams on UDP/443 while clamping packet size to 1400 bytes so 802.1X RADIUS encryption headers never fragment across Cisco or Aruba campus APs.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Explain *why* `<pre>` (`238`) sets `AllowedIPs = 0.0.0.0/0` (IPv4-only) while `224` flags `IPv6 Dual-Stack Tunnel Leak`, and remind students where to switch to port `443` in the desktop app vs `.conf`.
  - *Round 2 (Critique — B3, B7):* Keep concise and link `/guides/disable-ipv6-leak-windows-linux` for dual-stack dorm networks.
  - *Round 3 (Refine — Critic Approved):* Resolves subtle `<pre>` vs table inconsistency cleanly.
- **A-Grade Final Iterated Rewrite:**
  `SWEEPR's alternate UDP/443 listener keeps encrypted packets at 1400 MTU so 802.1X campus encryption headers never fragment across Cisco or Aruba access points. On dual-stack dorm networks, pair this IPv4 tunnel (or add ::/0 if your adapter supports IPv6) with our Windows/Linux IPv6 leak guide so campus NAC sensors don't flag split traffic.`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` `SoftwareApplication.operatingSystem` lists `iOS` AND `line 246` CTA promises `"Mobile App"` without pre-launch qualifier (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: P2-1_CONSOLIDATE_301]` — Cross-links at `line 248` (`/public-wifi`) and `line 269` (`/setup/apple-tv-tvos-17-wireguard`) point to P2-1 held consolidation candidates (`protected-registry.json:26`).
- `[TRIBUNAL_CANDIDATE: AGENTS_MD_AD_POLICY]` — `line 289` `<aside>` eyebrow prints `"EDUROAM CAMPUS • UDP 443 BYPASS"`; change to `"EDUROAM CAMPUS • ALTERNATE UDP 443"` per `AGENTS.md` Principle 2 (`Circumventing Systems` ad-policy safety).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Editing H1 (`184`), `#direct-answer` (`192`, `46w` -> `48w`), and cross-links requires `node scripts/ci-seo-quality-gate.mjs` check.

---

## 9. Actionable Fixes
1. **[P1] Fix severe `33px / 37px / 37px` fixed `.glass-nav` overlap (`pt-10` -> `pt-24`)** — `Effort: Low` | `Impact: High` — `website/solutions/eduroam-campus-wifi-gaming-packet-loss.html:178` (`website/style.css:119`). Stops header clipping across all 3 viewports.
2. **[P1] Reconcile `MTU 1380` (`192`) vs `MTU 1400` (`8, 209, 231, 233`), add `UDP 443` (no TCP 443) + `iOS` pre-launch disclosures (`244–246`), and swap `bg-indigo-50` (`242, 248`) to emerald tokens** — `Effort: Low` | `Impact: High` — `website/solutions/eduroam-campus-wifi-gaming-packet-loss.html:192, 231, 242–249`.
3. **[P1] Fix `?plan=6month` -> `?plan=six_month` (`247`), add `data-price` spans (`244, 296`) + `rel="nofollow"` (`296`), and swap P2-1 links `/public-wifi` (`248`) & `/setup/apple-tv-tvos-17-wireguard` (`269`)** — `Effort: Low` | `Impact: Med` — `website/solutions/eduroam-campus-wifi-gaming-packet-loss.html:244, 247–248, 269, 296`.
4. **[P1] Replace `"EDUROAM CAMPUS • UDP 443 BYPASS"` (`289`) with `"EDUROAM CAMPUS • ALTERNATE UDP 443"`** — `Effort: Low` | `Impact: High` — `website/solutions/eduroam-campus-wifi-gaming-packet-loss.html:289`. Removes `AGENTS.md` Principle 2 (`Circumventing Systems`) ad-policy risk.
5. **[P1] Sync stale asset hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`), fix `iOS` JSON-LD (`33`), and wrap `<table>` (`222`) in `.edge-scroll-mask`** — `Effort: Low` | `Impact: Med` — `website/solutions/eduroam-campus-wifi-gaming-packet-loss.html:33, 41–43, 221`.
6. **[P2] Remove nested parens in H1 (`184`), remove pill badge (`181–183`) & `"SOLUTIONS RESOURCE"` eyebrows (`258–278`), enlarge `< 24px` mobile targets (`185, 194, 248, 308–316`), add `/warrant-canary` to footer, and cap prose at `70ch`** — `Effort: Med` | `Impact: Med` — `website/solutions/eduroam-campus-wifi-gaming-packet-loss.html:181–185, 194, 248, 258–278, 308–316`.
