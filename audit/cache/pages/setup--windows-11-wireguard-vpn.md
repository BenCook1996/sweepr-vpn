# Audit: `setup--windows-11-wireguard-vpn`

## 1. Header Metadata
- **Slug:** `setup--windows-11-wireguard-vpn`
- **URL Route:** `/setup/windows-11-wireguard-vpn`
- **File Path:** `website/setup/windows-11-wireguard-vpn.html` (`413` lines)
- **Category:** `landing-seo` (`glass-nav/TW` light template)
- **Overall Grade:** `D` (Critical broken PowerShell registry path at `lines 260–261` + unverified throughput/RAM claims + `.glass-nav` overlap + missing Authenticode/SmartScreen/SHA-256 trust microcopy)
- **Pillar Grades:** Pillar A: `C` | Pillar B: `C-` | Pillar C: `C-` | Pillar D: `D` | Pillar E: `D+`
- **Viewport Status (`M2` Chrome 158 CDP):**
  - HTTP `200`, horizontal page overflow `0 / 0 / 0` (`1440 / 768 / 390`)
  - **Fixed `.glass-nav` overlap (`style.css:119`):** Clips `<article>` by **`9px` at `1440px`**, **`13px` at `768px`**, **`29px` at `390px`**
  - **Desktop prose width (`1440px`):** `9 / 13` blocks exceed `75ch` (`max 105ch`, `median 94ch`)
  - **Mobile tap targets (`390px`):** `11` non-prose targets `< 24×24px` (WCAG 2.2), `13 < 44×44px` (Fitts), `0` spacing collisions (`30` total interactive)
  - **Mobile table (`390px`):** `1` table (`231–244`), **`scrollWidth: 327px` vs `292px` parent (`overflowsParent: true`, `withoutMaskCount: 1` — lacks `.edge-scroll-mask`)**
  - **Contrast (`M2`):** `realFailureCount: 0`
  - **Asset hash drift:** `tailwind.min.css?v=fbbf784c` matches disk; `style.css?v=a5eea768` (disk `a9a7265c`), `pricing-config.js?v=d45fc2a8` (disk `aa3a77f1`), `nav.js?v=e9ff01fc` (disk `91af9eb5`) are stale

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `line 186` H1 (`WireGuard VPN Setup for Windows 10 & 11 Native Kernel WireGuard`): repeats `"WireGuard"` twice and sounds like a generic tutorial; fails to lead with SWEEPR's `~723 KB` C#/WebView2 + free 30s Wi-Fi Radar USP.
  - `lines 207–210` Snapshot card (`~723 KB Windows Desktop + WireGuardNT vs. 250 MB Electron Suites`): passes Competitor Swap Test strongly — only SWEEPR ships a `740,112 B` (`~723 KB`) native Windows client vs `250 MB` Electron wrappers.
  - `lines 294–297` Dark banner (`940 Mbps Windows 11 WireGuardNT Speed Without 250 MB Bloat`): repeats `207–210` and `226–244` without adding new proof.
