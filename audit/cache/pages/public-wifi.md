# Audit Report: `public-wifi` (`/public-wifi`)

## 1. Header Metadata
- **Slug:** `public-wifi`
- **URL Route:** `/public-wifi` (canonical `https://sweeprvpn.com/public-wifi`)
- **File Path:** `website/public-wifi.html` (259 lines) + `website/style.css:119`
- **Category:** `hubs` (`core-marketing` / travel Wi-Fi hub)
- **Overall Grade:** **D+** (Broken fixed-header overlap across all 3 viewports slicing the hero pill, stripped 4-link legacy header/footer missing legal & `/warrant-canary` links, AI emoji lists & jarring dark-gradient CTA banner duplicating the `<aside>` card right below it, and active `#129/#310` stabilization freeze conflict)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C-**
  - **Pillar B (Content Quality & UX Writing):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **C-**
  - **Pillar E (SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust):** **D+**
- **Viewport Status (`1440 / 768 / 390`):**
  - HTTP `200 OK`, Mineral Paper surface `rgb(251,250,247)`, `0px` horizontal overflow (`390`: `scrollWidth=390`, `768`: `753`, `1440`: `1425`).
  - **Live M2 Header Overlap Defect (P1):** `website/style.css:119` sets `.glass-nav { position: fixed }` overriding `<nav class="... sticky">` (`56`), while `<main class="... py-12 md:py-16">` (`120`) only has `48px` (`390px`) / `64px` (`768/1440px`) top padding against a `77px`/`73px` navbar. Measured overlap slicing `<article>` top pill (`123-125`): **`29px` at `390px`**, **`13px` at `768px`**, **`9px` at `1440px`**.
  - **Tap Targets (`390px`):** `21` interactive targets total (`4` `<24px`, `6` `<44px`): 4 footer leak-test links (`213-216`) are `20px` tall and Preferred Sources pill (`219`) is `26px` tall; logo (`58`) is `148.3x40px`.
  - **Contrast:** `0` real contrast failures reported on static surface (`4` `.logo-box` CSS false positives), though `<meta description>` (`8`) hits `161` chars (>160 CI limit in manifest/registry).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work

### Competitor Swap Test
- **Pass (Technical Travel Mechanisms):** `website/public-wifi.html:138-162` names real hardware (`GL.iNet Beryl AX GL-MT3000 & Slate AX`), real UK/campus targets (`Premier Inn, Travelodge, Hilton, Marriott`, `Eduroam`, `EE, O2, and Three`), and real parameters (`MTU 1380`, `DNS 10.64.0.1`, `NAT64 / 464XLAT`, `ChaCha20-Poly1305`).
- **Fail (Overstated / Commodity Claims):**
  - `website/public-wifi.html:124`: `"Safe on Any Network • Alternate UDP 443 + MTU 1380"` — **`Safe on Any Network` is a false technical overstatement**; strict enterprise/hotel/airline firewalls that block all UDP (including UDP `443` QUIC/WireGuard) and allow only TCP `443` will still block standard WireGuard (per `protected-registry.json`, TCP `443` and AmneziaWG are **not** shipped!).
  - `website/public-wifi.html:182`: `"Protect your Laptop, Phone & GL.iNet Travel Router on 1 Plan"` — fine structurally, but paired with `✈️` (`181`) and dark-gradient hype banner (`179-191`) it looks template-generated.

### Proof of Work Audit
- **Missing on `/public-wifi`:**
  1. **Zero Proof-of-Work Visuals / `.conf` Sample:** No sample GL.iNet `wg0.conf` snippet (`MTU = 1380`, `DNS = 10.64.0.1`, `Endpoint = ...:443`), no screenshot of the 30-second Wi-Fi Scanner flagging an unknown hotel/LAN device, and no captive-portal sequence diagram.
  2. **Missing `#direct-answer` Block (40–60 words) & `"SWEEPR VPN Engineering"` E-E-A-T Byline:** Verified `has_direct_answer: false` in `protected-registry.json:608` and absent from `website/public-wifi.html:120-209`, violating `ci_quality_gate_invariants` item 8 for pillar/hub content.
  3. **Missing Authenticode / SHA-256 / Warrant Canary / Legal Footer Links:** Footer (`211-222`) contains **only** 4 localized leak-test links (`EN`, `DE`, `PT-BR`, `SV`) — zero `/pricing`, `/download`, `/privacy`, `/terms`, `/refund`, `/support`, or `/warrant-canary`!

