# Audit: `email--welcome-license` (`email:welcome-license`)

## 1. Header Metadata
- **Slug:** `email--welcome-license`
- **URL Route:** `email:welcome-license`
- **File Path:** `website/server.mjs:2138-2158` (full transport handler `website/server.mjs:2138-2239`)
- **Category:** `email-template` (`email-template-html-and-text`)
- **Overall Grade:** **D**
- **Pillar Grades:** A: **C** | B: **D** | C: **D** | D: **D** | E: **D**
- **Viewport Status (`email_template_parity` / M2):** Multipart HTML + Plain Text (`sendWelcomeLicenseEmail`). M2 source inspection verified that `htmlBody` (`server.mjs:2150-2158`) is a bare `<div>` fragment (`max-width:520px;border-radius:16px`) lacking `<!DOCTYPE html>`, `<meta name="viewport">`, `<meta name="color-scheme" content="light dark">`, and `<table>` layout wrappers. Outlook desktop's Word rendering engine ignores `max-width` on `<div>`, `border-radius`, and `2px dashed` borders, collapsing card layout on desktop and forcing unpredictable dark-mode color inversion in Gmail/Apple Mail on `390px` mobile. Critical HTML/text parity drift: `htmlBody` omits the `/download` CTA link, `/dashboard` QR/router `.conf` link, registered email address, `"8 global locations"`, and `"SWEEPR VPN Support (UK Sole Trader)"` sign-off present in `textBody` (`2149`).

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L2148`: `"Welcome to SWEEPR VPN Pro — Your License Key & Setup Guide"` — swaps cleanly with any VPN if the brand name is replaced; omits the `"Setup Guide"` it promises in the `htmlBody`!
  - `L2152`: `"your subscription is active across up to 3 devices (any combination of desktop or mobile). Here is your product license key:"` — generic SaaS license prose; fails to mention SWEEPR's signature differentiators (10Gbps WireGuard, ~723 KB Windows app, unlimited router `.conf` peers via `/dashboard`, or the free 30-second Home Wi-Fi Scanner).
  - `L2157`: `"Copy ${escapeHtml(licenseKey)} and paste it into SWEEPR VPN to activate protection immediately."` — generic instruction with no download action.
- **Proof of Work Gaps:**
  - Zero mention of verifiable client trust signals when sending the user to install software: Windows v2.6.0 `~723 KB` Authenticode-signed installer + Microsoft Store `XPFPBXXLLG7604`, Google Play `com.sweepr.vpn`, or WireGuard `10.64.0.1` / `tmpfs` `/run/sweepr` zero-logs architecture.
  - Promises `"Your License Key & Setup Guide"` in the subject (`L2148`), yet `htmlBody` (`2150-2158`) contains **zero setup guide, zero links, and zero CTAs**!
- **Mechanism Over Adjectives:**
  - Uses `"activate protection immediately"` (`2157`) and `"unlock all 8 global locations and Smart-TV shields"` (`2149`) without naming the concrete mechanism (standard WireGuard 10Gbps tunnel, 65-domain Smart-TV ACR DNS shield, or 1-click `.conf`/QR pairing in `/dashboard`).
- **AI Clichés Detected:**
  - `"Thank you for subscribing to..."` / `"Best regards,"` (`L2149`) — stiff boilerplate.
  - Em-dash subject pattern `"Welcome to SWEEPR VPN Pro — Your License Key & Setup Guide"` (`L2148`) when no setup guide actually follows in the HTML version.
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **Broken Deep-Link (`L2149` vs `server.mjs:4722-4760`):** `textBody` sends `https://sweeprvpn.com/download?key=${encodeURIComponent(licenseKey)}&autoconf=1`, but `/download` (`renderPlatformDownloadPicker` at `server.mjs:3801-3950`, route handler at `4722-4760`) never reads `key` or `autoconf` from `urlObj.searchParams`. Users who click expecting automatic key pre-fill or auto-config land on a generic OS picker and still have to manually copy/paste their key.
  - **HTML/Text Parity Failure (`L2149` vs `L2150-2158`):** `textBody` includes Registered Email, `/download?...`, `"8 global locations"`, `"Smart-TV shields"`, and `"SWEEPR VPN Support (UK Sole Trader)"`. `htmlBody` omits ALL five!
  - **Router & Pre-Launch iOS Omission (`L2149`, `L2152`):** Says `"3 devices (any combination of desktop or mobile)"` while omitting unlimited router `.conf` peers (`protected-registry.json:2486`) and failing to guide iPhone/iPad buyers (native iOS App Store is **PRE-LAUNCH** per `#220`/`#240`; iOS users need `/dashboard` QR for WireGuard iOS or Safari `.mobileconfig`).
  - **Sender Trust Drift (`L2167`):** Resend API path falls back to `EMAIL_FROM || 'SWEEPR VPN <onboarding@resend.dev>'`, which damages inbox trust and DMARC alignment on a privacy product.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:2138-2239`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Needs Work** | `htmlBody` (`2151-2156`) puts the license key box near the top, which is good, but then stops dead without the next step (Download button / Portal QR button). |
| **B2. Scannability** | **Fail** | `textBody` (`2149`) packs `1.` and `2.` with an 80-char query-string URL inline; `htmlBody` (`2150-2158`) lacks clear visual numbered steps, platform paths (Windows/macOS/Android vs iOS/Router), and button hierarchy. |
| **B3. Plain Everyday Language** | **Needs Work** | `autoconf=1` in the visible URL (`2149`) looks cryptic; `"Smart-TV shields"` (`2149`) doesn't explain that it blocks Smart-TV tracking via DNS/router without installing an app on the TV. |
| **B4. Action-Oriented Labels** | **Fail** | `htmlBody` has **0 clickable buttons/links** (`L2150-2158`); `textBody` (`2149`) uses passive `"Open SWEEPR VPN (or download at ...)"` rather than a direct verb CTA (`Download SWEEPR VPN (Windows / macOS / Android)`). |
| **B5. User Outcomes Over Features** | **Needs Work** | Says `"unlock all 8 global locations"` instead of connecting the outcome: fast 10Gbps encrypted WireGuard browsing on your devices and tracking-free Smart TVs in under 60 seconds. |
| **B6. Progressive Disclosure** | **Fail** | Either dumps a raw URL (`textBody`) or hides all setup steps (`htmlBody`). Needs primary action first (Download & Paste Key), secondary path for mobile/routers (`/dashboard` QR & `.conf`), and footer links (`/support`, `/refund`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero microcopy for: (a) how to handle iOS while App Store is pre-launch, (b) Windows SmartScreen / SHA-256 checksum verification reassurance, (c) what happens if you hit the 3-device limit (unlimited router `.conf` or revoke slots in `/dashboard`), and (d) 14-day refund / `support@sweeprvpn.com` fallback. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Needs Work** | `textBody` closes with `"Best regards,\nSWEEPR VPN Support (UK Sole Trader)"`, whereas `htmlBody` drops all brand voice, sign-off, and warmth. |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistently addresses the subscriber as `"you/your"` (`L2149`, `L2152`) when `acc.name` is missing or present. |
| **B10. Eliminate Redundancy** | **Needs Work** | `htmlBody` repeats `"paste it into SWEEPR VPN"` (`2154` `"Paste in App"`, `2157` `"paste it into SWEEPR VPN"`) while repeating the full `licenseKey` twice (`2155` and `2157`) instead of providing a download CTA. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email HTML & Rendering Craft (`L2150-2158`):**
  - Bare `<div>` fragment lacks `<!DOCTYPE html>`, `<html lang="en">`, `<head>`, `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, and `<meta name="color-scheme" content="light dark">`.
  - Uses `max-width:520px;margin:0 auto;border-radius:16px;border:2px dashed #10b981` directly on `<div>` elements without email-safe `<table>` role="presentation" wrappers or MSO conditional tables (`<!--[if mso]>`). On Outlook Desktop (Windows), `max-width` is ignored (stretching edge-to-edge), `border-radius` is stripped, and `dashed` borders can clip inconsistently (`charles-unslop` Pass 7 also warns against dashed boxes looking generated unless intentionally perforated — a crisp solid `#10b981` border on `#f0fdf4` inside a `<td>` is cleaner and Outlook-safe).
  - Dark mode risk: `#ffffff` background + `#0f172a` text without `color-scheme` meta or dark-mode `@media (prefers-color-scheme: dark)` rules causes Apple Mail / Gmail Android dark mode to auto-invert `#f0fdf4` into muddy olive-black with low-contrast `#047857` label text.
  - Missing preheader text (`display:none` hidden summary): inbox previews on iOS Mail and Gmail show `"Welcome to SWEEPR VPN Pro! Hi there, your subscription is active..."` instead of showing the license key or immediate setup link.