- **Proof of Work Gaps:**
  - **CRITICAL CODE BUG (`lines 260–261`):** PowerShell registry path stripped all backslashes:
    `New-Item -Path "HKLM:SOFTWAREPoliciesMicrosoftWindows NTDNSClient" -Force | Out-Null`
    `Set-ItemProperty -Path "HKLM:SOFTWAREPoliciesMicrosoftWindows NTDNSClient" -Name "DisableSmartNameResolution" -Type DWord -Value 1`
    Running this creates malformed paths or throws errors instead of writing `HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient`!
  - **Unverified throughput & RAM claims (`lines 195, 226, 228, 240, 241, 295`):** Claims `940 Mbps` (`195, 226, 228, 240, 295`) without `Pending Capture` caveat (`protected-registry.json:2585`), AND claims **`<20 MB idle RAM`** (`line 241`) while `line 347` accurately identifies the client as `C#/WebView2` (`protected-registry.json:2492, 2497` notes C# WinForms + WebView2 replaced Rust/Tauri, making `<20 MB idle RAM` unverified/legacy-adjacent since WebView2 processes typically consume more when active).
  - **Missing Authenticode / SHA-256 / Microsoft Store proof (`lines 201, 213, 301, 351`):** `line 201` mentions `"Authenticode .exe"`, and `line 347` says `"Signed ~723 KB C#/WebView2"`, **but** the page omits the canonical SHA-256 (`B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`), omits Microsoft Store (`XPFPBXXLLG7604`) / `winget` (`SWEEPR.VPN`) verification options, and omits Windows SmartScreen reassurance microcopy (`ORIGINAL_REQUEST.md` Pillar B7).
- **Mechanism Over Adjectives:** Strong Windows networking depth (`WireGuardNT` `ntoskrnl` NDIS 6.x lock-free ring buffers, x64 + ARM64 Snapdragon support, `SMHNR` multi-adapter DNS race, `WFP` permit/block rules vs user-space TAP-Windows6 polling).
- **AI Clichés & Formatting Tells:**
  - `5` em-dashes (`lines 33, 190, 209, 251, 286`).
  - `line 182–184` `rounded-full` uppercase badge (`2026 WireGuard Setup Guide • 20 Seconds`).
- **Cross-Page & Product Truth Inconsistencies (`protected-registry.json`):**
  1. **Pre-launch `iOS` JSON-LD (`line 33`):** `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`#220/#240`).
  2. **Android `.apk` vs Google Play CTA rule (`line 209`):** Mentions `~14.6 MB Android .apk` without noting Google Play (`com.sweepr.vpn`) is live and primary (`#187`).
  3. **Unverified `940 Mbps` (`195, 226, 228, 240, 295`) & `<20 MB idle RAM` (`241`)**: Needs `Pending Capture` / verifiable Task Manager caveat (`protected-registry.json:2497, 2585`).
  4. **Footer omits `/warrant-canary` (`lines 364–372`)** and `<html lang="en">` (`line 2`) mismatches `og:locale="en_GB"` (`line 18`).

---

## 3. Pillar B — Content Quality & UX Writing (B1–B10)

| Principle | Verdict | Evidence (`website/setup/windows-11-wireguard-vpn.html`) |
|---|---|---|
| **B1. Front-load / Inverted Pyramid** | `Pass` | `#direct-answer` (`193–199`) leads with `~723 KB` installer, `WireGuardNT`, `WFP` kill-switch, and `SMHNR` protection. |
| **B2. Scannability** | `Needs Work` | `9/13` prose blocks exceed `75ch` (`max 105ch`, `median 94ch`); comparison table (`231–244`) overflows `327/292px` on `390px` mobile without `.edge-scroll-mask`. |
| **B3. Plain Language for Jargon** | `Needs Work` | Explains `SMHNR` well (`251`), **but** drops `NDIS 6.x miniport driver inside ntoskrnl with lock-free ring buffers` (`228`) and `IPv6 SLAAC` (`264`) without quick plain-English outcome phrasing ("stays fast without bogging down CPU"). |
| **B4. Action-Oriented Labels** | `Pass` | Primary CTAs are Windows-accurate (`"Download SWEEPRVPN.exe (~723 KB)"` at `213`, `"Download Windows .exe →"` at `351`). |
| **B5. User Outcomes Over Features** | `Pass` | Contrasts `~723 KB` vs `250 MB` Electron/Chromium bloat (`207–209, 236–242`) and explains sleep/wake leak protection (`290`). |
| **B6. Progressive Disclosure** | `Pass` | Places Windows installer (`213`) -> architecture comparison (`231–244`) -> optional manual PowerShell SMHNR registry audit (`254–262`) -> FAQ (`279–291`) in logical escalating depth. |
| **B7. Helpful Friction Microcopy** | `Fail` | Missing 4 high-friction safeguards: (1) broken PowerShell `HKLM:` path (`260–261`) + missing `"Run PowerShell as Administrator"` warning; (2) zero Authenticode / Windows SmartScreen `"More info -> Run anyway"` reassurance + SHA-256 hash (`B2D1A295...`) near `/download` CTAs (`213, 301, 351`); (3) zero `14-day refund` or `£12.49/mo` intro renewal microcopy near `217, 274, 305`; (4) no note that `259–261` only applies if using standalone WireGuard instead of SWEEPR's app? (`259` says `(optional if using third-party .conf)`, good, but lacks admin privilege note). |
| **B8. Consistent Voice / Tone** | `Pass` | Crisp systems-engineering voice throughout, aligned cleanly with Windows 11 desktop audience. |
| **B9. Conversational "You/Your" Framing** | `Pass` | Uses `"your NIC"`, `"your Ethernet ISP DNS"`, `"domains you visit"` (`231, 251, 281`). |
| **B10. Eliminate Redundancy** | `Needs Work` | Repeats `~723 KB` (`190, 195, 201, 207, 209, 213, 235, 241, 301, 345, 347`) 11 times and `940 Mbps` (`195, 226, 228, 240, 295`) 5 times across 3 CTA boxes (`206, 294, 340`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Tufte Data-Ink Ratio:** Strongest in Section 1 comparison table (`231–244`) — directly contrasts SWEEPR vs `250 MB Electron + TAP-Windows`, though undermined by unverified `940 Mbps` & `<20 MB idle RAM` cells (`240–241`) and stacking 3 conversion boxes (`206, 294, 340`).
- **AI Template Tells:**
  - `rounded-full` uppercase badge (`182–184`).
  - `bg-gradient-to-r from-gray-900 to-gray-800` dark banner (`294–308`) with awkward secondary `.btn.btn-big` (`304`).
- **Live M2 Visual Defects:**
  - `9px / 13px / 29px` fixed `.glass-nav` clipping (`style.css:119`).
  - Mobile table (`231–244`) overflows `327px` vs `292px` at `390px` without `.edge-scroll-mask`.
  - `11` non-prose tap targets `< 24px` at `390px` (`188, 197, 220, 364–372`).

### Mandatory: What to Delete / Cut
1. **Fix broken PowerShell registry path (`lines 260–261`) immediately:** Replace `"HKLM:SOFTWAREPoliciesMicrosoftWindows NTDNSClient"` with `"HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient"` (and add `# Run as Administrator`).
2. **Delete dark gradient CTA banner (`lines 294–308`):** Duplicates both the snapshot card (`206–223`) and the Windows `<aside>` (`340–355`).
3. **Cut unverified `<20 MB idle RAM` (`line 241`) & unqualified `940 Mbps` (`195, 226, 228, 240, 295`):** Replace `<20 MB idle RAM` with verified installer footprint (`740,112 B / ~723 KB Authenticode .exe, native C# WinForms + WebView2`) and qualify `940 Mbps` as WireGuardNT Gigabit line ceiling (`Pending Capture` for residential fibre iPerf3, `protected-registry.json:2585`).
4. **Cut non-Windows links from Related Guides (`lines 313–337`):** Trim `gl-inet`, `pfsense-opnsense`, and `steam-deck` if narrowing to 4 high-intent Windows/DNS/LAN links (`guides/prevent-windows-11-dns-leaks-doh`, `tools/whats-on-my-wifi`, `solutions/virgin-media-remote-dev-ssh`, `tools/vpn-renewal-price-checker`).
5. **Cut duplicate `"WireGuard"` in H1 (`line 186`)** and remove `rounded-full` uppercase badge (`lines 182–184`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | Law | Verdict | Evidence & Notes (`windows-11-wireguard-vpn.html`) |
|---|---|---|---|---|
| 1 | Perception | Aesthetic-Usability Effect | `Needs Work` | `.glass-nav` `9/13/29px` overlap and `327/292px` mobile table overflow mar an otherwise clean Windows-focused layout. |
| 2 | Perception | Common Region | `Pass` | `#direct-answer` (`193`), `<pre>` (`253`), table (`231`), and `<aside>` (`340`) separate content cleanly. |
| 3 | Perception | Proximity | `Needs Work` | `Benchmark 1Gbps Tunnel Speed →` (`220`) floats right (`ml-auto`) at `16px` height; SHA-256 & SmartScreen reassurance are absent near `/download` (`213`). |
| 4 | Perception | Prägnanz | `Needs Work` | `<dl>` (`200`) + snapshot (`206`) + dark banner (`294`) add competing blocks. |
| 5 | Perception | Similarity | `Needs Work` | Secondary CTAs vary across cards (`216` `.btn-ghost`, `304` `.btn.btn-big`, `352` `bg-white border-gray-300`). |
| 6 | Perception | Uniform Connectedness | `Pass` | `1. -> 2. -> 3.` sections and PowerShell card hold related items together. |
| 7 | Perception | Von Restorff Effect | `Needs Work` | Three emerald `.btn-go` download CTAs (`212, 300, 351`) compete across the scroll; dark banner (`294`) steals focus mid-page. |
| 8 | Memory/Dec | Choice Overload | `Pass` | Only 6 related cards (`313–336`) and clear primary Windows `.exe` focus. |
| 9 | Memory/Dec | Chunking | `Needs Work` | `9/13` prose blocks exceed `75ch` at `1440px` (`max 105ch`, `median 94ch`); `lines 255–261` mix read-only audit (`Get-DnsClientServerAddress`) with admin registry write (`New-Item`). |
| 10 | Memory/Dec | Cognitive Bias | `Fail` | Presents unverified `940 Mbps` (`226, 240`) and `<20 MB idle RAM` (`241`) as factual comparison benchmarks without `Pending Capture` caveat or C# WinForms + WebView2 memory qualifier. |
| 11 | Memory/Dec | Cognitive Load | `Needs Work` | Dense kernel jargon (`NDIS 6.x miniport`, `ntoskrnl`, `SMHNR`, `SLAAC`) lacks quick plain-English outcome summaries. |
| 12 | Memory/Dec | Flow | `Pass` | Direct `/download` CTAs (`213, 300, 351`) match Windows 11 desktop visitors cleanly (`nav.js:610` resolves directly to `/download/SWEEPRVPN.exe`!). |
| 13 | Memory/Dec | Goal-Gradient | `Pass` | `20 Seconds` expectation (`183`) + `1. -> 2. -> 3.` + `/tools/leak-test` (`271, 352`) create crisp progression. |
| 14 | Memory/Dec | Hick's Law | `Needs Work` | 3 competing download/order/benchmark cards (`206, 294, 340`). |
| 15 | Memory/Dec | Mental Model | `Pass` | Explains *why* `ipconfig /all` still shows Ethernet DNS while WFP blocks leaks (`281–282`) — directly fixes a common user misconception. |
| 16 | Memory/Dec | Miller's Law | `Needs Work` | `9` footer links (`364–372`) and repeating `~723 KB` 11 times clutter memory takeaways. |
| 17 | Memory/Dec | Peak-End Rule | `Needs Work` | Ends cleanly on `<aside>` (`340–355` naming `C#/WebView2`), **but** misses SHA-256 / Microsoft Store (`XPFPBXXLLG7604`) / 14-day refund reassurance at conversion peak. |
| 18 | Memory/Dec | Selective Attention | `Pass` | Comparison table (`231–244`) and PowerShell block (`253–262`) stand out cleanly. |
| 19 | Memory/Dec | Serial Position | `Pass` | Opens with `~723 KB` Windows client (`207–215`) and closes with `C#/WebView2` `.exe` + leak test (`347–353`). |
| 20 | Memory/Dec | Working Memory | `Pass` | Keeps key registry/interface commands inline (`255–261`) without making users hunt across tabs (once backslashes are fixed!). |
| 21 | Memory/Dec | Zeigarnik Effect | `Pass` | Post-install `Check Windows DNS Leaks` (`352`) closes the setup loop. |
| 22 | System | Doherty Threshold | `Pass` | Static HTML + `speculationrules` (`377–411`). |
| 23 | System | Fitts's Law | `Fail` | `11` targets `< 24×24px` and `13 < 44×44px` at `390px` (`188` `244×16px`, `220` `195×16px`, footer `20px`). |
| 24 | System | Jakob's Law | `Pass` | Standard top nav, `#direct-answer`, comparison table, PowerShell snippet, FAQ, footer. |
| 25 | System | Occam's Razor | `Needs Work` | Dark banner (`294–308`) duplicates snapshot (`206–223`) and `<aside>` (`340–355`). |
| 26 | System | Paradox of Active User | `Fail` | **Any Windows admin who copies lines `260–261` and pastes into PowerShell hits a broken registry path (`HKLM:SOFTWAREPoliciesMicrosoftWindows NTDNSClient`)!** |
| 27 | System | Pareto Principle | `Pass` | Prioritizes 1-click `SWEEPRVPN.exe` install (`213`) over manual registry tweaks (`259–261`). |
| 28 | System | Parkinson's Law | `Pass` | `"20 Seconds"` (`8, 183`) sets a clear, fast install expectation. |
| 29 | System | Postel's Law | `Pass` | Uses `data-price` spans (`209, 217, 274, 297`) consistently across all prices. |
| 30 | System | Tesler's Law | `Needs Work` | Leaves SmartScreen trust verification and SHA-256 checking to the user instead of surfacing the hash (`B2D1A295...`) + Microsoft Store (`XPFPBXXLLG7604`) / `winget install SWEEPR.VPN` directly. |
| 31 | Interaction | Information Scent | `Pass` | Clear Windows-specific `.exe` + `/tools/leak-test` + `/guides/prevent-windows-11-dns-leaks-doh` scent (`213, 264, 351`). |
| 32 | Interaction | Visibility of System Status | `Pass` | `Get-DnsClientServerAddress` / `Get-NetIPInterface` (`256–257`) + browser leak check (`352`). |
| 33 | Interaction | Error Prevention | `Fail` | **P0 Bug:** Broken PowerShell path (`260–261`) without backslashes or admin-elevation notice; zero SmartScreen warning before `.exe` download (`213`); zero `14-day refund` or `£12.49/mo` renewal microcopy (`274`). |
| 34 | Interaction | Fogg Behavior Model | `Needs Work` | Strong motivation (`~723 KB` vs `250 MB` bloat), reduced by missing SmartScreen/SHA-256 trust at download click and broken PowerShell path (`260–261`). |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:**
  - *Discovery:* Captures high-intent Windows 11 WireGuard / DNS leak searchers with genuine `C#/WebView2` + `WireGuardNT` differentiation.
  - *Signup & Trial/Checkout:* Strong `/download` primary flow (`nav.js:610` resolves directly to `/download/SWEEPRVPN.exe` on Windows!), **but** missing SmartScreen/SHA-256 trust reassurance and missing `14-day refund` / `£12.49/mo` renewal terms near `/order` links (`216, 274, 304`).
  - *Onboarding & Activation:* **P0 broken PowerShell path (`260–261`)** fails any user applying the optional SMHNR policy command.
  - *Habit/Retention:* Good `/tools/leak-test` & `/guides/prevent-windows-11-dns-leaks-doh` handoffs (`264, 271, 352`).
- **4 SaaS Concepts:**
  - *TTV:* Fast 20-second `.exe` path, threatened by SmartScreen anxiety if SHA-256 / Authenticode / Microsoft Store (`XPFPBXXLLG7604`) aren't surfaced inline.
  - *Self-Serve to Support Handoffs:* `ipconfig /all` FAQ (`281–282`) preempts a top Windows support ticket cleanly.
  - *Lifecycle Messaging Alignment:* `line 347` accurately reflects `C#/WebView2` (`#220/#250`), **but** `line 241` (`<20 MB idle RAM`) still echoes legacy Rust/Tauri positioning (`protected-registry.json:2497`).
  - *Involuntary Churn Prevention:* Missing `0% Year-2 renewal hike` & `14-day refund` disclosure in pricing copy (`274`).
- **`1440 / 768 / 390` Responsiveness:**
  - Fixed `.glass-nav` overlaps `<article>` by `9px / 13px / 29px`.
  - Mobile table (`231–244`) overflows `327px` vs `292px` at `390px` without `.edge-scroll-mask`.
  - `9/13` prose blocks `>75ch` at `1440px` (`max 105ch`, `median 94ch`).
- **Privacy / Legal Irony Check:** Canonical `SWEEPR VPN (UK Sole Trader)` (`33, 188, 362`); GA4 `G-7D28EEMNXX` (`45–51`); footer (`364–372`) omits `/warrant-canary`.
- **OS-Aware Edge States:** Note `nav.js:609-642` automatically swaps `/download` links to `.dmg` on macOS, Google Play on Android, `.mobileconfig` on iOS, and `/setup/linux-cli-wireguard` on Linux — good, though `line 209` still cites `~14.6 MB Android .apk` instead of Google Play (`com.sweepr.vpn`, `#187`).
- **CWV / SEO / OG / WCAG 2.2 AA & `ci-seo-quality-gate.mjs`:**
  - `<title>` (`55c`), `<meta description>` (`155c`), `#direct-answer` (`46` words), `0` `FAQPage`/`HowTo`.
  - `<html lang="en">` (`2`) mismatches `og:locale="en_GB"` (`18`).
  - Stale asset hashes (`style.css?v=a5eea768`, `pricing-config.js?v=d45fc2a8`, `nav.js?v=e9ff01fc`).
  - WCAG 2.2 AA: `11` mobile targets `< 24×24px` (`188, 197, 220, 364–372`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: H1 & Hero Lead (`lines 186, 190`)
- **Before:**
  - H1 (`186`): `WireGuard VPN Setup for Windows 10 & 11 Native Kernel WireGuard`
  - Lead (`190`): `Install the standalone ~723 KB SWEEPR VPN Windows desktop installer powered by WireGuardNT kernel drivers and Windows Filtering Platform (WFP) kill-switch rules—plus our free 30-second Home Wi-Fi & Speed Scanner.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Cut duplicate `"WireGuard"` in H1 and remove em-dash in Lead while spotlighting `C#/WebView2` + Authenticode signing + `WireGuardNT` vs `250 MB` bloat.
  - *Round 2 (Critique — Pillar A + B1–B10):* Keep `Windows 10 & 11` keyword signal while turning the Lead into clear user benefit (instant install, zero background bloat, built-in Wi-Fi Radar).
  - *Round 3 (Refine — Critic Approved):* Passes Swap Test immediately with `~723 KB` Authenticode installer + `WireGuardNT` + `30-second Home Wi-Fi Scanner`.
- **A-Grade Final Iterated Rewrite:**
  - **H1:** `Windows 10 & 11 Native Kernel WireGuard Setup (~723 KB)`
  - **Lead:** `Skip 250 MB Electron wrappers. Install SWEEPR's Authenticode-signed ~723 KB Windows client with kernel WireGuardNT, a WFP kill-switch, and a free 30-second local Wi-Fi scanner in 20 seconds.`

### Item 2: `#direct-answer` (`line 195`) — *Word-Count Locked (`40–60` words)*
- **Before (`46` words):**
  `Run SWEEPR's ~723 KB Windows desktop installer or native WireGuardNT on Windows 10 and 11 for kernel-bypass ring-buffer throughput up to 940 Mbps. Windows Filtering Platform (WFP) kill-switch rules halt cleartext drops and suppress Smart Multi-Homed Name Resolution (SMHNR) DNS and IPv6 leaks across active adapters.`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Remove unverified bare `940 Mbps` (`Pending Capture`) and replace with verifiable mechanism (`lock-free NDIS ring buffers` + `10.64.0.1` DNS + `Authenticode` / `Microsoft Store`).
  - *Round 2 (Critique — CI Gate + Pillar A + B3):* Check exact `40–60` word window and avoid 5-gram overlap with other `/setup/*` pages.
  - *Round 3 (Refine — Critic Approved):* Exact `44` words; honest, specific, zero unverified claims.
- **A-Grade Final Iterated Rewrite (`44` words):**
  `Install SWEEPR's Authenticode-signed ~723 KB Windows 10/11 client (or Microsoft Store XPFPBXXLLG7604) built on WireGuardNT NDIS kernel ring buffers. Windows Filtering Platform (WFP) rules lock DNS to 10.64.0.1 and block Smart Multi-Homed Name Resolution (SMHNR) and IPv6 leaks across Wi-Fi, Ethernet, and virtual adapters.`

### Item 3: Snapshot Card Authenticode/SHA-256 & Pricing Microcopy (`lines 207–222`)
- **Before:**
  - `line 209`: `Instead of bundling a 250 MB Chromium/Electron wrapper and background adware updaters, SWEEPR pairs a tiny ~723 KB Windows desktop installer (~7.6 MB macOS .dmg, ~14.6 MB Android .apk) with Windows' open-source WireGuardNT kernel NDIS driver—unlocking free 30-second LAN Wi-Fi inspection and 3 protected devices from £6.25/mo.`
  - `line 213`: `Download SWEEPRVPN.exe (~723 KB)`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Add SHA-256 prefix + Microsoft Store (`XPFPBXXLLG7604`) / `winget` trust, replace `.apk` priority with Google Play (`com.sweepr.vpn`), and cut em-dash.
  - *Round 2 (Critique — B7 + Protected Truth):* Add explicit 14-day refund + 0% renewal hike reassurance and SmartScreen verification note (`B7`).
  - *Round 3 (Refine — Critic Approved):* High-trust Windows binary handoff with zero SmartScreen drop-off.
- **A-Grade Final Iterated Rewrite:**
  - **Body:** `Instead of a 250 MB Chromium wrapper, SWEEPR ships a 740,112-byte Authenticode-signed C#/WebView2 Windows binary (also on Microsoft Store <code>XPFPBXXLLG7604</code> &amp; Google Play <code>com.sweepr.vpn</code>) with kernel WireGuardNT. Run the 30-second LAN Wi-Fi scanner free, or unlock 3 devices + unlimited router configs from <span data-price="annualPerMonthStr">£6.25</span>/mo (14-day refund guarantee, 0% Year-2 hikes).`
  - **Trust microcopy below buttons (`212–218`):** `SHA-256: B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D · Signed SWEEPR VPN (UK Sole Trader).`

### Item 4: PowerShell Registry Fix & Friction Microcopy (`lines 254–262`)
- **Before (`lines 259–261`):**
  `# Disable SMHNR leak fallback via local policy (optional if using third-party .conf):`
  `New-Item -Path "HKLM:SOFTWAREPoliciesMicrosoftWindows NTDNSClient" -Force | Out-Null`
  `Set-ItemProperty -Path "HKLM:SOFTWAREPoliciesMicrosoftWindows NTDNSClient" -Name "DisableSmartNameResolution" -Type DWord -Value 1`
- **Rounds (1–3):**
  - *Round 1 (Draft):* Restore full backslashes in `HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient` and explicitly label `(Run PowerShell as Administrator)`.
  - *Round 2 (Critique — B3, B7, Error Prevention):* Clarify in plain language that SWEEPR's Windows app already enforces WFP DNS blocking automatically—this registry policy is only needed if manually importing `.conf` into the upstream WireGuard GUI without full-tunnel kill-switch.
  - *Round 3 (Refine — Critic Approved):* Prevents failed registry writes and explains *when* not to touch the registry.
- **A-Grade Final Iterated Rewrite:**
  `# Optional — only needed for manual third-party WireGuard configs (SWEEPR's WFP firewall blocks SMHNR automatically). Run PowerShell as Administrator:`
  `New-Item -Path "HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient" -Force | Out-Null`
  `Set-ItemProperty -Path "HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient" -Name "DisableSmartNameResolution" -Type DWord -Value 1`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: apple_app_store_prelaunch]` — `line 33` `SoftwareApplication.operatingSystem` lists `iOS` without pre-launch qualifier (`protected-registry.json:2331-2335`).
- `[TRIBUNAL_CANDIDATE: benchmark_status_pending_capture]` — `lines 195, 226, 228, 240, 241, 295` assert `940 Mbps` throughput and `<20 MB idle RAM` without `Pending Capture` / C# WebView2 qualification (`protected-registry.json:2497, 2585`).
- `[TRIBUNAL_CANDIDATE: ci_quality_gate_invariants]` — Editing `#direct-answer` (`46w` -> `44w`) and PowerShell code requires `node scripts/ci-seo-quality-gate.mjs` validation.

---

## 9. Actionable Fixes
1. **[P0] Fix broken PowerShell registry path (`lines 260–261`)** — `Effort: Low` | `Impact: High` — `website/setup/windows-11-wireguard-vpn.html:259–261`. Restore backslashes (`"HKLM:\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient"`) and add `# Run PowerShell as Administrator` warning.
2. **[P1] Fix `.glass-nav` `9/13/29px` top overlap & wrap mobile table (`231–244`) in `.edge-scroll-mask`** — `Effort: Low` | `Impact: High` — `website/setup/windows-11-wireguard-vpn.html:178, 230–245` (`website/style.css:119`). Stops header clipping and `327/292px` mobile overflow.
3. **[P1] Add SHA-256 checksum (`B2D1A295...`), Authenticode/SmartScreen microcopy, Microsoft Store (`XPFPBXXLLG7604`) / `winget` (`SWEEPR.VPN`) options & qualify `940 Mbps` / `<20 MB idle RAM` (`240–241`)** — `Effort: Low` | `Impact: High` — `website/setup/windows-11-wireguard-vpn.html:195, 209–222, 240–241`. Aligns Android mention (`209`) with Google Play primary CTA (`#187`).
4. **[P1] Sync stale asset hashes (`style.css?v=a9a7265c`, `pricing-config.js?v=aa3a77f1`, `nav.js?v=91af9eb5`) & fix `iOS` JSON-LD (`33`)** — `Effort: Low` | `Impact: Med` — `website/setup/windows-11-wireguard-vpn.html:33, 41–43`.
5. **[P2] Delete dark banner (`294–308`), deduplicate H1 (`186`), remove pill badge (`182–184`), enlarge `< 24px` mobile targets (`188, 197, 220, 364–372`), and cap desktop prose at `max-w-[70ch]`** — `Effort: Med` | `Impact: Med` — `website/setup/windows-11-wireguard-vpn.html:182–188, 197, 220, 294–308, 364–372`.
