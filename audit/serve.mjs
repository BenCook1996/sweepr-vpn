#!/usr/bin/env node
/**
 * Static viewer for the audit dashboards stored in this folder.
 *
 *   node audit/serve.mjs            # listens on 8766, 8767 and 8787 (127.0.0.1)
 *   node audit/serve.mjs 9000       # custom port(s)
 *
 * http://localhost:8766/sweeprvpn-master-seo-audit.html      Master SEO Audit & Remediation Dashboard (14 pillars, grade simulator)
 * http://localhost:8767/sweepr-vpn-audit-report.html         Content, Design & UI/UX Audit Report (117 routes/templates)
 * Both files are served on every port. "/" shows the master dashboard on 8766/8787 and the UX report on 8767.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const FILES = new Set(['sweeprvpn-master-seo-audit.html', 'sweepr-vpn-audit-report.html']);
const ports = process.argv.slice(2).map(Number).filter(Boolean);
const PORTS = ports.length ? ports : [8766, 8767, 8787];

for (const port of PORTS) {
  http
    .createServer((req, res) => {
      let name = decodeURIComponent((req.url || '/').split('?')[0]).replace(/^\/+/, '').replace(/^audit\//, '');
      if (!name) name = port === 8767 ? 'sweepr-vpn-audit-report.html' : 'sweeprvpn-master-seo-audit.html';
      if (!FILES.has(name)) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Not found. Try /sweeprvpn-master-seo-audit.html or /sweepr-vpn-audit-report.html');
      }
      fs.readFile(path.join(DIR, name), (err, data) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
          return res.end('Error reading ' + name + ': ' + err.message);
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(data);
      });
    })
    .on('error', (e) => console.error(`Port ${port}: ${e.code || e.message}`))
    .listen(port, '127.0.0.1', () => console.log(`Audit viewer: http://localhost:${port}/`));
}