- **What to Delete / Cut:**
  - **Cut** the misleading `"& Setup Guide"` promise from `L2148` unless `htmlBody` actually includes the 2-step setup guide + CTA links.
  - **Cut** the dead `?key=...&autoconf=1` query parameters on `/download` (`L2149`) until `server.mjs:4722-4760` actually parses and hydrates them (or route to `/download` cleanly and `/dashboard` for `.conf`/QR).
  - **Cut** the second inline `<strong>${escapeHtml(licenseKey)}</strong>` repetition in `L2157` — keep the key once in the prominent selectable `<code>` block (`L2155`) so mobile users can long-press/double-tap select cleanly, and use `L2157` for the actual primary button (`Download SWEEPR VPN`).
  - **Cut** `border:2px dashed #10b981` (`L2153`) in favor of `1px solid #a7f3d0` inside an email-safe `<td>` (eliminates Outlook Word rendering artifacts and AI-card aesthetic).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--welcome-license`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Bare `<div>` card breaks in Outlook and lacks header/button polish; zero visual hierarchy below the key box. |
| 2 | Perception | **Common Region** | **Needs Work** | Key is boxed nicely (`L2153`), but registered account details and next-step actions have no bounded region in `htmlBody`. |
| 3 | Perception | **Proximity** | **Needs Work** | Missing grouped action block: license key and setup CTA aren't paired with platform options. |
| 4 | Perception | **Prägnanz** | **Pass** | Single-column centered card is visually simple. |
| 5 | Perception | **Similarity** | **Needs Work** | `textBody` and `htmlBody` deliver completely different information sets; `htmlBody` lacks link/button styling conventions. |
| 6 | Perception | **Uniform Connectedness** | **Needs Work** | No numbered visual flow connecting Step 1 (Install / Open Portal) -> Step 2 (Paste Key / Scan QR). |
| 7 | Perception | **Von Restorff Effect** | **Needs Work** | Key box stands out, but the missing primary CTA button leaves the eye with nowhere clickable to go. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Not overloaded — in fact under-provisioned in `htmlBody` (0 links). |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | `htmlBody` merges intro + 3-device rule into one paragraph and drops setup chunks; `textBody` lacks spacing between key and email. |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Post-purchase buyer's remorse / anxiety needs immediate reassurance (14-day refund + verified Authenticode/Google Play links), currently absent in `htmlBody`. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Clicking `htmlBody` leaves the user wondering *where* to download the app or how to set up iOS/routers. |
| 12 | Memory/Decision | **Flow** | **Fail** | Post-checkout email fails to bridge the user cleanly to first WireGuard handshake: `htmlBody` has no `/download` or `/dashboard` link, and `textBody`'s `?key=&autoconf=1` link is ignored by `server.mjs:4722-4760`. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Needs Work** | User completed payment (Step 1) and needs a clear 2-step activation finish line (`1. Install App -> 2. Paste Key / Scan QR`). |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Minimal choices, though needs 1 primary Download CTA + 1 secondary Portal QR/Router CTA. |
| 15 | Memory/Decision | **Mental Model** | **Fail** | Saying `"any combination of desktop or mobile"` (`2149`, `2152`) implies a native iOS App Store app exists and omits unlimited router `.conf` coverage. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Only 2 core credential items (`licenseKey`, `email`), well within working chunks. |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | Ends abruptly in `htmlBody` (`L2157`) with no sign-off, no support email, and no 14-day guarantee reminder. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | Monospace key (`19px`, `#0f172a`) draws immediate attention. |
| 19 | Memory/Decision | **Serial Position Effect** | **Needs Work** | First item is strong (key), but the final item in `htmlBody` is passive text instead of a primary CTA button. |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | User has to remember `sweeprvpn.com/download` or go hunt for the download page on their own when reading `htmlBody`. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Needs Work** | Open activation loop (`0 of 3 devices connected`) isn't framed as a quick 60-second completion step. |
| 22 | System | **Doherty Threshold** | **Pass** | Server sends asynchronously after Stripe/payment activation; no blocking UI. |
| 23 | System | **Fitts's Law** | **Fail** | `htmlBody` has **zero** tap targets (`>=44×44px` button missing completely); `textBody` relies on raw URL tap. |
| 24 | System | **Jakob's Law** | **Fail** | Users expect every SaaS welcome/license email to contain a primary `"Download App"` button and a `"Manage Account / Support"` footer link. |
| 25 | System | **Occam's Razor** | **Needs Work** | `textBody` appends unused `?key=&autoconf=1` parameters that add URL noise without doing anything on `/download`. |
| 26 | System | **Paradox of the Active User** | **Fail** | Active users scan for a button and click immediately — `htmlBody` gives them no button to click. |
| 27 | System | **Pareto Principle** | **Needs Work** | Fails the 80% desktop/Android path (missing `/download` button) and the 20% iOS/router path (missing `/dashboard` QR/.conf link). |
| 28 | System | **Parkinson's Law** | **Needs Work** | Unclear setup path stalls activation, contributing to the 24h/72h zero-handshake cohort. |
| 29 | System | **Postel's Law** | **Needs Work** | Accepts `acc.name || 'there'` safely, but `textBody` sends `autoconf=1` which `/download` doesn't honor, and `htmlBody` omits `Registered Email` so users with multiple inboxes don't know which email to enter on `/login`. |
| 30 | System | **Tesler's Law** | **Needs Work** | Leaves complexity of finding the iOS fallback (WireGuard `.conf` QR / `.mobileconfig`) and Windows/macOS installers on the user. |
| 31 | Interaction | **Information Scent** | **Fail** | Zero clickable links in `htmlBody`; subject promises `"Setup Guide"` that isn't delivered in HTML. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Confirms subscription is active, but omits plan name/tier, device usage (`0 / 3 devices linked`), and registered email in `htmlBody`. |
| 33 | Interaction | **Error Prevention** | **Fail** | Doesn't tell user which email address is registered (in `htmlBody`), doesn't explain iOS pre-launch vs `.mobileconfig`/WireGuard QR, and routes `textBody` through ignored `?key=&autoconf=1` query params. |
| 34 | Interaction | **Fogg Behavior Model** | **Fail** | High motivation right after purchase, **low ability** because `htmlBody` lacks a download trigger/CTA button and clear next step. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 3 — Onboarding & Activation.** This is the highest-leverage email in the entire funnel (Day 0, T=0s). Every drop-off here feeds the `24h` and `72h` zero-handshake cohorts.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Severely degraded by missing `/download` & `/dashboard` CTA buttons in `htmlBody` and by `?key=&autoconf=1` being ignored by `server.mjs:4722-4760`. Wiring `/download` to read `?key=` (displaying a 1-click copy banner + pre-selecting OS) OR linking cleanly to `/download` + `/dashboard` cuts TTV from minutes of hunting to `<60 seconds`.
  2. **Self-Serve to Support Handoffs:** `htmlBody` omits `support@sweeprvpn.com` and `https://sweeprvpn.com/support`. Users stuck on Windows SmartScreen or router `.conf` have no one-click support handoff.
  3. **Lifecycle Messaging Alignment:** Subject says `"Setup Guide"`, `textBody` mentions `"8 global locations and Smart-TV shields"`, `htmlBody` shows only the license key. Must unify HTML + Text parity and match `/download` / `/dashboard` device-slot terminology (`3 simultaneous devices + unlimited router .conf`).
  4. **Involuntary Churn Prevention:** N/A for Day-0 welcome (covered in `pre-renewal` and `payment-failed`), though clarifying registered email + 14-day refund link builds Day-0 billing confidence.
