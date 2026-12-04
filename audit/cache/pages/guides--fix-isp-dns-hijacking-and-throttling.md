# Page Audit: `guides--fix-isp-dns-hijacking-and-throttling`

## 1. Header Metadata
- **Slug:** `guides--fix-isp-dns-hijacking-and-throttling`
- **URL Route:** `/guides/fix-isp-dns-hijacking-and-throttling`
- **File Path:** `website/guides/fix-isp-dns-hijacking-and-throttling.html` (`489` lines)
- **Category:** `landing-seo` (`/guides/*` UK ISP DNS hijacking & throttling pSEO spoke)
- **Template Architecture:** `tailwind+style.css` (`<html lang="en">`, warm mineral paper, `tailwind.min.css?v=fbbf784c` matching disk, `style.css?v=a5eea768` stale vs `a9a7265c`, `pricing-config.js?v=d45fc2a8` stale vs `aa3a77f1`, `nav.js?v=e9ff01fc` stale vs `91af9eb5`)
- **Overall Grade:** **D+** (*Visibly AI-Templated & Link-Bloated* — zero `<pre>` diagnostic commands unlike sister guides, 3 generic prose cards (`lines 263–277`) vulnerable to Competitor Swap, extreme **24-card related-link mesh dump** (`lines 312–414`) with 20 verbose 12–16 word raw H1s, stale `<!-- FAQ Section (Matches JSON-LD FAQPage) -->` comment (`line 280`), `<h3>` banner heading (`301`), fixed `.glass-nav` clipping `<article>` by `9–29px`, unmasked `390px` table overflow, `119ch` desktop prose, and `11` `<24×24px` tap targets)
- **Pillar Grades:**
  - **Pillar A (De-AI, Brand Authenticity & Proof of Work):** **D+**
  - **Pillar B (Content Quality & UX Writing):** **D+**
  - **Pillar C (Visual Design, Signal-to-Noise & Polish):** **D**
  - **Pillar D (34 UI/UX Laws & Psychology):** **D+**
  - **Pillar E (SaaS Lifecycle, Technical UX & Trust):** **C-**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `HTTP 200`, `scrollWidth: 1425`, `overflowPx: -15`, **fixed `.glass-nav` (`73px`) overlaps `<article>` by `9px`** (`firstMainChildTop: 64px`), `10 / 14` prose blocks `>75ch` (`max: 119ch`, `median: 86ch`), `minContrast` (`0` real failures), `12 / 49` non-prose targets `<44px` (`11 <24px`), table `846px` vs `846px`.
  - **768×1024 (Tablet):** `HTTP 200`, `scrollWidth: 753`, `overflowPx: -15`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `13px`** (`top: 64px`), `7 / 14` prose blocks `>75ch` (`max: 86ch`, `median: 78ch`), `12 / 49` targets `<44px` (`11 <24px`), table `703px` vs `703px`.
  - **390×844 (Mobile):** `HTTP 200`, `scrollWidth: 390`, `overflowPx: 0`, **fixed `.glass-nav` (`77px`) overlaps `<article>` by `29px`** (`top: 48px`), prose `max: 44ch` (`median: 36ch`), `12 / 46` non-prose targets `<44px` (`11 <24px`), `1 / 1` table (`lines 221–260`) overflows parent without `.edge-scroll-mask` (`375px` vs `340px`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Lines 204–207 (Quick Verdict)** and **Lines 263–277 (Sections 1–3, `187` words total across 3 sections):** Pure commodity VPN prose (`"Every internet connection begins with a domain name lookup..."`, `"blinding ISP deep packet inspection systems completely"`, `"receive guaranteed private DNS resolution alongside multi-gigabit throughput"`). Aside from mentioning `10.64.0.1` (`275`) and `£74.99/year` (`276`), any VPN brand could replace `"SWEEPR VPN"` and publish this verbatim.
- **Proof of Work Artifacts & Gaps:**
  - **Missing Proof:** Zero `<pre>` diagnostic commands (`nslookup`, `dig @1.1.1.1` vs `dig @10.64.0.1`, or `whois` NXDOMAIN hijack check) anywhere on the page! Contrast with `stop-isp-deep-packet-inspection-dpi` (`tshark`) or `detect-unknown-devices` (`arp -a`, `avahi-browse`)—this page *tells* users ISPs intercept port 53 without showing how to catch transparent proxying in 10 seconds.
  - **Unverified / Vague Claims:**
    1. **Line 276:** `"alongside multi-gigabit throughput"` and **Line 266:** `"10Gbps RAM-only servers"` lack real residential fibre iPerf3 proof (`Pending Capture ACT#313` per `protected-registry.json:2585`).
    2. **Line 238:** `"Zero search redirects; strict RFC standards"` (`strict RFC standards` is vague filler—name `NXDOMAIN` RFC 8020 / DNSSEC validation instead).
    3. **Line 424 (`<aside>`):** `"Run five rapid HTTP samples across your unencrypted line first, then compare encrypted WireGuard throughput via UDP 443."` Verified against `website/isp-throttling-test.html:643-662`: the tool genuinely runs a **5-sample HTTP RTT & jitter probe**, **not** a throughput (Mbps) test (`isp-throttling-test.html:693` requires manually typing speed test numbers). Saying `"compare encrypted WireGuard throughput"` slightly conflates HTTP RTT/jitter with Mbps speed!
- **Mechanism Over Adjectives:** Explains transparent UDP 53 proxying, NXDOMAIN hijacking, SNI handshake inspection, and DNSSEC on `10.64.0.1` (`lines 232–249, 270–275`), yet stays shallow (`6` short paragraphs total) without showing *how* a transparent proxy exposes itself (e.g., identical TTL or fake resolver IP on a non-existent TLD / `whoami.akamai.net` query).
- **Opinionated POV:** Correctly calls out why changing router DNS to `1.1.1.1` or `8.8.8.8` over plain UDP 53 fails (`lines 8, 193, 286`), which is a strong contrarian insight—yet fails to back it up with a 3-line test command.
- **AI Clichés Detected:** Generic textbook phrasing (`"Every internet connection begins with a domain name lookup"` `265`), vague modifiers (`"blinding ISP deep packet inspection systems completely"` `266`, `"multi-gigabit throughput"` `276`), and `24`-card raw-H1 link dump (`312–414`).
- **Cross-Page & Product Truth Inconsistencies (Exact Lines):**
  - **Line 280 Stale Comment:** `<!-- FAQ Section (Matches JSON-LD FAQPage) -->` — no `FAQPage` schema exists (purged per `#250` / `ci-seo-quality-gate.mjs`).
  - **Line 301 Heading Hierarchy:** Conversion Banner uses `<h3>` (`Keep Every DNS Lookup Inside Encrypted WireGuard`), nesting it under FAQ `<h2>` (`line 282`), whereas sister guides use `<h2>`.
  - **Line 33 (`SoftwareApplication.operatingSystem`):** Unconditionally lists `iOS` and `Linux` (`#220`/`#240` pre-launch conflict).
  - **Line 2 (`<html lang="en">`) vs Line 18 (`og:locale="en_GB"`):** Locale mismatch; also `title` (`7`) & `H1` (`186`) specifically target **UK ISPs**, yet `lines 338, 358, 370, 378` dump Comcast US, Rogers Canada, T-Mobile US, and Telstra Australia cards into the bottom grid!

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`191–197`, 45w) is crisp, **but** the immediately following Quick Verdict card (`200–217`) repeats the exact same thesis (`UDP 53 intercepted -> WireGuard ChaCha20`) before any actionable detail appears. |
| **B2. Scannability** | **Fail** | Sections 1–3 (`263–277`) have zero bullet lists, zero code snippets, and `10 / 14` prose blocks `>75ch` (`max: 119ch`, `med: 86ch`); Related Guides (`312–414`) is an overwhelming **24-card wall** with 20 raw multi-line H1 titles (`335, 351, 387, 395`). |
| **B3. Plain Everyday Language** | **Needs Work** | `NXDOMAIN monetization`, `peering edges`, `AEAD cryptography` (`243`), `DNSSEC cryptographic verification` (`247`), and `NRPT` (`294`) appear with little everyday translation (e.g., *"hijacked 'page not found' results turned into ISP ad search pages"*). |
| **B4. Action-Oriented Labels** | **Needs Work** | `Pro Annual Plan (£6.25/mo) ->` (`214`) and `Download Client (~723 KB Win)` (`307`) are flat; contrast with `Run Free 10s ISP Throttling & Latency Test ->` (`195`) and `Measure ISP Throttling ->` (`427`). |
| **B5. User Outcomes Over Features** | **Needs Work** | `DNS Hijacking & DPI Throttling Countermeasures` (`204`) and `Enforcing DNS-over-WireGuard at the Gateway Layer` (`274`) sound like an RFC memo rather than helping users stop 8 PM buffering and ISP search redirects. |
| **B6. Progressive Disclosure** | **Fail** | Dumps a 24-card directory (`312–414`) at the bottom while omitting even a basic 2-step `dig`/`nslookup` verification check inside the main article (`263–277`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero Authenticode/SHA-256 reassurance near `/download` (`210, 307`); `line 254` shows `£1.99 1st Month` inside a table cell without disclosing `£12.49/mo` Month-2 renewal or `14-day refund` terms. |
| **B8. Consistent Voice / Tone** | **Needs Work** | Shifts from terse textbook summaries (`265–276`) to UK-specific FAQs (`285–295`) to generic global ISP link cards (`338–400`). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Only `189`, `264` (`Your Entire Household`), and `285–290` use `"you/your"`; `193, 206, 265–276` are almost entirely third-person passive/system prose (`"ISPs intercept"`, `"Pro subscribers receive"`). |
| **B10. Eliminate Redundancy** | **Fail** | Repeats `"UDP port 53"` + `"1.1.1.1 / 8.8.8.8"` + `"ChaCha20-Poly1305"` + `"10.64.0.1"` across `#direct-answer` (`193`), Quick Verdict (`206`), Table (`232–249`), Section 1 (`265`), Section 2 (`270`), Section 3 (`275`), and FAQ #1 (`286`)—while adding almost zero new proof in Sections 1–3! |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **CRITICAL Fixed `.glass-nav` Overlap (`9px` / `13px` / `29px`):**
  - `style.css:119` (`position: fixed`) clips `<article>` (`main` `py-12` at `line 178`) by **`9px` (`1440px`), `13px` (`768px`), and `29px` (`390px`)**.
- **Extreme Signal-to-Noise Failure (`lines 312–414`):**
  - The 24-card Related Guides grid (`312–414`) contains **20 `/solutions/*` cards** (`333–400`) pasted with full 12–16 word raw H1 headings (plus non-UK ISPs Comcast, Rogers, T-Mobile, Telstra on a `"UK ISPs"` guide!), dwarfing the actual article body (`263–277` is only 15 lines of HTML vs 102 lines of link-mesh cards!).
- **HTML Formatting & Hierarchy Flaws:**
  - **Line 217 & 261:** Missing newlines (`</div>    <div class="...">` and `</div><div class="space-y-10...">`) indicate rushed script concatenation.
  - **Line 280:** Stale HTML comment `<!-- FAQ Section (Matches JSON-LD FAQPage) -->`.
  - **Line 301:** `<h3>` Conversion Banner misnested under FAQ `<h2>` (`line 282`).
  - **Line 201–203:** `"DNS Shield Verified"` teal corner ribbon feels arbitrary vs emerald palette (`182, 191, 325–431`).
- **Mobile Table, Line-Length & Tap Targets:**
  - `390px` table (`221–260`) overflows `340px` parent (`375px`, `withoutMaskCount: 1`).
  - `1440px`: `10 / 14` prose blocks `>75ch` (`max: 119ch`, `med: 86ch`); `768px`: `7 / 14` `>75ch` (`max: 86ch`).
  - `390px`: `11` non-prose targets `<24×24px` (`12 <44×44px`).

### What to Delete / Cut (Exact Line Ranges)
- **Delete the redundant `"DNS Hijacking & DPI Throttling Countermeasures"` Verdict card (`lines 200–217`)** — it immediately echoes `#direct-answer` (`191–197`) and `Section 2` (`269–272`) without adding new proof.
- **Delete stale comment `<!-- FAQ Section (Matches JSON-LD FAQPage) -->` (`line 280`)** to prevent developer confusion with `ci-seo-quality-gate.mjs`'s zero-`FAQPage` rule.
- **Cut 16–18 off-topic/non-UK cards in the 24-card Related Guides dump (`lines 312–414`)** — especially US/CA/AU/TV/gaming mismatches (`325–340, 357–360, 365–380, 393–400`) — keeping `4–6` directly relevant UK ISP/DNS cards with concise `<=8`-word titles, subject to `#203` Tribunal approval.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Page-Specific Evidence |
|---|---|---|---|
| **Perception & Grouping (7)** | 1. Aesthetic-Usability Effect | **Needs Work** | `9–29px` fixed nav clipping (`178`), 24-card verbose bottom wall (`312–414`), and teal-vs-emerald color mixing (`200–248` vs `191, 325`) make the page feel auto-generated. |
| | 2. Common Region | **Pass** | Cards and table container (`217, 263, 281, 300, 416`) isolate sections clearly. |
| | 3. Proximity | **Needs Work** | `11` non-prose links (`188, 195, 440–448`) fail `>=24px` tap height at `390px`. |
| | 4. Prägnanz (Simplicity) | **Fail** | `24` link cards (`315–412`) with 3-line wrapped titles create heavy visual noise at the bottom of a short article. |
| | 5. Similarity | **Needs Work** | First 2 cards (`315–324`) use teal mixed-case labels + subtitles while cards 3–24 (`325–412`) switch to emerald uppercase pills with zero subtitles. |
| | 6. Uniform Connectedness | **Pass** | Table columns (`226–256`) and `<aside>` (`416–431`) group comparisons cleanly. |
| | 7. Von Restorff Effect | **Needs Work** | `24` near-identical white cards (`315–412`) flatten visual hierarchy completely. |
| **Memory, Attention & Decisions (14)** | 8. Choice Overload | **Fail** | **24 Related Guides cards** (`315–412`) + `9` footer links + `2` Verdict CTAs + `2` Banner CTAs + `2` `<aside>` CTAs = `49` interactive elements (`tapTot: 49` at `1440/768`). |
| | 9. Chunking | **Fail** | `24` ungrouped cards in one flat 2-column grid (`314–413`) plus `119ch` prose lines. |
| | 10. Cognitive Bias (Authority/Proof) | **Fail** | Claims `"10Gbps RAM-only servers"` (`266`), `"multi-gigabit throughput"` (`276`), and `"Compare encrypted WireGuard throughput"` (`424`) with **zero** CLI `dig` verification block or packet proof, unlike sister guides. |
| | 11. Cognitive Load | **Needs Work** | Repetitive prose across 6 short boxes + 24 off-topic links force the user to hunt for what actually applies to UK broadband. |
| | 12. Flow | **Needs Work** | Short `187`-word body (`263–277`) abruptly hits a `24`-card wall before reaching `<aside>` (`416`). |
| | 13. Goal-Gradient Effect | **Needs Work** | Weak progression: Verdict (`200`) -> Table (`220`) -> 3 generic text cards (`263–277`) -> FAQ (`281`), with no step-by-step `"Test if your ISP hijacks DNS right now"` block. |
| | 14. Hick's Law | **Fail** | `49` interactive targets total (`1440px`), dominated by `24` competing bottom cards (`315–412`). |
| | 15. Mental Model | **Pass** | Correctly explains why changing DNS to `1.1.1.1` on a router still leaks if port 53 is transparently proxied (`270, 286`). |
| | 16. Miller's Law | **Fail** | `24` ungrouped cards (`315–412`) = >3× the `7 ± 2` cognitive limit. |
| | 17. Peak-End Rule | **Needs Work** | `<aside>` (`416–431`) is well styled, **but** `line 424` promises `"compare encrypted WireGuard throughput"` via a latency/jitter HTTP probe (`isp-throttling-test.html`), setting up a subtle expectation mismatch. |
| | 18. Selective Attention | **Needs Work** | `29px` mobile header overlap clips `<article>` top padding; `24`-card grid steals focus from `<aside>` (`416`). |
| | 19. Serial Position Effect | **Needs Work** | Slot #3 (`325`: Smart-TV ACR tool) and Slot #4 (`329`: Renewal calculator) interrupt DNS/throttling intent while `disable-ipv6-leak` (`409`) is buried at slot #24. |
| | 20. Working Memory | **Needs Work** | Repeats `10.64.0.1`, `UDP 53`, `51820`, `SNI`, `DNSSEC`, `NXDOMAIN` without a compact 3-step cheat sheet. |
| | 21. Zeigarnik Effect | **Pass** | Question `"Why does setting 1.1.1.1... still fail transparent DNS proxy checks?"` (`285`) motivates testing via `/tools/leak-test` (`315`) and `/tools/isp-throttling-test` (`306, 427`). |
| **System & Design Principles (9)** | 22. Doherty Threshold | **Pass** | Static HTML + `speculationrules` (`453–487`) loads quickly. |
| | 23. Fitts's Law | **Fail** | `11` non-prose targets `<24×24px` (`12 <44×44px`) at `390px` (`188, 195, 440–448`). |
| | 24. Jakob's Law | **Needs Work** | `9–29px` fixed navbar overlap (`58, 178`) and `<h3>` Conversion Banner (`301`). |
| | 25. Occam's Razor | **Fail** | `24`-card mesh (`312–414`) + redundant Verdict card (`200–217`) bloat page length by >120 lines of low-signal cards. |
| | 26. Paradox of the Active User | **Needs Work** | Users wanting a fast command-line check (`nslookup`/`dig`) to verify transparent DNS proxying find zero code blocks on the page. |
| | 27. Pareto Principle | **Pass** | Focuses on the core insight: UDP 53 plaintext vs encrypted `10.64.0.1` inside WireGuard (`udp/51820`). |
| | 28. Parkinson's Law | **Needs Work** | Body content is overly thin (`187` words in `263–277`), padded out by a massive 24-card link dump. |
| | 29. Postel's Law | **Pass** | Uses `pricing-config.js` `data-price` spans in table (`254`), banner (`303`), and Section 3 (`276`), though `<aside>` (`428`) hardcodes `£74.99/yr`. |
| | 30. Tesler's Law | **Pass** | Guides users to `/tools/isp-throttling-test` and `/tools/leak-test` rather than requiring manual packet sniffing. |
| **Interaction & Conversion (4)** | 31. Information Scent | **Needs Work** | `<aside>` (`424`) implies `/tools/isp-throttling-test` measures `"WireGuard throughput"` (Mbps), whereas the live tool measures `5-sample HTTP RTT & jitter` (`isp-throttling-test.html:643-693`); `line 254` hides Month-2 `£12.49/mo` renewal rate next to `£1.99 1st Month`. |
| | 32. Visibility of System Status | **Needs Work** | `#mobileNavDrawer` desktop resize leak (`nav.js:530`). |
| | 33. Error Prevention | **Needs Work** | Unmasked `390px` table overflow (`375px` vs `340px`); `SoftwareApplication` `iOS` claim (`33`) risks App Store confusion; missing `data-price` on `<aside>` (`428`). |
| | 34. Fogg Behavior Model | **Needs Work** | Clear trigger (`Run Free ISP Throttling Test` `306`), **but** low Proof/Trust (zero CLI proof, generic prose) and `24`-card bottom distraction lower conversion momentum. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 1 (Discovery)** -> **Browser Lead Magnets** (`/tools/isp-throttling-test`, `/tools/leak-test`) -> **Stage 2 (Trial/Annual Checkout)**. Lacks a clear `/order?plan=monthly&offer=intro` bridge (table `254` mentions `£1.99 1st Month` without linking it or disclosing `£12.49/mo` renewal).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Fast browser TTV via `/tools/isp-throttling-test` (`195, 306, 427`), though copy at `line 424` misstates it as comparing `"throughput"` instead of `"HTTP RTT latency & jitter"`.
  2. **Self-Serve to Support Handoffs:** Footer-only `/support` (`447`); zero guidance on what to do if an ISP blocks `udp/51820` (`Alternate udp/443` isn't even mentioned in `263–277` despite being a core SWEEPR feature!).
  3. **Lifecycle Messaging Alignment:** Uses `data-price` spans in `lines 214, 254, 276, 303`, **but** hardcodes `Flat £74.99/yr Plans` inside `<aside>` (`line 428`).
  4. **Involuntary Churn Prevention:** N/A (acquisition spoke).
- **Responsiveness (`1440/768/390`):**
  - `0px` horizontal overflow (`1425/1440`, `753/768`, `390/390`).
  - **Nav Overlap (`9px` / `13px` / `29px`):** `style.css:119` fixed `.glass-nav` overlaps `<article>` (`main` `py-12` at `178`).
  - **Table Overflow (`390px`):** `221–260` (`375px` vs `340px`, `withoutMaskCount: 1`).
  - **Prose Measure (`1440px` & `768px`):** `10 / 14` blocks `>75ch` at `1440px` (`max: 119ch`, `med: 86ch`); `7 / 14` `>75ch` at `768px` (`max: 86ch`).
  - **Tap Targets (`390px`):** `11 <24×24px` (`12 <44×44px`).
- **Privacy & Legal Irony Check:** GA4 (`G-7D28EEMNXX`, `45–51`) disclosed in `privacy.html`; `SWEEPR VPN (UK Sole Trader)` (`33, 438`) and `SWEEPR VPN Engineering` (`188`) compliant; zero geo-unblocking claims.
- **OS/Desktop Edge States:** `SoftwareApplication.operatingSystem` (`line 33`) lists `iOS` unconditionally (`#220`/`#240` conflict).
- **CWV, SEO, OG & WCAG 2.2 AA:**
  - `<title>` (`56` chars `<=60` ✅), `<meta description>` (`152` chars `<=160` ✅), `#direct-answer` (`45` words in `40–60`w ✅), `og:image` (`og-guides.png` ✅), `speculationrules` (`453–487` ✅), `0` `FAQPage`/`HowTo` JSON-LD ✅, `0` heading skips reported by M2 (though `line 301` `<h3>` is misnested under FAQ `<h2>` `282`).
  - **HTML `lang` mismatch:** `<html lang="en">` (`2`) vs `og:locale="en_GB"` (`18`).
  - **Stale Asset Hashes:** `style.css?v=a5eea768` (`a9a7265c`), `pricing-config.js?v=d45fc2a8` (`aa3a77f1`), `nav.js?v=e9ff01fc` (`91af9eb5`).
  - **WCAG 2.2 AA:** Fails SC 2.5.8 Target Size (`11` targets `<24×24px` at `390px`) and heading outline (`<h3>` banner at `301`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Commodity Section 1–3 Prose Without Verification Proof (`lines 263-277`)
- **Before (`lines 264–266` & `274–276`):**
  > `265–266`: `Every internet connection begins with a domain name lookup. When queries travel in unencrypted plaintext over UDP port 53, upstream broadband hardware logs destination hostnames, timing intervals, and application types, building detailed metadata trails used for bandwidth throttling and targeted ad profiling. SWEEPR VPN routes name lookups exclusively over private, kernel-accelerated WireGuard tunnels to 10Gbps RAM-only servers, blinding ISP deep packet inspection systems completely.`
  > `275–276`: `SWEEPR VPN binds all name resolution requests to an in-tunnel gateway resolver at 10.64.0.1... Pro subscribers (£74.99/year — Save 50%) receive guaranteed private DNS resolution alongside multi-gigabit throughput across 3 simultaneous devices and compatible routers.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut textbook opener (`Every internet connection begins...`) and unverified `"multi-gigabit throughput"`; add a real 3-line CLI proof (`dig` / `nslookup` transparent proxy check) plus `Alternate UDP 443` fallback.
  - *Round 2 (Critique — Pillar A + B2/B3/B9):* Convert into crisp "you/your" prose + runnable `<pre class="bg-slate-900 text-emerald-300 ...">` command block showing how to catch an ISP transparent DNS proxy on UDP 53 vs `10.64.0.1`, and wrap `£1.99`/`£74.99` with `0% renewal hike` + `14-day refund`.
  - *Round 3 (Refine — Critic Sign-off):* Approved—passes Competitor Swap Test and matches sister guides' Proof of Work standard.
- **A-grade Final Iterated Rewrite (`lines 264–277`):**
  > *(Section 1)* `When your router sends unencrypted DNS lookups over UDP port 53—even to 1.1.1.1 or 8.8.8.8—your ISP's edge routers can intercept the packet, log every site you visit, and redirect mistyped domains to ISP ad pages. Test whether your line intercepts port 53 or compare live evening latency in 10 seconds:`
  > `<pre class="bg-slate-900 text-emerald-300 text-xs sm:text-sm p-4 rounded-xl overflow-x-auto"><code># Check if your ISP intercepts UDP port 53 (compare off-VPN vs inside SWEEPR 10.64.0.1):`
  > `nslookup whoami.akamai.net 1.1.1.1`
  > `# Inside WireGuard (10.64.0.1), lookups travel inside ChaCha20 UDP :51820 or Alternate UDP :443</code></pre>`
  > *(Section 3)* `SWEEPR VPN binds every lookup to our in-tunnel resolver at <code>10.64.0.1</code> over WireGuard (<code>udp/51820</code> or firewall-friendly Alternate <code>udp/443</code>) on diskless 10Gbps RAM-only nodes. Protect 3 devices plus unlimited WireGuard routers from <span data-price="annualStr">£74.99</span>/yr (<span data-price="annualPerMonthStr">£6.25</span>/mo flat—0% Year-2 renewal hikes, 14-day money-back guarantee).`

### Item 2: Redundant Verdict Card (`lines 200-217`)
- **Before:**
  > Heading: `DNS Hijacking & DPI Throttling Countermeasures`
  > Body: `ISPs intercept standard UDP port 53 traffic to catalog domain lookups and enforce evening throttling policies. SWEEPR VPN encapsulates all DNS operations inside authenticated ChaCha20-Poly1305 WireGuard tunnels, preventing transparent middleboxes from reading or altering domain records.`
  > CTAs: `Download SWEEPR VPN (~723 KB Win)` | `Pro Annual Plan (£6.25/mo) →`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Either delete `200–217` as redundant with `#direct-answer` (`191–197`) or differentiate it with concrete Authenticode/browser-test framing and clear pricing.
  - *Round 2 (Critique — Pillar B1/B7/B10):* Deleting the duplicate prose (`204–207`) or converting into a slim action bar avoids repeating `#direct-answer` while still giving `1440px` above-the-fold users a verified `~723 KB` Windows Authenticode download + `£1.99` 1st-month option.
  - *Round 3 (Refine — Critic Sign-off):* Approved—concise, zero prose duplication, Authenticode trust cue included.
- **A-grade Final Iterated Rewrite (if retained as compact action strip instead of duplicate essay):**
  > Heading: `Stop Port 53 Hijacking Without Changing Router Settings`
  > Body: `Run our ~723 KB Windows app (Microsoft Authenticode signed) or export a router WireGuard <code>.conf</code> to force every DNS lookup through <code>10.64.0.1</code>.`
  > CTAs: `Download Windows App (~723 KB)` | `Try 1st Month (<span data-price="introStr">£1.99</span>, then <span data-price="monthlyStr">£12.49</span>/mo) →` (`/order?plan=monthly&offer=intro`)

### Item 3: Conversion Banner `<h3>` & Vague Pricing (`lines 301-308`)
- **Before:**
  > `<h3 class="text-2xl md:text-3xl font-black mb-3">Keep Every DNS Lookup Inside Encrypted WireGuard</h3>`
  > `Stop transparent port-53 redirects and evening SNI shaping across 3 devices and router gateways at £74.99/yr flat.`
  > CTAs: `Run Free ISP Throttling Test` | `Download Client (~723 KB Win)`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Fix `<h3>` -> `<h2>`, add 14-day refund + 0% renewal hike + `£1.99` 1st-month trial option, and replace `"Download Client (~723 KB Win)"` with outcome-led copy.
  - *Round 2 (Critique — Pillar B4/B7 + Pillar C Heading Hierarchy):* Ensure `10.64.0.1` + `Alternate UDP 443` stay front and center for users hitting evening ISP shaping.
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `<h2 class="text-2xl md:text-3xl font-black mb-3">Keep Every DNS Lookup Inside Encrypted WireGuard</h2>`
  > `Stop port-53 redirects and evening SNI shaping across 3 devices plus unlimited routers at <span data-price="annualStr">£74.99</span>/yr locked flat (0% renewal hike, 14-day refund guarantee)—or test 1 month for <span data-price="introStr">£1.99</span>.`
  > CTAs: `Run Free 10s ISP Latency Test` | `Download Windows App (~723 KB)`

### Item 4: `<aside>` Latency-vs-Throughput Mismatch & Hardcoded Price (`lines 424, 428`) `[TRIBUNAL_CANDIDATE: #250]`
- **Before:**
  > `424`: `Run five rapid HTTP samples across your unencrypted line first, then compare encrypted WireGuard throughput via UDP 443.`
  > `428`: `Flat £74.99/yr Plans`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Align `424` with what `/tools/isp-throttling-test` actually measures (`5-sample HTTP RTT latency & jitter probe` + manual speed shortfall calculator) rather than claiming automated `"WireGuard throughput"` testing, and add `data-price="annualStr"` on `428`.
  - *Round 2 (Critique — Pillar A + Pillar D Information Scent):* Keep within P2-4a `<aside>` character budget (`#250` Tribunal candidate).
  - *Round 3 (Refine — Critic Sign-off):* Approved.
- **A-grade Final Iterated Rewrite:**
  > `424`: `Run 5 rapid HTTP latency & jitter samples on your direct ISP line, log any evening speed shortfall, and compare encrypted WireGuard routing via UDP 443.`
  > `428`: `Flat <span data-price="annualStr">£74.99</span>/yr Plans`

---

## 8. Protected-Registry / Tribunal Flags
- **`[TRIBUNAL_CANDIDATE: #203]` — 24-Card Related Guides Mesh (`lines 312–414`):** Pruning 16–18 off-topic/non-UK `/solutions/*` cards (`325–400`) or shortening 15-word raw H1s directly affects `#203` internal link-equity counts (`avg ~20.7 inlinks`).
- **`[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`line 33`):** Unconditionally lists `iOS` (pre-launch) and `Linux` (CLI `.conf` only).
- **`[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — `title` (`7`), `meta description` (`8`), `H1` (`185–187`), `#direct-answer` (`191–197`, 45w), `#eeat-author-byline` (`188`), `<aside>` (`416–431`):** Protected SEO & P2-4a journey-card items.

---

## 9. Actionable Fixes
1. **[P1 | Effort: Low | Impact: High]** **Fix fixed `.glass-nav` `9px`/`13px`/`29px` `<article>` overlap** (`website/guides/fix-isp-dns-hijacking-and-throttling.html:58, 178` or `website/style.css:119`). Add `pt-24 md:pt-28` on `<main>`.
2. **[P1 | Effort: Med | Impact: High]** **Prune/condense 24-card Related Guides bloat (`lines 312–414`)** (`website/guides/fix-isp-dns-hijacking-and-throttling.html:312-414`) `[TRIBUNAL_CANDIDATE: #203]`. Cut irrelevant US/CA/AU/Smart-TV cards and condense remaining 6 UK ISP/DNS cards to concise `<=8`-word titles.
3. **[P1 | Effort: Low | Impact: High]** **Add `.edge-scroll-mask` to table wrapper (`line 221`) & fix `11` `<24×24px` tap targets at `390px` (`lines 188, 195, 440–448`)**. Eliminates unmasked `375px` vs `340px` mobile table overflow (`withoutMaskCount: 1 -> 0`) and satisfies WCAG 2.2 SC 2.5.8.
4. **[P1 | Effort: Low | Impact: High]** **Add runnable `nslookup`/`dig` proof snippet to Sections 1–3 (`lines 263–277`), remove unverified `"multi-gigabit throughput"` (`276`), and fix `<aside>` latency-vs-throughput claim (`line 424`)** `[TRIBUNAL_CANDIDATE: #250]`.
5. **[P1 | Effort: Low | Impact: Med]** **Fix `<h3>` Conversion Banner heading (`line 301` -> `<h2>`), delete stale `FAQPage` comment (`line 280`), wrap `line 428` in `data-price`, and fix `lang="en"` -> `lang="en-GB"` (`line 2`)**.
6. **[P1 | Effort: Low | Impact: Med]** **Qualify `iOS` pre-launch in JSON-LD `operatingSystem` (`line 33`)** `[TRIBUNAL_CANDIDATE: #220 / #240]`.
7. **[P2 | Effort: Low | Impact: Med]** **Constrain prose `max-w-[68ch]` (`119ch -> <=68ch`), clean concatenated tags (`lines 217, 261`), and refresh stale `?v=` hashes (`style.css` -> `a9a7265c`, `pricing-config.js` -> `aa3a77f1`, `nav.js` -> `91af9eb5`)**.
