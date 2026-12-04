# Page Audit: `guides--detect-unknown-devices-on-home-wifi`

## 1. Header Metadata
- **Slug:** `guides--detect-unknown-devices-on-home-wifi`
- **URL Route:** `/guides/detect-unknown-devices-on-home-wifi`
- **File Path:** `website/guides/detect-unknown-devices-on-home-wifi.html` (`464` lines)
- **Category:** `landing-seo` (`/guides/*` local Wi-Fi scanner lead-magnet pSEO spoke)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, warm mineral paper, `tailwind.min.css?v=fbbf784c` matching disk, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`)
- **Overall Grade:** **D** (*Visibly AI-Generated / High Friction* — unreadable **`1.22:1` contrast failure** inside both `<pre>` code blocks caused by uncompiled `text-indigo-200`, fixed `.glass-nav` clipping `<article>` by `9–29px` across every viewport, unverified `"24/7 Intruder Watch"` / `"instant alerts"` framing lacking desktop UI proof, off-brand indigo palette clashing with emerald brand tokens, unmasked `390px` table overflow, and `11` WCAG `<24×24px` tap targets)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **C**
  - **Pillar B (Content Quality & UX Writing):** **C-**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15` (`0px` horizontal overflow), **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`** (`firstMainChildTop: 64px`), **WCAG contrast failure (`1.22:1`, req `4.5:1`)** on `<code>` inside both `<pre>` blocks (`lines 269, 286`: `rgb(31,41,55)` on `rgb(15,23,42)`), `10 / 13` prose blocks `>75ch` (`max: 118ch`, `median: 95ch`), `12 / 32` non-prose targets `<44px` (`11 <24px`), table `846px` vs `846px`.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`** (`top: 64px`), **WCAG `1.22:1` contrast failure** on both `<pre>` blocks, `3 / 13` prose blocks `>75ch` (`max: 79ch`, `median: 73ch`), `12 / 32` targets `<44px` (`11 <24px`), table `703px` vs `703px`.
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`** (`top: 48px`), **WCAG `1.22:1` contrast failure** on both `<pre>` blocks, prose `max: 44ch` (`median: 36ch`), `12 / 29` non-prose targets `<44px` (`11 <24px` — `#eeat-author-byline` link, `#direct-answer` link, 9 footer links), `1 / 1` table (`lines 224–261`) overflows parent without `.edge-scroll-mask` (`451px` vs `340px`).
  - **Shared Nav Leak (M2):** `nav.js:530` sets inline `drawer.style.display = 'block'` on mobile open, leaking `#mobileNavDrawer` visibly at `1440px` and locking `body.style.overflow = 'hidden'` on resize.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Lines 189, 204–207:** While the ARP/mDNS/SSDP/OUI mechanism is concrete, the top badge (`Home Wi-Fi Security Guide`, `183`), `"Layer-2 LAN Audit"` corner ribbon (`201–203`), and conversion headline (`Identify Every MAC Vendor & Rogue Client on Your Subnet Free`, `323`) read like generic engineering-template copy, and the indigo accent cards (`200–217, 349–363`) feel lifted from a stock Tailwind template rather than SWEEPR's brand identity.
- **Proof of Work Artifacts & Gaps:**
  - **Present (Strong):** Lines `269–280` & `286–291` provide real `arp -a`, `ip -4 neigh show`, `avahi-browse`, `dns-sd`, and IEEE OUI prefix rules (`EC:FA:BC` Espressif, `B8:27:EB` Raspberry Pi, locally administered randomized MAC bit `2/6/A/E`), plus exact OS APIs (`GetIpNetTable2`, `NET_RT_FLAGS`, netlink at `line 292`) and embedded `oui.bin` (`237`).
  - **Gaps:**
    1. **Zero Visual/Sample Output Proof of SWEEPR's 30-Second Scanner:** No sample terminal/UI output table showing what the `~723 KB` Windows scanner actually outputs (`IP | MAC | Vendor | Open Gateway Ports | Risk Flag`), nor any Windows Authenticode / SHA-256 hash (`B2D1A295...`) verification.
    2. **Unverified `"24/7 Intruder Watch"` Presentation (`lines 214, 298, 333`):** Per `sweepr-wireguard-and-lan-radar/SKILL.md:48-49`, the `wifi_radar` add-on includes a *"Real-Time New Device Watcher"* (`arp/mDNS` listener triggering a native OS toast when a new MAC joins), **but** the page labels it `"24/7 Intruder Watch"` / `"24/7 Wi-Fi Radar"` without clarifying it runs locally on the desktop machine while powered on (not a 24/7 cloud/router daemon unless installed on an always-on host) and without showing a single sample alert screenshot or exact notification format.
