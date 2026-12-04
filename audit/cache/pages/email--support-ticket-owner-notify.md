# Audit: `email--support-ticket-owner-notify` (`email:support-ticket-owner-notify`)

## 1. Header Metadata
- **Slug:** `email--support-ticket-owner-notify`
- **URL Route:** `email:support-ticket-owner-notify`
- **File Path:** `website/server.mjs:2241-2245` (full function `website/server.mjs:2241-2313`, caller `/api/support-ticket` at `7261-7301`)
- **Category:** `email-template` (`email-template-text`)
- **Overall Grade:** **C-** (Functional Internal Owner Alert, but Personal Gmail Hardcode + Dropped Diagnostics Context)
- **Pillar Grades:** A: **C** | B: **C** | C: **C** | D: **C** | E: **D**
- **Viewport Status (`email_template_parity` / M2):** Plain-text ONLY (internal owner alert). M2 `email_template_parity` noted `Pass (Internal)` for basic routing, **while explicitly flagging** hardcoded personal founder Gmail fallback (`<personal-gmail-fallback>@gmail.com`) at `server.mjs:2242` and `2263` (plus `L872`). Source inspection also verified that `/api/support-ticket` (`7286-7288`) captures `category`, `priority`, `appVersion` (defaulting to stale `'2.5.0'`), `deviceId`, and `diagnostics`, yet **drops all five** when calling `sendSupportTicketOwnerEmail` at `7295` and `7298`!

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - `L2243-2244`: `"[SWEEPR VPN Support] ${subject} (from ${fromEmail})"` + `"New support message received via SWEEPR VPN (${platform}):\n\nFrom: ${fromEmail}\nProject: SWEEPR VPN (vpn)\nSubject: ${subject}\nTicket ID: ${ticketId}\n\nMessage:\n${message}\n"` — internal operational template; cleanly identifies `SWEEPR VPN (vpn)`, sets `reply_to: fromEmail` (`2254`, `2274`), and has zero AI copy tells.
- **Proof of Work Gaps (Internal Ops Triage):**
  - When CRM (`crm.createSupportTicket` at `7291`) fails or is offline, this fallback email is the **sole record** reaching the owner. Yet it omits:
    - Customer account lookup (`accountsByEmail.get(fromEmail)`: active `plan`, `status`, `stripe_customer_id`, `devices.length`, `payment_grace_until`, `createdAt`).
    - Diagnostic fields already parsed in `/api/support-ticket` (`7283-7288`): `category`, `priority`, `appVersion`, `deviceId`, and `diagnostics`!
    - UTC timestamp (`new Date().toISOString()`).
- **Mechanism Over Adjectives:**
  - Appropriately factual internal notification, though missing technical diagnostics prevents fast first-reply resolution.
