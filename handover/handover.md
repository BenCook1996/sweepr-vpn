# SWEEPR VPN — LLM Handover (as of 2026-12-04)

Everything a new LLM/agent needs to continue work on this project. **Read this top to bottom before acting.**
Secrets are never stored here — only variable *names*. See `.env` (git-ignored) locally and Railway variables in production.

---

## 1. What this project is

**SWEEPR VPN** (`https://sweeprvpn.com`, UK sole trader) — a WireGuard VPN with a free Home Wi-Fi Device Scanner, Smart-TV ACR sinkhole DNS (`10.64.0.1`) and a Wi-Fi Radar add-on. The repo (`github.com/BenCook1996/sweepr-vpn`, branch `main`) holds:

- the production website + API (a **single zero-dependency Node HTTP server**, `website/server.mjs`, ~10k lines),
- static SEO pages (93 indexable HTML + 1 SSR `/download` = **94 sitemap URLs**),
- desktop (Tauri), mobile (Android Kotlin, iOS Swift) apps, VPN node agent, SEO/automation scripts, E2E tests, CI workflows,
- the marketing/SEO/audit operating system (see `AGENTS.md`, `audit/`).

Workspace root on the owner's machine: `c:\Users\Benjamin\Downloads\vpn` (**Windows 11, PowerShell 5.1**: no `&&`/`||`, no `grep`/`head`; use `;`, `Select-String`, `Select-Object`). Node **>= 24**.

## 2. Hard rules / business constraints (from `AGENTS.md` — obey always)