- **Mechanism Over Adjectives:** High technical density (`ARP/NDP`, `mDNS _googlecast/_hap/_airplay`, `SSDP 239.255.255.250:1900`, `TR-069 CWMP :7547`, `UPnP IGD`), slightly undercut by `"stealthy IoT electronics"` (`189`), `"frequently"` (`285`), and `"completely unprivileged"` (`316`).
- **Opinionated POV:** Strongly argues why router DHCP lease tables are broken (24h stale caches + blind to static IPs, `line 206`) and why `nmap` is overkill/risky (`sudo`/`Npcap` + TCP SYN floods on fragile IoT chips, `lines 244, 316`).
- **AI Clichés Detected:** `7` em-dashes (`lines 33, 238, 269, 286, 297, 298`), stock Tailwind indigo-card gradient aesthetic (`border-indigo-500/30`, `bg-indigo-600`, `bg-indigo-50/50`), and raw unedited H1s dumped into Related Guides cards (`lines 374, 382, 386` wrap to 3–4 lines).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Line 33 (`SoftwareApplication.operatingSystem`):** Unconditionally lists `iOS` and `Linux` (`Windows 10, Windows 11, macOS, Linux, iOS, Android, OpenWrt, GL.iNet, pfSense`) despite Apple App Store `iOS` being pre-launch (`#220`/`#240`) and Linux having CLI `.conf` only (`protected-registry.json:2511`).
  - **Line 292:** Mentions `"netlink on Linux"` alongside `"SWEEPR's non-privileged desktop scanner"`, while `line 325` specifies `~723 KB Windows (~7.6 MB macOS)`—creating ambiguity about whether a Linux desktop GUI scanner ships (no hosted Linux desktop binary exists yet per `protected-registry.json:2361`).
  - **Line 2 (`<html lang="en">`) vs Line 18 (`og:locale="en_GB"`):** Generic `en` tag mismatches UK `en_GB` locale and `£` default pricing.
  - **Line 298 Hardcoded Pricing:** Hardcodes `(£74.99/yr — £6.25/mo ... +£14.99/yr)` in prose without `<span data-price="...">` wrappers, whereas `lines 214, 325` use `data-price` spans—so switching currency via `#currencySelectorMount` updates the CTA/banner while leaving `line 298` stuck in GBP!
  - **Line 214 & Line 332 (`Add 24/7 Wi-Fi Radar ->`):** Links to `/order?plan=annual` without `&addon=wifi_radar` (verify whether `/order` pre-checks the Wi-Fi Radar add-on—without an explicit param or clear copy, users clicking `"Add 24/7 Wi-Fi Radar"` land on standard VPN Annual checkout with the add-on unchecked per `#212`!).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`191–197`, 54w) front-loads `arp -a`/`ip neigh`/mDNS/OUI cleanly, **but** the Quick Verdict card (`200–217`) immediately restates the same thesis (`"Combining non-privileged OS ARP/NDP..."`) before the user reaches actual commands at `line 269`. |