- **AI Clichés Detected:**
  - None.
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **Personal Founder Gmail Hardcoded in Source (`L2242`, `L2263`, plus `L872` vs `#220`/`#240`):**
    - `L2242`: `const notifyTo = (process.env.SUPPORT_NOTIFY_EMAIL || process.env.SMTP_GMAIL_USER || '').trim().replace(/^["']|["']$/g, '') || '<personal-gmail-fallback>@gmail.com';`
    - `L2263`: `decryptServerVault(ENCRYPTED_SMTP_USER) || '<personal-gmail-fallback>@gmail.com';`
    - Directly embeds a personal Gmail address containing the founder's personal name in public/repo server code (`protected-registry.json:2307` founder-name/email hygiene, `#220`/`#240` entity canonicalization to `SWEEPR VPN (UK Sole Trader)` / `support@sweeprvpn.com`).
  - **Dropped Diagnostic Payload (`L7283-7298` vs `L2241-2244`):**
    `/api/support-ticket` (`7283-7288`) constructs `category`, `priority`, `appVersion` (`7286` defaults to stale `'2.5.0'` instead of `'2.6.0'`), `deviceId`, and `diagnostics`, sends them to `crm.createSupportTicket(payload)` (`7291`), then calls `sendSupportTicketOwnerEmail({ fromEmail: email, subject, message, platform: os, ticketId: 'VPN-' + Date.now() })` at `7295` and `7298` — discarding `name`, `category`, `priority`, `appVersion`, `deviceId`, and `diagnostics`!
  - **Unescaped Header Injection / Format Risk (`L2243`, `L2274`):**
    If `subject` (`7272`) ever contains `\r` or `\n` (from client input), `L2243` / `L2275` base64-encodes `emailSubject` safely (`=?UTF-8?B?...`), which protects `Subject:`, and `fromEmail` is validated via `isValidEmail` (`7274`). Still, stripping `[\r\n]` from `subject` and `fromEmail` explicitly is good defensive hygiene.
  - **Unbranded Resend `From` Fallback (`L2252`):** Falls back to `'SWEEPR VPN <onboarding@resend.dev>'`.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Email-Specific Evidence (`website/server.mjs:2241-2313`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Needs Work** | Subject (`2243`) front-loads `[SWEEPR VPN Support]`, which is good for inbox rules, but body (`2244`) doesn't front-load `Customer Plan / Status` or `Ticket ID` / `Priority` before the message. |
| **B2. Scannability** | **Pass** | Clean key-value header lines (`From`, `Project`, `Subject`, `Ticket ID`) separated from `Message:` (`2244`). |
| **B3. Plain Everyday Language** | **Pass** | Clear operational labels (`From`, `Ticket ID`, `Platform`). |
| **B4. Action-Oriented Labels** | **Needs Work** | Sets `Reply-To: <fromEmail>` (`2254, 2274`), which is great for 1-click mail-client reply, though adding a quick `Account Lookup` / `Stripe Customer ID` line helps triage immediately. |
| **B5. User Outcomes Over Features** | **Needs Work** | Internal alert omits whether the sender is a paying subscriber, lead, or in `7-day grace`, preventing instant priority triage. |
| **B6. Progressive Disclosure** | **Needs Work** | Diagnostics JSON (`7288`) isn't included at the bottom of the email at all (`7295, 7298`). |
| **B7. Helpful Microcopy at Friction Points** | **Needs Work** | Doesn't tell the owner whether `crm.createSupportTicket` failed (fallback alert) or if the CRM already logged the ticket, and omits UTC timestamp. |
| **B8. Consistent Voice / Context-Adapted Tone** | **Pass** | Concise internal engineering-desk format. |
| **B9. Conversational "You/Your" Framing** | **Pass** | Appropriately third-person/structured for an internal operator alert. |
| **B10. Eliminate Redundancy** | **Needs Work** | `Project: SWEEPR VPN (vpn)` (`2244`) repeats `[SWEEPR VPN Support]` (`2243`) and `via SWEEPR VPN (${platform})` (`2244`) within 3 lines. |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Email Format & Signal-to-Noise:**
  - Plain-text internal alert is completely appropriate and fast to scan on mobile/desktop mail clients—no bloated HTML needed for an internal ops notification, **provided** the key-value header block includes account status, UTC timestamp, and diagnostics.
- **What to Delete / Cut:**
  - **P0 DELETE** hardcoded personal Gmail `'<personal-gmail-fallback>@gmail.com'` at `L2242` and `L2263` (and `L872`) — read strictly from `process.env.SUPPORT_NOTIFY_EMAIL` / encrypted vault or default to `support@sweeprvpn.com` (fail-safe logging if SMTP user unset).
  - **Cut** redundant `Project: SWEEPR VPN (vpn)` line (`L2244`) — already in subject `[SWEEPR VPN Support]` and intro line; replace that line with high-signal `Plan / Status` + `App Version / OS` + `Timestamp (UTC)`.

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Email-UX Rationale (`email--support-ticket-owner-notify`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Pass** | Clean plain-text key-value format is standard and legible for internal ops alerts. |
| 2 | Perception | **Common Region** | **Pass** | Metadata header lines are grouped cleanly above `Message:`. |
| 3 | Perception | **Proximity** | **Pass** | Metadata block and message body are separated by a blank line (`2244`). |
| 4 | Perception | **Prägnanz** | **Pass** | Minimal, scannable plain text. |
| 5 | Perception | **Similarity** | **Pass** | Consistent `Key: Value` syntax across all header lines. |
| 6 | Perception | **Uniform Connectedness** | **Pass** | Clean top-to-bottom metadata -> message flow. |
| 7 | Perception | **Von Restorff Effect** | **Needs Work** | Paid/grace customers and `priority: high` tickets don't stand out visually in subject (`2243`). |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Single operator action (`Reply` via `Reply-To: fromEmail`). |
| 9 | Memory/Decision | **Chunking** | **Needs Work** | Missing a `Diagnostics / Account Context` chunk below the message (`7286-7288` dropped). |
| 10 | Memory/Decision | **Cognitive Bias** | **Pass** | Neutral, objective triage facts. |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Without `Account Status / Plan / App Version / Diagnostics`, operator must manually look up the customer in CRM/Stripe before replying. |
| 12 | Memory/Decision | **Flow** | **Pass** | `reply_to: fromEmail` (`2254, 2274`) lets owner hit Reply directly in their email client. |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Pass** | Fast triage -> reply workflow. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | Single reply path. |
| 15 | Memory/Decision | **Mental Model** | **Pass** | Standard helpdesk ticket notification format. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | 5–7 concise metadata fields fit cleanly. |
| 17 | Memory/Decision | **Peak-End Rule** | **Pass** | Ends cleanly with user's full message. |
| 18 | Memory/Decision | **Selective Attention** | **Needs Work** | `Ticket ID` and `Platform` are present, but `Customer Status` (`ACTIVE ANNUAL` vs `FREE/LEAD`) isn't surfaced. |
| 19 | Memory/Decision | **Serial Position Effect** | **Pass** | `From` and `Subject` in subject line + top of email; `Message` at bottom. |
| 20 | Memory/Decision | **Working Memory** | **Needs Work** | Having to open another tab to check `accountsByEmail.get(email)` and `diagnostics` strains working memory. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Pass** | `[SWEEPR VPN Support]` + `Ticket ID` tracks open ticket clearly. |
| 22 | System | **Doherty Threshold** | **Pass** | Sent immediately on `/api/support-ticket` fallback (`7295, 7298`). |
| 23 | System | **Fitts's Law** | **Pass** | Standard email-client Reply action works via `Reply-To`. |
| 24 | System | **Jakob's Law** | **Pass** | Matches familiar Zendesk/Freshdesk plain-text ticket forwarding conventions. |
| 25 | System | **Occam's Razor** | **Needs Work** | Currently *over-cut* — dropped `category`, `priority`, `appVersion`, `deviceId`, `diagnostics` from `7295/7298`. |
| 26 | System | **Paradox of the Active User** | **Pass** | Owner reads message and replies immediately. |
| 27 | System | **Pareto Principle** | **Needs Work** | 80% of desktop support tickets (`WireGuard handshake`, `SmartScreen`, `refund`) require `appVersion` + `plan` + `diagnostics` to answer in 1 reply! |
| 28 | System | **Parkinson's Law** | **Pass** | Short alert, quick triage. |
| 29 | System | **Postel's Law** | **Needs Work** | Should sanitize `\r\n` in `subject`/`fromEmail` and fail closed or default to `support@sweeprvpn.com` instead of hardcoding a personal Gmail (`2242, 2263`). |
| 30 | System | **Tesler's Law** | **Needs Work** | Server already has `accountsByEmail` and `payload.diagnostics` in memory — passing them into the email eliminates manual lookup! |
| 31 | Interaction | **Information Scent** | **Pass** | Subject `[SWEEPR VPN Support] ${subject} (from ${fromEmail})` gives 100% clarity in inbox list. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Doesn't note `"CRM Offline Fallback"` vs normal forward, nor UTC timestamp, nor `appVersion` (`7286` still defaults to `'2.5.0'`!). |
| 33 | Interaction | **Error Prevention** | **Needs Work** | Hardcoding `<personal-gmail-fallback>@gmail.com` (`2242, 2263`) risks personal PII exposure in source code and breaks if inbox changes; missing `From` domain fallback (`2252` uses `onboarding@resend.dev`). |
| 34 | Interaction | **Fogg Behavior Model** | **Pass** | Clear prompt and immediate Reply-To trigger. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Lifecycle Alignment:** Cross-cutting **Support Handoff** across all 6 stages (pre-sales `/support` form + in-app desktop diagnostics submission via `/api/vpn/support`).
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** First-contact resolution speed doubles when the owner alert includes `appVersion`, `os`, `deviceId`, `diagnostics`, and `accountsByEmail` plan/grace status right in the email body!
  2. **Self-Serve to Support Handoffs:** Bridges `/support` (`support.html`) and in-app support tickets (`platform = 'desktop'`) to the operator. Fixing `7295, 7298` to forward `category`, `priority`, `appVersion` (updating `7286` default `'2.5.0'` -> `'2.6.0'`), `deviceId`, and `diagnostics` closes the context loss completely.
  3. **Lifecycle Messaging Alignment:** Must remove hardcoded personal founder Gmail (`2242, 2263, 872`) per `#220`/`#240` entity/founder-name hygiene (`protected-registry.json:2307`).
  4. **Involuntary Churn Prevention:** Surfacing `payment_grace_until` and `status` in the alert lets the operator immediately spot paying/grace customers needing priority help.
- **Privacy / Legal / Compliance & Deliverability:**
  - Internal operational alert (no unsubscribe needed).
  - **Privacy Hygiene Fix (`L2242, L2263`):** Remove personal Gmail address from `server.mjs`; use `process.env.SUPPORT_NOTIFY_EMAIL || 'support@sweeprvpn.com'` and `decryptServerVault(ENCRYPTED_SMTP_USER)` only.
  - Also note `support.html:228` discards `data.ticket_id` returned by `server.mjs:7296` (`VPN-${Date.now()}`) — both sides should align so customer and owner reference the same Ticket ID!

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Subject & Internal Notification Body (`server.mjs:2243-2244`)
- **Before (`L2243-2244`):**
  - `emailSubject` (`L2243`): `` `[SWEEPR VPN Support] ${subject} (from ${fromEmail})` ``
  - `textBody` (`L2244`): `` `New support message received via SWEEPR VPN (${platform}):\n\nFrom: ${fromEmail}\nProject: SWEEPR VPN (vpn)\nSubject: ${subject}\nTicket ID: ${ticketId}\n\nMessage:\n${message}\n` ``
- **Round 1 (Draft):** Add `category`, `priority`, `appVersion`, `deviceId`, `diagnostics`, `accountSummary` (from `accountsByEmail.get(fromEmail)`), and `sentAt` (`new Date().toISOString()`) to `sendSupportTicketOwnerEmail`, and include `[${priority.toUpperCase()} / ${category}]` in the subject if non-default.
- **Round 2 (Critique — Pillar A & B1–B10):**
  - Check **B2 / Scannability**: Keep key metadata cleanly grouped at top (`Ticket ID`, `From`, `Account`, `Platform / App`, `Received UTC`), customer message in the middle, and `Diagnostics` JSON truncated/pretty-printed at the bottom (`max 2000 chars`) so it doesn't push the customer's question off mobile screens.
  - Check **Pillar A / Hygiene**: Remove personal Gmail fallback (`2242, 2263`).
- **Round 3 (Final Refinement & Critic A-Grade Sign-Off):**
  - **Final Iterated Rewrite (Subject):**
    `` `[SWEEPR VPN Support${priority && priority !== 'normal' ? ' · ' + priority.toUpperCase() : ''}] ${cleanSubject} (${fromEmail})` ``
  - **Final Iterated Rewrite (Plain-Text Body):**
    ```text
    Ticket ID: ${ticketId}
    From: ${customerName ? `${customerName} <${fromEmail}>` : fromEmail}
    Account: ${accountSummary}
    Source: ${platform}${appVersion ? ` (v${appVersion})` : ''}${deviceId ? ` · Device ${deviceId}` : ''}
    Category / Priority: ${category || 'general'} / ${priority || 'normal'}
    Received (UTC): ${new Date().toISOString()}
    CRM Sync: ${crmFallbackNote}

    Message:
    ${message}
    ${diagnosticsBlock}
    ```
    *(where `accountSummary` = `${acc.plan.toUpperCase()} (${acc.status}), ${acc.devices?.length || 0}/3 devices${acc.payment_grace_until > Date.now() ? ', GRACE ACTIVE' : ''}` or `'No matching local account'`)*

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: crm_id:220]` — **P0 Hygiene Flag:** Hardcoded personal Gmail `'<personal-gmail-fallback>@gmail.com'` at `server.mjs:2242`, `2263`, and `872` conflicts with canonical founder-name/email privacy hygiene (`protected-registry.json:2307, 2310` & `#220`/`#240` `SWEEPR VPN (UK Sole Trader)`).

---

## 9. Actionable Fixes
1. **`[P0]` Remove hardcoded personal Gmail fallback in `server.mjs` (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:2242`, `2263`, and `872`.
   - **Fix:** Replace `|| '<personal-gmail-fallback>@gmail.com'` at `2242` with `|| 'support@sweeprvpn.com'`, remove `'<personal-gmail-fallback>@gmail.com'` fallback at `2263` (rely strictly on env/vault SMTP creds), and check `process.env.SUPPORT_NOTIFY_EMAIL` on `872`.
2. **`[P1]` Forward `name`, `category`, `priority`, `appVersion`, `deviceId`, `diagnostics`, UTC timestamp, and `accountsByEmail` lookup to `sendSupportTicketOwnerEmail` (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:2241-2244` and `7286, 7295, 7298`.
   - **Fix:** Update `7286` default `'2.5.0'` -> `'2.6.0'`, pass all captured fields at `7295` and `7298`, and render them cleanly in `2243-2244`.
3. **`[P2]` Replace `onboarding@resend.dev` fallback (`L2252`) & sanitize CRLF in subject (`L2243`) (`Effort: Low` | `Impact: Low`):**
   - **Location:** `website/server.mjs:2243, 2252`.
   - **Fix:** Default sender to `'SWEEPR VPN Support <support@sweeprvpn.com>'` and strip `[\r\n]` from `subject`.
