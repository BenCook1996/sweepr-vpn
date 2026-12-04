# Audit: `email--resend-license-key` (`email:resend-license-key`)

## 1. Header Metadata
- **Slug:** `email--resend-license-key`
- **URL Route:** `email:resend-license-key`
- **File Path:** `website/server.mjs:9357-9367` (handler `/api/vpn/resend-key` at `website/server.mjs:9320-9451`)
- **Category:** `email-template` (`email-template-html-and-text`)
- **Overall Grade:** **D**
- **Pillar Grades:** A: **C** | B: **D** | C: **D** | D: **D** | E: **D**
- **Viewport Status (`email_template_parity` / M2):** Multipart HTML + Plain Text (`POST /api/vpn/resend-key`). M2 source inspection confirmed the exact same bare `<div>` structural defects as `email--welcome-license`: no `<!DOCTYPE html>`, no `<meta name="viewport">`, no `<meta name="color-scheme" content="light dark">`, and no `<table>` layout wrappers (`server.mjs:9359-9367`), causing Outlook Desktop layout breakage and unpredictable Gmail/Apple Mail dark-mode inversion on `390px` mobile. Both `htmlBody` (`9359-9367`) AND `textBody` (`9358`) omit `/download` and `/dashboard` links, and `htmlBody` additionally omits `Registered Email`, `"8 global locations"`, and `"SWEEPR VPN Support (UK Sole Trader)"`.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L9357`: `"Your SWEEPR VPN Pro License Key"` — purely generic functional subject.
  - `L9361`: `"here is your active SWEEPR VPN Pro subscription key (up to 3 devices — desktop or mobile):"` — interchangeable with any multi-device software license email.
  - `L9366`: `"Copy ${escapeHtml(licenseKey)} and paste it into the license key box in SWEEPR VPN to unlock protection immediately."` — generic instruction that leaves out where to re-download the installer or free up a device slot.
- **Proof of Work Gaps:**
  - Users trigger `/api/vpn/resend-key` primarily when switching PCs, reinstalling Windows/macOS/Android, or hitting the 3-device limit. The email provides zero quick path to the `~723 KB` Windows / `~7.6 MB` macOS / Google Play installers (`/download`) or the 3-slot device manager (`/dashboard`).
- **Mechanism Over Adjectives:**
  - `"unlock protection immediately"` (`9366`) and `"unlock all 8 global locations and Smart-TV shields"` (`9358`) fail to link the user to the tools that actually configure WireGuard tunnels or Smart-TV ACR DNS (`10.64.0.1`).
- **AI Clichés Detected:**
  - `"Best regards,\nSWEEPR VPN Support (UK Sole Trader)"` (`9358`) — formal boilerplate; `htmlBody` drops the sign-off entirely.
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **Missing `/download` & `/dashboard` on Both Formats (`L9358`, `L9359-9367`):** Unlike `welcome-license` (`2149`), *neither* `textBody` nor `htmlBody` includes `/download` or `/dashboard`. If a customer lost their key on a new machine, they still have to navigate manually to download the app or revoke a stale device seat in `/dashboard`.
  - **HTML/Text Parity Drift (`L9358` vs `L9359-9367`):** `textBody` includes `Registered Email: ${email}`, `"8 global locations and Smart-TV shields"`, and `"SWEEPR VPN Support (UK Sole Trader)"`; `htmlBody` omits all three.
  - **3-Device vs Router & iOS Drift (`L9358`, `L9361`):** Claims `"up to 3 devices — desktop or mobile"` without noting unlimited router `.conf` coverage (`protected-registry.json:2486`) or iOS pre-launch status (QR/`.mobileconfig` via `/dashboard`).
  - **Sender Trust Drift (`L9377`):** Resend path falls back to `'SWEEPR VPN <onboarding@resend.dev>'`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:9357-9451`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Needs Work** | Key box is near the top (`9362-9365`), which works well, but the user's immediate next action (Download app or Manage 3 device slots) is absent. |
