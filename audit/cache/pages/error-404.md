# Audit: `error-404` (`/* (unmatched 404)`)

## 1. Header Metadata
- **Slug:** `error-404`
- **URL Route:** `/* (unmatched 404)` (also triggers on blocked dotfiles/extensions, missing `.exe`, missing static files, and `fs.readFile` errors)
- **File Path:** `website/server.mjs:9638-9640, 9646-9648, 9672-9674, 9856-9858` (plus API fallback `website/server.mjs:9598-9606` returning `405`)
- **Category:** `error-page`
- **Overall Grade:** **F**
- **Pillar Grades:** A: **F** | B: **F** | C: **F** | D: **F** | E: **F**
- **Viewport Status (`1440 / 768 / 390` — M2 Live Chrome 158 CDP):**
  - **`1440×900` (Desktop):** `404`, `vw: 1440×900`, `scrollWidth: 1440`, `h1: 32px`, `body: 16px` (unstyled browser-default Times New Roman, zero CSS, zero brand).
  - **`768×1024` (Tablet):** `404`, `vw: 768×1024`, `scrollWidth: 768` (unstyled browser-default rendering).
  - **`390×844` (Mobile — CRITICAL VIEWPORT FALLBACK):** `404`, **Chrome falls back to a `980×2121px` desktop layout viewport (`vw: 980, scrollWidth: 980, overflowPx: 0`)** because the response is a bare HTML fragment `'<h1>404 - Page Not Found</h1><p><a href="/">Return to SWEEPR VPN Home</a></p>'` lacking `<!DOCTYPE html>`, `<html>`, `<head>`, `<meta name="viewport">`, `<title>`, and CSS! Mobile visitors see microscopic unstyled browser text at ~40% zoom.

---

## 2. Pillar A — De-AI, Brand Authenticity & Proof of Work
- **Competitor Swap Test:**
  - **Fails completely (`F`):** `'<h1>404 - Page Not Found</h1><p><a href="/">Return to SWEEPR VPN Home</a></p>'` (`server.mjs:9639, 9647, 9673, 9857`) is raw developer-placeholder boilerplate; swapping `"SWEEPR VPN"` turns it into any generic web server error.
- **Proof of Work Gaps:**
  - Zero brand trust, zero Warrant Canary / live tools showcase, zero explanation of why a URL may have moved (despite SWEEPR having 50+ 301 rules & 13 `410` pruned prototype routes in `protected-registry.json`), and zero canonical **`SWEEPR VPN (UK Sole Trader)`** footer.
- **Mechanism Over Adjectives:**
  - Zero product context or technical personality.
- **Opinionated POV:**
  - Completely absent. An independent privacy-first VPN brand serving an unstyled Apache-era `<h1>404 - Page Not Found</h1>` looks unfinished or broken—especially dangerous when users arrive from mistyped links or deleted URLs.
- **AI Clichés Detected:**
  - Not AI slop—raw unstyled server-placeholder fragment duplicated verbatim in 4 separate handler blocks (`9638-9640, 9646-9648, 9672-9674, 9856-9858`).
- **Cross-Page & Truth Inconsistencies (Exact Line Refs):**
  - **4 Duplicated Fragments (`9638-9640`, `9646-9648`, `9672-9674`, `9856-9858`):** No shared `send404Html(res, req)` renderer exists anywhere in `server.mjs`.
  - **Missing Global Design System & Nav:** Every public route uses Warm Mineral Paper (`#fbfaf7`) + `.rack-card` + `.rack-telemetry-bar` + `SWEEPR VPN (UK Sole Trader)`, whereas `/*` drops visitors into unstyled `Times New Roman` on `#ffffff` with only a single blue underlined link.
  - **API 404 vs 405 Confusion (`9598-9606`):** Unmatched `/api/*` and `/v1/*` paths return `405 method_not_allowed` even for genuinely nonexistent endpoints.

---

## 3. Pillar B — Content Quality & UX Writing (All 10 Principles B1–B10)