- **`390px` Mobile Email Client Rendering & Tap Targets:**
  - Missing `<meta name="viewport" content="width=device-width, initial-scale=1.0">` causes some Android/iOS webmail clients to render at desktop width (`980px`) and shrink text.
  - Adding `table` layout (`width="100%"`, `max-width:560px`) with `>=48px` height `<a>` CTA buttons (`padding:14px 22px`) ensures effortless thumb tapping at `390px`.
  - License key `<code>` block needs `word-break:break-all` and `user-select:all` (`-webkit-user-select:all`) so single-tap/long-press selects the entire `SWEEPR-VPN-...` key cleanly on iOS/Android.
- **Privacy / Legal / Compliance Irony & Deliverability:**
  - `htmlBody` omits canonical entity **`SWEEPR VPN (UK Sole Trader)`** (`#220`), while `textBody` includes it (`L2149`).
  - `L2167` Resend fallback uses `'SWEEPR VPN <onboarding@resend.dev>'` — a shared Resend sandbox domain that undermines SPF/DKIM brand alignment and privacy credibility.
  - SMTPS path (`L2189`) sets `From: "SWEEPR VPN" <${smtpUser}>` with no explicit `Reply-To: support@sweeprvpn.com` if `smtpUser` differs from `support@sweeprvpn.com`.
  - Purely transactional purchase fulfillment email (no promotional unsubscribe required, though linking `/dashboard` and `/privacy` strengthens trust).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subject Line (`server.mjs:2148`)
