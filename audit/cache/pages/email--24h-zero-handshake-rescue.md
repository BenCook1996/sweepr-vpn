# Audit: `email--24h-zero-handshake-rescue` (`email:24h-zero-handshake-rescue`)

## 1. Header Metadata
- **Slug:** `email--24h-zero-handshake-rescue`
- **URL Route:** `email:24h-zero-handshake-rescue`
- **File Path:** `website/server.mjs:922-934` (sweep logic `website/server.mjs:917-935`, transport `sendTransactionalAccountEmail` at `2315-2387`)
- **Category:** `email-template` (`email-template-text`)
- **Overall Grade:** **D**
- **Pillar Grades:** A: **C** | B: **D** | C: **D** | D: **D** | E: **D**
- **Viewport Status (`email_template_parity` / M2):** Plain-text ONLY (`sendTransactionalAccountEmail` SMTPS path `2346-2359` lacks `multipart/alternative`). M2 `email_template_parity` flagged **two critical defects**: (1) `server.mjs:931` links to `https://sweeprvpn.com/tools/wireguard-config-generator`, which **301 redirects to `/setup`** per `server.mjs:2873` (`protected-registry.json:257`), and (2) **no unsubscribe link** despite `state.unsubscribedEmails` tracking (`873`) and `/api/lead/unsubscribe` (`8380`). Additionally, `L932` tells users `"Reply directly to this email"` when `sendTransactionalAccountEmail` (`2327`) has no `reply_to` and falls back to `onboarding@resend.dev`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L924`: `"Need a hand connecting? Your 1-Click SWEEPR VPN Setup Links & QR Code"` — mentions SWEEPR VPN and QR code, **but** `"1-Click"` is inaccurate because clicking `/dashboard` without an active browser session redirects to `/login` (`dashboard.html:354`) requiring a 6-digit email OTP first!
  - `L927`: `"We noticed your SWEEPR VPN Pro subscription is active, but no devices have completed a WireGuard handshake yet."` — actually good! Grounded in real product telemetry (`WireGuard handshake`, `devicesCount === 0`), passes Competitor Swap Test cleanly.
- **Proof of Work Gaps:**
  - Mentions `Apple .mobileconfig` and `GL.iNet / UniFi / Synology .conf`, yet completely omits the **desktop & Android app download link** (`/download` — Windows `~723 KB`, macOS `~7.6 MB`, Google Play `com.sweepr.vpn`), even though most 24h zero-handshake users are desktop/Android buyers who closed the post-checkout tab before installing!
  - Fails to mention UDP `443` alternate port fallback if their campus/hotel/ISP blocks standard UDP `51820`.
- **Mechanism Over Adjectives:**
  - Good technical specificity (`WireGuard handshake`, `.mobileconfig`, `GL.iNet / UniFi / Synology .conf`), though `"1-Click"` (`924`) and `"under 15 seconds"` (`928`) overpromise relative to the `/dashboard` -> `/login` OTP gate.
- **AI Clichés Detected:**
  - `"Need a hand connecting?"` (`924`) — mild SaaS cliché; acceptable if paired with immediate direct value, though less credible when `"1-Click"` hits an OTP wall.
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **`301` Redirected URL (`L931` & `L834` vs `L2873`):** Links to `https://sweeprvpn.com/tools/wireguard-config-generator`, which `server.mjs:2873` 301-redirects to `/setup` (and actual authenticated `.conf` generation lives inside `/dashboard`, while `/setup` hosts router tutorials!).
  - **Broken `"Reply directly"` Promise (`L932` vs `L2327`):** Tells users `"Reply directly to this email if you'd like help setting up your router or device."`, yet `sendTransactionalAccountEmail` (`2327`) sets `from: process.env.EMAIL_FROM || 'SWEEPR VPN <onboarding@resend.dev>'` with **NO `reply_to`**! If `EMAIL_FROM` is unset, replies bounce or go to Resend's unmonitored `onboarding@resend.dev`; on SMTPS (`2347`), `From` is `"SWEEPR VPN Billing" <${smtpUser}>` with no `Reply-To: support@sweeprvpn.com`.
  - **Missing `/download` Link (`L928-931`):** Offers Mobile QR and Router `.conf` while forgetting the desktop/Android app download hub (`/download`)!
  - **Missing Unsubscribe Link (`L925-932` vs `L873`, `L8380`):** Automated lifecycle drip (`runLifecycleAutomationSweeps`) checks `acc.marketingUnsubscribed || state.unsubscribedEmails[email]` at `873`, yet omits the HMAC `/api/lead/unsubscribe` link that `abandoned-checkout-recovery` (`889, 903`) includes.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:918-935`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Pass** | Immediately diagnoses the problem (`0 WireGuard handshakes`) and lists the license key + setup links. |
| **B2. Scannability** | **Needs Work** | Bullet list is structured (`929-931`), but plain-text only lacks bold headings, clear platform grouping (`Desktop/Android` vs `iPhone/iPad` vs `Router`), and buttons. |
| **B3. Plain Everyday Language** | **Needs Work** | `"completed a WireGuard handshake"` (`927`) and `".mobileconfig"` (`930`) may confuse non-technical buyers who just want to know `"no devices have connected yet"`. |
| **B4. Action-Oriented Labels** | **Needs Work** | Labels are noun phrases (`Instant Mobile QR & Apple .mobileconfig Portal`, `GL.iNet / UniFi / Synology .conf Generator`) rather than clear verbs (`Download Desktop/Android App`, `Scan QR in Portal`). |
| **B5. User Outcomes Over Features** | **Needs Work** | Focuses on config formats (`.mobileconfig`, `.conf`) rather than `"get your first device encrypted in under a minute"`. |
| **B6. Progressive Disclosure** | **Needs Work** | Puts router `.conf` generator at the same level as primary app download (which is missing completely). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | No note that clicking `/dashboard` asks for a 6-digit email OTP (`login.html`), no note that native iOS App Store is pre-launch (so iPhone users use WireGuard iOS app + QR or `.mobileconfig`), no `support@sweeprvpn.com` fallback, and no UDP `443` / 14-day guarantee safety net. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Pass** | Helpful, proactive engineering support tone with `SWEEPR VPN Support (UK Sole Trader)`. |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistent `"you/your"` framing (`927-932`). |
| **B10. Eliminate Redundancy** | **Pass** | Concise body with minimal repetition. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email HTML & Rendering Craft:**
  - Plain-text ONLY (`2346-2359` SMTPS ignores `htmlBody`). Lacks `<!DOCTYPE html>`, `viewport` meta, `color-scheme: light dark`, `<table>` layout, selectable license key block, and `48px` mobile buttons.
- **What to Delete / Cut:**
  - **Cut** `"1-Click"` (`L924`) and `"under 15 seconds"` (`L928`) overclaims — `/dashboard` requires `/login` email OTP if the session expired, so be honest (`"Quick Setup Links & QR Code"` / `"under 60 seconds"`).
  - **Cut** the `301`-redirected URL `https://sweeprvpn.com/tools/wireguard-config-generator` (`L931` and also `L834` in `dashboard` rescue payload!) — replace with canonical `https://sweeprvpn.com/setup` (router guides) + `https://sweeprvpn.com/dashboard` (`.conf` export).
  - **Cut** `"Reply directly to this email"` (`L932`) unless `reply_to: 'support@sweeprvpn.com'` and verified `EMAIL_FROM` are wired (`2327`, `2347`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--24h-zero-handshake-rescue`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Fail** | Plain-text email with raw URLs lacks visual polish and scannable hierarchy. |
| 2 | Perception | **Common Region** | **Fail** | License key and setup links sit in one unstyled text block. |
| 3 | Perception | **Proximity** | **Needs Work** | License key (`929`) and setup destinations (`930-931`) are grouped in one bullet list even though the key is an input credential and URLs are actions. |
| 4 | Perception | **Prägnanz** | **Pass** | Short, single-purpose layout. |
| 5 | Perception | **Similarity** | **Needs Work** | Plain text differs visually from Day-0 `welcome-license` HTML email. |
| 6 | Perception | **Uniform Connectedness** | **Needs Work** | No clear separation between Desktop/Android path (`/download`) and Mobile QR/Router path (`/dashboard` + `/setup`). |
| 7 | Perception | **Von Restorff Effect** | **Fail** | License key and primary action do not stand out visually in plain text. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Only 2 destination links (though missing `/download`). |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Needs 3 clear chunks: (1) Credential (`licenseKey`), (2) Desktop/Android vs iOS/Router actions, (3) Support + Unsubscribe. |
| 10 | Memory/Decision | **Cognitive Bias** | **Needs Work** | Overclaiming `"1-Click"` and `"15 seconds"` triggers skepticism when `/dashboard` redirects to `/login` OTP. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Non-technical users reading `"completed a WireGuard handshake"` + `".mobileconfig"` + `".conf Generator"` face high jargon load. |
| 12 | Memory/Decision | **Flow** | **Fail** | Missing `/download` link for Windows/macOS/Android users, `L931` hits a `301` redirect to `/setup` (which is a hub page, not a `.conf` generator!), and `/dashboard` hits an unannounced OTP gate (`dashboard.html:354`). |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Shows the user already owns an active subscription (`927`) and only needs 1 device connection. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Simple choice set, once organized by device type. |
| 15 | Memory/Decision | **Mental Model** | **Fail** | Calls `/tools/wireguard-config-generator` a `".conf Generator"` when `server.mjs:2873` redirects it to `/setup` (static router setup guides), while the actual `.conf` generator is behind `/dashboard`! |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | 3–4 concise items within working memory limits. |
| 17 | Memory/Decision | **Peak-End Rule** | **Needs Work** | `"Reply directly"` is friendly, but bounces/fails if `onboarding@resend.dev` is active, and missing unsubscribe hurts trust. |
| 18 | Memory/Decision | **Selective Attention** | **Needs Work** | Users on Windows/Android looking for `"Download App"` don't see it anywhere in the email. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | License key comes first (`929`). |
| 20 | Memory/Decision | **Working Memory** | **Pass** | Includes `acc.licenseKey` inline (`929`) so users don't need to dig for their welcome email. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | `"no devices have completed a WireGuard handshake yet"` naturally highlights the unfinished setup loop. |
| 22 | System | **Doherty Threshold** | **Pass** | Triggered cleanly at 24h (`ageHours >= 24 && ageHours < 72`). |
| 23 | System | **Fitts's Law** | **Fail** | Plain-text URLs instead of `>=48px` HTML tap targets. |
| 24 | System | **Jakob's Law** | **Needs Work** | Users expect onboarding rescue emails to have an App Download button + a Help/Unsubscribe footer. |
| 25 | System | **Occam's Razor** | **Pass** | Focused exclusively on connecting the first device. |
| 26 | System | **Paradox of the Active User** | **Needs Work** | Users click the first link (`/dashboard`), hit `/login`, and may drop off without expecting the OTP step. |
| 27 | System | **Pareto Principle** | **Fail** | Ignores the #1 platform (`Windows / macOS / Android` `/download` installer) in favor of `.mobileconfig` and `.conf` links! |
| 28 | System | **Parkinson's Law** | **Pass** | Quick 20-second read. |
| 29 | System | **Postel's Law** | **Fail** | No null-guard if `acc.licenseKey` missing; promises `"Reply directly"` without setting `reply_to`; links to a `301` URL (`931`). |
| 30 | System | **Tesler's Law** | **Needs Work** | Pushes OTP login discovery and router `.conf` vs `/setup` distinction onto the user. |
| 31 | Interaction | **Information Scent** | **Fail** | `L931` label says `".conf Generator"` (`tools/wireguard-config-generator`), which redirects to `/setup` guides, and omits `/download` completely. |
| 32 | Interaction | **Visibility of System Status** | **Pass** | Explicitly reports `active` subscription + `0 devices connected`. |
| 33 | Interaction | **Error Prevention** | **Fail** | Missing `/api/lead/unsubscribe` link (`873`), broken `reply_to` (`2327`), `301` URL (`931`), and no warning that `/dashboard` requires email OTP sign-in. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Good 24h trigger timing, but omitting `/download` and sending users into a `301` + OTP gate reduces user ability to complete activation. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 3 — Onboarding & Activation** (24h Zero-Handshake Rescue).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Adding `/download` first for desktop/Android users + clarifying `/dashboard` (sign in with your email code to grab QR/iOS `.mobileconfig`/router `.conf`) removes the two biggest Day-1 TTV traps.
  2. **Self-Serve to Support Handoffs:** Broken `"Reply directly"` promise (`L932` vs `L2327`) must be fixed with `reply_to: 'support@sweeprvpn.com'` AND an explicit `https://sweeprvpn.com/support` link. Mentioning `"Stuck on school/hotel Wi-Fi? Try UDP 443 in app settings"` resolves common handshake blockers self-serve.
  3. **Lifecycle Messaging Alignment:** Must eliminate the `301` `/tools/wireguard-config-generator` link (`L931` and `L834`) per `#187` (`0` unnecessary 301s), and clarify iOS pre-launch status (`WireGuard iOS QR or Safari .mobileconfig`) per `#220`/`#240`.
  4. **Involuntary Churn Prevention:** Rescuing zero-handshake subscribers at 24h is the single highest-leverage retention action before the 14-day refund window or first renewal.
- **`390px` Mobile Client UX:** Requires `multipart/alternative` HTML in `sendTransactionalAccountEmail` (`2346-2359`) with `48px` buttons and clean `user-select:all` key block.
- **Privacy / Legal / Compliance & Deliverability:**
  - **Missing Unsubscribe Link (`L925-932`):** Even though triggered for active customers, automated behavioral rescue drips (`runLifecycleAutomationSweeps`) already maintain `state.unsubscribedEmails` (`873`) and `/api/lead/unsubscribe` (`8380`). Adding the signed HMAC unsubscribe link ensures 100% UK PECR / CAN-SPAM safety.
  - Replace `onboarding@resend.dev` (`2327`) and add `reply_to: 'support@sweeprvpn.com'`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subject Line (`server.mjs:924`)
- **Before (`L924`):** `Need a hand connecting? Your 1-Click SWEEPR VPN Setup Links & QR Code`
- **Round 1 (Draft):** `Finish connecting your first device — SWEEPR VPN Setup Links & QR`
- **Round 2 (Critique — Pillar A & B1–B10):** Removes inaccurate `"1-Click"` claim and generic `"Need a hand connecting?"`; front-loads the concrete goal (`Connect your first device`).
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):** `Connect your first device: SWEEPR VPN Download, QR & Router Links` — Action-oriented, truthful (no fake 1-click claim), covers all 3 setup paths.