| Principle | Status | Page-Specific Evidence (`website/server.mjs:9638-9858`) |
|---|---|---|
| **B1. Front-load Information (Inverted Pyramid)** | **Needs Work** | States `"404 - Page Not Found"` immediately, **but** gives zero explanation and only 1 home link instead of routing users to their intended destination. |
| **B2. Scannability** | **Fail** | Unstyled browser-default `<h1>` + `<p>` inside a `980px` mobile fallback viewport (`390px`); zero categorized recovery links. |
| **B3. Plain Everyday Language** | **Needs Work** | `"404 - Page Not Found"` exposes HTTP status code upfront instead of leading with human language (`"We couldn't find that page"`). |
| **B4. Action-Oriented Labels** | **Fail** | Only `"Return to SWEEPR VPN Home"` (`9639`); offers zero task-oriented recovery CTAs (`Download SWEEPR VPN`, `Run Free Leak Test`, `View Pricing`, `Customer Login`, `Contact Support`). |
| **B5. User Outcomes Over Features** | **Needs Work** | Zero mention of what the user can still accomplish (test IP leaks free, download the ~723 KB Windows app, open Portal). |
| **B6. Progressive Disclosure** | **Fail** | Single dead-end sentence; no structured recovery paths or support escalation. |
| **B7. Helpful Microcopy at Friction Points** | **Fail** | Zero troubleshooting microcopy (e.g., `"The link may have been moved or mistyped — pick a destination below or reach Support"`). |
| **B8. Consistent Voice / Context-Adapted Tone** | **Fail** | Cold generic server string (`404 - Page Not Found`); zero calm, helpful SWEEPR engineering voice. |
| **B9. Conversational "You/Your" Framing** | **Needs Work** | Zero `"you/your"` framing (`"404 - Page Not Found"`). |
| **B10. Eliminate Redundancy** | **Fail** | The identical 2-line 404 response is copy-pasted **4 times** across `website/server.mjs` (`9638-9640, 9646-9648, 9672-9674, 9856-9858`). |

---

## 4. Pillar C — Visual Design, Signal-to-Noise & "What to Delete / Cut"
- **Visual Craft & Signal-to-Noise:**
  - **Total absence of visual design (`F`):** No `<!DOCTYPE>`, no CSS, no Warm Mineral Paper `#fbfaf7`, no `.rack-card` / `.rack-telemetry-bar`, no SWEEPR logo mark, no typography system (`Times New Roman` default), and **`980px` mobile layout viewport fallback** on `390×844` screens!