- **Before (`L2148`):**
  `Welcome to SWEEPR VPN Pro — Your License Key & Setup Guide`
- **Round 1 (Draft):** `Your SWEEPR VPN Pro License Key + 60-Second Setup` (Direct, promises fast activation without misleading "Guide" fluff.)
- **Round 2 (Critique — Pillar A & B1–B10):** Front-loads the key and concrete 60-second setup promise; avoids empty em-dash hype. Can be even clearer for inbox searchability by keeping `SWEEPR VPN Pro` first and signaling immediate download/QR readiness.
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):** `Your SWEEPR VPN Pro License Key & Instant Setup Links` — Specific, searchable, verb-friendly, and matches the rewritten HTML/text body 1:1.

### Item 2: Body Copy, CTAs & Legal Sign-Off (`server.mjs:2149-2158`)
- **Before (`L2149` textBody & `L2150-2158` htmlBody):**
  - `textBody` (`L2149`):
    `Hi ${acc.name || 'there'},\n\nThank you for subscribing to SWEEPR VPN Pro! Your subscription is active for up to 3 devices (any combination of desktop or mobile).\n\nFull Product License Key (Paste in App): ${licenseKey}\nRegistered Email: ${email}\n\n1. Open SWEEPR VPN (or download at https://sweeprvpn.com/download?key=${encodeURIComponent(licenseKey)}&autoconf=1)\n2. Paste ${licenseKey} into the license key box to unlock all 8 global locations and Smart-TV shields.\n\nBest regards,\nSWEEPR VPN Support (UK Sole Trader)`
  - `htmlBody` (`L2150-2158`):
    `<h2 ...>Welcome to SWEEPR VPN Pro!</h2>` + `<p ...>Hi ${escapeHtml(acc.name || 'there')}, your subscription is active across up to 3 devices (any combination of desktop or mobile). Here is your product license key:</p>` + dashed key box + `<p ...>Copy <strong>${escapeHtml(licenseKey)}</strong> and paste it into SWEEPR VPN to activate protection immediately.</p>`