| **B2. Scannability** | **Needs Work** | At `1440px`, `10 / 13` prose blocks exceed `75ch` (`max: 118ch`, `med: 95ch`). Section 3 (`296–299`) buries 4 risky gateway ports + 3 remediation steps + paid upsell inside two dense paragraphs with zero bullet lists. |
| **B3. Plain Everyday Language** | **Needs Work** | Assumes readers know `NDP neighbor caches`, `locally administered bit`, `DTIM beacons` (`312`), `TR-069 CWMP (:7547)` (`297`), and `UPnP IGD` without brief plain-English tags (e.g., *"the hidden ISP remote-admin port"*). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Enable 24/7 Intruder Watch (£6.25/mo) ->` (`214`) and `Add 24/7 Wi-Fi Radar ->` (`333`) promise an instant radar toggle while actually linking to `/order?plan=annual` without explaining VPN + add-on pricing (`£74.99/yr + £14.99/yr`). |
| **B5. User Outcomes Over Features** | **Needs Work** | `Layer-2 LAN Audit` (`202`) and `Identify Every MAC Vendor & Rogue Client on Your Subnet Free` (`323`) are engineer-centric; most homeowners want to answer *"Is a stranger on my Wi-Fi or is that unknown device just my iPhone?"* |
| **B6. Progressive Disclosure** | **Needs Work** | Top hero pushes `.exe` download (`210`) immediately, yet hides the browser `/tools/whats-on-my-wifi` MAC lookup all the way down in `<aside>` (`391–406`) and Related Guides (`364`)! |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero microcopy near `/download` (`210, 328, 403`) explaining Authenticode signing, zero admin rights required (contrast with `nmap` needing `Npcap`), or that Mac (`~7.6 MB`) is supported while iOS/Android cannot run raw desktop ARP sweeps. Also no clarification on `line 214` that `+£14.99/yr` add-on is on top of `£74.99/yr`. |
| **B8. Consistent Voice / Tone** | **Needs Work** | Authoritative technical tone in Sections 1–3 (`266–299`) clashes with sensationalist `"24/7 Intruder Watch"` (`214`) and AI-template indigo card styling (`200–202`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Hero (`186, 189`) uses `"Your"`, then Quick Verdict (`206`) and FAQs (`307–316`) shift to impersonal technical third-person (`"Consumer ISP routers cache"`, `"Embedded IoT firmware often drops"`). |
| **B10. Eliminate Redundancy** | **Fail** | Repeats `"in 30 seconds"` / `"under 30 seconds"` 6 times (`186, 189, 193, 206, 210, 292`), repeats `"ARP/NDP + mDNS + SSDP + OUI"` across `#direct-answer` (`193`), Quick Verdict (`206`), Table (`237`), and Section 2 (`292`), and duplicates `/tools/whats-on-my-wifi` CTA in Related Guides (`364`) and `<aside>` (`391`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Contrast Defect (`1.22:1` — Completely Unreadable Code Blocks):**
  - Lines **`269`** (`# Windows & macOS — Read local IPv4 ARP`) and **`286`** (`# Linux (Avahi) / macOS (dns-sd)`) use `<pre class="bg-slate-900 text-indigo-200 ...">`. Because `text-indigo-200` is **not compiled in `website/tailwind.min.css`**, `<code>` inherits `body.text-gray-800` (`#1f2937`) on `bg-slate-900` (`#0f172a`) = **`1.22:1` contrast** across `1440px`, `768px`, and `390px`! Every single CLI command (`arp -a`, `ip neigh`, `avahi-browse`, `nmap`) is dark-gray-on-dark-navy and effectively invisible.
- **CRITICAL Fixed `.glass-nav` Overlap (`9px` / `13px` / `29px`):**
  - `style.css:119` forces `.glass-nav { position: fixed }` over Tailwind's `sticky` (`line 58`), while `<main class="max-w-4xl mx-auto px-6 py-12 md:py-16">` (`line 178`) only provides `64px` (`1440/768`) or `48px` (`390`) top padding. The `73px`/`77px` fixed navbar clips `<article>` by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **AI Tells & Visual Inconsistency:**
  - Off-brand indigo accents (`border-indigo-500/30` `200`, `bg-indigo-600` `201`, `bg-indigo-50/50 text-indigo-900` `231, 239, 245, 251, 257`, `text-indigo-600` `349–363`) collide awkwardly with SWEEPR's emerald (`#10b981`) brand palette (`182, 191, 364–406`).
  - Emoji icons (`⚡ 🛡️ 🔍 🚀`) inside `#navDropdownMenu` (`lines 77, 87, 97, 107`) violate crisp vector icon craft.
  - Related Guides (`lines 349–388`) mix two incompatible card styles: 3 old indigo cards with sub-descriptions (`349–363`) followed by 6 newer emerald-pill cards using bloated raw page titles (`374, 382, 386` up to 17 words).
- **Mobile Table & Tap-Target Defects (`390×844`):**
  - Table (`224–261`) overflows `340px` parent (`451px`, `withoutMaskCount: 1`) without `.edge-scroll-mask` in source HTML.
  - `11` non-prose interactive targets `<24×24px` (`#eeat-author-byline` Canary link, `#direct-answer` link, `9` footer links at `20px` height); `12 <44×44px`.
  - `10 / 13` prose blocks at `1440px` exceed `75ch` (`max: 118ch`, `med: 95ch`).

