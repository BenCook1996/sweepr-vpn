# SWEEPR VPN (`sweeprvpn.com`) — Persistent SEO & Growth Audit Memory (`notes.md`)

## Ground-Truth Baseline (`2026-11-29` / Post-M1 & Post-M2 P1 Sync)
- **Corpus Size:** `94` canonical sitemap URLs (`93` static HTML + `/download` SSR); `5` `noindex` utility shells + `/delete-account`; `13` `PRUNED_410_PATHS` (source `.html` files deleted on disk; `server.mjs` `PRUNED_410_PATHS` returns HTTP `410`). (`/tools` deployed at HTTP `200` in P1-2; deferred from `sitemap.xml` until post-`2026-12-01` stabilization.)
- **GSC Status:** `2026-11-09` cliff (`55 -> 1` impr); `0/94` sitemap indexed; `2/15` inspected URLs indexed (`/`, `/download`); Nov 10–24 Core Update 7-day stabilization ends **`2026-12-01`**. (External GSC UI Manual Actions / Links / Video Pages, CrUX API, and Live Lighthouse Lab marked `UNVERIFIED — MANUAL CHECK REQUIRED` pending access.)
- **Authority & Conversions:** DFS `DR 0` (`3` RDs: `sitepatent.com` spam 0, `rankvance.com` spam 20, `otorented.com` spam 60 [disavowed 2026-11-20]); `0` organic keywords; GA4 28d baseline `27 begin_checkout` -> `0 purchase` (fixed in P1-CRO: removed `250ms` passive `begin_checkout`, wired real Google Pay / PaymentRequest `add_payment_info`, persisted real paid currency/JPY `minorDiv` + `paid_value` in `/checkout/success`).
- **Verified Shipped Specs:**
  - Windows `SWEEPRVPN.exe` (`740,112` B / ~723 KB, `v2.6.0`, C# WinForms + WebView2, SHA-256 `B2D1A295FE0E96709787D52865028D0867663F3B69262368524C20DF8C4DAE1D`, MS Store `XPFPBXXLLG7604`)
  - macOS `SWEEPRVPN.dmg` (`7,960,172` B, `v2.6.0`, Tauri v2, `apps/desktop-tauri/package.json` `2.6.0`)
  - Android `SWEEPRVPN.apk` (`15,266,108` B, `v2.5.3` build 19 direct download; Google Play listing in review)
  - iOS: Pre-launch / NOT YET LIVE
  - Linux: `.conf` CLI only (`0` hosted binaries until P3-1)
  - Protocol: Standard kernel WireGuard (`UDP 51820` + `nftables` `UDP 443 -> 51820`); **NO AmneziaWG, NO TCP 443**
  - Node Architecture (M1 Option A): `infra/node/sweepr_agent.py` stores active WireGuard peer state strictly in kernel `tmpfs` (`/run/sweepr/peers.json`, `8h` TTL) with `PrivateTmp=yes` and `ExecStartPre` mkdir on `tmpfs` — zero disk persistence (`peersOnDisk = false`).
  - Seats & Pricing: `3` simultaneous devices (+ unlimited router `.conf`), `£74.99/yr` | `£48.99/6mo` | `£12.49/mo` (`£1.99` 1st-mo intro), `+£14.99/yr` Wi-Fi Radar, `14-day` refund, `1-click` cancel, Stripe cards/Apple Pay/Google Pay/PayPal/Link/Revolut/Amazon Pay (**no Crypto/Monero**).

## Strict Rules for All Agents & Automations
1. Never add/remove/301 indexable URLs until post-`2026-12-01` stabilization gate passes (`website/sitemap.xml` stays at `94` URLs).
2. Never add `FAQPage` or `HowTo` JSON-LD, `AmneziaWG`, `TCP 443`, `Crypto/Monero`, `Rust+Tauri` on Windows, unverified `RAM-only`/`diskless`/`tmpfs` (unless `/run/sweepr` tmpfs is verified in `infra/node/sweepr_agent.py`), `sitepatent.com`, `SWEEPR VPN Inc.`, or fabricated `4ms` / unmeasured `iperf3` numbers.
3. Preserve `<!--email_off-->` around any `@` string (`support@sweeprvpn.com`, `wg-quick@wg0.service`).
4. Keep `ci-seo-quality-gate.mjs` and `weekly-spec-privacy-guardrail.mjs` read-only.

## Audit & Deployment Log
- `2026-11-29`: Completed 14-pillar forensic audit (`52/100 F`). Identified P0-1 (`360px` nav clip), P0-2 (`.json` 404 + hardcoded RTTs), P0-3 (`nav.js` 418/139), P0-4 (`/cdn-cgi/` 404), P0-5 (`AmneziaWG`), P0-6 (`tmpfs` vs 72h `peers.json`), P1-CRO (GA4 funnel + currency tracking), and P1–P4 roadmap.
- `2026-12-01`: Completed M1 (`P0-1..P0-6` + Option A `/run/sweepr` `tmpfs` `8h` TTL -> `66.50 / 100 D+`, `6/24`) and M2 (`P1-1..P1-6`, `P1-CRO`, M1 Carryover cleanup -> `76.25 / 100 Grade C`, `13/24`). **External Operator Blocker (`P1-6A`)**: Origin headers (`Cache-Control: private, no-store` + `Vary` on `/download`, `s-maxage=1800` on static `.html`) are deployed in `website/server.mjs`; operator must still configure Cloudflare Dashboard Cache Rule (`sweeprvpn.com/download*` Bypass Cache, static `.html` Edge TTL 30m) once CF API/dashboard access is available.
- `2026-12-01` (M3 Stabilization Gate & Non-Gated P2 Implementation):
  - **Stabilization Freeze Gate: LOCKED (`0 / 94` sitemap indexed <= 50%)**: Live GSC Sitemaps API (`sc-domain:sweeprvpn.com`) reported `submitted: "94"`, `indexed: "0"`. Live `inspectGscUrl` (`10` core URLs) returned `3/10` indexed (`/`, `/download`, `/solutions/eduroam-campus-wifi-gaming-packet-loss`), `5/10` `Crawled - currently not indexed`, `2/10` `URL is unknown to Google` (`/tools`, `/ai-info`). **Held `P2-1`**: `website/sitemap.xml` stays at `94` URLs; `6` `CONSOLIDATE_301` merges and remaining `(2026)` title strips deferred until `indexed > 47`.
  - **`P2-2` (Technical & GEO Infrastructure — DEPLOYED & VERIFIED LIVE):**
    - Injected `<script type="speculationrules">` (`"/download*"` excluded alongside `/api/*`, `/order*`, `/login*`, `/dashboard*`, `/delete-account*`, `/checkout/*`, `/uninstall*`, `/welcome*`) across `94` static indexable HTML files + `/download` SSR (`95` endpoints).
    - Added genuine `Accept: text/markdown` content negotiation in `website/server.mjs` (`sendHtml()` + `serveBuffer()`) with RFC `q`-value checks (`q(text/markdown) >= q(text/html)` and `> 0`, never matching `*/*`), `Vary: Accept, Accept-Encoding` (preserving `User-Agent, Sec-CH-UA-Platform` & `private, no-store` on `/download`), and separate `mdRaw` / `W/"md-..."` `mdEtag` / `mdBr` / `mdGz` cache storage.
    - Rendered `6` unique `1200x630` cluster `og:image` PNGs (`og-pricing.png`, `og-tools.png`, `og-guides.png`, `og-setup.png`, `og-solutions.png`, `og-vs.png`) via headless Chrome and updated `<meta property="og:image">`, `<meta property="og:image:alt">`, `<meta name="twitter:image">`, and JSON-LD `"image"` across `83` cluster files.
    - Balanced editorial `<main>` inlinks: `/` (`2 -> 6`), `/terms` (`0 -> 4`), `/privacy` (`2 -> 5`), `/refund` (`3 -> 5`), `/tools` (`0 -> 6`), `/de`, `/fr`, `/es`, `/de/pricing`, `/fr/pricing`, `/es/pricing` (`2 -> 5` each), `/guides/prevent-windows-11-dns-leaks-doh` (`+ /setup/windows-11-wireguard-vpn` -> `10`).
  - **`P2-4a` (Intent-Matched Next-Step Journey Cards — DEPLOYED & VERIFIED LIVE):**
    - Polyfilled `space-y-1.5`, `gap-1.5`, `gap-2.5`, `hover:bg-gray-50` in `website/style.css`; added native dark-theme `.journey-card` CSS on `31` inline-CSS subpages; embedded individually tailored `<aside data-journey-intent="...">` cards across `74` pages (`64` pSEO + `5` core tools + `5` localized leak-tests, keeping `solutions` 5-gram `22.32%` < `30%` and `guides` `17.74%`).
  - **Optional M2 Polish (DEPLOYED & VERIFIED LIVE):** `website/dashboard.html` referral/review controls (`48x48px` + `flex-wrap` + runtime JS `selectPortalReviewRating()`) and `website/vpn-renewal-price-checker.html` `<select>` `min-h-[48px]`.
  - **Blocked / Operator-Gated Inventory (`79.68 / 100 B-`, `15/25`):**
    - `P2-1` (HELD — Stabilization Gate LOCKED `0/94` indexed)
    - `P1-6A` Cloudflare Dashboard Edge Cache Rule (External operator blocker)
    - `P0-6` Live Vultr Option A Rollout (Operator-gated; `~/.ssh` absent; `provision-node.mjs --upgrade` performs destructive reinstall; operator must push updated `infra/node/sweepr_agent.py` + `setup-node.sh` or run non-destructive service restart)
    - `P2-3` (`5/5` `youtubeVideoId: null` in `video-registry.json`, no YouTube OAuth token)
    - `P2-4b` (Off-page DR `0 -> 15+` outreach outside local repo)
    - `P3-1` (GH Release `v2.6.0` lacks Linux assets; `sweepr-vpn-linux` CI artifact is unsigned Tauri; `.deb/.rpm/.AppImage` omitted from `ALLOWED_STATIC_EXTENSIONS`)
    - `P3-2`, `P3-3` (`0` Android PNG screenshots / Play in review; `0` residential `iperf3` logs / GL-MT3000 photos)
    - `P4-1`, `P4-2`, `P4-3` (10 Apple signing secrets absent; no crypto/Monero gateway; no browser extension)
    - `UNVERIFIED #1–#5`: External GSC UI (Manual Actions, Links, Video Pages), CrUX API (insufficient traffic), and Production PSI / Lighthouse Performance Lab (`UNVERIFIED #5` local check executed below).
  - **Local Lighthouse Lab (`13.6.0` on `PORT=18080`) + CDP `PerformanceObserver` (`UNVERIFIED #5` local check):**
    - Lighthouse `13.6.0` (`/` mobile, `/` desktop, `/pricing` mobile, `/pricing` desktop): **Accessibility `100/100`**, **Best Practices `100/100`**, **SEO `100/100`** across all 4 runs (1 informative audit: `label-content-name-mismatch`). Performance category returned `null` (`NO_NAVSTART` on Chrome `158.0.8127.88` due to Chrome 158 emitting `documentLoaderURL: ""` / RenderDocument frame IDs rejected by `TraceProcessor._isNavigationStartOfInterest`).
    - Companion CDP `PerformanceObserver` (`PORT=18080`):
      - `/` Mobile (`412x823`): `FCP 3212 ms`, `LCP 3212 ms`, `CLS 0`, `TBT 120 ms`, `TTFB 2 ms`, `DCL 3016 ms`, `Load 3249 ms`
      - `/` Desktop (`1350x940`): `FCP 180 ms`, `LCP 180 ms`, `CLS 0`, `TBT 3 ms`, `TTFB 6 ms`, `DCL 143 ms`, `Load 275 ms`
      - `/pricing` Mobile (`412x823`): `FCP 128 ms`, `LCP 340 ms`, `CLS 0`, `TBT 0 ms`, `TTFB 2 ms`, `DCL 343 ms`, `Load 344 ms`
      - `/pricing` Desktop (`1350x940`): `FCP 200 ms`, `LCP 200 ms`, `CLS 0`, `TBT 5 ms`, `TTFB 42 ms`, `DCL 186 ms`, `Load 281 ms`
    - Note: Production `https://sweeprvpn.com/` PSI / Lighthouse Performance score remains externally unverified until post-deploy PSI API check with API key or compatible Chrome runner.
  - **Production Deployment, Live Endpoint Verification, GSC & CRM Sync (`2026-12-01`):**
    - **Git & Railway Deploy:** Rebased cleanly onto `origin/main` (`a4d8e07`) -> commit `fcc7afa394bb6f6c31372339c23064bd9eef42b6` pushed to `main`. Railway `sweepr` (`57168e0d-caad-4f1b-99e3-54eb983d599a`) / `sweepr-vpn` (`24b4e08a-0ccb-4cdd-b226-1f4495d11dbc`) deployment `c5888c4e-c2c2-455b-ae36-8c2f030a3470` reached **`SUCCESS` / Online**.
    - **Live `https://sweeprvpn.com/` Verification:**
      - `GET /` -> `200` (`0` `/wireguard-acr-pipeline-state.json`, `0` `/cdn-cgi/`, `<script type="speculationrules">` present)
      - `GET /tools` -> `200`; `GET /delete-account` -> `200` (`<meta name="robots" content="noindex, nofollow">` + `X-Robots-Tag: noindex, nofollow`)
      - `GET /api/proof/live-stats` -> `200` (`ok: true`, `source: "live_node_health"`, `8/8` POPs online, `0` `Infinity`/`418`/`139`)
      - `GET /` (`Accept: text/markdown`) -> `200` (`Content-Type: text/markdown; charset=utf-8`, `Vary: Accept, Accept-Encoding`, `8,020` chars, POP table + specs `<dl>` present, `0` raw entity/chrome leaks)
      - `GET /ai-info` -> `200` (`0` `/cdn-cgi/l/email-protection` links)
      - `GET` all `6` `/og-*.png` -> `200 image/png` (`40,308–55,864` B)
      - `GET` all `13` `PRUNED_410_PATHS` -> `410` (`13/13`)
      - `GET /download` -> `200` (`Cache-Control: private, no-store`, `Vary: User-Agent, Sec-CH-UA-Platform, Accept, Accept-Encoding`)
      - `GET /sitemap.xml` -> `200` (`94` URLs preserved)
    - **GSC Sitemaps & URL Inspection (`sc-domain:sweeprvpn.com`):**
      - `submitGscSitemap('https://sweeprvpn.com/sitemap.xml')` -> `ok: true` (`2026-12-01T15:42:18.158Z`); `listGscSitemaps` -> `submitted: "94"`, `indexed: "0"`, `isPending: true`, `warnings: "0"`, `errors: "0"`.
      - `inspectGscUrl`: `/` (`PASS`, `Submitted and indexed`, `2026-11-27T00:26:50Z`), `/pricing` (`NEUTRAL`, `Crawled - currently not indexed`, `2026-11-10T04:19:44Z`), `/tools` (`NEUTRAL`, `URL is unknown to Google`), `/delete-account` (`NEUTRAL`, `URL is unknown to Google`), `/ai-info` (`NEUTRAL`, `URL is unknown to Google` after initial transient HTTP 500).
    - **Railway CRM SEO Changelog:** `POST https://sweepr-crm-production.up.railway.app/api/crm/seo/changelog` -> **HTTP `200`** (`ok: true`, entry **`id: 250`**, `status: "deployed"`).