- **Round 1 (Draft):** Unify `htmlBody` and `textBody` inside a `<!DOCTYPE html>` email-safe `560px` table with `color-scheme: light dark`. Add 2 numbered steps, a `48px`-tall `Download SWEEPR VPN` button (`/download`), a secondary `Open Customer Portal (Mobile QR & Router .conf)` link (`/dashboard`), explicit iOS pre-launch clarification (`Safari .mobileconfig + WireGuard QR`), `Registered Email`, and `SWEEPR VPN (UK Sole Trader)` footer.
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **Pillar A / Truth**: Remove the broken `?key=...&autoconf=1` query params (or note `/download` must wire them first); explicitly state `3 simultaneous devices + unlimited WireGuard router peers` and `iOS via WireGuard QR / Safari .mobileconfig (native iOS app pre-launch)`.
  - Check **B4 / B7 / B10**: Button label `"Download SWEEPR VPN (Win / Mac / Android)"` beats generic `"Download"`; cut the duplicate `licenseKey` string below the box; add 1-line `support@sweeprvpn.com` & `14-day money-back guarantee` footer reassurance.
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Hi ${acc.name || 'there'},

    Your SWEEPR VPN Pro subscription is active for 3 simultaneous devices plus unlimited devices behind a WireGuard router.

    LICENSE KEY: ${licenseKey}
    REGISTERED EMAIL: ${email}

    Connect your first device in under 60 seconds:
    1. Download SWEEPR VPN (Windows ~723 KB, macOS, or Google Play Android):
       https://sweeprvpn.com/download
    2. Paste your License Key in the app to connect to all 8 10Gbps WireGuard locations and Smart-TV ACR DNS protection.

    Using iPhone/iPad or a router (GL.iNet, OpenWrt, UniFi)?
    Our native iOS App Store app is pre-launch. Sign in with your registered email to scan a 1-time WireGuard QR code, install the iOS .mobileconfig profile, or export a router .conf:
    https://sweeprvpn.com/dashboard

    Need help or want a refund under our 14-day guarantee? Reply to this email or visit https://sweeprvpn.com/support (support@sweeprvpn.com).

    — SWEEPR VPN Support (UK Sole Trader)
    Privacy Policy: https://sweeprvpn.com/privacy
    ```
  - **Final Iterated Rewrite (HTML Structure & Key Copy Spec):**
    Full `<!DOCTYPE html><html lang="en">` with `<meta name="viewport" content="width=device-width,initial-scale=1.0">` and `<meta name="color-scheme" content="light dark">`, hidden preheader (`Your SWEEPR VPN Pro key: ${licenseKey} — download the app or scan your QR code.`), `role="presentation"` `560px` outer/inner `<table>` (white card `#ffffff` with `#e2e8f0` border, Outlook-safe solid `#a7f3d0` border on `#f0fdf4` key cell with `user-select:all`), **Primary Button (`min-height:48px`, `#047857` bg, `#ffffff` text):** `Download SWEEPR VPN`, **Secondary Link Button:** `Get Mobile QR / Router .conf in Portal →`, concise iOS pre-launch microcopy, and footer naming `SWEEPR VPN (UK Sole Trader)` + `support@sweeprvpn.com` + `/privacy` + `/refund`.

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Enforces canonical entity **`SWEEPR VPN (UK Sole Trader)`** in `htmlBody` (currently missing from `L2150-2158`), preserves `3 simultaneous devices + unlimited router .conf`, and prevents implying native iOS App Store app is live (`L2149`/`L2152` `"desktop or mobile"` must clarify iOS QR/`.mobileconfig` fallback).
- `[TRIBUNAL_CANDIDATE: crm_id:240]` — Aligns Android CTA to Google Play `com.sweepr.vpn` + Windows v2.6.0 (`~723 KB`, Microsoft Store `XPFPBXXLLG7604`) via `/download`.
- `[TRIBUNAL_CANDIDATE: crm_id:114]` — `/download` indexable picker vs `?key=&autoconf=1` query params (`L2149` vs `server.mjs:4722-4760`).

