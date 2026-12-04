# Page Audit: `guides--prevent-windows-11-dns-leaks-doh`

## 1. Header Metadata
- **Slug:** `guides--prevent-windows-11-dns-leaks-doh`
- **URL Route:** `/guides/prevent-windows-11-dns-leaks-doh`
- **File Path:** `website/guides/prevent-windows-11-dns-leaks-doh.html` (`324` lines)
- **Category:** `landing-seo` (`/guides/*` pSEO cluster)
- **Template Architecture:** `inline-dark` (`<html lang="en-GB">`, `#070b14` inline `<style>`, omits `tailwind.min.css`, `style.css`, and `pricing-config.js`; loads `nav.js?v=e9ff01fc` vs disk `91af9eb5`)
- **Overall Grade:** **C** *(Functional with High-Risk Footgun — deeply accurate Windows 11 `SMHNR`, `EnableAutoDoh`, `NRPT`, and `BlockDNS` WFP mechanics, but undermined by an **unwarned permanent Wi-Fi/Ethernet DNS lockout firewall command** (`184–186`) lacking rollback instructions, an inaccurate claim that Windows-only `WFP` runs natively on macOS/Linux/routers (`225`), the **highest median desktop line length (`117ch`)** of all 6 guides, unstyled human-UA `<pre>` copy/mobile-sheet bugs, and `iOS` pre-launch JSON-LD conflict)*
- **Pillar Grades:** Pillar A: **C+** | Pillar B: **C** | Pillar C: **C-** | Pillar D: **C-** | Pillar E: **C+**
- **Viewport Status (M2 Live Chrome 158 CDP):**
  - **1440×900 (Desktop):** `0px` horizontal overflow (`scrollWidth: 1425`), `0px` nav overlap (`header` sticky `77px`, `article` top `119px`), `11 / 12` prose blocks `>75ch` (`max: 130ch`, **highest `median: 117ch`** of all 13 `/guides/*`), `0` contrast failures (`min: 5.7:1`), `2` non-prose tap targets `<24px`, `7` `<44px`.
  - **768×1024 (Tablet):** `0px` horizontal overflow (`scrollWidth: 753`), `0px` nav overlap (`header` wraps to `160.6px`, `article` top `202.6px`), `6 / 12` prose blocks `>75ch` (`max: 93ch`, `median: 76ch`), `2` targets `<24px`, `7` `<44px`.
  - **390×844 (Mobile):** `0px` horizontal overflow (`scrollWidth: 390`), `0px` nav overlap (`header` `77px`), `1 / 1` table overflows parent without `.edge-scroll-mask` (`457px` vs `350px`), `2` non-prose tap targets `<24px` (`a` Canary `277.3×22px` line `139`; `a` `#direct-answer` `253.2×18px` line `145`), `3` `<44px`. Human-UA defects (hidden under `webdriver`): **two** `<pre>` blocks (`166–178`, `183–186`) inject unstyled `.sweepr-pre-copy` buttons with dual `39×39px` SVGs (`nav.js:173-199`), and `#mobileInstallHelperSheet` (`nav.js:652`) drops to `position: static` below `<footer>`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Passes Swap Test (Unique to SWEEPR):** Specific Windows 11 registry paths (`DisableSmartNameResolution`, `EnableAutoDoh`, `Get-DnsClientNrptRule`), WireGuard `BlockDNS` WFP mechanics tied to `DNS = 10.64.0.1` (`182`), and ASN-level resolver verification (`230`).
  - **Fails Swap Test (Commodity Copy):** Pill badge (`137`), `"See Annual Savings"` (`156`), `"our plans page"` (`225`), and appended TechArticle suffix `"Free 30-second Home Wi-Fi scanner and 10Gbps WireGuard telemetry blocklist guide."` (`94` — Smart-TV blocklist copy pasted onto a Windows 11 DNS guide!).
- **Proof of Work Artifacts & Gaps:**
  - **Present:** Exact PowerShell & registry keys (`167–178`), Windows Defender `New-NetFirewallRule` syntax (`184–186`), `Set-NetIPInterface` metric command (`228`), and `10.64.0.1` consistency across every section.
  - **Gaps:**
    1. **No Sample `Get-DnsClientNrptRule` / `nslookup` Output:** Shows zero real before/after terminal output demonstrating ISP `192.168.1.1` leak vs. `10.64.0.1` isolation.
    2. **Installer Footprint & Authenticode Missing in `.cta-strip`:** `.cta-strip` (`149–158`) omits `~723 KB` Windows WinForms+WebView2 footprint, Microsoft Authenticode signing, and SHA-256 (`B2D1A295...`) despite targeting Windows 11 users downloading an `.exe`.