| **B2. Scannability** | **Needs Work** | `htmlBody` is a single 3-part stack with no action buttons or clear separation between credential display and next steps. |
| **B3. Plain Everyday Language** | **Pass** | Plain language (`"license key field inside SWEEPR VPN"`), though `"Smart-TV shields"` (`9358`) could briefly note router/DNS blocking. |
| **B4. Action-Oriented Labels** | **Fail** | **Zero** buttons or links in both `htmlBody` (`9359-9367`) and `textBody` (`9358`). |
| **B5. User Outcomes Over Features** | **Needs Work** | Focuses purely on pasting a key rather than getting re-connected on a new/reinstalled device in seconds. |
| **B6. Progressive Disclosure** | **Needs Work** | Omits secondary recovery actions (revoke an old device slot in `/dashboard`, download fresh installer at `/download`, or contact `/support`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | No microcopy explaining what to do if the app says `"3/3 devices already active"` (revoke old seat in `/dashboard`), no iOS pre-launch guidance, and no `support@sweeprvpn.com` fallback. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Needs Work** | `htmlBody` (`9359-9367`) drops sign-off and brand voice completely compared to `textBody` (`9358`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistent `"you/your"` framing (`L9358`, `L9361`). |
| **B10. Eliminate Redundancy** | **Needs Work** | `L9364` and `L9366` repeat `${escapeHtml(licenseKey)}` back-to-back in `htmlBody` (same in `textBody` `L9358`), while omitting `/download` and `/dashboard`. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email HTML & Rendering Craft (`L9359-9367`):**
  - Identical bare `<div>` template defects as `email--welcome-license`: lacks `<!DOCTYPE html>`, `<meta name="viewport">`, `<meta name="color-scheme" content="light dark">`, hidden inbox preheader, and `<table>` wrappers (`Outlook` ignores `max-width:520px`, `border-radius:16px`, and `2px dashed #10b981`).
  - `L9364` uses `font-family:monospace` without `word-break:break-all;user-select:all` for clean mobile tap-selection.
  - Because `htmlBody` has no footer or links, it looks like an incomplete raw widget rather than an official `SWEEPR VPN (UK Sole Trader)` recovery email.
- **What to Delete / Cut:**
  - **Cut** the redundant second print of `${escapeHtml(licenseKey)}` inside `L9366` (keep it once inside the `<code>` box `L9364`).
  - **Cut** the `2px dashed #10b981` border (`L9362`) and bare `<div>` wrapper (`L9359`) — replace with an email-safe `<table>` container and solid `1px solid #a7f3d0` key box.
  - **Cut** `"Best regards,"` boilerplate (`L9358`) in favor of a concise engineering sign-off (`— SWEEPR VPN Support (UK Sole Trader)`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--resend-license-key`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Needs Work** | Bare `<div>` breaks in Outlook and lacks dark-mode support and button affordances. |
| 2 | Perception | **Common Region** | **Needs Work** | Key box has a clear region (`9362`), but next-step links and account info lack a grouped container. |
| 3 | Perception | **Proximity** | **Needs Work** | Key and registered email (`missing in HTML`) should be grouped together above the action button. |
| 4 | Perception | **Prägnanz** | **Pass** | Minimal single-column visual structure. |
| 5 | Perception | **Similarity** | **Needs Work** | `textBody` and `htmlBody` diverge in content; duplicates `welcome-license` structure yet omits its links. |
| 6 | Perception | **Uniform Connectedness** | **Needs Work** | No visual connector between key retrieval and downloading/activating on a device. |
| 7 | Perception | **Von Restorff Effect** | **Needs Work** | Key stands out, but there is no highlighted primary CTA button. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Zero distraction, though currently too sparse (0 links). |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Needs two clear chunks: (1) License Key + Email, (2) Re-download / Manage Devices. |
| 10 | Memory/Decision | **Cognitive Bias** | **Pass** | Neutral, reassuring recovery email without dark patterns. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Forces user to open a new browser tab and manually type `sweeprvpn.com/download` or `/dashboard`. |
| 12 | Memory/Decision | **Flow** | **Fail** | Breaks user flow on device reinstallation by omitting `/download` and `/dashboard` links completely. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Needs Work** | User requested their key to get back online; a direct `Download App` / `Manage Devices` CTA completes the loop. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Clear primary purpose (recover key). |
| 15 | Memory/Decision | **Mental Model** | **Needs Work** | `"desktop or mobile"` omits router `.conf` and implies native iOS app is live. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Displays 1 key + 1 email cleanly. |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | `htmlBody` ends abruptly on passive text with zero help link or brand sign-off. |
| 18 | Memory/Decision | **Selective Attention** | **Pass** | Monospace key (`19px`) draws immediate focus. |
| 19 | Memory/Decision | **Serial Position Effect** | **Needs Work** | Strong top (key), weak end (no CTA or support link). |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | User shouldn't have to remember where to download the installer or remove an old device slot. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | Key recovery is immediately satisfied, though device-slot check helps finish setup. |
| 22 | System | **Doherty Threshold** | **Pass** | Dispatched promptly on `POST /api/vpn/resend-key`. |
| 23 | System | **Fitts's Law** | **Fail** | Zero clickable buttons/targets in either `htmlBody` or `textBody`. |
| 24 | System | **Jakob's Law** | **Fail** | Standard license-recovery emails include a `"Download App"` button and `"Manage Account"` link. |
| 25 | System | **Occam's Razor** | **Pass** | Concise and focused on key delivery. |
| 26 | System | **Paradox of the Active User** | **Fail** | Users reinstalling want an immediate clickable link to download or open their portal. |
| 27 | System | **Pareto Principle** | **Needs Work** | Covers the key string itself, but misses the top 2 reasons users ask for a resend (new device download + 3-slot seat management). |
| 28 | System | **Parkinson's Law** | **Pass** | Short email, quick to read. |
| 29 | System | **Postel's Law** | **Needs Work** | `htmlBody` omits `Registered Email` (`textBody` has it) and doesn't advise what to do if the email wasn't requested. |
| 30 | System | **Tesler's Law** | **Needs Work** | Pushes the complexity of freeing a 3/3 device seat or finding iOS `.mobileconfig`/QR onto the user. |
| 31 | Interaction | **Information Scent** | **Fail** | Zero links in `htmlBody` or `textBody` — dead end if the user doesn't already have the app installed. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Confirms key is `"active"`, but doesn't show current device slot count or registered email in HTML. |
| 33 | Interaction | **Error Prevention** | **Needs Work** | Missing `"3/3 devices in use? Revoke an old device in your Portal"` prevents activation-limit errors; missing security notice `"If you didn't request this, no action is needed"`. |
| 34 | Interaction | **Fogg Behavior Model** | **Needs Work** | Triggered by high user intent (they just clicked Resend Key), but missing `/download` and `/dashboard` triggers reduces ability to finish re-activating. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 4 — Habit & Adoption / Multi-Device Expansion** (and **Stage 3** recovery when onboarding stalls).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Adding `/download` and `/dashboard` CTA buttons cuts re-install / second-device setup time by eliminating manual browser search.
  2. **Self-Serve to Support Handoffs:** Currently zero link to `/support` or `support@sweeprvpn.com` in either format (`9358-9367`). Adding `/dashboard` (for freeing a device slot) + `/support` prevents unnecessary tickets and dead-end churn.
  3. **Lifecycle Messaging Alignment:** Should share the exact same email-safe HTML wrapper helper as `welcome-license` (`560px` table, `color-scheme`, canonical `SWEEPR VPN Support (UK Sole Trader)` footer, 8 10Gbps locations, 3 seats + unlimited router `.conf`, iOS pre-launch clarity).
  4. **Involuntary Churn Prevention:** Users who fail to re-activate on a new device cancel before renewal; friction-free re-download protects retention.
- **`390px` Mobile Rendering:** Needs `<!DOCTYPE html>`, `viewport` meta, `table` wrapper, `48px` tall button, and `word-break:break-all;user-select:all` on the monospace key.
- **Privacy / Legal / Compliance & Deliverability:**
  - `htmlBody` omits `SWEEPR VPN (UK Sole Trader)` (`#220`).
  - `L9377` falls back to `onboarding@resend.dev` and omits `reply_to: 'support@sweeprvpn.com'`; SMTPS (`L9402`) also lacks `Reply-To`.
  - Add brief security note: `"Requested via sweeprvpn.com. If you didn't request this key resend, you can safely ignore this email."`

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subject Line (`server.mjs:9357`)
- **Before (`L9357`):** `Your SWEEPR VPN Pro License Key`
- **Round 1 (Draft):** `Your SWEEPR VPN Pro License Key & Device Setup Links`
- **Round 2 (Critique — Pillar A & B1–B10):** Accurate and direct; tells the user both the key and download/portal links are inside. Keep concise so mobile inbox doesn't truncate.
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):** `Your SWEEPR VPN Pro License Key & Setup Links` (47 chars — fits mobile subject lines without truncation, sets clear expectation).

### Item 2: Body Copy, Actions & Sign-Off (`server.mjs:9358-9367`)
- **Before (`L9358` & `L9359-9367`):**
  - `textBody` (`L9358`): `Hi ${localAcc.name || 'there'},\n\nHere is your active SWEEPR VPN Pro subscription license key (up to 3 devices — desktop or mobile):\n\nFull Product License Key: ${licenseKey}\nRegistered Email: ${email}\n\nPaste ${licenseKey} into the license key field inside SWEEPR VPN to unlock all 8 global locations and Smart-TV shields.\n\nBest regards,\nSWEEPR VPN Support (UK Sole Trader)`
  - `htmlBody` (`L9359-9367`): `<h2 ...>Your SWEEPR VPN Pro License Key</h2>` + `<p ...>Hi ${escapeHtml(localAcc.name || 'there')}, here is your active SWEEPR VPN Pro subscription key (up to 3 devices &mdash; desktop or mobile):</p>` + dashed box + `<p ...>Copy <strong>${escapeHtml(licenseKey)}</strong> and paste it into the license key box in SWEEPR VPN to unlock protection immediately.</p>`
- **Round 1 (Draft):** Unify HTML & plain text using the shared email-safe `<table>` wrapper. Include License Key + Registered Email, `Download SWEEPR VPN` button (`/download`), `Manage Devices / QR & Router .conf` link (`/dashboard`), `"Using all 3 slots? Revoke an old device in your Portal"` microcopy, iOS pre-launch clarification, and `SWEEPR VPN (UK Sole Trader)` sign-off.
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **B10**: Remove duplicate `licenseKey` repetition in `L9366`.
  - Check **Pillar A / Truth**: Ensure `3 simultaneous devices + unlimited WireGuard router peers` and iOS pre-launch (`QR / .mobileconfig`) match `protected-registry.json`.
  - Check **B7 / Error Prevention**: Add 1-line `"If you didn't request this email, your account remains secure and no action is needed."`
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Hi ${localAcc.name || 'there'},

    Here is your active SWEEPR VPN Pro license key (covers 3 simultaneous devices + unlimited devices behind a WireGuard router):

    LICENSE KEY: ${licenseKey}
    REGISTERED EMAIL: ${email}

    Next steps:
    • Paste this key inside the SWEEPR VPN app to unlock all 8 10Gbps WireGuard locations and Smart-TV ACR DNS protection.
    • Need the installer? Download Windows (~723 KB), macOS, or Android: https://sweeprvpn.com/download
    • Setting up iPhone/iPad (pre-launch App Store: uses WireGuard QR or Safari .mobileconfig), a router .conf, or freeing a device slot? Open your Portal: https://sweeprvpn.com/dashboard

    Didn't request this resend? Your key wasn't changed—you can safely ignore this email.
    Need help? Reply or visit https://sweeprvpn.com/support (support@sweeprvpn.com).

    — SWEEPR VPN Support (UK Sole Trader)
    ```
  - **Final Iterated Rewrite (HTML Spec):** Shared `<!DOCTYPE html>` `560px` table shell (`viewport` + `color-scheme: light dark`), preheader (`License key: ${licenseKey} — plus download & device portal links.`), solid `#a7f3d0` key box with `user-select:all` + Registered Email, primary `48px` button (`Download SWEEPR VPN → https://sweeprvpn.com/download`), secondary button/link (`Manage 3 Device Slots & QR/Router .conf → https://sweeprvpn.com/dashboard`), iOS pre-launch & security note, and `SWEEPR VPN Support (UK Sole Trader)` footer.

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — Enforces `SWEEPR VPN (UK Sole Trader)` entity sign-off in `htmlBody`, preserves `3 simultaneous devices + unlimited router .conf`, and clarifies iOS pre-launch QR/`.mobileconfig` instead of implying native iOS App Store availability.
- `[TRIBUNAL_CANDIDATE: crm_id:240]` — Routes Android/Windows users to `/download` (Google Play `com.sweepr.vpn` + Microsoft Store `XPFPBXXLLG7604`).

---

## 9. Actionable Fixes
1. **`[P1]` Upgrade `htmlBody` to shared email-safe `<table>` wrapper & sync HTML/Text parity (`Effort: Med` | `Impact: High`):**
   - **Location:** `website/server.mjs:9357-9367`.
   - **Fix:** Add `<!DOCTYPE html>`, `viewport` meta, `color-scheme` meta, `560px` `<table>` wrapper, `Registered Email`, primary `/download` button (`min-height:48px`), `/dashboard` device-slot/QR/router link, iOS pre-launch note, security disclaimer, `/support`, and `SWEEPR VPN Support (UK Sole Trader)`.
2. **`[P1]` Replace `onboarding@resend.dev` fallback & add `reply_to` (`Effort: Low` | `Impact: Med`):**
   - **Location:** `website/server.mjs:9377` and `9402`.
   - **Fix:** Use verified `support@sweeprvpn.com` sender and explicit `Reply-To: support@sweeprvpn.com`.
3. **`[P2]` Extract shared `renderSweeprEmailShell()` helper (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:2150` & `9359` (and `2315`).
   - **Fix:** Centralize `<!DOCTYPE html>` email shell and footer once so `welcome-license`, `resend-license-key`, and all transactional emails stay consistent and Outlook/dark-mode safe.