---

## 9. Actionable Fixes
1. **`[P0]` Unify `htmlBody` & `textBody` inside an email-safe `<!DOCTYPE html>` `<table>` shell (`Effort: Med` | `Impact: High`):**
   - **Location:** `website/server.mjs:2148-2158` (`sendWelcomeLicenseEmail`).
   - **Fix:** Replace bare `<div>` (`2150-2158`) with a `<!DOCTYPE html>` document containing `<meta name="viewport">`, `<meta name="color-scheme" content="light dark">`, dark-mode `@media` overrides, `<table>`-based `560px` card, `48px` primary CTA button (`https://sweeprvpn.com/download`), secondary portal link (`https://sweeprvpn.com/dashboard`), `Registered Email`, 8 10Gbps locations + router `.conf` + iOS pre-launch note, `/support` + `/privacy`, and `SWEEPR VPN Support (UK Sole Trader)`.
2. **`[P1]` Fix or remove broken `?key=&autoconf=1` link (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:2149` and `website/server.mjs:4722-4760` (`renderPlatformDownloadPicker` at `3801`).
   - **Fix:** Either wire `renderPlatformDownloadPicker()` to read `?key=` (rendering a 1-click copyable license banner at top of `/download`, while keeping `Cache-Control: private, no-store` at `L4755`) OR link cleanly to `https://sweeprvpn.com/download` so URLs are shorter and truthful.
3. **`[P1]` Replace `onboarding@resend.dev` fallback & add `reply_to` (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:2167` and `2189`.
   - **Fix:** Set verified domain sender (`SWEEPR VPN <support@sweeprvpn.com>` or fail-warn if `EMAIL_FROM` unset instead of silently sending from `onboarding@resend.dev`), and add `reply_to: 'support@sweeprvpn.com'` (Resend) / `Reply-To: support@sweeprvpn.com` (SMTPS).