1. Never chase head terms ("best VPN"); target niche, problem-aware long tail.
2. **Ad-policy-safe framing only**: cybersecurity, public Wi-Fi encryption, zero-logs privacy, ISP throttling protection, low latency, open-source WireGuard. **Never** claim geo-unblocking/Netflix.
3. **Pricing (GBP, with fixed international equivalents)**: Monthly £12.49 (+£1.99 first-month intro) · 6-month £48.99 · Annual £74.99 (£6.25/mo) · Wi-Fi Radar add-on +£14.99/yr, +£9.99/6mo, +£1.99/mo. 3 devices (+ unlimited router `.conf`). 14-day refund. 1-click cancel.
4. **Stripe-only checkout** (cards, Apple Pay, Google Pay, PayPal, Link, Revolut, Amazon Pay). **No Crypto/Monero** (P4-2 resolved 2026-12-03; CRM #130 completed).
5. Trust over polish: verifiable proof, warrant canary, honest limitations. **Zero fabrication** of telemetry, iperf3 numbers, hardware photos, or scores.
6. **Banned claims** (CI/guardrails enforce): `AmneziaWG`, `TCP 443`, `Crypto/Monero`, `Rust+Tauri` for Windows (Windows client is **C# WinForms + WebView2**), `FAQPage`/`HowTo` JSON-LD, `sitepatent.com`, `SWEEPR VPN Inc.`, unverified `RAM-only/diskless/tmpfs` (only `/run/sweepr` tmpfs Option A is real), unmeasured `iperf3`, 30-day refund.
7. Keep `website/sitemap.xml` at **94 URLs** and **hold P2-1** until GSC indexed **> 47/94** (Stabilization Freeze Gate).
8. Preserve `<!--email_off-->` around any `@` string (Cloudflare email obfuscation otherwise creates `/cdn-cgi/` 404 links).
9. Do not commit secrets, `desktop-client/SWEEPRVPN.exe`, `.audit-cache/`. `.env` and `infra/nodes.local.json` are git-ignored.

## 3. Repository map

| Path | Purpose |
|---|---|
| `website/server.mjs` | Whole backend + SSR: routing, `/download` picker (+ Linux `.deb/.rpm/.AppImage` routes → GitHub Release v2.6.0), Stripe checkout/webhooks, portal/account APIs, OTP delete, pair/QR, Accept: text/markdown negotiation, `/api/proof/live-stats`, security headers/CSP, `render404Html()`. |
| `website/*.html`, `guides/`(13) `setup/`(15) `solutions/`(23) `vs/`(11) | Static pages (pSEO clusters). `tools.html` hub, 5 free tools (`leak-test`, `isp-throttling-test`, `whats-on-my-wifi`, `smart-tv-tracking-check`, `vpn-renewal-price-checker`), locale pages `/de /fr /es`. |
| `website/nav.js`, `style.css`, `pricing-config.js`, `tailwind.min.css` | Shared client assets (GA4 loader w/ headless + `sweepr_ga4_optout` suppression, mobile nav drawer, copy buttons, 7-currency pricing). |
| `website/SWEEPRVPN.exe/.dmg/.apk` | Installers served by `/download/*` (SHA-256 shown on page). Linux packages live only on the GitHub Release. |
| `website/llms.txt`, `llms-full.txt`, `ai-info.html`, `robots.txt`, `sitemap.xml`, `pad.xml` | GEO/AI-search + crawl files. |
| `website/*.json` (`gsc-ga4-latest-snapshot`, `indexing-queue`, `keyword-*`, `serp-cache`, `pillar-enrichment-state`, `outreach-seed`, …) | Automation state, **blocked from public serving** (`BLOCKED_STATIC_FILES`). |
| `infra/node/setup-node.sh`, `sweepr_agent.py` | WireGuard node bootstrap + agent. **Option A**: peer state in `/run/sweepr` tmpfs, 8h TTL. Live rollout still pending (CRM #308). |
| `scripts/` | Automation: `daily-seo-pagespeed-audit.mjs` (**always `--no-fix` in CI**), `ci-seo-quality-gate.mjs`, `cloud-gsc-ga4-sync.mjs`, `weekly-ga4-and-gsc-funnel-audit.mjs`, `cloud-security-audit.mjs`, `daily-wireguard-and-acr-pipeline.mjs`, `keyword-research-engine.mjs`, `verify-release-manifests.mjs`, `provision-node.mjs` (**`--upgrade` reinstalls Vultr OS — destructive**), `sync-appstore-connect.mjs`, `seed-vpn-backlinks-crm.mjs`; `automations/weekly-spec-privacy-guardrail.mjs` (9 checks), `lib/google-cloud-api.mjs` (GSC/GA4/Play via service account). |
| `tests/e2e/` | `runner.mjs` + 4 tiers = **322 tests** (spawns the server on an ephemeral port). |
| `.github/workflows/` | `build-desktop.yml` (Tauri win/mac/linux), `build-apple-appstore.yml`, `chocolatey-publish.yml`, `vpn-daily-seo-pipeline.yml`, `vpn-release-manifest-guard.yml`, `vpn-weekly-ga4-gsc-audit.yml`, `vpn-weekly-security-audit.yml`. |
| `apps/desktop-tauri`, `apps/mobile-android`, `apps/mobile-ios`, `crates/` | Native clients. Android fastlane has **0 PNG screenshots** (CRM #311). |
| `chocolatey/`, `winget-manifests/` | Package manager manifests (parity checked by `verify-release-manifests.mjs`). |
| `docs/` | `ASO-AND-OFFPAGE-ACTION-PLAN.md`, comparison sheets, `automations/`. |
| `.agents/skills/` | Workspace marketing/SEO skills (`vpn-seo-and-geo`, `vpn-digital-advertising`, `vpn-growth-and-cro`, etc.). |
| `notes.md` | **Persistent memory log** (append dated entries for every change/verification). |
| `audit/` | All audits (see `audit/README.md`): **(1) Master SEO Audit Report** `sweeprvpn-master-seo-audit.html` (http://localhost:8766/…) and **(2) Content, Design & UI/UX Audit Report** `sweepr-vpn-audit-report.html` (http://localhost:8767/…), plus `logs/`, `cache/`, `serve.mjs` viewer. `handover/` = this file. |
| Root `*_AUDIT_LOG.md` | Live logs written by automations (do **not** move; copies in `audit/logs/`). |

## 4. Run / test / verify

```powershell
npm start                                   # node website/server.mjs (PORT, PUBLIC_URL from .env)
node --check website/server.mjs             # also nav.js, vpn-mobile-ui.mjs
node tests/e2e/runner.mjs                   # 322 tests, ~4 min. One benign "Live storefront check ... timeout" warning is known (CRM #318)
node scripts/ci-seo-quality-gate.mjs        # must print PASSED
node scripts/automations/weekly-spec-privacy-guardrail.mjs --dry-run   # 9/9 PASS
node scripts/verify-release-manifests.mjs   # exe/dmg/pad.xml/choco/scoop parity
```

Live probing tips: on this Windows host use **IPv4** (`curl.exe -4`, `node --dns-result-order=ipv4first`) — IPv6 connects to Railway time out. View both audit reports with `node audit/serve.mjs` (ports 8766 master SEO, 8767 UX report, 8787 both). They live in `audit/`, **not** the repo root — any old viewer pointing at root paths will 500.

## 5. Production infrastructure

- **Hosting**: Railway project `sweepr` (`57168e0d-caad-4f1b-99e3-54eb983d599a`), env `production` (`fa89cd19-609f-43af-bad8-aa85e2989c81`), service **`sweepr-vpn`** (`24b4e08a-0ccb-4cdd-b226-1f4495d11dbc`). **Pushing to `main` auto-deploys.** Other services: `sweepr-crm`, `sweepr-shopsafe`, `sweepr-deepblock`, `sweepr-desktop`. Railway MCP tools (`railway_mcp`) are available.
- **CDN/DNS**: Cloudflare account `02a679e2ea1dc67cdcccffefc8c2c9ae`, zone `sweeprvpn.com` (`abca83c7ce7728021a24461288dc4928`). Cache Ruleset `ca65020f7de849e08bd3c00dff85ec68` (`http_request_cache_settings`): bypass `/download*`, `/api/*`, `/order*`, `/login*`, `/dashboard*`, `/delete-account*`, `/checkout/*`, `/welcome*`, `/uninstall*` and `Accept: text/markdown`; cache queryless static HTML respecting origin `s-maxage=1800`. Cloudflare RUM `beacon.min.js` disabled (it broke CSP / Lighthouse Best-Practices). `cloudflare_cloudflare` MCP is available.
- **CRM**: `https://sweepr-crm-production.up.railway.app` (multi-project; this project = `vpn`). Auth = HTTP Basic (`CRM_ADMIN_USER:CRM_ADMIN_PASSWORD`) **plus** headers `x-crm-api-key: $SWEEPR_CRM_API_KEY`, `X-Sweepr-Project: vpn`, `Origin: https://sweepr-crm-production.up.railway.app`. (`.env` has `SWEEPR_CRM_URL=http://localhost:8788` — wrong for remote use.)
  - `GET /api/crm/actions?project=vpn` → `{actions, summary}`; `PATCH /api/crm/actions/:id` (`status`, `todo_date`, `description`, `blocker_reason`); `POST /api/crm/actions` (fields: `action_key`, `project_id`, `title`, `description`, `category`, `priority`, `status`, `environment`, `owner`, `steps[]`, `due_label`, `todo_date`, `sort_order`, …).
  - `GET/POST /api/crm/seo/changelog` — POST needs `project_id`, `date`, `category` ∈ `technical_seo | routing | content_information_gain | distribution_backlinks | sitemap_pruning | gsc_indexing`, `title`, `description`, `status`, `target_urls[]`. Latest entries: **#250** (M1–M3), **#253** (Cloudflare), **#262** (P3-1/P4-2).
- **Google**: GSC property `sc-domain:sweeprvpn.com`; GA4 property `559903365` (measurement `G-7D28EEMNXX`); Play package `com.sweepr.vpn` (Play API currently `403` for the service account); Microsoft Store `XPFPBXXLLG7604`; winget PR `#480736`. Service-account helpers in `scripts/lib/google-cloud-api.mjs` (`GCP_SERVICE_ACCOUNT_JSON`).
- **VPN fleet**: 8 POPs (London/Amsterdam/Frankfurt/Stockholm/NYC/LA/Singapore/Tokyo) on Vultr bare metal; London endpoint IP **`78.141.205.68`** (pages use the IP, not `lon01.wg…`). `VULTR_API_KEY` in `.env`; node registry `infra/nodes.local.json` (ignored).
- **Env var names** (values never in git): `PORT, PUBLIC_URL, SWEEPR_CRM_URL, SWEEPR_CRM_API_KEY, SWEEPR_LICENSE_PUBLIC_KEY, LICENSE_PRIVATE_KEY_B64, STRIPE_PUBLISHABLE_KEY, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, STRIPE_PRODUCT_MAIN, STRIPE_PRODUCT_WIFI_RADAR, STRIPE_PRICE_{ANNUAL,SIX_MONTH,MONTHLY}, STRIPE_PRICE_WIFI_RADAR_{ANNUAL,SIX_MONTH,MONTHLY}, STRIPE_COUPON, CRM_ADMIN_USER, CRM_ADMIN_PASSWORD, SMTP_GMAIL_USER, SMTP_GMAIL_PASS, GA_MEASUREMENT_ID, VULTR_API_KEY` (+ `RESEND_API_KEY`, `EMAIL_FROM`, `GCP_SERVICE_ACCOUNT_JSON` in cloud).

## 5b. The two audit reports

| Report | File | Viewer URL |
|---|---|---|
| Master SEO Audit & Remediation Dashboard (14 pillars, score 80.70 B-, simulator, 116-route fate matrix, 27 automations, P0–P4 diffs, blocker ledger) | `audit/sweeprvpn-master-seo-audit.html` | http://localhost:8766/sweeprvpn-master-seo-audit.html |
| Content, Design & UI/UX Audit Report (117 routes/templates: indexable HTML, SSR/404, email templates; generated 2026-12-03) | `audit/sweepr-vpn-audit-report.html` | http://localhost:8767/sweepr-vpn-audit-report.html |

Start both with `node audit/serve.mjs`. Per-page evidence for the UX report is in `audit/cache/pages/*.md` (+ `journeys.md`, `tribunal.md`, `viewport-inspection.*`). The UX report is a generated artefact (no generator is kept in the repo); the master dashboard is hand-maintained (rules in `audit/README.md`).

## 6. History & current state

**Audit program** (details in `audit/sweeprvpn-master-seo-audit.html`):
- 2026-11-29: 14-pillar forensic audit, baseline **52/100 (F)**. Milestone 2 (SSR/SSG) skipped — site is already SSR/SSG.
- 2026-12-01: M1 (P0-1..P0-6), M2 (P1-1..P1-6, P1-CRO), M3 (P2-2 speculation rules / markdown negotiation / 6 OG PNGs / inlink balance, P2-4a 75 journey cards) deployed (commits `fcc7afa`, `fcaa639`; 322/322 E2E) → **79.68 (B-)**.
- 2026-12-02: P1-6A Cloudflare cache rules + RUM removal live → Lighthouse (prod, mobile `/`) A11y/BP/SEO **100/100/100**; cached LCP `/` 1260 ms. (Performance score unmeasurable: Chromium 158 `NO_NAVSTART`; PSI API 429.)
- 2026-12-03: P3-1 Linux installers (`SWEEPRVPN.deb/.rpm/.AppImage` + `SHA256SUMS.txt` on GitHub Release `v2.6.0`, wired into `/download`) and P4-2 (Stripe-only parity) → commit `d3aff2c`, Railway `f056bc78` SUCCESS → **80.70 (B-), 17/25**.
- 2026-12-04: large hardening batch committed alongside this handover (see §7).

**Verified score**: **80.70 / 100 (B-)**; `VERIFIED_COMPLETED` = P0-1..P0-6, P1-1..P1-6, P1-CRO, P2-2, P2-4a, P3-1, P4-2. Pillars (sim): P1 80 · P2 59 · P3 69 · P4 98 · P5 98 · P6 96 · P7 90 · P8 86 · P9 59 · P10 88 · P11 79 · P12 98 · **P13 38 (held, off-page)** · P14 85. Max if all 25 done ≈ 94 (A).

**Search status**: GSC sitemap `submitted 94 / indexed 0` (re-checked 2026-12-04T05:42Z). Traffic collapsed after the 2026-11-09 cliff (core update + destructive churn); Manual Actions clean; 105 external links (101 from sweeprdeepblock.com), 384 internal; CrUX has no field data; 0 GA4 purchases.

## 7. The 2026-12-04 commit (website hardening) — what changed

- **Privacy/GA4**: first-party opt-out (`localStorage sweepr_ga4_optout`) in `privacy.html`/`nav.js`/`tools.html`; `gtag` removed from `warrant-canary`, `login`, `dashboard`, `welcome`, `uninstall`; `GA4_PRIVACY_EXEMPT_FILES` in the pagespeed audit script.
- **Compliance/CRO**: no `+7 Bonus Days` 5-star review gate — neutral public review links for any rating; Annual/6-month buyers never shown the £1.99 monthly downsell modal; removed the `sweepr_order_draft` 302 redirect hijack; billing address field removed from `/order`; Stripe JS `defer`.
- **Account safety**: OTP-gated `/delete-account` (`/api/vpn/account/delete-otp`), Google-Play-managed subscriptions return `409 requires_play_cancel_ack`; HMAC-verified unsubscribe; device-pair page now requires explicit "Link This Device" click (iOS branch → `.mobileconfig`).
- **Email**: Resend/SMTP fallbacks now `support@sweeprvpn.com`; currency-aware renewal/dunning emails (`formatStripeAmount`).
- **Accuracy**: `lon01.wg.sweeprvpn.com` → `78.141.205.68` across `ai-info`, `llms-full.txt`, 23 pSEO pages + `vs/cloudflare-warp-plus`; Philips/LG ACR hostnames corrected; Win11 registry paths; DoT firewall rollback; branded 404 page; WCAG contrast tweaks; mobile-UI localStorage key unification.
- Verified before commit: `node --check` ok, E2E 322/322, CI SEO gate PASSED, guardrail 9/9, manifests PASS.

## 8. Outstanding work (live in Railway CRM — 28 open VPN actions after 2026-12-04 sync)

Overdue items were rescheduled on 2026-12-04 (never marked done). New actions added: **#315** post-deploy verification, **#316** weekly audit/handover refresh, **#317** GSC >47/94 monitor, **#318** E2E timeout warning.

| ID | Due | Status | Item | Score value |
|---|---|---|---|---|
| #315 | 12-05 | pending | Verify live after 12-04 deploy (opt-out, ROAS guard, OTP delete, 404, Lighthouse) | – |
| #119 | 12-05 | pending (critical) | Google Play EU DSA trader status | compliance |
| #2 | 12-05 | pending (critical) | Apple Paid Apps Agreement + banking/tax | P4-1 |
| #121 | 12-05 | pending | **Upload 5 YouTube demos** (MP4+thumbs+SRT in `scripts/youtube-demo-pipeline/output/`), then fill `video-registry.json` → VideoObject JSON-LD (P2-3) | **+1.66** |
| #123 | 12-05 | pending | Chocolatey API key permissions + re-run `chocolatey-publish.yml` | – |
| #124 | 12-05 | pending | Check winget PR #480736 | – |
| #6 | 12-05 | pending | App Store screenshots + review creds | P4-1 |
| #3 / #7 / #129 / #128 | 12-06 | pending | ASC `.p8` key · Apple signing certs/profiles · GSC+Bing audit (`in_progress`) · directories + Trustpilot invites | – |
| #308 | 12-07 | pending | **Roll out `/run/sweepr` tmpfs agent to Vultr nodes** (needs SSH; `~/.ssh` absent; do NOT use `provision-node.mjs --upgrade`) | P0-6 live |
| #4 / #5 / #8 | 12-04..07 | pending | ASC webhooks · export compliance · StoreKit tests | P4-1 |
| #309 | 12-04 (overdue→act) | pending | **Off-page outreach** DR 0→15+ (P2-4b) | **+3.48** |
| #310 | 12-08 | **blocked** | P2-1: 6× 301 consolidations, sitemap +/tools (89 URLs), strip `(2026)` titles — only when indexed >47/94 | **+2.96** (+2.24 gate) |
| #317 | 12-08 | pending | Monitor GSC indexation weekly | gate |
| #311 / #9 | 12-08 | pending | Android real PNG screenshots + Play promote v2.6.0 (GUI emulator needed; headless AVD fails; Play API 403) · macOS NAT64 test | P3-2 +0.80 |
| #122 / #125 | 12-09/10 | pending | Reddit ACR adlist post · HN activity | marketing |
| #312→done | – | completed | Linux installers | – |
| #313 | 12-12 | pending | Real residential iperf3 + GL-MT3000 photos | P3-3 +1.60 |
| #316 / #318 | 12-11/14 | pending | Weekly audit+handover refresh · E2E timeout warning | – |
| #314 | 2027-01-15 | pending | Browser WebRTC/DoH extension eval | P4-3 +0.44 |
| #120, #131 | 12-15 | blocked | G2 listing / PrivacyGuides awareness holds | – |

**Fastest score gains**: YouTube uploads (+1.66) → off-page links (+3.48) → wait for indexation then P2-1 (+5.2 incl. gate). Honest scoring only.

## 9. Known gotchas

- **Cloudflare dashboard via CDP times out** — use the Cloudflare API MCP. **YouTube Studio upload via `chrome_devtools` `upload_file` is denied** outside workspace roots → manual drag-and-drop or YouTube Data API OAuth (none configured; `video-registry.json` has `youtubeVideoId: null` ×5).
- Lighthouse Performance on Chromium 158 returns `NO_NAVSTART` — use Playwright `PerformanceObserver` (`playwright-core` in `scripts/youtube-demo-pipeline/node_modules`, `msedge.exe`) for CWV.
- Railway deploy takes ~1–2 min; check with `railway_mcp list-deployments`.
- `website/server.mjs` is huge — edit surgically; run the E2E suite after any change to routing/headers/download/markdown negotiation (tests assert specifics, e.g. `/download` canary link, markdown `Vary`).
- Markdown negotiation: `Accept: text/markdown` on public GET HTML routes returns `htmlToMarkdown()`; Cloudflare must bypass cache for it (it does).
- Audit dashboard edits: see `audit/README.md` rules (COPY_STORE escaping!).
- The repo contains many automation-generated commits ("chore(seo): automated cloud GSC/GA4 sync…") — rebase carefully; pull before push.

## 10. How to continue (suggested first steps)

1. `git pull --rebase origin main`, run the verification commands in §4.
2. Check Railway deployment of the latest commit, then execute CRM **#315**.
3. Re-query GSC indexed count (`listGscSitemaps`) and update CRM #129/#317.
4. Work the highest-value unblocked items: #121 (YouTube), #309 (outreach), #308 (Vultr SSH rollout), #311 (Android screenshots).
5. After any change: append a dated entry to `notes.md`, post a CRM changelog, refresh `audit/` dashboard + this file, commit & push.