### What to Delete / Cut (Exact Line Ranges)
- **Delete off-brand indigo classes (`lines 200, 201, 231, 239, 245, 251, 257, 269, 286, 349–363`)** — unify onto `emerald-*` tokens and `text-emerald-300` (which *is* compiled in `tailwind.min.css`) so the `1.22:1` `<pre>` readability bug vanishes and visual hierarchy is consistent.
- **Delete the `"Layer-2 LAN Audit"` corner ribbon (`lines 201–203`)** — redundant AI-card ornament directly below the `"Home Wi-Fi Security Guide"` pill (`182–184`).
- **Cut off-topic / over-specific ISP mesh cards (`lines 376–383`: `hotel-captive-portal` & `nhs-guest-wifi`)** or trim verbose 17-word card headings (`374, 382, 386`) to `<=8` words, subject to `#203` Tribunal guardrails.
- **Cut unverified `"24/7 Intruder Watch"` phrasing (`lines 214, 298, 333`)** unless scoped accurately as *"Real-time new-MAC alerts while SWEEPR desktop runs (+£14.99/yr Wi-Fi Radar add-on)"*.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Fail** | `1.22:1` invisible dark-on-dark `<pre>` code blocks (`269, 286`), `9–29px` navbar clipping (`58, 178`), and clashing indigo-vs-emerald cards severely damage craft perception. |
| | 2. Common Region | **Pass** | Rounded white cards (`200, 220, 266, 283, 295, 303`) cleanly separate sections. |
| | 3. Proximity | **Needs Work** | Footer links (`414–424`) and inline text links (`188, 195`) lack `>=24px` tap-target padding on `390px`. |
| | 4. Prägnanz (Simplicity) | **Needs Work** | Mixes two competing card templates in Related Guides (`349–363` vs `364–387`) and dual color themes (indigo vs emerald). |
| | 5. Similarity | **Fail** | First 3 Related Guides (`349–363`) use `text-indigo-600` + descriptions while cards 4–9 (`364–387`) use uppercase `text-emerald-700` pills with no descriptions. |
| | 6. Uniform Connectedness | **Pass** | Table highlights (`231–257`) and `#direct-answer` (`191–197`) visually bind related columns and action links. |
| | 7. Von Restorff Effect | **Needs Work** | Both `<pre>` blocks (`269, 286`) intend to stand out on `bg-slate-900`, yet `text-indigo-200` failure turns them into dark unreadable rectangles (`1.22:1`). |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Needs Work** | `9` Related Guides cards (`349–387`) + `9` footer links + dual CTAs in Quick Verdict (`209–215`), Banner (`328–334`), and `<aside>` (`402–403`). |
| | 9. Chunking | **Needs Work** | `118ch` desktop prose lines (`206, 297, 298`) and ungrouped 9-card grid (`349–387`). |
| | 10. Cognitive Bias (Trust/Honesty) | **Needs Work** | `"Enable 24/7 Intruder Watch (£6.25/mo)"` (`214`) implies `£6.25/mo` includes Wi-Fi Radar, burying the `+£14.99/yr` add-on price until `line 298` (price-anchoring surprise). |
| | 11. Cognitive Load | **Needs Work** | `arp -a`, `NDP`, `IEEE OUI`, `mDNS`, `SSDP`, `DTIM beacons`, `TR-069 CWMP`, and `UPnP IGD` hit non-technical homeowners without plain-English anchors. |
| | 12. Flow | **Fail** | Users reading Section 1 & 2 (`269, 286`) hit unreadable `1.22:1` code blocks mid-tutorial; at `390px`, `29px` fixed nav covers the top badge/spacing (`178`). |
| | 13. Goal-Gradient Effect | **Pass** | Clear diagnostic sequence: identify OUI (`267`) -> mDNS/SSDP discovery (`284`) -> audit gateway ports & isolate IoT (`296`). |
| | 14. Hick's Law | **Needs Work** | Competing primary CTAs (`Download ~723 KB Win` `210` vs `Scan MAC Vendors Now` browser tool `402` vs `Enable Intruder Watch` `214`) split user intent. |
| | 15. Mental Model | **Pass** | Explaining *why* router DHCP tables lie (stale 24h cache + static IPs, `206`) matches and upgrades the homeowner's mental model. |
| | 16. Miller's Law | **Needs Work** | `9` Related cards (`349–387`) and `9` footer links (`415–423`) sit at the top edge of `7 ± 2` while verbose titles (`374, 382`) overload short-term scanning. |
| | 17. Peak-End Rule | **Pass** | `<aside>` (`391–406`) ends on a specific, plain-English action (`Translate Cryptic Router Chip Names Into Plain English -> /tools/whats-on-my-wifi`). |
| | 18. Selective Attention | **Needs Work** | Top `py-12` (`48px` on mobile) tucked under `77px` fixed `.glass-nav` steals `29px` of top breathing room above the hero badge (`182`). |
| | 19. Serial Position Effect | **Needs Work** | The best zero-friction entry point (`/tools/whats-on-my-wifi`) is pushed to slot #4 of Related Guides (`364`) and the bottom `<aside>` (`391`) instead of appearing next to the top `.exe` CTA (`210`). |
| | 20. Working Memory | **Needs Work** | Asking users to recall hex digits `2, 6, A, E` for MAC randomization (`279, 308`) without putting a quick 1-line example (`e.g. D2:44:... = Phone/Laptop Random MAC`) in the table. |
| | 21. Zeigarnik Effect | **Pass** | Framing forgotten IoT plugs and static-IP cameras hidden from router UIs (`204–206`) creates strong curiosity to scan one's own Wi-Fi. |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`428–462`) + deferred JS loads fast (`0` blocking third-party scripts). |
| | 23. Fitts's Law | **Fail** | `11` non-prose targets `<24×24px` (`12 <44×44px`) at `390px` (`188, 195, 415–423`). |
| | 24. Jakob's Law | **Needs Work** | Standard sticky/fixed nav pattern, broken by `9–29px` content overlap and inconsistent indigo vs emerald palette. |
| | 25. Occam's Razor | **Needs Work** | Redundant Quick Verdict card (`200–217`) repeats `#direct-answer` (`191–197`); `"Layer-2 LAN Audit"` ribbon (`201`) adds noise. |
| | 26. Paradox of the Active User | **Needs Work** | Users wanting a quick browser MAC check first before downloading an `.exe` don't see `/tools/whats-on-my-wifi` until line `364`. |
| | 27. Pareto Principle | **Pass** | Focuses on ARP + mDNS + OUI (`80%` of home-LAN discovery) without overwhelming users with packet-capture tooling. |
| | 28. Parkinson's Law | **Pass** | Scoped tightly to a 30-second scan workflow and 3 core technical steps (`266–299`). |
| | 29. Postel's Law | **Needs Work** | Clicking `"Add 24/7 Wi-Fi Radar"` (`333`) routes to `/order?plan=annual` without `&addon=wifi_radar` parameter handoff. |
| | 30. Tesler's Law | **Pass** | Absorbs OUI lookup and `GetIpNetTable2`/`NET_RT_FLAGS` complexity inside the unprivileged app while keeping manual CLI commands optional. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Fail** | `Enable 24/7 Intruder Watch (£6.25/mo)` (`214`) and `Add 24/7 Wi-Fi Radar` (`333`) omit that Wi-Fi Radar is a `+£14.99/yr` add-on on top of `£74.99/yr` (`£89.98/yr` total) and doesn't auto-select the add-on at `/order`. |
| | 32. Visibility of System Status | **Needs Work** | Desktop `#mobileNavDrawer` resize leak (`nav.js:530`) leaves drawer state desynced when resizing from `390px` to `1440px`. |
| | 33. Error Prevention | **Fail** | `text-indigo-200` on `bg-slate-900` (`269, 286`) prevents users from reading CLI commands; `lang="en"` (`2`) vs `en_GB` (`18`); missing `.edge-scroll-mask` on mobile table (`224–261`). |
| | 34. Fogg Behavior Model | **Needs Work** | Strong motivation (unknown devices / Airbnb cameras), **but** Ability is hindered by unreadable CLI snippets (`1.22:1`), missing Windows Authenticode/zero-admin reassurance at `line 210`, and no upfront link to `/tools/whats-on-my-wifi`. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Maps to **Stage 1 (Discovery)** -> **Free Diagnostic Hook** (`/download` 30s local LAN scanner & `/tools/whats-on-my-wifi`) -> **Stage 2 (Upgrade to Pro + Wi-Fi Radar Add-on)**. Currently leaks conversion trust at the Stage 1 -> Stage 2 handoff because `lines 214, 332` quote `£6.25/mo` for `"Intruder Watch"` without showing the `+£14.99/yr` add-on cost or passing `?addon=wifi_radar` to `/order`.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Free 30s unprivileged scanner (`~723 KB` Windows) has ultra-low TTV, yet browser-only or macOS/iOS visitors at the top of the page aren't offered `/tools/whats-on-my-wifi` (instant 0-download OUI lookup) until `line 364`.
  2. **Self-Serve to Support Handoffs:** Footer-only `/support` (`422`); no guidance if an unknown device turns out to be a neighbor using old WPA2 PSK or an exposed `:7547` ISP router port.
  3. **Lifecycle Messaging Alignment:** Line `298` hardcodes GBP (`£74.99/yr — £6.25/mo ... +£14.99/yr`) without `data-price` spans, desyncing from `pricing-config.js` when international users select USD/EUR/CAD/AUD/CHF/JPY.
  4. **Involuntary Churn Prevention:** N/A (acquisition spoke).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`9px` / `13px` / `29px`):** `style.css:119` `position: fixed` overlaps `<article>` across all 3 breakpoints (`main` uses `py-12 md:py-16` at `178`).
  - **Table Overflow (`390px`):** `lines 224–261` (`451px` vs `340px`, `withoutMaskCount: 1`).
  - **Prose Measure (`1440px`):** `10 / 13` blocks `>75ch` (`max: 118ch`, `med: 95ch`); `768px`: `3 / 13` `>75ch` (`max: 79ch`).
  - **Tap Targets (`390px`):** `11 <24×24px` (`188, 195, 415–423`), `12 <44×44px`.