- **Mechanism Over Adjectives:** Excellent explanation of why LAN `192.168.1.1` (<1ms RTT) beats remote VPN DNS in SMHNR parallel races (`161`) and how Chromium/Edge `EnableAutoDoh` bypasses UDP 53 filters via port 443 (`162`).
- **Opinionated POV:** Correctly warns users *against* browser DoH (`"Use secure DNS"`) while on a VPN (`229`), explaining that browser DoH leaks SNI/browsing metadata to third-party DoH resolvers and bypasses WireGuard `10.64.0.1` sinkholing.
- **AI Clichés Detected:** `2` em-dashes (`225, 229`); `.lead` (`140`) duplicates `<meta description>` (`7`) + `TechArticle.description` (`94`).
- **Technical Safety & Cross-Page Truth Inconsistencies:**
  1. **P0 User-Footgun — Unwarned Permanent DNS Lockout (`lines 183–186`):** `New-NetFirewallRule ... -Action Block -Protocol UDP -RemotePort 53 -InterfaceType Wireless,Wired` (and TCP 53 + DoT 853) permanently blocks **all** DNS on Wi-Fi and Ethernet—**even when the VPN is disconnected**, breaking normal internet access whenever WireGuard is off! No warning note and no `Remove-NetFirewallRule` undo command are provided.
  2. **Windows-Only WFP API Misattributed to macOS/Linux/Routers (`line 225`):** `"SWEEPR VPN applies kernel WFP DNS locking natively across Windows 11, macOS, Linux, and routers"` — **WFP (Windows Filtering Platform) exists only on Windows**; macOS uses PF/NetworkExtension, Linux uses `nftables`/`.conf` CLI only (no GUI client), and routers use `dnsmasq`/`nftables`/`iptables`.
  3. **Literal `"wg0"` Interface Alias Assumption (`line 228`):** Recommends `Set-NetIPInterface -InterfaceAlias "wg0" -InterfaceMetric 5`, whereas SWEEPR's Windows tunnel interface name may differ (should note checking `Get-NetIPInterface` or `<TUNNEL_NAME>`).
  4. **Pre-Launch `iOS` Conflict (`line 25`):** `SoftwareApplication.operatingSystem` unconditionally lists `iOS` and `Linux` (`#220`/`#240`).
  5. **Incongruous JSON-LD Suffix (`line 94`):** Appends `"telemetry blocklist guide"` on a Windows 11 DNS guide.
  6. **Pricing & Spec Compliance (Verified Clean):** `~723 KB Win` (`25, 109, 250`), `10.64.0.1` (`140, 151, 179, 182, 209, 229, 259`), `3 simultaneous devices plus router`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee` (`225`), `£1.99 Trial` (`106`), `SWEEPR VPN (UK Sole Trader)` (`94, 270`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Page-Specific Evidence |
|---|---|---|
| **B1. Front-Load / Inverted Pyramid** | **Needs Work** | `#direct-answer` (`141–147`) front-loads the exact registry keys and `BlockDNS`, but `.lead` (`140`) duplicates `<meta description>` (`7`) verbatim in sentence 1. |
| **B2. Scannability** | **Needs Work** | `11 / 12` prose blocks at `1440px` exceed `75ch` (`max: 130ch`, **worst median: `117ch`**), and Related Guides (`234–251`) is an ungrouped 16-item list. |
| **B3. Plain Everyday Language** | **Needs Work** | `SMHNR`, `NRPT`, `WFP`, `DoT 853`, and `"elevated PowerShell prompt"` (`165`) need punchier everyday framing ("PowerShell (Run as Administrator)", "Windows races your home router against your VPN and the router always wins"). |
| **B4. Action-Oriented Labels** | **Needs Work** | `"See Annual Savings"` (`156`) and `"our plans page"` (`225`) are generic; `"Verify Tunnel DNS →"` (`262`) and `"Verify Windows 11 DNS Isolation Live →"` (`145`) are strong. |
| **B5. User Outcomes Over Features** | **Needs Work** | `151–152` leads with `"Lock Windows 11 DNS Exclusively to WireGuard Tunnel Gateway 10.64.0.1"` and `"WFP"` instead of `"Stop Windows 11 from leaking every site you visit to your ISP router"`. |
| **B6. Progressive Disclosure** | **Pass** | Clear hierarchy: Why Windows leaks (`160–162`) -> PowerShell SMHNR/DoH fix (`164–179`) -> `BlockDNS` & Firewall (`181–186`) -> Vector matrix (`188–224`) -> FAQs (`227–230`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | **Critical omission (`183–186`):** Fails to warn that manual `New-NetFirewallRule` rules break DNS when VPN is disconnected, and omits the 1-line `Remove-NetFirewallRule` recovery command (`Error Prevention`). Also omits `reg` rollback values (`=0` / delete) in `166–178`. |
| **B8. Consistent Voice / Tone** | **Pass** | Consistent UK technical prose (`en-GB`, zero AI hype adjectives). |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | `.lead` (`140`) and Section 1 (`161–162`) alternate between `"your web activity"` and detached OS specs. |
| **B10. Eliminate Redundancy** | **Needs Work** | `<meta description>` (`7`) duplicated verbatim inside `.lead` (`140`) and `TechArticle.description` (`94`); `16` Related Guides (`235–250`) include 7 off-topic Smart-TV/gaming articles (`235, 236, 239, 240, 242, 244, 246`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Data-Ink:** High contrast (`minContrast: 5.7:1`), clean PowerShell syntax. **Worst desktop line width across all 6 guides** (`median: 117ch`, `max: 130ch` at `1440px`; `11 / 12 >75ch`).
- **Systemic `inline-dark` Rendering Bugs (M2 Verified):**
  - **Double `<pre>` Copy-Button Bug (`lines 166–178`, `183–186`):** `nav.js:173-199` injects **two** unstyled native gray `.sweepr-pre-copy` buttons with duplicate `39×39px` SVGs (`style.css` absent).
  - **Static `#mobileInstallHelperSheet` (`nav.js:652`):** Falls below `<footer>` on mobile iOS/Android UAs.
  - **390px Table Overflow (`lines 189–224`):** `457px` vs `350px` (`withoutMaskCount: 1`).
  - **Tap Targets (`lines 139, 145`):** `2` targets `<24px` (`22px`h Canary link, `18px`h `#direct-answer` link), `3` `<44px` at `390px`.
  - **768px Nav Wrap:** `.nav` wraps to `160.6px` height.
  - **Stale Asset Hash:** `nav.js?v=e9ff01fc` (`287`) vs disk `91af9eb5`.

### Mandatory "What to Delete / Cut" List
1. **Delete `.lead` verbatim duplication of `<meta description>`** (`line 140` vs `line 7`).
2. **Delete incongruous `"telemetry blocklist guide"` suffix in TechArticle JSON-LD `description`** (`line 94`).
3. **Cut inaccurate `"WFP DNS locking natively across Windows 11, macOS, Linux, and routers"` claim** (`line 225`) — WFP is Windows-only.
4. **Cut 7 off-topic Smart-TV & gaming links** (`lines 235, 236, 239, 240, 242, 244, 246`) from Related Guides (`232–252`, subject to Tribunal `#203`).
5. **Cut trailing orphaned pipe & crowded 12-link flat footer** (`lines 272–285`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| Category | Law | Verdict | Evidence / Rationale |
|---|---|---|---|
| **Perception (7)** | Aesthetic-Usability Effect | **Needs Work** | Clean dark PowerShell aesthetic undermined by two unstyled dual-SVG `<pre>` copy buttons (`166–186`) on human UAs. |
| | Common Region | **Pass** | `#direct-answer` (`141`), `.cta-strip` (`149`), `.card` FAQs (`228–230`), and `.journey-card` (`254`) clearly isolate content zones. |
| | Proximity | **Needs Work** | `16` unrelated links (`235–250`) sit in one ungrouped bullet block. |
| | Prägnanz | **Needs Work** | `457px` table (`189–224`) overflows `350px` mobile width without `.edge-scroll-mask`. |
| | Similarity | **Pass** | Consistent `--accent` / `--accent2` button and link tokens. |
| | Uniform Connectedness | **Pass** | Numbered comments `# 1.`–`# 4.` (`166–178`) and matrix (`189–224`) connect steps cleanly. |
| | Von Restorff Effect | **Needs Work** | `.cta-strip` (`149`) and `.journey-card` (`254`) share identical emerald border/button styling. |
| **Memory & Decisions (14)** | Choice Overload | **Needs Work** | `38` interactive targets at `390px` (`16` related links + `12` footer links + dual CTAs). |
| | Chunking | **Needs Work** | `11 / 12` prose blocks at `1440px` exceed `75ch` (`median: 117ch` — worst readability width of the 6 guides). |
| | Cognitive Bias | **Pass** | Uses concrete sub-1ms LAN router timing (`161`) to explain SMHNR race wins persuasively. |
| | Cognitive Load | **Needs Work** | Dense Windows acronyms (`SMHNR`, `NRPT`, `WFP`, `DoH`, `DoT 853`) across `117ch` median lines increase reading load. |
| | Flow | **Fail** | Users copying `<pre>` (`183–186`) who later disconnect their VPN **lose all DNS/internet browsing** until they manually delete the Defender rules—no warning or undo command is shown! |
| | Goal-Gradient | **Pass** | Clear 4-step PowerShell checklist (`166–178`) + live verification (`230, 262`). |
| | Hick's Law | **Needs Work** | `16` mixed-topic links (`235–250`) dilute primary diagnostic exit `/tools/leak-test` (`262`). |
| | Mental Model | **Needs Work** | `225` claims `"WFP DNS locking natively across Windows 11, macOS, Linux, and routers"`, muddying OS firewall architectures; `183–186` omits the distinction between temporary WireGuard `BlockDNS` (auto-removed on disconnect) vs. persistent Defender rules. |
| | Miller's Law | **Needs Work** | `16` related links (`235–250`) and `12` footer links (`272–284`) exceed `7±2` chunk limits. |
| | Peak-End Rule | **Pass** | `<aside>` (`254–266`) ends clearly with `"Verify Tunnel DNS →"` + `"Windows 11 Setup"`. |
| | Selective Attention | **Pass** | `#direct-answer` (`141–147`) and numbered `# 1.–4.` PowerShell comments capture focus. |
| | Serial Position | **Needs Work** | Most relevant peers (`243, 245, 247`) are pushed to rows #9–13 below Smart-TV/Eduroam links (`235–242`). |
| | Working Memory | **Needs Work** | Holding long registry paths (`HKLM\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient`) and `117ch` median paragraphs strains working memory. |
| | Zeigarnik Effect | **Pass** | `"Test Whether Windows 11 Multihomed Lookups Bypass WireGuard"` (`258`) motivates running `/tools/leak-test`. |
| **System Principles (9)** | Doherty Threshold | **Pass** | Instant static HTML + `speculationrules` (`288–322`). |
| | Fitts's Law | **Needs Work** | `2` targets `<24px` (`139`: `22px`h; `145`: `18px`h) and `3` `<44px` at `390px`; `7` `<44px` at `768px`/`1440px`. |
| | Jakob's Law | **Needs Work** | Unstyled `.sweepr-pre-copy` below `<pre>` breaks standard top-right code-copy UI. |
| | Occam's Razor | **Pass** | Focused `324`-line guide with minimal decorative clutter. |
| | Paradox of the Active User | **Fail** | Users who immediately copy-paste `<pre>` (`183–186`) permanently block port 53/853 on Wi-Fi/Ethernet and break their non-VPN internet with no `Remove-NetFirewallRule` rescue command on the page! |
| | Pareto Principle | **Pass** | `DisableSmartNameResolution = 1` + `EnableAutoDoh = 0` + `BlockDNS` solves the core Windows 11 DNS leaks cleanly. |
| | Parkinson's Law | **Pass** | Concise `324`-line scope. |
| | Postel's Law | **Needs Work** | `Set-NetIPInterface -InterfaceAlias "wg0"` (`228`) assumes literal `"wg0"` adapter name instead of checking `Get-NetIPInterface`; `"elevated PowerShell prompt"` (`165`) lacks `"Run as Administrator"` hint. |
| | Tesler's Law | **Pass** | Clearly contrasts OS-managed `BlockDNS` (automatic cleanup) vs. manual Defender rules (which lack dynamic tunnel state unless noted!). |
| **Interaction & Friction (4)** | Information Scent | **Needs Work** | `"See Annual Savings"` (`156`) and `"our plans page"` (`225`) lack specific price/outcome scent. |
| | Visibility of System Status | **Fail** | `.sweepr-pre-copy` (`nav.js:173-199`) displays both `.icon-copy` and `.icon-check` (`39×39px`) simultaneously on human browsers. |
| | Error Prevention | **Fail** | **Critical fail (`183–186`):** No warning that static Defender port 53/853 block rules kill off-VPN DNS, and no `Remove-NetFirewallRule -DisplayName "Block Non-Tunnel*"` undo snippet! |
| | Fogg Behavior Model | **Needs Work** | High motivation, but fear of breaking Windows networking (`183–186` lacking undo) and static `#mobileInstallHelperSheet` (`nav.js:652`) hurt adoption. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Targets **Stage 1 (Discovery)** & **Stage 2 (Signup/Trial)** for privacy-conscious Windows 11 users, routing to `/tools/leak-test` (`145, 230, 262`), `/setup/windows-11-wireguard-vpn` (`263`), and `/download` (`109, 155, 250`).
- **4 SaaS Concepts:**
  - *Time to Value (TTV):* Fast `/tools/leak-test` check (`145, 262`) and 1-click `~723 KB` Windows client (`109`) that automates WFP `BlockDNS` without risky manual `New-NetFirewallRule` edits.
  - *Self-Serve to Support Handoffs:* Adding `Remove-NetFirewallRule` recovery (`186`) prevents urgent "my Wi-Fi stopped working after disconnecting VPN" support tickets (`/support` `281`).
  - *Lifecycle Messaging Alignment:* Canonical `~723 KB Win` (`25, 109, 250`), `10.64.0.1` (`140, 151, 179, 182, 209, 229, 259`), `3 simultaneous devices plus router`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee` (`225`), `£1.99 Trial` (`106`).
  - *Involuntary Churn Prevention:* N/A on acquisition guide.
- **Responsiveness (`1440/768/390`):** `0px` page overflow, `0px` nav overlap. Desktop `11/12 >75ch` (`max: 130ch`, **worst `median: 117ch`**); `390px` table overflow (`457px` vs `350px`, `withoutMaskCount: 1`); `2` targets `<24px` (`139, 145`).
- **Privacy / Legal Irony Check:** `G-7D28EEMNXX` disclosed (`86–91` + `privacy.html`); canonical `SWEEPR VPN (UK Sole Trader)` (`94, 270`); zero unconsented ad pixels or founder names.
- **OS / Desktop Edge States:** Fix Windows-only `WFP` scope (`225`), add `"Run as Administrator"` + Authenticode trust copy for Windows 11 SmartScreen reassurance on `Download Windows Client` (`155`).
- **CWV / SEO / OG / WCAG 2.2 AA & Protected Invariants:**
  - `title`: `56` chars (`<=60` PASS); `meta description`: `154` chars (`<=160` PASS); `#direct-answer`: `51` words (`40–60` PASS); `0` `FAQPage`/`HowTo` JSON-LD (PASS); `og:image`: `og-guides.png` (PASS); `speculationrules` (`288–322`, PASS).
  - **JSON-LD Conflict:** `SoftwareApplication.operatingSystem` (`25`) unconditionally lists `iOS` (`#220`/`#240`).
  - **WCAG 2.2 AA:** Contrast passes (`>=5.7:1`); `2` targets `<24×24px` (`139, 145`) violate WCAG 2.5.8 Target Size (Minimum).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1 — `.lead` Subhead (`line 140`) — Duplicated `<meta description>`
- **Before (`website/guides/prevent-windows-11-dns-leaks-doh.html:140`):**
  > `Windows 11 sends simultaneous DNS queries across all network adapters (Wi-Fi, Ethernet, and VPN) by default, leaking your web activity to your ISP router. Learn how SWEEPR VPN’s Windows engine binds DNS exclusively to 10.64.0.1.`
- **Round 1 Critique:** Repeats `<meta description>` (`7`) verbatim in sentence 1 (B10) and uses generic `"Learn how..."` framing (B4, B5).
- **Round 2 Draft & Critique:** *"Your Windows 11 PC races DNS lookups across Wi-Fi, Ethernet, and your VPN—and your ISP router wins because it's under 1ms away. Shut down SMHNR and DoH fallbacks so every query stays inside 10.64.0.1."*
- **Round 3 Critique:** Remove em-dash, sharpen to active outcome, and keep concise (`<=75ch` friendly).
- **A-Grade Final Iterated Rewrite:**
  > `Windows 11 races every DNS lookup across Wi-Fi, Ethernet, and your VPN, letting your local ISP router reply first. Disable multi-adapter DNS racing (SMHNR) and Edge DoH fallbacks so every query stays inside 10.64.0.1.`

### Item 2 — `.cta-strip` Outcome & Authenticode Reassurance (`lines 151–156`)
- **Before (`website/guides/prevent-windows-11-dns-leaks-doh.html:151-156`):**
  > `Lock Windows 11 DNS Exclusively to WireGuard Tunnel Gateway 10.64.0.1`
  > `SWEEPR VPN configures Windows Filtering Platform (WFP) block rules automatically so SMHNR and DoH fallbacks cannot touch your ISP router.`
  > Buttons: `Download Windows Client` | `See Annual Savings`
- **Round 1 Critique:** Leads with technical jargon (`WFP` / `10.64.0.1`) rather than user relief (zero manual firewall lockouts), omits `~723 KB` Authenticode trust microcopy (`B7`), and `"See Annual Savings"` lacks price specificity (`B4`).
- **Round 2 Draft & Critique:** *"Stop Windows 11 DNS Leaks Without Permanent Firewall Lockouts"* / *"SWEEPR's Authenticode-signed ~723 KB Windows app manages WFP BlockDNS rules automatically while connected—and cleans them up when you disconnect."* + `Get Windows Client (~723 KB)` | `Compare Annual Plans (£6.25/mo)`.
- **Round 3 Critique:** Sharpen subcopy to mention SMHNR + DoH protection directly alongside automatic disconnect cleanup.
- **A-Grade Final Iterated Rewrite:**
  > **Headline:** `Stop Windows 11 DNS Leaks Automatically (Zero Permanent Firewall Rules)`
  > **Subcopy:** `SWEEPR's Authenticode-signed ~723 KB Windows client enforces WFP BlockDNS on 10.64.0.1 while connected—stopping SMHNR and DoH leaks—and restores normal DNS automatically when you disconnect.`
  > **CTAs:** `Download Windows Client (~723 KB)` | `Lock Annual Plan (£6.25/mo)`

### Item 3 — Manual Defender Firewall Footgun & Rollback (`lines 182–186`)
- **Before (`website/guides/prevent-windows-11-dns-leaks-doh.html:183-186`):**
  > `# Manual Windows Defender Firewall fallback blocking non-tunnel DNS (UDP/TCP 53 & DoT 853)`
  > `New-NetFirewallRule -DisplayName "Block Non-Tunnel DNS 53" -Direction Outbound -Action Block -Protocol UDP -RemotePort 53 -InterfaceType Wireless,Wired`
  > `New-NetFirewallRule -DisplayName "Block Non-Tunnel DNS TCP 53" -Direction Outbound -Action Block -Protocol TCP -RemotePort 53 -InterfaceType Wireless,Wired`
  > `New-NetFirewallRule -DisplayName "Block Non-Tunnel DoT 853" -Direction Outbound -Action Block -Protocol TCP -RemotePort 853 -InterfaceType Wireless,Wired`
- **Round 1 Critique:** Critical `Error Prevention` & `Flow` fail: these rules permanently block DNS on Wi-Fi and Ethernet even when WireGuard is turned off, with zero warning or `Remove-NetFirewallRule` undo snippet!
- **Round 2 Draft & Critique:** Add explicit warning before `<pre>` + `# Undo when disconnecting VPN:` `Remove-NetFirewallRule -DisplayName "Block Non-Tunnel*"` inside `<pre>`.
- **Round 3 Critique:** Clarify that WireGuard's built-in `BlockDNS` / SWEEPR's WFP rules are dynamic (only active while connected), whereas manual Defender rules are permanent until removed.
- **A-Grade Final Iterated Rewrite:**
  > **Warning before `<pre>` (`182`):** `Note: WireGuard's built-in BlockDNS / SWEEPR's WFP rules apply only while your tunnel is connected. The manual Windows Defender rules below block Wi-Fi/Ethernet DNS permanently—even when VPN is off—until you remove them:`
  > **Add inside `<pre>` (`186`):**
  > `# IMPORTANT: Run this to restore normal internet DNS when your VPN is disconnected:`
  > `Remove-NetFirewallRule -DisplayName "Block Non-Tunnel*"`

### Item 4 — Truthful OS Firewall Claim & Pricing Anchor (`line 225`)
- **Before (`website/guides/prevent-windows-11-dns-leaks-doh.html:225`):**
  > `SWEEPR VPN applies kernel WFP DNS locking natively across Windows 11, macOS, Linux, and routers—protecting 3 simultaneous devices plus router for £6.25/mo (£74.99/yr Annual Plan, 14-day money-back guarantee) on our plans page.`
- **Round 1 Critique:** Technically false (`WFP` is Windows-only; macOS uses PF/NetworkExtension; Linux uses CLI `.conf` + `nftables`), uses em-dash, and generic `"our plans page"` anchor (`B4`).
- **Round 2 Draft & Critique:** Scope each platform accurately (`WFP on Windows 11`, `PF/utun on macOS`, `WireGuard .conf DNS/nftables on Linux CLI & routers`), remove em-dash clutter, and add an action-oriented pricing CTA.
- **Round 3 Critique:** Verify canonical pricing (`3 devices + router`, `£6.25/mo`, `£74.99/yr`, `14-day money-back guarantee`).
- **A-Grade Final Iterated Rewrite:**
  > `SWEEPR VPN binds DNS to 10.64.0.1 natively using WFP on Windows 11, PF on macOS, and standard WireGuard .conf rules on Linux CLI and routers. Protect 3 devices plus unlimited router clients for £6.25/mo (£74.99/yr Annual Plan, 14-day money-back guarantee). ` `<a href="/pricing">Compare Annual &amp; Router Plans →</a>`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #250 / ci_quality_gate_invariants]` — Any edits touching `<title>` (`6`), `<meta description>` (`7`), `H1` (`138`), `#direct-answer` (`141–147`, 51w), `#eeat-author-byline` (`139`), `speculationrules` (`288–322`), or `<aside data-journey-intent>` (`254–266`).
- `[TRIBUNAL_CANDIDATE: #220 / #240]` — `SoftwareApplication.operatingSystem` (`25`) unconditionally listing `iOS` (pre-launch).
- `[TRIBUNAL_CANDIDATE: #203]` — Pruning 7 off-topic Smart-TV/gaming links (`235, 236, 239, 240, 242, 244, 246`) from the 16-link Related Technical Guides mesh (`235–250`).

---

## 9. Actionable Fixes
1. **[P0 | Effort: Low | Impact: High]** Add an explicit off-VPN DNS lockout warning and `Remove-NetFirewallRule -DisplayName "Block Non-Tunnel*"` rollback command to `website/guides/prevent-windows-11-dns-leaks-doh.html:182-186` so users don't break non-VPN internet browsing.
2. **[P1 | Effort: Low | Impact: High]** Inline or import `.copy-spring-btn`, `.sweepr-pre-wrap`, `.edge-scroll-mask`, and `#mobileInstallHelperSheet` CSS into `26–82` to fix dual-SVG `<pre>` copy buttons (`166–186`) and static `#mobileInstallHelperSheet` (`nav.js:652`) on human UAs.
3. **[P1 | Effort: Low | Impact: High]** Wrap `<table>` (`189–224`) in `<div class="edge-scroll-mask">` (`390px`: `457px` vs `350px`, `withoutMaskCount: 1`).
4. **[P1 | Effort: Low | Impact: Med]** Fix inaccurate `"WFP DNS locking natively across Windows 11, macOS, Linux, and routers"` (`225`), generalize `"wg0"` adapter alias (`228`, `Get-NetIPInterface`), remove `"telemetry blocklist guide"` from TechArticle JSON-LD (`94`), qualify `iOS` in `SoftwareApplication` (`25`) `[TRIBUNAL_CANDIDATE: #220 / #240]`, and update `nav.js?v=e9ff01fc` (`287`) to `?v=91af9eb5`.
5. **[P1 | Effort: Low | Impact: Med]** Add `article p, article li { max-width: 68ch; }` (`53`) to fix `11 / 12` desktop blocks `>75ch` (`median: 117ch`), and enlarge `<24px` links (`139, 145`) to `min-height: 44px`.
6. **[P2 | Effort: Low | Impact: Med]** Apply Phase 3B rewrites (`.lead` `140`, `.cta-strip` `151–156`, `"PowerShell (Run as Administrator)"` `165`, pricing anchor `225`) and prune off-topic Smart-TV/gaming links (`235, 236, 239, 240, 242, 244, 246`) pending Tribunal `#203`.