- **What to Delete / Cut (Exact Lines/Selectors):**
  1. **Delete all 4 duplicated bare 404 fragment blocks (`website/server.mjs:9638-9640, 9646-9648, 9672-9674, 9856-9858`):** Replace all four with a single `send404Html(res, req)` helper emitting HTTP `404`, `X-Robots-Tag: noindex, nofollow`, `Cache-Control: no-store`, and a full responsive Warm Mineral Paper HTML5 document (`<!DOCTYPE html>`, `<html lang="en">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, `<meta name="robots" content="noindex, nofollow">`, `.rack-telemetry-bar`, `.rack-card`, `>=48px` recovery buttons, and `SWEEPR VPN (UK Sole Trader)` footer).

---

## 5. Pillar D — 34 UI/UX Laws & Psychology

| # | Category | UI/UX Law | Status | Evidence (`website/server.mjs:9638-9858`) |
|---|---|---|---|---|
| 1 | Perception | **Aesthetic-Usability Effect** | **Fail** | Raw unstyled Times New Roman HTML fragment renders at `980px` desktop scale on mobile (`viewport-inspection.json`), signaling a broken or untrustworthy site. |
| 2 | Perception | **Common Region** | **Fail** | Zero cards, borders, or visual containers. |
| 3 | Perception | **Proximity** | **Fail** | Two unstyled browser-default block elements stacked with default margins. |
| 4 | Perception | **Prägnanz** | **Needs Work** | Minimal only because nothing was designed; fails structural hierarchy. |
| 5 | Perception | **Similarity** | **Fail** | Completely breaks visual parity with every styled SWEEPR page (`style.css` / Mineral Paper). |
| 6 | Perception | **Uniform Connectedness** | **Fail** | No grouped navigation or recovery actions. |
| 7 | Perception | **Von Restorff Effect** | **Fail** | Default `16px` blue link has zero button hierarchy or visual prominence. |
| 8 | Memory/Decision | **Choice Overload** | **Pass** | Only 1 link (under-provisioned rather than overloaded, though recovery links are needed). |
| 9 | Memory/Decision | **Chunking** | **Fail** | No structured recovery chunks (`Popular Destinations` vs `Free Privacy Tools` vs `Support`). |
| 10 | Memory/Decision | **Cognitive Bias** | **Fail** | On a cybersecurity/VPN site, hitting a raw unstyled Apache-like 404 fragment triggers immediate credibility doubt (`"Is this site still maintained?"`). |
| 11 | Memory/Decision | **Cognitive Load** | **Needs Work** | Forces user to go back to `/` and re-hunt for what they originally wanted (`/download`, `/pricing`, `/tools/leak-test`, `/login`). |
| 12 | Memory/Decision | **Flow** | **Fail** | Complete funnel dead end across all 6 SaaS stages (`9639`). |
| 13 | Memory/Decision | **Goal-Gradient Effect** | **Fail** | Abruptly terminates user intent without bridging back to `/pricing`, `/download`, or `/tools/leak-test`. |
| 14 | Memory/Decision | **Hick's Law** | **Pass** | 1 link (needs 4–5 well-grouped recovery CTAs without exceeding choice limits). |
| 15 | Memory/Decision | **Mental Model** | **Fail** | Users expect a custom branded 404 page with navigation links and a reassuring message, not a bare server string. |
| 16 | Memory/Decision | **Miller's Law** | **Pass** | Only 2 elements on screen. |
| 17 | Memory/Decision | **Peak-End Rule** | **Fail** | Worst possible dead-end impression on mistyped URLs or expired bookmarks. |
| 18 | Memory/Decision | **Selective Attention** | **Fail** | Tiny `980px`-scaled text on `390×844` mobile fails to capture or guide attention. |
| 19 | Memory/Decision | **Serial Position Effect** | **Fail** | Raw HTTP `404` error code first, bare blue link last. |
| 20 | Memory/Decision | **Working Memory** | **Fail** | Doesn't echo or suggest corrections, nor list core destinations (`/download`, `/pricing`, `/tools/leak-test`, `/support`) so user has to remember them. |
| 21 | Memory/Decision | **Zeigarnik Effect** | **Fail** | Breaks the user's browsing task with zero continuation cue. |
| 22 | System | **Doherty Threshold** | **Pass** | Instantaneous (`<5ms`) response. |
| 23 | System | **Fitts's Law** | **Fail** | On `390×844` mobile, the `980px` fallback viewport shrinks the unstyled `<a>Return to SWEEPR VPN Home</a>` text link to ~`40%` physical screen scale — nearly impossible to tap accurately without pinch-zooming! |
| 24 | System | **Jakob's Law** | **Fail** | Violates universal web convention for custom branded 404 error recovery pages. |
| 25 | System | **Occam's Razor** | **Needs Work** | Too bare-bones: cuts essential HTML document structure (`<!DOCTYPE>`, `viewport`, recovery nav). |
| 26 | System | **Paradox of the Active User** | **Fail** | Users click straight out or close the tab instead of guessing paths from `/`. |
| 27 | System | **Pareto Principle** | **Fail** | Fails to surface the top 20% of routes that satisfy 80% of 404 visitors (`/download`, `/pricing`, `/tools/leak-test`, `/login`, `/support`). |
| 28 | System | **Parkinson's Law** | **Needs Work** | Extra bounce to `/` wastes clicks/time. |
| 29 | System | **Postel's Law** | **Needs Work** | Server already handles `.html`, uppercase, trailing slashes, and 50+ 301 aliases gracefully before reaching 404 (`server.mjs:9617-9624`), **but** once a URL genuinely misses, the 404 fallback offers zero resilience. |
| 30 | System | **Tesler's Law** | **Fail** | Dumps navigation recovery entirely onto the user. |
| 31 | Interaction | **Information Scent** | **Fail** | Single `"Return to SWEEPR VPN Home"` link gives zero scent for Downloads, Pricing, Leak Test, Portal Login, or Support. |
| 32 | Interaction | **Visibility of System Status** | **Needs Work** | Emits HTTP `404` status correctly, **but** omits human explanation of what happened and zero route telemetry (`STATUS // 404-NOT-FOUND`). |
| 33 | Interaction | **Error Prevention** | **Fail** | Fails error *recovery*: no helpful links, no `/support` report option for broken inbound links. |
| 34 | Interaction | **Fogg Behavior Model** | **Fail** | Motivation drops immediately when hitting an unstyled 980px mobile fragment; ability to recover is needlessly narrow. |

---

## 6. Pillar E — SaaS Lifecycle, Technical UX, Responsiveness & VPN Trust
- **6-Stage SaaS Customer Lifecycle Alignment:** **Cross-Stage Error Recovery (Stages 1–6).** Anyone hitting a mistyped/dead link from search, email, Reddit, or bookmarks lands here.
- **4 Core SaaS Concepts:**
  1. **Time to Value (TTV):** Destroys TTV by forcing a round-trip to `/` instead of giving 1-click access to `/download`, `/tools/leak-test`, and `/pricing`.
  2. **Self-Serve to Support Handoffs:** **Zero `/support` link** — users arriving from a broken link cannot report it or get help.
  3. **Lifecycle Messaging Alignment:** Missing `SWEEPR VPN (UK Sole Trader)`, missing `30-Second Home Wi-Fi Scanner` / `Leak Test` lead magnet, missing `/login` Customer Portal shortcut.
  4. **Involuntary Churn Prevention:** Existing customers mistyping `/portal` or `/billing` hit a bare 404 fragment with no link to `/login` (`Customer Portal`) or `/support`.
- **`1440px / 768px / 390px` Responsiveness & WCAG 2.2 AA (CRITICAL):**
  - **Missing `<!DOCTYPE html>`, `<html lang="en">`, `<title>`, and `<meta name="viewport">`:** Causes `390×844` mobile browsers to fall back to **`980×2121px` layout viewport** (`viewport-inspection.json`), failing mobile usability and Fitts's Law.
  - **Missing `<meta name="robots" content="noindex, nofollow">`:** Currently relies solely on HTTP `X-Robots-Tag: noindex, nofollow` (`9638, 9646, 9672, 9856`).
  - **Missing `<main>` landmark & `lang="en"`:** Fails WCAG `3.1.1` (Language of Page) and `2.4.2` (Page Titled).
- **Privacy / Legal Irony Check:**
  - Zero third-party tracking (`gtag.js` absent — good for an error page!), **but** missing `SWEEPR VPN (UK Sole Trader)` attribution and `/privacy` / `/warrant-canary` trust link.
- **OS & Edge States:**
  - `30-Minute Order Draft Redirect` (`4615-4642`): Note that if `sweepr_order_draft=1` is active on a nonexistent extensionless path like `/nonexistent`, `4638` redirects `302 -> /order` *before* reaching the 404 handler! (Valid behavior for draft recovery, though worth documenting.)
  - Unmatched `/api/*` and `/v1/*` (`9598-9606`) return `405` JSON rather than `404` HTML (correct for API clients, though `404` on unknown API paths is cleaner REST practice).
  - Security headers (`COMMON_SECURITY_HEADERS` + `X-Robots-Tag: noindex, nofollow`) are properly attached on all 4 responses (`9638, 9646, 9672, 9856`).

---

## 7. Phase 3B Copy Iteration Log (`Before -> Final Iterated Rewrite`)

### Item 1: Full 404 Error Page Copy & Recovery Layout (`website/server.mjs:9639, 9647, 9673, 9857`)
- **Before (`website/server.mjs:9639, 9647, 9673, 9857`):**
  `'<h1>404 - Page Not Found</h1><p><a href="/">Return to SWEEPR VPN Home</a></p>'`
- **Rounds (1–3):**
  - *Round 1 (Draft):* `"Page Not Found (404)"` / `"We couldn't find that page. It may have moved or the link had a typo. Here are the fastest ways back on track:"` + links to `Home`, `Download App`, `Pricing`, `Free IP & DNS Leak Test`, `Customer Login`, `Support`.
  - *Round 2 (Critique — Pillar A, B1–B10, `charles-unslop` & `ux-copy`):* Lead with human plain English (`"We couldn't find that page"` — `ux-copy` #4: doesn't blame the user), put `ERROR // 404 NOT FOUND` in the signature `.rack-telemetry-bar` (consistent with `welcome.html` / `uninstall.html`), keep max 1 primary button (`Go to SWEEPR VPN Home` or `Run Free Leak Test`) + 4 clean `min-h-[48px]` card links (`Download App`, `Pricing & Plans`, `Customer Portal`, `Support`), and include `© 2026 SWEEPR VPN (UK Sole Trader)`.
  - *Round 3 (Refine — Critic A-Grade Sign-Off):*
- **Final Iterated Rewrite:**
  - **Telemetry Strip:** `STATUS // HTTP 404` · `SWEEPR VPN (UK SOLE TRADER)`
  - **`<h1>`:** `"We Couldn't Find That Page"`
  - **Subhead:** `"That URL doesn't exist or may have moved. Jump straight to what you need below:"`
  - **Primary CTA (`min-height: 48px`, `.btn-go`):** `"Return to SWEEPR VPN Home"` (`/`)
  - **Recovery Grid (`min-height: 48px` links):**
    - `"Download SWEEPR VPN"` (`/download`) — `"~723 KB Windows app, macOS, Android & iOS"`
    - `"Run Free IP & DNS Leak Test"` (`/tools/leak-test`) — `"5-second browser privacy check"`
    - `"Pricing & 14-Day Guarantee"` (`/pricing`) — `"From £1.99 first month or £6.25/mo annual"`
    - `"Customer Portal & Support"` (`/login` + `/support`) — `"Manage billing, QR pairing, or message us"`
  - **Footer:** `"© 2026 SWEEPR VPN (UK Sole Trader) · Warrant Canary (/warrant-canary)"`

---

## 8. Protected-Registry / Tribunal Flags
- `[TRIBUNAL_CANDIDATE: #220/#250-WCAG]` — Replacing the 4 duplicated bare 404 fragments (`9638-9858`) with a unified `send404Html(res, req)` helper MUST strictly preserve HTTP `404` status, `X-Robots-Tag: noindex, nofollow`, `<meta name="robots" content="noindex, nofollow">`, `Cache-Control: no-store`, `COMMON_SECURITY_HEADERS`, canonical **`SWEEPR VPN (UK Sole Trader)`** entity attribution (`#220`), and `#250`'s WCAG 2.2 AA contrast (`#047857` / `emerald-700`) + `>=48×48px` tap targets. Note: must NOT emit `<script type="speculationrules">` on 404 or indexable metadata (`robots` stays `noindex, nofollow`).

---

## 9. Actionable Fixes
1. **`[P0]` Replace all 4 bare 404 fragments with a single styled `send404Html(res, req)` helper (`Effort: Low` | `Impact: High`):**
   - **Location:** `website/server.mjs:9638-9640, 9646-9648, 9672-9674, 9856-9858`.
   - **Fix:** Create one `send404Html(res, req)` function emitting HTTP `404`, `Cache-Control: no-store`, `X-Robots-Tag: noindex, nofollow`, `COMMON_SECURITY_HEADERS`, and a complete Warm Mineral Paper HTML5 document (`<!DOCTYPE html><html lang="en">`, `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, `<meta name="robots" content="noindex, nofollow">`, `<title>Page Not Found (404) | SWEEPR VPN</title>`, `.rack-telemetry-bar`, `.rack-card`, `min-height: 48px` recovery links to `/`, `/download`, `/tools/leak-test`, `/pricing`, `/login`, `/support`, and `SWEEPR VPN (UK Sole Trader)` footer). Eliminates the `980×2121px` mobile viewport fallback immediately.
2. **`[P2]` Ensure `/download?direct=1` missing binary & unknown `/api/*` edge cases use clean status handlers (`Effort: Low` | `Impact: Low`):**
   - **Location:** `website/server.mjs:9598-9606`.
   - **Fix:** Keep `405` only when a route exists under another HTTP method, or return `404` JSON `{ ok: false, error: 'not_found' }` for genuinely unknown `/api/*` paths.
