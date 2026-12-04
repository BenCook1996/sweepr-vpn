# `audit/` — SWEEPR VPN Audit Archive

Central folder for every SEO / technical / security / growth audit artefact for `sweeprvpn.com`.
Snapshot taken **2026-12-04**. See [`../handover/handover.md`](../handover/handover.md) for full project context.

## Contents

| Path | What it is |
|---|---|
| [`sweeprvpn-master-seo-audit.html`](sweeprvpn-master-seo-audit.html) | **Master 14-pillar SEO & growth audit dashboard** (self-contained, zero CDN). Interactive grade simulator, 116-route fate matrix, 27 automations, P0–P4 roadmap with diffs, blocker ledger. Verified score **80.70 / 100 (B-), 17/25 workstreams** (baseline 52 / F). |
| [`sweepr-vpn-audit-report.html`](sweepr-vpn-audit-report.html) | Earlier 117-entry route/template audit report (generated 2026-12-03). |
| [`logs/`](logs/) | Snapshots of the root audit logs written by automations: `TECHNICAL_SEO_AUDIT_LOG.md`, `GA4_AND_GSC_WEEKLY_AUDIT_LOG.md`, `KEYWORD_OPPORTUNITIES_AUDIT_LOG.md`, `SECURITY_AUDIT_LOG.md`, `WIREGUARD_AND_ACR_DAILY_AUDIT_LOG.md`, `notes.md`. |
| [`cache/`](cache/) | Copy of the local `.audit-cache/` (per-page audit JSON/MD under `pages/`, `journeys.md`, `tribunal.md`, `viewport-inspection.*`, `manifest.json`, `protected-registry.json`). |

> **Important:** the live audit logs and `notes.md` remain at the **repo root** because GitHub Actions / scripts
> (`daily-seo-pagespeed-audit.mjs`, `cloud-security-audit.mjs`, `weekly-ga4-and-gsc-funnel-audit.mjs`, `daily-wireguard-and-acr-pipeline.mjs`,
> `keyword-research-engine.mjs`) write to those root paths. `audit/logs/` is a point-in-time copy — refresh it when you re-snapshot.

## Viewing the dashboard

```powershell
# from repo root (Node >= 24)
node -e "const http=require('http'),fs=require('fs'),path=require('path'),root=process.cwd();http.createServer((q,s)=>{const p=decodeURIComponent((q.url||'/').split('?')[0]).replace(/^\/+/,'')||'audit/sweeprvpn-master-seo-audit.html';const f=path.resolve(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end('Not found')}s.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});fs.createReadStream(f).pipe(s)}).listen(8787,'127.0.0.1')"
# open http://localhost:8787/  (or /audit/sweeprvpn-master-seo-audit.html)
```

## Rules for editing the master dashboard

1. Keep it **100% self-contained** (no external `<script src>` / `<link href="http…">`); exactly one inline `<script>`.
2. Verify after edits: extract inline script → `new Function(code)` + `node --check`; `VERIFIED_COMPLETED` must equal the genuinely finished set (currently 17/25 → **80.70**). Never inflate.
3. `COPY_STORE` is a JSON blob on one line; re-encode with `JSON.stringify` and escape `<`, `>`, `&` as `\u003c`, `\u003e`, `\u0026` (otherwise the inline script breaks).
4. Pillar scores/weights live in `PILLAR_BASE` + `SIM_TASKS` (boosts). Don't change IDs/weights without recomputing.
5. Re-run `node scripts/ci-seo-quality-gate.mjs` — must print `PASSED`.
