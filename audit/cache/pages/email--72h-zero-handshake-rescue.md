# Audit: `email--72h-zero-handshake-rescue` (`email:72h-zero-handshake-rescue`)

## 1. Header Metadata
- **Slug:** `email--72h-zero-handshake-rescue`
- **URL Route:** `email:72h-zero-handshake-rescue`
- **File Path:** `website/server.mjs:942-952` (sweep logic `website/server.mjs:938-953`, transport `sendTransactionalAccountEmail` at `2315-2387`)
- **Category:** `email-template` (`email-template-text`)
- **Overall Grade:** **F** (Direct Protected-Registry `#220`/`#240` Violation + Wrong Link + Missing Unsubscribe)
- **Pillar Grades:** A: **F** | B: **D** | C: **D** | D: **D** | E: **F**
- **Viewport Status (`email_template_parity` / M2):** Plain-text ONLY (`sendTransactionalAccountEmail` SMTPS path `2346-2359` ignores `htmlBody`). M2 `email_template_parity` explicitly marked this template **Fail**: subject line `server.mjs:944` claims `"1-Tap iOS / Android / Windows Setup"` while Apple App Store (`apps/mobile-ios`) is **PRE-LAUNCH / NOT YET LIVE** (`#220`/`#240`), violating `protected-registry.json:2334-2335`. Furthermore, `L948-949` tells users to `"download the Windows/macOS app"` while linking ONLY to `/dashboard` (not `/download`), and omits an unsubscribe link and `/support` fallback.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L944`: `"Your SWEEPR VPN Pro License Key & 1-Tap iOS / Android / Windows Setup"` — not only swaps easily with any consumer VPN, it **fabricates** a `"1-Tap iOS"` experience that does not exist yet!
  - `L947-949`: `"Your SWEEPR VPN Pro subscription includes 3 simultaneous device slots, but 0 devices are currently linked. Click below to open your Customer Portal and scan a 1-time QR code with your phone or download the Windows/macOS app:"` — generic portal reminder with a misleading destination URL.
- **Proof of Work Gaps:**
  - By Hour 72 (`ageHours >= 72`), a paying subscriber who still has `0` connected devices almost certainly hit a concrete friction point (e.g., iPhone App Store search came up empty, Windows SmartScreen warning, school/hotel firewall blocking UDP `51820`, or they forgot they subscribed). Repeating a generic `/dashboard` link without troubleshooting paths, `/download`, `support@sweeprvpn.com`, or the 14-day refund safety net does nothing to solve why they stalled at 24h.
- **Mechanism Over Adjectives:**
  - `"1-Tap iOS / Android / Windows Setup"` (`944`) is marketing hype that directly contradicts the actual mechanism on iOS (`Safari Web App + .mobileconfig` or scanning a WireGuard QR code inside the third-party WireGuard iOS client).
- **AI Clichés Detected:**
  - `"1-Tap"` (`944`) — classic commodity VPN cliché; factually false on iOS and requires manual key paste or OTP login even on desktop.
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **CRITICAL `#220`/`#240` Violation (`L944` vs `protected-registry.json:2334-2335`):** Subject explicitly advertises `"1-Tap iOS / Android / Windows Setup"`, while `protected-registry.json:2334-2335` mandates that `apps/mobile-ios` (`com.sweepr.vpn`) MUST remain explicitly marked **PRE-LAUNCH / NOT YET LIVE** across all public/marketing surfaces!
  - **Destination URL Mismatch (`L948-949`):** Copy explicitly instructs users `"or download the Windows/macOS app:"` directly above `https://sweeprvpn.com/dashboard` — omitting `https://sweeprvpn.com/download` (even though `/dashboard` is a subscription/QR portal, not the installer download page!).
  - **Missing Unsubscribe Link (`L945-950` vs `L873`, `L8380`):** Second automated behavioral email (`72h` after `24h`) with zero `/api/lead/unsubscribe` opt-out link.
  - **Missing Support & 14-Day Refund Safety Net (`L945-950`):** At 72h post-purchase, users are still inside the 14-day money-back window (`refund.html`). Not offering `support@sweeprvpn.com` / `/support` or mentioning the 14-day guarantee increases chargeback/silent-churn risk.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:938-953`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Needs Work** | Opens with `0 devices are currently linked` (`947`), which is clear, then buries the `License Key` at the bottom (`950`) below the URL. |
| **B2. Scannability** | **Needs Work** | Single plain-text block; mixes phone QR and Windows/macOS app download into one sentence pointing to one URL (`/dashboard`). |
| **B3. Plain Everyday Language** | **Pass** | Plain, direct phrasing (`"3 simultaneous device slots, but 0 devices are currently linked"`). |
| **B4. Action-Oriented Labels** | **Fail** | Plain-text bare URL (`949`) with no button and no distinct labels for `/download` vs `/dashboard` vs `/support`. |
| **B5. User Outcomes Over Features** | **Needs Work** | Focuses on `"3 simultaneous device slots"` rather than helping the user fix whatever blocked them at Hour 24 (blocked Wi-Fi port, iOS setup, or Windows install). |
| **B6. Progressive Disclosure** | **Fail** | Repeats the same basic pitch as the 24h email (`922-934`) with *less* detail (`no router .conf`, `no support line`) instead of escalating help (`UDP 443`, `iOS QR`, `14-day guarantee`). |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero troubleshooting microcopy (UDP 443 firewall bypass, iOS App Store pre-launch note, `/login` 6-digit OTP requirement, `support@sweeprvpn.com`, 14-day refund policy). |
| **B8. Consistent Voice / Context-Adapted Tone** | **Needs Work** | Ends abruptly after `Your License Key:` (`950`) without offering help (`"Reply or contact support@sweeprvpn.com"`). |
| **B9. Conversational "You/Your" Framing** | **Pass** | Consistent `"you/your"` framing (`947-950`). |
| **B10. Eliminate Redundancy** | **Needs Work** | Redundant to `email--24h-zero-handshake-rescue` unless it adds real 72h troubleshooting + refund/support reassurance (`944` `"1-Tap iOS"` is also false). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email HTML & Rendering Craft:**
  - Plain-text ONLY (`2346-2359` SMTPS ignores `htmlBody`). Lacks `<!DOCTYPE html>`, `viewport` meta, `color-scheme: light dark`, `<table>` card layout, and `>=48px` CTA buttons.
  - Because `Your License Key: ${acc.licenseKey}` sits directly above `— SWEEPR VPN Support (UK Sole Trader)` (`950`) with zero blank line, some mobile clients visually weld the sign-off onto the key line.
- **What to Delete / Cut:**
  - **P0 DELETE** `"1-Tap iOS / Android / Windows Setup"` from `L944` immediately — violates `#220`/`#240` iOS pre-launch rule.
  - **Cut** the false pairing of `"download the Windows/macOS app"` directly with `https://sweeprvpn.com/dashboard` (`L948-949`) — split cleanly into `/download` (for Windows/macOS/Android installers) and `/dashboard` (for WireGuard QR / iOS `.mobileconfig` / router `.conf`).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--72h-zero-handshake-rescue`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Fail** | Raw plain-text dump with fused key/signature line (`950`) feels rushed and unpolished. |
| 2 | Perception | **Common Region** | **Fail** | No visual separation between diagnostic message, action buttons, and license key. |
| 3 | Perception | **Proximity** | **Fail** | `Your License Key: ...` (`950`) touches `— SWEEPR VPN Support` with no blank line separator; `"download the Windows/macOS app"` (`948`) sits directly over `/dashboard` (`949`). |
| 4 | Perception | **Prägnanz** | **Pass** | Short plain-text layout. |
| 5 | Perception | **Similarity** | **Needs Work** | Plain-text format diverges from multipart HTML `welcome-license`, and uses completely different wording than `24h` rescue. |
| 6 | Perception | **Uniform Connectedness** | **Needs Work** | No clean flow connecting platform choice -> `/download` or `/dashboard`. |
| 7 | Perception | **Von Restorff Effect** | **Fail** | License key and primary CTA have zero visual contrast in plain text. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Minimal choices (though missing `/download` & `/support`). |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Needs 3 distinct chunks: (1) Install/QR links, (2) Key + 72h unblock tip (`UDP 443`), (3) Support + Refund + Unsubscribe. |
| 10 | Memory/Decision | **Cognitive Bias** | **Fail** | False `"1-Tap iOS"` expectation (`944`) creates immediate disappointment/distrust when iOS users find no App Store app! |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Sending a desktop user to `/dashboard` to `"download the Windows/macOS app"` forces them through `/login` OTP and then hunting for `/download`. |
| 12 | Memory/Decision | **Flow** | **Fail** | Breaks desktop/macOS flow (`wrong link /dashboard instead of /download`) AND breaks iOS flow (`promises 1-Tap iOS` with no explanation of WireGuard QR / `.mobileconfig`). |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Shows `0 / 3 devices linked` as an unfinished step. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Simple single-action layout (needs 2 distinct platform actions). |
| 15 | Memory/Decision | **Mental Model** | **Fail** | Directly violates user mental model on iOS (`"1-Tap iOS"` vs pre-launch App Store) and desktop (`/dashboard` vs `/download`). |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Few items to process. |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | Ends bluntly with key glued to signature (`950`), zero support link, and zero 14-day refund reassurance at Hour 72. |
| 18 | Memory/Decision | **Selective Attention** | **Needs Work** | Key buried at the bottom below the URL (`950`). |
| 19 | Memory/Decision | **Serial Position Effect** | **Fail** | Worst-case end position: omits support & unsubscribe, and glues signature onto key. |
| 20 | Memory/Decision | **Working Memory** | **Pass** | Repeats `acc.licenseKey` inline so user doesn't have to look it up. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | `0 devices are currently linked` highlights open loop cleanly. |
| 22 | System | **Doherty Threshold** | **Pass** | Fires automatically at `>=72h`. |
| 23 | System | **Fitts's Law** | **Fail** | Plain-text raw URL instead of `>=48px` HTML CTA buttons. |
| 24 | System | **Jakob's Law** | **Fail** | Users expect a 72h check-in email to offer troubleshooting help (`support@sweeprvpn.com`) and an unsubscribe link. |
| 25 | System | **Occam's Razor** | **Needs Work** | Too sparse — cut the helpful links (`/download`, `/support`, `unsubscribe`) that a 72h stalled user actually needs. |
| 26 | System | **Paradox of the Active User** | **Fail** | Active users click the link expecting a Windows/macOS download (`948`), hit `/login` -> `/dashboard` instead, and drop off. |
| 27 | System | **Pareto Principle** | **Fail** | Fails to address the top 2 causes of 72h zero-handshake (iOS App Store confusion + blocked UDP `51820`/SmartScreen). |
| 28 | System | **Parkinson's Law** | **Pass** | Short email. |
| 29 | System | **Postel's Law** | **Fail** | No null-guard on `acc.licenseKey`; no unsubscribe link (`873`). |
| 30 | System | **Tesler's Law** | **Fail** | Leaves users to figure out why `"1-Tap iOS"` isn't on the App Store and where Windows/macOS installers actually live. |
| 31 | Interaction | **Information Scent** | **Fail** | Subject (`1-Tap iOS`) and body (`download Windows/macOS app -> /dashboard`) both give misleading scent. |
| 32 | Interaction | **Visibility of System Status** | **Pass** | Clearly states `0 devices are currently linked` out of `3 simultaneous device slots`. |
| 33 | Interaction | **Error Prevention** | **Fail** | Actively induces user error (`searching Apple App Store for "1-Tap iOS"`, going to `/dashboard` for `.exe`/`.dmg`), plus missing unsubscribe link (`873`) and `reply_to` (`2327`). |
| 34 | Interaction | **Fogg Behavior Model** | **Fail** | By 72h, motivation is dropping; sending misleading `"1-Tap iOS"` / wrong `/dashboard` link lowers ability and triggers abandonment. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** **Stage 3 — Onboarding & Activation** (Final 72h Zero-Handshake Rescue before refund window or silent churn).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Splitting `/download` (Windows/macOS/Android) and `/dashboard` (QR / iOS `.mobileconfig` / router `.conf`) + surfacing `acc.licenseKey` near the top immediately fixes the broken activation path.
  2. **Self-Serve to Support Handoffs:** At 72h with zero handshakes, the email MUST offer direct human rescue (`support@sweeprvpn.com` / `https://sweeprvpn.com/support`) AND explicit self-serve unblock tips (UDP `443` for restricted networks, SmartScreen/SHA-256 verification on `/download`, iOS WireGuard QR instructions).
  3. **Lifecycle Messaging Alignment:** **CRITICAL FIX** required for `#220` & `#240` (`protected-registry.json:2334-2335`): purge `"1-Tap iOS"` from `L944` immediately. Also align `24h` (`922`) and `72h` (`942`) so `72h` escalates value (troubleshooting + 14-day money-back reassurance) instead of repeating a thinner version of `24h`.
  4. **Involuntary Churn Prevention:** Preventing Day-3 silent abandonment stops Week-2 refund requests and Month-2 cancellations.