### Item 2: Body Copy, Links, Support & Unsubscribe (`server.mjs:925-932`)
- **Before (`L925-932`):**
  `Hi ${acc.name || 'there'},\n\nWe noticed your SWEEPR VPN Pro subscription is active, but no devices have completed a WireGuard handshake yet.\n\nYou can activate your first device in under 15 seconds:\n• License Key: ${acc.licenseKey}\n• Instant Mobile QR & Apple .mobileconfig Portal: https://sweeprvpn.com/dashboard\n• GL.iNet / UniFi / Synology .conf Generator: https://sweeprvpn.com/tools/wireguard-config-generator\n\nReply directly to this email if you'd like help setting up your router or device.\n— SWEEPR VPN Support (UK Sole Trader)`
- **Round 1 (Draft):** Plain-English opening (`active, but no devices have connected yet`), include `acc.licenseKey`, add `/download` for Windows/macOS/Android, change `/tools/wireguard-config-generator` (`301`) to `/setup` (router guides) + `/dashboard` (QR, iOS `.mobileconfig`, router `.conf` generator — noting quick 6-digit email login), add UDP `443` tip + `/support` (`support@sweeprvpn.com`), and append signed HMAC `/api/lead/unsubscribe` link.
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **Pillar A / Truth**: Ensure iOS pre-launch status is clear (`iPhone/iPad uses WireGuard iOS QR or Safari .mobileconfig while native App Store app is pre-launch`). Guard `${acc.licenseKey || '(available in Portal)'}`.
  - Check **B7 / Error Prevention**: Wire `reply_to: 'support@sweeprvpn.com'` in `sendTransactionalAccountEmail` so `"Reply to this email"` actually works!
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Hi ${acc.name || 'there'},

    Your SWEEPR VPN Pro subscription is active, but no devices have connected yet. Here is everything you need to get online in under 60 seconds:

    LICENSE KEY: ${acc.licenseKey || 'Sign in to view in your Portal'}

    1. Windows (~723 KB), macOS & Android:
       Download the app and paste your key: https://sweeprvpn.com/download

    2. iPhone/iPad (Pre-launch App Store: WireGuard QR / Safari .mobileconfig) & Router .conf Export:
       Sign in with your 6-digit email code to scan a QR code or download a .conf file: https://sweeprvpn.com/dashboard

    3. Router & NAS Step-by-Step Guides (GL.iNet, OpenWrt, UniFi, Synology):
       https://sweeprvpn.com/setup

    On strict hotel, campus, or work Wi-Fi? Switch WireGuard port to UDP 443 in settings.
    Need help? Reply to this email or contact https://sweeprvpn.com/support (support@sweeprvpn.com).

    — SWEEPR VPN Support (UK Sole Trader)
    Stop receiving setup tips: ${unsubUrl}
    ```
  - **Final Iterated Rewrite (HTML Spec):** `<!DOCTYPE html>` `560px` `<table>` card (`viewport` + `color-scheme: light dark`), license key highlight cell (`user-select:all`), primary `48px` button (`Download App (Win / Mac / Android)` -> `/download`), secondary button (`Open Portal for QR & Router .conf` -> `/dashboard`), router guides link (`/setup`), UDP `443` troubleshooting tip, `/support` + `SWEEPR VPN Support (UK Sole Trader)`, and HMAC `Unsubscribe` footer link.

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:187]` — Eliminates the `301`-redirected URL `/tools/wireguard-config-generator` (`server.mjs:931`, `834` -> `2873`) in favor of canonical `/setup` and `/dashboard`.
- `[TRIBUNAL_CANDIDATE: crm_id:220]` & `[TRIBUNAL_CANDIDATE: crm_id:240]` — Clarifies iOS pre-launch fallback (`WireGuard QR / Safari .mobileconfig`) and preserves `SWEEPR VPN (UK Sole Trader)`.

---

## 9. Actionable Fixes
1. **`[P1]` Replace `301` `/tools/wireguard-config-generator` link, add `/download` CTA & add HMAC unsubscribe link (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:918-935` (also fix `L834` in `dashboard` rescue payload!).
   - **Fix:** Replace `L931` (`and L834`) with `/setup`, add `https://sweeprvpn.com/download` as Step 1, note `/dashboard` requires 6-digit email OTP + serves iOS QR/`.mobileconfig`/`.conf`, and generate `unsubUrl` via `signLeadActionHmac('unsubscribe', email)` (`886, 889`).
2. **`[P1]` Add `reply_to: 'support@sweeprvpn.com'` and `multipart/alternative` HTML in `sendTransactionalAccountEmail` (`Effort: Med` | `Impact: High`):**
   - **Location:** `website/server.mjs:2315-2387`.
   - **Fix:** Support `replyTo` (default `'support@sweeprvpn.com'`), eliminate `onboarding@resend.dev` fallback, and render `multipart/alternative` on SMTPS (`2346-2359`).