- **Privacy & Legal Irony Check:**
  - Emphasizes `"Zero Cloud Map Uploads"` (`337`) for local LAN scans while running GA4 (`G-7D28EEMNXX`, `lines 45–51`) on the marketing website—disclosed cleanly in `privacy.html` Sections 1 & 5 (`#220`/`#240`). Entity `SWEEPR VPN (UK Sole Trader)` (`33, 413`) and `SWEEPR VPN Engineering` (`188`) match canonical truth.
- **OS/Desktop Edge States:** `SoftwareApplication.operatingSystem` (`line 33`) lists `iOS` & `Linux` unconditionally (`#220`/`#240` conflict). Does not clarify at `line 210` that the free `~723 KB` scanner is Windows (`~7.6 MB` macOS) while iOS/Android visitors should use `/tools/whats-on-my-wifi` in-browser first.
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`55` chars `<=60` ✅), `<meta description>` (`143` chars `<=160` ✅), `#direct-answer` (`54` words in `40–60`w ✅), `og:image` (`og-guides.png` ✅), `speculationrules` (`428–462` ✅), `0` `FAQPage`/`HowTo` JSON-LD ✅, `0` heading skips ✅.
  - **HTML `lang` mismatch:** `<html lang="en">` (`line 2`) vs `og:locale="en_GB"` (`18`).
  - **Stale Asset Hashes:** `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`).
  - **WCAG 2.2 AA:** **CRITICAL FAIL** on SC 1.4.3 Contrast (`1.22:1` on `lines 269, 286`) and **FAIL** on SC 2.5.8 Target Size (`11` targets `<24×24px` at `390px`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Unreadable `<pre>` Blocks & Off-Brand Card Styling (`lines 200-217, 269, 286`)
- **Before (`line 214` & `<pre>` `269, 286`):**
  > CTA (`214`): `Enable 24/7 Intruder Watch (£6.25/mo) →`
  > Badge (`201`): `Layer-2 LAN Audit`
  > `<pre>` (`269, 286`): `class="bg-slate-900 text-indigo-200 ..."` (`1.22:1` invisible text)
- **Rounds (1–3):**
  - *Round 1 (Draft):* Replace uncompiled `text-indigo-200` with `text-emerald-300` (compiled in `tailwind.min.css`) and remove the `"Layer-2 LAN Audit"` corner badge; rewrite `line 214` to disclose the `+£14.99/yr` Wi-Fi Radar add-on price transparently.
  - *Round 2 (Critique — Pillar A + B4/B7/B10):* `Enable 24/7 Intruder Watch` implies an always-on cloud monitor; specify what the add-on actually does (`Real-time new-MAC desktop alerts`) and add a zero-download browser fallback (`/tools/whats-on-my-wifi`) for non-Windows users.
  - *Round 3 (Refine — Critic Sign-off):* Approved—clean pricing honesty, brand alignment, and WCAG AA contrast fix.
- **A-grade Final Iterated Rewrite (`lines 208-216` & `<pre>` class):**
  > `<pre class="bg-slate-900 text-emerald-300 text-xs sm:text-sm p-4 rounded-xl overflow-x-auto">`
  > Primary CTA: `Run 30s Windows Scan (~723 KB, Zero Admin)` (`/download`)
  > Secondary CTA: `Check a MAC Address in Browser →` (`/tools/whats-on-my-wifi`)
  > Upsell micro-link: `Add Real-Time New-MAC Alerts (+£14.99/yr add-on) →` (`/order?plan=annual`)

### Item 2: Quick Verdict Paragraph (`website/guides/detect-unknown-devices-on-home-wifi.html:204-207`)
- **Before:**
  > Heading: `Why Router DHCP Tables Miss Headless IoT & Unknown Wi-Fi Clients`
  > Body: `Consumer ISP routers cache stale DHCP leases for 24 hours while hiding static-IP cameras or showing meaningless Unknown labels for randomized iOS/Android MACs. Combining non-privileged OS ARP/NDP neighbor lookups, mDNS service discovery, and IEEE OUI vendor classification maps every live radio on your subnet in under 30 seconds without touching router passwords.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove `"in under 30 seconds"` repetition (already in H1, subhead, `#direct-answer`, and button) and replace third-person `"Combining..."` with direct `"you/your"` framing.
  - *Round 2 (Critique — Pillar B3/B5/B9/B10):* Turn the explanation into a concrete 3-item scannable check explaining *what* a router hides so homeowners immediately grasp why their router admin page looks incomplete.
  - *Round 3 (Refine — Critic Sign-off):* Approved—eliminates redundancy while boosting scannability and plain-English clarity.
- **A-grade Final Iterated Rewrite:**
  > Heading: `Why Your Router's "Connected Devices" List Misses Hidden Gadgets`
  > Body: `Most ISP routers hold onto old DHCP leases for 24 hours, hide cameras configured with static IPs, and label randomized phone MAC addresses as "Unknown." You don't need your router admin password to get an accurate list: reading your computer's local ARP/NDP neighbor table alongside mDNS broadcasts and IEEE vendor prefixes exposes every active Wi-Fi chip—smart plugs, TVs, and unfamiliar hardware—100% locally on your machine.`

### Item 3: Section 3 Hardcoded Pricing & Overstated Alert Claim (`website/guides/detect-unknown-devices-on-home-wifi.html:297-298`)
- **Before:**
  > `Once unknown devices appear, inspect your router gateway for exposed management ports—specifically unencrypted HTTP (:80), legacy Telnet (:23), ISP remote-management TR-069 CWMP (:7547), and open UPnP IGD port forwards—and verify whether rogue DHCP leases belong to untrusted IoT modules or neighbors.`
  > `Quarantine suspicious smart plugs or cameras onto an isolated Guest SSID, rotate your WPA2/WPA3 passphrase, and optionally upgrade to SWEEPR VPN Pro (£74.99/yr — £6.25/mo for 3 devices plus router, 14-day refund policy) with the Wi-Fi Radar & Smart-TV Shield add-on (+£14.99/yr) for instant alerts whenever a brand-new MAC joins your Wi-Fi BSSID.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Break out the 4 risky gateway ports with plain-English explanations (`B3`) and wrap GBP amounts in `data-price` spans (`Pillar E` localization parity).
  - *Round 2 (Critique — Pillar A + B2/B7):* Qualify `"instant alerts"` so readers know the real-time MAC watcher runs via the desktop app on their Wi-Fi network rather than promising 24/7 cloud monitoring, and clarify that the scanner itself is free while Pro + Wi-Fi Radar adds continuous alerts + WireGuard encryption.
  - *Round 3 (Refine — Critic Sign-off):* Approved—scannable, localized, and 100% honest.
- **A-grade Final Iterated Rewrite:**
  > `Once an unfamiliar device shows up, check whether your router exposes risky management ports—plain HTTP (:80), legacy Telnet (:23), ISP remote-admin TR-069 (:7547), or automatic UPnP port forwards—and move suspect smart plugs or cameras onto an isolated Guest Wi-Fi network before changing your WPA2/WPA3 password.`
  > `The 30-second LAN scan is free with zero signup. If you also want encrypted WireGuard across 3 devices plus your router (<span data-price="annualStr">£74.99</span>/yr — <span data-price="annualPerMonthStr">£6.25</span>/mo, 14-day refund guarantee), you can add the Wi-Fi Radar &amp; Smart-TV Shield (<span data-price="addonAnnualStr">+£14.99</span>/yr) for desktop notifications whenever a new MAC address joins your Wi-Fi while SWEEPR is running.`

### Item 4: Conversion Banner (`website/guides/detect-unknown-devices-on-home-wifi.html:323-334`)
- **Before:**
  > Heading: `Identify Every MAC Vendor & Rogue Client on Your Subnet Free`
  > Body: `Run our ~723 KB Windows (~7.6 MB macOS) LAN scanner without admin rights or router passwords, then add continuous new-MAC intruder alerts and WireGuard encryption across 3 devices plus router from £6.25/mo (£74.99/yr).`
  > CTAs: `Download Free LAN Scanner` | `Add 24/7 Wi-Fi Radar →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix misleading `"from £6.25/mo"` + `"Add 24/7 Wi-Fi Radar ->"` pairing so users know the add-on is `+£14.99/yr` on top of Pro and add Windows Authenticode/SHA-256 reassurance.
  - *Round 2 (Critique — Pillar B4/B5/B7):* Replace sysadmin phrasing (`MAC Vendor & Rogue Client on Your Subnet`) with clearer homeowner outcome (`See Every Device on Your Home Wi-Fi in 30 Seconds`).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > Heading: `See Every Device on Your Home Wi-Fi in 30 Seconds`
  > Body: `Run our ~723 KB Windows (Authenticode-signed) or ~7.6 MB macOS scanner with zero admin rights or router passwords—scans never leave your machine. Need encrypted WireGuard across 3 devices plus router (<span data-price="annualPerMonthStr">£6.25</span>/mo billed <span data-price="annualStr">£74.99</span>/yr) and real-time new-device alerts (+£14.99/yr add-on)?`
  > CTAs: `Download Free Wi-Fi Scanner` | `View VPN + Wi-Fi Radar Plans →` (`/pricing`)

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 33`):** Unconditionally includes `iOS` (App Store pre-launch) and `Linux` (CLI `.conf` only).
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — `title` (`7`), `meta description` (`8`), `H1` (`185–187`), `#direct-answer` (`191–197`, 54w), `#eeat-author-byline` (`188`), `<aside>` (`391–406`):** Protected SEO invariants; edits to `#direct-answer` or `H1` must preserve `40–60`w and `<30%` 5-gram Dice overlap.
- **`[TRIBUNAL_CANDIDATE: #203]` — Related Guides Mesh (`lines 349–387`):** Removing off-topic `/solutions/*` cards (`376–383`) or shortening verbose card headings impacts `#203` internal link-equity checks.

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** **Fix `1.22:1` `<pre>` contrast failure** (`website/guides/detect-unknown-devices-on-home-wifi.html:269, 286`). Replace uncompiled `text-indigo-200` with `text-emerald-300` (compiled in `tailwind.min.css`), raising code contrast from `1.22:1` to WCAG AAA `>11:1` and removing off-brand indigo tokens across `lines 200–202, 231–257, 349–363`.
2. **[P1 | Effort: Low | Impact: High]** **Fix fixed `.glass-nav` `9px`/`13px`/`29px` `<article>` overlap** (`website/guides/detect-unknown-devices-on-home-wifi.html:58, 178` or `website/style.css:119`). Add `pt-24 md:pt-28` on `<main>` (or `sticky` override) so the `73–77px` fixed navbar never clips the hero badge/container across `1440/768/390`.
3. **[P1 | Effort: Low | Impact: High]** **Add `.edge-scroll-mask` to table wrapper** (`website/guides/detect-unknown-devices-on-home-wifi.html:224`). Change `<div class="overflow-x-auto">` to `<div class="overflow-x-auto edge-scroll-mask">` to fix the `451px` vs `340px` `390px` mobile table cue (`withoutMaskCount: 1 -> 0`).
4. **[P1 | Effort: Low | Impact: High]** **Fix `11` `<24×24px` tap targets at `390px`** (`website/guides/detect-unknown-devices-on-home-wifi.html:188, 195, 415–423`). Add `inline-flex items-center min-h-[44px] py-2` (on mobile) to `#eeat-author-byline a`, `#direct-answer a`, and `footer a` links so WCAG 2.2 Target Size (SC 2.5.8) passes.
5. **[P1 | Effort: Low | Impact: Med]** **Qualify `iOS` pre-launch in JSON-LD `operatingSystem` (`line 33`) and fix `lang="en"` -> `lang="en-GB"` (`line 2`)** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
6. **[P1 | Effort: Low | Impact: Med]** **Qualify `"24/7 Intruder Watch"` / wrap `line 298` GBP prices in `data-price` spans + clarify `+£14.99/yr` add-on pricing** (`lines 214, 298, 325, 333`). Eliminates currency drift and price-anchoring ambiguity.
7. **[P2 | Effort: Low | Impact: Med]** **Constrain desktop prose width to `max-w-[68ch]` (`118ch -> <=68ch`), refresh stale `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`), surface `/tools/whats-on-my-wifi` near line `210`, and standardize Related Guides (`349–387`)** `[TRIBUNAL_CANDIDATE: #203]`.