- **`390px` Mobile Rendering:** Needs `multipart/alternative` HTML in `sendTransactionalAccountEmail` (`2346-2359`) with `48px` buttons and clean key copy block.
- **Privacy / Legal / Compliance & Deliverability:**
  - **Missing Unsubscribe Link (`L945-950`):** Automated drip (`873`) omits HMAC `/api/lead/unsubscribe`.
  - **False Representation Risk (`L944`):** Advertising `"1-Tap iOS"` in post-purchase emails while native iOS is pre-launch creates UK Consumer Rights / App Store compliance risk (`#220`/`#240`).
  - Fix `onboarding@resend.dev` fallback (`2327`) and add `reply_to: 'support@sweeprvpn.com'`.

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subject Line (`server.mjs:944`)
- **Before (`L944`):** `Your SWEEPR VPN Pro License Key & 1-Tap iOS / Android / Windows Setup`
- **Round 1 (Draft):** `Still haven't connected? Your SWEEPR VPN Setup Links + Support`
- **Round 2 (Critique — Pillar A & B1–B10):** Purges `"1-Tap iOS"` (`#220/#240` fix), shifts to helpful 72h check-in tone, and highlights both setup links and human engineering help. Make sure `License Key` stays in the subject or preheader for easy inbox search.
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):** `Your SWEEPR VPN Pro Key + Quick Setup & Engineering Help` — Zero iOS pre-launch violation, searchable, and escalates from `24h` by offering direct engineering help.

