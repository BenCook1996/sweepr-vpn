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

## The two audit reports (both stored here)

| Report | File | Local URL (after `node audit/serve.mjs`) |
|---|---|---|
| **Master SEO Audit Report** — 14-pillar dashboard, grade simulator, roadmap, blocker ledger | [`sweeprvpn-master-seo-audit.html`](sweeprvpn-master-seo-audit.html) | http://localhost:8766/sweeprvpn-master-seo-audit.html |
| **Content, Design & UI/UX Audit Report** — 117 routes/templates (117/117) | [`sweepr-vpn-audit-report.html`](sweepr-vpn-audit-report.html) | http://localhost:8767/sweepr-vpn-audit-report.html |

## Viewing the reports

```powershell
# from repo root (Node >= 24) — serves BOTH files on ports 8766, 8767 and 8787 (127.0.0.1)
node audit/serve.mjs
# custom port(s): node audit/serve.mjs 9000
```
[`serve.mjs`](serve.mjs) is the tracked viewer (replaces the old scratch servers that read the files from the repo root).

## Rules for editing the master dashboard

1. Keep it **100% self-contained** (no external `<script src>` / `<link href="http…">`); exactly one inline `<script>`.
2. Verify after edits: extract inline script → `new Function(code)` + `node --check`; `VERIFIED_COMPLETED` must equal the genuinely finished set (currently 17/25 → **80.70**). Never inflate.
3. `COPY_STORE` is a JSON blob on one line; re-encode with `JSON.stringify` and escape `<`, `>`, `&` as `\u003c`, `\u003e`, `\u0026` (otherwise the inline script breaks).
4. Pillar scores/weights live in `PILLAR_BASE` + `SIM_TASKS` (boosts). Don't change IDs/weights without recomputing.
5. Re-run `node scripts/ci-seo-quality-gate.mjs` — must print `PASSED`.