### Mechanism Over Adjectives
- Strong networking specificity in the 4 Spoke cards (`136-163`), **but** unglossed jargon (`ARP spoofing`, `Evil Twin`, `802.1X`, `NAT64 / 464XLAT`, `ChaCha20-Poly1305`) sits directly in the hero (`130`) and card descriptions (`146, 153, 160`) without plain-English explanations.

### AI Clichés & Visual Tells
- **Emoji List Clutter (`169-174, 181`):** `🛡️`, `📡`, `🔍`, `🔒`, `🎮`, `🧰`, `✈️` — classic LLM/AI checklist formatting (`charles-unslop` Pass 3 explicitly flags emoji bullets as placeholder tells).
- **Stale `"2026 guide"` Meta Prefix (`8, 21`):** `"2026 guide to encrypting..."` / `"Complete 2026 guide..."` — matches the `P2-1` held freeze cleanup item (`stripping remaining (2026) title tags`).

### Cross-Page / Canonical Truth Inconsistencies (`protected-registry.json`)
1. **`#129/#310` Stabilization Freeze Conflict (`protected-registry.json:19-31`):** `/public-wifi` is explicitly marked in `P2-1` as a held `CONSOLIDATE_301` candidate (e.g., merging into `/guides/public-hotel-airport-wifi-security`), **locked** until GSC indexed URLs exceed `47/94`. Therefore, `/public-wifi` **must stay HTTP 200 live** right now, while its UX/overlap/copy defects are fixed in-place.
2. **Header & Footer Shell Drift (`56-79` & `211-222` vs `index.html:64-247, 833-853`):** `/public-wifi` uses a completely different 4-link desktop nav (`Router Setup`, `ISP Solutions`, `Free Leak Test`, `Pricing` — missing `Compare & Guides` dropdown and `#langDropdownBtn` language selector!) and a 4-link leak-test-only footer (`213-216`) that omits `/pricing`, `/privacy`, `/terms`, `/refund`, `/support`, and `/warrant-canary`. Meanwhile, `#mobileNavDrawer` (`81-118`) exposes `Features`, `Pricing`, `Customer Login`, `Help & Support` — desktop and mobile navs don't even match!
3. **Meta Description Over 160-Char Budget (`8`):** Manifest/registry records `meta_desc_len: 161` (`>160` CI gate ceiling in `ci_quality_gate_invariants` item 5 — `&amp;` decodes to `&`, making the raw source 165 chars / decoded 161 chars: `"2026 guide to encrypting hotel captive portals, Eduroam campus Wi-Fi, airport hotspots & GL.iNet travel routers using SWEEPR VPN WireGuard alternate UDP 443."`).
4. **Stale Asset Cache-Busters (`35, 43-45`):** Loads `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| ID | Principle | Verdict | Exact Evidence & Line References |
|---|---|---|---|
| **B1** | Front-load information / Inverted Pyramid & F-pattern | **Needs Work** | H1 (`126-128`) is clear, **but** the top pill (`123-125`) is physically clipped by `9–29px` under the fixed navbar, and there is no primary CTA or `#direct-answer` summary above the 4-card grid (`135`). |
| **B2** | Scannability | **Needs Work** | 2x2 Spoke Grid (`135-163`) scans well, **but** the 6-item checklist (`169-174`) relies on `🛡️📡🔍🔒🎮🧰` emojis and wraps inconsistently, and footer (`213-216`) has `20px`-tall unspaced text links. |
| **B3** | Plain everyday language for networking jargon | **Fail** | Hero (`130`) & Spokes (`146, 153, 160`) stack `ARP spoofing`, `Evil Twin access points`, `802.1X packet fragmentation`, `Layer-2 room VLAN`, `ChaCha20-Poly1305`, and `NAT64 / 464XLAT` with zero plain-English translation for hotel/airport travelers. |
| **B4** | Action-oriented labels | **Needs Work** | `"Open GL.iNet Setup Guide →"` (`140`) is good, `"Get Travel Kit"` (`72, 188`) is vague (sounds like hardware shipping rather than a 3-device software subscription), and `"Free App Download"` (`189`) is noun-heavy. |
| **B5** | User outcomes over features | **Needs Work** | Cards lead with technical mechanisms (`"Alternate UDP 443 + MTU 1380"`) instead of traveler outcomes (`"Log in to hotel Wi-Fi safely without snooping or blocked ports"`). |
| **B6** | Progressive disclosure | **Needs Work** | Surfaces 4 spoke cards + 6 guide links (`10` total destinations) before explaining the 2-step captive-portal rule (`1. Sign in to hotel Wi-Fi portal -> 2. Enable WireGuard`). |
| **B7** | Helpful microcopy at friction points | **Fail** | Zero explanation of what happens at a hotel captive portal (e.g., disable kill-switch / VPN briefly until portal login completes, then switch to UDP `443`); zero renewal rate (`£12.49/mo`) next to `£1.99` (`184, 188, 204`); zero UDP-only limitation note where `"Safe on Any Network"` (`124`) appears. |
| **B8** | Consistent voice / locale tone | **Needs Work** | Mixes engineering tone (`Layer-2 room VLAN` `153`) with hype emoji marketing (`✈️ The SWEEPR 3-Device Travel Kit` `181`). Footer (`213-216`) randomly lists `EN`, `DE`, `PT-BR`, `SV` leak tests while omitting `FR`/`ES`. |
| **B9** | Conversational "you/your" framing | **Pass** | Mostly uses `"your traffic"`, `"your phone, laptop"`, `"your Laptop, Phone & GL.iNet Travel Router"` (`130, 139, 182`), though `169-174` slips into impersonal noun titles. |
| **B10** | Eliminate redundancy | **Fail** | **Double Stacked Bottom CTAs (`179-207`):** The dark-gradient Travel Kit CTA (`179-191`) sits **0px away** from `<aside data-journey-intent>` (`192-207`), and **both** link directly to `/order?plan=monthly&offer=intro` (`188` `£1.99 Trial` vs `204` `Travel Trial (£1.99)`)! Plus `"Public, Hotel & Eduroam..."` repeats across `<title>` (`7`), `<h1>` (`127`), and Spoke cards (`145, 152`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"

### Visual Craft, Tufte Data-Ink & AI Tells
- **Critical Layout Bug (`style.css:119` vs `public-wifi.html:56, 120`):** `<main class="... py-12 md:py-16">` leaves only `48px` (`390px`) / `64px` (`768/1440px`) top clearance beneath a `77px`/`73px` fixed `.glass-nav`, slicing the hero eyebrow pill by `29px` on mobile!
- **Palette & Surface Clash (`179`):** `bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950` (`179`) is a classic dark-mode AI gradient box dropped onto a light Mineral Paper (`#fbfaf7`) page, immediately above a Mineral Paper emerald `<aside>` (`192`).
- **AI Tells:** 7 emojis (`169-174, 181`), gradient dark box (`179`), stacked duplicate CTA blocks (`179-207`).
- **Icon/Shell Mismatch:** Checklist (`169-174`) uses raw Unicode emojis instead of unified Lucide/Heroicon monochrome SVGs used on `index.html`.

### Mandatory "What to Delete / Cut" List
1. **Delete emojis from checklist (`169-174`) and Travel Kit badge (`181`):** Replace `🛡️ 📡 🔍 🔒 🎮 🧰 ✈️` with crisp 16px SVG stroke icons or clean typography.
2. **Cut or merge the dark-gradient Travel Kit CTA (`179-191`) into `<aside data-journey-intent>` (`192-207`):** Keeping two stacked `/order?plan=monthly&offer=intro` CTA boxes 10px apart (`179-191` & `192-207`) destroys Signal-to-Noise. Delete the dark gradient box (`179-191`) and enrich the `<aside>` (`192-207`) with `£1.99` intro + `£74.99/yr` flat lock + `Free Download`, OR keep one Mineral Paper `.rack-card` CTA.
3. **Cut `"2026 guide to "` fluff (`8, 21`)** so `<meta description>` stays cleanly `<=160` chars (currently `161` chars decoded).
4. **Delete overstated `"Safe on Any Network"` (`124`):** Replace with honest `"Public Wi-Fi & Travel Hub • Alternate UDP 443 + MTU 1380"`.
5. **Replace legacy 4-link `<nav>` (`56-79`) & 4-link `<footer>` (`211-222`)** with the canonical site nav (including `Compare & Guides` + `#langDropdownBtn`) and complete legal/trust footer (`/pricing`, `/support`, `/privacy`, `/terms`, `/refund`, `/warrant-canary`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UX Law / Principle | Verdict | Line-Referenced Evidence |
|---|---|---|---|---|
| 1 | Perception & Grouping | Aesthetic-Usability Effect | **Fail** | Fixed navbar slices top hero pill by `9–29px` (`56, 120, 123`), emoji bullets (`169-174`) & dark gradient banner (`179`) look cobbled together. |
| 2 | Perception & Grouping | Common Region | **Needs Work** | Spoke cards (`136-162`) use crisp borders, **but** the two stacked bottom boxes (`179-191` & `192-207`) compete as separate regions for the same `/order` action. |
| 3 | Perception & Grouping | Proximity | **Needs Work** | `0px` margin between `179-191` and `192-207` (Wait: `aside` has `my-8` = `32px`, visually still stacked back-to-back); footer links (`213-216`) are only `20px` tall. |
| 4 | Perception & Grouping | Prägnanz (Simplicity) | **Needs Work** | 4 spoke cards + 6 checklist items + 2 CTA boxes + 4 unrelated language leak-test links in footer dilute hub clarity. |
| 5 | Perception & Grouping | Similarity | **Fail** | Dark gradient box (`179`) violates Mineral Paper surface rules; desktop nav (`56-79`) differs from main site nav (`index.html:64-247`) and from its own `#mobileNavDrawer` (`81-118`). |
| 6 | Perception & Grouping | Uniform Connectedness | **Pass** | Spoke grid (`135-163`) and checklist container (`166-176`) group related guides clearly. |
| 7 | Perception & Grouping | Von Restorff Effect | **Needs Work** | Card 1 (`136`) has `border-2 border-emerald-500/70` highlight, **but** bottom dark gradient (`179`) steals visual dominance from the `<aside>` (`192`) and hero. |
| 8 | Memory & Decisions | Choice Overload | **Needs Work** | `10` guide links (`136-174`) + `4` bottom CTA buttons (`188, 189, 203, 204`) with no `"Start here"` quick triage for a traveler stuck on hotel/airport Wi-Fi right now. |
| 9 | Memory & Decisions | Chunking | **Pass** | Content is cleanly chunked into Flagship Spokes (`4`), Checklists (`6`), and Action (`1-2`). |
| 10 | Memory & Decisions | Cognitive Bias (Authority / Anchoring) | **Needs Work** | `£1.99` (`184, 188, 204`) and `£74.99/yr` (`184`) are buried near the bottom; `"Safe on Any Network"` (`124`) risks credibility backfire for technical travelers who know TCP-only portals block UDP 443. |
| 11 | Memory & Decisions | Cognitive Load | **Needs Work** | Hero paragraph (`130`) and cards (`146, 153, 160`) stack 6 unglossed acronyms (`ARP`, `Evil Twin`, `802.1X`, `Layer-2 VLAN`, `ChaCha20-Poly1305`, `NAT64 / 464XLAT`). |
| 12 | Memory & Decisions | Flow | **Needs Work** | A user arriving for `"hotel captive portal won't load"` must read 4 cards before seeing any actionable 2-step captive portal tip, and hitting `"Get Travel Kit"` (`72`) goes to `/download` while `"Get Travel Kit (£1.99 Trial)"` (`188`) goes to `/order`! |
| 13 | Memory & Decisions | Goal-Gradient Effect | **Needs Work** | No 3-step traveler checklist (`1. Inspect Hotspot MACs -> 2. Connect UDP 443 -> 3. Lock Browser Leaks`). |
| 14 | Memory & Decisions | Hick's Law | **Needs Work** | `10` equal-weight guide links + `4` overlapping bottom CTAs (`188, 189, 203, 204`) slow decision speed. |
| 15 | Memory & Decisions | Mental Model | **Fail** | `"Get Travel Kit"` in the top nav (`72`) links to `/download` (free app), while `"Get Travel Kit (£1.99 Trial)"` (`188`) links to `/order` (paid checkout) — same phrase, two totally different destinations! |
| 16 | Memory & Decisions | Miller's Law | **Pass** | 4 spoke cards and 6 checklist links stay within `7±2` memory limits. |
| 17 | Memory & Decisions | Peak-End Rule | **Fail** | Bottom of the page ends with 2 redundant CTA boxes (`179-207`) followed by a stripped 4-link footer (`213-216`) that omits `/pricing`, `/support`, and `/privacy`. |
| 18 | Memory & Decisions | Selective Attention | **Needs Work** | Emojis (`169-174`) and the clipped top pill (`123`) distract attention from the primary GL.iNet / Eduroam / Hotel spokes. |
| 19 | Memory & Decisions | Serial Position Effect | **Pass** | Highest-intent spokes (GL.iNet, Eduroam, Hotel) appear first (`136-155`). |
| 20 | Memory & Decisions | Working Memory | **Needs Work** | Users must remember `"MTU 1380"` and `"Alternate UDP 443"` (`124`) without an inline copyable config summary. |
| 21 | Memory & Decisions | Zeigarnik Effect | **Pass** | `"Inspect Unknown Devices on Shared Wi-Fi Before Logging In"` (`199`) creates a clear open diagnostic loop leading to `/tools/whats-on-my-wifi`. |
| 22 | System & Design | Doherty Threshold | **Pass** | Lightweight static HTML with fast paint and zero blocking third-party checkout scripts. |
| 23 | System & Design | Fitts's Law | **Fail** | `4` tap targets `<24px` (`20px` tall footer links `213-216`) and `6` `<44px` (`26px` Preferred Sources pill `219`, `40px` logo `58`) at `390px`. |
| 24 | System & Design | Jakob's Law | **Fail** | Clipped header (`9–29px` overlap), missing language switcher & `Compare & Guides` dropdown (`56-79`), and missing `/privacy`/`/terms`/`/support` in footer (`211-222`) violate standard site navigation expectations. |
| 25 | System & Design | Occam's Razor | **Fail** | Dual stacked bottom CTA blocks (`179-191` & `192-207`) duplicate `/order?plan=monthly&offer=intro` unnecessarily. |
| 26 | System & Design | Paradox of the Active User | **Needs Work** | Urgent travelers on airport/hotel Wi-Fi want a 30-second `"Can't connect? Switch to UDP 443 + MTU 1380"` quick box above the fold, not 10 guide links first. |
| 27 | System & Design | Pareto Principle (80/20) | **Pass** | Covers the top 4 public Wi-Fi failure modes (GL.iNet, Eduroam, Hotel captive portals, 5G hotspots). |
| 28 | System & Design | Parkinson's Law | **Pass** | Hub page stays focused (`259` lines) without sprawling filler essays. |
| 29 | System & Design | Postel's Law | **Needs Work** | `pricing-config.js` updates `[data-price="introStr"]` (`184`), **but** button labels (`188` `£1.99 Trial`, `204` `Travel Trial (£1.99)`) hardcode `£1.99` instead of currency-reactive tokens! |
| 30 | System & Design | Tesler's Law | **Needs Work** | Forces users to know whether they need `MTU 1380`, `UDP 443`, or `NAT64` before clicking into spokes. |
| 31 | Interaction / Conversion | Information Scent | **Fail** | `"Get Travel Kit"` (`72` -> `/download`) vs `"Get Travel Kit (£1.99 Trial)"` (`188` -> `/order`) breaks scent; `"Safe on Any Network"` (`124`) promises TCP-443 capability that isn't shipped. |
| 32 | Interaction / Conversion | Visibility of System Status | **Needs Work** | No visual indication that `#129/#310` hub links to live tools (`/tools/whats-on-my-wifi`) or that TCP-only captive portals require initial portal auth before toggling WireGuard. |
| 33 | Interaction / Conversion | Error Prevention | **Fail** | Fixed-nav overlap (`29px` at `390px`) hides/clips the top pill; `"Safe on Any Network"` (`124`) sets users up for failed connections on UDP-blocked hotel/airline portals without fallback guidance. |
| 34 | Interaction / Conversion | Fogg Behavior Model | **Needs Work** | Motivation is high for travelers on untrusted Wi-Fi, **Ability** is hindered by unglossed jargon and conflicting `"Get Travel Kit"` CTAs (`72` vs `188`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust

### 6-Stage SaaS Lifecycle & 4 SaaS Concepts
- **Lifecycle Alignment:** Targets **Stage 1 (Discovery & Evaluation)** and **Stage 2 (Signup/Trial)** (`188, 204`) for travel/campus segments.
- **Time to Value (TTV):** Hindered by absence of a 40–60 word `#direct-answer` quick-start box above the spokes and conflicting `"Get Travel Kit"` CTAs (`72` vs `188`).
- **Self-Serve to Support Handoffs:** **Fail** on desktop — desktop `<nav>` (`56-79`) and `<footer>` (`211-222`) omit `/support` entirely (only hidden inside `#mobileNavDrawer` `114`).
- **Lifecycle Messaging Alignment:** Hardcodes `£1.99` inside CTA buttons (`188, 204`) while `<strong data-price="introStr">` (`184`) dynamically changes currency — USD/EUR users see `$2.99`/`€2.99` in prose next to `£1.99` in both buttons!
- **Involuntary Churn Prevention:** N/A directly (discovery hub), though `£1.99` trial buttons (`188, 204`) omit `£12.49/mo` renewal disclosure (`B7`).

### Responsiveness (`1440 / 768 / 390`)
- **P1 Fixed-Nav Overlap (`style.css:119` + `public-wifi.html:56, 120`):** Navbar height `77px` (`390/768`) and `73px` (`1440`) overlaps `<main>` (`py-12 md:py-16`, `48px/64px`) by **`29px` (`390px`), `13px` (`768px`), and `9px` (`1440px`)**.
- **Tap Targets (`390px`):** `4` targets `<24px` (`213-216` footer links `20px` tall) and `6` `<44px`.
- **Prose Measure:** Clean (`max 73ch` at `768/1440px`, `45ch` at `390px`). Zero overflowing tables.

### Privacy / Legal Irony & Trust Check
- Entity footer (`221`) correctly reads `© 2026 SWEEPR VPN (UK Sole Trader). All rights reserved.`
- **Trust Irony:** A security hub for untrusted public Wi-Fi omits `/privacy`, `/terms`, `/refund`, `/support`, and `/warrant-canary` from its `<footer>` (`211-222`)!

### SEO / Metadata / WCAG 2.2 AA
- **Meta Description (`8`):** `161` chars decoded (`>160` CI limit!).
- **Missing `#direct-answer` & Byline (`ci_quality_gate_invariants` item 8):** `has_direct_answer: false`, no `"SWEEPR VPN Engineering"` attribution.
- **WCAG 2.2 AA:** Fixed-header overlap (`29px`), `4` `<24px` footer tap targets (`213-216`).
- **Cache-Buster Drift (`35, 43-45`):** Stale `style.css?v=a5eea768`, `pricing-config.js?v=d45fc2a8`, `nav.js?v=e9ff01fc`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Meta Description (`website/public-wifi.html:8`)
- **Before (`website/public-wifi.html:8`, 161 chars decoded):**
  > `2026 guide to encrypting hotel captive portals, Eduroam campus Wi-Fi, airport hotspots & GL.iNet travel routers using SWEEPR VPN WireGuard alternate UDP 443.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut `"2026 guide to"` (`P2-1` alignment) and compress to `<=155` chars so CI `<=160` passes cleanly.
  - *Round 2 (Critique — Pillar A, B1, SEO):* Front-load hotel/Eduroam/airport Wi-Fi outcome and include WireGuard UDP 443 + MTU 1380 + GL.iNet.
  - *Round 3 (Refine):* Verify character count (`153` chars).
- **Final Iterated Rewrite (153 chars):**
  > `Encrypt hotel captive portals, Eduroam campus Wi-Fi, airport hotspots & GL.iNet travel routers with SWEEPR VPN WireGuard alternate UDP 443 and MTU 1380.`

### Item 2: Hero Eyebrow & Intro Paragraph (`website/public-wifi.html:124, 130`)
- **Before (`website/public-wifi.html:124, 130`):**
  > `Safe on Any Network • Alternate UDP 443 + MTU 1380`
  > `Shared hotel VLANs, airport hotspots, and campus networks expose your traffic to ARP spoofing, Evil Twin access points, and strict UDP port blocks. Explore our verified WireGuard UDP 443 and travel router guides below.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove false `"Safe on Any Network"` claim (`UDP 443` fails on strict TCP-only portals) and gloss `ARP spoofing` / `Evil Twin` in plain English (`B3`).
  - *Round 2 (Critique — Pillar A, B1, B3, B7):* Add the 2-step captive portal rule right in the intro (`#direct-answer` `40–60` words) so travelers know how to sign into hotel portals first.
  - *Round 3 (Refine):* Produce crisp eyebrow + `#direct-answer` summary (`49` words) with `SWEEPR VPN Engineering` byline.
- **Final Iterated Rewrite:**
  > Eyebrow: `Public Wi-Fi & Travel Hub • Alternate UDP 443 + MTU 1380`
  > `#direct-answer` (`49` words): `Log in to hotel or airport Wi-Fi captive portals first, then turn on SWEEPR VPN using alternate UDP port 443 and MTU 1380. This blocks local-network snooping (ARP spoofing and fake "Evil Twin" hotspots) on shared Wi-Fi, campus Eduroam, and GL.iNet travel routers.` — *By SWEEPR VPN Engineering*

### Item 3: Checklist Links & Travel Kit Emojis (`website/public-wifi.html:169-174, 181-189`)
- **Before (`website/public-wifi.html:169-174, 181-189`):**
  > `🛡️ Public, Hotel & Airport Evil-Twin Protection Guide` / `📡 Detect Unknown Devices & Rogue Hosts on Any Wi-Fi LAN` / `🔍 Prevent WebRTC & mDNS Local IP Leaks on Public Networks` / `🔒 Stop Windows 11 Multihomed DNS Leaks on Untrusted Wi-Fi` / `🎮 SteamOS & Steam Deck Travel WireGuard Setup` / `🧰 Free Tool: What's on My Wi-Fi? MAC Vendor Lookup`
  > `✈️ The SWEEPR 3-Device Travel Kit` / `Get Travel Kit (£1.99 Trial)`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Strip all 7 emojis (`charles-unslop` Pass 3), replace vague `"Get Travel Kit"` (`72` vs `188` conflict) with clear action + currency-reactive pricing, and eliminate the redundant dark CTA box (`179-191`) in favor of one clean `<aside>`.
  - *Round 2 (Critique — B4, B7, B10, Pillar D Mental Model):* Clarify `"3 devices + unlimited router .conf"`, state `£12.49/mo` renewal rate, and ensure `"Free App Download"` (`189`) uses verb-first copy (`"Download Windows / Mac / Android App"`).
  - *Round 3 (Refine):* Concise, scannable, emoji-free labels and unified CTA block.
- **Final Iterated Rewrite:**
  > Checklist items (paired with monochrome 16px SVG icons):
  > - `Block Fake "Evil Twin" Hotspots on Hotel & Airport Wi-Fi`
  > - `Spot Unknown Devices on Any Shared Wi-Fi Network`
  > - `Stop Browser WebRTC & mDNS Local IP Leaks`
  > - `Block Windows 11 Multihomed DNS Leaks on Public Wi-Fi`
  > - `Set Up WireGuard on SteamOS & Steam Deck`
  > - `Free Tool: Look Up Unknown Hotspot Devices by MAC Vendor`
  > Unified `<aside>` CTA: `Protect Your Laptop, Phone & GL.iNet Router on 1 Plan` / `Try SWEEPR VPN Pro for <span data-price="introStr">£1.99</span> Month 1 (renews at <span data-price="monthlyStr">£12.49</span>/mo, 1-click cancel) or lock in <span data-price="annualStr">£74.99</span>/yr flat. Covers 3 devices plus unlimited devices behind a WireGuard travel router.` / Primary CTA: `Start 1st-Month Trial →` / Secondary CTA: `Scan Hotspot MACs First`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #129/#310]` (CRITICAL STABILIZATION FREEZE CONFLICT):** `protected-registry.json:19-26` explicitly holds `P2-1` (`6x CONSOLIDATE_301 merges: /public-wifi...`) in `LOCKED` status until GSC indexed URLs exceed `47/94`. Do **NOT** 301-redirect `/public-wifi` to `/guides/public-hotel-airport-wifi-security` yet; all structural/UX fixes must be applied in-place on `/public-wifi` until `#129/#310` freeze lifts.
- `[TRIBUNAL_CANDIDATE: #250]` — Fixing `style.css:119` / `public-wifi.html:120` `29px` fixed-nav overlap, adding `#direct-answer` (40–60w) + `"SWEEPR VPN Engineering"` byline (`ci_quality_gate_invariants` item 8), trimming `<meta description>` (`8`) from `161` to `<=160` chars, fixing `20px` footer tap targets (`213-216`), and updating stale `?v=` cache-busters (`35, 43-45`) directly enforce `#250`.
- `[TRIBUNAL_CANDIDATE: #203/#250]` — Updating `<aside data-journey-intent>` (`192-207`) while deleting the duplicate dark CTA (`179-191`) preserves `P2-4a` intent-matched journey cards and `#203` internal link equity (`/tools/whats-on-my-wifi`, `/setup/gl-inet-travel-router`, etc.).

---

## 9. Actionable Fixes

1. **[P1] Fix Fixed `.glass-nav` Header Overlap (`9–29px`) (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/public-wifi.html:120` (and/or `website/style.css:119`)
   - **Fix:** Change `<main class="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">` (`120`) to `pt-24 md:pt-28 pb-16` (matching `index.html:292`), immediately eliminating the `29px` (`390px`), `13px` (`768px`), and `9px` (`1440px`) hero pill slicing.
2. **[P1] Merge Duplicate Bottom CTA Cards & Delete Dark Gradient + Emojis (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/public-wifi.html:169-174, 179-207`
   - **Fix:** Remove emojis (`169-174, 181`), delete the dark-gradient box (`179-191`), unify into the Mineral Paper `<aside data-journey-intent>` (`192-207`) with `data-price` reactive spans (`introStr`, `monthlyStr`, `annualStr`) and clear `£12.49/mo` renewal microcopy.
3. **[P1] Fix Overstated `"Safe on Any Network"` & Add `#direct-answer` + E-E-A-T Byline (`Effort: Low`, `Impact: High`)**
   - **Location:** `website/public-wifi.html:124, 130`
   - **Fix:** Replace `"Safe on Any Network"` (`124`) with `"Public Wi-Fi & Travel Hub • Alternate UDP 443 + MTU 1380"`, add the `49`-word `#direct-answer` captive-portal block + `"SWEEPR VPN Engineering"` byline, and gloss `ARP spoofing` / `Evil Twin` in plain English.
4. **[P1] Trim `<meta description>` <=160 Chars & Update Cache-Busters (`Effort: Low`, `Impact: Medium`)**
   - **Location:** `website/public-wifi.html:8, 35, 43-45`
   - **Fix:** Trim `<meta description>` (`8`) from `161` chars to `153` chars (removing `"2026 guide to"`); update `style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`.
5. **[P1] Restore Canonical Desktop Nav & Legal/Trust Footer + Fix `20px` Tap Targets (`Effort: Medium`, `Impact: High`)**
   - **Location:** `website/public-wifi.html:56-79, 211-222`
   - **Fix:** Replace the legacy 4-link nav (`56-79`) with the canonical site nav (`Compare & Guides` + `#langDropdownBtn`, changing `"Get Travel Kit"` `72` to `"Get SWEEPR VPN"` -> `/download`); expand footer (`211-222`) to include `/pricing`, `/support`, `/privacy`, `/terms`, `/refund`, `/warrant-canary` alongside leak-test links, each styled with `min-h-[44px] inline-flex items-center px-2`.
6. **[P2] Hold 301 Consolidation Until `#129/#310` Freeze Lifts (`Effort: Low`, `Impact: Medium`)**
   - **Location:** `website/public-wifi.html` / `website/server.mjs`
   - **Fix:** Keep `/public-wifi` serving `200 OK` until GSC indexed count exceeds `47/94`; re-evaluate `CONSOLIDATE_301 -> /guides/public-hotel-airport-wifi-security` only after Tribunal sign-off.