### Item 2: Body Copy, Corrected Links, Troubleshooting & Unsubscribe (`server.mjs:945-950`)
- **Before (`L945-950`):**
  `Hi ${acc.name || 'there'},\n\nYour SWEEPR VPN Pro subscription includes 3 simultaneous device slots, but 0 devices are currently linked.\n\nClick below to open your Customer Portal and scan a 1-time QR code with your phone or download the Windows/macOS app:\nhttps://sweeprvpn.com/dashboard\n\nYour License Key: ${acc.licenseKey}\n— SWEEPR VPN Support (UK Sole Trader)`
- **Round 1 (Draft):** Keep the clear `"0 of 3 devices linked"` status, place `License Key` near the top (`acc.licenseKey || 'View in Portal'`), link `/download` for Windows/macOS/Android, link `/dashboard` for iPhone/iPad (explicitly noting native iOS App Store is pre-launch -> WireGuard QR or Safari `.mobileconfig`) & router `.conf`, add 2 quick troubleshooting bullets (`UDP 443` + `14-day refund / support@sweeprvpn.com`), and add HMAC `unsubUrl`.
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **Pillar A / Truth**: Zero `"1-Tap iOS"` claims; clarify `3 simultaneous device seats + unlimited router peers`.
  - Check **B7 / Risk Reversal**: Reminding a stuck 72h user that they can reply for 1-on-1 setup help OR get a full 14-day refund builds immense trust and prevents chargebacks.
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Hi ${acc.name || 'there'},

    Your SWEEPR VPN Pro account is active (3 simultaneous device slots + unlimited router peers), with 0 devices connected yet.

    LICENSE KEY: ${acc.licenseKey || 'Sign in to view in your Portal'}

    Pick your device below:
    • Windows (~723 KB), macOS & Google Play Android:
      Download the app and paste your key: https://sweeprvpn.com/download
    • iPhone / iPad (native iOS App Store app is pre-launch):
      Sign in with your 6-digit email code to scan a 1-time WireGuard QR code or install our Safari .mobileconfig: https://sweeprvpn.com/dashboard
    • Routers & NAS (GL.iNet, OpenWrt, UniFi):
      Export your .conf in /dashboard or follow setup guides: https://sweeprvpn.com/setup

    Hit a snag?
    • Strict Wi-Fi blocking connections? Switch WireGuard to UDP 443 inside settings.
    • Want 1-on-1 setup help—or a full refund under our 14-day guarantee? Reply to this email or visit https://sweeprvpn.com/support (support@sweeprvpn.com).

    — SWEEPR VPN Support (UK Sole Trader)
    Stop receiving setup reminders: ${unsubUrl}
    ```
  - **Final Iterated Rewrite (HTML Spec):** `<!DOCTYPE html>` `560px` `<table>` card (`viewport` + `color-scheme: light dark`), license key block (`user-select:all`), primary `48px` button (`Download App (Win / Mac / Android)` -> `/download`), secondary `48px` button (`Get WireGuard QR & .conf (Portal)` -> `/dashboard`), concise iOS pre-launch & UDP `443` callout, `/support` + 14-day guarantee link, `SWEEPR VPN Support (UK Sole Trader)`, and HMAC `Unsubscribe` footer.

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — **MANDATORY P0 PURGE:** `server.mjs:944` (`"1-Tap iOS / Android / Windows Setup"`) directly violates the `apps/mobile-ios` pre-launch rule (`protected-registry.json:2334-2335`); must also preserve `SWEEPR VPN (UK Sole Trader)`.
- `[TRIBUNAL_CANDIDATE: crm_id:240]` — Syncs messaging with live Google Play (`com.sweepr.vpn`), live Microsoft Store (`XPFPBXXLLG7604`), and pre-launch Apple App Store truth.

---

## 9. Actionable Fixes
1. **`[P0]` Purge `"1-Tap iOS"` from Subject `L944`, add `/download` URL, add iOS pre-launch clarification, add `/support` + 14-day guarantee + HMAC unsubscribe link (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:938-953`.
   - **Fix:** Replace `L944` & `L945-950` with the Phase 3B rewrite and compute `unsubUrl` via `signLeadActionHmac('unsubscribe', email)`.
2. **`[P1]` Upgrade `sendTransactionalAccountEmail` to emit `multipart/alternative` HTML + `reply_to: 'support@sweeprvpn.com'` (`Effort: Med` | `Impact: High`):**
   - **Location:** `website/server.mjs:2315-2387` and `942-952`.
   - **Fix:** Ensure `72h` rescue delivers accessible `48px` mobile buttons and working support replies.
