import http from 'node:http';
import tls from 'node:tls';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { SweeprCrmClient } from './sweepr-client.mjs';
import { VPN_ANDROID_HTML } from './vpn-mobile-ui.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SAFE_STATIC_ROOT = path.resolve(__dirname) + path.sep;
const rootEnvPath = path.join(__dirname, '..', '.env');
if (typeof process.loadEnvFile === 'function') {
  if (fs.existsSync(rootEnvPath)) {
    try { process.loadEnvFile(rootEnvPath); } catch {}
  }
}

const PORT = Number(process.env.PORT) || 8080;
const PUBLIC_URL = (process.env.PUBLIC_URL || `http://localhost:${PORT}`).replace(/\/+$/, '');
const SWEEPR_CRM_URL = (process.env.SWEEPR_CRM_URL || 'http://localhost:8788').replace(/\/+$/, '');
const SWEEPR_CRM_API_KEY = (process.env.SWEEPR_CRM_API_KEY || '').trim();
const ALLOW_DEMO_ACCOUNT = process.env.ALLOW_DEMO_ACCOUNT === 'true' && process.env.NODE_ENV !== 'production';
const APP_REVIEW_DEMO_EMAIL = String(process.env.APP_REVIEW_DEMO_EMAIL || '').trim().toLowerCase();
const APP_REVIEW_DEMO_KEY = String(process.env.APP_REVIEW_DEMO_KEY || '').trim().toUpperCase();
const ENV_SESSION_SECRET = (process.env.SESSION_SECRET || '').trim();
if (process.env.NODE_ENV === 'production' && !ENV_SESSION_SECRET) {
  console.error('[FATAL] SESSION_SECRET must be explicitly configured in production.');
  process.exit(1);
}
const SESSION_SECRET = ENV_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TRUST_PROXY = process.env.TRUST_PROXY === 'true' || Boolean(process.env.RAILWAY_ENVIRONMENT);
const MAX_BODY_BYTES = 64 * 1024;
const MAX_LOCAL_ACCOUNTS = 10000;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,63}$/;
const HIGH_ENTROPY_LICENSE_KEY_RE = /^SWEEPR-[A-Z0-9]{2,8}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/i;

const COMMON_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Content-Security-Policy': "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; script-src 'self' 'unsafe-inline' https://js.stripe.com https://pay.google.com https://www.googletagmanager.com https://www.google-analytics.com https://challenges.cloudflare.com",
  'X-Sweepr-Api-Version': '2026-10'
};

const ALLOWED_STATIC_EXTENSIONS = new Set([
  '.html',
  '.css',
  '.js',
  '.xml',
  '.txt',
  '.svg',
  '.png',
  '.webp',
  '.avif',
  '.ico',
  '.woff2',
  '.woff',
  '.ttf',
  '.exe',
  '.dmg',
  '.apk',
  '.deb',
  '.rpm',
  '.appimage',
  '.mobileconfig'
]);

const BLOCKED_STATIC_FILES = new Set([
  'server.mjs',
  'sweepr-client.mjs',
  'vpn-mobile-ui.mjs',
  'package.json',
  'package-lock.json',
  'railway.json',
  'outreach-seed.json',
  'indexing-queue.json',
  'daily-seo-pages-state.json',
  'keyword-opportunities.json',
  'keyword-research-cache.json',
  'serp-cache.json',
  'seo-strategy-performance-ledger.json',
  'gsc-ga4-latest-snapshot.json',
  'pillar-enrichment-state.json',
  'wireguard-acr-pipeline-state.json'
]);

const crm = new SweeprCrmClient({ projectId: 'vpn', crmUrl: SWEEPR_CRM_URL, apiKey: SWEEPR_CRM_API_KEY });
const BOT_UA_RE = /googlebot|google-inspectiontool|googleother|adsbot-google|bingbot|gptbot|oai-searchbot|chatgpt-user|claudebot|anthropic-ai|perplexitybot|applebot|duckduckbot|yandexbot/i;

function normalizeEmail(raw) {
  const str = String(raw || '').normalize('NFC').trim().toLowerCase();
  if (!str || str.length > 254 || !/^[\x20-\x7E]+$/.test(str)) return '';
  if (str.normalize('NFKC') !== str) return '';
  return str;
}

function isValidEmail(email) {
  if (typeof email !== 'string' || email.length > 254) return false;
  const norm = normalizeEmail(email);
  return Boolean(norm && norm === email.trim().toLowerCase() && EMAIL_REGEX.test(norm));
}

function safeCompareStrings(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) return false;
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function hasValidCrmServiceKey(req) {
  const provided = String(
    req?.headers?.['x-sweepr-api-key'] ||
    req?.headers?.['x-crm-api-key'] ||
    req?.headers?.['x-sweepr-service-key'] ||
    ''
  ).trim();
  return Boolean(SWEEPR_CRM_API_KEY && provided && safeCompareStrings(provided, SWEEPR_CRM_API_KEY));
}

function maskEmailAddress(email) {
  const clean = normalizeEmail(email);
  const [local, domain] = clean.split('@');
  if (!local || !domain) return '';
  if (local.length <= 2) return `${local[0]}***@${domain}`;
  return `${local[0]}***${local[local.length - 1]}@${domain}`;
}

function canonicalizeEmailForAntiAbuse(email) {
  const clean = normalizeEmail(email);
  const [rawLocal, rawDomain] = clean.split('@');
  if (!rawLocal || !rawDomain) return clean;
  let local = rawLocal.split('+')[0];
  const domain = rawDomain === 'googlemail.com' ? 'gmail.com' : rawDomain;
  if (domain === 'gmail.com') {
    local = local.replace(/\./g, '');
  }
  return `${local}@${domain}`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveTrustedOrigin(req) {
  const allowedOrigins = new Set([
    PUBLIC_URL,
    'https://sweeprvpn.com',
    'https://www.sweeprvpn.com',
    'https://app.sweeprvpn.local',
    'http://app.sweeprvpn.local',
    'tauri://localhost',
    'http://tauri.localhost',
    'https://tauri.localhost',
    `http://localhost:${PORT}`,
    `http://127.0.0.1:${PORT}`,
    'http://localhost:8788',
    'http://127.0.0.1:8788'
  ]);
  const rawOrigin = String(req?.headers?.origin || '').trim().replace(/\/+$/, '');
  if (rawOrigin === 'null') return '';
  if (rawOrigin && (allowedOrigins.has(rawOrigin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawOrigin))) {
    return rawOrigin;
  }
  const host = String(req?.headers?.host || '').trim();
  const proto = req?.headers?.['x-forwarded-proto'] === 'https' || PUBLIC_URL.startsWith('https://') ? 'https' : 'http';
  if (host) {
    const candidate = `${proto}://${host}`;
    if (allowedOrigins.has(candidate) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(candidate)) return candidate;
  }
  return PUBLIC_URL;
}

function isSameOriginOrTrusted(req) {
  const fetchSite = req?.headers?.['sec-fetch-site'];
  if (fetchSite === 'cross-site' || fetchSite === 'same-site' || fetchSite === 'none') return false;

  const rawOrigin = req?.headers?.origin;
  if (rawOrigin === 'null') return false;
  if (rawOrigin) {
    const trusted = resolveTrustedOrigin(req);
    if (!trusted) return false;
    return rawOrigin.replace(/\/+$/, '') === trusted.replace(/\/+$/, '');
  }
  if (fetchSite === 'same-origin') {
    return true;
  }
  const rawReferer = String(req?.headers?.referer || '').trim();
  if (rawReferer) {
    const trusted = resolveTrustedOrigin(req);
    if (trusted && (rawReferer === trusted || rawReferer.startsWith(trusted.replace(/\/+$/, '') + '/'))) {
      return true;
    }
  }
  const ct = String(req?.headers?.['content-type'] || '').toLowerCase();
  return !fetchSite && (Boolean(req?.headers?.['x-requested-with']) || ct.startsWith('application/json'));
}

function isPrivateOrLoopbackIp(ip) {
  const clean = String(ip || '').trim().toLowerCase().replace(/^::ffff:/, '');
  if (!clean) return true;
  if (clean === '127.0.0.1' || clean === '::1' || clean === 'localhost' || clean.startsWith('127.')) return true;
  if (clean.startsWith('10.') || clean.startsWith('192.168.') || clean.startsWith('169.254.')) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(clean)) return true;
  if (clean.startsWith('fc') || clean.startsWith('fd') || clean.startsWith('fe80:')) return true;
  return false;
}

function isDirectLocalhostSocket(req) {
  if (TRUST_PROXY) return false;
  const remoteAddr = String(req?.socket?.remoteAddress || '').trim();
  return remoteAddr === '127.0.0.1' || remoteAddr === '::1' || remoteAddr === '::ffff:127.0.0.1';
}

function hasValidCloudflareHeaders(req) {
  if (process.env.TRUST_CLOUDFLARE !== 'true') return false;
  const cfRay = String(req?.headers?.['cf-ray'] || '').trim();
  return /^[0-9a-f]{16}-[A-Z]{3}$/i.test(cfRay);
}

function getClientIp(req) {
  if (TRUST_PROXY) {
    if (hasValidCloudflareHeaders(req)) {
      const cfIp = String(req.headers['cf-connecting-ip'] || '').trim();
      if (cfIp && /^[0-9a-fA-F.:]{3,45}$/.test(cfIp) && !isPrivateOrLoopbackIp(cfIp)) return cfIp;
    }
    const xff = String(req.headers['x-forwarded-for'] || '').trim();
    if (xff) {
      const parts = xff.split(',').map((s) => s.trim()).filter((ip) => /^[0-9a-fA-F.:]{3,45}$/.test(ip) && !isPrivateOrLoopbackIp(ip));
      if (parts.length > 0) return parts[parts.length - 1];
    }
  }
  return String(req.socket?.remoteAddress || '127.0.0.1').trim();
}

function render404Html(reqPath = '') {
  const safePath = escapeHtml(String(reqPath || '').slice(0, 120));
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="color-scheme" content="light">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>404 — Page Not Found | SWEEPR VPN</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=5">
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#fafafa;color:#111827;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px}
    .card{background:#ffffff;border:1px solid #e5e7eb;border-radius:16px;box-shadow:0 12px 32px -10px rgba(15,23,42,.08);max-width:560px;width:100%;padding:32px 26px;display:flex;flex-direction:column;gap:16px}
    .badge{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:700;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;align-self:flex-start}
    h1{font-size:26px;font-weight:800;letter-spacing:-.02em;color:#111827}
    p{font-size:15px;color:#4b5563;line-height:1.6}
    code{background:#f3f4f6;color:#065f46;padding:2px 6px;border-radius:6px;font-size:13px;word-break:break-all}
    .links{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:4px}
    .btn{min-height:48px;display:inline-flex;align-items:center;justify-content:center;padding:12px 16px;border-radius:10px;font-size:14px;font-weight:700;text-decoration:none;border:1px solid #d1d5db;background:#f9fafb;color:#111827}
    .btn-primary{background:#047857;color:#ffffff;border-color:#047857}
    .footer{margin-top:6px;padding-top:14px;border-top:1px solid #e5e7eb;font-size:12.5px;color:#6b7280;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px}
    .footer a{color:#047857;font-weight:600;text-decoration:underline}
  </style>
</head>
<body>
  <main class="card">
    <div class="badge">HTTP 404 &bull; ROUTE NOT FOUND</div>
    <h1>Page Not Found</h1>
    <p>We could not find ${safePath ? `<code>${safePath}</code>` : 'that page'} on <strong>sweeprvpn.com</strong>. It may have moved or never existed.</p>
    <nav class="links" aria-label="Recovery navigation">
      <a href="/" class="btn btn-primary">Return Home</a>
      <a href="/download" class="btn">Download SWEEPR VPN</a>
      <a href="/support" class="btn">Support Center</a>
      <a href="/login" class="btn">Customer Portal</a>
    </nav>
    <footer class="footer">
      <span>&copy; 2026 SWEEPR VPN (UK Sole Trader)</span>
      <span><!--email_off--><a href="mailto:support@sweeprvpn.com">support@sweeprvpn.com</a><!--/email_off--></span>
    </footer>
  </main>
</body>
</html>`;
}

function send404Html(res, reqPath = '') {
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow', ...COMMON_SECURITY_HEADERS });
  res.end(render404Html(reqPath));
}

const accountAuthFailures = new Map();
const consumedOtpDigests = new Map();
const ACCOUNT_LOCKOUT_MAX_ATTEMPTS = 8;
const ACCOUNT_LOCKOUT_WINDOW_MS = 15 * 60 * 1000;

function isAccountAuthLockedOut(identifier) {
  const key = normalizeEmail(identifier) || String(identifier || '').trim().toUpperCase().slice(0, 64);
  if (!key) return false;
  const entry = accountAuthFailures.get(key);
  if (!entry) return false;
  if (Date.now() > entry.expiresAt) {
    accountAuthFailures.delete(key);
    return false;
  }
  return entry.attempts >= ACCOUNT_LOCKOUT_MAX_ATTEMPTS;
}

function recordAccountAuthFailure(identifier) {
  const key = normalizeEmail(identifier) || String(identifier || '').trim().toUpperCase().slice(0, 64);
  if (!key) return;
  const now = Date.now();
  const existing = accountAuthFailures.get(key);
  if (!existing || now > existing.expiresAt) {
    setBoundedMap(accountAuthFailures, key, { attempts: 1, expiresAt: now + ACCOUNT_LOCKOUT_WINDOW_MS }, 5000);
  } else {
    existing.attempts += 1;
    existing.expiresAt = now + ACCOUNT_LOCKOUT_WINDOW_MS;
  }
}

function clearAccountAuthFailures(identifier) {
  const key = normalizeEmail(identifier) || String(identifier || '').trim().toUpperCase().slice(0, 64);
  if (key) accountAuthFailures.delete(key);
}

function isOtpReplayOrMarkConsumed(email, code, markConsumed = false) {
  const normEmail = normalizeEmail(email);
  const cleanCode = String(code || '').trim();
  if (!normEmail || !cleanCode) return false;
  const digest = crypto.createHash('sha256').update(`${normEmail}:${cleanCode}`).digest('hex');
  const now = Date.now();
  const exp = consumedOtpDigests.get(digest);
  if (exp && now <= exp) {
    return true;
  }
  if (exp && now > exp) {
    consumedOtpDigests.delete(digest);
  }
  if (markConsumed) {
    setBoundedMap(consumedOtpDigests, digest, now + 10 * 60 * 1000, 5000);
  }
  return false;
}

function setBoundedMap(map, key, val, maxEntries = 5000) {
  if (!map.has(key) && map.size >= maxEntries) {
    const now = Date.now();
    for (const [k, v] of map.entries()) {
      if (v && typeof v === 'object' && v.expiresAt && now > v.expiresAt) {
        map.delete(k);
      }
    }
    while (map.size >= maxEntries) {
      const oldestKey = map.keys().next().value;
      if (oldestKey === undefined) break;
      map.delete(oldestKey);
    }
  }
  map.set(key, val);
}

const rateLimitBuckets = new Map();
const MAX_RATE_BUCKETS = 10000;
function checkRateLimit(req, bucketName, maxRequests = 30, windowMs = 60000) {
  const ip = getClientIp(req);
  const key = `${bucketName}:${ip}`;
  const now = Date.now();
  let entry = rateLimitBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    if (rateLimitBuckets.size >= MAX_RATE_BUCKETS) {
      for (const [k, v] of rateLimitBuckets.entries()) {
        if (now > v.resetAt) rateLimitBuckets.delete(k);
      }
      if (rateLimitBuckets.size >= MAX_RATE_BUCKETS) {
        for (const [k, v] of rateLimitBuckets.entries()) {
          if (v.count <= 1) {
            rateLimitBuckets.delete(k);
            if (rateLimitBuckets.size < 9000) break;
          }
        }
      }
      if (rateLimitBuckets.size >= MAX_RATE_BUCKETS) {
        const oldestKey = rateLimitBuckets.keys().next().value;
        if (oldestKey) rateLimitBuckets.delete(oldestKey);
      }
    }
    entry = { count: 0, resetAt: now + windowMs };
    rateLimitBuckets.set(key, entry);
  }
  entry.count += 1;
  return entry.count <= maxRequests;
}

// AES-256-GCM encrypted live Stripe credentials for SWEEPR VPN (acct_1USluy0Fq96R9TfN), keyed by CRM_ADMIN_PASSWORD
const ENCRYPTED_LIVE_SK =
  'b69e8d08228536390a88f032:d3262e7ee59be48f9dfb5448e995ba20:59c4ee424575c26bbee1691fae0a52663a26aa3245fbaa86c169ca4b8509334df7c9f52a91c77d6bf267c9d25560c7e7e3bb95d4cc32af2b26ae861553d588cf974135928391d5a176db06caed63f054a4a3696a2a15bb6c9f74ca45185da8d1aa64daf92e02a3d8fc1ffd';
const ENCRYPTED_LIVE_WHSEC =
  '2331ea8dc0639222a52fc494:e221342ced4b76c725adcd5a9ffa39ed:da898f00038b99af5ffa2da5af3bb8cdd75e66db2bbecb1da54a1e969741a6a1603a685d8906';

function decryptWithAdminKey(payload) {
  const adminSecret = (process.env.CRM_ADMIN_PASSWORD || '').trim();
  if (!payload || !adminSecret) return '';
  try {
    if (payload.startsWith('v2:')) {
      const [, saltHex, ivHex, tagHex, encHex] = payload.split(':');
      const key = crypto.scryptSync(adminSecret, Buffer.from(saltHex, 'hex'), 32, { N: 16384, r: 8, p: 1 });
      const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivHex, 'hex'));
      decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
      const out = Buffer.concat([decipher.update(Buffer.from(encHex, 'hex')), decipher.final()]).toString('utf8');
      if (out) return out;
    }
    const [ivHex, tagHex, encHex] = payload.split(':');
    const key = crypto.createHash('sha256').update(adminSecret).digest();
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivHex, 'hex'));
    decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
    const out = Buffer.concat([decipher.update(Buffer.from(encHex, 'hex')), decipher.final()]).toString('utf8');
    if (out) return out;
  } catch {}
  return '';
}

function resolveStripeSecretKey() {
  const envKey = (process.env.STRIPE_SECRET_KEY || process.env.VPN_STRIPE_SECRET_KEY || '').trim();
  if (
    envKey.startsWith('sk_live_') ||
    envKey.startsWith('rk_live_') ||
    envKey.startsWith('sk_test_') ||
    envKey.startsWith('rk_test_')
  ) {
    return envKey;
  }
  const dec = decryptWithAdminKey(ENCRYPTED_LIVE_SK);
  if (dec.startsWith('sk_live_') || dec.startsWith('rk_live_')) return dec;
  return '';
}

const STRIPE_SECRET_KEY = resolveStripeSecretKey();
const IS_LIVE_STRIPE = STRIPE_SECRET_KEY.startsWith('sk_live_') || STRIPE_SECRET_KEY.startsWith('rk_live_');

function resolveStripeWebhookSecret() {
  const envWh = (process.env.STRIPE_WEBHOOK_SECRET || process.env.VPN_STRIPE_WEBHOOK_SECRET || '').trim();
  if (envWh.startsWith('whsec_')) return envWh;
  if (IS_LIVE_STRIPE) {
    const dec = decryptWithAdminKey(ENCRYPTED_LIVE_WHSEC);
    if (dec.startsWith('whsec_')) return dec;
  }
  return '';
}

const STRIPE_WEBHOOK_SECRET = resolveStripeWebhookSecret();
const STRIPE_PUBLISHABLE_KEY =
  (process.env.STRIPE_PUBLISHABLE_KEY || process.env.VPN_STRIPE_PUBLISHABLE_KEY || '').trim() ||
  'pk_live_51USluy0Fq96R9TfNKN5dZ8iZDY8fTi6yOqTRZE5ZiRihuzacDtvYRQx6ZpjysI9ez17JIvg8F7JvtGRVxH6Ck4IP00HdlO2xUF';

const STRIPE_PRODUCT_MAIN = (process.env.STRIPE_PRODUCT_MAIN || 'prod_VTjdG0sise8wG8').trim();
const STRIPE_PRODUCT_WIFI_RADAR = (process.env.STRIPE_PRODUCT_WIFI_RADAR || 'prod_VTjdnQaDaWKags').trim();
const STRIPE_PRICE_ANNUAL = (process.env.STRIPE_PRICE_ANNUAL || 'price_1UT7Vl0Fq96R9TfN0smzMLKF').trim();
const STRIPE_PRICE_SIX_MONTH = (process.env.STRIPE_PRICE_SIX_MONTH || 'price_1UT7Vl0Fq96R9TfNNPyzSXY1').trim();
const STRIPE_PRICE_MONTHLY = (process.env.STRIPE_PRICE_MONTHLY || 'price_1UT7Vl0Fq96R9TfNFaC0Frsm').trim();
const STRIPE_COUPON = (process.env.STRIPE_COUPON || 'sweepr_intro_gbp_1050').trim();

// ============================================================================
// Multi-Currency Geo-Pricing Engine (Exact match to pricing-config.js)
// ============================================================================
const PRICING_BY_CURRENCY = {
  gbp: { currency: 'gbp', symbol: '£', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 7499, sixMonthAmount: 4899, monthlyAmount: 1249, introMonthlyAmount: 199, wifiRadarAnnualAmount: 1499, wifiRadarSixMonthAmount: 999, wifiRadarMonthlyAmount: 199 },
  usd: { currency: 'usd', symbol: '$', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 9599, sixMonthAmount: 6199, monthlyAmount: 1599, introMonthlyAmount: 299, wifiRadarAnnualAmount: 1999, wifiRadarSixMonthAmount: 1299, wifiRadarMonthlyAmount: 299 },
  eur: { currency: 'eur', symbol: '€', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 8999, sixMonthAmount: 5899, monthlyAmount: 1499, introMonthlyAmount: 299, wifiRadarAnnualAmount: 1799, wifiRadarSixMonthAmount: 1199, wifiRadarMonthlyAmount: 249 },
  cad: { currency: 'cad', symbol: 'CA$', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 13199, sixMonthAmount: 8599, monthlyAmount: 2199, introMonthlyAmount: 399, wifiRadarAnnualAmount: 2699, wifiRadarSixMonthAmount: 1799, wifiRadarMonthlyAmount: 349 },
  aud: { currency: 'aud', symbol: 'A$', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 14999, sixMonthAmount: 9799, monthlyAmount: 2499, introMonthlyAmount: 399, wifiRadarAnnualAmount: 2999, wifiRadarSixMonthAmount: 1999, wifiRadarMonthlyAmount: 399 },
  chf: { currency: 'chf', symbol: 'CHF ', symbolPosition: 'prefix', zeroDecimal: false, annualAmount: 8399, sixMonthAmount: 5499, monthlyAmount: 1399, introMonthlyAmount: 299, wifiRadarAnnualAmount: 1699, wifiRadarSixMonthAmount: 1099, wifiRadarMonthlyAmount: 249 },
  jpy: { currency: 'jpy', symbol: '¥', symbolPosition: 'prefix', zeroDecimal: true, annualAmount: 14999, sixMonthAmount: 9799, monthlyAmount: 2499, introMonthlyAmount: 399, wifiRadarAnnualAmount: 2999, wifiRadarSixMonthAmount: 1999, wifiRadarMonthlyAmount: 399 }
};

const COUNTRY_TO_CURRENCY = {
  GB: 'gbp', UK: 'gbp', IM: 'gbp', JE: 'gbp', GG: 'gbp',
  US: 'usd', PR: 'usd', GU: 'usd', VI: 'usd',
  CA: 'cad', AU: 'aud', NZ: 'aud', CH: 'chf', LI: 'chf', JP: 'jpy',
  DE: 'eur', FR: 'eur', ES: 'eur', IT: 'eur', NL: 'eur', BE: 'eur', AT: 'eur', IE: 'eur', PT: 'eur', FI: 'eur', GR: 'eur', LU: 'eur'
};

const COUNTRY_TO_LANG = {
  DE: 'de', AT: 'de', CH: 'de', FR: 'fr', BE: 'fr', ES: 'es', MX: 'es', IT: 'it', PT: 'pt', BR: 'pt', NL: 'nl', JP: 'ja'
};

function countryToFlag(countryCode) {
  const cc = (countryCode || 'GB').toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return '🇬🇧';
  return String.fromCodePoint(...[...cc].map((c) => 0x1f1e6 - 65 + c.charCodeAt(0)));
}

function formatAmount(amountMinor, cfg) {
  const numStr = cfg.zeroDecimal
    ? Math.round(amountMinor).toLocaleString('en-US')
    : (amountMinor / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return cfg.symbolPosition === 'suffix' ? `${numStr}${cfg.symbol}` : `${cfg.symbol}${numStr}`;
}

function formatStripeAmount(amountMinor, currency = 'gbp') {
  const currKey = String(currency || 'gbp').trim().toLowerCase();
  const cfg = Object.prototype.hasOwnProperty.call(PRICING_BY_CURRENCY, currKey)
    ? PRICING_BY_CURRENCY[currKey]
    : { symbol: `${currKey.toUpperCase()} `, symbolPosition: 'prefix', zeroDecimal: currKey === 'jpy' };
  return formatAmount(Number(amountMinor || 0), cfg);
}

function buildLocalizedPricing(countryCode = 'GB', overrideCurrency) {
  const cc = /^[A-Z]{2}$/i.test(String(countryCode || '')) ? String(countryCode).toUpperCase() : 'GB';
  const rawCurr = String(overrideCurrency || COUNTRY_TO_CURRENCY[cc] || 'gbp').trim().toLowerCase();
  const currKey = Object.prototype.hasOwnProperty.call(PRICING_BY_CURRENCY, rawCurr) ? rawCurr : 'gbp';
  const cfg = PRICING_BY_CURRENCY[currKey];

  const divisor = cfg.zeroDecimal ? 1 : 100;
  const annualMonthlyEq = Math.round(cfg.annualAmount / 12);
  const sixMonthMonthlyEq = Math.round(cfg.sixMonthAmount / 6);

  const fullYearAtMonthly = cfg.monthlyAmount * 12;
  const annualSavingsAmount = Math.max(0, fullYearAtMonthly - cfg.annualAmount);
  const sixMonthsAtMonthly = cfg.monthlyAmount * 6;
  const sixMonthSavingsAmount = Math.max(0, sixMonthsAtMonthly - cfg.sixMonthAmount);
  const introSavingsAmount = Math.max(0, cfg.monthlyAmount - cfg.introMonthlyAmount);

  const radarAnnualMonthlyEq = Math.round(cfg.wifiRadarAnnualAmount / 12);
  const radarSixMonthMonthlyEq = Math.round(cfg.wifiRadarSixMonthAmount / 6);

  return {
    country: cc,
    countryFlag: countryToFlag(cc),
    language: COUNTRY_TO_LANG[cc] || 'en',
    currency: cfg.currency,
    currencyCode: cfg.currency.toUpperCase(),
    symbol: cfg.symbol,
    symbolPosition: cfg.symbolPosition,
    zeroDecimal: cfg.zeroDecimal,
    divisor,
    annualAmount: cfg.annualAmount,
    sixMonthAmount: cfg.sixMonthAmount,
    monthlyAmount: cfg.monthlyAmount,
    introMonthlyAmount: cfg.introMonthlyAmount,
    annualMonthlyEqAmount: annualMonthlyEq,
    sixMonthMonthlyEqAmount: sixMonthMonthlyEq,
    annualSavingsAmount,
    sixMonthSavingsAmount,
    introSavingsAmount,
    annualSavingsPercent: 50,
    sixMonthSavingsPercent: 35,
    annualFormatted: formatAmount(cfg.annualAmount, cfg),
    sixMonthFormatted: formatAmount(cfg.sixMonthAmount, cfg),
    monthlyFormatted: formatAmount(cfg.monthlyAmount, cfg),
    introMonthlyFormatted: formatAmount(cfg.introMonthlyAmount, cfg),
    annualMonthlyEqFormatted: formatAmount(annualMonthlyEq, cfg),
    sixMonthMonthlyEqFormatted: formatAmount(sixMonthMonthlyEq, cfg),
    annualSavingsFormatted: formatAmount(annualSavingsAmount, cfg),
    sixMonthSavingsFormatted: formatAmount(sixMonthSavingsAmount, cfg),
    introSavingsFormatted: formatAmount(introSavingsAmount, cfg),
    fullYearAtMonthlyFormatted: formatAmount(fullYearAtMonthly, cfg),
    sixMonthsAtMonthlyFormatted: formatAmount(sixMonthsAtMonthly, cfg),
    wifiRadarAnnualAmount: cfg.wifiRadarAnnualAmount,
    wifiRadarSixMonthAmount: cfg.wifiRadarSixMonthAmount,
    wifiRadarMonthlyAmount: cfg.wifiRadarMonthlyAmount,
    wifiRadarAnnualFormatted: formatAmount(cfg.wifiRadarAnnualAmount, cfg),
    wifiRadarSixMonthFormatted: formatAmount(cfg.wifiRadarSixMonthAmount, cfg),
    wifiRadarMonthlyFormatted: formatAmount(cfg.wifiRadarMonthlyAmount, cfg),
    wifiRadarAnnualMonthlyEqFormatted: formatAmount(radarAnnualMonthlyEq, cfg),
    wifiRadarSixMonthMonthlyEqFormatted: formatAmount(radarSixMonthMonthlyEq, cfg)
  };
}

function resolvePricingForRequest(req, parsedUrl, body = {}) {
  const qCountry = parsedUrl?.searchParams?.get('country') || body?.country;
  const qCurrency = parsedUrl?.searchParams?.get('currency') || body?.currency;
  // Only trust CDN/proxy geo-IP headers when running behind a verified reverse proxy (TRUST_PROXY=true)
  const headerCountry = TRUST_PROXY
    ? (req.headers['cf-ipcountry'] || req.headers['x-vercel-ip-country'] || 'GB')
    : 'GB';
  const rawCountry = String(qCountry || headerCountry || 'GB').trim().toUpperCase();
  const country = /^[A-Z]{2}$/.test(rawCountry) ? rawCountry : 'GB';
  return buildLocalizedPricing(country, qCurrency);
}

// ============================================================================
// Direct Stripe REST API Helper (Pinned to 2024-06-20 for PaymentIntent expand)
// ============================================================================
function flattenStripeParams(obj, prefix = '', res = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj || {})) {
    if (v === undefined || v === null) continue;
    const keyName = prefix ? `${prefix}[${k}]` : k;
    if (Array.isArray(v)) {
      v.forEach((item, idx) => {
        if (typeof item === 'object' && item !== null) {
          flattenStripeParams(item, `${keyName}[${idx}]`, res);
        } else if (item !== undefined && item !== null) {
          res.append(`${keyName}[${idx}]`, String(item));
        }
      });
    } else if (typeof v === 'object') {
      flattenStripeParams(v, keyName, res);
    } else {
      res.append(keyName, String(v));
    }
  }
  return res;
}

async function stripeRequest(method, endpoint, params, idempotencyKey = '') {
  if (!STRIPE_SECRET_KEY) {
    throw new Error('Stripe is not configured on this server.');
  }
  const cleanEndpoint = endpoint.replace(/^\/+/, '');
  let url = `https://api.stripe.com/v1/${cleanEndpoint}`;
  const headers = {
    Authorization: `Bearer ${STRIPE_SECRET_KEY}`,
    'Stripe-Version': '2024-06-20',
    ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
    'User-Agent': 'SweeprVPN/2.5 (+https://sweeprvpn.com)'
  };
  const fetchOpts = { method, headers, signal: AbortSignal.timeout(12000) };

  if (params && Object.keys(params).length > 0) {
    const encoded = flattenStripeParams(params).toString();
    if (method === 'GET' || method === 'DELETE') {
      url += (url.includes('?') ? '&' : '?') + encoded;
    } else {
      headers['Content-Type'] = 'application/x-www-form-urlencoded';
      fetchOpts.body = encoded;
    }
  }

  let res;
  for (let attempt = 0; attempt < 3; attempt++) {
    res = await fetch(url, { ...fetchOpts, signal: AbortSignal.timeout(12000) });
    if (res.status !== 429 && res.status < 502) break;
    if (method !== 'GET' && !idempotencyKey) break;
    await new Promise((r) => setTimeout(r, 150 * Math.pow(2, attempt) + Math.random() * 80));
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error?.message || `Stripe error (${res.status})`);
    err.code = data?.error?.code;
    err.type = data?.error?.type;
    err.status = res.status;
    throw err;
  }
  return data;
}

let cachedMainProductId = STRIPE_PRODUCT_MAIN || null;
async function getStripeProductId() {
  if (cachedMainProductId) return cachedMainProductId;
  const list = await stripeRequest('GET', 'products', { active: true, limit: 10 });
  const match = (list.data || []).find((p) => /vpn/i.test(p.name)) || (list.data || [])[0];
  if (match) {
    cachedMainProductId = match.id;
    return match.id;
  }
  const created = await stripeRequest('POST', 'products', {
    name: 'SWEEPR VPN Pro',
    description: 'SWEEPR VPN Pro — High-Speed Private Wi-Fi Encryption, ISP Throttling Protection & Zero-Logs Privacy (Up to 3 Devices — Desktop or Mobile)'
  });
  cachedMainProductId = created.id;
  return created.id;
}

let cachedWifiRadarProductId = STRIPE_PRODUCT_WIFI_RADAR || null;
async function getStripeWifiRadarProductId() {
  if (cachedWifiRadarProductId) return cachedWifiRadarProductId;
  try {
    const list = await stripeRequest('GET', 'products', { active: true, limit: 20 });
    const match = (list.data || []).find((p) => /radar|smart-tv/i.test(p.name));
    if (match) {
      cachedWifiRadarProductId = match.id;
      return match.id;
    }
    const created = await stripeRequest('POST', 'products', {
      name: 'SWEEPR Wi-Fi Radar & Smart-TV Shield',
      description: 'Live home Wi-Fi intruder alerts, unknown device detection & Smart-TV tracking protection add-on'
    });
    cachedWifiRadarProductId = created.id;
    return created.id;
  } catch {
    return getStripeProductId();
  }
}

const cachedIntroCoupons = new Map();
async function getOrCreateIntroCoupon(currency, discountAmount) {
  const normCurr = (currency || 'gbp').toLowerCase();
  const couponId = `sweepr_intro_${normCurr}_${discountAmount}`;
  if (cachedIntroCoupons.has(couponId)) return cachedIntroCoupons.get(couponId);
  try {
    const existing = await stripeRequest('GET', `coupons/${encodeURIComponent(couponId)}`);
    if (existing && existing.id) {
      cachedIntroCoupons.set(couponId, existing.id);
      return existing.id;
    }
  } catch {}
  try {
    const created = await stripeRequest('POST', 'coupons', {
      id: couponId,
      currency: normCurr,
      amount_off: discountAmount,
      duration: 'once',
      name: 'Introductory 1st-Month Offer'
    });
    cachedIntroCoupons.set(couponId, created.id);
    return created.id;
  } catch {
    return STRIPE_COUPON;
  }
}

function verifyStripeWebhookSignature(rawBody, sigHeader, secret, toleranceSeconds = 300) {
  if (!sigHeader || !secret) return false;
  const parts = sigHeader.split(',').reduce((acc, part) => {
    const [k, v] = part.trim().split('=');
    if (k && v) {
      if (!acc[k]) acc[k] = [];
      acc[k].push(v);
    }
    return acc;
  }, {});
  const timestamp = parts.t && parts.t[0];
  const signatures = parts.v1 || [];
  if (!timestamp || signatures.length === 0) return false;
  const tsNum = Number(timestamp);
  const nowSec = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(tsNum) || (toleranceSeconds > 0 && Math.abs(nowSec - tsNum) > toleranceSeconds)) {
    return false;
  }
  const signedPayload = `${timestamp}.${rawBody}`;
  const expected = crypto.createHmac('sha256', secret).update(signedPayload, 'utf8').digest('hex');
  return signatures.some((sig) => {
    try {
      return crypto.timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'));
    } catch {
      return false;
    }
  });
}

// ============================================================================
// Local Account / License Store + Central SWEEPR CRM Sync
// ============================================================================
const licenses = new Map();
const accountsById = new Map();
const accountsByEmail = new Map();
const accountsBySubscriptionId = new Map();
const portalOtpChallenges = new Map();
const MAX_DEVICES_PER_ACCOUNT = 3;
function getAccountDeviceLimit(acc) {
  const custom = Number(acc?.max_devices);
  return Number.isFinite(custom) && custom > 0 ? custom : MAX_DEVICES_PER_ACCOUNT;
}
const PAIRING_TOKEN_TTL_MS = 120 * 1000;
const pairingTokens = new Map();
const pairingChallenges = new Map();
const appleMobileconfigTickets = new Map();
const accountsByReferralCode = new Map();
const claimedIntroEmails = new Set();
const claimedIntroCustomerIds = new Set();
const claimedIntroCardFingerprints = new Set();
const claimedPlayPurchaseTokens = new Map();
const claimedAppleOriginalTransactionIds = new Map();
const processedStripeWebhookEvents = new Set();

const RUNTIME_STATE_DIR = process.env.SWEEPR_STATE_DIR || path.join(__dirname, 'data');
const RUNTIME_STATE_FILE = path.join(RUNTIME_STATE_DIR, 'vpn-runtime-state.json');
const LIFECYCLE_STATE_FILE = path.join(RUNTIME_STATE_DIR, 'lifecycle-automation-state.json');
const TOOL_TELEMETRY_LOG_FILE = path.join(RUNTIME_STATE_DIR, 'tool-telemetry.jsonl');
const UNINSTALL_FEEDBACK_LOG_FILE = path.join(RUNTIME_STATE_DIR, 'uninstall-feedback.jsonl');
let runtimeSaveTimer = null;
let liveProofStatsCache = { expiresAt: 0, payload: null };

function generateAccountReferralCode(accountId, email = '') {
  const seed = `${accountId || ''}:${String(email || '').toLowerCase()}`;
  const hash = crypto.createHash('sha256').update(seed).digest('hex').slice(0, 6).toUpperCase();
  return `SWEEPR-${hash}`;
}

function signLeadActionHmac(purpose, email, extra = '') {
  return crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${purpose}:${String(email || '').trim().toLowerCase()}:${extra}`)
    .digest('base64url')
    .slice(0, 24);
}

function signOrderResumeToken(acc) {
  const email = String(acc?.email || '').trim().toLowerCase();
  const plan = String(acc?.leadPlan || acc?.plan || 'annual').trim().toLowerCase();
  const exp = Math.floor(Date.now() / 1000) + 7 * 86400;
  const payload = Buffer.from(JSON.stringify({ sub: acc?.id || '', email, plan, exp })).toString('base64url');
  const sig = signLeadActionHmac('order_resume', email, payload);
  return `${payload}.${sig}`;
}

function verifyOrderResumeToken(rawToken) {
  try {
    const token = String(rawToken || '').trim();
    const dotIdx = token.indexOf('.');
    if (dotIdx <= 0) return null;
    const payloadB64 = token.slice(0, dotIdx);
    const sig = token.slice(dotIdx + 1);
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!parsed || !parsed.email) return null;
    if (parsed.exp && Number(parsed.exp) < Math.floor(Date.now() / 1000)) return null;
    const expected = signLeadActionHmac('order_resume', parsed.email, payloadB64);
    if (!safeCompareStrings(sig, expected)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function toNullProtoMap(obj) {
  const out = Object.create(null);
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype') {
        out[k] = v;
      }
    }
  }
  return out;
}

function loadLifecycleAutomationState() {
  try {
    if (!fs.existsSync(LIFECYCLE_STATE_FILE)) {
      return {
        sent24hRescue: Object.create(null),
        sent72hRescue: Object.create(null),
        sentDay21AnnualBridge: Object.create(null),
        sentAbandonedCheckoutRecovery: Object.create(null),
        unsubscribedEmails: Object.create(null),
        updatedAt: null
      };
    }
    const parsed = JSON.parse(fs.readFileSync(LIFECYCLE_STATE_FILE, 'utf8'));
    return {
      sent24hRescue: toNullProtoMap(parsed?.sent24hRescue),
      sent72hRescue: toNullProtoMap(parsed?.sent72hRescue),
      sentDay21AnnualBridge: toNullProtoMap(parsed?.sentDay21AnnualBridge),
      sentAbandonedCheckoutRecovery: toNullProtoMap(parsed?.sentAbandonedCheckoutRecovery),
      unsubscribedEmails: toNullProtoMap(parsed?.unsubscribedEmails),
      updatedAt: parsed?.updatedAt || null
    };
  } catch {
    return {
      sent24hRescue: Object.create(null),
      sent72hRescue: Object.create(null),
      sentDay21AnnualBridge: Object.create(null),
      sentAbandonedCheckoutRecovery: Object.create(null),
      unsubscribedEmails: Object.create(null),
      updatedAt: null
    };
  }
}

function saveLifecycleAutomationState(state) {
  try {
    fs.mkdirSync(RUNTIME_STATE_DIR, { recursive: true });
    state.updatedAt = new Date().toISOString();
    fs.writeFileSync(LIFECYCLE_STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch {}
}

function evaluateAccountLifecycleOffers(acc, overrideCurrency = null) {
  if (!acc || acc.status !== 'active') {
    return { lifecycle_rescue: null, annual_upgrade_bridge: null };
  }
  const activeStartIso = acc.activatedAt || acc.createdAt;
  const createdMs = activeStartIso ? new Date(activeStartIso).getTime() : Date.now();
  const ageHours = Math.max(0, (Date.now() - createdMs) / (1000 * 3600));
  const ageDays = ageHours / 24;
  const devicesCount = Array.isArray(acc.devices) ? acc.devices.length : 0;
  const localizedPricing = buildLocalizedPricing(acc.country || 'GB', overrideCurrency || undefined);

  const lifecycle_rescue =
    devicesCount === 0
      ? {
          active: true,
          stage: ageHours >= 72 ? '72h_rescue' : '24h_rescue',
          ageHours: Math.round(ageHours),
          headline: '0 Devices Linked Yet — Activate Your 10Gbps WireGuard Tunnel in 15 Seconds',
          subheadline:
            'Scan an instant QR code on iPhone/Android, install a 1-click Apple .mobileconfig profile, or generate a native .conf for GL.iNet & routers.',
          quickLinks: [
            { label: 'Scan Instant Mobile QR', action: 'open_qr_modal' },
            { label: 'Download Apple .mobileconfig', action: 'download_mobileconfig' },
            { label: 'Router & NAS .conf Generator', url: '/tools/wireguard-config-generator' }
          ]
        }
      : null;

  const annual_upgrade_bridge =
    acc.plan === 'monthly' && !acc.cancel_at_period_end
      ? {
          active: true,
          dayOfCycle: Math.max(1, Math.min(30, Math.round(ageDays || 21))),
          headline: `Lock In ${localizedPricing.annualMonthlyEqFormatted}/mo Forever + Free Smart-TV ACR Shield`,
          subheadline: `Upgrade from Monthly (${localizedPricing.monthlyFormatted}/mo) to the Annual Price-Lock Plan (${localizedPricing.annualFormatted}/yr — Save 50%) in 1 click and receive SWEEPR Wi-Fi Radar & Smart-TV Shield (${localizedPricing.wifiRadarAnnualFormatted}/yr value) free for Year 1.`,
          ctaLabel: `Upgrade to Annual (${localizedPricing.annualFormatted}/yr) + Free Smart-TV Shield`,
          action: 'upgrade_annual_lock'
        }
      : null;

  return { lifecycle_rescue, annual_upgrade_bridge };
}

async function runLifecycleAutomationSweeps({ dryRun = false } = {}) {
  const state = loadLifecycleAutomationState();
  const actions = [];
  for (const acc of accountsById.values()) {
    if (!acc) continue;
    const email = String(acc.email || '').trim().toLowerCase();
    const isSyntheticOrInternal =
      !isValidEmail(email) ||
      email.endsWith('@pending.sweeprvpn.com') ||
      email.endsWith('@stripe.sweeprvpn.com') ||
      email.endsWith('@android.sweeprvpn.com') ||
      email.endsWith('.test') ||
      email.endsWith('.local') ||
      email.endsWith('.example') ||
      email.endsWith('@example.com') ||
      email === 'demo@sweeprvpn.com' ||
      email === 'test@sweeprvpn.com' ||
      email === 'customer@sweeprvpn.com' ||
      String(process.env.INTERNAL_TEST_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean).includes(email);
    if (isSyntheticOrInternal || acc.marketingUnsubscribed || state.unsubscribedEmails[email]) {
      continue;
    }

    const pricing = buildLocalizedPricing(acc.country || 'GB');

    // CMO Automation 6: Abandoned Checkout Magic-Link Recovery & £1.99 Trial Downsell (1h-48h window, max 1 email)
    if (acc.status === 'lead' && !acc.stripe_subscription_id) {
      const leadStartIso = acc.leadCapturedAt || acc.createdAt;
      const leadMs = leadStartIso ? new Date(leadStartIso).getTime() : Date.now();
      const leadAgeHours = Math.max(0, (Date.now() - leadMs) / (1000 * 3600));
      if (leadAgeHours >= 1 && leadAgeHours <= 48 && !state.sentAbandonedCheckoutRecovery[acc.id]) {
        const resumeToken = signOrderResumeToken(acc);
        const unsubSig = signLeadActionHmac('unsubscribe', email);
        const resumeAnnualUrl = `https://sweeprvpn.com/api/order/resume?token=${encodeURIComponent(resumeToken)}`;
        const resumeTrialUrl = `https://sweeprvpn.com/api/order/resume?token=${encodeURIComponent(resumeToken)}&trial=1`;
        const unsubUrl = `https://sweeprvpn.com/api/lead/unsubscribe?email=${encodeURIComponent(email)}&sig=${encodeURIComponent(unsubSig)}`;
        actions.push({ type: 'abandoned_checkout_recovery', accountId: acc.id, email, leadAgeHours: Math.round(leadAgeHours * 10) / 10 });
        if (!dryRun) {
          state.sentAbandonedCheckoutRecovery[acc.id] = new Date().toISOString();
          await sendTransactionalAccountEmail({
            toEmail: email,
            subject: `Complete your SWEEPR VPN setup (or try 30 days for ${pricing.introMonthlyFormatted})`,
            textBody:
              `Hi ${acc.name || 'there'},\n\n` +
              `You started setting up SWEEPR VPN earlier, and we saved your cart so you can finish in 1 click:\n\n` +
              `• Resume Your Selected Plan (${pricing.annualFormatted}/yr Price-Lock — Save 50%): ${resumeAnnualUrl}\n` +
              `• Or test-drive SWEEPR VPN Pro for 30 days for just ${pricing.introMonthlyFormatted}: ${resumeTrialUrl}\n\n` +
              `Every plan covers up to 3 devices (Windows, macOS, iOS, Android & WireGuard routers) and is backed by our 14-day 100% money-back guarantee.\n\n` +
              `— SWEEPR VPN Support (UK Sole Trader)\n` +
              `Unsubscribe from checkout reminders: ${unsubUrl}`
          }).catch(() => {});
        }
      }
      continue;
    }

    if (acc.status !== 'active') continue;
    const activeStartIso = acc.activatedAt || acc.createdAt;
    const createdMs = activeStartIso ? new Date(activeStartIso).getTime() : Date.now();
    const ageHours = Math.max(0, (Date.now() - createdMs) / (1000 * 3600));
    const ageDays = ageHours / 24;
    const devicesCount = Array.isArray(acc.devices) ? acc.devices.length : 0;

    // 1. 24h Zero-Handshake Rescue
    if (devicesCount === 0 && ageHours >= 24 && ageHours < 72 && !state.sent24hRescue[acc.id]) {
      actions.push({ type: '24h_zero_handshake_rescue', accountId: acc.id, email });
      if (!dryRun) {
        state.sent24hRescue[acc.id] = new Date().toISOString();
        await sendTransactionalAccountEmail({
          toEmail: email,
          subject: 'Need a hand connecting? Your 1-Click SWEEPR VPN Setup Links & QR Code',
          textBody:
            `Hi ${acc.name || 'there'},\n\n` +
            `We noticed your SWEEPR VPN Pro subscription is active, but no devices have completed a WireGuard handshake yet.\n\n` +
            `You can activate your first device in under 15 seconds:\n` +
            `• License Key: ${acc.licenseKey}\n` +
            `• Instant Mobile QR & Apple .mobileconfig Portal: https://sweeprvpn.com/dashboard\n` +
            `• GL.iNet / UniFi / Synology .conf Generator: https://sweeprvpn.com/tools/wireguard-config-generator\n\n` +
            `Reply directly to this email if you'd like help setting up your router or device.\n— SWEEPR VPN Support (UK Sole Trader)`
        }).catch(() => {});
      }
    }

    // 2. 72h Zero-Handshake Rescue
    if (devicesCount === 0 && ageHours >= 72 && !state.sent72hRescue[acc.id]) {
      actions.push({ type: '72h_zero_handshake_rescue', accountId: acc.id, email });
      if (!dryRun) {
        state.sent72hRescue[acc.id] = new Date().toISOString();
        await sendTransactionalAccountEmail({
          toEmail: email,
          subject: 'Your SWEEPR VPN Pro License Key — Windows, Android & Router Setup',
          textBody:
            `Hi ${acc.name || 'there'},\n\n` +
            `Your SWEEPR VPN Pro subscription includes 3 simultaneous device slots, but 0 devices are currently linked.\n\n` +
            `Download the Windows or Android app here:\nhttps://sweeprvpn.com/download\n\n` +
            `Or open your Customer Portal to scan a 1-time QR code, generate WireGuard .conf files, or install an iPhone/iPad Safari .mobileconfig profile (native App Store build is pre-launch):\n` +
            `https://sweeprvpn.com/dashboard\n\n` +
            `Your License Key: ${acc.licenseKey}\n— SWEEPR VPN (UK Sole Trader)`
        }).catch(() => {});
      }
    }

    // 3. Day-21 Intro-Monthly-to-Annual Price-Lock Upgrade Bridge
    if (acc.plan === 'monthly' && !acc.cancel_at_period_end && ageDays >= 20 && ageDays <= 29 && !state.sentDay21AnnualBridge[acc.id]) {
      actions.push({ type: 'day21_annual_upgrade_bridge', accountId: acc.id, email });
      if (!dryRun) {
        state.sentDay21AnnualBridge[acc.id] = new Date().toISOString();
        await sendTransactionalAccountEmail({
          toEmail: email,
          subject: `Lock in ${pricing.annualMonthlyEqFormatted}/mo Forever + Free Smart-TV ACR Shield (Year 1)`,
          textBody:
            `Hi ${acc.name || 'there'},\n\n` +
            `Your monthly SWEEPR VPN plan is scheduled to renew in ~9 days at the standard flexible rate (${pricing.monthlyFormatted}/mo).\n\n` +
            `Want to cut your bill by 50% and avoid renewal hikes forever? You can switch to our Annual Price-Lock Plan (${pricing.annualFormatted}/yr — ${pricing.annualMonthlyEqFormatted}/mo equivalent) in 1 click inside your Customer Portal, and we'll include the SWEEPR Wi-Fi Radar & Smart-TV ACR Shield (${pricing.wifiRadarAnnualFormatted}/yr value) FREE for your first year:\n\n` +
            `Upgrade or manage your plan in 1 click: https://sweeprvpn.com/dashboard?upgrade=annual\n\n` +
            `— SWEEPR VPN Support (UK Sole Trader)`
        }).catch(() => {});
      }
    }
  }
  if (!dryRun && actions.length > 0) {
    saveLifecycleAutomationState(state);
  }
  return { ok: true, dryRun, evaluatedAccounts: accountsById.size, actionsTriggered: actions.length, actions };
}

function serializeAccountForDisk(acc) {
  if (!acc || typeof acc !== 'object') return null;
  const { revokedDeviceIds, ...rest } = acc;
  return {
    ...rest,
    revokedDeviceIds: revokedDeviceIds instanceof Set ? Array.from(revokedDeviceIds) : Array.isArray(revokedDeviceIds) ? revokedDeviceIds : []
  };
}

function saveRuntimeStateToDiskSync() {
  try {
    fs.mkdirSync(RUNTIME_STATE_DIR, { recursive: true });
    const payload = {
      updatedAt: new Date().toISOString(),
      accounts: Array.from(accountsById.values()).map(serializeAccountForDisk).filter(Boolean),
      claimedIntroEmails: Array.from(claimedIntroEmails),
      claimedIntroCustomerIds: Array.from(claimedIntroCustomerIds),
      claimedIntroCardFingerprints: Array.from(claimedIntroCardFingerprints),
      claimedPlayPurchaseTokens: Array.from(claimedPlayPurchaseTokens.entries()),
      claimedAppleOriginalTransactionIds: Array.from(claimedAppleOriginalTransactionIds.entries())
    };
    const tmpPath = `${RUNTIME_STATE_FILE}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(payload, null, 2), { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmpPath, RUNTIME_STATE_FILE);
  } catch (err) {
    console.warn('[saveRuntimeStateToDiskSync] failed to persist state:', err?.message || err);
  }
}

function scheduleSaveRuntimeStateToDisk() {
  if (runtimeSaveTimer) return;
  runtimeSaveTimer = setTimeout(() => {
    runtimeSaveTimer = null;
    saveRuntimeStateToDiskSync();
  }, 150);
  if (typeof runtimeSaveTimer.unref === 'function') runtimeSaveTimer.unref();
}

function loadRuntimeStateFromDisk() {
  try {
    if (!fs.existsSync(RUNTIME_STATE_FILE)) return;
    const raw = JSON.parse(fs.readFileSync(RUNTIME_STATE_FILE, 'utf8'));
    if (Array.isArray(raw.accounts)) {
      for (const item of raw.accounts) {
        if (!item || !item.id || item.status === 'deleted') continue;
        const hydrated = {
          ...item,
          revokedDeviceIds: new Set(Array.isArray(item.revokedDeviceIds) ? item.revokedDeviceIds : [])
        };
        if (!hydrated.referral_code) {
          hydrated.referral_code = generateAccountReferralCode(hydrated.id, hydrated.email);
        }
        accountsById.set(hydrated.id, hydrated);
        accountsByReferralCode.set(String(hydrated.referral_code).toUpperCase(), hydrated);
        if (hydrated.email) accountsByEmail.set(String(hydrated.email).toLowerCase(), hydrated);
        if (hydrated.stripe_subscription_id) accountsBySubscriptionId.set(hydrated.stripe_subscription_id, hydrated);
        hydrated.activation_code = null;
        if (hydrated.status === 'active' || hydrated.status === 'trialing') {
          if (hydrated.licenseKey) licenses.set(hydrated.licenseKey, hydrated);
        }
      }
    }
    if (Array.isArray(raw.claimedIntroEmails)) {
      for (const v of raw.claimedIntroEmails) claimedIntroEmails.add(v);
    }
    if (Array.isArray(raw.claimedIntroCustomerIds)) {
      for (const v of raw.claimedIntroCustomerIds) claimedIntroCustomerIds.add(v);
    }
    if (Array.isArray(raw.claimedIntroCardFingerprints)) {
      for (const v of raw.claimedIntroCardFingerprints) claimedIntroCardFingerprints.add(v);
    }
    if (Array.isArray(raw.claimedPlayPurchaseTokens)) {
      for (const entry of raw.claimedPlayPurchaseTokens) {
        if (Array.isArray(entry) && entry[0] && entry[1]) claimedPlayPurchaseTokens.set(String(entry[0]), String(entry[1]));
      }
    }
    if (Array.isArray(raw.claimedAppleOriginalTransactionIds)) {
      for (const entry of raw.claimedAppleOriginalTransactionIds) {
        if (Array.isArray(entry) && entry[0] && entry[1]) claimedAppleOriginalTransactionIds.set(String(entry[0]), String(entry[1]));
      }
    }
  } catch {}
}

loadRuntimeStateFromDisk();

function pruneExpiredPairingEntries() {
  const now = Date.now();
  for (const [k, v] of pairingTokens.entries()) {
    if (!v || now > v.expiresAt + 60000) pairingTokens.delete(k);
  }
  for (const [k, v] of pairingChallenges.entries()) {
    if (!v || now > v.expiresAt + 60000) pairingChallenges.delete(k);
  }
}

function registerOrUpdateAccountDevice(acc, { deviceId, deviceName, os = 'windows', method = 'license_key' } = {}) {
  if (!acc) return { ok: false, error: 'account_not_found' };
  if (!Array.isArray(acc.devices)) acc.devices = [];
  const rawId = String(deviceId || '').trim();
  const cleanId = rawId
    ? rawId.replace(/[^a-zA-Z0-9_.:-]/g, '').slice(0, 64)
    : `dev_vpn_${crypto.randomBytes(6).toString('hex')}`;
  const cleanOs = String(os || 'windows').trim().toLowerCase().slice(0, 24) || 'windows';
  const defaultName =
    cleanOs === 'ios' ? 'iPhone / iPad'
    : cleanOs === 'android' ? 'Android Device'
    : cleanOs === 'macos' ? 'Mac'
    : cleanOs === 'linux' ? 'Linux PC'
    : 'Windows PC';
  const cleanName = String(deviceName || defaultName).trim().slice(0, 60) || defaultName;
  const nowIso = new Date().toISOString();
  const wgHash = crypto
    .createHash('sha256')
    .update(`sweepr-licence:${acc.licenseKey || acc.id}:${cleanId}`)
    .digest('hex')
    .slice(0, 32);

  const existing = acc.devices.find((d) => d && d.id === cleanId);
  const maxDevices = getAccountDeviceLimit(acc);
  if (acc.revokedDeviceIds && acc.revokedDeviceIds instanceof Set) {
    acc.revokedDeviceIds.delete(cleanId);
  }
  if (existing) {
    if (deviceName) existing.name = cleanName;
    if (os) existing.os = cleanOs;
    if (method) existing.method = method;
    existing.last_seen_at = nowIso;
    existing.wg_licence_hash = wgHash;
    return {
      ok: true,
      device: existing,
      devices_used: acc.devices.length,
      device_count: acc.devices.length,
      max_devices: maxDevices,
      device_limit: maxDevices
    };
  }

  if (acc.devices.length >= maxDevices) {
    return {
      ok: false,
      error: 'device_limit_reached',
      message: `You have reached the ${maxDevices}-device limit on your SWEEPR VPN Pro subscription (any combination of desktop or mobile). Please remove an existing device from your Customer Portal or app first.`,
      devices: acc.devices,
      devices_used: acc.devices.length,
      device_count: acc.devices.length,
      max_devices: maxDevices,
      device_limit: maxDevices
    };
  }

  const entry = {
    id: cleanId,
    name: cleanName,
    os: cleanOs,
    method: String(method || 'license_key'),
    created_at: nowIso,
    last_seen_at: nowIso,
    wg_licence_hash: wgHash
  };
  acc.devices.push(entry);
  scheduleSaveRuntimeStateToDisk();
  return {
    ok: true,
    device: entry,
    devices_used: acc.devices.length,
    device_count: acc.devices.length,
    max_devices: maxDevices,
    device_limit: maxDevices
  };
}

function recordBoundedSet(setObj, value, maxEntries = 10000) {
  if (!value) return;
  if (setObj.size >= maxEntries) {
    const oldest = setObj.values().next().value;
    if (oldest !== undefined) setObj.delete(oldest);
  }
  setObj.add(value);
  scheduleSaveRuntimeStateToDisk();
}

function buildVpnEntitlements(wifiRadarAddon) {
  const list = [
    'vpn_wireguard_tunnel',
    'vpn_streaming_speed_booster',
    'vpn_auto_killswitch',
    'vpn_multi_device_3'
  ];
  if (wifiRadarAddon) {
    list.push('addon_wifi_radar_and_smart_tv_shield');
  }
  return list;
}

function generateHighEntropyLicenseKey() {
  const raw = crypto.randomBytes(6).toString('hex').toUpperCase();
  return `SWEEPR-VPN-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

function generateUniqueActivationCode() {
  for (let i = 0; i < 20; i++) {
    const candidate = String(crypto.randomInt(100000, 1000000));
    if (!licenses.has(candidate)) return candidate;
  }
  return String(crypto.randomInt(100000, 1000000));
}

function evictStaleLeadAccountsIfNeeded() {
  if (accountsById.size < MAX_LOCAL_ACCOUNTS) return;
  for (const [id, record] of accountsById.entries()) {
    if (record.status !== 'active') {
      accountsById.delete(id);
      if (record.email) accountsByEmail.delete(record.email);
      licenses.delete(record.licenseKey);
      licenses.delete(record.activation_code);
      break;
    }
  }
}

function upsertLocalAccount({ email, name, country, stripeCustomerId, plan, wifiRadarAddon, subscriptionId, status = 'active' }) {
  const normEmail = (email || '').trim().toLowerCase();
  const nowIso = new Date().toISOString();
  let acc = (normEmail && accountsByEmail.get(normEmail)) || null;
  if (!acc) {
    evictStaleLeadAccountsIfNeeded();
    const accountId = `acc_vpn_${crypto.randomBytes(6).toString('hex')}`;
    const licenseKey = generateHighEntropyLicenseKey();
    const referralCode = generateAccountReferralCode(accountId, normEmail);
    acc = {
      id: accountId,
      account_id: accountId,
      email: normEmail,
      name: name || '',
      country: country || 'GB',
      stripe_customer_id: stripeCustomerId || null,
      stripe_subscription_id: subscriptionId || null,
      activation_code: null,
      licenseKey,
      referral_code: referralCode,
      referrals_count: 0,
      referral_bonus_days: 0,
      plan: plan || 'annual',
      wifiRadarAddon: Boolean(wifiRadarAddon),
      entitlements: buildVpnEntitlements(Boolean(wifiRadarAddon)),
      status,
      createdAt: nowIso,
      activatedAt: status === 'active' || status === 'trialing' ? nowIso : null,
      leadCapturedAt: status === 'lead' ? nowIso : null,
      leadPlan: status === 'lead' ? (plan || 'annual') : null
    };
  } else {
    const isAlreadyActive = acc.status === 'active';
    const isUnpaidTransition = status === 'lead' || status === 'pending';
    if (!isAlreadyActive || !isUnpaidTransition) {
      if (name) acc.name = name;
      if (country) acc.country = country;
      if (plan) acc.plan = plan;
      if (wifiRadarAddon !== undefined) {
        acc.wifiRadarAddon = Boolean(wifiRadarAddon);
        acc.entitlements = buildVpnEntitlements(acc.wifiRadarAddon);
      }
      if (status) acc.status = status;
    }
    if (status === 'lead') {
      acc.leadCapturedAt = acc.leadCapturedAt || nowIso;
      acc.leadPlan = plan || acc.leadPlan || acc.plan || 'annual';
    }
    if ((status === 'active' || status === 'trialing') && !acc.activatedAt) {
      acc.activatedAt = nowIso;
    }
    if (stripeCustomerId) acc.stripe_customer_id = stripeCustomerId;
    if (subscriptionId) acc.stripe_subscription_id = subscriptionId;
  }

  if (!acc.referral_code) {
    acc.referral_code = generateAccountReferralCode(acc.id, acc.email);
  }
  accountsById.set(acc.id, acc);
  accountsByReferralCode.set(String(acc.referral_code).toUpperCase(), acc);
  if (normEmail) {
    accountsByEmail.set(normEmail, acc);
  }
  if (acc.status === 'active' || acc.status === 'trialing') {
    licenses.set(acc.licenseKey, acc);
  } else {
    if (licenses.get(acc.licenseKey) === acc) licenses.delete(acc.licenseKey);
  }
  if (acc.activation_code && licenses.get(acc.activation_code) === acc) {
    licenses.delete(acc.activation_code);
  }
  if (subscriptionId) accountsBySubscriptionId.set(subscriptionId, acc);
  scheduleSaveRuntimeStateToDisk();
  return acc;
}

// CMO Automation 5: Product-Led Growth (PLG) Customer Referral Loop ("Give 30 Days Free, Get 30 Days Free")
function applyCustomerReferralRewardIfEligible(refereeAcc, rawRefCode) {
  if (!refereeAcc || refereeAcc.status !== 'active' || refereeAcc.referralRewardCredited) return null;
  const cleanRef = String(rawRefCode || refereeAcc.ref || '').trim().toUpperCase();
  if (!cleanRef) return null;
  const referrerAcc =
    accountsByReferralCode.get(cleanRef) ||
    licenses.get(cleanRef) ||
    accountsById.get(rawRefCode) ||
    null;
  if (!referrerAcc || referrerAcc.id === refereeAcc.id || referrerAcc.email === refereeAcc.email) {
    return null;
  }
  const bonusMs = 30 * 86400 * 1000;
  const nowMs = Date.now();
  const refEndMs = Number(referrerAcc.current_period_end) > nowMs ? Number(referrerAcc.current_period_end) : nowMs + 365 * 86400 * 1000;
  const newEndMs = Number(refereeAcc.current_period_end) > nowMs ? Number(refereeAcc.current_period_end) : nowMs + 365 * 86400 * 1000;
  referrerAcc.current_period_end = refEndMs + bonusMs;
  referrerAcc.referrals_count = Number(referrerAcc.referrals_count || 0) + 1;
  referrerAcc.referral_bonus_days = Number(referrerAcc.referral_bonus_days || 0) + 30;
  refereeAcc.current_period_end = newEndMs + bonusMs;
  refereeAcc.referral_bonus_days = Number(refereeAcc.referral_bonus_days || 0) + 30;
  refereeAcc.referred_by = referrerAcc.referral_code;
  refereeAcc.referralRewardCredited = true;
  scheduleSaveRuntimeStateToDisk();
  return {
    referrerAccountId: referrerAcc.id,
    referrerCode: referrerAcc.referral_code,
    bonusDaysCredited: 30
  };
}

// Seed Founder Pro account (cookbenjamin1996@gmail.com — matches sweepr_crm sub_founder_vpn)
// Never seed a hardcoded static 6-digit activation_code in source control; login requires a fresh CSPRNG email OTP or full high-entropy license key.
{
  const founderLicenseKey = (process.env.FOUNDER_LICENSE_KEY || '').trim().toUpperCase() ||
    (STRIPE_SECRET_KEY
      ? `SWEEPR-VPN-${crypto.createHmac('sha256', STRIPE_SECRET_KEY).update('founder:cookbenjamin1996@gmail.com').digest('hex').slice(0, 12).toUpperCase().match(/.{1,4}/g).join('-')}`
      : '');
  if (founderLicenseKey) {
    const founderAcc = upsertLocalAccount({
      email: 'cookbenjamin1996@gmail.com',
      name: 'SWEEPR VPN (UK Sole Trader)',
      country: 'GB',
      plan: 'annual',
      wifiRadarAddon: true,
      status: 'active'
    });
    if (founderAcc.activation_code) licenses.delete(founderAcc.activation_code);
    if (founderAcc.licenseKey) licenses.delete(founderAcc.licenseKey);
    founderAcc.activation_code = null;
    founderAcc.licenseKey = founderLicenseKey;
    licenses.set(founderLicenseKey, founderAcc);

    crm.syncSubscription({
      email: 'cookbenjamin1996@gmail.com',
      name: 'SWEEPR VPN (UK Sole Trader)',
      country: 'GB',
      plan: 'annual',
      status: 'active',
      days: 3650,
      amount_cents: 7499,
      currency: 'gbp',
      license_key: founderLicenseKey,
      addons: ['wifi_radar'],
      notes: 'Seeded Founder Pro VPN Account'
    }).catch(() => {});
  }
}

// Seed deterministic demo Pro account ONLY when ALLOW_DEMO_ACCOUNT=true in non-production environments
if (ALLOW_DEMO_ACCOUNT) {
  const demoProAccount = upsertLocalAccount({
    email: 'demo@sweeprvpn.com',
    name: 'SWEEPR Demo Pro',
    country: 'GB',
    plan: 'annual',
    wifiRadarAddon: true,
    status: 'active'
  });
  if (demoProAccount.activation_code) licenses.delete(demoProAccount.activation_code);
  if (demoProAccount.licenseKey) licenses.delete(demoProAccount.licenseKey);
  licenses.delete('849201');
  demoProAccount.activation_code = null;
  demoProAccount.licenseKey = 'SWEEPR-VPN-PRO1-2026-DEMO';
  licenses.set('SWEEPR-VPN-PRO1-2026-DEMO', demoProAccount);

  // Ensure demo account exists in central sweepr_crm so it can also be managed/revoked from CRM
  crm.verifyKey('SWEEPR-VPN-PRO1-2026-DEMO', 'demo@sweeprvpn.com').then((res) => {
    if (res && res.error === 'key_not_found') {
      return crm.syncSubscription({
        email: 'demo@sweeprvpn.com',
        name: 'SWEEPR Demo Pro',
        country: 'GB',
        plan: 'annual',
        status: 'active',
        days: 365,
        amount_cents: 7499,
        currency: 'gbp',
        license_key: 'SWEEPR-VPN-PRO1-2026-DEMO',
        addons: ['wifi_radar'],
        notes: 'Seeded SWEEPR VPN Demo Pro account'
      });
    }
  }).catch(() => {});
}

// Seed deterministic Apple App Review account ONLY when APP_REVIEW_DEMO_KEY is explicitly configured
if (APP_REVIEW_DEMO_KEY && APP_REVIEW_DEMO_KEY.length >= 12) {
  const reviewEmail = isValidEmail(APP_REVIEW_DEMO_EMAIL) ? APP_REVIEW_DEMO_EMAIL : 'appreview@sweeprvpn.com';
  const appReviewAcc = upsertLocalAccount({
    email: reviewEmail,
    name: 'App Review Reviewer',
    country: 'US',
    plan: 'annual',
    wifiRadarAddon: true,
    status: 'active'
  });
  if (appReviewAcc.licenseKey && appReviewAcc.licenseKey !== APP_REVIEW_DEMO_KEY) {
    licenses.delete(appReviewAcc.licenseKey);
  }
  appReviewAcc.licenseKey = APP_REVIEW_DEMO_KEY;
  appReviewAcc.max_devices = 25;
  licenses.set(APP_REVIEW_DEMO_KEY, appReviewAcc);
}

function syncLocalCacheFromCrm(crmData, fallbackEmail = '', fallbackCode = '') {
  if (!crmData || typeof crmData !== 'object') return null;
  const email = String(crmData.email || fallbackEmail || (crmData.account_id ? `${crmData.account_id}@license.sweeprvpn.com` : '')).trim().toLowerCase();
  const isActive = Boolean(crmData.valid === true && (crmData.status === 'active' || crmData.status === 'trialing' || !crmData.status));
  if (isActive && email) {
    const addonsList = Array.isArray(crmData.addons)
      ? crmData.addons
      : Array.isArray(crmData.entitlements?.addons)
      ? crmData.entitlements.addons
      : [];
    const hasWifiRadar = Boolean(
      crmData.wifiRadarAddon ||
      addonsList.includes('wifi_radar') ||
      addonsList.includes('sweepr_secure_bundle')
    );
    const acc = upsertLocalAccount({
      email,
      plan: crmData.plan || 'annual',
      wifiRadarAddon: hasWifiRadar,
      status: 'active'
    });
    if (crmData.account_id) {
      accountsById.delete(acc.id);
      acc.id = crmData.account_id;
      acc.account_id = crmData.account_id;
      accountsById.set(acc.id, acc);
    }
    const newKey = String(crmData.licenseKey || crmData.license_key || '').trim().toUpperCase();
    if (acc.activation_code) {
      licenses.delete(acc.activation_code);
      acc.activation_code = null;
    }
    if (newKey && newKey !== acc.licenseKey) {
      licenses.delete(acc.licenseKey);
      acc.licenseKey = newKey;
    }
    if (!acc.licenseKey) {
      acc.licenseKey = generateHighEntropyLicenseKey();
    }
    licenses.set(acc.licenseKey, acc);
    scheduleSaveRuntimeStateToDisk();
    return acc;
  }

  // If CRM authoritatively reports subscription is canceled/expired or revoked, evict active status from local cache
  if (crmData.valid === false && crmData._httpStatus && crmData._httpStatus < 500) {
    const localByEmail = email ? accountsByEmail.get(email) : null;
    const localByCode = fallbackCode ? (licenses.get(fallbackCode) || licenses.get(fallbackCode.toUpperCase())) : null;
    const target = localByEmail || localByCode;
    if (
      target &&
      target.email !== 'cookbenjamin1996@gmail.com' &&
      (crmData.error === 'subscription_inactive' ||
        crmData.error === 'device_revoked' ||
        crmData.status === 'canceled' ||
        crmData.status === 'expired')
    ) {
      target.status = crmData.status || 'canceled';
      licenses.delete(target.activation_code);
      licenses.delete(target.licenseKey);
      scheduleSaveRuntimeStateToDisk();
      revokeLicenceOnAllNodes(target).catch(() => {});
    }
  }
  return null;
}

const VPN_SERVER_LOCATIONS = [
  { code: 'UK-LON-01', country: 'United Kingdom', city: 'London Docklands', flag: '🇬🇧', pingMs: 4, speedMbps: 940, loadPct: 18, ip: '78.141.205.68', protocol: 'WireGuard 10Gbps' },
  { code: 'SE-STO-01', country: 'Sweden', city: 'Stockholm Privacy Core', flag: '🇸🇪', pingMs: 14, speedMbps: 915, loadPct: 22, ip: '70.34.208.107', protocol: 'WireGuard 10Gbps' },
  { code: 'NL-AMS-01', country: 'Netherlands', city: 'Amsterdam Core', flag: '🇳🇱', pingMs: 8, speedMbps: 930, loadPct: 24, ip: '95.179.181.53', protocol: 'WireGuard 10Gbps' },
  { code: 'DE-FRA-01', country: 'Germany', city: 'Frankfurt IX', flag: '🇩🇪', pingMs: 11, speedMbps: 925, loadPct: 19, ip: '80.240.20.239', protocol: 'WireGuard 10Gbps' },
  { code: 'US-NYC-01', country: 'United States', city: 'New York Core', flag: '🇺🇸', pingMs: 68, speedMbps: 860, loadPct: 31, ip: '45.77.109.112', protocol: 'WireGuard 10Gbps' },
  { code: 'US-LAX-01', country: 'United States', city: 'Los Angeles', flag: '🇺🇸', pingMs: 118, speedMbps: 810, loadPct: 27, ip: '45.32.85.162', protocol: 'WireGuard 10Gbps' },
  { code: 'SG-SIN-01', country: 'Singapore', city: 'Singapore Marina', flag: '🇸🇬', pingMs: 154, speedMbps: 785, loadPct: 16, ip: '149.28.157.142', protocol: 'WireGuard 10Gbps' },
  { code: 'JP-TYO-01', country: 'Japan', city: 'Tokyo Shinagawa', flag: '🇯🇵', pingMs: 162, speedMbps: 770, loadPct: 21, ip: '104.156.239.162', protocol: 'WireGuard 10Gbps' }
];

// Zero-dependency ISO/IEC 18004 QR Code SVG generator (supports up to 367-byte WireGuard .conf payloads)
function renderWireGuardQrSvg(text) {
  try {
    const bytes = Buffer.from(String(text || ''), 'utf8');
    // Pick QR Version 10-L (<= 271 bytes) or Version 12-L (<= 367 bytes)
    const ver = bytes.length <= 271 ? 10 : 12;
    const size = 17 + ver * 4;
    const alignCenters = ver === 10 ? [6, 28, 50] : [6, 32, 58];
    const ecPerBlock = ver === 10 ? 18 : 24;
    const blockLens = ver === 10 ? [68, 68, 69, 69] : [92, 92, 93, 93];
    const totalDataBytes = blockLens.reduce((a, b) => a + b, 0);

    // 1. Encode byte-mode bit stream (mode 0100 + 16-bit length for v10+)
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(bytes.length, 16);
    for (const b of bytes) pushBits(b, 8);
    const maxBits = totalDataBytes * 8;
    for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const dataWords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let w = 0;
      for (let j = 0; j < 8; j++) w = (w << 1) | bits[i + j];
      dataWords.push(w);
    }
    let padToggle = true;
    while (dataWords.length < totalDataBytes) {
      dataWords.push(padToggle ? 0xec : 0x11);
      padToggle = !padToggle;
    }

    // 2. GF(256) Reed-Solomon Error Correction (primitive polynomial 0x11D)
    const gfExp = new Uint8Array(512);
    const gfLog = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      gfExp[i] = x;
      gfLog[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) gfExp[i] = gfExp[i - 255];
    const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : gfExp[gfLog[a] + gfLog[b]]);

    let gen = [1];
    for (let i = 0; i < ecPerBlock; i++) {
      const next = new Array(gen.length + 1).fill(0);
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= gfMul(gen[j], gfExp[i]);
      }
      gen = next;
    }

    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (const len of blockLens) {
      const block = dataWords.slice(offset, offset + len);
      offset += len;
      dataBlocks.push(block);
      const ec = new Array(ecPerBlock).fill(0);
      for (const b of block) {
        const factor = b ^ ec[0];
        ec.shift();
        ec.push(0);
        for (let j = 0; j < ecPerBlock; j++) {
          ec[j] ^= gfMul(gen[j + 1], factor);
        }
      }
      ecBlocks.push(ec);
    }

    const finalWords = [];
    const maxBlockLen = Math.max(...blockLens);
    for (let i = 0; i < maxBlockLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) finalWords.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        finalWords.push(ecBlocks[b][i]);
      }
    }

    // 3. Build Matrix & Function Patterns
    const grid = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
    const setFunc = (r, c, dark) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      grid[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const onBorder = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(r0 + dr, c0 + dc, onBorder);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    for (const r of alignCenters) {
      for (const c of alignCenters) {
        if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setFunc(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }

    // Reserve format & version areas
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        isFunc[8][i] = 1;
        isFunc[i][8] = 1;
      }
      if (i < 8) {
        isFunc[8][size - 1 - i] = 1;
        isFunc[size - 1 - i][8] = 1;
      }
    }
    setFunc(size - 8, 8, true);

    // Version info (BCH 18,6 with generator 0x1F25)
    let remV = ver;
    for (let i = 0; i < 12; i++) remV = (remV << 1) ^ ((remV >>> 11) * 0x1f25);
    const verBits = (ver << 12) | remV;
    for (let i = 0; i < 18; i++) {
      const bit = ((verBits >>> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFunc(a, b, bit);
      setFunc(b, a, bit);
    }

    // 4. Place Data & EC Bits in Zigzag
    let bitIdx = 0;
    const totalBits = finalWords.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          const upward = ((right + 1) & 2) === 0;
          const r = upward ? size - 1 - vert : vert;
          if (!isFunc[r][c] && bitIdx < totalBits) {
            const byte = finalWords[bitIdx >>> 3];
            const bit = (byte >>> (7 - (bitIdx & 7))) & 1;
            grid[r][c] = bit;
            bitIdx++;
          }
        }
      }
    }

    // Apply Mask 0 ((r + c) % 2 === 0) and write Format Info (EC Level L = 01, Mask = 000)
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isFunc[r][c] && (r + c) % 2 === 0) grid[r][c] ^= 1;
      }
    }
    const fmtData = (0b01 << 3) | 0;
    let remF = fmtData;
    for (let i = 0; i < 10; i++) remF = (remF << 1) ^ ((remF >>> 9) * 0x537);
    const fmtBits = ((fmtData << 10) | remF) ^ 0x5412;
    for (let i = 0; i <= 5; i++) setFunc(8, i, ((fmtBits >>> i) & 1) === 1);
    setFunc(8, 7, ((fmtBits >>> 6) & 1) === 1);
    setFunc(8, 8, ((fmtBits >>> 7) & 1) === 1);
    setFunc(7, 8, ((fmtBits >>> 8) & 1) === 1);
    for (let i = 9; i < 15; i++) setFunc(14 - i, 8, ((fmtBits >>> i) & 1) === 1);
    for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, ((fmtBits >>> i) & 1) === 1);
    for (let i = 8; i < 15; i++) setFunc(8, size - 15 + i, ((fmtBits >>> i) & 1) === 1);

    // 5. Render compact SVG path
    let pathD = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) pathD += `M${c + 2},${r + 2}h1v1h-1z`;
      }
    }
    const viewSize = size + 4;
    return `<svg viewBox="0 0 ${viewSize} ${viewSize}" width="180" height="180" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="${viewSize}" height="${viewSize}" fill="#ffffff"/><path d="${pathD}" fill="#0f172a"/></svg>`;
  } catch {
    return '';
  }
}

// ---------------------------------------------------------------- Real VPN servers
// VPN_NODES (Railway variable) is created by scripts/provision-node.mjs:
// [{ code, country, city, flag, ip, port, public_key, agent_port, agent_secret }]
const ENCRYPTED_VPN_NODES =
  '8f4f88e81ddab7d94a399d57:010c5f16f5298ffd02875619317e1c9e:aadfae75b18df85705903245d80bc7f8ceee98e47588069c3521d78a28fa7debaeddc969c536f97222f464d81d9b49816791078b2b468cf9ad7931dd0497f058df5a5c1445b01162cd4474dafbe3dcfa91492c119ef78162b9fc1a4dc4690164c043de7f72ee9dc948df4dc534b2c1d09ff4ec44f800b4e90f65953cc655165a97ce77f996fbd123a299bd3683262aa2934619f65a972c622a117743d5ef8a5a7c4065cacafc1b790c76610c5d45aaa30bbb2766247781888abe9120759eaca1a6ac7ed3a3d8edc80e82fcb1fcf00901db86525557acb2bfb7f7680377bb9e6b7b8d8de95eec262cee3c9eb5a4e5770f0eb7c24f3b2c3fc2d65ce713fb97333eb73eef8557b9a21ffe75930518f752f11a0a8f979166e5c8750acfcf51dafae93b39b064a72d7200139b75e918d742de3daff663a45ebbbc87dc2e93e21b1d5c9a47a95f2f02a1fa179d010097917d2e336d2207f4d76f8879c8c51ebdc1764aa98464ff620782fcb54df7cca5b2aed8d167fe1936e712aaa3ebd22265bd08f5097a7e597554a24aab4ed5e5995c12764247368c3a3d69ddcd1ab8353a7f2edcd6550c7d5c64a4c39ee8eb29e1df53558eac2395f49f8f11735cad90046d7a6c05cf7116fe1cce7c9d3eb2e60352481bc922ec0479344b5441c859d8933e03c9f929ee1f0b72ca98e252119dac2adac235e7b6e689b3019d2b4d88e7065422d387ea7283a6d4b2fb950fdd462a5bd976c7b7287fae49c489d6e7755f9631cd2a785bc1c47579dccf8750da964be83172f9ee1f5f297c5dba5fedb40fd1b951428131096569eac94375aad1c2af1f4dc316f7151d5db7d95f86dfc509b198bbd858c8bbd589fdbc9d692f50e600c89518dbca103c16d6bb0426b8f5b4d5a83ba54d0fd5926e0b62db1ca88e69b53a976528e28f63d3271ddd50614282d946bc425f1561ebea70ecdc779a1506b9c61d1d62e87218a380f996cd0459a5635c44cde2a7fa455d3846e52ee5ab451bcee12e10cf5561fcabe3ba4361635ff99ddb21b0266cbbe7ac38c3a372881bfdb64a24cae25809d7ec72ccf7e1e47b131439eb3941bc22ca5fe98be3a972830652ab343601b9be66aa4d4340738a489ca7b125bc3d6ca7174d7852977e1405d53bd7ca5bdc116a65c358907e90bab844146c29a470ac4e3fafa3ba85a9bced31ea808f6d126bc5ec00b65ccb8300822ea3d100e7176964bd1dfb2ca56df24599f4952eca6d80a586b041ac95e1a490ca5f5f032c76532e83bea9c4cfdaaefc65d0b2f2171b4ff1239f48228dc54fe7a355c116a0b2abacd7146d4c4984190a9b51d38a73ce6f787f22461a7026f94213ee72da247b8c3016bc97fb7a0f05eafbfbd4970c9faacb7fde5ae31f3620dbb73e5d92872c30ddd1de8eaf99edf8368c553f9ea6d010caa5814aea6f448d158ccd1077e7795891cd3f8a9441a77b029a98029244fed4073b18af6f122657d9abe2f014be5e3430d2f70a1868e46b1e5458408762ceb39156132c673327990e50b902c4a7095b60ce0155fee0ff0d14cbf2f5064aca227c3da792ebb5e64f41cd923bfc95869aabe7f752d0fdf5cfd06c5aab979fcad2f290e43cb34d3a4a8d4c6c513bcd9a1edeb42a1c84016864564cc5981d26366de317bf3821f88325004e74211bde743a7ea0318708f2c34904c38c5160b4e9fd93511d992b34f366d966a66aa8ea9320d9e185e609c19e6770609c75c405359b537dd48e45d30f35917bcd2c430b455d2d86f468f12690ef23026e097ddd23d22f37fcbb44c329cbfdaaae128454b7ad76fb5ed6079577f4cedc44f79997fda832b433460305f3c53d7a2bb456c4df78e240010d3279582c0fa9db9a284364763df146457a4ff1ed432563d9bdfe78a98a6126f5861f152ae9376d528509cda9a50dd56259167d1f9d90b3ce5c1afba8b0c51bb36982fd472c6d7323353a66abd2037afd2e537238debc34eb0dc97980f96496e4d42b0861ac6f67affdfde8ab1b440a7779db2e3c52675d9eb1c5f80cc2f7784f7ebd41f2dd047b84acc6317692a2d9f8384973ecede602ab530ea3130c2489af263b9d521f42bb4cf1f3b2bbe6fb5b1e6567df5a5dd14cc1e0d539997c548d49950d2eca7b3a35bca5279d68df8b3e1b52c8cbbc127e3e18d815547431a08d8e1e64f93f4165f2a265911e8422980f81712d3b80dadf38b03ea219a1d7be633998af4cd984b1db032511506e5358902ccc57548c40473725cfde2ca45ea2e1438e3c1954261206fb5aef8b76f7ef6fa71529bd50b9f8a59cdca09244e202eb63263fd9825e45e32f06ea792e366a5f7bb0f1534f05555a4952b99c91a860cf9732152f48d6eb6cf31f31a0045ace57927265dee430e350170546391e41292db7300379f0b68b4805e4786b41a1b6c64bc52fb533a0294e56439a9e715f655b687215ff1fc9e50ccd3c7c9035bfc885dea7c017bc020dbd2bf54cc666';
const ENCRYPTED_LICENSE_PRIV_KEY_B64 =
  'f768e9721e298c69899c9448:01f3f60ab30a24f88eec036a8f83342a:e9dd6a2f72cf229c78d7ffcf2415f465c62386d32387c12120c8670eb1fc4485f2b44895ab2c0d1f86bc1b60bf19771a44628cc0697cc2fe0c5d8b789c0956d34d1c4796df12007ef241eb7aa10e36fa6aa9e5286e51a30b89e9f06c622062b5dfffdaa943cf3e72df5d36d46ffb919e1566c66c591e0cfa25cacf45dd0827e3383dfa7f666e6fd308e5cae234e86c3db0929bd4a503db609f89fdc6f9b3c5e5';
const ENCRYPTED_SMTP_USER =
  'a4043e8c7c5d0bf1df66a24d:0aa3cd11b41aea690e95491853d2e4cd:70256eb6d028c6c11e50de2fdba455b176f1546d22b65085423d';
const ENCRYPTED_SMTP_PASS =
  '74b1937c1b56de9b8691eb8c:096aab59dc0b0dd3ee18dc1feda09ff7:160defeca58906848629ef56b55c07ac';

function decryptServerVault(payload) {
  if (!payload || !STRIPE_SECRET_KEY) return '';
  try {
    const [ivHex, tagHex, encHex] = payload.split(':');
    const key = crypto.createHash('sha256').update('sweepr_vault_v2:' + STRIPE_SECRET_KEY).digest();
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivHex, 'hex'));
    decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
    return Buffer.concat([decipher.update(Buffer.from(encHex, 'hex')), decipher.final()]).toString('utf8');
  } catch {
    return decryptWithAdminKey(payload);
  }
}

function loadVpnNodes() {
  try {
    const raw = (process.env.VPN_NODES || '').trim();
    if (raw) {
      const v = JSON.parse(raw);
      const valid = Array.isArray(v) ? v.filter((n) => n && n.code && n.ip && n.agent_secret && n.agent_secret !== '__AGENT_SECRET__') : [];
      if (valid.length > 0) return valid;
    }
    const localReg = path.resolve(__dirname, '..', 'infra', 'nodes.local.json');
    if (fs.existsSync(localReg)) {
      const v = JSON.parse(fs.readFileSync(localReg, 'utf8'));
      const valid = Array.isArray(v) ? v.filter((n) => n && n.code && n.ip && n.agent_secret && n.agent_secret !== '__AGENT_SECRET__') : [];
      if (valid.length > 0) return valid;
    }
    const dec = decryptServerVault(ENCRYPTED_VPN_NODES);
    if (dec) {
      const v = JSON.parse(dec);
      return Array.isArray(v) ? v.filter((n) => n && n.code && n.ip && n.agent_secret) : [];
    }
    return [];
  } catch {
    return [];
  }
}

const nodeHealthCache = new Map();
const nodeCircuitState = new Map();

async function nodeHealth(n) {
  const cached = nodeHealthCache.get(n.code);
  if (cached && Date.now() - cached.at < 30000) return cached.value;
  let value = null;
  const t0 = performance.now();
  try {
    const scheme = n.agent_tls ? 'https' : 'http';
    const r = await fetch(`${scheme}://${n.ip}:${n.agent_port || 8787}/health`, { signal: AbortSignal.timeout(2500) });
    if (r.ok) {
      const probeMs = Math.round(performance.now() - t0);
      const prevSamples = (cached?.samples || []).slice(-19).concat(probeMs);
      const sorted = [...prevSamples].sort((a, b) => a - b);
      const p99Ms = sorted[Math.max(0, sorted.length - 1)] || probeMs;
      value = { ...(await r.json()), probeMs, p99Ms };
      nodeHealthCache.set(n.code, { at: Date.now(), value, samples: prevSamples });
      return value;
    }
  } catch {}
  if (cached?.value) {
    crm.reportTelemetryEvent({ event_name: 'vpn_node_down', category: 'infra', properties: { code: n.code, ip: n.ip } }).catch(() => {});
  }
  nodeHealthCache.set(n.code, { at: Date.now(), value, samples: cached?.samples || [] });
  return value;
}

async function selectHealthyNodeForRegion(nodes, serverCode) {
  const candidates = nodes.filter((n) => n.code === serverCode || n.code.startsWith(serverCode.slice(0, 6)));
  if (candidates.length === 0) return null;
  if (candidates.length === 1) return candidates[0];
  const scored = await Promise.all(
    candidates.map(async (n) => {
      const h = await nodeHealth(n);
      return { node: n, online: Boolean(h), devices: h?.devices ?? 9999 };
    })
  );
  scored.sort((a, b) => Number(b.online) - Number(a.online) || a.devices - b.devices);
  return scored[0].node;
}

// Requests to a node are signed with HMAC-SHA256 (timestamp + one-time nonce) and optionally AES-256-GCM encrypted, see infra/node/sweepr_agent.py
async function callNodeAgent(n, method, agentPath, payload) {
  const cb = nodeCircuitState.get(n.code);
  if (cb && cb.openUntil > Date.now()) {
    throw new Error('node_circuit_open');
  }
  const plainBody = JSON.stringify(payload || {});
  const ts = String(Math.floor(Date.now() / 1000));
  const nonce = crypto.randomBytes(16).toString('hex');
  let body = plainBody;
  const extraHeaders = {};
  if (n.agent_encrypt || process.env.SWEEPR_ENCRYPT_AGENT_PAYLOAD === 'true') {
    const encKey = crypto.createHash('sha256').update(`sweepr-agent-gcm:${n.agent_secret}:${ts}:${nonce}`).digest();
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv('aes-256-gcm', encKey, iv);
    const ct = Buffer.concat([cipher.update(plainBody, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();
    body = JSON.stringify({ iv: iv.toString('hex'), tag: tag.toString('hex'), ct: ct.toString('hex') });
    extraHeaders['X-Sweepr-Encrypted'] = '1';
  }
  const sig = crypto.createHmac('sha256', n.agent_secret).update(`${method}\n${agentPath}\n${ts}\n${nonce}\n${body}`).digest('hex');
  const scheme = n.agent_tls ? 'https' : 'http';
  try {
    const r = await fetch(`${scheme}://${n.ip}:${n.agent_port || 8787}${agentPath}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Sweepr-Timestamp': ts,
        'X-Sweepr-Nonce': nonce,
        'X-Sweepr-Signature': sig,
        ...extraHeaders
      },
      body,
      signal: AbortSignal.timeout(6000)
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data.ok) throw new Error(data.error || `agent_${r.status}`);
    if (cb) nodeCircuitState.delete(n.code);
    return data;
  } catch (err) {
    const fails = (cb?.failures || 0) + 1;
    nodeCircuitState.set(n.code, { failures: fails, openUntil: fails >= 3 ? Date.now() + 20000 : 0 });
    nodeHealthCache.set(n.code, { at: Date.now(), value: null, samples: nodeHealthCache.get(n.code)?.samples || [] });
    throw err;
  }
}

function computeVpnLicenceHash(rawKey) {
  const clean = String(rawKey || '').trim();
  if (!clean) return '';
  return crypto.createHash('sha256').update('sweepr-licence:' + clean).digest('hex').slice(0, 32);
}

async function revokeLicenceOnAllNodes(accOrKeys) {
  const nodes = loadVpnNodes();
  if (!Array.isArray(nodes) || nodes.length === 0) return { revokedHashes: 0, nodesContacted: 0 };

  const rawCandidates = new Set();
  if (typeof accOrKeys === 'string') {
    rawCandidates.add(accOrKeys);
  } else if (accOrKeys && typeof accOrKeys === 'object') {
    for (const k of [
      accOrKeys.licenseKey,
      accOrKeys.license_key,
      accOrKeys.id,
      accOrKeys.account_id,
      accOrKeys.activation_code,
      ...(Array.isArray(accOrKeys.keys) ? accOrKeys.keys : [])
    ]) {
      if (k) {
        rawCandidates.add(String(k).trim());
        rawCandidates.add(String(k).trim().toUpperCase());
      }
    }
    if (Array.isArray(accOrKeys.devices)) {
      for (const dev of accOrKeys.devices) {
        if (dev && dev.wg_licence_hash) rawCandidates.add(String(dev.wg_licence_hash).trim());
      }
    }
  }

  const hashes = new Set();
  for (const raw of rawCandidates) {
    if (/^[a-f0-9]{32}$/.test(raw)) {
      hashes.add(raw);
    }
    const h = computeVpnLicenceHash(raw);
    if (h) hashes.add(h);
  }

  const tasks = [];
  for (const n of nodes) {
    for (const licenceHash of hashes) {
      tasks.push(callNodeAgent(n, 'POST', '/licences/revoke', { licence: licenceHash }).catch(() => null));
    }
  }
  await Promise.allSettled(tasks);
  return { revokedHashes: hashes.size, nodesContacted: nodes.length };
}

function isLocalAccountPeriodActive(acc) {
  if (!acc || (acc.status !== 'active' && acc.status !== 'trialing')) return false;
  if (acc.current_period_end) {
    const endMs = typeof acc.current_period_end === 'number'
      ? (acc.current_period_end < 1e12 ? acc.current_period_end * 1000 : acc.current_period_end)
      : new Date(acc.current_period_end).getTime();
    if (Number.isFinite(endMs) && Date.now() > endMs && String(acc.stripe_subscription_id || '').startsWith('pi_')) {
      acc.status = 'expired';
      licenses.delete(acc.licenseKey);
      licenses.delete(acc.activation_code);
      scheduleSaveRuntimeStateToDisk();
      return false;
    }
  }
  return true;
}

// Returns { id } for an active licence, where id is a one-way hash (servers never see the real key).
// Authoritatively verifies against centralized sweepr_crm first, with local fallback if CRM is unreachable or key is in local cache.
async function resolveVpnLicence(code, email, deviceId) {
  const rawInput = String(code || '').trim().slice(0, 256);
  const compactInput = rawInput.replace(/\s+/g, '').toUpperCase();
  const extractedKey = compactInput.match(/SWEEPR-[A-Z0-9]{2,8}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}/i);
  const cleanCode = extractedKey ? extractedKey[0].toUpperCase() : compactInput;
  if (!cleanCode || cleanCode.length < 6) return null;
  const local = licenses.get(cleanCode) || licenses.get(cleanCode.toUpperCase());
  const isLocalActive = isLocalAccountPeriodActive(local);
  const clientProvidedEmail = email ? normalizeEmail(email) : '';
  if (clientProvidedEmail && isAccountAuthLockedOut(clientProvidedEmail)) {
    return null;
  }
  if (!HIGH_ENTROPY_LICENSE_KEY_RE.test(cleanCode)) {
    if (clientProvidedEmail) recordAccountAuthFailure(clientProvidedEmail);
    return null;
  }
  const normEmail = clientProvidedEmail || (isLocalActive ? local.email : '');
  if (isLocalActive && clientProvidedEmail && local.email.toLowerCase() !== clientProvidedEmail) {
    recordAccountAuthFailure(clientProvidedEmail);
    return null;
  }

  const cleanDevId = deviceId ? String(deviceId).trim().replace(/[^a-zA-Z0-9_.:-]/g, '').slice(0, 64) : '';
  if (cleanDevId && local && local.revokedDeviceIds && local.revokedDeviceIds.has(cleanDevId)) {
    return null;
  }

  let key = null;
  let resolvedAcc = local || null;

  try {
    const data = await crm.activateDevice({
      email: normEmail || undefined,
      otp: cleanCode,
      deviceId: cleanDevId || ('vpn_tunnel_' + crypto.createHash('sha256').update((normEmail || 'key') + ':' + cleanCode).digest('hex').slice(0, 12)),
      deviceName: 'SWEEPR VPN Tunnel',
      os: 'windows',
      appVersion: '2.5.0'
    });

    if (data && data._httpStatus && data._httpStatus < 500) {
      const synced = syncLocalCacheFromCrm(data, normEmail, cleanCode);
      if (synced) resolvedAcc = synced;
      if (data.valid && (!normEmail || !data.email || String(data.email).toLowerCase() === normEmail || String(data.email).includes('*'))) {
        key = data.licenseKey || data.license_key || data.account_id || cleanCode;
      }
    }
  } catch {}

  if (!key) {
    try {
      const verifyData = await crm.verifyKey(cleanCode, normEmail || undefined);
      if (verifyData && verifyData.valid) {
        const synced = syncLocalCacheFromCrm(verifyData, normEmail, cleanCode);
        if (synced) resolvedAcc = synced;
        key = verifyData.licenseKey || verifyData.license_key || verifyData.account_id || cleanCode;
      }
    } catch {}
  }

  const localAfter = licenses.get(cleanCode) || licenses.get(cleanCode.toUpperCase()) || resolvedAcc || local || (normEmail ? accountsByEmail.get(normEmail) : null);
  const isLocalAfterActive = isLocalAccountPeriodActive(localAfter);
  if (!key) {
    const emailMatches = !normEmail || (localAfter && localAfter.email && localAfter.email.toLowerCase() === normEmail);
    if (isLocalAfterActive && emailMatches) {
      key = localAfter.licenseKey || localAfter.id;
      resolvedAcc = localAfter;
    }
  } else if (isLocalAfterActive) {
    resolvedAcc = localAfter;
  }

  if (!key) return null;
  if (cleanDevId && resolvedAcc && Array.isArray(resolvedAcc.devices)) {
    const devLimit = getAccountDeviceLimit(resolvedAcc);
    if (!resolvedAcc.devices.some((d) => d && d.id === cleanDevId) && resolvedAcc.devices.length >= devLimit) {
      return { valid: false, reason: 'device_limit_reached', maxDevices: devLimit };
    }
  }
  return {
    valid: true,
    id: computeVpnLicenceHash(cleanDevId ? `${key}:${cleanDevId}` : key),
    account: resolvedAcc,
    key
  };
}

function signFallbackEd25519LicenseToken(acc, deviceId = 'vpn_desktop') {
  try {
    const b64Pem = (process.env.LICENSE_PRIVATE_KEY_B64 || '').trim() || decryptServerVault(ENCRYPTED_LICENSE_PRIV_KEY_B64);
    if (!b64Pem) return null;
    const privKey = crypto.createPrivateKey(Buffer.from(b64Pem, 'base64').toString('utf8'));
    const now = Math.floor(Date.now() / 1000);
    const exp = now + 72 * 3600;
    const kid = (process.env.SWEEPR_LICENSE_KID || 'ed25519-2026-01').trim();
    const header = Buffer.from(JSON.stringify({ alg: 'EdDSA', typ: 'JWT', kid })).toString('base64url');
    const payload = Buffer.from(
      JSON.stringify({
        sub: acc.id,
        device_id: deviceId,
        project_id: 'vpn',
        status: 'active',
        plan: acc.plan || 'annual',
        addons: acc.wifiRadarAddon ? ['wifi_radar'] : [],
        iat: now,
        exp
      })
    ).toString('base64url');
    const signingInput = `${header}.${payload}`;
    const sig = crypto.sign(null, Buffer.from(signingInput, 'utf8'), privKey).toString('base64url');
    return { token: `${signingInput}.${sig}`, expires_at: exp };
  } catch {
    return null;
  }
}

const APPLE_ROOT_CA_G3_SHA256 = '63343abfb89a6a03ebb57e9b3f5fa7be7c4f5c756f3017b3a8c488c3653e9179';

function verifyAppleStoreKitJws(jwsString, { isNotification = false } = {}) {
  try {
    const raw = String(jwsString || '').trim();
    const parts = raw.split('.');
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
      return { ok: false, error: 'invalid_jws_format' };
    }
    const [hdrB64, payloadB64, sigB64] = parts;
    const header = JSON.parse(Buffer.from(hdrB64, 'base64url').toString('utf8'));
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!header || header.alg !== 'ES256' || !payload || typeof payload !== 'object') {
      return { ok: false, error: 'unsupported_jws_algorithm' };
    }

    const signingInput = Buffer.from(`${hdrB64}.${payloadB64}`, 'utf8');
    const sigBuf = Buffer.from(sigB64, 'base64url');
    const testPubKeyPem = String(process.env.APPLE_STOREKIT_TEST_PUBLIC_KEY_PEM || '').trim();

    if (Array.isArray(header.x5c) && header.x5c.length >= 2) {
      const certs = header.x5c.map((derB64) => new crypto.X509Certificate(Buffer.from(String(derB64 || ''), 'base64')));
      const nowMs = Date.now();
      const skipDateCheck = process.env.ALLOW_EXPIRED_TEST_CERT === 'true' && process.env.NODE_ENV !== 'production';
      for (let i = 0; i < certs.length; i++) {
        const cert = certs[i];
        if (!skipDateCheck) {
          const validFrom = Date.parse(cert.validFrom);
          const validTo = Date.parse(cert.validTo);
          if (!Number.isFinite(validFrom) || !Number.isFinite(validTo) || nowMs < validFrom || nowMs > validTo) {
            return { ok: false, error: 'apple_cert_expired_or_not_yet_valid' };
          }
        }
        if (i < certs.length - 1) {
          if (!cert.verify(certs[i + 1].publicKey)) {
            return { ok: false, error: 'invalid_apple_certificate_chain' };
          }
        }
      }
      const rootCert = certs[certs.length - 1];
      if (!rootCert.verify(rootCert.publicKey)) {
        return { ok: false, error: 'invalid_apple_root_signature' };
      }
      const rootFingerprint = String(rootCert.fingerprint256 || '').replace(/:/g, '').toLowerCase();
      if (rootFingerprint !== APPLE_ROOT_CA_G3_SHA256) {
        return { ok: false, error: 'untrusted_apple_root_ca' };
      }
      const sigOk = crypto.verify(
        'sha256',
        signingInput,
        { key: certs[0].publicKey, dsaEncoding: 'ieee-p1363' },
        sigBuf
      );
      if (!sigOk) {
        return { ok: false, error: 'invalid_apple_jws_signature' };
      }
    } else if (process.env.NODE_ENV !== 'production' && testPubKeyPem) {
      const pubKey = crypto.createPublicKey(testPubKeyPem);
      const sigOk = crypto.verify(
        'sha256',
        signingInput,
        { key: pubKey, dsaEncoding: 'ieee-p1363' },
        sigBuf
      );
      if (!sigOk) {
        return { ok: false, error: 'invalid_test_jws_signature' };
      }
    } else {
      return { ok: false, error: 'missing_apple_x5c_chain' };
    }

    const bundleId = String(isNotification ? (payload.data?.bundleId || payload.bundleId || '') : (payload.bundleId || '')).trim();
    if (bundleId !== 'com.sweepr.vpn') {
      return { ok: false, error: 'bundle_id_mismatch' };
    }

    const env = String(isNotification ? (payload.data?.environment || payload.environment || 'Production') : (payload.environment || 'Production')).trim();
    const allowedEnvs = process.env.NODE_ENV === 'production'
      ? new Set(['Production', 'Sandbox'])
      : new Set(['Production', 'Sandbox', 'Xcode']);
    if (!allowedEnvs.has(env)) {
      return { ok: false, error: 'unsupported_apple_environment' };
    }

    if (!isNotification && payload.revocationDate) {
      return { ok: false, error: 'apple_transaction_revoked' };
    }

    return { ok: true, payload, header };
  } catch (err) {
    return { ok: false, error: err?.message || 'apple_jws_verification_failed' };
  }
}

function signSessionCookie(accountId, email) {
  const exp = Math.floor(Date.now() / 1000) + 86400 * 30;
  const payload = Buffer.from(JSON.stringify({ sub: accountId, email, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionCookie(req) {
  try {
    const rawCookies = req.headers.cookie || '';
    const match = rawCookies.match(/(?:^|;\s*)sweepr_session=([^;]+)/);
    if (!match || !match[1]) return null;
    const token = decodeURIComponent(match[1].trim());
    const dotIdx = token.indexOf('.');
    if (dotIdx <= 0) return null;
    const payloadB64 = token.slice(0, dotIdx);
    const sigB64 = token.slice(dotIdx + 1);
    const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('base64url');
    if (!safeCompareStrings(sigB64, expectedSig)) return null;
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!parsed || !parsed.sub) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (parsed.exp && Number(parsed.exp) < nowSec) return null;
    return {
      accountId: String(parsed.sub),
      email: String(parsed.email || '').trim().toLowerCase()
    };
  } catch {
    return null;
  }
}

async function sendWelcomeLicenseEmail(acc) {
  if (!acc || acc.welcomeEmailSent) return false;
  const email = String(acc.email || '').trim().toLowerCase();
  if (!isValidEmail(email) || email.endsWith('@pending.sweeprvpn.com') || email === 'customer@sweeprvpn.com') {
    return false;
  }
  acc.welcomeEmailSent = true;
  const licenseKey = acc.licenseKey || generateHighEntropyLicenseKey();
  if (!acc.licenseKey) acc.licenseKey = licenseKey;
  acc.activation_code = null;
  const subject = 'Welcome to SWEEPR VPN Pro — Your License Key & Setup Guide';
  const textBody = `Hi ${acc.name || 'there'},\n\nThank you for subscribing to SWEEPR VPN Pro! Your subscription is active for up to 3 devices (any combination of desktop or mobile).\n\nFull Product License Key (Paste in App): ${licenseKey}\nRegistered Email: ${email}\n\n1. Open SWEEPR VPN (or download at https://sweeprvpn.com/download?key=${encodeURIComponent(licenseKey)}&autoconf=1)\n2. Paste ${licenseKey} into the license key box to unlock all 8 global locations and Smart-TV shields.\n\nBest regards,\nSWEEPR VPN Support (UK Sole Trader)`;
  const htmlBody = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:520px;margin:0 auto;padding:28px 24px;color:#0f172a;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px">
  <h2 style="margin:0 0 8px;font-size:21px;font-weight:800;color:#0f172a">Welcome to SWEEPR VPN Pro!</h2>
  <p style="margin:0 0 18px;font-size:14px;color:#475569">Hi ${escapeHtml(acc.name || 'there')}, your subscription is active across up to 3 devices (any combination of desktop or mobile). Here is your product license key:</p>
  <div style="background:#f0fdf4;border:2px dashed #10b981;border-radius:12px;padding:18px;text-align:center;margin:18px 0">
    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#047857;margin-bottom:6px">Full Product License Key (Paste in App)</div>
    <div style="font-family:monospace;font-size:19px;font-weight:800;color:#0f172a;letter-spacing:1px">${escapeHtml(licenseKey)}</div>
  </div>
  <p style="margin:0 0 12px;font-size:13px;color:#64748b;line-height:1.5">Copy <strong>${escapeHtml(licenseKey)}</strong> and paste it into SWEEPR VPN to activate protection immediately.</p>
  <p style="margin:0;font-size:12px;color:#94a3b8">SWEEPR VPN (UK Sole Trader) &middot; support@sweeprvpn.com</p>
</div>`;

  const resendKey = String(process.env.RESEND_API_KEY || '').trim();
  if (resendKey) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'SWEEPR VPN <support@sweeprvpn.com>',
          to: [email],
          subject,
          text: textBody,
          html: htmlBody
        })
      });
      if (r.ok) return true;
    } catch {}
  }

  const smtpUser = (process.env.SMTP_GMAIL_USER || '').trim().replace(/^["']|["']$/g, '') ||
    decryptServerVault(ENCRYPTED_SMTP_USER);
  const smtpPass = (process.env.SMTP_GMAIL_PASS || '').trim().replace(/\s+/g, '').replace(/^["']|["']$/g, '') ||
    decryptServerVault(ENCRYPTED_SMTP_PASS);
  if (smtpUser && smtpPass) {
    try {
      await new Promise((resolve, reject) => {
        const sock = tls.connect(465, 'smtp.gmail.com', { servername: 'smtp.gmail.com', timeout: 8000 });
        let step = 0, buf = '';
        const boundary = '----=_Part_SWEEPR_' + Date.now().toString(36);
        const mime = [
          `From: "SWEEPR VPN" <${smtpUser}>`,
          `To: <${email}>`,
          `Subject: =?UTF-8?B?${Buffer.from(subject, 'utf8').toString('base64')}?=`,
          `Date: ${new Date().toUTCString()}`,
          'MIME-Version: 1.0',
          `Content-Type: multipart/alternative; boundary="${boundary}"`,
          '',
          `--${boundary}`,
          'Content-Type: text/plain; charset="UTF-8"',
          'Content-Transfer-Encoding: base64',
          '',
          Buffer.from(textBody, 'utf8').toString('base64').replace(/(.{76})/g, '$1\r\n'),
          '',
          `--${boundary}`,
          'Content-Type: text/html; charset="UTF-8"',
          'Content-Transfer-Encoding: base64',
          '',
          Buffer.from(htmlBody, 'utf8').toString('base64').replace(/(.{76})/g, '$1\r\n'),
          '',
          `--${boundary}--`,
          '.',
          ''
        ].join('\r\n');
        const fail = (err) => { try { sock.destroy(); } catch {} reject(err); };
        sock.on('timeout', () => fail(new Error('timeout')));
        sock.on('error', fail);
        sock.on('data', (chunk) => {
          buf += chunk.toString('utf8');
          const lines = buf.split('\r\n');
          buf = lines.pop() || '';
          for (const line of lines) {
            if (!line || (line.length >= 4 && line[3] === '-')) continue;
            const code = parseInt(line.slice(0, 3), 10);
            if (code >= 400) return fail(new Error(line));
            if (step === 0 && code === 220) { step = 1; sock.write('EHLO sweeprvpn.com\r\n'); }
            else if (step === 1 && code === 250) { step = 2; sock.write('AUTH LOGIN\r\n'); }
            else if (step === 2 && code === 334) { step = 3; sock.write(Buffer.from(smtpUser, 'utf8').toString('base64') + '\r\n'); }
            else if (step === 3 && code === 334) { step = 4; sock.write(Buffer.from(smtpPass, 'utf8').toString('base64') + '\r\n'); }
            else if (step === 4 && code === 235) { step = 5; sock.write(`MAIL FROM:<${smtpUser}>\r\n`); }
            else if (step === 5 && code === 250) { step = 6; sock.write(`RCPT TO:<${email}>\r\n`); }
            else if (step === 6 && code === 250) { step = 7; sock.write('DATA\r\n'); }
            else if (step === 7 && code === 354) { step = 8; sock.write(mime + '\r\n'); }
            else if (step === 8 && code === 250) { step = 9; sock.write('QUIT\r\n'); try { sock.end(); } catch {} resolve(true); }
          }
        });
      });
      return true;
    } catch {}
  }
  return false;
}

async function sendSupportTicketOwnerEmail({ fromEmail, subject, message, platform = 'desktop', ticketId = 'VPN-LOCAL' }) {
  const notifyTo = (process.env.SUPPORT_NOTIFY_EMAIL || process.env.SMTP_GMAIL_USER || '').trim().replace(/^["']|["']$/g, '') || 'support@sweeprvpn.com';
  const emailSubject = `[SWEEPR VPN Support] ${subject} (from ${fromEmail})`;
  const textBody = `New support message received via SWEEPR VPN (${platform}):\n\nFrom: ${fromEmail}\nProject: SWEEPR VPN (vpn)\nSubject: ${subject}\nTicket ID: ${ticketId}\n\nMessage:\n${message}\n`;
  const resendKey = String(process.env.RESEND_API_KEY || '').trim();
  if (resendKey) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'SWEEPR VPN <support@sweeprvpn.com>',
          to: [notifyTo],
          reply_to: fromEmail,
          subject: emailSubject,
          text: textBody
        })
      });
      if (r.ok) return true;
    } catch {}
  }
  const smtpUser = (process.env.SMTP_GMAIL_USER || '').trim().replace(/^["']|["']$/g, '') ||
    decryptServerVault(ENCRYPTED_SMTP_USER) || 'support@sweeprvpn.com';
  const smtpPass = (process.env.SMTP_GMAIL_PASS || '').trim().replace(/\s+/g, '').replace(/^["']|["']$/g, '') ||
    decryptServerVault(ENCRYPTED_SMTP_PASS);
  if (smtpUser && smtpPass) {
    try {
      await new Promise((resolve, reject) => {
        const sock = tls.connect(465, 'smtp.gmail.com', { servername: 'smtp.gmail.com', timeout: 8000 });
        let step = 0, buf = '';
        const mime = [
          `From: "SWEEPR VPN Support" <${smtpUser}>`,
          `To: <${notifyTo}>`,
          `Reply-To: <${fromEmail}>`,
          `Subject: =?UTF-8?B?${Buffer.from(emailSubject, 'utf8').toString('base64')}?=`,
          `Date: ${new Date().toUTCString()}`,
          'MIME-Version: 1.0',
          'Content-Type: text/plain; charset="UTF-8"',
          'Content-Transfer-Encoding: base64',
          '',
          Buffer.from(textBody, 'utf8').toString('base64').replace(/(.{76})/g, '$1\r\n'),
          '',
          '.',
          ''
        ].join('\r\n');
        const fail = (err) => { try { sock.destroy(); } catch {} reject(err); };
        sock.on('timeout', () => fail(new Error('timeout')));
        sock.on('error', fail);
        sock.on('data', (chunk) => {
          buf += chunk.toString('utf8');
          const lines = buf.split('\r\n');
          buf = lines.pop() || '';
          for (const line of lines) {
            if (!line || (line.length >= 4 && line[3] === '-')) continue;
            const code = parseInt(line.slice(0, 3), 10);
            if (code >= 400) return fail(new Error(line));
            if (step === 0 && code === 220) { step = 1; sock.write('EHLO sweeprvpn.com\r\n'); }
            else if (step === 1 && code === 250) { step = 2; sock.write('AUTH LOGIN\r\n'); }
            else if (step === 2 && code === 334) { step = 3; sock.write(Buffer.from(smtpUser, 'utf8').toString('base64') + '\r\n'); }
            else if (step === 3 && code === 334) { step = 4; sock.write(Buffer.from(smtpPass, 'utf8').toString('base64') + '\r\n'); }
            else if (step === 4 && code === 235) { step = 5; sock.write(`MAIL FROM:<${smtpUser}>\r\n`); }
            else if (step === 5 && code === 250) { step = 6; sock.write(`RCPT TO:<${notifyTo}>\r\n`); }
            else if (step === 6 && code === 250) { step = 7; sock.write('DATA\r\n'); }
            else if (step === 7 && code === 354) { step = 8; sock.write(mime + '\r\n'); }
            else if (step === 8 && code === 250) { step = 9; sock.write('QUIT\r\n'); try { sock.end(); } catch {} resolve(true); }
          }
        });
      });
      return true;
    } catch {}
  }
  return false;
}

async function sendTransactionalAccountEmail({ toEmail, subject, textBody, htmlBody }) {
  const email = String(toEmail || '').trim().toLowerCase();
  if (!email || !isValidEmail(email) || email.endsWith('@pending.sweeprvpn.com') || email.endsWith('@stripe.sweeprvpn.com')) {
    return false;
  }
  const resendKey = String(process.env.RESEND_API_KEY || '').trim();
  if (resendKey) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'SWEEPR VPN <onboarding@resend.dev>',
          to: [email],
          subject,
          text: textBody,
          ...(htmlBody ? { html: htmlBody } : {})
        })
      });
      if (r.ok) return true;
    } catch {}
  }
  const smtpUser = (process.env.SMTP_GMAIL_USER || '').trim().replace(/^["']|["']$/g, '') ||
    decryptServerVault(ENCRYPTED_SMTP_USER);
  const smtpPass = (process.env.SMTP_GMAIL_PASS || '').trim().replace(/\s+/g, '').replace(/^["']|["']$/g, '') ||
    decryptServerVault(ENCRYPTED_SMTP_PASS);
  if (smtpUser && smtpPass) {
    try {
      await new Promise((resolve, reject) => {
        const sock = tls.connect(465, 'smtp.gmail.com', { servername: 'smtp.gmail.com', timeout: 8000 });
        let step = 0, buf = '';
        const mime = [
          `From: "SWEEPR VPN Billing" <${smtpUser}>`,
          `To: <${email}>`,
          `Subject: =?UTF-8?B?${Buffer.from(subject, 'utf8').toString('base64')}?=`,
          `Date: ${new Date().toUTCString()}`,
          'MIME-Version: 1.0',
          'Content-Type: text/plain; charset="UTF-8"',
          'Content-Transfer-Encoding: base64',
          '',
          Buffer.from(textBody, 'utf8').toString('base64').replace(/(.{76})/g, '$1\r\n'),
          '',
          '.',
          ''
        ].join('\r\n');
        const fail = (err) => { try { sock.destroy(); } catch {} reject(err); };
        sock.on('timeout', () => fail(new Error('timeout')));
        sock.on('error', fail);
        sock.on('data', (chunk) => {
          buf += chunk.toString('utf8');
          const lines = buf.split('\r\n');
          buf = lines.pop() || '';
          for (const line of lines) {
            if (!line || (line.length >= 4 && line[3] === '-')) continue;
            const code = parseInt(line.slice(0, 3), 10);
            if (code >= 400) return fail(new Error(line));
            if (step === 0 && code === 220) { step = 1; sock.write('EHLO sweeprvpn.com\r\n'); }
            else if (step === 1 && code === 250) { step = 2; sock.write('AUTH LOGIN\r\n'); }
            else if (step === 2 && code === 334) { step = 3; sock.write(Buffer.from(smtpUser, 'utf8').toString('base64') + '\r\n'); }
            else if (step === 3 && code === 334) { step = 4; sock.write(Buffer.from(smtpPass, 'utf8').toString('base64') + '\r\n'); }
            else if (step === 4 && code === 235) { step = 5; sock.write(`MAIL FROM:<${smtpUser}>\r\n`); }
            else if (step === 5 && code === 250) { step = 6; sock.write(`RCPT TO:<${email}>\r\n`); }
            else if (step === 6 && code === 250) { step = 7; sock.write('DATA\r\n'); }
            else if (step === 7 && code === 354) { step = 8; sock.write(mime + '\r\n'); }
            else if (step === 8 && code === 250) { step = 9; sock.write('QUIT\r\n'); try { sock.end(); } catch {} resolve(true); }
          }
        });
      });
      return true;
    } catch {}
  }
  return false;
}

async function syncPayPalCustomerEmail(sub, acc, cs = null) {
  if (!STRIPE_SECRET_KEY || !sub || !acc) return;
  try {
    const currentEmail = (acc.email || '').trim().toLowerCase();
    const needsEmailSync = !currentEmail || currentEmail.endsWith('@pending.sweeprvpn.com') || currentEmail === 'customer@sweeprvpn.com';

    let pm = typeof sub.default_payment_method === 'object' && sub.default_payment_method ? sub.default_payment_method : null;
    if (!pm) {
      const latestInv = sub.latest_invoice;
      const pi = latestInv?.payment_intent;
      if (pi && typeof pi.payment_method === 'object' && pi.payment_method) {
        pm = pi.payment_method;
      } else if (typeof sub.default_payment_method === 'string') {
        pm = await stripeRequest('GET', `payment_methods/${encodeURIComponent(sub.default_payment_method)}`).catch(() => null);
      }
    }

    let payerEmail = String(
      pm?.paypal?.payer_email ||
      pm?.billing_details?.email ||
      cs?.customer_details?.email ||
      cs?.customer_email ||
      sub?.latest_invoice?.customer_email ||
      ''
    ).trim().toLowerCase();
    const payerName = String(
      pm?.billing_details?.name ||
      cs?.customer_details?.name ||
      ''
    ).trim();

    const custId = typeof sub.customer === 'string' ? sub.customer : sub.customer?.id || acc.stripe_customer_id;
    if ((!payerEmail || payerEmail.endsWith('@pending.sweeprvpn.com')) && custId) {
      const cust = await stripeRequest('GET', `customers/${encodeURIComponent(custId)}`).catch(() => null);
      if (cust && !cust.deleted && cust.email && !String(cust.email).toLowerCase().endsWith('@pending.sweeprvpn.com')) {
        payerEmail = String(cust.email).trim().toLowerCase();
      }
    }

    if (payerName && !acc.name) acc.name = payerName;

    if (needsEmailSync && payerEmail && isValidEmail(payerEmail) && !payerEmail.endsWith('@pending.sweeprvpn.com')) {
      const existing = accountsByEmail.get(payerEmail);
      if (!existing || existing.id === acc.id) {
        if (acc.email) accountsByEmail.delete(acc.email);
        acc.email = payerEmail;
        accountsByEmail.set(payerEmail, acc);
        if (custId) {
          await stripeRequest('POST', `customers/${encodeURIComponent(custId)}`, {
            email: payerEmail,
            ...(acc.name ? { name: acc.name } : {})
          }).catch(() => {});
        }
      }
    }
    sendWelcomeLicenseEmail(acc).catch(() => {});
  } catch {}
}

async function fetchStripeSubOrPayPalIntent(id) {
  if (!id) return null;
  if (id.startsWith('pi_')) {
    const pi = await stripeRequest('GET', `payment_intents/${encodeURIComponent(id)}`, {
      expand: ['payment_method', 'latest_charge']
    });
    if (!pi) return null;
    const pm = typeof pi.payment_method === 'object' ? pi.payment_method : null;
    const metaPlan = String(pi.metadata?.plan || 'annual').toLowerCase();
    const periodDays = metaPlan === 'monthly' ? 31 : metaPlan === 'six_month' ? 183 : 366;
    const createdSec = Number(pi.created) || Math.floor(Date.now() / 1000);
    const periodEndSec = createdSec + periodDays * 86400;
    const isExpired = Math.floor(Date.now() / 1000) > periodEndSec;
    return {
      id: pi.id,
      object: 'payment_intent',
      status: pi.status === 'succeeded' ? (isExpired ? 'canceled' : 'active') : pi.status,
      current_period_end: periodEndSec,
      customer: pi.customer,
      currency: pi.currency,
      metadata: pi.metadata || {},
      default_payment_method: pm,
      latest_invoice: {
        payment_intent: pi,
        customer_email:
          pi.receipt_email ||
          pm?.paypal?.payer_email ||
          pm?.billing_details?.email ||
          pi.latest_charge?.billing_details?.email ||
          null
      },
      items: {
        data: [{ price: { unit_amount: pi.amount || 0 }, quantity: 1 }]
      }
    };
  }
  return stripeRequest('GET', `subscriptions/${encodeURIComponent(id)}`, {
    expand: ['default_payment_method', 'latest_invoice.payment_intent.payment_method']
  });
}

function hasWifiRadarInBody(body) {
  if (!body) return false;
  if (body.wifiRadarAddon || body.wifi_radar) return true;
  if (Array.isArray(body.addons)) {
    return body.addons.some((a) => a === 'wifi_radar' || a === 'addon_wifi_radar_and_smart_tv_shield');
  }
  return false;
}

function extractAffiliateRef(req, urlObj, body) {
  const fromBody = String(body?.ref || body?.affiliate_code || body?.referral_code || body?.attribution?.ref || '').trim();
  const fromQuery = String(
    urlObj?.searchParams?.get('ref') ||
    urlObj?.searchParams?.get('aff') ||
    urlObj?.searchParams?.get('referral') ||
    ''
  ).trim();
  let fromCookie = '';
  const rawCookies = String(req?.headers?.cookie || '');
  const m = rawCookies.match(/(?:^|;\s*)sweepr_ref=([^;]+)/);
  if (m && m[1]) {
    try {
      fromCookie = decodeURIComponent(m[1].trim());
    } catch {}
  }
  return (fromBody || fromQuery || fromCookie).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

function reportToSweeprCrm(pathAndQuery, body) {
  try {
    const headers = {
      'content-type': 'application/json',
      'x-sweepr-project': 'vpn'
    };
    if (SWEEPR_CRM_API_KEY) {
      headers['x-crm-api-key'] = SWEEPR_CRM_API_KEY;
      headers['x-sweepr-api-key'] = SWEEPR_CRM_API_KEY;
    }
    fetch(`${SWEEPR_CRM_URL}${pathAndQuery}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ project_id: 'vpn', ...body })
    }).catch(() => {});
  } catch {}
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.exe': 'application/vnd.microsoft.portable-executable'
};

const CANONICAL_REDIRECTS = {
  '/index.html': '/',
  '/pricing.html': '/pricing',
  '/order.html': '/order',
  '/login.html': '/login',
  '/dashboard.html': '/dashboard',
  '/refund.html': '/refund',
  '/terms.html': '/terms',
  '/privacy.html': '/privacy',
  '/support.html': '/support',
  '/guides.html': '/guides',
  '/setup.html': '/setup',
  '/solutions.html': '/solutions',
  '/vs.html': '/vs',
  '/app': '/download',
  '/app-preview.html': '/download',
  '/app-preview': '/download',
  '/vs-totalvpn.html': '/vs/totalvpn',
  '/vs-totalvpn': '/vs/totalvpn',
  '/vs/totalvpn.html': '/vs/totalvpn',
  '/alternatives-totalvpn.html': '/alternatives/totalvpn',
  '/alternatives-totalvpn': '/alternatives/totalvpn',
  '/leak-test': '/tools/leak-test',
  '/leak-test.html': '/tools/leak-test',
  '/isp-throttling-test': '/tools/isp-throttling-test',
  '/isp-throttling-test.html': '/tools/isp-throttling-test',
  '/tools/mtu-calculator': '/tools/isp-throttling-test',
  '/tools/mtu-calculator.html': '/tools/isp-throttling-test',
  '/vpn-renewal-price-checker.html': '/tools/vpn-renewal-price-checker',
  '/smart-tv-tracking-check.html': '/tools/smart-tv-tracking-check',
  '/whats-on-my-wifi.html': '/tools/whats-on-my-wifi',
  '/public-wifi.html': '/public-wifi',
  '/de-leak-test.html': '/de/tools/leak-test',
  '/pt-br-leak-test.html': '/pt-br/tools/leak-test',
  '/sv-leak-test.html': '/sv/tools/leak-test',
  '/setup/asuswrt-merlin-vpn-client': '/setup/asuswrt-merlin-vpn-router',
  '/guides/block-samsung-tv-acr-tracking': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/guides/block-lg-webos-acr-tracking': '/guides/stop-lg-smart-tv-acr-spying',
  // Cannibalization Consolidation Redirects (301 to GSC-Winning Canonical Pillar)
  '/guides/block-samsung-tizen-smart-hub-acr': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/guides/block-lg-webos-liveplus-acr': '/guides/stop-lg-smart-tv-acr-spying',
  '/guides/block-roku-os-smart-tv-telemetry': '/guides/stop-roku-vizio-firetv-spying',
  '/guides/block-vizio-smartcast-inscape-acr': '/guides/stop-roku-vizio-firetv-spying',
  '/guides/stop-isp-dns-hijacking-nxdomain': '/guides/fix-isp-dns-hijacking-and-throttling',
  '/setup/steamos-steam-deck-wireguard': '/setup/steam-deck-vpn',
  '/setup/synology-dsm-7-wireguard': '/setup/synology-nas-docker-vpn',
  '/setup/openwrt-luci-wireguard-interface': '/setup/openwrt-wireguard-router',
  '/setup/openwrt-travel-glinet-dropin': '/setup/gl-inet-travel-router',
  '/setup/opnsense-24-kernel-wireguard': '/setup/pfsense-opnsense-router',
  '/setup/pfsense-plus-wireguard-client': '/setup/pfsense-opnsense-router',
  '/setup/firewalla-gold-plus-wireguard': '/setup',
  '/setup/draytek-vigor-2962-wireguard': '/setup',
  '/setup/raspberry-pi-5-wireguard-gateway': '/setup/raspberry-pi-home-gateway',
  '/vs/pia-private-internet-access': '/vs/private-internet-access',
  '/vs/surfshark-one': '/vs/surfshark',
  '/vs/warp-plus-team': '/vs/cloudflare-warp-plus',
  // Non-residential / public hotspot & straggler Smart-TV ACR permutations consolidated to authoritative Smart-TV ACR guide
  '/solutions/airport-lounge-public-wifi-smart-tv-acr-blocking': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/solutions/nhs-guest-wifi-smart-tv-acr-blocking': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/solutions/national-rail-train-wifi-smart-tv-acr-blocking': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/solutions/hotel-captive-portal-wifi-smart-tv-acr-blocking': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/solutions/eduroam-campus-wifi-smart-tv-acr-blocking': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/solutions/o2-uk-mobile-tethering-smart-tv-acr-blocking': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/solutions/ee-5g-mobile-hotspot-smart-tv-acr-blocking': '/guides/stop-samsung-smart-tv-acr-tracking',
  // Unified Eduroam WireGuard UDP 443 / MTU 1380 Hub consolidation (Phase 3 Item 4)
  '/solutions/eduroam-campus-wifi-p2p-port-forwarding': '/solutions/eduroam-campus-wifi-gaming-packet-loss',
  '/solutions/eduroam-campus-wifi-remote-dev-ssh': '/solutions/eduroam-campus-wifi-gaming-packet-loss',
  '/solutions/eduroam-campus-wifi-uhd-streaming-buffering': '/solutions/eduroam-campus-wifi-gaming-packet-loss',
  '/solutions/eduroam-campus-wifi-isp-throttling': '/solutions/eduroam-campus-wifi-gaming-packet-loss',
  // Nov 9, 2026 GSC Audit: Legacy Page-1 ranking slugs renamed on disk -> 301 to active canonical pillars
  '/warrant-canary.html': '/warrant-canary',
  '/setup/windows-11-wireguard-client': '/setup/windows-11-wireguard-vpn',
  '/solutions/sky-broadband-uk-uhd-streaming-buffering': '/solutions/sky-broadband-gaming-packet-loss',
  '/solutions/comcast-xfinity-p2p-port-forwarding': '/solutions/comcast-xfinity-broadband-isp-throttling',
  '/solutions/deutsche-telekom-gaming-packet-loss': '/solutions',
  '/solutions/vodafone-uk-pro-p2p-port-forwarding': '/solutions/vodafone-uk-gaming-packet-loss',
  '/guides/stop-isp-throttling-uk-broadband': '/guides/fix-isp-dns-hijacking-and-throttling',
  '/solutions/bt-halo-smart-hub-2-p2p-port-forwarding': '/solutions/bt-broadband-gaming-packet-loss',
  '/setup/ps5-xbox-gaming-router': '/setup/steam-deck-vpn',
  // Redirect 0-impression sibling slugs to GSC Page-1 winning canonicals
  '/solutions/virgin-media-p2p-port-forwarding': '/solutions/virgin-media-remote-dev-ssh',
  '/solutions/t-mobile-5g-home-internet-isp-throttling': '/solutions/t-mobile-5g-home-internet-remote-dev-ssh',
  '/solutions/community-fibre-london-isp-throttling': '/solutions/community-fibre-london-wireguard-cgnat',
  '/solutions/talktalk-p2p-port-forwarding': '/solutions/talktalk-fibre-wireguard-cgnat',
  '/solutions/community-fibre-london-p2p-port-forwarding': '/solutions/community-fibre-london-wireguard-cgnat',
  '/solutions/hotel-captive-portal-wifi-p2p-port-forwarding': '/solutions/hotel-captive-portal-wifi-wireguard',
  '/solutions/hyperoptic-broadband-isp-throttling': '/solutions/talktalk-fibre-wireguard-cgnat'
};

// Retired legacy antivirus comparison pages consolidated to /vs (Requirement R1 / Feature F3)
export const RETIRED_VS_SLUGS = new Set([
  'goose-vpn',
  'le-vpn',
  'panda-dome-vpn',
  'zoogvpn',
  'vpn-ac',
  'perfect-privacy',
  'f-secure-freedome',
  'kaspersky-vpn',
  'keepsolid-vpn-unlimited',
  'norton-secure-vpn',
  'mcafee-safe-connect',
  'avira-phantom-vpn',
  'avg-secure-vpn',
  'avast-secureline',
  'avast-secureline-vpn',
  'bitdefender-vpn',
  'malwarebytes-privacy-vpn',
  'ivacy-vpn',
  'fastestvpn'
]);

// Authoritative indexable pillars across all 4 pSEO clusters (62 curated canonicals)
export const AUTHORITATIVE_SOLUTIONS_PILLARS = new Set([
  "brsk-better-net-uk-voip-teams-zoom-jitter",
  "bt-broadband-gaming-packet-loss",
  "comcast-xfinity-broadband-isp-throttling",
  "community-fibre-london-wireguard-cgnat",
  "eduroam-campus-wifi-gaming-packet-loss",
  "ee-5g-mobile-hotspot-voip-teams-zoom-jitter",
  "gigaclear-rural-fibre-gaming-packet-loss",
  "hotel-captive-portal-wifi-wireguard",
  "national-rail-train-wifi-remote-dev-ssh",
  "nhs-guest-wifi-voip-teams-zoom-jitter",
  "o2-uk-mobile-tethering-uhd-streaming-buffering",
  "rogers-ignite-canada-isp-throttling",
  "sky-broadband-gaming-packet-loss",
  "starlink-satellite-uk-isp-throttling",
  "t-mobile-5g-home-internet-remote-dev-ssh",
  "talktalk-fibre-wireguard-cgnat",
  "telstra-nbn-australia-gaming-packet-loss",
  "three-5g-home-broadband-uhd-streaming-buffering",
  "toob-full-fibre-uk-voip-teams-zoom-jitter",
  "virgin-media-remote-dev-ssh",
  "vodafone-uk-gaming-packet-loss",
  "youfibre-uk-wifi-arp-spoofing-protection",
  "zen-internet-uk-isp-throttling"
]);

export const AUTHORITATIVE_SETUP_PILLARS = new Set([
  "almalinux-9-wireguard-gateway",
  "apple-tv-tvos-17-wireguard",
  "asuswrt-merlin-vpn-router",
  "freebsd-14-wireguard-kmod",
  "gl-inet-travel-router",
  "linux-cli-wireguard",
  "macos-apple-silicon-vpn",
  "nvidia-shield-tv-pro-wireguard",
  "openwrt-wireguard-router",
  "pfsense-opnsense-router",
  "raspberry-pi-home-gateway",
  "steam-deck-vpn",
  "synology-nas-docker-vpn",
  "ubiquiti-unifi-dream-machine-wireguard",
  "windows-11-wireguard-vpn"
]);

export const AUTHORITATIVE_GUIDES_PILLARS = new Set([
  "block-philips-titan-os-acr",
  "block-sony-bravia-samba-tv-acr",
  "detect-unknown-devices-on-home-wifi",
  "disable-ipv6-leak-windows-linux",
  "fix-isp-dns-hijacking-and-throttling",
  "fix-wireguard-mtu-fragmentation-pppoe",
  "prevent-webrtc-ip-leak-chromium-firefox",
  "prevent-windows-11-dns-leaks-doh",
  "public-hotel-airport-wifi-security",
  "stop-isp-deep-packet-inspection-dpi",
  "stop-lg-smart-tv-acr-spying",
  "stop-roku-vizio-firetv-spying",
  "stop-samsung-smart-tv-acr-tracking"
]);

export const AUTHORITATIVE_VS_PILLARS = new Set([
  "cloudflare-warp-plus",
  "cyberghost",
  "expressvpn",
  "ipvanish",
  "mullvad",
  "nordvpn",
  "private-internet-access",
  "protonvpn",
  "surfshark",
  "totalvpn",
  "windscribe"
]);

// Specific Consolidation Target Map for /solutions/ sub-pages
export const SPECIFIC_SOLUTIONS_CANONICAL_MAP = {
  "eduroam-campus-wifi-p2p-port-forwarding": "/solutions/eduroam-campus-wifi-gaming-packet-loss",
  "eduroam-campus-wifi-remote-dev-ssh": "/solutions/eduroam-campus-wifi-gaming-packet-loss",
  "eduroam-campus-wifi-uhd-streaming-buffering": "/solutions/eduroam-campus-wifi-gaming-packet-loss",
  "eduroam-campus-wifi-isp-throttling": "/solutions/eduroam-campus-wifi-gaming-packet-loss",
  "talktalk-p2p-port-forwarding": "/solutions/talktalk-fibre-wireguard-cgnat",
  "talktalk-gaming-packet-loss": "/solutions/talktalk-fibre-wireguard-cgnat",
  "talktalk-remote-dev-ssh": "/solutions/talktalk-fibre-wireguard-cgnat",
  "talktalk-uhd-streaming-buffering": "/solutions/talktalk-fibre-wireguard-cgnat",
  "talktalk-isp-throttling": "/solutions/talktalk-fibre-wireguard-cgnat",
  "talktalk-fibre-uk-uhd-streaming-buffering": "/solutions/talktalk-fibre-wireguard-cgnat",
  "talktalk-fibre-uk-wifi-arp-spoofing-protection": "/solutions/talktalk-fibre-wireguard-cgnat",
  "virgin-media-ireland-isp-throttling": "/solutions",
  "virgin-media-p2p-port-forwarding": "/solutions/virgin-media-remote-dev-ssh",
  "virgin-media-uhd-streaming-buffering": "/solutions/virgin-media-remote-dev-ssh",
  "virgin-media-uk-isp-throttling": "/solutions/virgin-media-remote-dev-ssh",
  "virgin-media-gaming-packet-loss": "/solutions/virgin-media-remote-dev-ssh",
  "virgin-media-warzone-packet-loss": "/solutions/virgin-media-remote-dev-ssh",
  "virgin-media-isp-throttling": "/solutions/virgin-media-remote-dev-ssh",
  "t-mobile-5g-home-internet-isp-throttling": "/solutions/t-mobile-5g-home-internet-remote-dev-ssh",
  "t-mobile-5g-home-discord-voice-drop": "/solutions/t-mobile-5g-home-internet-remote-dev-ssh",
  "community-fibre-london-p2p-port-forwarding": "/solutions/community-fibre-london-wireguard-cgnat",
  "community-fibre-london-isp-throttling": "/solutions/community-fibre-london-wireguard-cgnat",
  "bt-broadband-p2p-port-forwarding": "/solutions/bt-broadband-gaming-packet-loss",
  "bt-broadband-remote-dev-ssh": "/solutions/bt-broadband-gaming-packet-loss",
  "bt-broadband-uhd-streaming-buffering": "/solutions/bt-broadband-gaming-packet-loss",
  "bt-broadband-iptv-isp-blocking": "/solutions/bt-broadband-gaming-packet-loss",
  "bt-full-fibre-uk-uhd-streaming-buffering": "/solutions/bt-broadband-gaming-packet-loss",
  "bt-halo-smart-hub-2-p2p-port-forwarding": "/solutions/bt-broadband-gaming-packet-loss",
  "sky-broadband-p2p-port-forwarding": "/solutions/sky-broadband-gaming-packet-loss",
  "sky-broadband-remote-dev-ssh": "/solutions/sky-broadband-gaming-packet-loss",
  "sky-broadband-uhd-streaming-buffering": "/solutions/sky-broadband-gaming-packet-loss",
  "sky-broadband-iptv-isp-blocking": "/solutions/sky-broadband-gaming-packet-loss",
  "sky-broadband-uk-uhd-streaming-buffering": "/solutions/sky-broadband-gaming-packet-loss",
  "sky-broadband-uk-voip-teams-zoom-jitter": "/solutions/sky-broadband-gaming-packet-loss",
  "vodafone-ireland-siro-isp-throttling": "/solutions",
  "vodafone-uk-p2p-port-forwarding": "/solutions/vodafone-uk-gaming-packet-loss",
  "vodafone-uk-remote-dev-ssh": "/solutions/vodafone-uk-gaming-packet-loss",
  "vodafone-uk-uhd-streaming-buffering": "/solutions/vodafone-uk-gaming-packet-loss",
  "vodafone-uk-pro-p2p-port-forwarding": "/solutions/vodafone-uk-gaming-packet-loss",
  "vodafone-full-fibre-uk-smart-tv-acr-blocking": "/solutions/vodafone-uk-gaming-packet-loss",
  "comcast-xfinity-p2p-port-forwarding": "/solutions/comcast-xfinity-broadband-isp-throttling",
  "deutsche-telekom-gaming-packet-loss": "/solutions",
  "deutsche-telekom-iptv-isp-blocking": "/solutions",
  "deutsche-telekom-dsl-isp-throttling": "/solutions",
  "shaw-rogers-fibre-plus-isp-throttling": "/solutions/rogers-ignite-canada-isp-throttling",
  "rogers-ignite-ca-teams-zoom-jitter": "/solutions/rogers-ignite-canada-isp-throttling",
  "ee-mobile-5g-uk-cgnat-port-forwarding": "/solutions/ee-5g-mobile-hotspot-voip-teams-zoom-jitter",
  "ee-5g-mobile-hotspot-isp-throttling": "/solutions/ee-5g-mobile-hotspot-voip-teams-zoom-jitter",
  "ee-5g-mobile-hotspot-wifi-arp-spoofing-protection": "/solutions/ee-5g-mobile-hotspot-voip-teams-zoom-jitter",
  "three-5g-uk-uhd-streaming-buffering": "/solutions/three-5g-home-broadband-uhd-streaming-buffering",
  "three-5g-home-broadband-isp-throttling": "/solutions/three-5g-home-broadband-uhd-streaming-buffering",
  "three-5g-home-broadband-voip-teams-zoom-jitter": "/solutions/three-5g-home-broadband-uhd-streaming-buffering",
  "o2-uk-mobile-tethering-isp-throttling": "/solutions/o2-uk-mobile-tethering-uhd-streaming-buffering",
  "nhs-guest-wifi-isp-throttling": "/solutions/nhs-guest-wifi-voip-teams-zoom-jitter",
  "nhs-guest-wifi-uhd-streaming-buffering": "/solutions/nhs-guest-wifi-voip-teams-zoom-jitter",
  "hotel-captive-portal-wifi-p2p-port-forwarding": "/solutions/hotel-captive-portal-wifi-wireguard",
  "hotel-captive-portal-wifi-isp-throttling": "/solutions/hotel-captive-portal-wifi-wireguard",
  "national-rail-train-wifi-isp-throttling": "/solutions/national-rail-train-wifi-remote-dev-ssh",
  "gigaclear-rural-fibre-isp-throttling": "/solutions/gigaclear-rural-fibre-gaming-packet-loss",
  "gigaclear-rural-fibre-voip-teams-zoom-jitter": "/solutions/gigaclear-rural-fibre-gaming-packet-loss",
  "gigaclear-rural-fibre-wifi-arp-spoofing-protection": "/solutions/gigaclear-rural-fibre-gaming-packet-loss",
  "zen-internet-uk-gaming-packet-loss": "/solutions/zen-internet-uk-isp-throttling",
  "youfibre-uk-isp-throttling": "/solutions/youfibre-uk-wifi-arp-spoofing-protection",
  "youfibre-uk-voip-teams-zoom-jitter": "/solutions/youfibre-uk-wifi-arp-spoofing-protection",
  "starlink-rv-roam-isp-throttling": "/solutions/starlink-satellite-uk-isp-throttling",
  "telstra-nbn-au-valorant-high-ping": "/solutions/telstra-nbn-australia-gaming-packet-loss",
  "telstra-nbn-australia-isp-throttling": "/solutions/telstra-nbn-australia-gaming-packet-loss",
  "hyperoptic-broadband-isp-throttling": "/solutions/talktalk-fibre-wireguard-cgnat"
};

export const EXACT_CANONICAL_REDIRECTS = {
  // Core Tool & Competitor Aliases (Requirement R1 / Feature F4)
  '/leak-test': '/tools/leak-test',
  '/leak-test.html': '/tools/leak-test',
  '/isp-throttling-test': '/tools/isp-throttling-test',
  '/isp-throttling-test.html': '/tools/isp-throttling-test',
  '/tools/mtu-calculator': '/tools/isp-throttling-test',
  '/tools/mtu-calculator.html': '/tools/isp-throttling-test',
  '/vs/totalvpn.html': '/vs/totalvpn',
  '/vs-totalvpn': '/vs/totalvpn',
  '/vs-totalvpn.html': '/vs/totalvpn',
  '/alternatives-totalvpn': '/alternatives/totalvpn',
  '/alternatives-totalvpn.html': '/alternatives/totalvpn',
  '/de-index': '/de',
  '/de-index.html': '/de',
  '/fr-index': '/fr',
  '/fr-index.html': '/fr',
  '/es-index': '/es',
  '/es-index.html': '/es',
  '/de-pricing': '/de/pricing',
  '/de-pricing.html': '/de/pricing',
  '/fr-pricing': '/fr/pricing',
  '/fr-pricing.html': '/fr/pricing',
  '/es-pricing': '/es/pricing',
  '/es-pricing.html': '/es/pricing',
  '/de-leak-test': '/de/tools/leak-test',
  '/de-leak-test.html': '/de/tools/leak-test',
  '/fr-leak-test': '/fr/tools/leak-test',
  '/fr-leak-test.html': '/fr/tools/leak-test',
  '/es-leak-test': '/es/tools/leak-test',
  '/es-leak-test.html': '/es/tools/leak-test',
  // Setup Guide Aliases (Single-hop targets inside 15 kept setup pillars or /setup hub)
  '/setup/draytek-vigor-2962-wireguard': '/setup',
  '/setup/firewalla-gold-plus-wireguard': '/setup',
  '/setup/openwrt-luci-wireguard-interface': '/setup/openwrt-wireguard-router',
  '/setup/openwrt-travel-glinet-dropin': '/setup/gl-inet-travel-router',
  '/setup/opnsense-24-kernel-wireguard': '/setup/pfsense-opnsense-router',
  '/setup/pfsense-plus-wireguard-client': '/setup/pfsense-opnsense-router',
  '/setup/raspberry-pi-5-wireguard-gateway': '/setup/raspberry-pi-home-gateway',
  '/setup/steamos-steam-deck-wireguard': '/setup/steam-deck-vpn',
  '/setup/synology-dsm-7-wireguard': '/setup/synology-nas-docker-vpn',
  '/setup/asuswrt-merlin-vpn-client': '/setup/asuswrt-merlin-vpn-router',
  '/setup/windows-11-wireguard-client': '/setup/windows-11-wireguard-vpn',
  '/setup/ps5-xbox-gaming-router': '/setup/steam-deck-vpn',
  // Guides Aliases
  '/guides/block-lg-webos-liveplus-acr': '/guides/stop-lg-smart-tv-acr-spying',
  '/guides/block-roku-os-smart-tv-telemetry': '/guides/stop-roku-vizio-firetv-spying',
  '/guides/block-samsung-tizen-smart-hub-acr': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/guides/block-vizio-smartcast-inscape-acr': '/guides/stop-roku-vizio-firetv-spying',
  '/guides/stop-isp-dns-hijacking-nxdomain': '/guides/fix-isp-dns-hijacking-and-throttling',
  '/guides/block-samsung-tv-acr-tracking': '/guides/stop-samsung-smart-tv-acr-tracking',
  '/guides/block-lg-webos-acr-tracking': '/guides/stop-lg-smart-tv-acr-spying',
  '/guides/stop-isp-throttling-uk-broadband': '/guides/fix-isp-dns-hijacking-and-throttling',
  // Competitor Brand Aliases
  '/vs/pia-private-internet-access': '/vs/private-internet-access',
  '/vs/surfshark-one': '/vs/surfshark',
  '/vs/warp-plus-team': '/vs/cloudflare-warp-plus',
  // P0 Tracked Keyword & Legacy Aliases
  '/guides/isp-throttling': '/guides/fix-isp-dns-hijacking-and-throttling',
  '/tools/dns-leak-test': '/tools/leak-test',
  '/tools/smart-tv-acr-test': '/tools/smart-tv-tracking-check',
  '/tools/wireguard-config-generator': '/setup',
  '/vpn/windows': '/setup/windows-11-wireguard-vpn'
};

const SOL_SUFFIX_RE = /-(isp-throttling|remote-dev-ssh|p2p-port-forwarding|gaming-packet-loss|warzone-packet-loss|twitch-4k-buffering|teams-zoom-jitter|valorant-high-ping|cgnat-port-forwarding|iptv-isp-blocking|wifi-arp-spoofing-protection|voip-teams-zoom-jitter|uhd-streaming-buffering|discord-voice-drop|broadband-isp-throttling|mobile-hotspot-voip-teams-zoom-jitter|rural-fibre-gaming-packet-loss|campus-wifi-gaming-packet-loss)$/;

const SORTED_SOLUTIONS_PREFIXES = [
  { prefix: 'bt-broadband', target: '/solutions/bt-broadband-gaming-packet-loss' },
  { prefix: 'virgin-media-ireland', target: '/solutions' },
  { prefix: 'virgin-media', target: '/solutions/virgin-media-remote-dev-ssh' },
  { prefix: 'sky-broadband', target: '/solutions/sky-broadband-gaming-packet-loss' },
  { prefix: 'talktalk', target: '/solutions/talktalk-fibre-wireguard-cgnat' },
  { prefix: 'vodafone-ireland', target: '/solutions' },
  { prefix: 'vodafone-uk', target: '/solutions/vodafone-uk-gaming-packet-loss' },
  { prefix: 'eduroam-campus-wifi', target: '/solutions/eduroam-campus-wifi-gaming-packet-loss' },
  { prefix: 'gigaclear-rural-fibre', target: '/solutions/gigaclear-rural-fibre-gaming-packet-loss' },
  { prefix: 'comcast-xfinity', target: '/solutions/comcast-xfinity-broadband-isp-throttling' },
  { prefix: 'rogers-ignite', target: '/solutions/rogers-ignite-canada-isp-throttling' },
  { prefix: 'shaw-rogers', target: '/solutions/rogers-ignite-canada-isp-throttling' },
  { prefix: 'zen-internet-uk', target: '/solutions/zen-internet-uk-isp-throttling' },
  { prefix: 'ee-5g-mobile-hotspot', target: '/solutions/ee-5g-mobile-hotspot-voip-teams-zoom-jitter' },
  { prefix: 'ee-mobile-5g-uk', target: '/solutions/ee-5g-mobile-hotspot-voip-teams-zoom-jitter' },
  { prefix: 'three-5g-home-broadband', target: '/solutions/three-5g-home-broadband-uhd-streaming-buffering' },
  { prefix: 'o2-uk-mobile-tethering', target: '/solutions/o2-uk-mobile-tethering-uhd-streaming-buffering' },
  { prefix: 'nhs-guest-wifi', target: '/solutions/nhs-guest-wifi-voip-teams-zoom-jitter' },
  { prefix: 'hotel-captive-portal-wifi', target: '/solutions/hotel-captive-portal-wifi-wireguard' },
  { prefix: 'national-rail-train-wifi', target: '/solutions/national-rail-train-wifi-remote-dev-ssh' },
  { prefix: 'youfibre-uk', target: '/solutions/youfibre-uk-wifi-arp-spoofing-protection' },
  { prefix: 'toob-full-fibre-uk', target: '/solutions/toob-full-fibre-uk-voip-teams-zoom-jitter' },
  { prefix: 'brsk-better-net-uk', target: '/solutions/brsk-better-net-uk-voip-teams-zoom-jitter' },
  { prefix: 'community-fibre-london', target: '/solutions/community-fibre-london-wireguard-cgnat' },
  { prefix: 'hyperoptic', target: '/solutions/talktalk-fibre-wireguard-cgnat' },
  { prefix: 'starlink', target: '/solutions/starlink-satellite-uk-isp-throttling' },
  { prefix: 't-mobile-5g-home', target: '/solutions/t-mobile-5g-home-internet-remote-dev-ssh' },
  { prefix: 'telstra-nbn', target: '/solutions/telstra-nbn-australia-gaming-packet-loss' }
].sort((a, b) => b.prefix.length - a.prefix.length);

const PRUNED_410_PATHS = new Set([
  '/popup-alternatives',
  '/prototype-ergonomic-hub',
  '/prototype-ergonomic-option-1',
  '/prototype-ergonomic-option-2',
  '/prototype-ergonomic-option-3',
  '/prototype-ergonomic-option-4',
  '/prototype-ergonomic-option-5',
  '/prototype-memorisely-ui',
  '/prototype-mockup-a',
  '/prototype-mockup-b',
  '/sweepr-motion-review',
  '/sweepr-vpn-scorecard',
  '/ui-ux-audit-mockups'
]);

const NON_INDEXABLE_ROUTE_ALIASES = new Set(['/order', '/checkout', '/login', '/dashboard', '/welcome', '/uninstall']);

const ROUTE_ALIASES = {
  '/': 'index.html',
  '/de': 'de-index.html',
  '/fr': 'fr-index.html',
  '/es': 'es-index.html',
  '/pricing': 'pricing.html',
  '/de/pricing': 'de-pricing.html',
  '/fr/pricing': 'fr-pricing.html',
  '/es/pricing': 'es-pricing.html',
  '/order': 'order.html',
  '/checkout': 'order.html',
  '/login': 'login.html',
  '/dashboard': 'dashboard.html',
  '/welcome': 'welcome.html',
  '/uninstall': 'uninstall.html',
  '/ai-info': 'ai-info.html',
  '/faq': 'faq.html',
  '/refund': 'refund.html',
  '/terms': 'terms.html',
  '/privacy': 'privacy.html',
  '/warrant-canary': 'warrant-canary.html',
  '/support': 'support.html',
  '/guides': 'guides.html',
  '/setup': 'setup.html',
  '/solutions': 'solutions.html',
  '/vs': 'vs.html',
  '/vs/totalvpn': 'vs/totalvpn.html',
  '/alternatives/totalvpn': 'alternatives-totalvpn.html',
  '/tools': 'tools.html',
  '/tools/leak-test': 'leak-test.html',
  '/tools/isp-throttling-test': 'isp-throttling-test.html',
  '/tools/vpn-renewal-price-checker': 'vpn-renewal-price-checker.html',
  '/tools/smart-tv-tracking-check': 'smart-tv-tracking-check.html',
  '/tools/whats-on-my-wifi': 'whats-on-my-wifi.html',
  '/public-wifi': 'public-wifi.html',
  '/de/tools/leak-test': 'de-leak-test.html',
  '/fr/tools/leak-test': 'fr-leak-test.html',
  '/es/tools/leak-test': 'es-leak-test.html',
  '/pt-br/tools/leak-test': 'pt-br-leak-test.html',
  '/sv/tools/leak-test': 'sv-leak-test.html'
};

/**
 * Resolves deterministic canonical 301 redirect targets for legacy,
 * consolidated, and retired URLs in strictly 1 hop before static file lookup.
 *
 * @param {string} rawPath - Incoming req pathname
 * @returns {string|null} - Redirect target path or null if route is active/unmatched
 */
export function resolveCanonical301(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return null;

  let pathname = rawPath;
  try {
    pathname = decodeURIComponent(rawPath);
  } catch {}
  pathname = pathname.toLowerCase().replace(/\/+$/, '') || '/';

  if (CANONICAL_REDIRECTS[pathname]) return CANONICAL_REDIRECTS[pathname];
  if (EXACT_CANONICAL_REDIRECTS[pathname]) return EXACT_CANONICAL_REDIRECTS[pathname];

  const isHtml = pathname.endsWith('.html');
  const cleanPath = isHtml ? pathname.slice(0, -5) : pathname;

  if (isHtml) {
    if (CANONICAL_REDIRECTS[cleanPath]) return CANONICAL_REDIRECTS[cleanPath];
    if (EXACT_CANONICAL_REDIRECTS[cleanPath]) return EXACT_CANONICAL_REDIRECTS[cleanPath];
    if (cleanPath === '/download') return '/download';
    if (ROUTE_ALIASES[cleanPath] && cleanPath !== '/' && !NON_INDEXABLE_ROUTE_ALIASES.has(cleanPath)) {
      return cleanPath;
    }
  }

  // Smart-TV ACR Pattern: Any /solutions/*-smart-tv-acr-blocking -> Samsung ACR guide
  if (/^\/solutions\/[a-z0-9-]+-smart-tv-acr-blocking$/i.test(cleanPath)) {
    return '/guides/stop-samsung-smart-tv-acr-tracking';
  }

  // /vs/{slug}: 11 authoritative comparisons kept (including /vs/totalvpn); others -> /vs
  const vsMatch = cleanPath.match(/^\/vs\/([a-z0-9-]+)$/i);
  if (vsMatch) {
    const slug = vsMatch[1];
    if (RETIRED_VS_SLUGS.has(slug) || !AUTHORITATIVE_VS_PILLARS.has(slug)) {
      return '/vs';
    }
    return isHtml ? cleanPath : null;
  }

  // /solutions/{slug}: specific map -> authoritative 24 -> prefix -> /solutions
  const solMatch = cleanPath.match(/^\/solutions\/([a-z0-9-]+)$/i);
  if (solMatch) {
    const slug = solMatch[1];
    if (SPECIFIC_SOLUTIONS_CANONICAL_MAP[slug]) return SPECIFIC_SOLUTIONS_CANONICAL_MAP[slug];
    if (AUTHORITATIVE_SOLUTIONS_PILLARS.has(slug)) return isHtml ? cleanPath : null;
    for (const { prefix, target } of SORTED_SOLUTIONS_PREFIXES) {
      if (slug.startsWith(`${prefix}-`)) return target;
    }
    return '/solutions';
  }

  // /setup/{slug}: only 15 authoritative setups kept; retired hardware aliases -> 1-hop parent or /setup
  const setupMatch = cleanPath.match(/^\/setup\/([a-z0-9-]+)$/i);
  if (setupMatch) {
    const slug = setupMatch[1];
    if (AUTHORITATIVE_SETUP_PILLARS.has(slug)) return isHtml ? cleanPath : null;
    if (slug.startsWith('gl-inet-')) return '/setup/gl-inet-travel-router';
    if (/^(qnap|asustor|truenas|unraid)-/.test(slug)) return '/setup/synology-nas-docker-vpn';
    if (/^(ubiquiti|unifi)-/.test(slug)) return '/setup/ubiquiti-unifi-dream-machine-wireguard';
    if (/^(netgate|protectli)-/.test(slug)) return '/setup/pfsense-opnsense-router';
    if (slug.startsWith('asus-rog-')) return '/setup/asuswrt-merlin-vpn-router';
    if (/^(arch-linux|debian|fedora|alpinelinux|nixos|docker-gluetun)-/.test(slug)) return '/setup/linux-cli-wireguard';
    if (slug.startsWith('wsl2-')) return '/setup/windows-11-wireguard-vpn';
    if (/^(rog-ally|nintendo-switch|playstation-5|xbox-series-x|ps5-xbox)-/.test(slug)) return '/setup/steam-deck-vpn';
    if (/^(casaos|zimaboard)-/.test(slug)) return '/setup/raspberry-pi-home-gateway';
    return '/setup';
  }

  // /guides/{slug}: only 13 authoritative guides kept; retired guide variants -> 1-hop parent or /guides
  const guideMatch = cleanPath.match(/^\/guides\/([a-z0-9-]+)$/i);
  if (guideMatch) {
    const slug = guideMatch[1];
    if (AUTHORITATIVE_GUIDES_PILLARS.has(slug)) return isHtml ? cleanPath : null;
    if (/^block-(hisense|panasonic|sharp|tcl)-/.test(slug)) return '/guides/stop-samsung-smart-tv-acr-tracking';
    if (/^(fix-udp-bufferbloat|wireguard-mtu)-/.test(slug)) return '/guides/fix-wireguard-mtu-fragmentation-pppoe';
    if (/^(stop-5g-hotspot|stop-isp-tcp-reset)-/.test(slug)) return '/guides/stop-isp-deep-packet-inspection-dpi';
    if (slug.startsWith('stop-isp-dns-hijacking-')) return '/guides/fix-isp-dns-hijacking-and-throttling';
    return '/guides';
  }

  // Strip .html for active tools
  if (isHtml && /^\/tools\/[a-z0-9-]+$/i.test(cleanPath)) {
    return cleanPath;
  }

  return null;
}

function readRawBody(req, maxBytes = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    if (req.headers?.['transfer-encoding'] && req.headers?.['content-length']) {
      try { req.resume(); } catch {}
      const err = new Error('smuggled_headers_rejected');
      err.statusCode = 400;
      reject(err);
      return;
    }
    const rawCl = req.headers?.['content-length'];
    if (typeof rawCl === 'string' && rawCl.includes(',')) {
      try { req.resume(); } catch {}
      const err = new Error('duplicate_content_length');
      err.statusCode = 400;
      reject(err);
      return;
    }
    const declaredLen = Number(rawCl || 0);
    if (Number.isFinite(declaredLen) && declaredLen > maxBytes) {
      try { req.resume(); } catch {}
      const err = new Error('payload_too_large');
      err.statusCode = 413;
      reject(err);
      return;
    }
    let body = '';
    let totalBytes = 0;
    let rejected = false;
    req.on('data', (chunk) => {
      if (rejected) return;
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        rejected = true;
        body = '';
        try { req.resume(); } catch {}
        const err = new Error('payload_too_large');
        err.statusCode = 413;
        reject(err);
        return;
      }
      body += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!rejected) resolve(body);
    });
    req.on('error', (err) => {
      if (!rejected) reject(err);
    });
  });
}

async function readJsonBody(req, maxBytes = MAX_BODY_BYTES) {
  try {
    const raw = await readRawBody(req, maxBytes);
    const parsed = JSON.parse(raw || '{}', (key, value) => {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        return undefined;
      }
      return value;
    });
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (err) {
    if (err && err.statusCode === 413) {
      return { __tooLarge: true };
    }
    return {};
  }
}

function sendJson(res, status, payload, extraHeaders = {}, req = null) {
  const allowedOrigin = req ? resolveTrustedOrigin(req) : PUBLIC_URL;
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': allowedOrigin,
    'X-Robots-Tag': 'noindex, nofollow',
    Vary: 'Origin',
    ...COMMON_SECURITY_HEADERS,
    ...extraHeaders
  });
  res.end(JSON.stringify(payload));
}

const SPECULATION_RULES_HTML = `<script type="speculationrules">
{
  "prefetch": [
    {
      "where": {
        "and": [
          { "href_matches": "/*" },
          { "not": { "href_matches": "/api/*" } },
          { "not": { "href_matches": "/download*" } },
          { "not": { "href_matches": "/order*" } },
          { "not": { "href_matches": "/login*" } },
          { "not": { "href_matches": "/dashboard*" } },
          { "not": { "href_matches": "/delete-account*" } },
          { "not": { "href_matches": "/checkout/*" } },
          { "not": { "href_matches": "/uninstall*" } },
          { "not": { "href_matches": "/welcome*" } }
        ]
      },
      "eagerness": "moderate"
    }
  ],
  "prerender": [
    {
      "where": {
        "or": [
          { "href_matches": "/pricing" },
          { "href_matches": "/tools/leak-test" },
          { "href_matches": "/tools/isp-throttling-test" }
        ]
      },
      "eagerness": "conservative"
    }
  ]
}
</script>`;

function prefersMarkdown(acceptHeader) {
  const raw = String(acceptHeader || '').trim().toLowerCase();
  if (!raw || !raw.includes('text/markdown')) return false;
  let mdQ = 0;
  let htmlQ = 0;
  let hasHtml = false;
  for (const part of raw.split(',')) {
    const segs = part.split(';').map((s) => s.trim()).filter(Boolean);
    if (!segs.length) continue;
    const mime = segs[0];
    let q = 1;
    for (let i = 1; i < segs.length; i++) {
      const m = segs[i].match(/^q\s*=\s*([0-9.]+)$/i);
      if (m) {
        const parsed = parseFloat(m[1]);
        if (Number.isFinite(parsed)) q = Math.max(0, Math.min(1, parsed));
      }
    }
    if (mime === 'text/markdown') mdQ = Math.max(mdQ, q);
    else if (mime === 'text/html') {
      hasHtml = true;
      htmlQ = Math.max(htmlQ, q);
    }
  }
  if (mdQ <= 0) return false;
  return !hasHtml || mdQ >= htmlQ;
}

function decodeHtmlEntitiesForMd(str) {
  const named = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
    mdash: '—',
    ndash: '–',
    rarr: '→',
    larr: '←',
    uarr: '↑',
    darr: '↓',
    rsaquo: '›',
    lsaquo: '‹',
    bull: '•',
    middot: '·',
    pound: '£',
    euro: '€',
    yen: '¥',
    copy: '©',
    reg: '®',
    trade: '™',
    deg: '°',
    plusmn: '±',
    times: '×',
    hellip: '…',
    rsquo: '’',
    lsquo: '‘',
    ldquo: '“',
    rdquo: '”',
    ccedil: 'ç',
    ecirc: 'ê',
    ntilde: 'ñ',
    check: '✓'
  };
  return String(str || '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const cp = parseInt(hex, 16);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : _;
    })
    .replace(/&#([0-9]+);/g, (_, dec) => {
      const cp = parseInt(dec, 10);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : _;
    })
    .replace(/&([a-zA-Z]+);/g, (m, name) => (Object.prototype.hasOwnProperty.call(named, name) ? named[name] : m));
}

function findHtmlTagEnd(str, startIdx) {
  let quote = null;
  for (let i = startIdx + 1; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === '>') {
      return i;
    }
  }
  return -1;
}

function stripBalancedHtmlTags(str, tagName, shouldStripFn = null) {
  const openRe = new RegExp(`<${tagName}(?=[\\s/>])`, 'gi');
  const tokenRe = new RegExp(`<(/?)${tagName}(?=[\\s/>])`, 'gi');
  let out = '';
  let cursor = 0;

  while (cursor < str.length) {
    openRe.lastIndex = cursor;
    const m = openRe.exec(str);
    if (!m) {
      out += str.slice(cursor);
      break;
    }
    const startIdx = m.index;
    const tagEnd = findHtmlTagEnd(str, startIdx);
    if (tagEnd === -1) {
      out += str.slice(cursor);
      break;
    }
    const openTagText = str.slice(startIdx, tagEnd + 1);
    const attrs = str.slice(startIdx + 1 + tagName.length, tagEnd);
    const isSelfClosing = /\/\s*>$/.test(openTagText);

    let closeEnd = tagEnd + 1;
    let inner = '';
    if (!isSelfClosing) {
      let depth = 1;
      tokenRe.lastIndex = tagEnd + 1;
      while (depth > 0) {
        const tm = tokenRe.exec(str);
        if (!tm) {
          closeEnd = str.length;
          break;
        }
        const tEnd = findHtmlTagEnd(str, tm.index);
        if (tEnd === -1) {
          closeEnd = str.length;
          break;
        }
        if (tm[1] === '/') {
          depth--;
          if (depth === 0) {
            closeEnd = tEnd + 1;
            inner = str.slice(tagEnd + 1, tm.index);
          }
        } else {
          const nestedText = str.slice(tm.index, tEnd + 1);
          if (!/\/\s*>$/.test(nestedText)) {
            depth++;
          }
        }
        tokenRe.lastIndex = tEnd + 1;
      }
      if (depth > 0 && closeEnd === str.length) {
        inner = str.slice(tagEnd + 1);
      }
    }

    const shouldStrip = shouldStripFn ? shouldStripFn(attrs, inner) : true;
    if (shouldStrip) {
      out += str.slice(cursor, startIdx);
      cursor = closeEnd;
    } else {
      out += str.slice(cursor, tagEnd + 1);
      cursor = tagEnd + 1;
    }
  }
  return out;
}

function stripHtmlTagsQuoteAware(str, replacement = ' ') {
  const input = String(str || '');
  let out = '';
  let i = 0;
  while (i < input.length) {
    const lt = input.indexOf('<', i);
    if (lt === -1) {
      out += input.slice(i);
      break;
    }
    out += input.slice(i, lt);
    const nextChar = input[lt + 1] || '';
    if (/[a-zA-Z!/]/.test(nextChar)) {
      const tagEnd = findHtmlTagEnd(input, lt);
      if (tagEnd !== -1) {
        out += replacement;
        i = tagEnd + 1;
        continue;
      }
    }
    out += '<';
    i = lt + 1;
  }
  return out;
}

function replaceOpenCloseTagQuoteAware(str, tagPattern, replacer) {
  const input = String(str || '');
  const openRe = new RegExp(`<(${tagPattern})(?=[\\s>/])`, 'gi');
  let out = '';
  let cursor = 0;
  while (cursor < input.length) {
    openRe.lastIndex = cursor;
    const m = openRe.exec(input);
    if (!m) {
      out += input.slice(cursor);
      break;
    }
    const startIdx = m.index;
    const tagName = m[1];
    const tagEnd = findHtmlTagEnd(input, startIdx);
    if (tagEnd === -1) {
      out += input.slice(cursor);
      break;
    }
    const openTagText = input.slice(startIdx, tagEnd + 1);
    if (/\/\s*>$/.test(openTagText)) {
      out += input.slice(cursor, tagEnd + 1);
      cursor = tagEnd + 1;
      continue;
    }
    const attrs = input.slice(startIdx + 1 + tagName.length, tagEnd);
    const closeRe = new RegExp(`<\\/${tagName}\\s*>`, 'gi');
    closeRe.lastIndex = tagEnd + 1;
    const cm = closeRe.exec(input);
    if (!cm) {
      out += input.slice(cursor, tagEnd + 1);
      cursor = tagEnd + 1;
      continue;
    }
    const inner = input.slice(tagEnd + 1, cm.index);
    const replaced = replacer(attrs, inner, tagName);
    if (replaced === null || replaced === undefined) {
      out += input.slice(cursor, tagEnd + 1);
      cursor = tagEnd + 1;
      continue;
    }
    out += input.slice(cursor, startIdx) + replaced;
    cursor = cm.index + cm[0].length;
  }
  return out;
}

function replaceVoidTagQuoteAware(str, tagName, replacement) {
  const input = String(str || '');
  const openRe = new RegExp(`<${tagName}(?=[\\s>/])`, 'gi');
  let out = '';
  let cursor = 0;
  while (cursor < input.length) {
    openRe.lastIndex = cursor;
    const m = openRe.exec(input);
    if (!m) {
      out += input.slice(cursor);
      break;
    }
    const tagEnd = findHtmlTagEnd(input, m.index);
    if (tagEnd === -1) {
      out += input.slice(cursor);
      break;
    }
    out += input.slice(cursor, m.index) + replacement;
    cursor = tagEnd + 1;
  }
  return out;
}

function htmlToMarkdown(rawHtml) {
  const html = String(rawHtml || '');
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = decodeHtmlEntitiesForMd(titleMatch ? stripHtmlTagsQuoteAware(titleMatch[1], '').trim() : '');
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=(?:"([^"]*)"|'([^']*)')/i);
  const description = decodeHtmlEntitiesForMd(descMatch ? (descMatch[1] ?? descMatch[2] ?? '').trim() : '');
  const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  const canonical = canonMatch ? canonMatch[1].trim() : '';

  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  let body = bodyMatch ? bodyMatch[1] : html;

  body = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '');

  body = stripBalancedHtmlTags(body, 'svg');
  body = stripBalancedHtmlTags(body, 'nav');
  body = stripBalancedHtmlTags(body, 'header', (_attrs, inner) => /<nav\b/i.test(inner) || !/<h1\b/i.test(inner));
  body = stripBalancedHtmlTags(body, 'footer');
  body = stripBalancedHtmlTags(body, 'button');
  body = stripBalancedHtmlTags(body, 'div', (attrs) => {
    if (/\bid\s*=\s*["'](?:mobileNavDrawer|mobileNavBackdrop|langDropdownMenu|navDropdownMenu)["']/i.test(attrs)) {
      return true;
    }
    const clsMatch = attrs.match(/\bclass\s*=\s*["']([^"']*)["']/i);
    if (clsMatch) {
      const cls = clsMatch[1];
      if (/\bhidden\b/i.test(cls) && (/\bmd:hidden\b/i.test(cls) || /drawer|backdrop|dropdown/i.test(cls))) {
        return true;
      }
    }
    return false;
  });

  const codeBlocks = [];
  body = replaceOpenCloseTagQuoteAware(body, 'pre', (_attrs, preInner) => {
    let codeInner = preInner.trim();
    if (/^<code(?=\s|>)/i.test(codeInner)) {
      const codeOpenEnd = findHtmlTagEnd(codeInner, 0);
      if (codeOpenEnd !== -1) {
        codeInner = codeInner.slice(codeOpenEnd + 1).replace(/<\/code>\s*$/i, '');
      }
    }
    const cleanCode = decodeHtmlEntitiesForMd(stripHtmlTagsQuoteAware(codeInner, '')).replace(/\r\n/g, '\n').trim();
    const token = `\n\n@@SWEEPR_CODE_BLOCK_${codeBlocks.length}@@\n\n`;
    codeBlocks.push('```\n' + cleanCode + '\n```');
    return token;
  });

  const renderAnchor = (attrs, text) => {
    const hrefMatch = attrs.match(/(?:^|\s)href\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (!hrefMatch) return null;
    const href = (hrefMatch[1] ?? hrefMatch[2] ?? '').trim();
    const cleanText = stripHtmlTagsQuoteAware(text, ' ').replace(/\s+/g, ' ').trim();
    if (!cleanText || !href || href === '#' || /^javascript:/i.test(href)) return cleanText;
    return `[${cleanText}](${href})`;
  };

  const stripInline = (frag) => {
    let s = String(frag || '');
    s = replaceOpenCloseTagQuoteAware(s, 'a', renderAnchor);
    s = replaceOpenCloseTagQuoteAware(s, 'code', (_attrs, c) => '`' + stripHtmlTagsQuoteAware(c, '').trim() + '`');
    s = replaceOpenCloseTagQuoteAware(s, 'strong|b', (_attrs, b) => `**${stripHtmlTagsQuoteAware(b, ' ').replace(/\s+/g, ' ').trim()}**`);
    s = replaceOpenCloseTagQuoteAware(s, 'em|i', (_attrs, e) => `*${stripHtmlTagsQuoteAware(e, ' ').replace(/\s+/g, ' ').trim()}*`);
    return decodeHtmlEntitiesForMd(stripHtmlTagsQuoteAware(s, ' '))
      .replace(/\|/g, '\\|')
      .replace(/\s+/g, ' ')
      .trim();
  };

  body = replaceOpenCloseTagQuoteAware(body, 'table', (_attrs, tblInner) => {
    const rows = [];
    replaceOpenCloseTagQuoteAware(tblInner, 'tr', (_trAttrs, trInner) => {
      const cells = [];
      replaceOpenCloseTagQuoteAware(trInner, 'th|td', (_cellAttrs, cellInner) => {
        cells.push(stripInline(cellInner));
        return '';
      });
      if (cells.length) rows.push(cells);
      return '';
    });
    if (!rows.length) return '';
    const colCount = Math.max(...rows.map((r) => r.length));
    const padRow = (r) => {
      const copy = r.slice();
      while (copy.length < colCount) copy.push('');
      return '| ' + copy.join(' | ') + ' |';
    };
    const out = [padRow(rows[0]), '| ' + Array(colCount).fill('---').join(' | ') + ' |'];
    for (let i = 1; i < rows.length; i++) out.push(padRow(rows[i]));
    return '\n\n' + out.join('\n') + '\n\n';
  });

  body = replaceOpenCloseTagQuoteAware(body, 'a', renderAnchor);
  body = replaceOpenCloseTagQuoteAware(body, 'code', (_attrs, c) => '`' + stripHtmlTagsQuoteAware(c, '').trim() + '`');
  body = replaceOpenCloseTagQuoteAware(body, 'h1', (_attrs, t) => `\n\n# ${stripHtmlTagsQuoteAware(t, ' ').replace(/\s+/g, ' ').trim()}\n\n`);
  body = replaceOpenCloseTagQuoteAware(body, 'h2', (_attrs, t) => `\n\n## ${stripHtmlTagsQuoteAware(t, ' ').replace(/\s+/g, ' ').trim()}\n\n`);
  body = replaceOpenCloseTagQuoteAware(body, 'h3', (_attrs, t) => `\n\n### ${stripHtmlTagsQuoteAware(t, ' ').replace(/\s+/g, ' ').trim()}\n\n`);
  body = replaceOpenCloseTagQuoteAware(body, 'h4', (_attrs, t) => `\n\n#### ${stripHtmlTagsQuoteAware(t, ' ').replace(/\s+/g, ' ').trim()}\n\n`);
  body = replaceOpenCloseTagQuoteAware(body, 'dt', (_attrs, t) => `\n\n**${stripHtmlTagsQuoteAware(t, ' ').replace(/\s+/g, ' ').trim()}**: `);
  body = replaceOpenCloseTagQuoteAware(body, 'dd', (_attrs, t) => `${stripHtmlTagsQuoteAware(t, ' ').replace(/\s+/g, ' ').trim()}\n`);
  body = replaceOpenCloseTagQuoteAware(body, 'li', (_attrs, t) => `\n- ${stripHtmlTagsQuoteAware(t, ' ').replace(/\s+/g, ' ').trim()}`);
  body = replaceOpenCloseTagQuoteAware(body, 'strong|b', (_attrs, s) => `**${stripHtmlTagsQuoteAware(s, ' ').replace(/\s+/g, ' ').trim()}**`);
  body = replaceOpenCloseTagQuoteAware(body, 'em|i', (_attrs, e) => `*${stripHtmlTagsQuoteAware(e, ' ').replace(/\s+/g, ' ').trim()}*`);
  body = replaceVoidTagQuoteAware(body, 'hr', '\n\n---\n\n');
  body = replaceVoidTagQuoteAware(body, 'br', '\n');
  body = body.replace(/<\/(?:p|div|section|article|aside|header|main|ul|ol|dl|blockquote|tr|summary|details)>/gi, '\n\n');
  body = stripHtmlTagsQuoteAware(body, ' ');

  body = decodeHtmlEntitiesForMd(body)
    .split('\n')
    .map((line) => line.replace(/[ \t]{2,}/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  for (let i = 0; i < codeBlocks.length; i++) {
    body = body.replace(`@@SWEEPR_CODE_BLOCK_${i}@@`, codeBlocks[i]);
  }

  const metaLines = [];
  if (title && !/^#\s+/m.test(body)) metaLines.push(`# ${title}`);
  if (canonical) metaLines.push(`> Canonical: ${canonical}`);
  if (description) metaLines.push(`> Summary: ${description}`);
  return (metaLines.length ? metaLines.join('\n') + '\n\n' : '') + body + '\n';
}

function sendHtml(res, statusCode, html, extraHeaders = {}, req = null) {
  const isNegotiable = Boolean(
    req &&
      statusCode === 200 &&
      (req.method === 'GET' || req.method === 'HEAD') &&
      !/noindex/i.test(String(extraHeaders['X-Robots-Tag'] || '')) &&
      !/^\/(?:ios-app|checkout|delete-account|api)\b/i.test(String(req.url || ''))
  );
  const serveMarkdown = isNegotiable && prefersMarkdown(req.headers?.accept);
  const payloadStr = serveMarkdown ? htmlToMarkdown(html) : String(html || '');
  const buf = Buffer.isBuffer(html) && !serveMarkdown ? html : Buffer.from(payloadStr, 'utf8');
  const headers = {
    'Content-Type': serveMarkdown ? 'text/markdown; charset=utf-8' : 'text/html; charset=utf-8',
    ...COMMON_SECURITY_HEADERS,
    ...extraHeaders
  };
  if (isNegotiable) {
    const existingVary = String(headers['Vary'] || '').trim();
    const varyParts = existingVary ? existingVary.split(',').map((s) => s.trim()).filter(Boolean) : [];
    if (!varyParts.some((v) => /^accept$/i.test(v))) varyParts.push('Accept');
    if (!varyParts.some((v) => /^accept-encoding$/i.test(v))) varyParts.push('Accept-Encoding');
    headers['Vary'] = varyParts.join(', ');
  }
  if (req && statusCode === 200 && buf.length > 512) {
    const etagPrefix = serveMarkdown ? 'md-' : '';
    const etag = `W/"${etagPrefix}${buf.length.toString(16)}-${crypto.createHash('md5').update(buf).digest('hex').slice(0, 16)}"`;
    headers['ETag'] = etag;
    const ifNoneMatch = req.headers?.['if-none-match'];
    if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch === '*' || ifNoneMatch.includes(etag))) {
      res.writeHead(304, headers);
      return res.end();
    }
    const existingVary = headers['Vary'] ? `${headers['Vary']}, ` : '';
    if (!/\bAccept-Encoding\b/i.test(existingVary)) {
      headers['Vary'] = `${existingVary}Accept-Encoding`;
    }
    const acceptEncoding = String(req.headers?.['accept-encoding'] || '');
    const isHead = req.method === 'HEAD';
    if (/\bbr\b/i.test(acceptEncoding)) {
      try {
        const compressed = zlib.brotliCompressSync(buf, {
          params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 }
        });
        headers['Content-Encoding'] = 'br';
        headers['Content-Length'] = compressed.length;
        res.writeHead(statusCode, headers);
        return res.end(isHead ? undefined : compressed);
      } catch {}
    } else if (/\bgzip\b/i.test(acceptEncoding)) {
      try {
        const compressed = zlib.gzipSync(buf, { level: 6 });
        headers['Content-Encoding'] = 'gzip';
        headers['Content-Length'] = compressed.length;
        res.writeHead(statusCode, headers);
        return res.end(isHead ? undefined : compressed);
      } catch {}
    }
    headers['Content-Length'] = buf.length;
    res.writeHead(statusCode, headers);
    return res.end(isHead ? undefined : buf);
  }
  res.writeHead(statusCode, headers);
  res.end(req?.method === 'HEAD' ? undefined : buf);
}

function buildIosWebClipMobileconfig(req) {
  const baseOrigin = PUBLIC_URL.includes('localhost') && req?.headers?.host
    ? `${req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http'}://${req.headers.host}`
    : PUBLIC_URL;
  const iconBase64 = getCachedFaviconBase64();
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadContent</key>
  <array>
    <dict>
      <key>FullScreen</key>
      <true/>
      ${iconBase64 ? `<key>Icon</key>\n      <data>${iconBase64}</data>` : ''}
      <key>IgnoreManifestScope</key>
      <true/>
      <key>IsRemovable</key>
      <true/>
      <key>Label</key>
      <string>SWEEPR VPN</string>
      <key>PayloadDescription</key>
      <string>Installs the SWEEPR VPN app onto your iPhone or iPad Home Screen.</string>
      <key>PayloadDisplayName</key>
      <string>SWEEPR VPN iOS App</string>
      <key>PayloadIdentifier</key>
      <string>com.sweeprvpn.ios.webclip</string>
      <key>PayloadType</key>
      <string>com.apple.webClip.managed</string>
      <key>PayloadUUID</key>
      <string>7B94E2A0-19C4-4A12-9A2E-8147B53E9011</string>
      <key>PayloadVersion</key>
      <integer>1</integer>
      <key>Precomposed</key>
      <true/>
      <key>URL</key>
      <string>${escapeHtml(baseOrigin)}/ios-app</string>
    </dict>
    <dict>
      <key>DNSSettings</key>
      <dict>
        <key>DNSProtocol</key>
        <string>HTTPS</string>
        <key>ServerURL</key>
        <string>https://cloudflare-dns.com/dns-query</string>
      </dict>
      <key>PayloadDescription</key>
      <string>Configures SWEEPR VPN Encrypted DNS-over-HTTPS and Smart-TV Privacy Shield.</string>
      <key>PayloadDisplayName</key>
      <string>SWEEPR Encrypted DNS &amp; Privacy Shield</string>
      <key>PayloadIdentifier</key>
      <string>com.sweeprvpn.ios.dns</string>
      <key>PayloadType</key>
      <string>com.apple.dnsSettings.managed</string>
      <key>PayloadUUID</key>
      <string>8C41F3B1-28D5-4B23-8B3F-9258C64FA122</string>
      <key>PayloadVersion</key>
      <integer>1</integer>
      <key>ProhibitDisablement</key>
      <false/>
    </dict>
  </array>
  <key>PayloadDescription</key>
  <string>Installs the SWEEPR VPN iOS App icon on your Home Screen and enables Encrypted DNS protection on iPhone and iPad.</string>
  <key>PayloadDisplayName</key>
  <string>SWEEPR VPN (iPhone &amp; iPad Installer)</string>
  <key>PayloadIdentifier</key>
  <string>com.sweeprvpn.ios.installer</string>
  <key>PayloadOrganization</key>
  <string>SWEEPR VPN</string>
  <key>PayloadRemovalDisallowed</key>
  <false/>
  <key>PayloadType</key>
  <string>Configuration</string>
  <key>PayloadUUID</key>
  <string>9D52A4C2-39E6-4C34-9C4A-0369D750B233</string>
  <key>PayloadVersion</key>
  <integer>1</integer>
</dict>
</plist>`;
}

function renderStandaloneIosVpnApp() {
  const preLaunchBanner = `<div style="padding:9px 12px;margin-bottom:10px;border:1px solid var(--accent-border);background:var(--accent-soft);border-radius:12px;font-size:11.5px;line-height:1.45;color:var(--text-sub)"><strong style="color:var(--accent-fg)">iOS App Store Status (Pre-Launch):</strong> The native iOS App Store client is pre-launch (not yet live). Use this Safari Web App with our Encrypted DNS <code>.mobileconfig</code> profile or export an official WireGuard <code>.conf</code> from <a href="/dashboard" style="color:var(--accent-fg);font-weight:700;text-decoration:underline">/dashboard</a>.</div>\n    <div class="c3-status-header">`;
  const nonIosFallback = `  lbl.textContent = 'EXPORT .CONF';
  pill.textContent = 'USE .CONF / .MOBILECONFIG';
  head.textContent = 'Native iOS App Is Pre-Launch';
  sub.textContent = 'Open on iPhone Safari for Encrypted DNS .mobileconfig or export WireGuard .conf at /dashboard';
  showToast('Use /dashboard for official WireGuard .conf or iPhone Safari for .mobileconfig');`;

  return String(VPN_ANDROID_HTML || '')
    .replace(/NVIDIA Shield TV Pro \(Android TV WireGuard\)/g, 'Apple TV / Router (WireGuard Profile)')
    .replace(/'Android Device'/g, "'iPhone / iPad'")
    .replace(/<div class="c3-status-header">/, preLaunchBanner)
    .replace(
      /  lbl\.textContent = 'OPEN ANDROID APP';[\s\S]*?window\.location\.href = 'sweeprvpn:\/\/activate\?key=' \+ encodeURIComponent\(key\) \+ '&email=' \+ encodeURIComponent\(email\);/,
      nonIosFallback
    )
    .replace(/'OPEN ANDROID APP'/g, "'OPEN SWEEPR APP'")
    .replace(/'READY FOR ANDROID VPN'/g, "'READY FOR APPLE VPN'")
    .replace(/'Opening SWEEPR Android App\.\.\.'/g, "'Opening SWEEPR VPN App...'")
    .replace(/'Launching SWEEPR VPN Android app\.\.\.'/g, "'Launching SWEEPR VPN app...'")
    .replace(/const devOs = isIos \? 'ios' : 'android';/g, "const devOs = 'ios';")
    .replace(/const plat = isIos \? 'ios' : 'android';/g, "const plat = 'ios';");
}

const INSTALLER_SHA256_CACHE = new Map();
const STATIC_ASSET_VERSION_CACHE = new Map();
const FAVICON_B64_CACHE = { mtimeMs: 0, b64: '' };
const MOBILECONFIG_META_CACHE = new Map();
const STATIC_COMPRESSED_CACHE = new Map();
const MAX_STATIC_COMPRESSED_CACHE = 160;

function getStaticAssetVersion(filename) {
  const abs = path.join(__dirname, filename);
  try {
    const stat = fs.statSync(abs);
    const cached = STATIC_ASSET_VERSION_CACHE.get(filename);
    if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
      return cached.v;
    }
    const v = crypto.createHash('sha1').update(fs.readFileSync(abs)).digest('hex').slice(0, 8);
    STATIC_ASSET_VERSION_CACHE.set(filename, { mtimeMs: stat.mtimeMs, size: stat.size, v });
    return v;
  } catch {
    return '1';
  }
}

function getCachedFaviconBase64() {
  try {
    const iconPath = path.join(__dirname, 'favicon.png');
    if (!fs.existsSync(iconPath)) return '';
    const stat = fs.statSync(iconPath);
    if (FAVICON_B64_CACHE.b64 && FAVICON_B64_CACHE.mtimeMs === stat.mtimeMs) {
      return FAVICON_B64_CACHE.b64;
    }
    FAVICON_B64_CACHE.b64 = fs.readFileSync(iconPath).toString('base64');
    FAVICON_B64_CACHE.mtimeMs = stat.mtimeMs;
    return FAVICON_B64_CACHE.b64;
  } catch {
    return '';
  }
}

function getBinaryMeta(filename) {
  const cached = INSTALLER_SHA256_CACHE.get(filename);
  const abs = path.join(__dirname, filename);
  if (!fs.existsSync(abs)) {
    return { filename, bytes: 0, sha256: 'unavailable', sizeLabel: 'unavailable' };
  }
  const stat = fs.statSync(abs);
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.bytes === stat.size) {
    return cached.meta;
  }
  const buf = fs.readFileSync(abs);
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  const sizeLabel = stat.size >= 1048576
    ? `${(stat.size / 1048576).toFixed(2)} MB (${stat.size.toLocaleString('en-US')} bytes)`
    : `${Math.round(stat.size / 1024).toLocaleString('en-US')} KB (${stat.size.toLocaleString('en-US')} bytes)`;
  const meta = { filename, bytes: stat.size, sha256, sizeLabel };
  INSTALLER_SHA256_CACHE.set(filename, { mtimeMs: stat.mtimeMs, bytes: stat.size, meta });
  return meta;
}

const LINUX_RELEASE_PACKAGES = {
  'SWEEPRVPN.deb': {
    filename: 'SWEEPRVPN.deb',
    bytes: 2977900,
    sha256: '1a0d24642882b3bd84c55eca5dee536fbfa9adfdb430d2ec70ea5e9ad2f22801',
    sizeLabel: '2.84 MB (2,977,900 bytes)',
    contentType: 'application/vnd.debian.binary-package',
    releaseUrl: 'https://github.com/BenCook1996/sweepr-vpn/releases/download/v2.6.0/SWEEPRVPN.deb'
  },
  'SWEEPRVPN.rpm': {
    filename: 'SWEEPRVPN.rpm',
    bytes: 2982833,
    sha256: '6ec223173dc9252b43520431e474530adf9bacf644e895e8998bdebb7bbf51f7',
    sizeLabel: '2.84 MB (2,982,833 bytes)',
    contentType: 'application/x-rpm',
    releaseUrl: 'https://github.com/BenCook1996/sweepr-vpn/releases/download/v2.6.0/SWEEPRVPN.rpm'
  },
  'SWEEPRVPN.AppImage': {
    filename: 'SWEEPRVPN.AppImage',
    bytes: 81414648,
    sha256: '447ab1b8eac33ee23c9446a0def8cc56581daf45db38c6311a8c31342fd5913b',
    sizeLabel: '77.64 MB (81,414,648 bytes)',
    contentType: 'application/x-iso9660-appimage',
    releaseUrl: 'https://github.com/BenCook1996/sweepr-vpn/releases/download/v2.6.0/SWEEPRVPN.AppImage'
  }
};

function getLinuxBinaryMeta(filename) {
  const abs = path.join(__dirname, filename);
  if (fs.existsSync(abs)) {
    return {
      ...getBinaryMeta(filename),
      releaseUrl: LINUX_RELEASE_PACKAGES[filename]?.releaseUrl || null,
      contentType: LINUX_RELEASE_PACKAGES[filename]?.contentType || 'application/octet-stream'
    };
  }
  const rel = LINUX_RELEASE_PACKAGES[filename];
  return rel ? { ...rel } : { filename, bytes: 0, sha256: 'unavailable', sizeLabel: 'unavailable', releaseUrl: null, contentType: 'application/octet-stream' };
}

function renderPlatformDownloadPicker(osType = 'other', rawUa = '', hostOrigin = PUBLIC_URL) {
  const uaLower = String(rawUa || '').toLowerCase();
  const isAppleHuman = (osType === 'ios' || osType === 'mac') && !/bot|crawl|spider|slurp|google|bing|gpt|claude|perplexity|applebot|duckduck|yandex|lighthouse|pagespeed/i.test(uaLower);
  const isNonSafariIos = osType === 'ios' && (/crios|fxios|edgios|opios|instagram|fban|fbav|tiktok|line\/|wv/i.test(uaLower) || !uaLower.includes('safari'));
  const isAndroidWebView = osType === 'android' && /\bwv\b|instagram|fban|fbav|tiktok|bytedancewebview|line\/|micromessenger|reddit/i.test(uaLower);
  const rawHost = String(hostOrigin || PUBLIC_URL).replace(/^https?:\/\//, '').replace(/[^a-zA-Z0-9.:-]/g, '');
  const cleanHost = escapeHtml(rawHost || 'sweeprvpn.com');
  const safariDeepLink = `x-safari-https://${cleanHost}/download/SWEEPRVPN.mobileconfig`;
  const chromeIntentLink = isAppleHuman ? '' : `intent://${cleanHost}/download/SWEEPRVPN.apk#Intent;scheme=https;package=com.android.chrome;end`;

  const exeMeta = getBinaryMeta('SWEEPRVPN.exe');
  const dmgMeta = getBinaryMeta('SWEEPRVPN.dmg');
  const apkMeta = getBinaryMeta('SWEEPRVPN.apk');
  const debMeta = getLinuxBinaryMeta('SWEEPRVPN.deb');
  const rpmMeta = getLinuxBinaryMeta('SWEEPRVPN.rpm');
  const appImageMeta = getLinuxBinaryMeta('SWEEPRVPN.AppImage');
  getCachedFaviconBase64();
  const mcfgCacheKey = `${rawHost || 'sweeprvpn.com'}:${FAVICON_B64_CACHE.mtimeMs}`;
  let mobileconfigMeta = MOBILECONFIG_META_CACHE.get(mcfgCacheKey);
  if (!mobileconfigMeta) {
    const mobileconfigBuf = Buffer.from(buildIosWebClipMobileconfig({ headers: { host: rawHost || 'sweeprvpn.com', 'x-forwarded-proto': 'https' } }), 'utf8');
    mobileconfigMeta = {
      filename: 'SWEEPRVPN.mobileconfig',
      bytes: mobileconfigBuf.length,
      sha256: crypto.createHash('sha256').update(mobileconfigBuf).digest('hex'),
      sizeLabel: `${(mobileconfigBuf.length / 1024).toFixed(1)} KB (${mobileconfigBuf.length.toLocaleString('en-US')} bytes)`
    };
    setBoundedMap(MOBILECONFIG_META_CACHE, mcfgCacheKey, mobileconfigMeta, 64);
  }
  const twVer = getStaticAssetVersion('tailwind.min.css');
  const cssVer = getStaticAssetVersion('style.css');
  const pricingVer = getStaticAssetVersion('pricing-config.js');
  const navVer = getStaticAssetVersion('nav.js');

  const browserAssistBanner = isNonSafariIos
    ? `<div class="mb-5 p-4 rounded-2xl border-2 border-emerald-400 bg-emerald-50/90 text-left space-y-2.5">
        <div class="font-extrabold text-sm text-emerald-950">📱 iPhone / iPad — Safari Web App + Encrypted DNS &amp; WireGuard</div>
        <p class="text-xs text-emerald-900 leading-relaxed">Our native iOS App Store app is <strong>pre-launch (not yet live)</strong>. Open in <strong>Safari</strong> to install the iPhone &amp; iPad Web App + Encrypted DNS <code>.mobileconfig</code> profile, or grab an official WireGuard iOS <code>.conf</code> from your Customer Portal:</p>
        <div class="grid grid-cols-1 gap-2 pt-1">
          <a href="${safariDeepLink}" data-store-cta="ios_mobileconfig" class="btn btn-go w-full justify-center py-2.5 text-xs font-extrabold">🧭 Open in Safari &amp; Install .mobileconfig</a>
          <a href="/dashboard" class="btn btn-ghost bg-white border border-emerald-300 w-full justify-center py-2.5 text-xs font-extrabold text-emerald-900">🔑 Get Official WireGuard iOS .conf</a>
        </div>
      </div>`
    : isAndroidWebView
    ? `<div class="mb-5 p-4 rounded-2xl border-2 border-emerald-400 bg-emerald-50/90 text-left space-y-2.5">
        <div class="font-extrabold text-sm text-emerald-950">📱 Android Detected — Install SWEEPR VPN</div>
        <p class="text-xs text-emerald-900 leading-relaxed">Install directly from the official Google Play Store for automatic updates, or open in Chrome to sideload the verified APK:</p>
        <div class="grid grid-cols-1 gap-2 pt-1">
          <a href="https://play.google.com/store/apps/details?id=com.sweepr.vpn&utm_source=sweeprvpn.com&utm_medium=download_hub&utm_campaign=storefront_cta" target="_blank" rel="noopener" data-store-cta="google_play" class="btn btn-go w-full justify-center py-2.5 text-xs font-extrabold">Get it on Google Play</a>
          <a href="${chromeIntentLink}" class="btn btn-ghost bg-white border border-emerald-300 w-full justify-center py-2.5 text-xs font-extrabold text-emerald-900">🌐 Open in Chrome &amp; Install APK</a>
          <a href="/download/SWEEPRVPN.apk" download="SWEEPRVPN.apk" class="btn btn-ghost bg-white border border-gray-200 w-full justify-center py-2 text-xs font-bold text-gray-700">⬇️ Direct Download SWEEPRVPN.apk</a>
        </div>
      </div>`
    : '';

  const renderChecksumRow = (label, meta) => {
    const hasValidHash = /^[a-f0-9]{64}$/i.test(String(meta?.sha256 || ''));
    const vtLink = hasValidHash
      ? ` <a href="https://www.virustotal.com/gui/file/${meta.sha256}" target="_blank" rel="noopener nofollow" class="font-bold text-emerald-700 hover:text-emerald-900 underline ml-1">VirusTotal Report &rarr;</a>`
      : '';
    return `<div class="break-all"><strong>${label} &mdash; ${meta.sizeLabel}:</strong>${vtLink}<br><code class="text-[11px] bg-white px-1 py-0.5 rounded border border-emerald-100">${meta.sha256}</code></div>`;
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="color-scheme" content="light">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Download SWEEPR VPN (Windows, macOS, Linux &amp; Mobile)</title>
  <meta name="description" content="Download official SWEEPR VPN v2.6.0 installers for Windows 10/11 (.exe), macOS (.dmg), Linux (.deb, .rpm, .AppImage), Android (.apk) &amp; iOS with verified SHA-256.">
  <link rel="canonical" href="https://sweeprvpn.com/download">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="theme-color" content="#10b981">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="SWEEPR VPN">
  <meta property="og:locale" content="en_GB">
  <meta property="og:title" content="Download SWEEPR VPN (Windows, macOS, Linux &amp; Mobile)">
  <meta property="og:description" content="Download official SWEEPR VPN v2.6.0 installers for Windows 10/11, macOS, Linux (.deb/.rpm/.AppImage), Android, and iOS with free 30s Home Wi-Fi Device Scanner.">
  <meta property="og:url" content="https://sweeprvpn.com/download">
  <meta property="og:image" content="https://sweeprvpn.com/og-image.png">
  <meta property="og:image:alt" content="SWEEPR VPN 10Gbps WireGuard &amp; Home Wi-Fi Radar">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="https://sweeprvpn.com/download">
  <meta name="twitter:title" content="Download SWEEPR VPN (Windows, macOS, Linux &amp; Mobile)">
  <meta name="twitter:description" content="Download official SWEEPR VPN v2.6.0 installers for Windows 10/11 (.exe), macOS (.dmg), Linux (.deb/.rpm/.AppImage), Android (.apk) &amp; iOS with verified SHA-256.">
  <meta name="twitter:image" content="https://sweeprvpn.com/og-image.png">
  <link rel="icon" type="image/svg+xml" href="/logo-emerald.svg?v=5">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=5">
  <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png?v=5">
  <link rel="shortcut icon" href="/favicon.ico?v=5">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=5">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="dns-prefetch" href="https://www.googletagmanager.com">
  <link rel="preconnect" href="https://www.googletagmanager.com">
  <link rel="preload" href="/tailwind.min.css?v=${twVer}" as="style">
  <link rel="preload" href="/style.css?v=${cssVer}" as="style">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-7D28EEMNXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-7D28EEMNXX');
  </script>
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sweeprvpn.com/' },
      { '@type': 'ListItem', position: 2, name: 'Download SWEEPR VPN', item: 'https://sweeprvpn.com/download' }
    ]
  })}</script>
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SWEEPR VPN',
    softwareVersion: '2.6.0',
    operatingSystem: 'Windows 10, Windows 11, macOS, Linux, iOS, Android, OpenWrt',
    applicationCategory: 'SecurityApplication',
    downloadUrl: 'https://sweeprvpn.com/download/SWEEPRVPN.exe',
    fileSize: exeMeta.sizeLabel,
    publisher: { '@type': 'Organization', name: 'SWEEPR VPN (UK Sole Trader)', url: 'https://sweeprvpn.com/' },
    offers: { '@type': 'AggregateOffer', priceCurrency: 'GBP', lowPrice: '1.99', highPrice: '74.99', offerCount: '3' }
  })}</script>
  <link rel="stylesheet" href="/tailwind.min.css?v=${twVer}">
  <link rel="stylesheet" href="/style.css?v=${cssVer}">
  <script src="/pricing-config.js?v=${pricingVer}" defer></script>
  <script src="/nav.js?v=${navVer}" defer></script>
</head>
<body class="text-gray-800 flex flex-col items-center justify-center min-h-screen p-4 overflow-x-hidden">
  <main class="w-full max-w-lg">
  <div class="glass-card p-6 sm:p-10 w-full text-center">
    <a href="/" class="inline-flex items-center gap-2 text-inherit no-underline mb-4">
      <div class="logo-box">S</div>
      <span class="font-extrabold text-xl tracking-tight text-gray-900">SWEEPR <span class="text-emerald-700">VPN</span></span>
    </a>
    <h1 class="text-2xl font-black text-gray-900 mb-2">Download SWEEPR VPN (v2.6.0)</h1>
    <p class="text-sm text-gray-600 mb-5 leading-relaxed">Select your device below to manually download and install the official SWEEPR VPN client by <strong>SWEEPR VPN (UK Sole Trader)</strong> (native ~${exeMeta.sizeLabel.replace(/\s*\(.*$/, '')} desktop installer with Free 30-Second Home Wi-Fi Device Scanner). No downloads start automatically without your explicit click.</p>

    ${browserAssistBanner}

    <div class="space-y-3 text-left mb-6">
      ${(osType === 'ios' || osType === 'mac') ? '' : `<a href="https://play.google.com/store/apps/details?id=com.sweepr.vpn&utm_source=sweeprvpn.com&utm_medium=download_hub&utm_campaign=storefront_cta" target="_blank" rel="noopener" data-store-cta="google_play" class="flex items-center justify-between gap-3 p-4 rounded-xl border ${osType === 'android' ? 'border-2 border-emerald-500 bg-emerald-50/60' : 'border-emerald-300 bg-emerald-50/40'} hover:border-emerald-500 transition-all no-underline text-gray-900">
        <div class="flex items-center gap-3">
          <svg width="18" height="18" viewBox="0 0 24 24" class="shrink-0 text-emerald-700" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.609-1.335zM14.853 13.061l2.893 2.893-10.22 5.839 7.327-8.732zm3.922-2.24l2.444 1.396a1.25 1.25 0 0 1 0 2.166l-2.444 1.396-3.164-3.164 3.164-1.794zM7.526 2.207l10.22 5.839-2.893 2.893-7.327-8.732z"/></svg>
          <div>
            <div class="font-extrabold text-sm text-gray-900">Get it on Google Play (Android)</div>
            <div class="text-xs text-gray-600">Official Play Store Release &bull; Automatic Updates &amp; Play Protect</div>
          </div>
        </div>
        <span class="btn btn-go text-xs py-2 px-3 shrink-0">Google Play &rarr;</span>
      </a>
      <a href="/download/SWEEPRVPN.apk" download="SWEEPRVPN.apk" rel="nofollow" class="flex items-center justify-between gap-3 p-4 rounded-xl border border-gray-200 bg-white hover:border-emerald-400 transition-all no-underline text-gray-900">
        <div>
          <div class="font-bold text-sm text-gray-900">Direct Android Sideload (.apk)</div>
          <div class="text-xs text-gray-600">v2.5.3 &bull; ${apkMeta.sizeLabel} &bull; SWEEPRVPN.apk (SHA-256 verified)</div>
        </div>
        <span class="btn btn-go text-xs py-2 px-3 shrink-0">Download .apk</span>
      </a>`}
      <a href="/download/SWEEPRVPN.mobileconfig" rel="nofollow" data-store-cta="ios_mobileconfig" class="flex items-center justify-between gap-3 p-4 rounded-xl border ${osType === 'ios' ? 'border-2 border-emerald-500 bg-emerald-50/40' : 'border-gray-200 bg-white'} hover:border-emerald-400 transition-all no-underline text-gray-900">
        <div>
          <div class="font-bold text-sm text-gray-900">🍎 iPhone &amp; iPad Web App + Encrypted DNS Profile (.mobileconfig)</div>
          <div class="text-xs text-gray-600">v2.6.0 &bull; ${mobileconfigMeta.sizeLabel} &bull; Safari Web App + Encrypted DoH DNS &bull; WireGuard iOS .conf in Portal (native App Store client pre-launch)</div>
        </div>
        <span class="btn btn-go text-xs py-2 px-3 shrink-0">Install Profile</span>
      </a>
      <a href="https://apps.microsoft.com/store/detail/XPFPBXXLLG7604?utm_source=sweeprvpn.com&utm_medium=download_hub&utm_campaign=storefront_cta" target="_blank" rel="noopener" data-store-cta="microsoft_store" class="flex items-center justify-between gap-3 p-4 rounded-xl border ${osType === 'windows' ? 'border-2 border-emerald-500 bg-emerald-50/40' : 'border-gray-200 bg-white'} hover:border-emerald-400 transition-all no-underline text-gray-900">
        <div>
          <div class="font-bold text-sm text-gray-900">🪟 Get it from Microsoft Store (Windows 10 &amp; 11)</div>
          <div class="text-xs text-gray-600">Official Microsoft Store Listing (XPFPBXXLLG7604) &bull; Automatic Updates &amp; SmartScreen Verified</div>
        </div>
        <span class="btn btn-go text-xs py-2 px-3 shrink-0">Microsoft Store &rarr;</span>
      </a>
      <a href="/download/SWEEPRVPN.exe" download="SWEEPRVPN.exe" rel="nofollow" class="flex items-center justify-between gap-3 p-4 rounded-xl border ${osType === 'windows' ? 'border-2 border-emerald-500 bg-emerald-50/40' : 'border-gray-200 bg-white'} hover:border-emerald-400 transition-all no-underline text-gray-900">
        <div>
          <div class="font-bold text-sm text-gray-900">💻 Windows 10 &amp; 11 Desktop Installer (.exe)</div>
          <div class="text-xs text-gray-600">v2.6.0 &bull; ${exeMeta.sizeLabel} &bull; Authenticode Signed</div>
        </div>
        <span class="btn btn-go text-xs py-2 px-3 shrink-0">Download .exe</span>
      </a>
      <a href="/download/SWEEPRVPN.dmg" download="SWEEPRVPN.dmg" rel="nofollow" class="flex items-center justify-between gap-3 p-4 rounded-xl border ${osType === 'mac' ? 'border-2 border-emerald-500 bg-emerald-50/40' : 'border-gray-200 bg-white'} hover:border-emerald-400 transition-all no-underline text-gray-900">
        <div>
          <div class="font-bold text-sm text-gray-900">🍏 macOS 12+ Universal Desktop Installer (.dmg)</div>
          <div class="text-xs text-gray-600">v2.6.0 &bull; ${dmgMeta.sizeLabel} &bull; Apple Silicon &amp; Intel</div>
        </div>
        <span class="btn btn-go text-xs py-2 px-3 shrink-0">Download .dmg</span>
      </a>
      <div class="p-4 rounded-xl border ${osType === 'linux' ? 'border-2 border-emerald-500 bg-emerald-50/40' : 'border-gray-200 bg-white'} space-y-2.5 text-left">
        <div>
          <div class="font-bold text-sm text-gray-900">🐧 Linux Desktop Installers (.deb, .rpm, .AppImage)</div>
          <div class="text-xs text-gray-600">v2.6.0 x86_64 &bull; .deb (${debMeta.sizeLabel}) &bull; .rpm (${rpmMeta.sizeLabel}) &bull; .AppImage (${appImageMeta.sizeLabel})</div>
        </div>
        <div class="grid grid-cols-3 gap-2">
          <a href="/download/SWEEPRVPN.deb" rel="nofollow" class="btn btn-go min-h-[48px] justify-center text-xs px-2">Download .deb</a>
          <a href="/download/SWEEPRVPN.rpm" rel="nofollow" class="btn btn-go min-h-[48px] justify-center text-xs px-2">Download .rpm</a>
          <a href="/download/SWEEPRVPN.AppImage" rel="nofollow" class="btn btn-go min-h-[48px] justify-center text-xs px-2">Download .AppImage</a>
        </div>
        <div class="text-[11px] text-gray-600">Prefer headless WireGuard? <a href="/setup/linux-cli-wireguard" class="font-bold text-emerald-700 hover:text-emerald-900 underline">Linux CLI &amp; systemd .conf setup guide &rarr;</a></div>
      </div>
      <a href="/login" rel="nofollow" class="flex items-center justify-between gap-3 p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 hover:border-emerald-400 transition-all no-underline text-gray-900">
        <div>
          <div class="font-extrabold text-sm text-gray-900">Already Purchased? Activate via QR Code</div>
          <div class="text-xs text-gray-600">Log in to your Customer Portal to scan or use your QR code on another device</div>
        </div>
        <span class="text-xs font-extrabold text-emerald-700 bg-white border border-emerald-200 px-3 py-1.5 rounded-full shrink-0">Customer Login &rarr;</span>
      </a>
      <a href="/order?plan=annual" rel="nofollow" class="flex items-center justify-between gap-3 p-4 rounded-xl border border-gray-200 bg-gray-50/80 hover:bg-white transition-all no-underline text-gray-900">
        <div>
          <div class="font-extrabold text-sm text-gray-900">Need a License Key? Get SWEEPR VPN Pro</div>
          <div class="text-xs text-gray-600">Protects up to 3 simultaneous devices (+ router) &bull; Save 50% &bull; 14-Day Refund</div>
        </div>
        <span class="text-xs font-bold text-emerald-700 underline shrink-0">Get Pro &rarr;</span>
      </a>
    </div>
    <details open class="mt-4 mb-5 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50 text-left text-xs text-gray-700 space-y-2">
      <summary class="font-extrabold text-emerald-900 cursor-pointer flex items-center gap-1.5">🛡️ Publisher Identity, SHA-256 Checksums &amp; Uninstallation (v2.6.0)</summary>
      <div><strong>Publisher:</strong> SWEEPR VPN (UK Sole Trader) &bull; Independent UK Developer &bull; Independently Digitally Signed (Authenticode)</div>
      <div class="space-y-1.5 pt-1">
        ${renderChecksumRow('Windows (.exe)', exeMeta)}
        ${renderChecksumRow('macOS (.dmg)', dmgMeta)}
        ${renderChecksumRow('Linux Debian/Ubuntu (.deb)', debMeta)}
        ${renderChecksumRow('Linux Fedora/RHEL (.rpm)', rpmMeta)}
        ${renderChecksumRow('Linux Universal (.AppImage)', appImageMeta)}
        ${renderChecksumRow('Android (.apk)', apkMeta)}
        ${renderChecksumRow('iOS (.mobileconfig)', mobileconfigMeta)}
      </div>
      <div class="pt-1"><strong>Clean Uninstall:</strong> Windows Settings &rarr; Apps &rarr; Installed Apps &rarr; SWEEPR VPN &rarr; Uninstall; macOS drag SWEEPR VPN.app to Trash; Linux <code>sudo apt remove sweepr-vpn</code> / <code>sudo rpm -e sweepr-vpn</code> / remove <code>.AppImage</code>; Android/iOS standard OS app or profile removal.</div>
      <div class="pt-1"><a href="/warrant-canary" class="font-bold text-emerald-700 hover:text-emerald-900 underline">Verify Signed Release &amp; Cryptographic Warrant Canary &rarr;</a></div>
    </details>
    <div class="flex justify-center pt-4 border-t border-gray-100">
      <a href="/" class="btn btn-ghost w-full justify-center">Back to Home</a>
    </div>
    <div class="mt-6 pt-4 border-t border-gray-100 text-xs text-gray-600 space-y-2">
      <div class="flex flex-wrap justify-center gap-3 font-medium">
        <a href="/pricing" class="hover:text-emerald-700">Pricing &amp; Plans</a>
        <span>&bull;</span>
        <a href="/tools/leak-test" class="hover:text-emerald-700">Free IP &amp; DNS Leak Test</a>
        <span>&bull;</span>
        <a href="/tools/isp-throttling-test" class="hover:text-emerald-700">Free ISP Speed Checker</a>
        <span>&bull;</span>
        <a href="/tools/smart-tv-tracking-check" class="hover:text-emerald-700">Smart-TV ACR Checker</a>
        <span>&bull;</span>
        <a href="/tools/whats-on-my-wifi" class="hover:text-emerald-700">What's on My Wi-Fi?</a>
        <span>&bull;</span>
        <a href="/tools/vpn-renewal-price-checker" class="hover:text-emerald-700">Renewal Price Calculator</a>
        <span>&bull;</span>
        <a href="/setup" class="hover:text-emerald-700">Router &amp; Device Setup</a>
        <span>&bull;</span>
        <a href="/guides" class="hover:text-emerald-700">Privacy Guides</a>
        <span>&bull;</span>
        <a href="/solutions" class="hover:text-emerald-700">ISP Throttling Fixes</a>
        <span>&bull;</span>
        <a href="/vs" class="hover:text-emerald-700">VPN Comparisons</a>
        <span>&bull;</span>
        <a href="/support" class="hover:text-emerald-700">Support</a>
        <span>&bull;</span>
        <a href="/warrant-canary" class="hover:text-emerald-700 font-semibold text-gray-700">Cryptographic Warrant Canary</a>
      </div>
      <div class="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] text-gray-600">
        <a href="/setup/gl-inet-travel-router" class="hover:text-emerald-700">GL.iNet Router Setup</a>
        <a href="/guides/stop-samsung-smart-tv-acr-tracking" class="hover:text-emerald-700">Block Samsung TV ACR</a>
        <a href="/guides/stop-lg-smart-tv-acr-spying" class="hover:text-emerald-700">Stop LG TV Spying</a>
        <a href="/setup/nvidia-shield-tv-pro-wireguard" class="hover:text-emerald-700">Nvidia Shield TV VPN</a>
        <a href="/setup/steam-deck-vpn" class="hover:text-emerald-700">Steam Deck VPN</a>
        <a href="/setup/synology-nas-docker-vpn" class="hover:text-emerald-700">Synology Docker VPN</a>
        <a href="/solutions/eduroam-campus-wifi-gaming-packet-loss" class="hover:text-emerald-700">Eduroam Gaming Fix</a>
        <a href="/solutions/talktalk-fibre-wireguard-cgnat" class="hover:text-emerald-700">TalkTalk WireGuard Fix</a>
        <a href="/vs/totalvpn" class="hover:text-emerald-700">SWEEPR vs Total VPN</a>
        <a href="/alternatives/totalvpn" class="hover:text-emerald-700">TotalVPN Alternatives</a>
      </div>
    </div>
  </div>
  </main>
${SPECULATION_RULES_HTML}
</body>
</html>`;
}

function renderCheckoutSuccessPage(acc, isCancelled = false, isPopup = false) {
  if (isCancelled) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Checkout Cancelled — SWEEPR VPN</title>
  <link rel="icon" type="image/svg+xml" href="/logo-emerald.svg?v=5">
  <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png?v=5">
  <link rel="shortcut icon" href="/favicon.ico?v=5">
  <link rel="stylesheet" href="/tailwind.min.css?v=${getStaticAssetVersion('tailwind.min.css')}">
  ${
    isPopup
      ? `<script>
    try {
      const payload = { type: 'paypal_cancelled', ts: Date.now() };
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(payload, window.location.origin);
      }
      if (typeof BroadcastChannel !== 'undefined') {
        const bc = new BroadcastChannel('sweepr_paypal_checkout');
        bc.postMessage(payload);
        bc.close();
      }
      localStorage.setItem('sweepr_paypal_event', JSON.stringify(payload));
      setTimeout(() => { try { window.close(); } catch {} }, 300);
    } catch {}
  </script>`
      : ''
  }
</head>
<body class="bg-slate-950 text-white min-h-screen flex items-center justify-center p-6 font-sans">
  <div class="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-4 shadow-2xl">
    <h1 class="text-2xl font-black">Checkout Cancelled</h1>
    <p class="text-sm text-slate-400">No charge was made to your account. ${isPopup ? 'This window will close automatically.' : 'You can return to the order page anytime.'}</p>
    <a href="/order" onclick="${isPopup ? 'try{window.close();return false;}catch{}' : ''}" class="inline-block w-full py-3 px-6 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm no-underline">${isPopup ? 'Close Window' : 'Return to Order Page'}</a>
  </div>
</body>
</html>`;
  }

  const licenseKey = escapeHtml(acc?.licenseKey || '');
  const activationCode = licenseKey;
  const referralCode = escapeHtml(acc?.referral_code || generateAccountReferralCode(acc?.id || 'pro', acc?.email || ''));
  const referralShareUrl = `https://sweeprvpn.com/?ref=${encodeURIComponent(referralCode)}`;
  const email = escapeHtml(acc?.email || '');
  const subscriptionId = escapeHtml(acc?.stripe_subscription_id || '');
  const accountId = escapeHtml(acc?.id || '');
  const planLabel = escapeHtml(
    acc?.plan === 'annual' ? 'Annual Plan' : acc?.plan === 'six_month' ? '6-Month Plan' : 'Monthly Plan'
  );
  const purchaseCurrency = escapeHtml(String(acc?.currency || 'GBP').toUpperCase());
  const purchaseDigits = purchaseCurrency === 'JPY' ? 0 : 2;
  const purchaseValue =
    typeof acc?.paid_value === 'number' && acc.paid_value > 0
      ? acc.paid_value
      : (acc?.plan === 'annual' ? 74.99 : acc?.plan === 'six_month' ? 48.99 : 12.49) +
        (acc?.wifiRadarAddon ? (acc?.plan === 'annual' ? 14.99 : acc?.plan === 'six_month' ? 9.99 : 1.99) : 0);

  const safeJsKey = JSON.stringify(String(acc?.licenseKey || '')).replace(/</g, '\\u003c');
  const safeJsEmail = JSON.stringify(String(acc?.email || '')).replace(/</g, '\\u003c');
  const safeJsSubId = JSON.stringify(String(acc?.stripe_subscription_id || '')).replace(/</g, '\\u003c');
  const safeJsAccId = JSON.stringify(String(acc?.id || '')).replace(/</g, '\\u003c');
  const safeJsPlan = JSON.stringify(String(acc?.plan || 'annual')).replace(/</g, '\\u003c');
  const safeJsPlanLabel = JSON.stringify(String(planLabel || '')).replace(/</g, '\\u003c');
  const safeJsCurrency = JSON.stringify(String(purchaseCurrency || 'GBP')).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>You're Activated 🎉 — SWEEPR VPN Pro</title>
  <link rel="icon" type="image/svg+xml" href="/logo-emerald.svg?v=5">
  <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png?v=5">
  <link rel="shortcut icon" href="/favicon.ico?v=5">
  <link rel="stylesheet" href="/tailwind.min.css?v=${getStaticAssetVersion('tailwind.min.css')}">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-7D28EEMNXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    if (localStorage.getItem('sweepr_internal_dev') === '1' || window.location.hostname === 'localhost') {
      gtag('set', 'user_properties', { traffic_type: 'internal' });
      gtag('config', 'G-7D28EEMNXX', { traffic_type: 'internal' });
    } else {
      gtag('config', 'G-7D28EEMNXX');
    }
    try {
      localStorage.removeItem('sweepr_order_draft');
      localStorage.removeItem('sweepr_visited_order');
      document.cookie = 'sweepr_order_draft=; path=/; max-age=0; SameSite=Lax';
      document.cookie = 'sweepr_visited_order=; path=/; max-age=0; SameSite=Lax';
      if (${safeJsKey}) {
        localStorage.setItem('sweepr_vpn_code', ${safeJsKey});
        localStorage.setItem('sweepr_vpn_license_key', ${safeJsKey});
      }
      if (${safeJsEmail}) {
        localStorage.setItem('sweepr_vpn_email', ${safeJsEmail});
      }
      if (!${isPopup ? 'true' : 'false'}) {
        var txId = ${safeJsSubId} || ${safeJsAccId} || 'sweepr_vpn_tx';
        var dedupKey = 'sweepr_ga4_purchase_' + txId;
        if (!sessionStorage.getItem(dedupKey)) {
          sessionStorage.setItem(dedupKey, '1');
          gtag('event', 'purchase', {
            transaction_id: txId,
            value: Number(${purchaseValue.toFixed(purchaseDigits)}),
            currency: ${safeJsCurrency},
            plan: ${safeJsPlan},
            items: [
              {
                item_id: 'sweepr_vpn_' + ${safeJsPlan},
                item_name: 'SWEEPR VPN Pro (' + ${safeJsPlanLabel} + ')',
                price: Number(${purchaseValue.toFixed(purchaseDigits)}),
                quantity: 1
              }
            ]
          });
        }
      }
      if (${isPopup ? 'true' : 'false'}) {
        const redirectUrl = '/checkout/success?web=1&subscription_id=' + encodeURIComponent(${safeJsSubId}) + '&account_id=' + encodeURIComponent(${safeJsAccId});
        const msg = { type: 'paypal_success', redirectUrl, subscriptionId: ${safeJsSubId}, accountId: ${safeJsAccId} };
        const msg2 = { type: 'sweepr_checkout_complete', redirectUrl, subscriptionId: ${safeJsSubId}, accountId: ${safeJsAccId} };
        try { new BroadcastChannel('sweepr_paypal_checkout').postMessage(msg); } catch (e) {}
        try { new BroadcastChannel('sweepr_checkout').postMessage(msg2); } catch (e) {}
        try { localStorage.setItem('sweepr_paypal_event', JSON.stringify({ ...msg, ts: Date.now() })); } catch (e) {}
        if (window.opener) {
          try { window.opener.postMessage(msg, window.location.origin); } catch (e) {}
          try { window.opener.postMessage(msg2, window.location.origin); } catch (e) {}
          setTimeout(() => window.close(), 400);
        }
      }
    } catch (e) {}
  </script>
</head>
<body class="bg-[#0b1120] text-white min-h-screen flex items-center justify-center p-6 font-sans antialiased">
  <div class="max-w-xl w-full bg-[#131c31] border border-emerald-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 text-center">
    <div class="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-3xl">
      🎉
    </div>
    <div>
      <span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mb-3">
        Pro License Active &bull; ${planLabel}
      </span>
      <h1 class="text-3xl sm:text-4xl font-black tracking-tight">You're Activated!</h1>
      <p class="text-sm text-slate-300 mt-2">
        Thank you for purchasing <strong>SWEEPR VPN Pro</strong>${email ? ` (${email})` : ''}. Your instant activation key and installer are ready below.
      </p>
    </div>

    <div class="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-5 space-y-3 text-left">
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Product License Key (Enter in App)</div>
          <div id="licenseKeyText" class="font-mono text-lg sm:text-xl font-black text-emerald-400 tracking-wider mt-0.5">${licenseKey}</div>
        </div>
        <button onclick="navigator.clipboard.writeText('${licenseKey}'); this.textContent='Copied ✓';" class="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer shrink-0">
          Copy License Key
        </button>
      </div>
      <div class="text-xs text-slate-400 space-y-1 pt-2 border-t border-slate-800/80">
        <div class="font-bold text-slate-200 mb-1">Unlocked on your account (Up to 3 Devices — Desktop or Mobile):</div>
        <div>✓ 1-Click WireGuard VPN &amp; Public Wi-Fi Protection (8 Global Locations)</div>
        <div>✓ Free 30-Second Local Home Wi-Fi Device Scanner</div>
        ${acc?.wifiRadarAddon ? '<div class="text-emerald-300 font-semibold">✓ SWEEPR Wi-Fi Radar &amp; Smart-TV Shield Add-on Active</div>' : ''}
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
      <a href="/download" class="min-h-[44px] inline-flex items-center justify-center py-3 px-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-black text-xs sm:text-sm shadow-lg no-underline">
        Download App
      </a>
      <a href="/dashboard" class="min-h-[44px] inline-flex items-center justify-center py-3 px-4 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm border border-slate-700 no-underline">
        Customer Portal &amp; QR Setup
      </a>
    </div>

    <!-- CMO Automation 5: Viral Referral Sharing Card ("Give 30 Days Free, Get 30 Days Free") -->
    <div class="bg-emerald-950/50 border border-emerald-500/40 rounded-2xl p-4 text-left space-y-2.5 mt-4">
      <div class="flex items-center justify-between gap-2">
        <div class="text-xs font-extrabold text-emerald-300 uppercase tracking-wider">🎁 Give 30 Days Free, Get 30 Days Free</div>
        <span class="text-[11px] font-bold bg-emerald-500/20 text-emerald-200 px-2 py-0.5 rounded-full">Zero-Cost Referral Reward</span>
      </div>
      <p class="text-xs text-slate-300 leading-relaxed">
        Share your personal referral link with a friend. When they activate SWEEPR VPN, <strong>both of your accounts are automatically credited +30 extra days free</strong>:
      </p>
      <div class="flex items-center gap-2">
        <input type="text" readonly value="${escapeHtml(referralShareUrl)}" class="w-full min-h-[44px] bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-emerald-300" />
        <button onclick="navigator.clipboard.writeText('${escapeHtml(referralShareUrl)}'); this.textContent='Copied ✓';" class="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black cursor-pointer shrink-0">
          Copy Link
        </button>
      </div>
      <div class="flex flex-wrap gap-2 pt-1">
        <a href="https://wa.me/?text=${encodeURIComponent(`Try SWEEPR VPN (10Gbps WireGuard + Home Wi-Fi Scanner) and get +30 days free: ${referralShareUrl}`)}" target="_blank" rel="noopener noreferrer" class="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold no-underline">WhatsApp</a>
        <a href="https://t.me/share/url?url=${encodeURIComponent(referralShareUrl)}&text=${encodeURIComponent('10Gbps WireGuard VPN + Free Home Wi-Fi Scanner (+30 Days Free):')}" target="_blank" rel="noopener noreferrer" class="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold no-underline">Telegram</a>
        <a href="mailto:?subject=${encodeURIComponent('Get +30 Days Free on SWEEPR VPN (10Gbps WireGuard)')}&body=${encodeURIComponent(`Hey! Here is my SWEEPR VPN invite link for +30 bonus days free: ${referralShareUrl}`)}" class="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold no-underline">Email</a>
      </div>
    </div>
    <div class="pt-2 text-xs text-slate-400 flex flex-wrap items-center justify-center gap-3">
      <span>&copy; 2026 SWEEPR VPN (UK Sole Trader)</span>
      <span>&middot;</span>
      <a href="/support" class="text-emerald-300 hover:text-emerald-200 underline">Need help? Contact Support</a>
    </div>
  </div>
</body>
</html>`;
}

const server = http.createServer(async (req, res) => {
  let urlObj;
  try {
    urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  } catch {
    res.writeHead(400, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      ...COMMON_SECURITY_HEADERS
    });
    res.end(req.method === 'HEAD' ? undefined : 'Bad Request');
    return;
  }
  let pathname = (urlObj.pathname.replace(/\/+$/, '') || '/').replace(/^\/api\/v1\//, '/api/');

  // Reject TRACE/TRACK HTTP methods explicitly (defense-in-depth alongside Node HTTP parser)
  if (req.method === 'TRACE' || req.method === 'TRACK') {
    res.writeHead(405, {
      Allow: 'GET, POST, HEAD, OPTIONS',
      ...COMMON_SECURITY_HEADERS
    });
    return res.end('Method Not Allowed');
  }

  // Handle CORS preflight requests for API routes with strict origin allowlist
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': resolveTrustedOrigin(req),
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
      ...COMMON_SECURITY_HEADERS
    });
    return res.end();
  }

  // P0-2: Return 410 Gone for the 13 internal dev/prototype pages before host/canonical 301s
  let decoded410Path = pathname;
  try {
    decoded410Path = decodeURIComponent(pathname);
  } catch {}
  const clean410Path = decoded410Path.toLowerCase().replace(/\.html$/i, '');
  if (
    (req.method === 'GET' || req.method === 'HEAD') &&
    (PRUNED_410_PATHS.has(clean410Path) || clean410Path.startsWith('/prototype-ergonomic-option-'))
  ) {
    res.writeHead(410, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'public, max-age=86400',
      ...COMMON_SECURITY_HEADERS
    });
    return res.end(req.method === 'HEAD' ? undefined : '410 Gone');
  }

  // Canonical host enforcement: 1-hop 301 www.sweeprvpn.com -> https://sweeprvpn.com (+ canonical path resolution)
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  if ((req.method === 'GET' || req.method === 'HEAD') && /^www\.sweeprvpn\.com(?::\d+)?$/.test(rawHost)) {
    if (pathname.startsWith('/cdn-cgi/l/email-protection')) {
      res.writeHead(301, {
        Location: 'https://sweeprvpn.com/support',
        'X-Robots-Tag': 'noindex, nofollow',
        ...COMMON_SECURITY_HEADERS
      });
      return res.end();
    }
    let targetPath = resolveCanonical301(pathname);
    if (!targetPath) {
      targetPath = pathname.length > 1 ? pathname.replace(/[).,\]]+$/, '') || '/' : pathname;
      const lowerCandidate = targetPath.toLowerCase();
      if (!lowerCandidate.startsWith('/api/') && !lowerCandidate.startsWith('/.well-known/')) {
        targetPath = lowerCandidate;
      }
    }
    res.writeHead(301, {
      Location: `https://sweeprvpn.com${targetPath}${urlObj.search || ''}`,
      'Cache-Control': 'public, max-age=3600',
      ...COMMON_SECURITY_HEADERS
    });
    return res.end();
  }

  // 301 Permanent Redirect from legacy .html or non-canonical URLs to clean canonical URLs
  if ((req.method === 'GET' || req.method === 'HEAD') && pathname.startsWith('/cdn-cgi/l/email-protection')) {
    res.writeHead(301, { Location: '/support', 'X-Robots-Tag': 'noindex, nofollow', ...COMMON_SECURITY_HEADERS });
    return res.end();
  }
  if ((req.method === 'GET' || req.method === 'HEAD') && /[).,\]]+$/.test(pathname) && pathname.length > 1) {
    const cleanTarget = (pathname.replace(/[).,\]]+$/, '') || '/') + (urlObj.search || '');
    res.writeHead(301, { Location: cleanTarget, ...COMMON_SECURITY_HEADERS });
    return res.end();
  }
  if (req.method === 'GET' || req.method === 'HEAD') {
    const redirectTarget = resolveCanonical301(pathname);
    if (redirectTarget) {
      const fullTarget = redirectTarget + (urlObj.search || '');
      res.writeHead(301, {
        Location: fullTarget,
        'Cache-Control': 'public, max-age=3600',
        ...COMMON_SECURITY_HEADERS
      });
      return res.end();
    }
    const isNonApiWebPath =
      !pathname.startsWith('/api/') &&
      !pathname.startsWith('/.well-known/') &&
      !/SWEEPRVPN\.(exe|dmg|apk|mobileconfig)$/i.test(pathname);
    if (isNonApiWebPath) {
      const lowerPath = pathname.toLowerCase();
      const hasTrailingSlash = urlObj.pathname.length > 1 && urlObj.pathname.endsWith('/');
      const hasUppercase = lowerPath !== pathname;
      if (hasTrailingSlash || hasUppercase) {
        const extLower = path.extname(lowerPath);
        const htmlCandidate = !extLower
          ? path.resolve(__dirname, '.' + lowerPath + '.html')
          : extLower === '.html'
            ? path.resolve(__dirname, '.' + lowerPath)
            : '';
        const isKnownActiveRoute =
          lowerPath === '/download' ||
          lowerPath === '/ios-app' ||
          Boolean(ROUTE_ALIASES[lowerPath]) ||
          Boolean(htmlCandidate && htmlCandidate.startsWith(SAFE_STATIC_ROOT) && fs.existsSync(htmlCandidate));
        if (isKnownActiveRoute) {
          const redirectHeaders = {
            Location: lowerPath + (urlObj.search || ''),
            'Cache-Control': 'public, max-age=3600',
            ...COMMON_SECURITY_HEADERS
          };
          const cleanLower = lowerPath.replace(/\.html$/i, '');
          if (NON_INDEXABLE_ROUTE_ALIASES.has(cleanLower)) {
            redirectHeaders['X-Robots-Tag'] = 'noindex, nofollow';
            redirectHeaders['Cache-Control'] = 'no-store, no-cache, must-revalidate';
          }
          res.writeHead(301, redirectHeaders);
          return res.end();
        }
      }
    }
  }

  // Forward AI & Search crawler hits to central SWEEPR CRM SEO Intelligence (project: vpn)
  const ua = req.headers['user-agent'] || '';
  if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/' && urlObj.searchParams.get('home') === '1') {
    res.writeHead(301, { Location: '/', ...COMMON_SECURITY_HEADERS });
    return res.end();
  }
  if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/order' && urlObj.search && BOT_UA_RE.test(ua)) {
    res.writeHead(301, { Location: '/order', 'X-Robots-Tag': 'noindex, follow', ...COMMON_SECURITY_HEADERS });
    return res.end();
  }
  if (req.method === 'GET' && BOT_UA_RE.test(ua) && !pathname.startsWith('/api/')) {
    crm.reportBotHit({ userAgent: ua, path: pathname, status: 200 });
  }

  // Capture Affiliate / Partner ?ref= or ?aff= into a 90-day sweepr_ref cookie and report click to Central CRM
  if (req.method === 'GET' && !pathname.startsWith('/api/')) {
    const urlRef = String(
      urlObj.searchParams.get('ref') ||
      urlObj.searchParams.get('aff') ||
      urlObj.searchParams.get('referral') ||
      ''
    )
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .slice(0, 64);
    if (urlRef) {
      res.setHeader('Set-Cookie', `sweepr_ref=${encodeURIComponent(urlRef)}; Path=/; Max-Age=${86400 * 90}; SameSite=Lax`);
      if (!BOT_UA_RE.test(ua)) {
        crm.reportAffiliateClick({
          code: urlRef,
          landingPath: pathname,
          referrer: req.headers.referer || ''
        }).catch(() => {});
      }
    }
  }

  if (pathname === '/api/affiliate/click' && req.method === 'POST') {
    if (!checkRateLimit(req, 'aff_click', 30, 60000)) {
      return sendJson(res, 429, { error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readJsonBody(req);
    const code = extractAffiliateRef(req, urlObj, body);
    if (!code) return sendJson(res, 400, { ok: false, error: 'missing_code' }, {}, req);
    crm.reportAffiliateClick({
      code,
      landingPath: typeof body?.landing_path === 'string' ? body.landing_path.slice(0, 250) : '/',
      referrer: typeof body?.referrer === 'string' ? body.referrer.slice(0, 250) : req.headers.referer || ''
    }).catch(() => {});
    return sendJson(res, 200, { ok: true }, {}, req);
  }

  // Apple Pay Domain Verification File (Required by Stripe & Apple for on-page Apple Pay sheet)
  if (pathname === '/.well-known/apple-developer-merchantid-domain-association' && req.method === 'GET') {
    const assocPath = path.join(__dirname, '.well-known', 'apple-developer-merchantid-domain-association');
    if (fs.existsSync(assocPath)) {
      const body = fs.readFileSync(assocPath, 'utf8');
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
        ...COMMON_SECURITY_HEADERS
      });
      return res.end(body);
    }
  }

  // Android App Links Digital Asset Links Verification (/.well-known/assetlinks.json)
  if (pathname === '/.well-known/assetlinks.json' && (req.method === 'GET' || req.method === 'HEAD')) {
    const extraFingerprints = String(process.env.ANDROID_APP_SHA256_FINGERPRINTS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const fingerprints = Array.from(
      new Set([
        '98:36:22:82:8F:83:79:AA:32:A2:9B:C6:72:69:1F:B5:07:9E:04:1F:48:86:FB:84:DA:D3:B2:A1:BA:94:A8:D0',
        '77:17:C8:46:E5:11:74:0C:FD:2E:80:73:2C:54:83:4D:BE:94:9E:93:AA:9E:F8:D3:51:11:22:ED:58:EA:DD:5D',
        'CE:8C:66:17:FC:95:4F:69:60:BB:9C:E0:16:35:C8:32:9A:02:80:49:22:EA:6E:8B:64:F5:55:03:61:DF:AF:EB',
        '9B:EF:6F:A4:18:5D:9D:8E:DB:75:FA:F2:3B:E1:56:3A:38:0E:E5:7E:FE:3F:B6:87:B9:4F:E2:D7:C8:8C:76:57',
        ...extraFingerprints
      ])
    );
    const payload = JSON.stringify(
      [
        {
          relation: ['delegate_permission/common.handle_all_urls'],
          target: {
            namespace: 'android_app',
            package_name: 'com.sweepr.vpn',
            sha256_cert_fingerprints: fingerprints
          }
        }
      ],
      null,
      2
    );
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      ...COMMON_SECURITY_HEADERS
    });
    return res.end(req.method === 'HEAD' ? undefined : payload);
  }

  // Lightweight Service Health Check (used by native diagnostic probes and readiness checks)
  if ((pathname === '/health' || pathname === '/api/health') && (req.method === 'GET' || req.method === 'HEAD')) {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...COMMON_SECURITY_HEADERS
    });
    return res.end(req.method === 'HEAD' ? undefined : JSON.stringify({ ok: true, status: 'healthy' }));
  }

  // Apple Universal Links Verification (/.well-known/apple-app-site-association & /apple-app-site-association)
  if ((pathname === '/.well-known/apple-app-site-association' || pathname === '/apple-app-site-association') && (req.method === 'GET' || req.method === 'HEAD')) {
    // Only advertise an iOS app association when a real 10-character Apple Team ID is configured.
    const appleTeamId = String(process.env.APPLE_TEAM_ID || '').trim();
    const iosAppId = /^[A-Z0-9]{10}$/.test(appleTeamId) ? `${appleTeamId}.com.sweepr.vpn` : '';
    const aasaPayload = JSON.stringify(
      {
        applinks: {
          apps: [],
          details: iosAppId ? [{ appID: iosAppId, paths: ['/app', '/ios-app', '/dashboard'] }] : []
        },
        webcredentials: {
          apps: iosAppId ? [iosAppId] : []
        }
      },
      null,
      2
    );
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'X-Robots-Tag': 'noindex, nofollow',
      ...COMMON_SECURITY_HEADERS
    });
    return res.end(req.method === 'HEAD' ? undefined : aasaPayload);
  }

  // Installable PWA Web App Manifest & Service Worker (Item 5)
  if (pathname === '/manifest.webmanifest' && (req.method === 'GET' || req.method === 'HEAD')) {
    return sendJson(
      res,
      200,
      {
        name: 'SWEEPR VPN — Easy Privacy & Home Wi-Fi Shield',
        short_name: 'SWEEPR VPN',
        description: '1-Click WireGuard VPN, Smart-TV ACR Telemetry Blocker, and Home Wi-Fi Device Radar.',
        start_url: '/download',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait-primary',
        background_color: '#0b1220',
        theme_color: '#047857',
        icons: [
          { src: '/favicon.svg?v=5', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: '/favicon.png?v=5', sizes: '64x64', type: 'image/png', purpose: 'any' },
          { src: '/apple-touch-icon.png?v=5', sizes: '180x180', type: 'image/png', purpose: 'any' },
          { src: '/icon-192.png?v=5', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icon-512.png?v=5', sizes: '512x512', type: 'image/png', purpose: 'any' }
        ]
      },
      { 'Content-Type': 'application/manifest+json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
      req
    );
  }

  if (pathname === '/sw.js' && (req.method === 'GET' || req.method === 'HEAD')) {
    const swScript = `const CACHE = 'sweepr-vpn-pwa-v2.6';
const ASSETS = ['/download', '/favicon.svg?v=5', '/logo-emerald.svg?v=5'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('/api/')) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res && res.status === 200 && (e.request.url.endsWith('/download') || e.request.url.includes('favicon'))) {
      const clone = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {});
    }
    return res;
  }).catch(() => caches.match(e.request)));
});`;
    res.writeHead(200, {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Service-Worker-Allowed': '/',
      'Cache-Control': 'no-cache',
      ...COMMON_SECURITY_HEADERS
    });
    return res.end(req.method === 'HEAD' ? undefined : swScript);
  }

  // QR Code Connection is only available when the customer logs in on the website (/dashboard)
  if (pathname === '/qr-setup' && (req.method === 'GET' || req.method === 'HEAD')) {
    const sess = verifySessionCookie(req);
    res.writeHead(302, { Location: sess ? '/dashboard' : '/login', ...COMMON_SECURITY_HEADERS });
    return res.end();
  }

  if (pathname === '/ios-app' && (req.method === 'GET' || req.method === 'HEAD')) {
    return sendHtml(
      res,
      200,
      renderStandaloneIosVpnApp(),
      {
        'X-Robots-Tag': 'noindex, nofollow'
      },
      req
    );
  }

  const streamInstallerBinary = (filename, contentType) => {
    const filePath = path.join(__dirname, filename);
    if (!fs.existsSync(filePath)) return false;
    const stat = fs.statSync(filePath);
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': stat.size,
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Pragma': 'no-cache',
      'X-Robots-Tag': 'noindex, nofollow',
      Vary: 'User-Agent, Sec-CH-UA-Platform',
      ...COMMON_SECURITY_HEADERS
    });
    if (req.method === 'HEAD') {
      res.end();
      return true;
    }
    const fileStream = fs.createReadStream(filePath);
    req.on('close', () => fileStream.destroy());
    fileStream.on('error', () => {
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
    fileStream.pipe(res);
    return true;
  };

  const sendIosMobileconfig = () => {
    const xml = buildIosWebClipMobileconfig(req);
    res.writeHead(200, {
      'Content-Type': 'application/x-apple-aspen-config; charset=utf-8',
      'Content-Disposition': 'attachment; filename="SWEEPRVPN.mobileconfig"',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      Vary: 'User-Agent, Sec-CH-UA-Platform',
      ...COMMON_SECURITY_HEADERS
    });
    return res.end(req.method === 'HEAD' ? '' : xml);
  };

  if ((pathname === '/download/SWEEPRVPN.apk' || pathname === '/SWEEPRVPN.apk') && (req.method === 'GET' || req.method === 'HEAD')) {
    if (streamInstallerBinary('SWEEPRVPN.apk', 'application/vnd.android.package-archive')) return;
  }

  if ((pathname === '/download/SWEEPRVPN.dmg' || pathname === '/SWEEPRVPN.dmg') && (req.method === 'GET' || req.method === 'HEAD')) {
    if (streamInstallerBinary('SWEEPRVPN.dmg', 'application/x-apple-diskimage')) return;
  }

  if ((pathname === '/download/SWEEPRVPN.exe' || pathname === '/SWEEPRVPN.exe') && (req.method === 'GET' || req.method === 'HEAD')) {
    if (streamInstallerBinary('SWEEPRVPN.exe', 'application/vnd.microsoft.portable-executable')) return;
  }

  for (const pkgMeta of Object.values(LINUX_RELEASE_PACKAGES)) {
    const fn = pkgMeta.filename;
    const fnLower = fn.toLowerCase();
    const pLower = pathname.toLowerCase();
    if ((pLower === `/download/${fnLower}` || pLower === `/${fnLower}`) && (req.method === 'GET' || req.method === 'HEAD')) {
      if (streamInstallerBinary(fn, pkgMeta.contentType)) return;
      res.writeHead(302, {
        Location: pkgMeta.releaseUrl,
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
        ...COMMON_SECURITY_HEADERS
      });
      return res.end();
    }
  }

  if ((pathname === '/download/SWEEPRVPN.mobileconfig' || pathname === '/SWEEPRVPN.mobileconfig') && (req.method === 'GET' || req.method === 'HEAD')) {
    return sendIosMobileconfig();
  }

  // Handle /download route: serve the indexable HTML download hub on bare GET /download
  // (and ?platform=picker / ?picker=1), while streaming direct binaries only for ?direct=1 or explicit ?platform=<os>.
  if (pathname === '/download' && (req.method === 'GET' || req.method === 'HEAD')) {
    const requestedPlatform = (urlObj.searchParams.get('platform') || '').toLowerCase();
    const directPlatforms = new Set(['win', 'windows', 'exe', 'mac', 'macos', 'dmg', 'android', 'apk', 'ios', 'mobileconfig', 'ipa', 'linux', 'deb', 'rpm', 'appimage']);
    const wantsDirectBinary = urlObj.searchParams.get('direct') === '1' || directPlatforms.has(requestedPlatform);
    const showPicker = !wantsDirectBinary;
    const uaLower = ua.toLowerCase();
    const chPlatform = String(req.headers['sec-ch-ua-platform'] || '').toLowerCase();
    const chMobile = String(req.headers['sec-ch-ua-mobile'] || '').toLowerCase();

    if (requestedPlatform === 'qr') {
      const sess = verifySessionCookie(req);
      res.writeHead(302, { Location: sess ? '/dashboard' : '/login', ...COMMON_SECURITY_HEADERS });
      return res.end();
    }

    let osType = 'windows';
    if (requestedPlatform === 'mac' || requestedPlatform === 'macos' || requestedPlatform === 'dmg') osType = 'mac';
    else if (requestedPlatform === 'deb') osType = 'deb';
    else if (requestedPlatform === 'rpm') osType = 'rpm';
    else if (requestedPlatform === 'linux' || requestedPlatform === 'appimage') osType = 'linux';
    else if (requestedPlatform === 'ios' || requestedPlatform === 'mobileconfig' || requestedPlatform === 'ipa') osType = 'ios';
    else if (requestedPlatform === 'android' || requestedPlatform === 'apk') osType = 'android';
    else if (requestedPlatform === 'win' || requestedPlatform === 'windows' || requestedPlatform === 'exe') osType = 'windows';
    else if (/iphone|ipad|ipod/.test(uaLower) || chPlatform.includes('ios')) osType = 'ios';
    else if (uaLower.includes('android') || chPlatform.includes('android') || (chMobile === '?1' && uaLower.includes('linux')) || /mobile|iemobile|opera mini/.test(uaLower)) osType = 'android';
    else if (uaLower.includes('mac os') || uaLower.includes('macintosh') || chPlatform.includes('mac')) osType = 'mac';
    else if (uaLower.includes('linux') || chPlatform.includes('linux')) osType = 'linux';

    if (showPicker) {
      const hostOrigin = resolveTrustedOrigin(req);
      return sendHtml(
        res,
        200,
        renderPlatformDownloadPicker(osType, ua, hostOrigin),
        {
          'Cache-Control': 'private, no-store',
          Vary: 'User-Agent, Sec-CH-UA-Platform'
        },
        req
      );
    }

    crm.reportTelemetryEvent({
      event_name: 'installer_downloaded',
      category: 'funnel',
      os: osType === 'deb' || osType === 'rpm' ? 'linux' : osType,
      properties: { path: '/download', direct: true }
    }).catch(() => {});

    if (osType === 'android' && streamInstallerBinary('SWEEPRVPN.apk', 'application/vnd.android.package-archive')) {
      return;
    }
    if (osType === 'ios') {
      return sendIosMobileconfig();
    }
    if (osType === 'mac' && streamInstallerBinary('SWEEPRVPN.dmg', 'application/x-apple-diskimage')) {
      return;
    }
    if (osType === 'deb' || osType === 'rpm' || osType === 'linux') {
      const pkgName = osType === 'deb' ? 'SWEEPRVPN.deb' : osType === 'rpm' ? 'SWEEPRVPN.rpm' : 'SWEEPRVPN.AppImage';
      const pkgMeta = LINUX_RELEASE_PACKAGES[pkgName];
      if (streamInstallerBinary(pkgName, pkgMeta.contentType)) return;
      res.writeHead(302, {
        Location: `/download/${pkgName}`,
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow',
        Vary: 'User-Agent, Sec-CH-UA-Platform',
        ...COMMON_SECURITY_HEADERS
      });
      return res.end();
    }
    if (streamInstallerBinary('SWEEPRVPN.exe', 'application/vnd.microsoft.portable-executable')) {
      return;
    }
  }

  // API 0: Geo-IP & Multi-Currency Pricing
  if (pathname === '/api/pricing' && req.method === 'GET') {
    const localizedPricing = resolvePricingForRequest(req, urlObj);
    return sendJson(res, 200, localizedPricing, {}, req);
  }

  // API 0b: Free Privacy & Speed Tool Network Diagnostic Check (/tools/leak-test & /tools/isp-throttling-test)
  if (pathname === '/api/tools/network-check' && req.method === 'GET') {
    if (!checkRateLimit(req, 'tools_net_check', 60, 60000)) {
      return sendJson(res, 429, { error: 'rate_limit_exceeded' }, {}, req);
    }
    try {
      const localizedPricing = resolvePricingForRequest(req, urlObj);
      const clientIp = getClientIp(req);
      const liveNodes = loadVpnNodes();
      const allServers = liveNodes.length > 0 ? liveNodes : VPN_SERVER_LOCATIONS;
      const isSweeprNode = Array.isArray(allServers) && allServers.some((s) => s && s.ip === clientIp);
      const cfIsp = String(req.headers['cf-iporg'] || req.headers['x-asn-org'] || '')
        .replace(/[<>"'&`\\]/g, '')
        .trim()
        .slice(0, 80);
      const ispLabel = isSweeprNode
        ? 'SWEEPR Zero-Log WireGuard Network (Protected)'
        : cfIsp || `Residential / Consumer ISP (${localizedPricing.country || 'Unencrypted Transit'})`;
      return sendJson(
        res,
        200,
        {
          ok: true,
          ip: clientIp === '::1' || clientIp === '127.0.0.1' ? 'Public IPv4 (Unencrypted)' : clientIp,
          country: localizedPricing.country,
          countryFlag: localizedPricing.countryFlag,
          isp: ispLabel,
          encrypted: isSweeprNode,
          timestamp: Date.now()
        },
        { 'Cache-Control': 'no-store' },
        req
      );
    } catch {
      return sendJson(
        res,
        200,
        {
          ok: true,
          ip: 'Public IPv4 (Unencrypted)',
          country: 'GB',
          countryFlag: '🇬🇧',
          isp: 'Residential / Consumer ISP (GB)',
          encrypted: false,
          timestamp: Date.now()
        },
        { 'Cache-Control': 'no-store' },
        req
      );
    }
  }

  // API 0B: Privacy-Preserving Diagnostic Tool & Moment-of-Proof Telemetry Bridge (Automations A3 & A4)
  if (pathname === '/api/tools/telemetry' && req.method === 'POST') {
    try {
      const raw = await readRawBody(req, 16384);
      const body = raw ? JSON.parse(raw) : {};
      const localizedPricing = resolvePricingForRequest(req, urlObj);
      const tool = String(body.tool || 'diagnostic_tool').slice(0, 64);
      const segment = String(body.segment || 'standard_check').slice(0, 64);
      const source = String(body.source || 'web_tool').slice(0, 64);
      try {
        fs.mkdirSync(RUNTIME_STATE_DIR, { recursive: true });
        fs.appendFileSync(
          TOOL_TELEMETRY_LOG_FILE,
          JSON.stringify({ ts: Date.now(), tool, segment, source, country: localizedPricing.country }) + '\n',
          'utf8'
        );
      } catch {}
      crm.reportTelemetryEvent({
        event_type: `tool_${tool}_${segment}`,
        platform: source,
        country: localizedPricing.country,
        metadata: {
          tool,
          segment,
          webrtcCount: Number(body.webrtcCount || 0),
          throughputMbps: Number(body.throughputMbps || 0),
          jitterMs: Number(body.jitterMs || 0),
          brand: body.brand ? String(body.brand).slice(0, 32) : undefined,
          provider: body.provider ? String(body.provider).slice(0, 32) : undefined
        }
      }).catch(() => {});
      return sendJson(
        res,
        200,
        {
          ok: true,
          segment,
          country: localizedPricing.country,
          recommendedOffer:
            segment === 'smart_tv_acr_detected' || segment === 'unknown_lan_device'
              ? { plan: 'annual', addon: 'wifi_radar', checkoutUrl: `/order?plan=annual&addon=wifi_radar&utm_source=${encodeURIComponent(tool)}&utm_campaign=${encodeURIComponent(segment)}` }
              : { plan: 'monthly', trial: true, checkoutUrl: `/order?plan=monthly&trial=1&utm_source=${encodeURIComponent(tool)}&utm_campaign=${encodeURIComponent(segment)}` }
        },
        { 'Cache-Control': 'no-store' },
        req
      );
    } catch {
      return sendJson(res, 200, { ok: true }, { 'Cache-Control': 'no-store' }, req);
    }
  }

  // API 0C: Live Social & Technical Proof Telemetry Aggregator (CMO Automation 3)
  if (pathname === '/api/proof/live-stats' && req.method === 'GET') {
    if (liveProofStatsCache.payload && Date.now() < liveProofStatsCache.expiresAt) {
      return sendJson(res, 200, liveProofStatsCache.payload, { 'Cache-Control': 'public, max-age=60' }, req);
    }
    try {
      let acrDomainsBlockedCount = 0;
      const acrPath = path.join(__dirname, 'smart-tv-acr-blocklist.txt');
      if (fs.existsSync(acrPath)) {
        const lines = fs
          .readFileSync(acrPath, 'utf8')
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter((l) => l && !l.startsWith('#'));
        acrDomainsBlockedCount = lines.length;
      }

      const nodes = loadVpnNodes();
      const pops = await Promise.all(nodes.map(async (n) => {
        const h = await nodeHealth(n);
        const devices = h && typeof h.devices === 'number' ? h.devices : null;
        return {
          code: n.code,
          city: n.city,
          country: n.country,
          flag: n.flag,
          online: Boolean(h),
          endpoint_host: String(n.hostname || n.host || n.ip || '').trim() || null,
          probe_ms: h?.probeMs ?? null,
          p99_ms: h?.p99Ms ?? h?.probeMs ?? null,
          devices,
          load_pct: devices != null ? Math.min(100, devices) : null
        };
      }));

      let recentTelemetryChecks = 0;
      if (fs.existsSync(TOOL_TELEMETRY_LOG_FILE)) {
        const sevenDaysAgo = Date.now() - 7 * 86400 * 1000;
        const lines = fs.readFileSync(TOOL_TELEMETRY_LOG_FILE, 'utf8').split(/\r?\n/).filter(Boolean);
        for (const line of lines) {
          try {
            const item = JSON.parse(line);
            if (Number(item.ts || 0) >= sevenDaysAgo) recentTelemetryChecks++;
          } catch {}
        }
      }
      const diagnosticScans7d = recentTelemetryChecks;
      const onlinePops = pops.filter((p) => p.online);
      const lonPop = pops.find((p) => p.code === 'UK-LON-01') || pops[0] || null;
      const fraPop = pops.find((p) => p.code === 'DE-FRA-01') || null;
      const nycPop = pops.find((p) => p.code === 'US-NYC-01') || null;
      const hasDeviceTelemetry = onlinePops.some((p) => typeof p.devices === 'number');
      const totalConnectedDevices = hasDeviceTelemetry
        ? onlinePops.reduce((acc, p) => acc + Number(p.devices || 0), 0)
        : null;

      const payload = {
        ok: true,
        source: 'live_node_health',
        onlinePopsCount: onlinePops.length,
        totalPops: pops.length,
        londonLatencyMs: lonPop?.probe_ms ?? null,
        londonLoadPct: lonPop?.load_pct ?? null,
        frankfurtLatencyMs: fraPop?.probe_ms ?? null,
        newYorkLatencyMs: nycPop?.probe_ms ?? null,
        acrDomainsBlockedCount,
        diagnosticScans7d,
        totalConnectedDevices,
        priceLockGuarantee: '£6.25/mo (£74.99/yr) • 0% Year-2 Renewal Hike',
        pops,
        updatedAt: new Date().toISOString()
      };
      liveProofStatsCache = { expiresAt: Date.now() + 60 * 1000, payload };
      return sendJson(res, 200, payload, { 'Cache-Control': 'public, max-age=60' }, req);
    } catch {
      return sendJson(
        res,
        200,
        {
          ok: false,
          source: 'unavailable',
          error: 'live_probe_unavailable'
        },
        { 'Cache-Control': 'no-store' },
        req
      );
    }
  }

  // API 1: Public Checkout Configuration (Matches sweeprcleaner /api/checkout-config)
  if (pathname === '/api/checkout-config' && req.method === 'GET') {
    const localizedPricing = resolvePricingForRequest(req, urlObj);
    const validPk = STRIPE_PUBLISHABLE_KEY.startsWith('pk_') ? STRIPE_PUBLISHABLE_KEY : '';
    const stripeConfigured = Boolean(STRIPE_SECRET_KEY);
    return sendJson(
      res,
      200,
      {
        publishableKey: validPk,
        stripeConfigured,
        elementsEnabled: Boolean(stripeConfigured && validPk),
        country: localizedPricing.country,
        countryFlag: localizedPricing.countryFlag,
        language: localizedPricing.language,
        currency: localizedPricing.currency,
        currencyCode: localizedPricing.currencyCode,
        symbol: localizedPricing.symbol,
        symbolPosition: localizedPricing.symbolPosition,
        zeroDecimal: localizedPricing.zeroDecimal,
        pricing: localizedPricing,
        amountTodayPence: localizedPricing.annualAmount,
        amountRegularPence: localizedPricing.annualAmount,
        amountRecurringPence: localizedPricing.annualAmount,
        plans: {
          annual: {
            amountPence: localizedPricing.annualAmount,
            formatted: localizedPricing.annualFormatted,
            monthlyEqFormatted: localizedPricing.annualMonthlyEqFormatted,
            savingsPercent: localizedPricing.annualSavingsPercent,
            interval: 'year',
            name: 'SWEEPR VPN Pro (Annual)',
            label: `Annual Plan (${localizedPricing.annualFormatted}/yr — ${localizedPricing.annualMonthlyEqFormatted}/mo, Save 50%)`
          },
          six_month: {
            amountPence: localizedPricing.sixMonthAmount,
            formatted: localizedPricing.sixMonthFormatted,
            monthlyEqFormatted: localizedPricing.sixMonthMonthlyEqFormatted,
            savingsPercent: localizedPricing.sixMonthSavingsPercent,
            interval: '6 months',
            name: 'SWEEPR VPN Pro (6-Month)',
            label: `6-Month Plan (${localizedPricing.sixMonthFormatted}/6mo — ${localizedPricing.sixMonthMonthlyEqFormatted}/mo, Save 35%)`
          },
          monthly: {
            amountPence: localizedPricing.monthlyAmount,
            formatted: localizedPricing.monthlyFormatted,
            introPence: localizedPricing.introMonthlyAmount,
            introAmountPence: localizedPricing.introMonthlyAmount,
            introFormatted: localizedPricing.introMonthlyFormatted,
            introSavingsFormatted: localizedPricing.introSavingsFormatted,
            interval: 'month',
            name: 'SWEEPR VPN Pro (Monthly)',
            label: `Monthly Plan (${localizedPricing.monthlyFormatted}/mo)`
          }
        },
        addons: {
          wifi_radar: {
            id: 'wifi_radar',
            name: 'SWEEPR Wi-Fi Radar & Smart-TV Shield',
            label: 'SWEEPR Wi-Fi Radar & Smart-TV Shield',
            annualPence: localizedPricing.wifiRadarAnnualAmount,
            annualAmountPence: localizedPricing.wifiRadarAnnualAmount,
            annualFormatted: localizedPricing.wifiRadarAnnualFormatted,
            annualMonthlyEqFormatted: localizedPricing.wifiRadarAnnualMonthlyEqFormatted,
            sixMonthAmountPence: localizedPricing.wifiRadarSixMonthAmount,
            sixMonthFormatted: localizedPricing.wifiRadarSixMonthFormatted,
            sixMonthMonthlyEqFormatted: localizedPricing.wifiRadarSixMonthMonthlyEqFormatted,
            monthlyPence: localizedPricing.wifiRadarMonthlyAmount,
            monthlyAmountPence: localizedPricing.wifiRadarMonthlyAmount,
            monthlyFormatted: localizedPricing.wifiRadarMonthlyFormatted
          }
        }
      },
      {},
      req
    );
  }

  // API 1b: Lead Capture when visitor enters email on /order
  if ((pathname === '/api/vpn/leads' || pathname === '/api/lead') && req.method === 'POST') {
    if (!checkRateLimit(req, 'lead', 20, 60000)) {
      return sendJson(res, 429, { error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { error: 'payload_too_large' }, {}, req);
    const email = (body?.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: 'invalid_email' }, {}, req);
    }
    const safeName = typeof body?.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const localizedPricing = resolvePricingForRequest(req, urlObj, body || {});
    upsertLocalAccount({
      email,
      name: safeName,
      country: localizedPricing.country,
      status: 'lead'
    });
    crm.captureLead({
      email,
      name: safeName || undefined,
      country: localizedPricing.country,
      source: 'order_page'
    }).catch(() => {});
    return sendJson(
      res,
      200,
      {
        ok: true,
        country: localizedPricing.country
      },
      {},
      req
    );
  }

  // API 2: Create Stripe Subscription for On-Page Stripe Elements, Google Pay, Apple Pay & PayPal (Matches sweeprcleaner)
  if (pathname === '/api/create-subscription' && req.method === 'POST') {
    if (!isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { error: 'forbidden_cross_site' }, {}, req);
    }
    if (!checkRateLimit(req, 'create_sub', 15, 60000)) {
      return sendJson(res, 429, { error: 'Too many checkout attempts. Please wait a moment and try again.' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { error: 'payload_too_large' }, {}, req);
    if (!body) return sendJson(res, 400, { error: 'Invalid request body.' }, {}, req);
    if (!STRIPE_SECRET_KEY) return sendJson(res, 503, { error: 'stripe_not_configured' }, {}, req);

    const paymentMethod = typeof body.paymentMethod === 'string' ? body.paymentMethod.toLowerCase() : 'card';
    const isPayPal = paymentMethod === 'paypal';
    const isRedirectMethod = ['paypal', 'revolut_pay', 'amazon_pay', 'ideal', 'bancontact', 'cashapp', 'kakao_pay', 'naver_pay'].includes(paymentMethod);
    const isWallet = paymentMethod === 'wallet' || paymentMethod === 'google_pay' || paymentMethod === 'apple_pay';
    const isPopup = Boolean(body.popup);
    const providedEmail = (body.email || '').trim().toLowerCase();
    if (providedEmail && !isValidEmail(providedEmail)) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' }, {}, req);
    }
    const email =
      (providedEmail ? providedEmail : null) ||
      (isRedirectMethod || isWallet
        ? `${isRedirectMethod ? paymentMethod : 'wallet'}_${crypto.randomBytes(4).toString('hex')}@pending.sweeprvpn.com`
        : null);

    if (!email) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' }, {}, req);
    }

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const addressLine1 = typeof body.address === 'string' ? body.address.trim().slice(0, 200) : '';
    const postalCode = typeof body.postcode === 'string' ? body.postcode.trim().slice(0, 32) : '';
    const rawPlan = typeof body.plan === 'string' ? body.plan.toLowerCase() : 'annual';
    const plan =
      rawPlan === 'annual'
        ? 'annual'
        : rawPlan === 'six_month' || rawPlan === '6month' || rawPlan === 'sixmonth'
        ? 'six_month'
        : 'monthly';
    const applyDiscount = Boolean(body.applyDiscount || body.discountApplied) && plan === 'monthly';
    const includeWifiRadar = hasWifiRadarInBody(body);

    let localizedPricing = resolvePricingForRequest(req, urlObj, body);
    if (isPayPal && localizedPricing.currency === 'jpy') {
      localizedPricing = resolvePricingForRequest(req, urlObj, { ...body, currency: 'usd' });
    }
    const canonicalEmail = canonicalizeEmailForAntiAbuse(email);
    const existingAcc = accountsByEmail.get(email);
    const wasAlreadyActive = Boolean(existingAcc && existingAcc.status === 'active');
    const alreadyClaimedIntro =
      wasAlreadyActive ||
      Boolean(canonicalEmail && claimedIntroEmails.has(canonicalEmail)) ||
      Boolean(existingAcc?.stripe_customer_id && claimedIntroCustomerIds.has(existingAcc.stripe_customer_id));
    const eligibleForIntroDiscount = applyDiscount && !alreadyClaimedIntro;

    const acc = upsertLocalAccount({
      email,
      name,
      country: localizedPricing.country,
      plan,
      wifiRadarAddon: includeWifiRadar,
      status: 'pending'
    });
    acc.currency = String(localizedPricing.currency || 'gbp').toUpperCase();
    const refCode = extractAffiliateRef(req, urlObj, body);
    if (refCode) acc.ref = refCode;

    crm.reportTelemetryEvent({
      event_name: 'checkout_started',
      category: 'funnel',
      account_id: acc.id,
      os: 'web',
      properties: { plan, wifiRadarAddon: includeWifiRadar, paymentMethod, ...(refCode ? { ref: refCode } : {}) }
    }).catch(() => {});

    try {
      const metadata = {
        project_id: 'vpn',
        account_id: acc.id,
        email,
        plan,
        wifi_radar: includeWifiRadar ? 'true' : 'false',
        addons: includeWifiRadar ? 'wifi_radar' : '',
        country: localizedPricing.country,
        ...(refCode ? { ref: refCode } : {})
      };

      let customerId = acc.stripe_customer_id;
      if (customerId && !wasAlreadyActive) {
        try {
          await stripeRequest('POST', `customers/${encodeURIComponent(customerId)}`, {
            ...(providedEmail ? { email: providedEmail } : {}),
            ...(name ? { name } : {}),
            ...(addressLine1 || postalCode
              ? { address: { line1: addressLine1 || undefined, postal_code: postalCode || undefined } }
              : {}),
            metadata
          });
        } catch (custErr) {
          if (custErr.code === 'resource_missing' || String(custErr.message || '').includes('No such customer')) {
            customerId = null;
          } else {
            throw custErr;
          }
        }
      }

      if (!customerId) {
        const customer = await stripeRequest('POST', 'customers', {
          ...(providedEmail ? { email: providedEmail } : {}),
          ...(name ? { name } : {}),
          ...(addressLine1 || postalCode
            ? { address: { line1: addressLine1 || undefined, postal_code: postalCode || undefined } }
            : {}),
          metadata
        });
        customerId = customer.id;
        acc.stripe_customer_id = customerId;
      }

      const isAnnual = plan === 'annual';
      const isSixMonth = plan === 'six_month';
      const productId = await getStripeProductId();
      const unitAmount = isAnnual
        ? localizedPricing.annualAmount
        : isSixMonth
        ? localizedPricing.sixMonthAmount
        : localizedPricing.monthlyAmount;

      const recurringConfig = isAnnual
        ? { interval: 'year' }
        : isSixMonth
        ? { interval: 'month', interval_count: 6 }
        : { interval: 'month' };

      const subItems = [
        {
          price_data: {
            currency: localizedPricing.currency,
            product: productId,
            unit_amount: unitAmount,
            recurring: recurringConfig
          }
        }
      ];

      if (includeWifiRadar) {
        const radarProductId = await getStripeWifiRadarProductId();
        const addonUnitAmount = isAnnual
          ? localizedPricing.wifiRadarAnnualAmount
          : isSixMonth
          ? localizedPricing.wifiRadarSixMonthAmount
          : localizedPricing.wifiRadarMonthlyAmount;
        subItems.push({
          price_data: {
            currency: localizedPricing.currency,
            product: radarProductId,
            unit_amount: addonUnitAmount,
            recurring: recurringConfig
          }
        });
      }

      const canUseIntroCoupon =
        !isAnnual &&
        !isSixMonth &&
        eligibleForIntroDiscount &&
        !(customerId && claimedIntroCustomerIds.has(customerId));
      const introCouponId = canUseIntroCoupon
        ? await getOrCreateIntroCoupon(localizedPricing.currency, localizedPricing.introSavingsAmount)
        : '';

      if (body.hostedCheckout) {
        const hostOrigin = resolveTrustedOrigin(req);
        const sessionParams = {
          mode: 'subscription',
          customer: customerId,
          managed_payments: { enabled: false },
          line_items: subItems.map((it) => ({
            price_data: it.price_data,
            quantity: 1
          })),
          ...(introCouponId ? { discounts: [{ coupon: introCouponId }] } : {}),
          subscription_data: {
            metadata: {
              ...metadata,
              intro_offer_applied: introCouponId ? 'true' : 'false'
            }
          },
          metadata: {
            ...metadata,
            intro_offer_applied: introCouponId ? 'true' : 'false'
          },
          success_url: `${hostOrigin}/checkout/success?web=1&session_id={CHECKOUT_SESSION_ID}&account_id=${encodeURIComponent(acc.id)}`,
          cancel_url: `${hostOrigin}/order?error=payment_cancelled`
        };
        const checkoutSession = await stripeRequest('POST', 'checkout/sessions', sessionParams);
        if (checkoutSession?.url) {
          return sendJson(
            res,
            200,
            {
              redirectUrl: checkoutSession.url,
              sessionId: checkoutSession.id,
              accountId: acc.id,
              plan
            },
            {},
            req
          );
        }
      }

      const subParams = {
        customer: customerId,
        items: subItems,
        payment_behavior: 'default_incomplete',
        payment_settings: {
          save_default_payment_method: 'on_subscription',
          payment_method_types: isRedirectMethod ? [paymentMethod] : ['card']
        },
        ...(introCouponId ? { discounts: [{ coupon: introCouponId }] } : {}),
        metadata: {
          ...metadata,
          intro_offer_applied: introCouponId ? 'true' : 'false'
        },
        expand: ['latest_invoice.payment_intent']
      };

      let subscription = null;
      try {
        subscription = await stripeRequest('POST', 'subscriptions', subParams);
      } catch (subErr) {
        if (isRedirectMethod) {
          const hostOrigin = resolveTrustedOrigin(req);
          // Tier 2: Direct Redirect PaymentIntent (one-time period charge; never allow £1.99 intro discount without recurring billing)
          try {
            const baseAmount = unitAmount;
            const addonAmount = includeWifiRadar
              ? isAnnual
                ? localizedPricing.wifiRadarAnnualAmount
                : isSixMonth
                ? localizedPricing.wifiRadarSixMonthAmount
                : localizedPricing.wifiRadarMonthlyAmount
              : 0;
            const directPayPalAmount = baseAmount + addonAmount;
            const directReturnUrl = `${hostOrigin}/checkout/success?web=1&account_id=${encodeURIComponent(acc.id)}${isPopup ? '&popup=1' : ''}`;
            const directPi = await stripeRequest('POST', 'payment_intents', {
              amount: directPayPalAmount,
              currency: localizedPricing.currency,
              customer: customerId,
              payment_method_types: [paymentMethod],
              confirm: true,
              payment_method_data: {
                type: paymentMethod,
                ...(providedEmail || name
                  ? {
                      billing_details: {
                        ...(providedEmail ? { email: providedEmail } : {}),
                        ...(name ? { name } : {})
                      }
                    }
                  : {})
              },
              description: `SWEEPR VPN Pro (${isAnnual ? 'Annual' : isSixMonth ? '6-Month' : 'Monthly'})`,
              metadata: {
                ...metadata,
                intro_offer_applied: 'false'
              },
              return_url: directReturnUrl
            });
            const directRedirectUrl = directPi?.next_action?.redirect_to_url?.url || null;
            if (directPi?.id && directRedirectUrl) {
              acc.stripe_subscription_id = directPi.id;
              accountsBySubscriptionId.set(directPi.id, acc);
              return sendJson(
                res,
                200,
                {
                  redirectUrl: directRedirectUrl,
                  subscriptionId: directPi.id,
                  accountId: acc.id,
                  plan,
                  livemode: Boolean(directPi.livemode)
                },
                {},
                req
              );
            }
          } catch {}

          // Tier 3: Stripe Hosted Checkout Session fallback
          const baseSessionParams = {
            mode: 'subscription',
            customer: customerId,
            managed_payments: { enabled: false },
            line_items: subItems.map((it) => ({
              price_data: it.price_data,
              quantity: 1
            })),
            ...(introCouponId ? { discounts: [{ coupon: introCouponId }] } : {}),
            subscription_data: {
              metadata: {
                ...metadata,
                intro_offer_applied: introCouponId ? 'true' : 'false'
              }
            },
            metadata: {
              ...metadata,
              intro_offer_applied: introCouponId ? 'true' : 'false'
            },
            success_url: `${hostOrigin}/checkout/success?web=1&session_id={CHECKOUT_SESSION_ID}&account_id=${encodeURIComponent(acc.id)}${isPopup ? '&popup=1' : ''}`,
            cancel_url: isPopup ? `${hostOrigin}/checkout/cancel?popup=1` : `${hostOrigin}/order?error=payment_cancelled`
          };
          let checkoutSession = null;
          try {
            checkoutSession = await stripeRequest('POST', 'checkout/sessions', {
              ...baseSessionParams,
              payment_method_types: [paymentMethod, 'card']
            });
          } catch {
            checkoutSession = await stripeRequest('POST', 'checkout/sessions', baseSessionParams);
          }
          if (checkoutSession?.url) {
            return sendJson(
              res,
              200,
              {
                redirectUrl: checkoutSession.url,
                subscriptionId: checkoutSession.id,
                accountId: acc.id,
                plan
              },
              {},
              req
            );
          }
        }
        throw subErr;
      }
      acc.stripe_subscription_id = subscription.id;
      accountsBySubscriptionId.set(subscription.id, acc);

      const latestInvoice = subscription.latest_invoice;
      let paymentIntent = latestInvoice?.payment_intent || null;
      if (typeof paymentIntent === 'string') {
        paymentIntent = await stripeRequest('GET', `payment_intents/${encodeURIComponent(paymentIntent)}`);
      }

      if (!paymentIntent?.id) {
        return sendJson(res, 500, { error: 'Could not initialize payment intent.' }, {}, req);
      }

      const hostOrigin = resolveTrustedOrigin(req);
      const returnUrl = `${hostOrigin}/checkout/success?web=1&subscription_id=${encodeURIComponent(subscription.id)}&account_id=${encodeURIComponent(acc.id)}${isPopup ? '&popup=1' : ''}`;

      if (isRedirectMethod) {
        const rawClientIp = getClientIp(req);
        const mandateIp = !rawClientIp || rawClientIp === '::1' ? '127.0.0.1' : rawClientIp;
        const confirmedPi = await stripeRequest('POST', `payment_intents/${encodeURIComponent(paymentIntent.id)}/confirm`, {
          payment_method_data: {
            type: paymentMethod,
            ...(providedEmail || name
              ? {
                  billing_details: {
                    ...(providedEmail ? { email: providedEmail } : {}),
                    ...(name ? { name } : {})
                  }
                }
              : {})
          },
          mandate_data: {
            customer_acceptance: {
              type: 'online',
              online: {
                ip_address: mandateIp,
                user_agent: req.headers['user-agent'] || 'Mozilla/5.0'
              }
            }
          },
          return_url: returnUrl
        });

        const redirectUrl = confirmedPi.next_action?.redirect_to_url?.url || null;
        if (!redirectUrl) {
          return sendJson(res, 500, { error: 'Could not initialize payment authorization redirect.' }, {}, req);
        }

        return sendJson(
          res,
          200,
          {
            redirectUrl,
            subscriptionId: subscription.id,
            accountId: acc.id,
            plan,
            livemode: Boolean(confirmedPi.livemode)
          },
          {},
          req
        );
      }

      // Test-mode server confirmation fallback if confirmOnServer is requested with a sk_test_ key
      if (body.confirmOnServer && paymentIntent.livemode === false) {
        const rawCard = typeof body.cardNumber === 'string' ? body.cardNumber.replace(/\D/g, '') : '';
        const testPm = rawCard.endsWith('0002')
          ? 'pm_card_chargeDeclined'
          : rawCard.startsWith('5')
          ? 'pm_card_mastercard'
          : rawCard.startsWith('3')
          ? 'pm_card_amex'
          : 'pm_card_visa';

        await stripeRequest('POST', `payment_intents/${encodeURIComponent(paymentIntent.id)}/confirm`, {
          payment_method: testPm,
          return_url: returnUrl
        });
        upsertLocalAccount({
          email: acc.email,
          name: acc.name,
          country: acc.country,
          stripeCustomerId: acc.stripe_customer_id,
          subscriptionId: subscription.id,
          plan,
          wifiRadarAddon: includeWifiRadar,
          status: 'active'
        });
        return sendJson(
          res,
          200,
          {
            redirectUrl: `/checkout/success?web=1&subscription_id=${encodeURIComponent(subscription.id)}&account_id=${encodeURIComponent(acc.id)}`,
            subscriptionId: subscription.id,
            accountId: acc.id,
            licenseKey: acc.licenseKey,
            activation_code: acc.activation_code,
            entitlements: acc.entitlements,
            plan
          },
          {},
          req
        );
      }

      const clientSecret = paymentIntent.client_secret || null;
      if (!clientSecret) {
        return sendJson(res, 500, { error: 'Could not initialize payment intent client secret.' }, {}, req);
      }

      return sendJson(
        res,
        200,
        {
          clientSecret,
          subscriptionId: subscription.id,
          accountId: acc.id,
          plan
        },
        {},
        req
      );
    } catch (err) {
      console.error('[create-subscription] Stripe error:', err.message);
      return sendJson(res, 400, { error: err.message || 'Payment initialization failed.' }, {}, req);
    }
  }

  // API 2b: Confirm & Sync On-Page Subscription after Stripe Elements / Google Pay / Apple Pay confirmation
  if (pathname === '/api/confirm-subscription' && req.method === 'POST') {
    if (!isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { error: 'forbidden_cross_site' }, {}, req);
    }
    if (!checkRateLimit(req, 'confirm_sub', 15, 60000)) {
      return sendJson(res, 429, { error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { error: 'payload_too_large' }, {}, req);
    let subscriptionId = typeof body?.subscriptionId === 'string' ? body.subscriptionId.trim() : '';
    const accountId = typeof body?.accountId === 'string' ? body.accountId.trim() : '';
    const checkOnly = Boolean(body?.checkOnly);
    if (!subscriptionId) return sendJson(res, 400, { error: 'missing_subscription_id' }, {}, req);

    try {
      let checkoutSessionObj = null;
      if (subscriptionId.startsWith('cs_')) {
        checkoutSessionObj = await stripeRequest('GET', `checkout/sessions/${encodeURIComponent(subscriptionId)}`);
        if (!checkoutSessionObj || (!checkoutSessionObj.subscription && !checkoutSessionObj.payment_intent)) {
          return sendJson(
            res,
            checkOnly ? 200 : 402,
            { ok: false, status: checkoutSessionObj?.status || 'open' },
            {},
            req
          );
        }
        const resolvedRef = checkoutSessionObj.subscription || checkoutSessionObj.payment_intent;
        subscriptionId = typeof resolvedRef === 'string' ? resolvedRef : resolvedRef.id;
      }
      const sub = await fetchStripeSubOrPayPalIntent(subscriptionId);

      if (sub.status !== 'active' && sub.status !== 'trialing') {
        return sendJson(
          res,
          checkOnly ? 200 : 402,
          {
            ok: false,
            status: sub.status
          },
          {},
          req
        );
      }

      const expectedAccountId = String(sub.metadata?.account_id || '').trim();
      if (expectedAccountId) {
        const sess = verifySessionCookie(req);
        const matchesParam = accountId && safeCompareStrings(accountId, expectedAccountId);
        const matchesSess = sess && safeCompareStrings(sess.accountId, expectedAccountId);
        if (!matchesParam && !matchesSess) {
          return sendJson(res, 403, { ok: false, error: 'account_mismatch' }, {}, req);
        }
      }

      const metaAccountId = sub.metadata?.account_id || accountId;
      const metaEmail = sub.metadata?.email || '';
      const metaPlan = sub.metadata?.plan || 'annual';
      const hasWifiRadar = sub.metadata?.wifi_radar === 'true' || (sub.metadata?.addons || '').includes('wifi_radar');
      const usedIntroOffer =
        sub.metadata?.intro_offer_applied === 'true' ||
        Boolean(sub.discount) ||
        (Array.isArray(sub.discounts) && sub.discounts.length > 0);
      const cardFingerprint =
        sub.default_payment_method?.card?.fingerprint ||
        sub.latest_invoice?.payment_intent?.payment_method?.card?.fingerprint ||
        '';
      const subCustomerId = typeof sub.customer === 'string' ? sub.customer : sub.customer?.id;

      // Enforce 1-per-card / 1-per-canonical-email limit on £1.99 intro offer
      if (usedIntroOffer) {
        if (cardFingerprint && claimedIntroCardFingerprints.has(`${cardFingerprint}:${subCustomerId || ''}`) === false && claimedIntroCardFingerprints.has(cardFingerprint)) {
          await stripeRequest('DELETE', `subscriptions/${encodeURIComponent(sub.id)}`).catch(() => {});
          return sendJson(
            res,
            403,
            {
              ok: false,
              error: 'intro_offer_already_claimed',
              message: 'The £1.99 introductory offer has already been claimed with this payment card.'
            },
            {},
            req
          );
        }
        if (cardFingerprint) {
          recordBoundedSet(claimedIntroCardFingerprints, cardFingerprint);
          recordBoundedSet(claimedIntroCardFingerprints, `${cardFingerprint}:${subCustomerId || ''}`);
        }
        if (subCustomerId) recordBoundedSet(claimedIntroCustomerIds, subCustomerId);
        if (metaEmail) recordBoundedSet(claimedIntroEmails, canonicalizeEmailForAntiAbuse(metaEmail));
      }

      const resolvedStripeCustId = typeof sub.customer === 'string' ? sub.customer : sub.customer?.id;
      const emailCandidateAcc = metaEmail ? accountsByEmail.get(metaEmail) : null;
      const safeEmailMatchedAcc =
        emailCandidateAcc &&
        (!emailCandidateAcc.stripe_customer_id ||
          emailCandidateAcc.stripe_customer_id === resolvedStripeCustId ||
          emailCandidateAcc.stripe_subscription_id === sub.id)
          ? emailCandidateAcc
          : null;

      let acc =
        accountsById.get(metaAccountId) ||
        accountsById.get(accountId) ||
        accountsBySubscriptionId.get(subscriptionId) ||
        safeEmailMatchedAcc;

      acc = upsertLocalAccount({
        email: acc?.email || metaEmail || 'customer@sweeprvpn.com',
        name: acc?.name,
        country: sub.metadata?.country || acc?.country || 'GB',
        stripeCustomerId: typeof sub.customer === 'string' ? sub.customer : sub.customer?.id,
        subscriptionId: sub.id,
        plan: metaPlan,
        wifiRadarAddon: hasWifiRadar,
        status: 'active'
      });
      const fallbackDays = metaPlan === 'monthly' ? 31 : metaPlan === 'six_month' ? 183 : 366;
      acc.current_period_end = sub.current_period_end
        ? sub.current_period_end * 1000
        : Date.now() + fallbackDays * 86400 * 1000;
      const itemsTotal = (sub.items?.data || []).reduce(
        (sum, it) => sum + (it.price?.unit_amount || 0) * (it.quantity || 1),
        0
      );
      const totalAmount =
        typeof checkoutSessionObj?.amount_total === 'number' && checkoutSessionObj.amount_total > 0
          ? checkoutSessionObj.amount_total
          : typeof sub.latest_invoice?.amount_paid === 'number' && sub.latest_invoice.amount_paid > 0
          ? sub.latest_invoice.amount_paid
          : itemsTotal;
      acc.currency = String(checkoutSessionObj?.currency || sub.currency || acc.currency || 'GBP').toUpperCase();
      const minorDiv = acc.currency === 'JPY' ? 1 : 100;
      if (totalAmount > 0) acc.paid_value = Number((totalAmount / minorDiv).toFixed(acc.currency === 'JPY' ? 0 : 2));
      scheduleSaveRuntimeStateToDisk();

      await syncPayPalCustomerEmail(sub, acc, checkoutSessionObj);

      try {
        const refCode = sub.metadata?.ref || acc.ref || extractAffiliateRef(req, urlObj, body);
        if (refCode) {
          acc.ref = refCode;
          applyCustomerReferralRewardIfEligible(acc, refCode);
        }
        const crmSynced = await crm.syncSubscription({
          email: acc.email,
          name: acc.name || undefined,
          country: acc.country || 'GB',
          plan: acc.plan,
          status: 'active',
          amount_cents: totalAmount || 7499,
          currency: sub.currency || 'gbp',
          stripe_customer_id: acc.stripe_customer_id,
          stripe_subscription_id: sub.id,
          license_key: acc.licenseKey,
          addons: acc.wifiRadarAddon ? ['wifi_radar'] : [],
          ref: refCode || undefined,
          notes: `Stripe Live Subscription ${sub.id} (${acc.licenseKey})`
        });
        if (crmSynced && crmSynced.license_key) {
          licenses.delete(acc.licenseKey);
          acc.licenseKey = crmSynced.license_key;
          licenses.set(acc.licenseKey, acc);
        }
      } catch {}

      crm.reportTelemetryEvent({
        event_name: 'purchase_completed',
        category: 'funnel',
        account_id: acc.id,
        os: 'web',
        properties: { plan: acc.plan, wifiRadarAddon: acc.wifiRadarAddon, licenseKey: acc.licenseKey, subscriptionId: sub.id }
      }).catch(() => {});

      const sessionToken = signSessionCookie(acc.id, acc.email);
      const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
      return sendJson(
        res,
        200,
        {
          ok: true,
          status: sub.status,
          accountId: acc.id,
          licenseKey: acc.licenseKey,
          activation_code: acc.activation_code,
          entitlements: acc.entitlements,
          redirect: `/checkout/success?web=1&subscription_id=${encodeURIComponent(subscriptionId)}&account_id=${encodeURIComponent(acc.id)}`
        },
        {
          'Set-Cookie': `sweepr_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=${86400 * 30}`
        },
        req
      );
    } catch (err) {
      console.error('[confirm-subscription] error:', err.message);
      return sendJson(res, 400, { error: err.message || 'Verification failed' }, {}, req);
    }
  }

  // API 2c: Live Stripe Webhook Handler (/webhooks/stripe, /api/webhook/stripe, /api/webhooks/stripe)
  if (
    req.method === 'POST' &&
    (pathname === '/webhooks/stripe' || pathname === '/api/webhook/stripe' || pathname === '/api/webhooks/stripe')
  ) {
    if (!STRIPE_WEBHOOK_SECRET) {
      return sendJson(res, 503, { error: 'webhook_secret_not_configured' }, {}, req);
    }
    let rawBody;
    try {
      rawBody = await readRawBody(req, 256 * 1024);
    } catch {
      return sendJson(res, 413, { error: 'payload_too_large' }, {}, req);
    }
    const sig = req.headers['stripe-signature'] || '';
    if (!verifyStripeWebhookSignature(rawBody, sig, STRIPE_WEBHOOK_SECRET)) {
      return sendJson(res, 400, { error: 'invalid_signature' }, {}, req);
    }

    let event;
    try {
      event = JSON.parse(rawBody);
    } catch {
      return sendJson(res, 400, { error: 'invalid_json' }, {}, req);
    }

    if (event?.id) {
      if (processedStripeWebhookEvents.has(event.id)) {
        return sendJson(res, 200, { received: true, duplicate: true }, {}, req);
      }
      recordBoundedSet(processedStripeWebhookEvents, event.id);
    }

    try {
      const obj = event?.data?.object || {};
      if (
        event.type === 'customer.subscription.created' ||
        event.type === 'customer.subscription.updated' ||
        event.type === 'customer.subscription.deleted' ||
        event.type === 'checkout.session.completed' ||
        event.type === 'invoice.paid' ||
        event.type === 'invoice.payment_succeeded' ||
        event.type === 'payment_intent.succeeded'
      ) {
        let subObj = obj;
        let sessionObj = null;
        if (event.type === 'checkout.session.completed') {
          sessionObj = obj;
          const refObj = obj.subscription || obj.payment_intent;
          const subId = typeof refObj === 'string' ? refObj : refObj?.id;
          if (subId && STRIPE_SECRET_KEY) {
            subObj = await fetchStripeSubOrPayPalIntent(subId).catch(() => obj);
          }
        } else if (event.type === 'invoice.paid' || event.type === 'invoice.payment_succeeded') {
          const subId = typeof obj.subscription === 'string' ? obj.subscription : obj.subscription?.id;
          if (subId && STRIPE_SECRET_KEY) {
            subObj = await fetchStripeSubOrPayPalIntent(subId).catch(() => null);
          } else {
            subObj = null;
          }
        } else if (event.type === 'payment_intent.succeeded') {
          if (!obj.invoice && obj.metadata?.project_id === 'vpn' && obj.id && STRIPE_SECRET_KEY) {
            subObj = await fetchStripeSubOrPayPalIntent(obj.id).catch(() => null);
          } else {
            subObj = null;
          }
        }

        if (subObj && subObj.id) {
          const subStatus =
            subObj.status === 'active' || subObj.status === 'trialing' ? 'active' : subObj.status || 'canceled';
          const metaEmail =
            sessionObj?.customer_details?.email ||
            subObj.metadata?.email ||
            sessionObj?.metadata?.email ||
            '';
          const metaPlan = subObj.metadata?.plan || sessionObj?.metadata?.plan || 'annual';
          const hasWifiRadar =
            subObj.metadata?.wifi_radar === 'true' ||
            (subObj.metadata?.addons || '').includes('wifi_radar') ||
            sessionObj?.metadata?.wifi_radar === 'true';
          if (metaEmail || subObj.id) {
            const acc = upsertLocalAccount({
              email: metaEmail || `${subObj.id}@stripe.sweeprvpn.com`,
              name: sessionObj?.customer_details?.name || undefined,
              stripeCustomerId: typeof subObj.customer === 'string' ? subObj.customer : subObj.customer?.id,
              subscriptionId: subObj.id,
              plan: metaPlan,
              wifiRadarAddon: hasWifiRadar,
              status: subStatus
            });
            if (subStatus === 'active') {
              await syncPayPalCustomerEmail(subObj, acc, sessionObj);
              const whRef = subObj.metadata?.ref || sessionObj?.metadata?.ref || acc.ref;
              if (whRef) {
                acc.ref = whRef;
                applyCustomerReferralRewardIfEligible(acc, whRef);
              }
            } else {
              revokeLicenceOnAllNodes(acc).catch(() => {});
            }
            const cancelAtPeriodEnd = Boolean(subObj.cancel_at_period_end);
            const canceledAtSec = subObj.canceled_at ?? subObj.ended_at ?? undefined;
            const cancelReason =
              subObj.cancellation_details?.comment ||
              subObj.cancellation_details?.feedback ||
              subObj.cancellation_details?.reason ||
              undefined;
            const isCancelOrSchedule = subStatus === 'canceled' || cancelAtPeriodEnd;
            crm.syncSubscription({
              email: acc.email,
              name: acc.name || undefined,
              country: subObj.metadata?.country || acc.country || 'GB',
              plan: acc.plan,
              status: subStatus,
              stripe_customer_id: acc.stripe_customer_id,
              stripe_subscription_id: subObj.id,
              activation_code: acc.activation_code,
              license_key: acc.licenseKey,
              addons: acc.wifiRadarAddon ? ['wifi_radar'] : [],
              cancel_at_period_end: cancelAtPeriodEnd,
              canceled_at: isCancelOrSchedule ? canceledAtSec : undefined,
              cancel_reason: cancelReason,
              skip_invoice: isCancelOrSchedule,
              ref: subObj.metadata?.ref || acc.ref || undefined,
              notes: `Stripe Webhook ${event.type} (${subObj.id})`
            }).catch(() => {});
            if (event.type === 'customer.subscription.deleted' || subStatus === 'canceled') {
              crm.reportBillingEvent({
                email: acc.email,
                account_id: acc.id,
                stripe_customer_id: acc.stripe_customer_id,
                event_type: 'cancellation_completed',
                provider: 'stripe',
                source: 'service_bridge',
                external_event_id: `stripe_sub_canceled_${subObj.id}`,
                external_subscription_id: subObj.id,
                plan: acc.plan,
                cancel_at_period_end: false,
                effective_at: canceledAtSec || Math.floor(Date.now() / 1000),
                reason: cancelReason || 'subscription_deleted',
                actor: 'stripe_webhook',
              }).catch(() => {});
            } else if (cancelAtPeriodEnd) {
              const capSec = subObj.cancel_at || subObj.current_period_end || Math.floor(Date.now() / 1000);
              crm.reportBillingEvent({
                email: acc.email,
                account_id: acc.id,
                stripe_customer_id: acc.stripe_customer_id,
                event_type: 'cancellation_scheduled',
                provider: 'stripe',
                source: 'service_bridge',
                external_event_id: `stripe_sub_cap_${subObj.id}_${capSec}`,
                external_subscription_id: subObj.id,
                plan: acc.plan,
                cancel_at_period_end: true,
                effective_at: capSec,
                reason: cancelReason || 'cancel_at_period_end',
                actor: 'stripe_webhook',
              }).catch(() => {});
            }
          }
        }
      } else if (event.type === 'invoice.upcoming') {
        // Automation A5 (Churn Shield): 7-Day Pre-Renewal Price-Lock Transparency Reminder
        const custId = typeof obj.customer === 'string' ? obj.customer : obj.customer?.id;
        const invEmail = String(obj.customer_email || '').trim().toLowerCase();
        const targetAcc =
          (invEmail ? accountsByEmail.get(invEmail) : null) ||
          Array.from(accountsById.values()).find((a) => custId && a.stripe_customer_id === custId);
        const recipientEmail = targetAcc?.email || invEmail;
        if (recipientEmail) {
          const invCurrency = String(obj.currency || targetAcc?.currency || 'gbp').trim().toLowerCase();
          const amountFormatted = obj.amount_due
            ? `${formatStripeAmount(obj.amount_due, invCurrency)} (${invCurrency.toUpperCase()})`
            : 'your locked-in plan rate';
          const zeroPauseFormatted = formatStripeAmount(0, invCurrency);
          const renewalDateStr = obj.period_end
            ? new Date(Number(obj.period_end) * 1000).toISOString().slice(0, 10)
            : null;
          const timingPhrase = renewalDateStr ? `on ${renewalDateStr} (~7 days)` : 'in ~7 days';
          sendTransactionalAccountEmail({
            toEmail: recipientEmail,
            subject: 'SWEEPR VPN Upcoming Renewal Notice — Price-Lock Guarantee & 1-Click Manage Link',
            textBody:
              `Hi ${targetAcc?.name || 'there'},\n\n` +
              `Friendly heads-up from SWEEPR VPN: your subscription is scheduled to renew ${timingPhrase} for ${amountFormatted} (covered by our No-Renewal-Hike Guarantee).\n\n` +
              `Need to pause for 30 days at ${zeroPauseFormatted}, switch plans, or cancel auto-renewal in one click? Manage your subscription anytime with zero dark patterns:\n` +
              `https://sweeprvpn.com/dashboard\n\n` +
              `Thank you for supporting independent, zero-log WireGuard privacy.\n— SWEEPR VPN (UK Sole Trader)`
          }).catch(() => {});
        }
      } else if (event.type === 'invoice.payment_failed') {
        // Automation A5 (Churn Shield): 7-Day WireGuard Grace Period + Friendly Dunning Notice (Never Hard-Kill Tunnel on First Decline)
        const custId = typeof obj.customer === 'string' ? obj.customer : obj.customer?.id;
        const invEmail = String(obj.customer_email || '').trim().toLowerCase();
        const targetAcc =
          (invEmail ? accountsByEmail.get(invEmail) : null) ||
          Array.from(accountsById.values()).find((a) => custId && a.stripe_customer_id === custId);
        if (targetAcc) {
          targetAcc.status = 'active';
          targetAcc.payment_grace_until = Date.now() + 7 * 86400 * 1000;
          scheduleSaveRuntimeStateToDisk();
          const invCurrency = String(obj.currency || targetAcc.currency || 'gbp').trim().toLowerCase();
          const duePhrase = obj.amount_due
            ? ` for ${formatStripeAmount(obj.amount_due, invCurrency)} (${invCurrency.toUpperCase()})`
            : '';
          const graceUntilStr = new Date(targetAcc.payment_grace_until).toISOString().slice(0, 10);
          const hostedInvoiceLine = obj.hosted_invoice_url
            ? `\nPay or review this Stripe invoice directly:\n${obj.hosted_invoice_url}\n`
            : '';
          sendTransactionalAccountEmail({
            toEmail: targetAcc.email,
            subject: 'Action Required: SWEEPR VPN Payment Retry (7-Day Tunnel Grace Period Active)',
            textBody:
              `Hi ${targetAcc.name || 'there'},\n\n` +
              `We couldn't process your latest SWEEPR VPN renewal payment${duePhrase} (most often due to an expired card or bank security check).\n\n` +
              `We have kept your 10Gbps WireGuard VPN tunnel active during a 7-day grace period until ${graceUntilStr} so your devices stay protected without interruption.\n` +
              `${hostedInvoiceLine}\n` +
              `Or update your payment method in 1 click in your Customer Portal:\n` +
              `https://sweeprvpn.com/dashboard\n\n` +
              `— SWEEPR VPN (UK Sole Trader)`
          }).catch(() => {});
        }
      } else if (event.type === 'charge.refunded' || event.type === 'charge.dispute.created') {
        const isDispute = event.type === 'charge.dispute.created';
        const custId = typeof obj.customer === 'string' ? obj.customer : obj.customer?.id;
        const chargeEmail = (
          obj.billing_details?.email ||
          obj.receipt_email ||
          obj.evidence_details?.customer_email_address ||
          ''
        ).trim().toLowerCase();
        const targetAcc =
          (chargeEmail ? accountsByEmail.get(chargeEmail) : null) ||
          Array.from(accountsById.values()).find((a) => custId && a.stripe_customer_id === custId);
        const chargeAmountCents = Number(obj.amount || 0);
        const totalRefundedCents = isDispute ? Number(obj.amount || 0) : Number(obj.amount_refunded || 0);
        const isFullRefund = isDispute || (chargeAmountCents > 0 ? totalRefundedCents >= chargeAmountCents : true);
        if (targetAcc && isFullRefund) {
          targetAcc.status = 'canceled';
          licenses.delete(targetAcc.activation_code);
          licenses.delete(targetAcc.licenseKey);
          revokeLicenceOnAllNodes(targetAcc).catch(() => {});
        }
        const latestRefund = Array.isArray(obj.refunds?.data) ? obj.refunds.data[0] : null;
        const addonMeta = String(obj.metadata?.addon || '').trim() || undefined;
        const chargeId = isDispute
          ? (typeof obj.charge === 'string' ? obj.charge : obj.charge?.id)
          : obj.id;
        crm.reportBillingEvent({
          email: targetAcc?.email || chargeEmail || undefined,
          account_id: targetAcc?.id,
          stripe_customer_id: custId || targetAcc?.stripe_customer_id,
          event_type: isDispute
            ? 'dispute_created'
            : addonMeta
              ? 'refund_addon'
              : isFullRefund
                ? 'refund_full'
                : 'refund_partial',
          provider: 'stripe',
          source: 'service_bridge',
          external_event_id: isDispute
            ? `stripe_dispute_${obj.id}`
            : latestRefund?.id
              ? `stripe_refund_${latestRefund.id}`
              : `stripe_charge_refund_${chargeId}_${totalRefundedCents}`,
          external_charge_id: chargeId,
          external_refund_id: isDispute ? obj.id : latestRefund?.id,
          external_invoice_id: typeof obj.invoice === 'string' ? obj.invoice : obj.invoice?.id,
          plan: targetAcc?.plan,
          amount_cents: isDispute ? Number(obj.amount || 0) : Number(latestRefund?.amount || totalRefundedCents || 0),
          charge_amount_cents: chargeAmountCents || undefined,
          total_refunded_cents: isDispute ? undefined : totalRefundedCents,
          addon: addonMeta,
          currency: obj.currency,
          reason: isDispute ? obj.reason || 'dispute_created' : latestRefund?.reason || 'refunded',
          actor: 'stripe_webhook',
        }).catch(() => {});
      }
      // Forward raw webhook to central sweepr-crm if reachable (with 1 retry)
      (async () => {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const fwdRes = await fetch(`${SWEEPR_CRM_URL}/api/webhooks/stripe/vpn`, {
              method: 'POST',
              headers: {
                'content-type': 'application/json',
                ...(sig ? { 'stripe-signature': sig } : {})
              },
              signal: AbortSignal.timeout(8000),
              body: rawBody
            });
            if (fwdRes.ok) return;
          } catch {}
          if (attempt === 0) await new Promise((r) => setTimeout(r, 1500));
        }
      })();
    } catch (err) {
      console.error('[webhooks/stripe] handler error:', err.message);
    }

    return sendJson(res, 200, { received: true }, {}, req);
  }

  // Checkout Success & Cancel Pages
  if (req.method === 'GET' && pathname === '/checkout/success') {
    if (!checkRateLimit(req, 'checkout_success', 20, 60000)) {
      res.writeHead(429, { 'Content-Type': 'text/plain; charset=utf-8', ...COMMON_SECURITY_HEADERS });
      return res.end('Too Many Requests');
    }
    let subscriptionId = (
      urlObj.searchParams.get('subscription_id') ||
      urlObj.searchParams.get('payment_intent') ||
      ''
    ).trim();
    const sessionId = (urlObj.searchParams.get('session_id') || '').trim();
    const accountId = (urlObj.searchParams.get('account_id') || '').trim();
    const redirectStatus = (urlObj.searchParams.get('redirect_status') || '').trim();
    const isPopup = urlObj.searchParams.get('popup') === '1';

    if (redirectStatus === 'failed' || redirectStatus === 'canceled') {
      if (isPopup) {
        return sendHtml(res, 200, renderCheckoutSuccessPage(null, true, true), {
          'X-Robots-Tag': 'noindex, nofollow'
        });
      }
      res.writeHead(302, { Location: '/order?error=payment_cancelled', ...COMMON_SECURITY_HEADERS });
      return res.end();
    }

    // Require verifiable payment proof (session_id or subscription_id)
    if (!subscriptionId && !sessionId) {
      res.writeHead(302, { Location: '/order?error=payment_incomplete', ...COMMON_SECURITY_HEADERS });
      return res.end();
    }

    let checkoutSessionObj = null;
    if (!subscriptionId && sessionId && STRIPE_SECRET_KEY) {
      try {
        checkoutSessionObj = await stripeRequest('GET', `checkout/sessions/${encodeURIComponent(sessionId)}`);
        const resolvedRef = checkoutSessionObj?.subscription || checkoutSessionObj?.payment_intent;
        if (resolvedRef) {
          subscriptionId = typeof resolvedRef === 'string' ? resolvedRef : resolvedRef.id;
        }
      } catch {}
    }

    if (STRIPE_SECRET_KEY && !subscriptionId) {
      res.writeHead(302, { Location: '/order?error=payment_incomplete', ...COMMON_SECURITY_HEADERS });
      return res.end();
    }

    let acc = accountsById.get(accountId) || accountsBySubscriptionId.get(subscriptionId) || null;
    if (subscriptionId && STRIPE_SECRET_KEY) {
      try {
        const sub = await fetchStripeSubOrPayPalIntent(subscriptionId);
        if (sub.status !== 'active' && sub.status !== 'trialing') {
          if (isPopup) {
            return sendHtml(res, 200, renderCheckoutSuccessPage(null, true, true), {
              'X-Robots-Tag': 'noindex, nofollow'
            });
          }
          res.writeHead(302, { Location: '/order?error=payment_cancelled', ...COMMON_SECURITY_HEADERS });
          return res.end();
        }
        const expectedAccountId = String(sub.metadata?.account_id || '').trim();
        if (expectedAccountId) {
          const sess = verifySessionCookie(req);
          const matchesParam = accountId && safeCompareStrings(accountId, expectedAccountId);
          const matchesSess = sess && safeCompareStrings(sess.accountId, expectedAccountId);
          if (!matchesParam && !matchesSess) {
            res.writeHead(302, { Location: '/order?error=payment_incomplete', ...COMMON_SECURITY_HEADERS });
            return res.end();
          }
        }
        acc = upsertLocalAccount({
          email: acc?.email || sub.metadata?.email || 'customer@sweeprvpn.com',
          country: sub.metadata?.country || acc?.country || 'GB',
          plan: sub.metadata?.plan || acc?.plan || 'annual',
          wifiRadarAddon: sub.metadata?.wifi_radar === 'true' || acc?.wifiRadarAddon,
          stripeCustomerId: typeof sub.customer === 'string' ? sub.customer : sub.customer?.id,
          subscriptionId: sub.id,
          status: 'active'
        });
        await syncPayPalCustomerEmail(sub, acc, checkoutSessionObj);
        const itemsTotal = (sub.items?.data || []).reduce(
          (sum, it) => sum + (it.price?.unit_amount || 0) * (it.quantity || 1),
          0
        );
        const totalAmount =
          typeof checkoutSessionObj?.amount_total === 'number' && checkoutSessionObj.amount_total > 0
            ? checkoutSessionObj.amount_total
            : typeof sub.latest_invoice?.amount_paid === 'number' && sub.latest_invoice.amount_paid > 0
            ? sub.latest_invoice.amount_paid
            : itemsTotal;
        acc.currency = String(checkoutSessionObj?.currency || sub.currency || acc.currency || 'GBP').toUpperCase();
        const minorDiv = acc.currency === 'JPY' ? 1 : 100;
        if (totalAmount > 0) acc.paid_value = Number((totalAmount / minorDiv).toFixed(acc.currency === 'JPY' ? 0 : 2));
        scheduleSaveRuntimeStateToDisk();
        try {
          const refCode = sub.metadata?.ref || acc.ref || extractAffiliateRef(req, urlObj, {});
          if (refCode) {
            acc.ref = refCode;
            applyCustomerReferralRewardIfEligible(acc, refCode);
          }
          const crmSynced = await crm.syncSubscription({
            email: acc.email,
            name: acc.name || undefined,
            country: acc.country || 'GB',
            plan: acc.plan,
            status: 'active',
            stripe_customer_id: typeof sub.customer === 'string' ? sub.customer : sub.customer?.id,
            stripe_subscription_id: sub.id,
            license_key: acc.licenseKey,
            addons: acc.wifiRadarAddon ? ['wifi_radar'] : [],
            ref: refCode || undefined,
            notes: `Checkout Success Sync (${sub.id})`
          });
          if (crmSynced && crmSynced.license_key) {
            licenses.delete(acc.licenseKey);
            acc.licenseKey = crmSynced.license_key;
            licenses.set(acc.licenseKey, acc);
          }
        } catch {}
      } catch {
        res.writeHead(302, { Location: '/order?error=payment_incomplete', ...COMMON_SECURITY_HEADERS });
        return res.end();
      }
    }

    if (!acc || acc.status !== 'active' || (accountId && acc.id !== accountId)) {
      res.writeHead(302, { Location: '/order?error=payment_incomplete', ...COMMON_SECURITY_HEADERS });
      return res.end();
    }

    const sessionToken = signSessionCookie(acc.id, acc.email);
    const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
    return sendHtml(res, 200, renderCheckoutSuccessPage(acc, false, isPopup), {
      'X-Robots-Tag': 'noindex, nofollow',
      'Set-Cookie': `sweepr_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=${86400 * 30}`
    });
  }

  if (req.method === 'GET' && pathname === '/checkout/cancel') {
    const isPopup = urlObj.searchParams.get('popup') === '1';
    return sendHtml(res, 200, renderCheckoutSuccessPage(null, true, isPopup), {
      'X-Robots-Tag': 'noindex, nofollow'
    });
  }

  // VPN Device Licensing (Ed25519 signed tokens for standard WireGuard + Wi-Fi Radar)
  // Authoritatively backed by centralized sweepr_crm (with local cache fallback)
  if ((pathname === '/api/vpn/activate' || pathname === '/v1/license/activate' || pathname === '/v1/license/refresh') && req.method === 'POST') {
    if (!checkRateLimit(req, 'vpn_activate', 20, 60000)) {
      return sendJson(res, 429, { ok: false, valid: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const bearerSecret = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim().slice(0, 256);
    const rawCodeInput = String(body.otp || body.activation_code || body.key || body.code || body.license_key || body.refresh_token || bearerSecret || '').trim().slice(0, 256);
    const compactCodeInput = rawCodeInput.replace(/\s+/g, '').toUpperCase();
    const extractedKeyMatch = compactCodeInput.match(/SWEEPR-[A-Z0-9]{2,8}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}/i);
    const code = pathname === '/v1/license/refresh'
      ? rawCodeInput
      : (extractedKeyMatch ? extractedKeyMatch[0].toUpperCase() : compactCodeInput);
    const clientProvidedEmail = body.email ? normalizeEmail(body.email) : '';
    const lockoutTarget = clientProvidedEmail || code;
    if (lockoutTarget && isAccountAuthLockedOut(lockoutTarget)) {
      return sendJson(res, 429, { ok: false, valid: false, error: 'account_locked_out', message: 'Too many failed activation attempts for this account. Please wait 15 minutes and try again.' }, {}, req);
    }
    const isRefreshEndpoint = pathname === '/v1/license/refresh';
    const isFullLicenseKey = HIGH_ENTROPY_LICENSE_KEY_RE.test(code);
    const preMatchedLocalAcc =
      licenses.get(code) ||
      licenses.get(code.toUpperCase()) ||
      (clientProvidedEmail ? accountsByEmail.get(clientProvidedEmail) : null);
    const effectiveEmail = clientProvidedEmail || (isFullLicenseKey && preMatchedLocalAcc && preMatchedLocalAcc.status === 'active' ? preMatchedLocalAcc.email : '');

    if (isRefreshEndpoint) {
      if (!body.account_id || !body.device_id || (!code && !hasValidCrmServiceKey(req))) {
        return sendJson(res, 401, { ok: false, valid: false, error: 'unauthorized', message: 'Valid refresh_token, account_id, and device_id are required.' }, {}, req);
      }
    } else {
      if (!code || !isFullLicenseKey) {
        return sendJson(res, 400, { ok: false, valid: false, error: 'full_license_key_required', message: 'Please enter your full SWEEPR-VPN-XXXX-XXXX-XXXX license key (6-digit static activation codes are no longer accepted).' }, {}, req);
      }
    }

    let crmRejectReason = null;

    // 1. Query centralized sweepr_crm first (authoritative multi-project license hub)
    try {
      const data = pathname === '/v1/license/refresh'
        ? await crm.refreshLicense({
            accountId: body.account_id,
            refreshToken: code,
            deviceId: body.device_id,
            appVersion: body.app_version
          })
        : await crm.activateDevice({
            email: effectiveEmail || undefined,
            otp: code,
            accountId: body.account_id,
            refreshToken: body.refresh_token,
            deviceId: body.device_id || (effectiveEmail ? `vpn_${crypto.createHash('sha256').update(effectiveEmail).digest('hex').slice(0, 12)}` : `vpn_${Date.now()}`),
            deviceName: body.device_name || 'SWEEPR VPN Desktop',
            os: body.os || 'windows',
            appVersion: body.app_version || '2.5.0'
          });

      if (data && data._httpStatus && data._httpStatus < 500) {
        const syncedAcc = syncLocalCacheFromCrm(data, effectiveEmail, code);
        const { _httpStatus, ...cleanData } = data;
        if (cleanData.valid) {
          const targetAcc = syncedAcc || preMatchedLocalAcc;
          let devReg = null;
          if (targetAcc && (body.device_id || body.device_name)) {
            devReg = registerOrUpdateAccountDevice(targetAcc, {
              deviceId: body.device_id,
              deviceName: body.device_name || 'SWEEPR VPN Device',
              os: body.os || 'windows',
              method: 'license_key'
            });
            if (!devReg.ok && devReg.error === 'device_limit_reached') {
              return sendJson(res, 409, { ok: false, valid: false, ...devReg }, {}, req);
            }
          }
          const fallbackSigned = (!cleanData.token && !cleanData.license_token && targetAcc)
            ? signFallbackEd25519LicenseToken(targetAcc, devReg?.device?.id || body.device_id || 'vpn_desktop')
            : null;
          return sendJson(
            res,
            200,
            {
              ok: true,
              valid: true,
              account_id: cleanData.account_id || targetAcc?.id,
              email: cleanData.email || targetAcc?.email || effectiveEmail,
              licenseKey: cleanData.licenseKey || cleanData.license_key || targetAcc?.licenseKey,
              activation_code: null,
              plan: cleanData.plan || targetAcc?.plan || 'annual',
              entitlements: cleanData.entitlements || {
                status: cleanData.status || 'active',
                plan: cleanData.plan || 'annual',
                addons: cleanData.addons || []
              },
              status: cleanData.status || 'active',
              device: devReg?.device || undefined,
              devices: Array.isArray(targetAcc?.devices) ? targetAcc.devices : [],
              devices_used: Array.isArray(targetAcc?.devices) ? targetAcc.devices.length : 1,
              device_count: Array.isArray(targetAcc?.devices) ? targetAcc.devices.length : 1,
              max_devices: getAccountDeviceLimit(targetAcc),
              device_limit: getAccountDeviceLimit(targetAcc),
              referral_code: targetAcc?.referral_code || generateAccountReferralCode(targetAcc?.id || cleanData.account_id || '', targetAcc?.email || effectiveEmail || ''),
              token: cleanData.token || fallbackSigned?.token,
              license_token: cleanData.license_token || cleanData.token || fallbackSigned?.token,
              expires_at: cleanData.expires_at || fallbackSigned?.expires_at
            },
            {},
            req
          );
        }
        crmRejectReason = cleanData;
      }
    } catch {}

    // 1b. If activateDevice did not match (e.g. full license key without email), also check crm.verifyKey
    if (pathname !== '/v1/license/refresh') {
      try {
        const vData = await crm.verifyKey(code, effectiveEmail || undefined);
        if (vData && vData.valid) {
          const syncedAcc = syncLocalCacheFromCrm(vData, effectiveEmail || vData.email || '', code) || preMatchedLocalAcc;
          let devReg = null;
          if (syncedAcc && (body.device_id || body.device_name)) {
            devReg = registerOrUpdateAccountDevice(syncedAcc, {
              deviceId: body.device_id,
              deviceName: body.device_name || 'SWEEPR VPN Device',
              os: body.os || 'windows',
              method: 'license_key'
            });
            if (!devReg.ok && devReg.error === 'device_limit_reached') {
              return sendJson(res, 409, { ok: false, valid: false, ...devReg }, {}, req);
            }
          }
          const signed = syncedAcc ? signFallbackEd25519LicenseToken(syncedAcc, devReg?.device?.id || body.device_id || 'vpn_desktop') : null;
          return sendJson(
            res,
            200,
            {
              ok: true,
              valid: true,
              account_id: vData.account_id || syncedAcc?.id,
              email: vData.email || syncedAcc?.email || effectiveEmail,
              licenseKey: vData.licenseKey || vData.license_key || syncedAcc?.licenseKey || code,
              activation_code: null,
              plan: vData.plan || syncedAcc?.plan || 'annual',
              entitlements: vData.entitlements || syncedAcc?.entitlements || {
                status: vData.status || 'active',
                plan: vData.plan || 'annual',
                addons: vData.addons || ['wifi_radar']
              },
              status: vData.status || 'active',
              device: devReg?.device || undefined,
              devices: Array.isArray(syncedAcc?.devices) ? syncedAcc.devices : [],
              devices_used: Array.isArray(syncedAcc?.devices) ? syncedAcc.devices.length : 1,
              device_count: Array.isArray(syncedAcc?.devices) ? syncedAcc.devices.length : 1,
              max_devices: getAccountDeviceLimit(syncedAcc),
              device_limit: getAccountDeviceLimit(syncedAcc),
              referral_code: syncedAcc?.referral_code || generateAccountReferralCode(syncedAcc?.id || vData.account_id || '', syncedAcc?.email || vData.email || effectiveEmail || ''),
              ...(signed ? { token: signed.token, license_token: signed.token, expires_at: signed.expires_at } : {})
            },
            {},
            req
          );
        }
      } catch {}
    }

    // 2. Check local in-memory cache (includes Founder account + Stripe/Resend-Key accounts)
    const localAcc =
      licenses.get(code) ||
      licenses.get(code.toUpperCase()) ||
      preMatchedLocalAcc ||
      (effectiveEmail ? accountsByEmail.get(effectiveEmail) : null);

    if (localAcc && !isRefreshEndpoint) {
      const codeMatches = isFullLicenseKey && safeCompareStrings(code.toUpperCase(), localAcc.licenseKey);
      const emailMatches = !clientProvidedEmail || localAcc.email.toLowerCase() === clientProvidedEmail || codeMatches;
      if (localAcc.status === 'active' && codeMatches && emailMatches) {
        if (lockoutTarget) clearAccountAuthFailures(lockoutTarget);
        let devReg = null;
        if (body.device_id || body.device_name) {
          devReg = registerOrUpdateAccountDevice(localAcc, {
            deviceId: body.device_id,
            deviceName: body.device_name || 'SWEEPR VPN Device',
            os: body.os || 'windows',
            method: 'license_key'
          });
          if (!devReg.ok && devReg.error === 'device_limit_reached') {
            return sendJson(res, 409, { ok: false, valid: false, ...devReg }, {}, req);
          }
        }
        const signed = signFallbackEd25519LicenseToken(localAcc, devReg?.device?.id || body.device_id || 'vpn_desktop');
        return sendJson(
          res,
          200,
          {
            ok: true,
            valid: true,
            account_id: localAcc.id,
            email: localAcc.email,
            licenseKey: localAcc.licenseKey,
            activation_code: null,
            plan: localAcc.plan,
            entitlements: localAcc.entitlements,
            status: localAcc.status,
            device: devReg?.device || undefined,
            devices: Array.isArray(localAcc.devices) ? localAcc.devices : [],
            devices_used: Array.isArray(localAcc.devices) ? localAcc.devices.length : 1,
            device_count: Array.isArray(localAcc.devices) ? localAcc.devices.length : 1,
            max_devices: getAccountDeviceLimit(localAcc),
            device_limit: getAccountDeviceLimit(localAcc),
            referral_code: localAcc.referral_code || generateAccountReferralCode(localAcc.id, localAcc.email),
            ...(signed ? { token: signed.token, license_token: signed.token, expires_at: signed.expires_at } : {})
          },
          {},
          req
        );
      }
    }

    if (lockoutTarget) recordAccountAuthFailure(lockoutTarget);
    return sendJson(
      res,
      401,
      {
        ok: false,
        valid: false,
        error: crmRejectReason?.error || 'invalid_activation_code',
        message: crmRejectReason?.message || 'No active paid subscription found for that license key.'
      },
      {},
      req
    );
  }

  // ==========================================================================
  // QR-Code Account & Device Linking (Flow A: Portal/Desktop -> Phone, Flow B: Phone -> Unactivated Desktop)
  // ==========================================================================
  if (pathname === '/api/vpn/pair/create' && req.method === 'POST') {
    if (!checkRateLimit(req, 'vpn_pair_create', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded', message: 'Too many requests. Please wait a minute.' }, {}, req);
    }
    if (req.headers.cookie && !isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { ok: false, error: 'forbidden_cross_site' }, {}, req);
    }
    pruneExpiredPairingEntries();
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);

    let acc = null;
    const sess = verifySessionCookie(req);
    if (sess) {
      acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    }
    if (!acc) {
      const bearerKey = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
      const rawKey = String(body?.key || body?.code || body?.license_key || body?.activation_code || bearerKey || '').trim();
      const normEmail = body?.email ? String(body.email).trim().toLowerCase() : '';
      if (rawKey) {
        const cleanKey = rawKey.replace(/\s+/g, '').toUpperCase();
        if (HIGH_ENTROPY_LICENSE_KEY_RE.test(cleanKey)) {
          const resolved = await resolveVpnLicence(cleanKey, normEmail, body?.device_id);
          const candidate = licenses.get(cleanKey) || (normEmail ? accountsByEmail.get(normEmail) : null);
          const keyMatches = Boolean(candidate && safeCompareStrings(cleanKey, String(candidate.licenseKey || '').toUpperCase()));
          const emailMatches = !normEmail || (candidate?.email?.toLowerCase() === normEmail);
          acc = resolved?.account || (keyMatches && emailMatches ? candidate : null) || null;
        }
      }
    }

    if (!acc || acc.status !== 'active') {
      return sendJson(res, 401, { ok: false, error: 'unauthorized', message: 'Please enter a valid SWEEPR VPN license key or log in to your Customer Portal to generate a pairing QR code.' }, {}, req);
    }
    if (!Array.isArray(acc.devices)) acc.devices = [];
    const accMaxDevices = getAccountDeviceLimit(acc);
    if (acc.devices.length >= accMaxDevices) {
      return sendJson(
        res,
        409,
        {
          ok: false,
          error: 'device_limit_reached',
          message: `All ${accMaxDevices} device slots are currently in use. Please remove an existing device first to link a new one.`,
          devices: acc.devices,
          devices_used: acc.devices.length,
          device_count: acc.devices.length,
          max_devices: accMaxDevices,
          device_limit: accMaxDevices
        },
        {},
        req
      );
    }

    const token = `ptk_${crypto.randomBytes(18).toString('base64url')}`;
    const expiresAt = Date.now() + PAIRING_TOKEN_TTL_MS;
    const baseOrigin = PUBLIC_URL.includes('localhost') && req.headers.host
      ? `${req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http'}://${req.headers.host}`
      : PUBLIC_URL;
    const pairUrl = `${baseOrigin}/pair?t=${encodeURIComponent(token)}`;
    const qrSvg = renderWireGuardQrSvg(pairUrl);

    setBoundedMap(pairingTokens, token, {
      token,
      accountId: acc.id,
      email: acc.email,
      source: String(body?.source || (sess ? 'portal' : 'desktop')),
      createdAt: Date.now(),
      expiresAt,
      used: false,
      redeemedDevice: null
    });

    return sendJson(
      res,
      200,
      {
        ok: true,
        token,
        pair_token: token,
        pair_url: pairUrl,
        qr_svg: qrSvg,
        expires_in: Math.round(PAIRING_TOKEN_TTL_MS / 1000),
        expires_at: expiresAt,
        devices: acc.devices,
        devices_used: acc.devices.length,
        device_count: acc.devices.length,
        max_devices: accMaxDevices,
        device_limit: accMaxDevices
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  if (pathname === '/api/vpn/pair/check' && req.method === 'GET') {
    pruneExpiredPairingEntries();
    const token = String(urlObj.searchParams.get('t') || urlObj.searchParams.get('token') || '').trim();
    const entry = token ? pairingTokens.get(token) : null;
    if (!entry) {
      return sendJson(res, 200, { ok: true, status: 'expired' }, { 'Cache-Control': 'no-store' }, req);
    }
    const acc = accountsById.get(entry.accountId) || accountsByEmail.get(entry.email);
    const checkMaxDevices = getAccountDeviceLimit(acc);
    if (entry.used && entry.redeemedDevice) {
      return sendJson(
        res,
        200,
        {
          ok: true,
          status: 'redeemed',
          device: entry.redeemedDevice,
          linked_device: entry.redeemedDevice,
          devices: Array.isArray(acc?.devices) ? acc.devices : [],
          devices_used: Array.isArray(acc?.devices) ? acc.devices.length : 1,
          device_count: Array.isArray(acc?.devices) ? acc.devices.length : 1,
          max_devices: checkMaxDevices,
          device_limit: checkMaxDevices
        },
        { 'Cache-Control': 'no-store' },
        req
      );
    }
    if (Date.now() > entry.expiresAt) {
      return sendJson(res, 200, { ok: true, status: 'expired' }, { 'Cache-Control': 'no-store' }, req);
    }
    return sendJson(
      res,
      200,
      {
        ok: true,
        status: 'pending',
        expires_in: Math.max(0, Math.ceil((entry.expiresAt - Date.now()) / 1000)),
        devices_used: Array.isArray(acc?.devices) ? acc.devices.length : 0,
        device_count: Array.isArray(acc?.devices) ? acc.devices.length : 0,
        max_devices: checkMaxDevices,
        device_limit: checkMaxDevices
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  if (pathname === '/api/vpn/pair/redeem' && req.method === 'POST') {
    if (!checkRateLimit(req, 'vpn_pair_redeem', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded', message: 'Too many attempts. Please wait a minute.' }, {}, req);
    }
    pruneExpiredPairingEntries();
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const token = String(body?.pair_token || body?.token || body?.t || '').trim();
    const entry = token ? pairingTokens.get(token) : null;
    if (!entry || entry.used || Date.now() > entry.expiresAt) {
      return sendJson(
        res,
        401,
        {
          ok: false,
          valid: false,
          error: 'invalid_or_expired_pair_token',
          message: 'This QR code has expired or has already been used. Please generate a fresh QR code.'
        },
        {},
        req
      );
    }

    const acc = accountsById.get(entry.accountId) || accountsByEmail.get(entry.email);
    if (!acc || acc.status !== 'active') {
      return sendJson(res, 403, { ok: false, valid: false, error: 'subscription_inactive', message: 'Subscription is no longer active.' }, {}, req);
    }

    const reg = registerOrUpdateAccountDevice(acc, {
      deviceId: body?.device_id,
      deviceName: body?.device_name,
      os: body?.os || 'ios',
      method: entry.source === 'desktop' ? 'qr_desktop' : 'qr_portal'
    });
    if (!reg.ok) {
      return sendJson(res, 409, { ok: false, valid: false, ...reg }, {}, req);
    }

    entry.used = true;
    entry.redeemedDevice = reg.device;
    const signed = signFallbackEd25519LicenseToken(acc, reg.device.id);

    return sendJson(
      res,
      200,
      {
        ok: true,
        valid: true,
        account_id: acc.id,
        email: acc.email,
        licenseKey: acc.licenseKey,
        license_key: acc.licenseKey,
        activation_code: acc.activation_code,
        plan: acc.plan,
        entitlements: acc.entitlements,
        status: acc.status,
        device: reg.device,
        devices: acc.devices,
        devices_used: acc.devices.length,
        device_count: acc.devices.length,
        max_devices: getAccountDeviceLimit(acc),
        device_limit: getAccountDeviceLimit(acc),
        referral_code: acc.referral_code || generateAccountReferralCode(acc.id, acc.email),
        ...(signed ? { token: signed.token, license_token: signed.token, expires_at: signed.expires_at } : {})
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  // Flow B: Unactivated Desktop/TV App creates a Reverse-QR challenge to be scanned by Phone
  if (pathname === '/api/vpn/pair/challenge' && req.method === 'POST') {
    if (!checkRateLimit(req, 'vpn_pair_challenge', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    pruneExpiredPairingEntries();
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);

    const challengeId = `chk_${crypto.randomBytes(16).toString('base64url')}`;
    const pollSecret = `psec_${crypto.randomBytes(24).toString('base64url')}`;
    const deviceId = String(body?.device_id || `dev_vpn_${crypto.randomBytes(6).toString('hex')}`).trim().slice(0, 64);
    const os = String(body?.os || 'windows').trim().toLowerCase().slice(0, 24);
    const deviceName = String(body?.device_name || 'SWEEPR VPN Desktop').trim().slice(0, 60);
    const expiresAt = Date.now() + PAIRING_TOKEN_TTL_MS;

    const baseOrigin = PUBLIC_URL.includes('localhost') && req.headers.host
      ? `${req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http'}://${req.headers.host}`
      : PUBLIC_URL;
    const pairUrl = `${baseOrigin}/pair?c=${encodeURIComponent(challengeId)}`;
    const qrSvg = renderWireGuardQrSvg(pairUrl);

    setBoundedMap(pairingChallenges, challengeId, {
      challengeId,
      pollSecret,
      deviceId,
      deviceName,
      os,
      status: 'pending',
      createdAt: Date.now(),
      expiresAt,
      approvedPayload: null
    });

    return sendJson(
      res,
      200,
      {
        ok: true,
        challenge_id: challengeId,
        poll_secret: pollSecret,
        pair_url: pairUrl,
        qr_svg: qrSvg,
        expires_in: Math.round(PAIRING_TOKEN_TTL_MS / 1000),
        expires_at: expiresAt
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  if (pathname === '/api/vpn/pair/status' && req.method === 'GET') {
    pruneExpiredPairingEntries();
    const challengeId = String(urlObj.searchParams.get('c') || urlObj.searchParams.get('challenge_id') || '').trim();
    const pollSecret = String(urlObj.searchParams.get('s') || urlObj.searchParams.get('poll_secret') || '').trim();
    const ch = challengeId ? pairingChallenges.get(challengeId) : null;
    if (!ch) {
      return sendJson(res, 404, { ok: false, status: 'expired', error: 'challenge_not_found_or_expired' }, { 'Cache-Control': 'no-store' }, req);
    }
    if (!pollSecret || !safeCompareStrings(pollSecret, ch.pollSecret)) {
      return sendJson(res, 401, { ok: false, error: 'invalid_poll_secret' }, { 'Cache-Control': 'no-store' }, req);
    }
    if (ch.status === 'approved' && ch.approvedPayload) {
      const payload = ch.approvedPayload;
      ch.approvedPayload = null;
      pairingChallenges.delete(challengeId);
      return sendJson(res, 200, { ok: true, ...payload, status: 'approved' }, { 'Cache-Control': 'no-store' }, req);
    }
    if (Date.now() > ch.expiresAt) {
      pairingChallenges.delete(challengeId);
      return sendJson(res, 200, { ok: true, status: 'expired' }, { 'Cache-Control': 'no-store' }, req);
    }
    return sendJson(
      res,
      200,
      {
        ok: true,
        status: 'pending',
        expires_in: Math.max(0, Math.ceil((ch.expiresAt - Date.now()) / 1000))
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  if (pathname === '/api/vpn/pair/approve' && req.method === 'POST') {
    if (!checkRateLimit(req, 'vpn_pair_approve', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded', message: 'Too many attempts. Please wait a minute.' }, {}, req);
    }
    if (req.headers.cookie && !isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { ok: false, error: 'forbidden_cross_site' }, {}, req);
    }
    pruneExpiredPairingEntries();
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);

    const challengeId = String(body?.challenge_id || body?.c || '').trim();
    const ch = challengeId ? pairingChallenges.get(challengeId) : null;
    if (!ch || ch.status !== 'pending' || Date.now() > ch.expiresAt) {
      return sendJson(res, 400, { ok: false, error: 'challenge_expired', message: 'This desktop QR code has expired. Click "Refresh QR" on your desktop app.' }, {}, req);
    }

    let acc = null;
    const sess = verifySessionCookie(req);
    if (sess) {
      acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    }
    if (!acc) {
      const bearerKey = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
      const rawKey = String(body?.key || body?.code || body?.license_key || body?.activation_code || bearerKey || '').trim();
      const normEmail = body?.email ? String(body.email).trim().toLowerCase() : '';
      if (rawKey) {
        const cleanKey = rawKey.replace(/\s+/g, '').toUpperCase();
        if (HIGH_ENTROPY_LICENSE_KEY_RE.test(cleanKey)) {
          const resolved = await resolveVpnLicence(cleanKey, normEmail, body?.device_id);
          const candidate = licenses.get(cleanKey) || (normEmail ? accountsByEmail.get(normEmail) : null);
          const keyMatches = Boolean(candidate && safeCompareStrings(cleanKey, String(candidate.licenseKey || '').toUpperCase()));
          const emailMatches = !normEmail || (candidate?.email?.toLowerCase() === normEmail);
          acc = resolved?.account || (keyMatches && emailMatches ? candidate : null) || null;
        }
      }
    }

    if (!acc || acc.status !== 'active') {
      return sendJson(
        res,
        401,
        {
          ok: false,
          error: 'auth_required',
          message: 'Please enter your SWEEPR VPN license key (or log into your Customer Portal) to approve this device.'
        },
        {},
        req
      );
    }

    const reg = registerOrUpdateAccountDevice(acc, {
      deviceId: ch.deviceId,
      deviceName: ch.deviceName,
      os: ch.os,
      method: 'qr_desktop'
    });
    if (!reg.ok) {
      return sendJson(res, 409, { ok: false, ...reg }, {}, req);
    }

    const signed = signFallbackEd25519LicenseToken(acc, reg.device.id);
    ch.status = 'approved';
    ch.approvedPayload = {
      valid: true,
      account_id: acc.id,
      email: acc.email,
      licenseKey: acc.licenseKey,
      license_key: acc.licenseKey,
      activation_code: acc.activation_code,
      plan: acc.plan,
      entitlements: acc.entitlements,
      subscription_status: acc.status,
      device: reg.device,
      devices: acc.devices,
      devices_used: acc.devices.length,
      device_count: acc.devices.length,
      max_devices: getAccountDeviceLimit(acc),
      device_limit: getAccountDeviceLimit(acc),
      referral_code: acc.referral_code || generateAccountReferralCode(acc.id, acc.email),
      ...(signed ? { token: signed.token, license_token: signed.token, expires_at: signed.expires_at } : {})
    };

    return sendJson(
      res,
      200,
      {
        ok: true,
        approved: true,
        status: 'approved',
        device: reg.device,
        devices: acc.devices,
        devices_used: acc.devices.length,
        device_count: acc.devices.length,
        max_devices: getAccountDeviceLimit(acc),
        device_limit: getAccountDeviceLimit(acc)
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  // Self-Service Device Unlinking & Targeted WireGuard Peer Revocation
  if ((pathname === '/api/portal/revoke-device' || pathname === '/api/vpn/devices/revoke') && req.method === 'POST') {
    if (!checkRateLimit(req, 'revoke_device', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    if (req.headers.cookie && !isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { ok: false, error: 'forbidden_cross_site' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);

    let acc = null;
    const sess = verifySessionCookie(req);
    if (sess) {
      acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    }
    if (!acc) {
      const bearerKey = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
      const rawKey = String(body?.key || body?.code || body?.license_key || body?.activation_code || bearerKey || '').trim();
      const normEmail = body?.email ? String(body.email).trim().toLowerCase() : '';
      if (rawKey) {
        const cleanKey = rawKey.replace(/\s+/g, '').toUpperCase();
        if (HIGH_ENTROPY_LICENSE_KEY_RE.test(cleanKey)) {
          const resolved = await resolveVpnLicence(cleanKey, normEmail, body?.device_id);
          const candidate = licenses.get(cleanKey) || (normEmail ? accountsByEmail.get(normEmail) : null);
          const keyMatches = Boolean(candidate && safeCompareStrings(cleanKey, String(candidate.licenseKey || '').toUpperCase()));
          const emailMatches = !normEmail || (candidate?.email?.toLowerCase() === normEmail);
          acc = resolved?.account || (keyMatches && emailMatches ? candidate : null) || null;
        }
      }
    }
    if (!acc) {
      return sendJson(res, 401, { ok: false, error: 'unauthorized', message: 'Please sign in to manage linked devices.' }, {}, req);
    }
    if (!Array.isArray(acc.devices)) acc.devices = [];

    const targetDeviceId = String(body?.device_id || '').trim();
    if (!targetDeviceId) {
      return sendJson(res, 400, { ok: false, error: 'missing_device_id' }, {}, req);
    }

    const idx = acc.devices.findIndex((d) => d && d.id === targetDeviceId);
    const revokeMaxDevices = getAccountDeviceLimit(acc);
    if (idx === -1) {
      return sendJson(res, 404, { ok: false, error: 'device_not_found', devices: acc.devices, devices_used: acc.devices.length, device_count: acc.devices.length, max_devices: revokeMaxDevices, device_limit: revokeMaxDevices }, {}, req);
    }

    const [removed] = acc.devices.splice(idx, 1);
    if (!acc.revokedDeviceIds || !(acc.revokedDeviceIds instanceof Set)) {
      acc.revokedDeviceIds = new Set();
    }
    acc.revokedDeviceIds.add(targetDeviceId);

    if (removed && removed.wg_licence_hash) {
      revokeLicenceOnAllNodes(removed.wg_licence_hash).catch(() => {});
    }
    scheduleSaveRuntimeStateToDisk();

    return sendJson(
      res,
      200,
      {
        ok: true,
        revoked_device_id: targetDeviceId,
        revoked_device_name: removed?.name || targetDeviceId,
        devices: acc.devices,
        devices_used: acc.devices.length,
        device_count: acc.devices.length,
        max_devices: revokeMaxDevices,
        device_limit: revokeMaxDevices
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  // Mobile-First Universal QR Pairing Landing Page (/pair?t=... or /pair?c=...)
  if (pathname === '/pair' && req.method === 'GET') {
    pruneExpiredPairingEntries();
    const t = String(urlObj.searchParams.get('t') || '').trim();
    const c = String(urlObj.searchParams.get('c') || '').trim();
    const sess = verifySessionCookie(req);
    const sessAcc = sess ? (accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null)) : null;
    const ch = c ? pairingChallenges.get(c) : null;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Link Device | SWEEPR VPN</title>
  <meta name="robots" content="noindex, nofollow">
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#f8fafc;color:#0f172a;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}
    .card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 16px 40px -12px rgba(15,23,42,.08);max-width:440px;width:100%;padding:28px 24px;display:flex;flex-direction:column;gap:16px}
    .badge{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:999px;font-size:12px;font-weight:800;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;align-self:flex-start}
    h1{font-size:21px;font-weight:900;letter-spacing:-.02em}
    p{font-size:14px;color:#475569;line-height:1.5}
    .box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px}
    .input{width:100%;min-height:48px;padding:11px 14px;border:1px solid #cbd5e1;border-radius:12px;font-size:14px;font-family:monospace;font-weight:700}
    .btn{width:100%;min-height:48px;padding:13px 16px;border-radius:12px;border:none;font-size:14px;font-weight:800;cursor:pointer;text-align:center;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px}
    .btn-go{background:linear-gradient(135deg,#047857,#065f46);color:#fff;box-shadow:0 6px 18px -4px rgba(4,120,87,.4)}
    .btn-soft{background:#f1f5f9;color:#0f172a;border:1px solid #e2e8f0}
    .err{color:#dc2626;font-size:13px;font-weight:700;display:none}
    .ok{color:#059669;font-size:13.5px;font-weight:800}
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">🔒 SWEEPR VPN Device Pairing</div>
    <div id="pairBody">
      ${t ? `
        <h1>Link This Device</h1>
        <p style="margin-top:6px">Confirm linking this device using your one-time QR pairing code (up to ${sessAcc ? getAccountDeviceLimit(sessAcc) : MAX_DEVICES_PER_ACCOUNT} devices — desktop or mobile).</p>
        <div id="pairErr" class="err" style="margin-top:10px"></div>
        <button type="button" class="btn btn-go" style="margin-top:14px;min-height:48px" id="redeemBtn" onclick="redeemFlowA()">Link This Device Now</button>
      ` : c ? `
        <h1>Approve Desktop Device</h1>
        <p style="margin-top:6px">Confirm linking <strong>${escapeHtml(ch ? ch.deviceName : 'SWEEPR VPN Desktop')}</strong> to your SWEEPR VPN Pro subscription.</p>
        ${sessAcc ? `<div class="box" style="margin-top:12px"><div style="font-size:12px;color:#64748b;font-weight:700">SIGNED IN AS</div><div style="font-size:14px;font-weight:800">${escapeHtml(sessAcc.email)} (${(sessAcc.devices || []).length} / ${getAccountDeviceLimit(sessAcc)} devices used)</div></div>` : `
        <div class="box" style="margin-top:12px">
          <label style="font-size:12px;font-weight:800;color:#475569">Your License Key</label>
          <input id="approveKey" class="input" placeholder="SWEEPR-VPN-XXXX-XXXX-XXXX" />
          <input id="approveEmail" class="input" type="email" placeholder="Account email (optional)" style="font-family:sans-serif;font-weight:600" />
        </div>`}
        <div id="pairErr" class="err" style="margin-top:10px"></div>
        <button class="btn btn-go" style="margin-top:14px;min-height:48px" id="approveBtn" onclick="approveDesktop()">Approve &amp; Unlock Desktop</button>
      ` : `
        <h1>Invalid Pairing Link</h1>
        <p style="margin-top:6px">Please scan a fresh QR code from your SWEEPR VPN Customer Portal or Desktop App.</p>
      `}
    </div>
    <p style="font-size:12px;color:#64748b;text-align:center;margin-top:8px">SWEEPR VPN (UK Sole Trader)</p>
  </div>
  <script>
    const token = ${JSON.stringify(t)};
    const challengeId = ${JSON.stringify(c)};
    const hasSession = ${JSON.stringify(Boolean(sessAcc))};
    function escHtml(s) {
      return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }
    function detectOs() {
      const ua = navigator.userAgent || '';
      if (/iPhone|iPad|iPod/i.test(ua)) return { os: 'ios', name: 'iPhone / iPad' };
      if (/Android/i.test(ua)) return { os: 'android', name: 'Android Phone' };
      if (/Mac/i.test(ua)) return { os: 'macos', name: 'Mac' };
      if (/Linux/i.test(ua)) return { os: 'linux', name: 'Linux PC' };
      return { os: 'windows', name: 'Windows PC' };
    }
    function getOrCreateDeviceId() {
      try {
        let id = localStorage.getItem('sweepr_vpn_device_id');
        if (!id) {
          const bytes = new Uint8Array(6);
          window.crypto.getRandomValues(bytes);
          const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
          id = 'dev_vpn_' + hex;
          localStorage.setItem('sweepr_vpn_device_id', id);
        }
        return id;
      } catch (e) {
        return 'dev_vpn_' + Date.now().toString(16);
      }
    }
    async function redeemFlowA() {
      const btn = document.getElementById('redeemBtn');
      const err = document.getElementById('pairErr');
      if (err) err.style.display = 'none';
      if (btn) { btn.disabled = true; btn.textContent = 'Linking Device…'; }
      const info = detectOs();
      const devId = getOrCreateDeviceId();
      try {
        const r = await fetch('/api/vpn/pair/redeem', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, device_id: devId, device_name: info.name, os: info.os })
        });
        const d = await r.json();
        if (!r.ok || !d.ok) {
          document.getElementById('pairBody').innerHTML = '<h1>Could Not Link Device</h1><p style="margin-top:8px;color:#dc2626;font-weight:700">' + escHtml(d.message || 'This QR code has expired.') + '</p><a href="/dashboard" class="btn btn-soft" style="margin-top:14px">Open Customer Portal</a>';
          return;
        }
        try {
          if (d.email) localStorage.setItem('sweepr_vpn_email', d.email);
          if (d.licenseKey) {
            localStorage.setItem('sweepr_vpn_code', d.licenseKey);
            localStorage.setItem('sweepr_vpn_license_key', d.licenseKey);
          }
        } catch (e) {}
        if (info.os === 'ios') {
          document.getElementById('pairBody').innerHTML =
            '<h1>✓ Device Linked to Your Account!</h1>' +
            '<p style="margin-top:6px">This ' + escHtml(info.name) + ' is now linked to <strong>' + escHtml(d.email || 'your account') + '</strong> (Slot ' + Number(d.devices_used || 1) + ' of ' + Number(d.max_devices || 3) + '). Our native iOS App Store app is pre-launch, so use our Safari Web App + Encrypted DNS profile or import a WireGuard .conf in the WireGuard iOS app.</p>' +
            '<div class="box" style="margin-top:12px"><div style="font-size:11px;font-weight:800;color:#64748b">ACTIVE LICENSE KEY</div><div style="font-family:monospace;font-weight:800;font-size:14px">' + escHtml(d.licenseKey || '') + '</div></div>' +
            '<a href="/download/SWEEPRVPN.mobileconfig" class="btn btn-go" style="margin-top:14px">Install iOS Safari DNS Profile (.mobileconfig)</a>' +
            '<a href="/dashboard" class="btn btn-soft" style="margin-top:8px">Generate WireGuard .conf QR in Portal</a>';
        } else {
          const deepLink = 'sweeprvpn://activate?key=' + encodeURIComponent(d.licenseKey || '') + '&device_id=' + encodeURIComponent(devId);
          document.getElementById('pairBody').innerHTML =
            '<h1>✓ Account Activated on This Device!</h1>' +
            '<p style="margin-top:6px">This ' + escHtml(info.name) + ' is now linked to <strong>' + escHtml(d.email || 'your account') + '</strong> (Slot ' + Number(d.devices_used || 1) + ' of ' + Number(d.max_devices || 3) + ').</p>' +
            '<div class="box" style="margin-top:12px"><div style="font-size:11px;font-weight:800;color:#64748b">ACTIVE LICENSE KEY</div><div style="font-family:monospace;font-weight:800;font-size:14px">' + escHtml(d.licenseKey || '') + '</div></div>' +
            '<a href="' + escHtml(deepLink) + '" class="btn btn-go" style="margin-top:14px">Open in SWEEPR VPN App</a>' +
            '<a href="/download" class="btn btn-soft" style="margin-top:8px">Download SWEEPR VPN App</a>';
        }
      } catch (e) {
        if (err) { err.textContent = 'Connection error. Please try again.'; err.style.display = 'block'; }
        if (btn) { btn.disabled = false; btn.textContent = 'Link This Device Now'; }
      }
    }
    async function approveDesktop() {
      const btn = document.getElementById('approveBtn');
      const err = document.getElementById('pairErr');
      err.style.display = 'none';
      let key = '';
      let email = '';
      if (!hasSession) {
        key = (document.getElementById('approveKey')?.value || localStorage.getItem('sweepr_vpn_license_key') || localStorage.getItem('sweepr_vpn_code') || '').trim();
        email = (document.getElementById('approveEmail')?.value || localStorage.getItem('sweepr_vpn_email') || '').trim();
      }
      btn.disabled = true;
      btn.textContent = 'Approving…';
      try {
        const r = await fetch('/api/vpn/pair/approve', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ challenge_id: challengeId, key, email })
        });
        const d = await r.json();
        if (!r.ok || !d.ok) {
          err.textContent = d.message || 'Could not approve device.';
          err.style.display = 'block';
          btn.disabled = false;
          btn.textContent = 'Approve & Unlock Desktop';
          return;
        }
        document.getElementById('pairBody').innerHTML =
          '<h1>✓ Desktop Unlocked!</h1>' +
          '<p style="margin-top:6px">Your desktop app is now linked and unlocked (Slot ' + d.devices_used + ' of ' + d.max_devices + '). You can close this tab.</p>';
      } catch (e) {
        err.textContent = 'Network error. Please try again.';
        err.style.display = 'block';
        btn.disabled = false;
        btn.textContent = 'Approve & Unlock Desktop';
      }
    }
    if (!token && challengeId && !hasSession) {
      try {
        const savedKey = localStorage.getItem('sweepr_vpn_license_key') || localStorage.getItem('sweepr_vpn_code') || '';
        const savedEmail = localStorage.getItem('sweepr_vpn_email') || '';
        if (savedKey && document.getElementById('approveKey')) document.getElementById('approveKey').value = savedKey;
        if (savedEmail && document.getElementById('approveEmail')) document.getElementById('approveEmail').value = savedEmail;
      } catch (e) {}
    }
  </script>
</body>
</html>`;
    return sendHtml(res, 200, html, { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  }

  // VPN Key Verification (Authoritatively backed by centralized sweepr_crm first)
  if ((pathname === '/api/vpn/verify-key' || pathname === '/api/license-verify') && (req.method === 'GET' || req.method === 'POST')) {
    if (!checkRateLimit(req, 'verify_key', 20, 60000)) {
      return sendJson(res, 429, { valid: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = req.method === 'POST' ? await readJsonBody(req) : {};
    if (body && body.__tooLarge) return sendJson(res, 413, { valid: false, error: 'payload_too_large' }, {}, req);
    const rawKey = String(body.key || urlObj.searchParams.get('key') || '').trim().slice(0, 256);
    const key = rawKey.replace(/\s+/g, '').toUpperCase();
    const clientProvidedEmail = normalizeEmail(body.email || urlObj.searchParams.get('email') || '');
    const lockoutTarget = clientProvidedEmail || key;
    if (lockoutTarget && isAccountAuthLockedOut(lockoutTarget)) {
      return sendJson(res, 429, { valid: false, error: 'account_locked_out' }, {}, req);
    }
    const localRecord = licenses.get(key) || licenses.get(key.toUpperCase());
    const effectiveEmail = clientProvidedEmail || (localRecord && localRecord.status === 'active' ? localRecord.email : '');
    const isServiceCall = hasValidCrmServiceKey(req);
    if (!key || !HIGH_ENTROPY_LICENSE_KEY_RE.test(key)) {
      return sendJson(res, 400, { valid: false, error: 'invalid_key', message: 'Please enter your full SWEEPR-VPN-XXXX-XXXX-XXXX license key.' }, {}, req);
    }

    try {
      const data = await crm.verifyKey(key, effectiveEmail);
      if (data && data._httpStatus && data._httpStatus < 500 && data.valid) {
        if (lockoutTarget) clearAccountAuthFailures(lockoutTarget);
        syncLocalCacheFromCrm(data, effectiveEmail || data.email || '', key);
        const { _httpStatus, ...cleanData } = data;
        delete cleanData.activation_code;
        if (!isServiceCall) {
          delete cleanData.account_id;
          if (cleanData.email) cleanData.email = maskEmailAddress(cleanData.email);
        }
        return sendJson(res, 200, cleanData, {}, req);
      }
    } catch {}

    const codeConstantTimeMatch = localRecord && safeCompareStrings(key, localRecord.licenseKey);
    const emailMatches = !clientProvidedEmail || localRecord?.email?.toLowerCase() === clientProvidedEmail;
    if (localRecord && localRecord.status === 'active' && codeConstantTimeMatch && emailMatches) {
      if (lockoutTarget) clearAccountAuthFailures(lockoutTarget);
      return sendJson(
        res,
        200,
        {
          valid: true,
          ok: true,
          ...(isServiceCall ? { account_id: localRecord.id } : {}),
          email: maskEmailAddress(localRecord.email),
          licenseKey: localRecord.licenseKey,
          plan: localRecord.plan,
          wifiRadarAddon: Boolean(localRecord.wifiRadarAddon),
          entitlements: localRecord.entitlements,
          status: localRecord.status
        },
        {},
        req
      );
    }
    if (lockoutTarget) recordAccountAuthFailure(lockoutTarget);
    return sendJson(res, 404, { valid: false, error: 'key_not_found' }, {}, req);
  }

  // Service-authenticated VPN Peer Revocation & Key Rotation Endpoint (called by sweepr_crm on refund/cancellation/device revocation/key reset)
  if (pathname === '/api/vpn/revoke' && req.method === 'POST') {
    if (!hasValidCrmServiceKey(req)) {
      return sendJson(res, 401, { ok: false, error: 'unauthorized' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const email = String(body?.email || '').trim().toLowerCase();
    const accountId = String(body?.account_id || '').trim();
    const activationCode = String(body?.activation_code || '').trim();
    const licenseKey = String(body?.license_key || body?.licenseKey || '').trim();
    const newActivationCode = String(body?.new_activation_code || '').trim();
    const newLicenseKey = String(body?.new_license_key || '').trim().toUpperCase();
    const isKeyRotation = Boolean(body?.action === 'key_reset' || newActivationCode || newLicenseKey);

    let localAcc =
      (accountId ? accountsById.get(accountId) : null) ||
      (email ? accountsByEmail.get(email) : null) ||
      (activationCode ? licenses.get(activationCode) : null) ||
      (licenseKey ? licenses.get(licenseKey.toUpperCase()) : null);

    const oldCodeToEvict = activationCode || localAcc?.activation_code || '';
    const oldKeyToEvict = licenseKey || localAcc?.licenseKey || '';
    if (oldCodeToEvict) licenses.delete(oldCodeToEvict);
    if (oldKeyToEvict) {
      licenses.delete(oldKeyToEvict);
      licenses.delete(oldKeyToEvict.toUpperCase());
    }

    if (isKeyRotation) {
      if (!localAcc && email) {
        localAcc = upsertLocalAccount({
          email,
          plan: body?.plan || 'annual',
          status: body?.status || 'active'
        });
      }
      if (localAcc) {
        if (accountId && localAcc.id !== accountId) {
          accountsById.delete(localAcc.id);
          localAcc.id = accountId;
          localAcc.account_id = accountId;
          accountsById.set(accountId, localAcc);
        }
        if (localAcc.activation_code) {
          licenses.delete(localAcc.activation_code);
          localAcc.activation_code = null;
        }
        if (newLicenseKey) {
          licenses.delete(localAcc.licenseKey);
          localAcc.licenseKey = newLicenseKey;
        }
        if (body?.status) {
          localAcc.status = String(body.status);
        }
        if (localAcc.status === 'active' || localAcc.status === 'trialing') {
          licenses.set(localAcc.licenseKey, localAcc);
        }
        scheduleSaveRuntimeStateToDisk();
      }
    } else if (localAcc) {
      localAcc.status = 'canceled';
      licenses.delete(localAcc.activation_code);
      licenses.delete(localAcc.licenseKey);
      scheduleSaveRuntimeStateToDisk();
    }

    const result = await revokeLicenceOnAllNodes({
      id: isKeyRotation ? undefined : (accountId || localAcc?.id),
      activation_code: oldCodeToEvict,
      licenseKey: oldKeyToEvict,
      keys: Array.isArray(body?.keys) ? body.keys : []
    });
    return sendJson(
      res,
      200,
      {
        ok: true,
        rotated: isKeyRotation,
        ...(isKeyRotation && localAcc
          ? { activation_code: null, license_key: localAcc.licenseKey }
          : {}),
        ...result
      },
      {},
      req
    );
  }

  // VPN Customer Support Ticket Submission
  if ((pathname === '/api/vpn/support' || pathname === '/api/support-ticket') && req.method === 'POST') {
    if (req.headers.cookie && !isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { ok: false, error: 'forbidden_cross_site' }, {}, req);
    }
    if (!checkRateLimit(req, 'support_ticket', 5, 60000)) {
      return sendJson(res, 429, { error: 'Too many support requests. Please wait a minute and try again.' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { error: 'payload_too_large' }, {}, req);
    const email = normalizeEmail(body?.email || '');
    const message = String(body?.message || '').trim().slice(0, 4000);
    const subject = String(body?.subject || '').trim().slice(0, 200) || 'SWEEPR VPN Support Request';
    const os = String(body?.os || body?.platform || 'desktop').trim().slice(0, 32);
    if (!isValidEmail(email) || !message) {
      return sendJson(res, 400, { ok: false, error: 'Please provide a valid email address and message.' }, {}, req);
    }
    const payload = {
      project_id: 'vpn',
      email,
      name: typeof body?.name === 'string' ? body.name.trim().slice(0, 100) : undefined,
      subject,
      message,
      category: typeof body?.category === 'string' ? body.category.trim().slice(0, 48) : 'general',
      priority: typeof body?.priority === 'string' ? body.priority.trim().slice(0, 24) : 'normal',
      os,
      appVersion: String(body?.appVersion || body?.app_version || '2.5.0').slice(0, 32),
      deviceId: typeof (body?.deviceId || body?.device_id) === 'string' ? String(body?.deviceId || body?.device_id).slice(0, 64) : undefined,
      diagnostics: body?.diagnostics && typeof body.diagnostics === 'object' ? body.diagnostics : undefined
    };
    try {
      const data = await crm.createSupportTicket(payload);
      if (data && data.ok && data.ticket_id) {
        return sendJson(res, 200, data, {}, req);
      }
      await sendSupportTicketOwnerEmail({ fromEmail: email, subject, message, platform: os, ticketId: 'VPN-' + Date.now() });
      return sendJson(res, 200, { ok: true, ticket_id: data?.ticket_id || Date.now(), emailed: true }, {}, req);
    } catch (e) {
      await sendSupportTicketOwnerEmail({ fromEmail: email, subject, message, platform: os, ticketId: 'VPN-' + Date.now() }).catch(() => {});
      return sendJson(res, 200, { ok: true, ticket_id: Date.now(), emailed: true }, {}, req);
    }
  }

  // Google Play Billing Subscription Verification & Instant License Provisioning
  if (pathname === '/api/vpn/google-play/verify' && req.method === 'POST') {
    if (!checkRateLimit(req, 'google_play_verify', 15, 60000)) {
      return sendJson(res, 429, { ok: false, valid: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);

    const purchaseToken = String(body?.purchase_token || body?.purchaseToken || '').trim();
    const productId = String(body?.product_id || body?.productId || '').trim();
    const orderId = String(body?.order_id || body?.orderId || '').trim();
    const rawPlan = String(body?.plan || productId || 'annual').trim().toLowerCase();
    if (!purchaseToken || !/^[A-Za-z0-9._:-]{16,512}$/.test(purchaseToken)) {
      return sendJson(res, 400, { ok: false, valid: false, error: 'missing_purchase_token', message: 'Valid Google Play purchase_token (16+ characters) is required.' }, {}, req);
    }
    if (!orderId || !/^(GPA\.\d{4}-\d{4}-\d{4}-\d{4,6}(\.\.\d+)?|[A-Za-z0-9._:-]{8,128})$/.test(orderId)) {
      return sendJson(res, 400, { ok: false, valid: false, error: 'missing_order_id', message: 'Valid Google Play order_id (e.g. GPA.XXXX-XXXX-XXXX-XXXXX) is required.' }, {}, req);
    }

    const rawEmail = String(body?.email || '').trim().toLowerCase();
    const normEmail = isValidEmail(rawEmail)
      ? rawEmail
      : `gplay_${crypto.createHash('sha256').update(purchaseToken).digest('hex').slice(0, 12)}@android.sweeprvpn.com`;

    const existingOwnerId = claimedPlayPurchaseTokens.get(purchaseToken);
    if (existingOwnerId) {
      const existingAcc = accountsById.get(existingOwnerId);
      if (existingAcc && existingAcc.email !== normEmail) {
        return sendJson(
          res,
          409,
          {
            ok: false,
            valid: false,
            error: 'purchase_token_already_claimed',
            message: 'This Google Play purchase token is already linked to another SWEEPR VPN account.'
          },
          {},
          req
        );
      }
    }

    let verifiedPlayProductId = '';
    let verifiedPlayExpiryMs = 0;
    // Fail-closed live Google Play Developer API verification when GOOGLE_PLAY_SERVICE_ACCOUNT_JSON is configured
    const serviceAccountRaw = (process.env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON || '').trim();
    if (serviceAccountRaw) {
      try {
        const sa = JSON.parse(serviceAccountRaw);
        if (!sa || !sa.client_email || !sa.private_key) {
          return sendJson(res, 502, { ok: false, valid: false, error: 'play_verifier_misconfigured', message: 'Google Play service account credentials are incomplete.' }, {}, req);
        }
        const nowSec = Math.floor(Date.now() / 1000);
        const jwtHeader = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
        const jwtClaims = Buffer.from(
          JSON.stringify({
            iss: sa.client_email,
            scope: 'https://www.googleapis.com/auth/androidpublisher',
            aud: 'https://oauth2.googleapis.com/token',
            iat: nowSec,
            exp: nowSec + 3600
          })
        ).toString('base64url');
        const signer = crypto.createSign('RSA-SHA256');
        signer.update(`${jwtHeader}.${jwtClaims}`);
        const jwtSig = signer.sign(sa.private_key, 'base64url');
        const assertion = `${jwtHeader}.${jwtClaims}.${jwtSig}`;
        const tokRes = await fetch('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${encodeURIComponent(assertion)}`,
          signal: AbortSignal.timeout(8000)
        });
        const tokData = await tokRes.json().catch(() => ({}));
        if (!tokRes.ok || !tokData || !tokData.access_token) {
          return sendJson(res, 502, { ok: false, valid: false, error: 'play_oauth_failed', message: 'Could not authenticate with Google Play Developer API.' }, {}, req);
        }
        const verifyUrl = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.sweepr.vpn/purchases/subscriptionsv2/tokens/${encodeURIComponent(purchaseToken)}`;
        const playRes = await fetch(verifyUrl, {
          headers: { Authorization: `Bearer ${tokData.access_token}` },
          signal: AbortSignal.timeout(8000)
        });
        if (!playRes.ok) {
          return sendJson(res, 403, { ok: false, valid: false, error: 'invalid_play_purchase', message: 'Google Play Developer API rejected this purchase token.' }, {}, req);
        }
        const playBody = await playRes.json().catch(() => ({}));
        const subState = String(playBody?.subscriptionState || '');
        const ALLOWED_PLAY_STATES = new Set(['SUBSCRIPTION_STATE_ACTIVE', 'SUBSCRIPTION_STATE_IN_GRACE_PERIOD']);
        if (!ALLOWED_PLAY_STATES.has(subState)) {
          return sendJson(res, 403, { ok: false, valid: false, error: 'inactive_play_purchase', message: 'This Google Play subscription is not currently active.' }, {}, req);
        }
        const firstLineItem = Array.isArray(playBody?.lineItems) ? playBody.lineItems[0] : null;
        if (firstLineItem?.productId) {
          verifiedPlayProductId = String(firstLineItem.productId).trim().toLowerCase();
        }
        if (firstLineItem?.expiryTime) {
          const parsedExp = new Date(firstLineItem.expiryTime).getTime();
          if (Number.isFinite(parsedExp) && parsedExp > Date.now()) {
            verifiedPlayExpiryMs = parsedExp;
          }
        }
      } catch (err) {
        return sendJson(res, 502, { ok: false, valid: false, error: 'play_verification_unreachable', message: 'Could not verify Google Play purchase at this time. Please try again.' }, {}, req);
      }
    } else if (process.env.NODE_ENV === 'production' || process.env.RAILWAY_ENVIRONMENT) {
      return sendJson(res, 503, { ok: false, valid: false, error: 'play_verifier_not_configured', message: 'Google Play purchases cannot be verified at this time.' }, {}, req);
    }

    const planSource = verifiedPlayProductId || rawPlan;
    const resolvedPlan =
      planSource.includes('six') || planSource.includes('6m')
        ? 'six_month'
        : planSource.includes('month')
        ? 'monthly'
        : 'annual';

    const subRefId = orderId || `gplay_${crypto.createHash('sha256').update(purchaseToken).digest('hex').slice(0, 20)}`;
    const acc = upsertLocalAccount({
      email: normEmail,
      country: 'GB',
      subscriptionId: subRefId,
      plan: resolvedPlan,
      wifiRadarAddon: true,
      status: 'active'
    });

    const durationDays = resolvedPlan === 'monthly' ? 31 : resolvedPlan === 'six_month' ? 183 : 366;
    const expiresAtMs = verifiedPlayExpiryMs || (Date.now() + durationDays * 86400 * 1000);
    acc.current_period_end = expiresAtMs;
    acc.google_play_purchase_token = purchaseToken;
    acc.google_play_order_id = orderId || null;
    acc.google_play_product_id = productId || null;
    claimedPlayPurchaseTokens.set(purchaseToken, acc.id);
    scheduleSaveRuntimeStateToDisk();

    let devReg = null;
    if (body?.device_id || body?.device_name) {
      devReg = registerOrUpdateAccountDevice(acc, {
        deviceId: body.device_id,
        deviceName: body.device_name || 'Android Device',
        os: body.os || 'android',
        method: 'google_play'
      });
    }

    try {
      const amountCents = resolvedPlan === 'monthly' ? 1249 : resolvedPlan === 'six_month' ? 4899 : 7499;
      const crmSynced = await crm.upsertSubscription({
        email: acc.email,
        country: acc.country || 'GB',
        plan: resolvedPlan,
        status: 'active',
        days: durationDays,
        amount_cents: amountCents,
        currency: 'gbp',
        stripe_subscription_id: subRefId,
        license_key: acc.licenseKey,
        addons: ['wifi_radar'],
        notes: `Google Play Billing (${productId || resolvedPlan}) order=${orderId || 'n/a'}`
      });
      if (crmSynced && crmSynced.license_key) {
        licenses.delete(acc.licenseKey);
        acc.licenseKey = crmSynced.license_key;
        licenses.set(acc.licenseKey, acc);
      }
    } catch {}

    const signed = signFallbackEd25519LicenseToken(acc, devReg?.device?.id || body?.device_id || 'vpn_android');

    return sendJson(
      res,
      200,
      {
        ok: true,
        valid: true,
        account_id: acc.id,
        license_key: acc.licenseKey,
        licenseKey: acc.licenseKey,
        activation_code: null,
        email: acc.email,
        plan: acc.plan,
        status: 'active',
        expires_at: new Date(expiresAtMs).toISOString(),
        wireguard_ready: true,
        device: devReg?.device || undefined,
        devices: Array.isArray(acc.devices) ? acc.devices : [],
        devices_used: Array.isArray(acc.devices) ? acc.devices.length : 1,
        device_count: Array.isArray(acc.devices) ? acc.devices.length : 1,
        max_devices: getAccountDeviceLimit(acc),
        device_limit: getAccountDeviceLimit(acc),
        ...(signed ? { token: signed.token, license_token: signed.token } : {})
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  // Apple App Store / StoreKit 2 Subscription Verification & Instant License Provisioning
  if (pathname === '/api/vpn/apple/verify' && req.method === 'POST') {
    if (!checkRateLimit(req, 'apple_iap_verify', 15, 60000)) {
      return sendJson(res, 429, { ok: false, valid: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);

    const signedTx = String(body?.signed_transaction_info || body?.signedTransactionInfo || body?.jws || '').trim();
    if (!signedTx) {
      return sendJson(res, 400, { ok: false, valid: false, error: 'missing_signed_transaction_info', message: 'StoreKit 2 signedTransactionInfo JWS is required.' }, {}, req);
    }

    const verified = verifyAppleStoreKitJws(signedTx, { isNotification: false });
    if (!verified.ok) {
      return sendJson(res, 401, { ok: false, valid: false, error: verified.error || 'invalid_apple_jws', message: 'Apple StoreKit transaction signature could not be verified.' }, {}, req);
    }

    const tx = verified.payload;
    const origTxId = String(tx.originalTransactionId || tx.transactionId || '').trim();
    const productId = String(tx.productId || body?.product_id || '').trim();
    if (!origTxId) {
      return sendJson(res, 400, { ok: false, valid: false, error: 'missing_original_transaction_id' }, {}, req);
    }

    let mappedPlan = 'annual';
    let durationDays = 365;
    let radarIncluded = true;
    const pidLower = productId.toLowerCase();
    if (pidLower.includes('sixmonth') || pidLower.includes('6mo')) {
      mappedPlan = 'sixmonth';
      durationDays = 180;
    } else if (pidLower.includes('monthly')) {
      mappedPlan = 'monthly';
      durationDays = 30;
    } else if (pidLower.includes('addon.radar')) {
      mappedPlan = 'annual';
      durationDays = 365;
      radarIncluded = true;
    }

    const expiresAtMs = Number(tx.expiresDate) > 0
      ? Number(tx.expiresDate)
      : (Number(tx.purchaseDate) > 0 ? Number(tx.purchaseDate) + durationDays * 86400000 : Date.now() + durationDays * 86400000);
    if (expiresAtMs <= Date.now()) {
      return sendJson(res, 402, { ok: false, valid: false, error: 'subscription_expired', message: 'This Apple subscription has expired. Please renew to continue.' }, {}, req);
    }

    const rawEmail = String(body?.email || '').trim().toLowerCase();
    const emailValid = isValidEmail(rawEmail);
    const existingOwnerId = claimedAppleOriginalTransactionIds.get(origTxId);
    let existingAcc = existingOwnerId ? accountsById.get(existingOwnerId) : null;
    if (existingOwnerId && existingAcc && emailValid && existingAcc.email !== rawEmail) {
      return sendJson(
        res,
        409,
        {
          ok: false,
          valid: false,
          error: 'transaction_already_claimed',
          message: 'This Apple subscription is already linked to another SWEEPR VPN account.'
        },
        {},
        req
      );
    }

    const normEmail = emailValid
      ? rawEmail
      : (existingAcc?.email || `apple_${crypto.createHash('sha256').update(origTxId).digest('hex').slice(0, 12)}@apple.sweeprvpn.com`);

    const acc = upsertLocalAccount({
      email: normEmail,
      name: String(body?.name || existingAcc?.name || 'Apple Subscriber'),
      country: String(tx.storefront || body?.country || existingAcc?.country || 'US').slice(0, 2).toUpperCase(),
      plan: pidLower.includes('addon.radar') && existingAcc?.plan ? existingAcc.plan : mappedPlan,
      wifiRadarAddon: radarIncluded || Boolean(existingAcc?.wifiRadarAddon),
      status: 'active'
    });
    acc.apple_original_transaction_id = origTxId;
    acc.apple_product_id = productId || acc.apple_product_id;
    acc.apple_environment = tx.environment || verified.payload.environment || 'Production';
    acc.current_period_end = expiresAtMs;
    acc.cancel_at_period_end = false;
    acc.status = 'active';

    claimedAppleOriginalTransactionIds.set(origTxId, acc.id);
    if (licenses && acc.licenseKey) licenses.set(acc.licenseKey, acc);
    scheduleSaveRuntimeStateToDisk();

    let devReg = null;
    if (body?.device_id || body?.device_name) {
      devReg = registerOrUpdateAccountDevice(acc, {
        deviceId: body.device_id,
        deviceName: body.device_name || (body.os === 'macos' ? 'Mac' : 'iPhone / iPad'),
        os: body.os || 'ios',
        method: 'apple_storekit2'
      });
      if (!devReg.ok && devReg.error === 'device_limit_reached') {
        return sendJson(res, 409, { ok: false, valid: false, ...devReg }, {}, req);
      }
    }

    crm.syncSubscription({
      email: acc.email,
      name: acc.name,
      country: acc.country,
      plan: acc.plan,
      status: 'active',
      days: Math.max(1, Math.ceil((expiresAtMs - Date.now()) / 86400000)),
      currency: String(tx.currency || 'gbp').toLowerCase(),
      license_key: acc.licenseKey,
      addons: acc.wifiRadarAddon ? ['wifi_radar'] : [],
      notes: `Apple StoreKit 2 (${acc.apple_environment}) originalTransactionId=${origTxId}`
    }).catch(() => {});

    const signed = signFallbackEd25519LicenseToken(acc, devReg?.device?.id || body?.device_id || 'apple_device');
    const devLimit = getAccountDeviceLimit(acc);
    return sendJson(
      res,
      200,
      {
        ok: true,
        valid: true,
        account_id: acc.id,
        license_key: acc.licenseKey,
        licenseKey: acc.licenseKey,
        activation_code: null,
        email: acc.email,
        plan: acc.plan,
        entitlements: acc.entitlements,
        status: 'active',
        expires_at: new Date(expiresAtMs).toISOString(),
        apple_environment: acc.apple_environment,
        original_transaction_id: origTxId,
        wireguard_ready: true,
        device: devReg?.device || undefined,
        devices: Array.isArray(acc.devices) ? acc.devices : [],
        devices_used: Array.isArray(acc.devices) ? acc.devices.length : 1,
        device_count: Array.isArray(acc.devices) ? acc.devices.length : 1,
        max_devices: devLimit,
        device_limit: devLimit,
        ...(signed ? { token: signed.token, license_token: signed.token } : {})
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  // App Store Server Notifications V2 Webhook
  if (pathname === '/api/webhooks/apple' && req.method === 'POST') {
    if (!checkRateLimit(req, 'apple_webhook', 120, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const signedPayload = String(body?.signedPayload || body?.signed_payload || '').trim();
    if (!signedPayload) {
      return sendJson(res, 400, { ok: false, error: 'missing_signed_payload' }, {}, req);
    }

    const verified = verifyAppleStoreKitJws(signedPayload, { isNotification: true });
    if (!verified.ok) {
      return sendJson(res, 401, { ok: false, error: verified.error || 'invalid_apple_notification' }, {}, req);
    }

    const notif = verified.payload;
    const notifType = String(notif.notificationType || '').toUpperCase();
    const subtype = String(notif.subtype || '').toUpperCase();
    let txPayload = null;
    if (notif.data?.signedTransactionInfo) {
      const inner = verifyAppleStoreKitJws(String(notif.data.signedTransactionInfo), { isNotification: false });
      if (inner.ok) {
        txPayload = inner.payload;
      } else if (inner.error === 'apple_transaction_revoked') {
        try {
          const pPart = String(notif.data.signedTransactionInfo).split('.')[1];
          if (pPart) txPayload = JSON.parse(Buffer.from(pPart, 'base64url').toString('utf8'));
        } catch {}
      }
    }

    const origTxId = String(txPayload?.originalTransactionId || notif.data?.originalTransactionId || '').trim();
    const ownerId = origTxId ? claimedAppleOriginalTransactionIds.get(origTxId) : null;
    const acc = ownerId ? accountsById.get(ownerId) : null;

    if (acc) {
      if (notifType === 'EXPIRED' || notifType === 'GRACE_PERIOD_EXPIRED' || notifType === 'REFUND' || notifType === 'REVOKE') {
        acc.status = (notifType === 'REFUND' || notifType === 'REVOKE') ? 'revoked' : 'expired';
        if (notifType === 'REFUND' || notifType === 'REVOKE') {
          await revokeLicenceOnAllNodes(acc).catch(() => {});
        }
        scheduleSaveRuntimeStateToDisk();
      } else if (notifType === 'SUBSCRIBED' || notifType === 'DID_RENEW' || notifType === 'OFFER_REDEEMED') {
        acc.status = 'active';
        if (Number(txPayload?.expiresDate) > 0) {
          acc.current_period_end = Number(txPayload.expiresDate);
        }
        scheduleSaveRuntimeStateToDisk();
      } else if (notifType === 'DID_CHANGE_RENEWAL_STATUS') {
        acc.cancel_at_period_end = subtype === 'AUTO_RENEW_DISABLED';
        scheduleSaveRuntimeStateToDisk();
      }
    }

    return sendJson(res, 200, { ok: true, handled: true, notificationType: notifType, subtype: subtype || null, account_matched: Boolean(acc) }, { 'Cache-Control': 'no-store' }, req);
  }

  // Google Play & Apple App Store Mandatory Account & Data Deletion (In-App API + Public Web URL)
  if ((pathname === '/api/vpn/account/delete' || pathname === '/v1/account/delete') && req.method === 'POST') {
    if (!checkRateLimit(req, 'account_delete', 10, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded', message: 'Too many requests. Please wait a minute.' }, {}, req);
    }
    if (req.headers.cookie && !isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { ok: false, error: 'forbidden_cross_site' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);

    const normEmail = String(body?.email || '').trim().toLowerCase();
    const bearerKey = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
    const rawKey = String(body?.key || body?.code || body?.license_key || body?.activation_code || bearerKey || '').trim();
    const otpCode = String(body?.otp || '').trim();
    const signedTx = String(body?.signed_transaction_info || body?.signedTransactionInfo || '').trim();
    const playToken = String(body?.purchase_token || body?.google_play_purchase_token || '').trim();
    const confirmPlayCancel = Boolean(body?.confirm_google_play_cancel);

    let acc = null;
    const sess = verifySessionCookie(req);
    if (sess) {
      acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    }
    if (!acc && isValidEmail(normEmail) && /^\d{6}$/.test(otpCode)) {
      const challenge = portalOtpChallenges.get(normEmail);
      if (challenge && Date.now() <= challenge.expiresAt && (challenge.attempts || 0) < 5) {
        if (safeCompareStrings(otpCode, String(challenge.code || ''))) {
          const candidate = accountsByEmail.get(normEmail);
          if (candidate && candidate.status !== 'deleted') {
            portalOtpChallenges.delete(normEmail);
            acc = candidate;
          }
        } else {
          challenge.attempts = (challenge.attempts || 0) + 1;
        }
      } else {
        try {
          const otpRes = await crm.verifyOtp({ email: normEmail, code: otpCode, platform: 'web_delete', deviceLabel: 'Account Deletion' });
          if (otpRes && otpRes._httpStatus && otpRes._httpStatus < 500 && otpRes.ok) {
            acc = accountsByEmail.get(normEmail) || upsertLocalAccount({
              email: normEmail,
              plan: otpRes.plan || 'annual',
              status: 'active',
              licenseKey: otpRes.license_key
            });
          }
        } catch {}
      }
    }
    if (!acc && signedTx) {
      const verifiedTx = verifyAppleStoreKitJws(signedTx, { isNotification: false });
      if (verifiedTx.ok) {
        const origTxId = String(verifiedTx.payload.originalTransactionId || verifiedTx.payload.transactionId || '').trim();
        const ownerId = origTxId ? claimedAppleOriginalTransactionIds.get(origTxId) : null;
        if (ownerId) {
          acc = accountsById.get(ownerId) || null;
        }
      }
    }
    if (!acc && playToken) {
      const ownerId = claimedPlayPurchaseTokens.get(playToken);
      if (ownerId) {
        const candidate = accountsById.get(ownerId) || null;
        if (candidate && (!normEmail || String(candidate.email || '').toLowerCase() === normEmail)) {
          acc = candidate;
        }
      }
    }
    if (!acc && rawKey) {
      const cleanKey = rawKey.replace(/\s+/g, '').toUpperCase();
      if (HIGH_ENTROPY_LICENSE_KEY_RE.test(cleanKey)) {
        const resolved = await resolveVpnLicence(cleanKey, normEmail, body?.device_id);
        const candidate =
          resolved?.account ||
          licenses.get(cleanKey) ||
          (normEmail ? accountsByEmail.get(normEmail) : null);
        if (candidate) {
          const keyMatches =
            Boolean(resolved) ||
            safeCompareStrings(cleanKey, String(candidate.licenseKey || '').toUpperCase());
          const emailMatches = !normEmail || candidate.email.toLowerCase() === normEmail;
          if (keyMatches && emailMatches) {
            acc = candidate;
          }
        }
      }
    }

    if (!acc) {
      return sendJson(
        res,
        401,
        {
          ok: false,
          deleted: false,
          error: 'unauthorized',
          message: 'Please provide your registered account email and active SWEEPR-VPN license key, 6-digit verification code, or verified Apple StoreKit transaction to confirm permanent account deletion.'
        },
        {},
        req
      );
    }

    const isGooglePlayManaged = Boolean(
      acc.google_play_purchase_token ||
      acc.payment_provider === 'google_play' ||
      String(acc.subscription_source || '').toLowerCase() === 'google_play'
    );
    if (isGooglePlayManaged && !confirmPlayCancel) {
      return sendJson(
        res,
        409,
        {
          ok: false,
          deleted: false,
          error: 'requires_play_cancel_ack',
          play_subscriptions_url: 'https://play.google.com/store/account/subscriptions?package=com.sweepr.vpn',
          message: 'Google Play subscriptions cannot be cancelled by SWEEPR servers. Cancel your subscription in Google Play first to avoid future charges, then confirm deletion.'
        },
        {},
        req
      );
    }

    const deletedEmail = acc.email;
    const deletedAccountId = acc.id;
    const deletedKey = acc.licenseKey;
    const deletedCode = acc.activation_code;

    if (STRIPE_SECRET_KEY && acc.stripe_subscription_id && String(acc.stripe_subscription_id).startsWith('sub_')) {
      stripeRequest('DELETE', `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`).catch(() => {});
    }

    await revokeLicenceOnAllNodes(acc).catch(() => {});

    acc.status = 'deleted';
    if (deletedCode) licenses.delete(deletedCode);
    if (deletedKey) {
      licenses.delete(deletedKey);
      licenses.delete(deletedKey.toUpperCase());
    }
    if (deletedAccountId) accountsById.delete(deletedAccountId);
    if (deletedEmail) accountsByEmail.delete(deletedEmail);
    if (acc.stripe_subscription_id) accountsBySubscriptionId.delete(acc.stripe_subscription_id);
    if (acc.google_play_purchase_token) claimedPlayPurchaseTokens.delete(acc.google_play_purchase_token);
    if (acc.apple_original_transaction_id) claimedAppleOriginalTransactionIds.delete(acc.apple_original_transaction_id);
    scheduleSaveRuntimeStateToDisk();

    const deletionReason = String(body?.reason || 'user_requested_deletion').slice(0, 120);
    crm.reportBillingEvent({
      email: deletedEmail,
      account_id: deletedAccountId,
      event_type: 'account_deleted_cancel',
      provider: 'portal',
      source: 'account_deletion',
      external_event_id: `vpn_del_${deletedAccountId || deletedEmail || Date.now()}`,
      reason: deletionReason,
      actor: 'user',
    }).catch(() => {}).finally(() => {
      crm.deleteAccount({
        email: deletedEmail,
        account_id: deletedAccountId,
        license_key: deletedKey,
        reason: deletionReason
      }).catch(() => {});
    });

    const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
    return sendJson(
      res,
      200,
      {
        ok: true,
        deleted: true,
        message: 'Your SWEEPR VPN account, linked devices, and WireGuard keys have been permanently deleted.'
      },
      {
        'Cache-Control': 'no-store',
        'Set-Cookie': `sweepr_session=; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=0`
      },
      req
    );
  }

  if (pathname === '/api/vpn/account/delete-otp' && req.method === 'POST') {
    if (!isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { ok: false, error: 'forbidden_cross_site' }, {}, req);
    }
    if (!checkRateLimit(req, 'account_delete_otp', 5, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'Too many verification code requests. Please wait a minute.' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const email = String(body?.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { ok: false, error: 'Please enter a valid account email address first.' }, {}, req);
    }
    const localAcc = accountsByEmail.get(email);
    const eligible = Boolean(localAcc && localAcc.status !== 'deleted');
    if (eligible) {
      const transientCode = String(crypto.randomInt(100000, 1000000));
      setBoundedMap(portalOtpChallenges, email, {
        code: transientCode,
        attempts: 0,
        expiresAt: Date.now() + 10 * 60 * 1000
      });
      const subject = 'Your SWEEPR VPN Account Deletion Verification Code';
      const textBody = `Hi ${localAcc.name || 'there'},\n\nYour 6-digit verification code to permanently delete your SWEEPR VPN account is: ${transientCode} (valid for 10 minutes).\n\nIf you did not request account deletion, ignore this email.\n\nSWEEPR VPN (UK Sole Trader) — support@sweeprvpn.com`;
      const resendKey = String(process.env.RESEND_API_KEY || '').trim();
      let sent = false;
      if (resendKey) {
        try {
          const r = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
              from: process.env.EMAIL_FROM || 'SWEEPR VPN <support@sweeprvpn.com>',
              to: [email],
              subject,
              text: textBody
            })
          });
          if (r.ok) sent = true;
        } catch {}
      }
      if (!sent) {
        await crm.sendOtp(email).catch(() => {});
      }
    }
    return sendJson(
      res,
      200,
      { ok: true, message: 'If an account matches that email, a 6-digit verification code has been sent.' },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  if ((pathname === '/delete-account' || pathname === '/account/delete') && req.method === 'GET') {
    const sess = verifySessionCookie(req);
    const sessAcc = sess ? (accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null)) : null;
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Delete Account &amp; Data | SWEEPR VPN</title>
  <meta name="description" content="Permanently delete your SWEEPR VPN account, linked devices, and subscription records.">
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#f8fafc;color:#0f172a;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}
    .card{background:#fff;border:1px solid #e2e8f0;border-radius:20px;box-shadow:0 16px 40px -12px rgba(15,23,42,.08);max-width:500px;width:100%;padding:32px 26px;display:flex;flex-direction:column;gap:16px}
    .badge{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:999px;font-size:12px;font-weight:800;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;align-self:flex-start}
    h1{font-size:22px;font-weight:900;letter-spacing:-.02em}
    p,li{font-size:14px;color:#475569;line-height:1.55}
    ul{padding-left:20px;display:flex;flex-direction:column;gap:6px}
    .box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:10px}
    label{font-size:12px;font-weight:800;color:#334155;text-transform:uppercase;letter-spacing:.04em}
    .input{width:100%;min-height:48px;padding:11px 14px;border:1px solid #cbd5e1;border-radius:12px;font-size:14px}
    .btn{width:100%;min-height:48px;display:inline-flex;align-items:center;justify-content:center;padding:13px 16px;border-radius:12px;border:none;font-size:14px;font-weight:800;cursor:pointer;text-align:center;text-decoration:none}
    .btn-danger{background:#dc2626;color:#fff;box-shadow:0 6px 18px -4px rgba(220,38,38,.35)}
    .btn-soft{background:#f1f5f9;color:#0f172a;border:1px solid #e2e8f0}
    .msg{font-size:13.5px;font-weight:700;display:none;padding:12px;border-radius:12px}
    .msg.err{display:block;background:#fef2f2;color:#dc2626;border:1px solid #fecaca}
    .msg.ok{display:block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0}
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">SWEEPR VPN • Data Safety &amp; Account Deletion</div>
    <h1>Permanently Delete Your SWEEPR VPN Account</h1>
    <p>You can permanently delete your SWEEPR VPN account and all associated personal data at any time from inside the SWEEPR VPN app (<strong>Account &rarr; Delete Account</strong>) or using the form below.</p>
    <div class="box">
      <label>What is deleted immediately:</label>
      <ul>
        <li>Your account email address and license key</li>
        <li>All linked device records (up to 3 desktop/mobile slots)</li>
        <li>All active WireGuard peer public keys across all 8 VPN server locations</li>
        <li>Active recurring subscriptions are immediately cancelled</li>
      </ul>
      <p style="font-size:12.5px;color:#64748b;margin-top:4px"><strong>Zero-Logs Note:</strong> SWEEPR VPN never logs browsing history, DNS queries, traffic destination, or IP addresses.</p>
    </div>
    <div id="delFormWrap" class="box">
      ${sessAcc ? `<p style="font-weight:700;color:#0f172a">Signed in as: ${escapeHtml(sessAcc.email)}</p>` : `
      <div>
        <label for="delEmail">Account Email Address</label>
        <input id="delEmail" class="input" type="email" placeholder="you@example.com" required style="margin-top:5px" />
      </div>
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <label for="delKey">License Key (or verify via email code)</label>
          <button type="button" id="sendDeleteOtpBtn" onclick="requestDeleteOtp()" style="background:none;border:none;color:#047857;font-size:12px;font-weight:700;cursor:pointer;text-decoration:underline;min-height:32px">Lost key? Send 6-digit email code</button>
        </div>
        <input id="delKey" class="input" type="text" placeholder="SWEEPR-VPN-XXXX-XXXX-XXXX" style="margin-top:5px;font-family:monospace;font-weight:700" />
      </div>
      <div id="delOtpWrap" style="display:none">
        <label for="delOtp">6-Digit Email Verification Code</label>
        <input id="delOtp" class="input" type="text" inputmode="numeric" maxlength="6" placeholder="123456" style="margin-top:5px;font-family:monospace;font-weight:700;letter-spacing:2px" />
      </div>`}
      <div>
        <label for="delReason">Reason for leaving (optional)</label>
        <input id="delReason" class="input" type="text" placeholder="Optional feedback…" style="margin-top:5px" />
      </div>
      <div id="playCancelGuardBox" style="display:none;background:#fffbeb;border:1px solid #fcd34d;border-radius:12px;padding:12px;font-size:13px;color:#78350f;line-height:1.5">
        <p style="font-weight:800;color:#78350f;margin-bottom:6px">Google Play Subscription Warning</p>
        <p style="margin-bottom:8px;color:#78350f">Google Play subscriptions cannot be cancelled by SWEEPR servers. <a id="playSubsLink" href="https://play.google.com/store/account/subscriptions?package=com.sweepr.vpn" target="_blank" rel="noopener noreferrer" style="color:#047857;font-weight:800;text-decoration:underline">Cancel in Google Play Subscriptions &rarr;</a></p>
        <label style="display:flex;align-items:flex-start;gap:8px;text-transform:none;letter-spacing:0;font-weight:700;color:#78350f;cursor:pointer">
          <input id="confirmPlayCancelChk" type="checkbox" style="margin-top:3px;width:16px;height:16px" />
          <span>I understand Google Play billing must be cancelled in Google Play Subscriptions.</span>
        </label>
      </div>
      <div id="delStatus" class="msg"></div>
      <button id="delBtn" class="btn btn-danger" onclick="submitAccountDelete()">Permanently Delete My Account &amp; Data</button>
    </div>
    <a href="/" class="btn btn-soft">Return to SWEEPR VPN</a>
    <p style="font-size:12px;color:#64748b;text-align:center;margin-top:4px">SWEEPR VPN (UK Sole Trader) &middot; <!--email_off--><a href="mailto:support@sweeprvpn.com" style="color:#047857;font-weight:700;text-decoration:underline">support@sweeprvpn.com</a><!--/email_off--></p>
  </div>
  <script>
    async function requestDeleteOtp() {
      const email = (document.getElementById('delEmail')?.value || '').trim();
      const st = document.getElementById('delStatus');
      const otpWrap = document.getElementById('delOtpWrap');
      const otpBtn = document.getElementById('sendDeleteOtpBtn');
      st.className = 'msg';
      st.style.display = 'none';
      if (!email) {
        st.className = 'msg err';
        st.textContent = 'Enter your registered account email address first.';
        return;
      }
      if (otpBtn) { otpBtn.disabled = true; otpBtn.textContent = 'Sending code…'; }
      try {
        const r = await fetch('/api/vpn/account/delete-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const d = await r.json().catch(() => ({}));
        if (otpWrap) otpWrap.style.display = 'block';
        st.className = r.ok ? 'msg ok' : 'msg err';
        st.textContent = d.message || d.error || 'Verification code requested.';
      } catch {
        st.className = 'msg err';
        st.textContent = 'Network error requesting verification code.';
      }
      if (otpBtn) { otpBtn.disabled = false; otpBtn.textContent = 'Resend 6-digit email code'; }
    }

    async function submitAccountDelete() {
      const btn = document.getElementById('delBtn');
      const st = document.getElementById('delStatus');
      st.className = 'msg';
      st.style.display = 'none';
      const email = (document.getElementById('delEmail')?.value || '').trim();
      const key = (document.getElementById('delKey')?.value || '').trim();
      const otp = (document.getElementById('delOtp')?.value || '').trim();
      const reason = (document.getElementById('delReason')?.value || '').trim();
      const confirmPlayCancel = Boolean(document.getElementById('confirmPlayCancelChk')?.checked);
      if (!confirm('Are you sure you want to permanently delete your SWEEPR VPN account and revoke all devices? This action cannot be undone.')) return;
      btn.disabled = true;
      btn.textContent = 'Deleting Account…';
      try {
        const r = await fetch('/api/vpn/account/delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, key, license_key: key, code: key, otp, reason, confirm_google_play_cancel: confirmPlayCancel })
        });
        const d = await r.json().catch(() => ({}));
        if (r.ok && d.ok && d.deleted) {
          st.className = 'msg ok';
          st.textContent = d.message || 'Your SWEEPR VPN account and data have been permanently deleted.';
          btn.style.display = 'none';
        } else if (r.status === 409 && d.error === 'requires_play_cancel_ack') {
          const box = document.getElementById('playCancelGuardBox');
          const link = document.getElementById('playSubsLink');
          if (link && d.play_subscriptions_url) link.href = d.play_subscriptions_url;
          if (box) box.style.display = 'block';
          st.className = 'msg err';
          st.textContent = d.message || 'Please review the Google Play subscription warning above and tick the confirmation box to proceed.';
          btn.disabled = false;
          btn.textContent = 'Permanently Delete My Account & Data';
        } else {
          st.className = 'msg err';
          st.textContent = d.message || 'Could not verify account ownership. Please check your email and license key or 6-digit email code.';
          btn.disabled = false;
          btn.textContent = 'Permanently Delete My Account & Data';
        }
      } catch (e) {
        st.className = 'msg err';
        st.textContent = 'Network error. Please check your connection and try again.';
        btn.disabled = false;
        btn.textContent = 'Permanently Delete My Account & Data';
      }
    }
  </script>
</body>
</html>`;
    return sendHtml(res, 200, html, { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' });
  }

  // Customer Portal Login & OTP Verification
  if ((pathname === '/api/portal-login' || pathname === '/v1/account/send-otp' || pathname === '/api/vpn/otp/send') && req.method === 'POST') {
    if (pathname === '/api/portal-login' && !isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { otpSent: false, error: 'forbidden_cross_site' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_login', 5, 60000)) {
      return sendJson(res, 429, { otpSent: false, error: 'Too many login attempts. Please wait a minute and try again.' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { otpSent: false, error: 'payload_too_large' }, {}, req);
    const email = (body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { otpSent: false, error: 'Please enter a valid email address.' }, {}, req);
    }

    let localAcc = accountsByEmail.get(email);
    let isSignedUp = Boolean(localAcc && localAcc.status === 'active');

    // If not in local cache as active, check Stripe for an active/trialing/past_due subscription before requesting OTP
    if (!isSignedUp && STRIPE_SECRET_KEY) {
      try {
        const custList = await stripeRequest('GET', 'customers', { email, limit: 5 });
        for (const cust of custList.data || []) {
          if (cust.deleted) continue;
          const subs = await stripeRequest('GET', 'subscriptions', { customer: cust.id, status: 'all', limit: 5 });
          const activeSub = (subs.data || []).find((s) => s.status === 'active' || s.status === 'trialing' || s.status === 'past_due');
          if (activeSub) {
            localAcc = upsertLocalAccount({
              email,
              name: cust.name || '',
              stripeCustomerId: cust.id,
              subscriptionId: activeSub.id,
              plan: activeSub.metadata?.plan || 'annual',
              wifiRadarAddon: activeSub.metadata?.wifi_radar === 'true',
              status: 'active'
            });
            isSignedUp = true;
            break;
          }
        }
      } catch {}
    }

    // Request OTP from central sweepr_crm (which also verifies the email is signed up before sending a 6-digit OTP email)
    let crmOtpSent = false;
    try {
      const crmRes = await crm.sendOtp(email);
      if (crmRes && crmRes._httpStatus && crmRes._httpStatus < 500) {
        if (crmRes.otpSent) {
          crmOtpSent = true;
        } else if (crmRes._httpStatus === 404 && isSignedUp && localAcc) {
          // Sync local active subscription to CRM and retry OTP send
          await crm.syncSubscription({
            email: localAcc.email,
            name: localAcc.name || undefined,
            country: localAcc.country || 'GB',
            plan: localAcc.plan || 'annual',
            status: 'active',
            stripe_customer_id: localAcc.stripe_customer_id,
            stripe_subscription_id: localAcc.stripe_subscription_id,
            activation_code: localAcc.activation_code,
            license_key: localAcc.licenseKey,
            addons: localAcc.wifiRadarAddon ? ['wifi_radar'] : []
          }).catch(() => {});
          const retryRes = await crm.sendOtp(email).catch(() => null);
          if (retryRes && retryRes.otpSent) crmOtpSent = true;
        }
      }
    } catch {}

    if (isSignedUp && localAcc) {
      const existingChallenge = portalOtpChallenges.get(email);
      const nowMs = Date.now();
      const preservedAttempts = (existingChallenge && nowMs < existingChallenge.expiresAt) ? (existingChallenge.attempts || 0) : 0;
      const transientCode = String(crypto.randomInt(100000, 1000000));
      setBoundedMap(portalOtpChallenges, email, {
        code: transientCode,
        attempts: preservedAttempts,
        expiresAt: nowMs + 10 * 60 * 1000
      });
    }

    if (!crmOtpSent && isSignedUp && localAcc) {
      const otpToSend = portalOtpChallenges.get(email)?.code;
      const smtpUser = (process.env.SMTP_GMAIL_USER || '').trim().replace(/^["']|["']$/g, '') ||
        decryptServerVault(ENCRYPTED_SMTP_USER);
      const smtpPass = (process.env.SMTP_GMAIL_PASS || '').trim().replace(/\s+/g, '').replace(/^["']|["']$/g, '') ||
        decryptServerVault(ENCRYPTED_SMTP_PASS);
      if (otpToSend && smtpUser && smtpPass) {
        try {
          const subject = 'Your SWEEPR VPN Login & Activation Code';
          const textBody = `Hi ${localAcc.name || 'there'},\n\nYour 6-digit SWEEPR VPN one-time login code is: ${otpToSend} (valid for 10 minutes)\nYour Full Product License Key is: ${localAcc.licenseKey}\n\nEnter ${otpToSend} on the login screen or paste ${localAcc.licenseKey} in the SWEEPR VPN app.`;
          await new Promise((resolve, reject) => {
            const sock = tls.connect(465, 'smtp.gmail.com', { servername: 'smtp.gmail.com', timeout: 8000 });
            let step = 0, buf = '';
            const mime = [
              `From: "SWEEPR VPN" <${smtpUser}>`,
              `To: <${email}>`,
              `Subject: =?UTF-8?B?${Buffer.from(subject, 'utf8').toString('base64')}?=`,
              `Date: ${new Date().toUTCString()}`,
              'MIME-Version: 1.0',
              'Content-Type: text/plain; charset="UTF-8"',
              'Content-Transfer-Encoding: base64',
              '',
              Buffer.from(textBody, 'utf8').toString('base64').replace(/(.{76})/g, '$1\r\n'),
              '.',
              ''
            ].join('\r\n');
            const fail = (err) => { try { sock.destroy(); } catch {} reject(err); };
            sock.on('timeout', () => fail(new Error('timeout')));
            sock.on('error', fail);
            sock.on('data', (chunk) => {
              buf += chunk.toString('utf8');
              const lines = buf.split('\r\n');
              buf = lines.pop() || '';
              for (const line of lines) {
                if (!line || (line.length >= 4 && line[3] === '-')) continue;
                const code = parseInt(line.slice(0, 3), 10);
                if (code >= 400) return fail(new Error(line));
                if (step === 0 && code === 220) { step = 1; sock.write('EHLO sweeprvpn.com\r\n'); }
                else if (step === 1 && code === 250) { step = 2; sock.write('AUTH LOGIN\r\n'); }
                else if (step === 2 && code === 334) { step = 3; sock.write(Buffer.from(smtpUser, 'utf8').toString('base64') + '\r\n'); }
                else if (step === 3 && code === 334) { step = 4; sock.write(Buffer.from(smtpPass, 'utf8').toString('base64') + '\r\n'); }
                else if (step === 4 && code === 235) { step = 5; sock.write(`MAIL FROM:<${smtpUser}>\r\n`); }
                else if (step === 5 && code === 250) { step = 6; sock.write(`RCPT TO:<${email}>\r\n`); }
                else if (step === 6 && code === 250) { step = 7; sock.write('DATA\r\n'); }
                else if (step === 7 && code === 354) { step = 8; sock.write(mime + '\r\n'); }
                else if (step === 8 && code === 250) { step = 9; sock.write('QUIT\r\n'); try { sock.end(); } catch {} resolve(true); }
              }
            });
          });
          crmOtpSent = true;
        } catch {}
      }
    }

    // Uniform HTTP 200 response prevents customer email enumeration (WEB-NEW-03)
    return sendJson(
      res,
      200,
      {
        ok: true,
        otpSent: true,
        message: 'If an active subscription exists for this email address, a 6-digit login code has been sent.'
      },
      {},
      req
    );
  }

  if ((pathname === '/api/verify-otp' || pathname === '/v1/account/verify-otp' || pathname === '/api/vpn/otp/verify') && req.method === 'POST') {
    if (pathname === '/api/verify-otp' && !isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { ok: false, error: 'forbidden_cross_site' }, {}, req);
    }
    if (!checkRateLimit(req, 'verify_otp', 5, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'Too many verification attempts. Please wait a minute and try again.' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const email = normalizeEmail(body.email || '');
    const code = String(body.code || '').trim();
    if (!isValidEmail(email) || !/^\d{6}$/.test(code)) {
      return sendJson(res, 400, { ok: false, error: 'Invalid or expired 6-digit login code.' }, {}, req);
    }
    if (isAccountAuthLockedOut(email)) {
      return sendJson(res, 429, { ok: false, error: 'Too many failed verification attempts for this email. Please wait 15 minutes and try again.' }, {}, req);
    }
    if (isOtpReplayOrMarkConsumed(email, code, false)) {
      return sendJson(res, 401, { ok: false, error: 'This 6-digit login code has already been used. Please request a new code.' }, {}, req);
    }

    let acc = accountsByEmail.get(email);
    let crmVerified = false;
    const portalDeviceId = String(body.deviceId || `portal_${crypto.createHash('sha256').update(email).digest('hex').slice(0, 12)}`);
    try {
      const otpRes = await crm.verifyOtp({
        email,
        code,
        deviceId: portalDeviceId,
        platform: String(body.platform || 'web'),
        deviceLabel: String(body.deviceLabel || 'SWEEPR Customer Portal')
      });
      if (otpRes && otpRes._httpStatus && otpRes._httpStatus < 500 && otpRes.ok) {
        acc = upsertLocalAccount({
          email,
          plan: otpRes.plan || acc?.plan || 'annual',
          wifiRadarAddon: Array.isArray(otpRes.addons) ? otpRes.addons.includes('wifi_radar') : Boolean(acc?.wifiRadarAddon),
          status: 'active',
          licenseKey: otpRes.license_key || acc?.licenseKey
        });
        crmVerified = true;
      }
    } catch {}

    const challenge = portalOtpChallenges.get(email);
    let validTransientOtp = false;
    if (challenge) {
      if (Date.now() > challenge.expiresAt) {
        portalOtpChallenges.delete(email);
      } else {
        challenge.attempts = (challenge.attempts || 0) + 1;
        if (safeCompareStrings(code, String(challenge.code || ''))) {
          validTransientOtp = true;
          portalOtpChallenges.delete(email);
        } else if (challenge.attempts >= 5) {
          portalOtpChallenges.delete(email);
        }
      }
    }

    const validActivationKey = crmVerified || validTransientOtp;

    if (validActivationKey && acc) {
      clearAccountAuthFailures(email);
      isOtpReplayOrMarkConsumed(email, code, true);
      const sessionToken = signSessionCookie(acc.id, acc.email);
      const signed = signFallbackEd25519LicenseToken(acc, portalDeviceId);
      const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
      return sendJson(
        res,
        200,
        {
          ok: true,
          valid: true,
          redirect: '/dashboard',
          email: acc.email,
          license_key: acc.licenseKey,
          licenseKey: acc.licenseKey,
          activation_code: null,
          plan: acc.plan,
          status: acc.status,
          devices_used: Array.isArray(acc.devices) ? acc.devices.length : 1,
          max_devices: getAccountDeviceLimit(acc),
          ...(signed ? { token: signed.token, license_token: signed.token } : {})
        },
        {
          'Set-Cookie': `sweepr_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=${86400 * 30}`
        },
        req
      );
    }

    recordAccountAuthFailure(email);
    return sendJson(res, 401, { ok: false, error: 'Invalid or expired 6-digit login code.' }, {}, req);
  }

  // Customer Portal Logout
  if (pathname === '/api/logout' && req.method === 'POST') {
    if (!isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { ok: false, error: 'forbidden_cross_site' }, {}, req);
    }
    const isHttps = PUBLIC_URL.startsWith('https://') || req.headers['x-forwarded-proto'] === 'https';
    return sendJson(
      res,
      200,
      { ok: true },
      {
        'Set-Cookie': `sweepr_session=; Path=/; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}; Max-Age=0`
      },
      req
    );
  }

  // Customer Portal Dashboard Data (Matches sweeprcleaner /api/dashboard-data)
  if (pathname === '/api/dashboard-data' && req.method === 'GET') {
    const sess = verifySessionCookie(req);
    if (!sess) {
      return sendJson(res, 401, { error: 'unauthorized' }, {}, req);
    }

    let acc =
      accountsById.get(sess.accountId) ||
      (sess.email ? accountsByEmail.get(sess.email) : null);

    // If not in local cache yet (e.g. after server restart), hydrate from Stripe or CRM
    if ((!acc || acc.status !== 'active') && sess.email && STRIPE_SECRET_KEY) {
      try {
        const custList = await stripeRequest('GET', 'customers', { email: sess.email, limit: 5 });
        for (const cust of custList.data || []) {
          if (cust.deleted) continue;
          const subs = await stripeRequest('GET', 'subscriptions', { customer: cust.id, status: 'all', limit: 5 });
          const activeSub = (subs.data || []).find((s) => s.status === 'active' || s.status === 'trialing' || s.status === 'past_due');
          if (activeSub) {
            acc = upsertLocalAccount({
              email: sess.email,
              name: cust.name || '',
              country: activeSub.metadata?.country || 'GB',
              stripeCustomerId: cust.id,
              subscriptionId: activeSub.id,
              plan: activeSub.metadata?.plan || 'annual',
              wifiRadarAddon: activeSub.metadata?.wifi_radar === 'true' || (activeSub.metadata?.addons || '').includes('wifi_radar'),
              status: 'active'
            });
            break;
          }
        }
      } catch {}
    }

    if (!acc) {
      return sendJson(res, 404, { error: 'account_not_found' }, {}, req);
    }

    let paymentMethod = null;
    let billingAddress = null;
    let subscriptionDetails = null;
    let cancelAtPeriodEnd = Boolean(acc.cancel_at_period_end);
    let currentPeriodEnd = acc.current_period_end || null;

    if (STRIPE_SECRET_KEY && acc.stripe_customer_id) {
      try {
        const cust = await stripeRequest('GET', `customers/${encodeURIComponent(acc.stripe_customer_id)}`, {
          expand: ['invoice_settings.default_payment_method']
        });
        if (cust && !cust.deleted) {
          if (cust.address) {
            billingAddress = {
              line1: cust.address.line1 || '',
              line2: cust.address.line2 || '',
              city: cust.address.city || '',
              state: cust.address.state || '',
              postal_code: cust.address.postal_code || '',
              country: cust.address.country || ''
            };
          }
          const defPm = cust.invoice_settings?.default_payment_method;
          if (defPm && typeof defPm === 'object' && defPm.card) {
            paymentMethod = {
              id: defPm.id,
              brand: defPm.card.brand || 'card',
              last4: defPm.card.last4 || '••••',
              exp_month: defPm.card.exp_month || 0,
              exp_year: defPm.card.exp_year || 0
            };
          }
        }
      } catch {}

      if (acc.stripe_subscription_id && acc.stripe_subscription_id.startsWith('sub_')) {
        try {
          const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`);
          cancelAtPeriodEnd = Boolean(sub.cancel_at_period_end);
          if (sub.current_period_end) {
            currentPeriodEnd = sub.current_period_end * 1000;
          }
          const item = sub.items?.data?.[0];
          const price = item?.price;
          if (price) {
            subscriptionDetails = {
              unit_amount: price.unit_amount ?? null,
              currency: (price.currency || 'gbp').toUpperCase(),
              interval: price.recurring?.interval || 'year',
              interval_count: price.recurring?.interval_count || 1
            };
          }
        } catch {}
      }
    }

    const localizedPricing = buildLocalizedPricing(acc.country || 'GB', subscriptionDetails?.currency || undefined);
    const addons = acc.wifiRadarAddon ? ['wifi_radar'] : [];
    const lifecycleOffers = evaluateAccountLifecycleOffers(acc, subscriptionDetails?.currency || undefined);

    return sendJson(
      res,
      200,
      {
        account_id: acc.id,
        email: acc.email,
        name: acc.name || '',
        plan: acc.plan || 'annual',
        status: acc.status || 'active',
        activation_code: null,
        licenseKey: acc.licenseKey,
        currency: localizedPricing.currencyCode,
        pricing: {
          ...localizedPricing,
          zeroFormatted: formatStripeAmount(0, localizedPricing.currency)
        },
        addons,
        addon_pricing: {
          wifi_radar: {
            annualFormatted: localizedPricing.wifiRadarAnnualFormatted,
            annualMonthlyEqFormatted: localizedPricing.wifiRadarAnnualMonthlyEqFormatted,
            sixMonthFormatted: localizedPricing.wifiRadarSixMonthFormatted,
            monthlyFormatted: localizedPricing.wifiRadarMonthlyFormatted
          }
        },
        current_period_end: currentPeriodEnd,
        cancel_at_period_end: cancelAtPeriodEnd,
        has_stripe: Boolean(acc.stripe_customer_id),
        stripe_configured: Boolean(STRIPE_SECRET_KEY),
        stripe_publishable_key: STRIPE_PUBLISHABLE_KEY || null,
        payment_method: paymentMethod,
        billing_address: billingAddress,
        subscription_details: subscriptionDetails,
        devices: Array.isArray(acc.devices) ? acc.devices : [],
        devices_used: Array.isArray(acc.devices) ? acc.devices.length : 0,
        max_devices: getAccountDeviceLimit(acc),
        lifecycle_rescue: lifecycleOffers.lifecycle_rescue,
        annual_upgrade_bridge: lifecycleOffers.annual_upgrade_bridge,
        referral: {
          code: acc.referral_code || generateAccountReferralCode(acc.id, acc.email),
          share_url: `https://sweeprvpn.com/?ref=${encodeURIComponent(acc.referral_code || generateAccountReferralCode(acc.id, acc.email))}`,
          referrals_count: Number(acc.referrals_count || 0),
          bonus_days_earned: Number(acc.referral_bonus_days || 0),
          reward_days_per_referral: 30
        },
        review_feedback: {
          submitted: Boolean(acc.reviewSubmittedAt),
          rating: acc.reviewRating || null,
          bonus_credited: Boolean(acc.reviewBonusCredited)
        }
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  // CMO Automation 6: Abandoned Checkout Magic-Link Resume & 1-Click Unsubscribe Endpoints
  if (pathname === '/api/order/resume' && req.method === 'GET') {
    const token = String(urlObj.searchParams.get('token') || '').trim();
    const trial = urlObj.searchParams.get('trial') === '1';
    const parsed = verifyOrderResumeToken(token);
    if (!parsed || !parsed.email) {
      res.writeHead(302, { Location: trial ? '/order?plan=monthly&trial=1' : '/order?plan=annual', ...COMMON_SECURITY_HEADERS });
      return res.end();
    }
    const targetPlan = trial ? 'monthly' : (parsed.plan || 'annual');
    const redirectLocation = `/order?email=${encodeURIComponent(parsed.email)}&plan=${encodeURIComponent(targetPlan)}${trial ? '&trial=1' : ''}&resumed=1`;
    res.writeHead(302, { Location: redirectLocation, 'Cache-Control': 'no-store', ...COMMON_SECURITY_HEADERS });
    return res.end();
  }

  if (pathname === '/api/lead/unsubscribe' && (req.method === 'GET' || req.method === 'POST')) {
    const email = String(urlObj.searchParams.get('email') || '').trim().toLowerCase();
    const sig = String(urlObj.searchParams.get('sig') || '').trim();
    const validSig = isValidEmail(email) && sig && safeCompareStrings(sig, signLeadActionHmac('unsubscribe', email));
    if (!validSig) {
      return sendHtml(
        res,
        400,
        `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Invalid Unsubscribe Link — SWEEPR VPN</title></head><body style="font-family:system-ui,sans-serif;background:#f8fafc;color:#0f172a;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px"><div style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:28px;max-width:440px;text-align:center"><h1 style="font-size:20px;margin:0 0 8px">Invalid or Expired Unsubscribe Link</h1><p style="font-size:14px;color:#475569;margin:0 0 18px;line-height:1.5">We could not verify this unsubscribe signature. Please use the unsubscribe link from your original email or contact <!--email_off--><a href="mailto:support@sweeprvpn.com" style="color:#047857;font-weight:700">support@sweeprvpn.com</a><!--/email_off-->.</p><a href="/" style="display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:999px;background:#047857;color:#fff;font-weight:700;text-decoration:none;font-size:14px">Return to SWEEPR VPN</a><p style="font-size:12px;color:#64748b;margin:16px 0 0">SWEEPR VPN (UK Sole Trader)</p></div></body></html>`,
        { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
      );
    }

    const state = loadLifecycleAutomationState();
    state.unsubscribedEmails[email] = new Date().toISOString();
    saveLifecycleAutomationState(state);
    const acc = accountsByEmail.get(email);
    if (acc) {
      acc.marketingUnsubscribed = true;
      scheduleSaveRuntimeStateToDisk();
    }
    return sendHtml(
      res,
      200,
      `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Unsubscribed — SWEEPR VPN</title></head><body style="font-family:system-ui,sans-serif;background:#f8fafc;color:#0f172a;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px"><div style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:28px;max-width:440px;text-align:center"><h1 style="font-size:20px;margin:0 0 8px">You're Unsubscribed</h1><p style="font-size:14px;color:#475569;margin:0 0 18px;line-height:1.5">We have removed <strong>${escapeHtml(email)}</strong> from checkout reminder messages. Need assistance? Contact <!--email_off--><a href="mailto:support@sweeprvpn.com" style="color:#047857;font-weight:700">support@sweeprvpn.com</a><!--/email_off-->.</p><a href="/" style="display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:999px;background:#047857;color:#fff;font-weight:700;text-decoration:none;font-size:14px">Return to SWEEPR VPN</a><p style="font-size:12px;color:#64748b;margin:16px 0 0">SWEEPR VPN (UK Sole Trader)</p></div></body></html>`,
      { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
    );
  }

  // CMO Automation 8: Feedback Collection & Neutral Public Review Links (Compliance: never gate rewards/links on 5 stars)
  if (pathname === '/api/portal/review-feedback' && req.method === 'POST') {
    if (!isSameOriginOrTrusted(req)) return sendJson(res, 403, { error: 'forbidden_cross_site' }, {}, req);
    const sess = verifySessionCookie(req);
    if (!sess) return sendJson(res, 401, { error: 'unauthorized' }, {}, req);
    const acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    if (!acc) return sendJson(res, 404, { error: 'account_not_found' }, {}, req);

    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { error: 'payload_too_large' }, {}, req);
    const rating = Math.max(1, Math.min(5, parseInt(body?.rating, 10) || 5));
    const comment = String(body?.comment || '').trim().slice(0, 1200);
    acc.reviewRating = rating;
    acc.reviewSubmittedAt = new Date().toISOString();

    if (rating <= 4 && comment) {
      crm.createSupportTicket({
        project_id: 'vpn',
        email: acc.email,
        subject: `[Portal Feedback ${rating}/5 Stars] Customer Experience Note`,
        message: comment,
        os: 'web_portal'
      }).catch(() => {});
    }
    scheduleSaveRuntimeStateToDisk();

    return sendJson(
      res,
      200,
      {
        ok: true,
        rating,
        bonus_credited: false,
        current_period_end: acc.current_period_end,
        external_review_links: {
          trustpilot: 'https://uk.trustpilot.com/evaluate/sweeprvpn.com',
          google_play: 'https://play.google.com/store/apps/details?id=com.sweepr.vpn',
          alternativeto: 'https://alternativeto.net/software/sweepr-vpn/about/'
        },
        message:
          rating <= 4
            ? 'Thank you for your honest feedback! Our engineering team has logged your note, and if you would also like to share an independent public review, links are below.'
            : 'Thank you for your feedback! If you would like to share an independent public review on Trustpilot, Google Play, or AlternativeTo, links are below.'
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  // CMO Automation 2: Trial-to-Paid & Zero-Handshake Activation Lifecycle Sweep Endpoint
  if (pathname === '/api/lifecycle/run-sweeps' && (req.method === 'POST' || req.method === 'GET')) {
    const isLocalhost = isDirectLocalhostSocket(req);
    if (!hasValidCrmServiceKey(req) && !isLocalhost) {
      return sendJson(res, 401, { ok: false, error: 'unauthorized' }, {}, req);
    }
    const dryRun = urlObj.searchParams.get('dry_run') === '1';
    const result = await runLifecycleAutomationSweeps({ dryRun });
    return sendJson(res, 200, result, { 'Cache-Control': 'no-store' }, req);
  }

  // Customer Portal 1-Click Add-on Upgrade ("wifi_radar")
  if (pathname === '/api/portal/purchase-addon' && req.method === 'POST') {
    if (!isSameOriginOrTrusted(req)) return sendJson(res, 403, { error: 'forbidden_cross_site' }, {}, req);
    const sess = verifySessionCookie(req);
    if (!sess) return sendJson(res, 401, { error: 'unauthorized' }, {}, req);
    const acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    if (!acc) return sendJson(res, 404, { error: 'account_not_found' }, {}, req);
    if (acc.status !== 'active') {
      return sendJson(res, 402, { error: 'Active SWEEPR VPN Pro subscription required to attach an add-on.' }, {}, req);
    }

    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { error: 'payload_too_large' }, {}, req);
    const addon = String(body?.addon || 'wifi_radar').trim().toLowerCase();
    if (addon !== 'wifi_radar') {
      return sendJson(res, 400, { error: 'unsupported_addon' }, {}, req);
    }

    if (acc.wifiRadarAddon) {
      return sendJson(res, 200, { ok: true, addons: ['wifi_radar'], already_active: true }, {}, req);
    }

    if (STRIPE_SECRET_KEY && acc.stripe_subscription_id && acc.stripe_subscription_id.startsWith('sub_')) {
      try {
        const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`);
        const firstPrice = sub.items?.data?.[0]?.price;
        const interval = firstPrice?.recurring?.interval || (acc.plan === 'annual' ? 'year' : 'month');
        const intervalCount = firstPrice?.recurring?.interval_count || (acc.plan === 'six_month' ? 6 : 1);
        const currency = firstPrice?.currency || 'gbp';
        const tierPricing = buildLocalizedPricing(acc.country || 'GB', currency);
        const unitAmount =
          interval === 'year'
            ? tierPricing.wifiRadarAnnualAmount
            : intervalCount === 6
            ? tierPricing.wifiRadarSixMonthAmount
            : tierPricing.wifiRadarMonthlyAmount;

        const radarProductId = await getStripeWifiRadarProductId();
        await stripeRequest('POST', `subscriptions/${encodeURIComponent(sub.id)}`, {
          items: [
            ...(sub.items?.data || []).map((it) => ({ id: it.id })),
            {
              price_data: {
                currency,
                product: radarProductId,
                unit_amount: unitAmount,
                recurring: {
                  interval,
                  ...(intervalCount > 1 ? { interval_count: intervalCount } : {})
                }
              }
            }
          ],
          metadata: {
            ...(sub.metadata || {}),
            wifi_radar: 'true',
            addons: 'wifi_radar'
          },
          proration_behavior: 'always_invoice',
          payment_behavior: 'error_if_incomplete'
        });
      } catch (err) {
        return sendJson(res, 402, { error: err.message || 'Payment failed for add-on upgrade.' }, {}, req);
      }
    } else if (STRIPE_SECRET_KEY) {
      return sendJson(
        res,
        402,
        {
          error: 'addon_requires_recurring_subscription',
          message: '1-click add-on billing requires an active recurring card subscription. Please use the checkout page to add Wi-Fi Radar.'
        },
        {},
        req
      );
    }

    acc.wifiRadarAddon = true;
    acc.entitlements = buildVpnEntitlements(true);
    scheduleSaveRuntimeStateToDisk();
    crm.syncSubscription({
      email: acc.email,
      name: acc.name || undefined,
      country: acc.country || 'GB',
      plan: acc.plan || 'annual',
      status: acc.status,
      stripe_customer_id: acc.stripe_customer_id,
      stripe_subscription_id: acc.stripe_subscription_id,
      activation_code: acc.activation_code,
      license_key: acc.licenseKey,
      addons: ['wifi_radar'],
      notes: 'Add-on activated: wifi_radar'
    }).catch(() => {});

    return sendJson(res, 200, { ok: true, addons: ['wifi_radar'] }, {}, req);
  }

  // Customer Portal Cancel Subscription at Period End
  if (pathname === '/api/portal/cancel-subscription' && req.method === 'POST') {
    if (!isSameOriginOrTrusted(req)) return sendJson(res, 403, { error: 'forbidden_cross_site' }, {}, req);
    const sess = verifySessionCookie(req);
    if (!sess) return sendJson(res, 401, { error: 'unauthorized' }, {}, req);
    const acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    if (!acc || acc.status !== 'active') {
      return sendJson(res, 400, { error: 'No active subscription found to cancel.' }, {}, req);
    }

    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { error: 'payload_too_large' }, {}, req);
    const reason = String(body?.reason || 'unspecified').trim().slice(0, 120);

    if (STRIPE_SECRET_KEY && acc.stripe_subscription_id && acc.stripe_subscription_id.startsWith('sub_')) {
      try {
        await stripeRequest('POST', `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`, {
          cancel_at_period_end: true,
          metadata: {
            cancel_reason: reason
          }
        });
      } catch (err) {
        console.error('[portal] stripe cancel_at_period_end error:', err.message);
      }
    }

    acc.cancel_at_period_end = true;
    acc.current_period_end = acc.current_period_end || Date.now() + 30 * 86400 * 1000;
    scheduleSaveRuntimeStateToDisk();
    crm.syncSubscription({
      email: acc.email,
      name: acc.name || undefined,
      country: acc.country || 'GB',
      plan: acc.plan || 'annual',
      status: acc.status,
      stripe_customer_id: acc.stripe_customer_id,
      stripe_subscription_id: acc.stripe_subscription_id,
      cancel_at_period_end: true,
      cancel_reason: reason,
      skip_invoice: true,
      addons: acc.wifiRadarAddon ? ['wifi_radar'] : [],
      notes: `Scheduled cancellation at period end (${reason})`
    }).catch(() => {});
    crm.reportBillingEvent({
      email: acc.email,
      account_id: acc.id,
      stripe_customer_id: acc.stripe_customer_id,
      event_type: 'cancellation_scheduled',
      provider: 'portal',
      source: 'customer_portal',
      external_event_id: `vpn_portal_cancel_${acc.id || acc.email}_${Math.floor(Date.now() / 60000)}`,
      external_subscription_id: acc.stripe_subscription_id,
      plan: acc.plan || 'annual',
      cancel_at_period_end: true,
      effective_at: acc.current_period_end
        ? Math.floor(acc.current_period_end / 1000)
        : Math.floor(Date.now() / 1000),
      reason,
      actor: 'user',
    }).catch(() => {});

    return sendJson(
      res,
      200,
      {
        ok: true,
        status: acc.status,
        cancel_at_period_end: true,
        current_period_end: acc.current_period_end
      },
      {},
      req
    );
  }

  // Automation A5 (Churn Shield): Customer Portal 1-Click Cancel Save Offer (Pause 30d or Switch to Annual)
  if (pathname === '/api/portal/save-offer' && req.method === 'POST') {
    if (!isSameOriginOrTrusted(req)) return sendJson(res, 403, { error: 'forbidden_cross_site' }, {}, req);
    const sess = verifySessionCookie(req);
    if (!sess) return sendJson(res, 401, { error: 'unauthorized' }, {}, req);
    const acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    if (!acc || acc.status !== 'active') {
      return sendJson(res, 400, { error: 'No active subscription found.' }, {}, req);
    }
    let action = 'pause_30d';
    try {
      const raw = await readRawBody(req, 4096);
      const parsed = raw ? JSON.parse(raw) : {};
      if (
        parsed.action === 'switch_annual' ||
        parsed.action === 'upgrade_annual_lock' ||
        parsed.action === 'pause_30d'
      ) {
        action = parsed.action;
      }
    } catch {}

    if (action === 'pause_30d') {
      const resumeUnix = Math.floor((Date.now() + 30 * 86400 * 1000) / 1000);
      if (STRIPE_SECRET_KEY && acc.stripe_subscription_id && acc.stripe_subscription_id.startsWith('sub_')) {
        try {
          await stripeRequest('POST', `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`, {
            'pause_collection[behavior]': 'void',
            'pause_collection[resumes_at]': resumeUnix
          });
        } catch {}
      }
      acc.paused_until = resumeUnix * 1000;
      acc.cancel_at_period_end = false;
      scheduleSaveRuntimeStateToDisk();
      crm.syncSubscription({
        email: acc.email,
        name: acc.name || undefined,
        country: acc.country || 'GB',
        plan: acc.plan || 'annual',
        status: acc.status,
        addons: acc.wifiRadarAddon ? ['wifi_radar'] : [],
        notes: 'Customer activated 30-day billing pause via Churn Shield Save Modal'
      }).catch(() => {});
      return sendJson(
        res,
        200,
        {
          ok: true,
          action: 'pause_30d',
          paused_until: acc.paused_until,
          message: 'Your billing has been paused for 30 days at £0.00. Your account and WireGuard configs remain saved.'
        },
        {},
        req
      );
    }

    // Real Stripe Subscription Item Upgrade to Annual Price-Lock (£74.99/yr) + Free Smart-TV Shield (Year 1)
    if (STRIPE_SECRET_KEY && acc.stripe_subscription_id && acc.stripe_subscription_id.startsWith('sub_')) {
      try {
        const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`);
        const firstItem = sub.items?.data?.[0];
        const currency = firstItem?.price?.currency || 'gbp';
        const tierPricing = buildLocalizedPricing(acc.country || 'GB', currency);
        const productId = await getStripeProductId();
        if (firstItem?.id && productId) {
          await stripeRequest('POST', `subscriptions/${encodeURIComponent(sub.id)}`, {
            cancel_at_period_end: false,
            items: [
              {
                id: firstItem.id,
                price_data: {
                  currency,
                  product: productId,
                  unit_amount: tierPricing.annualAmount,
                  recurring: { interval: 'year' }
                }
              }
            ],
            metadata: {
              ...(sub.metadata || {}),
              plan: 'annual',
              wifi_radar: 'true',
              addons: 'wifi_radar',
              upgraded_via: action
            },
            proration_behavior: 'create_prorations'
          });
        }
      } catch (err) {
        console.warn('[portal/save-offer] Stripe item upgrade warning:', err?.message || err);
      }
    }

    acc.plan = 'annual';
    acc.wifiRadarAddon = true;
    acc.entitlements = buildVpnEntitlements(true);
    acc.cancel_at_period_end = false;
    acc.current_period_end = Date.now() + 366 * 86400 * 1000;
    scheduleSaveRuntimeStateToDisk();
    crm.syncSubscription({
      email: acc.email,
      name: acc.name || undefined,
      country: acc.country || 'GB',
      plan: 'annual',
      status: acc.status,
      addons: ['wifi_radar'],
      notes: `Customer upgraded to Annual Price-Lock Plan (£74.99/yr Save 50% + Free Year-1 Wi-Fi Radar) via ${action}`
    }).catch(() => {});
    const tierPricing = buildLocalizedPricing(acc.country || 'GB');
    return sendJson(
      res,
      200,
      {
        ok: true,
        action,
        plan: 'annual',
        addons: ['wifi_radar'],
        message: `Your subscription has been upgraded to the Annual Price-Lock Plan (${tierPricing.annualFormatted}/year • ${tierPricing.annualMonthlyEqFormatted}/mo equivalent) with SWEEPR Wi-Fi Radar & Smart-TV Shield included free!`
      },
      {},
      req
    );
  }

  // Customer Portal Reactivate Subscription
  if (pathname === '/api/portal/reactivate-subscription' && req.method === 'POST') {
    if (!isSameOriginOrTrusted(req)) return sendJson(res, 403, { error: 'forbidden_cross_site' }, {}, req);
    const sess = verifySessionCookie(req);
    if (!sess) return sendJson(res, 401, { error: 'unauthorized' }, {}, req);
    const acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    if (!acc || acc.status !== 'active') {
      return sendJson(res, 400, { error: 'No active subscription found.' }, {}, req);
    }

    if (STRIPE_SECRET_KEY && acc.stripe_subscription_id && acc.stripe_subscription_id.startsWith('sub_')) {
      try {
        await stripeRequest('POST', `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`, {
          cancel_at_period_end: false
        });
      } catch (err) {
        return sendJson(res, 400, { error: err.message || 'Failed to reactivate subscription.' }, {}, req);
      }
    }

    acc.cancel_at_period_end = false;
    scheduleSaveRuntimeStateToDisk();
    crm.syncSubscription({
      email: acc.email,
      name: acc.name || undefined,
      country: acc.country || 'GB',
      plan: acc.plan || 'annual',
      status: acc.status,
      addons: acc.wifiRadarAddon ? ['wifi_radar'] : [],
      notes: 'Customer reactivated subscription'
    }).catch(() => {});

    return sendJson(
      res,
      200,
      {
        ok: true,
        status: acc.status,
        cancel_at_period_end: false,
        current_period_end: acc.current_period_end || null
      },
      {},
      req
    );
  }

  // Customer Portal Billing Portal Redirect / Session
  if (pathname === '/api/billing-portal' && (req.method === 'GET' || req.method === 'POST')) {
    if (!isSameOriginOrTrusted(req)) {
      if (req.method === 'POST') return sendJson(res, 403, { error: 'forbidden_cross_site' }, {}, req);
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8', ...COMMON_SECURITY_HEADERS });
      return res.end('Forbidden (cross-site)');
    }
    const sess = verifySessionCookie(req);
    if (!sess) {
      if (req.method === 'POST') return sendJson(res, 401, { error: 'unauthorized' }, {}, req);
      res.writeHead(302, { Location: '/login', ...COMMON_SECURITY_HEADERS });
      return res.end();
    }
    const acc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
    if (STRIPE_SECRET_KEY && acc?.stripe_customer_id) {
      try {
        const portalSession = await stripeRequest('POST', 'billing_portal/sessions', {
          customer: acc.stripe_customer_id,
          return_url: `${resolveTrustedOrigin(req)}/dashboard`
        });
        if (portalSession?.url) {
          if (req.method === 'POST') return sendJson(res, 200, { url: portalSession.url }, {}, req);
          res.writeHead(302, { Location: portalSession.url, ...COMMON_SECURITY_HEADERS });
          return res.end();
        }
      } catch {}
    }
    if (req.method === 'POST') return sendJson(res, 200, { url: '/dashboard' }, {}, req);
    res.writeHead(302, { Location: '/dashboard', ...COMMON_SECURITY_HEADERS });
    return res.end();
  }

  // App Version & Forced/Flexible Update Check Endpoint (Desktop, Android, iOS)
  if ((pathname === '/api/vpn/version' || pathname === '/v1/updates/latest.json') && (req.method === 'GET' || req.method === 'HEAD')) {
    if (!checkRateLimit(req, 'vpn_version', 60, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const isNewerSemver = (latestVer, currentVer) => {
      const parse = (v) =>
        String(v || '0.0.0')
          .trim()
          .replace(/^v/i, '')
          .split(/[.-]/)
          .slice(0, 3)
          .map((n) => parseInt(n, 10) || 0);
      const [lMaj = 0, lMin = 0, lPat = 0] = parse(latestVer);
      const [cMaj = 0, cMin = 0, cPat = 0] = parse(currentVer);
      if (lMaj !== cMaj) return lMaj > cMaj;
      if (lMin !== cMin) return lMin > cMin;
      return lPat > cPat;
    };
    const rawPlatform = String(urlObj.searchParams.get('platform') || 'windows').trim().toLowerCase();
    const currentVersion = String(urlObj.searchParams.get('current_version') || urlObj.searchParams.get('version') || '').trim();
    const desktopLatest = String(process.env.LATEST_VPN_DESKTOP_VERSION || process.env.LATEST_APP_VERSION || '2.6.0').trim();
    const desktopMin = String(process.env.MIN_VPN_DESKTOP_VERSION || process.env.MIN_APP_VERSION || '2.6.0').trim();
    const androidLatest = String(process.env.LATEST_VPN_ANDROID_VERSION || process.env.LATEST_ANDROID_VERSION || '2.5.3').trim();
    const androidMin = String(process.env.MIN_VPN_ANDROID_VERSION || process.env.MIN_ANDROID_VERSION || '2.5.3').trim();
    const forceEnv = process.env.FORCE_VPN_UPDATE === 'true' || process.env.FORCE_APP_UPDATE === 'true';

    const isAndroid = rawPlatform === 'android';
    const latestVersion = isAndroid ? androidLatest : desktopLatest;
    const minVersion = isAndroid ? androidMin : desktopMin;
    const updateAvailable = currentVersion ? isNewerSemver(latestVersion, currentVersion) : false;
    const forceUpdate = currentVersion
      ? isNewerSemver(minVersion, currentVersion) || (forceEnv && updateAvailable)
      : forceEnv;

    return sendJson(
      res,
      200,
      {
        ok: true,
        version: latestVersion,
        latest_version: latestVersion,
        min_version: minVersion,
        android_version: androidLatest,
        android_min_version: androidMin,
        update_available: updateAvailable,
        force_update: forceUpdate,
        notes:
          process.env.LATEST_VPN_NOTES ||
          'Security enhancements, faster WireGuard throughput, and stability improvements.',
        url: 'https://sweeprvpn.com/download?platform=' + encodeURIComponent(rawPlatform || 'windows'),
        play_store_url: 'https://play.google.com/store/apps/details?id=com.sweepr.vpn',
        market_uri: 'market://details?id=com.sweepr.vpn',
        pub_date: new Date().toISOString()
      },
      { 'Cache-Control': 'public, max-age=300' },
      req
    );
  }

  // VPN server list: only real servers from VPN_NODES (no secrets are ever sent)
  if (pathname === '/api/vpn/servers' && req.method === 'GET') {
    if (!checkRateLimit(req, 'vpn_servers', 60, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const nodes = loadVpnNodes();
    const servers = await Promise.all(nodes.map(async (n) => {
      const h = await nodeHealth(n);
      return {
        code: n.code,
        country: n.country,
        city: n.city,
        flag: n.flag,
        online: Boolean(h),
        endpoint: n.ip ? `${n.ip}:${n.port || 51820}` : undefined,
        endpoint_host: String(n.hostname || n.host || n.ip || '').trim() || undefined,
        public_key: String(n.public_key || '').trim() || undefined,
        devices: h ? h.devices : null,
        probe_ms: h?.probeMs ?? null,
        p99_ms: h?.p99Ms ?? null
      };
    }));
    return sendJson(res, 200, { ok: true, servers }, {}, req);
  }

  // VPN connect: checks the licence, registers this device's WireGuard public key on the
  // chosen server and returns the details the app needs to open the tunnel.
  // Nothing about browsing is logged anywhere; the server only stores the key and its tunnel address.
  if (pathname === '/api/vpn/connect' && req.method === 'POST') {
    if (!checkRateLimit(req, 'vpn_connect', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded', message: 'Too many attempts. Please wait a minute.' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const publicKey = String(body?.public_key || '').trim();
    const rawCode = String(body?.server_code || '').trim().toUpperCase(); const serverCode = rawCode === 'CH-ZRH-01' ? 'SE-STO-01' : rawCode;
    if (!/^[A-Za-z0-9+/]{42}[AEIMQUYcgkosw480]=$/.test(publicKey)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_public_key' }, {}, req);
    }
    const licence = await resolveVpnLicence(String(body?.activation_code || body?.license_key || '').trim(), body?.email, body?.device_id);
    if (licence && licence.valid === false && licence.reason === 'device_limit_reached') {
      const maxDev = licence.maxDevices || MAX_DEVICES_PER_ACCOUNT;
      return sendJson(res, 403, { ok: false, error: 'device_limit_reached', message: `You have reached the ${maxDev}-device limit on your SWEEPR VPN Pro subscription. Please remove a device from your Customer Portal first.` }, {}, req);
    }
    if (!licence || licence.valid === false) {
      return sendJson(res, 401, { ok: false, error: 'licence_required', message: 'Enter your license key to connect. It is in your order email.' }, {}, req);
    }
    const node = await selectHealthyNodeForRegion(loadVpnNodes(), serverCode);
    if (!node) {
      return sendJson(res, 404, { ok: false, error: 'server_unavailable', message: 'That location is not available right now. Please pick another.' }, {}, req);
    }
    try {
      const r = await callNodeAgent(node, 'POST', '/peers', { public_key: publicKey, licence: licence.id });
      const pinnedPubKey = String(node.public_key || '').trim();
      const agentPubKey = String(r.public_key || '').trim();
      if (pinnedPubKey && agentPubKey && pinnedPubKey !== agentPubKey) {
        throw new Error('node_public_key_mismatch');
      }
      const serverPubKey = pinnedPubKey || agentPubKey;
      if (!/^[A-Za-z0-9+/]{42}[AEIMQUYcgkosw480]=$/.test(serverPubKey)) {
        throw new Error('invalid_server_public_key');
      }
      const assignedAddress = String(r.address || '').trim();
      if (!/^\d{1,3}(?:\.\d{1,3}){3}\/\d{1,2}$/.test(assignedAddress)) {
        throw new Error('invalid_assigned_address');
      }
      const acrShield = body?.acr_shield !== undefined ? Boolean(body?.acr_shield) : Boolean(body?.dns_shield);
      const nodeHasIpv6 = Boolean(node.ipv6);
      const ipv6Dns = Boolean(body?.ipv6_dns) && nodeHasIpv6;
      const assignedDns = acrShield
        ? (ipv6Dns ? '10.64.0.1, 1.1.1.2, 2606:4700:4700::1112' : '10.64.0.1, 1.1.1.2')
        : (ipv6Dns ? '10.64.0.1, 1.1.1.1, 2606:4700:4700::1111' : '10.64.0.1, 1.1.1.1');
      const resolvedHost = String(node.hostname || node.host || node.ip).trim();
      const endpointHost = (body?.prefer_hostname && (node.hostname || node.host)) ? resolvedHost : (node.ip || resolvedHost);
      return sendJson(res, 200, {
        ok: true,
        endpoint: `${endpointHost}:${node.port || 51820}`,
        endpoint_host: resolvedHost,
        server_public_key: serverPubKey,
        address: assignedAddress,
        dns: assignedDns,
        mtu: 1380,
        acr_shield: acrShield,
        allowed_ips: nodeHasIpv6 ? '0.0.0.0/0, ::/0' : '0.0.0.0/0',
        server: { code: node.code, country: node.country, city: node.city, flag: node.flag }
      }, {}, req);
    } catch (e) {
      return sendJson(res, 502, { ok: false, error: 'server_unreachable', message: 'That location is not responding. Please try another.' }, {}, req);
    }
  }

  // Mobile & Web WireGuard profile generator (iOS / Android / macOS / Linux .conf + QR SVG)
  if (pathname === '/api/vpn/wireguard-config' && req.method === 'POST') {
    if (!checkRateLimit(req, 'vpn_wg_config', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded', message: 'Too many requests. Please wait a minute.' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const rawKey = String(body?.activation_code || body?.license_key || '').trim();
    const rawCode = String(body?.server_code || 'UK-LON-01').trim().toUpperCase();
    const serverCode = rawCode === 'CH-ZRH-01' ? 'SE-STO-01' : rawCode;
    const licence = await resolveVpnLicence(rawKey, body?.email, body?.device_id);
    if (licence && licence.valid === false && licence.reason === 'device_limit_reached') {
      const maxDev = licence.maxDevices || MAX_DEVICES_PER_ACCOUNT;
      return sendJson(res, 403, { ok: false, error: 'device_limit_reached', message: `You have reached the ${maxDev}-device limit on your SWEEPR VPN Pro subscription. Please remove a device from your Customer Portal first.` }, {}, req);
    }
    if (!licence || licence.valid === false) {
      return sendJson(res, 401, { ok: false, error: 'licence_required', message: 'Please enter a valid active SWEEPR Pro license key.' }, {}, req);
    }
    const nodes = loadVpnNodes();
    const node = (await selectHealthyNodeForRegion(nodes, serverCode)) || nodes[0];
    if (!node) {
      return sendJson(res, 404, { ok: false, error: 'server_unavailable', message: 'That location is temporarily unavailable.' }, {}, req);
    }
    try {
      const { publicKey, privateKey } = crypto.generateKeyPairSync('x25519');
      const jwk = privateKey.export({ format: 'jwk' });
      const clientPrivateKey = Buffer.from(jwk.d, 'base64url').toString('base64');
      const clientPublicKey = Buffer.from(jwk.x, 'base64url').toString('base64');

      const r = await callNodeAgent(node, 'POST', '/peers', { public_key: clientPublicKey, licence: licence.id });
      const pinnedPubKey = String(node.public_key || '').trim();
      const agentPubKey = String(r.public_key || '').trim();
      if (pinnedPubKey && agentPubKey && pinnedPubKey !== agentPubKey) {
        throw new Error('node_public_key_mismatch');
      }
      const serverPubKey = pinnedPubKey || agentPubKey;
      const assignedAddress = String(r.address || '10.64.0.2/32').trim();
      const acrShield = body?.acr_shield !== undefined ? Boolean(body?.acr_shield) : Boolean(body?.dns_shield);
      const nodeHasIpv6 = Boolean(node.ipv6);
      const ipv6Dns = Boolean(body?.ipv6_dns) && nodeHasIpv6;
      const assignedDns = acrShield
        ? (ipv6Dns ? '10.64.0.1, 1.1.1.2, 2606:4700:4700::1112' : '10.64.0.1, 1.1.1.2')
        : (ipv6Dns ? '10.64.0.1, 1.1.1.1, 2606:4700:4700::1111' : '10.64.0.1, 1.1.1.1');
      const resolvedHost = String(node.hostname || node.host || node.ip).trim();
      const endpointHost = (body?.prefer_hostname && (node.hostname || node.host)) ? resolvedHost : (node.ip || resolvedHost);
      const useStealth443 = Boolean(body?.stealth_443 || body?.stealth);
      const wgPort = useStealth443 ? 443 : (node.port || 51820);
      const endpoint = `${endpointHost}:${wgPort}`;
      const lanBypass = Boolean(body?.lan_bypass);
      const allowedIps = lanBypass
        ? ('1.0.0.0/8, 2.0.0.0/7, 4.0.0.0/6, 8.0.0.0/7, 10.64.0.0/16, 11.0.0.0/8, 12.0.0.0/6, 16.0.0.0/4, 32.0.0.0/3, 64.0.0.0/2, 128.0.0.0/3, 160.0.0.0/5, 168.0.0.0/6, 172.0.0.0/12, 172.32.0.0/11, 172.64.0.0/10, 172.128.0.0/9, 173.0.0.0/8, 174.0.0.0/7, 176.0.0.0/4, 192.0.0.0/9, 192.128.0.0/11, 192.160.0.0/13, 192.169.0.0/16, 192.170.0.0/15, 192.172.0.0/14, 192.176.0.0/12, 192.192.0.0/10, 193.0.0.0/8, 194.0.0.0/7, 196.0.0.0/6, 200.0.0.0/5, 208.0.0.0/4' + (nodeHasIpv6 ? ', 2000::/3' : ''))
        : (nodeHasIpv6 ? '0.0.0.0/0, ::/0' : '0.0.0.0/0');

      const configText = [
        '[Interface]',
        `PrivateKey = ${clientPrivateKey}`,
        `Address = ${assignedAddress}`,
        `DNS = ${assignedDns}`,
        'MTU = 1380',
        '',
        '[Peer]',
        `PublicKey = ${serverPubKey}`,
        `AllowedIPs = ${allowedIps}`,
        `Endpoint = ${endpoint}`,
        'PersistentKeepalive = 25',
        ''
      ].join('\n');

      const qrText = [
        '[Interface]',
        `PrivateKey = ${clientPrivateKey}`,
        `Address = ${assignedAddress}`,
        `DNS = ${assignedDns}`,
        'MTU = 1380',
        '',
        '[Peer]',
        `PublicKey = ${serverPubKey}`,
        `AllowedIPs = ${nodeHasIpv6 ? '0.0.0.0/0, ::/0' : '0.0.0.0/0'}`,
        `Endpoint = ${endpoint}`,
        'PersistentKeepalive = 25',
        ''
      ].join('\n');

      const qrSvg = renderWireGuardQrSvg(qrText);
      return sendJson(res, 200, {
        ok: true,
        filename: `sweepr-${node.code.toLowerCase()}.conf`,
        config_text: configText,
        qr_svg: qrSvg,
        lan_bypass: lanBypass,
        acr_shield: acrShield,
        stealth_443: useStealth443,
        address: assignedAddress,
        dns: assignedDns,
        endpoint,
        endpoint_host: resolvedHost,
        server: { code: node.code, country: node.country, city: node.city, flag: node.flag }
      }, {}, req);
    } catch (e) {
      return sendJson(res, 502, { ok: false, error: 'server_unreachable', message: 'Could not register mobile WireGuard peer on that location. Please try another country.' }, {}, req);
    }
  }

  // Short-lived single-use ticket for Apple .mobileconfig download (avoids passing license_key in GET URL query string)
  if (pathname === '/api/vpn/apple-mobileconfig-ticket' && req.method === 'POST') {
    if (!checkRateLimit(req, 'vpn_mobileconfig_ticket', 20, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    let rawKey = String(body?.activation_code || body?.license_key || body?.key || '').trim();
    let emailHint = String(body?.email || '').trim();
    if (!rawKey) {
      const sess = verifySessionCookie(req);
      if (sess) {
        const sessAcc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
        if (sessAcc && (sessAcc.status === 'active' || sessAcc.status === 'trialing')) {
          rawKey = String(sessAcc.licenseKey || sessAcc.activation_code || '').trim();
          if (!emailHint) emailHint = String(sessAcc.email || '');
        }
      }
    }
    const licence = await resolveVpnLicence(rawKey, emailHint, body?.device_id);
    if (!licence || licence.valid === false) {
      return sendJson(res, 401, { ok: false, error: 'licence_required', message: 'Please enter a valid active SWEEPR Pro license key.' }, {}, req);
    }
    const ticket = `mcfg_${crypto.randomBytes(18).toString('base64url')}`;
    setBoundedMap(appleMobileconfigTickets, ticket, {
      key: rawKey,
      email: emailHint,
      deviceId: String(body?.device_id || '').trim(),
      serverCode: String(body?.server_code || 'UK-LON-01').trim().toUpperCase(),
      dnsShield: body?.dns_shield,
      stealth443: Boolean(body?.stealth_443 || body?.stealth),
      expiresAt: Date.now() + 60 * 1000
    });
    return sendJson(
      res,
      200,
      {
        ok: true,
        ticket,
        url: `/api/vpn/apple-mobileconfig?ticket=${encodeURIComponent(ticket)}`
      },
      { 'Cache-Control': 'no-store' },
      req
    );
  }

  // Apple iOS / macOS Configuration Profile Generator (.mobileconfig) (Item 7)
  if (pathname === '/api/vpn/apple-mobileconfig' && (req.method === 'GET' || req.method === 'POST')) {
    if (!checkRateLimit(req, 'vpn_mobileconfig', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = req.method === 'POST' ? await readJsonBody(req) : {};
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const ticketParam = String(urlObj.searchParams.get('ticket') || body?.ticket || '').trim();
    const ticketEntry = ticketParam ? appleMobileconfigTickets.get(ticketParam) : null;
    if (ticketParam) {
      appleMobileconfigTickets.delete(ticketParam);
      if (!ticketEntry || Date.now() > ticketEntry.expiresAt) {
        return sendJson(res, 401, { ok: false, error: 'expired_ticket', message: 'This download link has expired. Please try again.' }, {}, req);
      }
    }
    let rawKey = String(ticketEntry?.key || body?.activation_code || body?.license_key || urlObj.searchParams.get('key') || urlObj.searchParams.get('code') || '').trim();
    let emailHint = String(ticketEntry?.email || body?.email || urlObj.searchParams.get('email') || '').trim();
    if (!rawKey) {
      const sess = verifySessionCookie(req);
      if (sess) {
        const sessAcc = accountsById.get(sess.accountId) || (sess.email ? accountsByEmail.get(sess.email) : null);
        if (sessAcc && (sessAcc.status === 'active' || sessAcc.status === 'trialing')) {
          rawKey = String(sessAcc.licenseKey || sessAcc.activation_code || '').trim();
          if (!emailHint) emailHint = String(sessAcc.email || '');
        }
      }
    }
    const rawCode = String(ticketEntry?.serverCode || body?.server_code || urlObj.searchParams.get('server_code') || 'UK-LON-01').trim().toUpperCase();
    const serverCode = rawCode === 'CH-ZRH-01' ? 'SE-STO-01' : rawCode;
    const rawDnsShield = String(ticketEntry?.dnsShield ?? body?.dns_shield ?? urlObj.searchParams.get('dns_shield') ?? '1').trim().toLowerCase();
    const dnsShieldEnabled = rawDnsShield !== '0' && rawDnsShield !== 'false';
    const useStealth443 = Boolean(ticketEntry?.stealth443 || body?.stealth_443 || body?.stealth || urlObj.searchParams.get('stealth_443') === '1');
    const licence = await resolveVpnLicence(rawKey, emailHint, ticketEntry?.deviceId || body?.device_id || urlObj.searchParams.get('device_id'));
    if (licence && licence.valid === false && licence.reason === 'device_limit_reached') {
      const maxDev = licence.maxDevices || MAX_DEVICES_PER_ACCOUNT;
      return sendJson(res, 403, { ok: false, error: 'device_limit_reached', message: `You have reached the ${maxDev}-device limit on your SWEEPR VPN Pro subscription. Please remove a device from your Customer Portal first.` }, {}, req);
    }
    if (!licence || licence.valid === false) {
      return sendJson(res, 401, { ok: false, error: 'licence_required', message: 'Please enter a valid active SWEEPR Pro license key.' }, {}, req);
    }
    const nodes = loadVpnNodes();
    const node = (await selectHealthyNodeForRegion(nodes, serverCode)) || nodes[0];
    if (!node) {
      return sendJson(res, 404, { ok: false, error: 'server_unavailable' }, {}, req);
    }
    try {
      const { privateKey } = crypto.generateKeyPairSync('x25519');
      const jwk = privateKey.export({ format: 'jwk' });
      const clientPrivateKey = Buffer.from(jwk.d, 'base64url').toString('base64');
      const clientPublicKey = Buffer.from(jwk.x, 'base64url').toString('base64');
      const r = await callNodeAgent(node, 'POST', '/peers', { public_key: clientPublicKey, licence: licence.id });
      const serverPubKey = String(node.public_key || r.public_key || '').trim();
      const assignedAddress = String(r.address || '10.64.0.2/32').trim();
      const assignedDns = dnsShieldEnabled ? '10.64.0.1, 1.1.1.2' : '10.64.0.1, 1.1.1.1';
      const endpoint = `${node.ip}:${useStealth443 ? 443 : (node.port || 51820)}`;
      const wgConf = `[Interface]\nPrivateKey = ${clientPrivateKey}\nAddress = ${assignedAddress}\nDNS = ${assignedDns}\nMTU = 1380\n\n[Peer]\nPublicKey = ${serverPubKey}\nAllowedIPs = ${node.ipv6 ? '0.0.0.0/0, ::/0' : '0.0.0.0/0'}\nEndpoint = ${endpoint}\nPersistentKeepalive = 25`;
      const uuidProfile = crypto.randomUUID().toUpperCase();
      const uuidVpn = crypto.randomUUID().toUpperCase();
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadDisplayName</key>
  <string>SWEEPR VPN (${escapeHtml(node.city)}, ${escapeHtml(node.country)})</string>
  <key>PayloadIdentifier</key>
  <string>com.sweeprvpn.profile.${escapeHtml(node.code.toLowerCase())}</string>
  <key>PayloadOrganization</key>
  <string>SWEEPR VPN</string>
  <key>PayloadRemovalDisallowed</key>
  <false/>
  <key>PayloadType</key>
  <string>Configuration</string>
  <key>PayloadUUID</key>
  <string>${uuidProfile}</string>
  <key>PayloadVersion</key>
  <integer>1</integer>
  <key>PayloadContent</key>
  <array>
    <dict>
      <key>PayloadDescription</key>
      <string>Configures SWEEPR VPN WireGuard 10Gbps tunnel and Smart-TV DNS Shield</string>
      <key>PayloadDisplayName</key>
      <string>SWEEPR VPN — ${escapeHtml(node.city)}</string>
      <key>PayloadIdentifier</key>
      <string>com.sweeprvpn.wg.${escapeHtml(node.code.toLowerCase())}</string>
      <key>PayloadType</key>
      <string>com.apple.vpn.managed</string>
      <key>PayloadUUID</key>
      <string>${uuidVpn}</string>
      <key>PayloadVersion</key>
      <integer>1</integer>
      <key>UserDefinedName</key>
      <string>SWEEPR VPN (${escapeHtml(node.city)})</string>
      <key>VPNType</key>
      <string>VPN</string>
      <key>VPNSubType</key>
      <string>com.wireguard.ios</string>
      <key>VPN</key>
      <dict>
        <key>AuthenticationMethod</key>
        <string>Password</string>
        <key>RemoteAddress</key>
        <string>${escapeHtml(endpoint)}</string>
      </dict>
      <key>VendorConfig</key>
      <dict>
        <key>WgQuickConfig</key>
        <string>${escapeHtml(wgConf)}</string>
      </dict>
    </dict>
  </array>
</dict>
</plist>`;
      res.writeHead(200, {
        'Content-Type': 'application/x-apple-aspen-config; charset=utf-8',
        'Content-Disposition': `attachment; filename="sweepr-vpn-${node.code.toLowerCase()}.mobileconfig"`,
        'Cache-Control': 'no-store',
        ...COMMON_SECURITY_HEADERS
      });
      return res.end(xml);
    } catch (e) {
      return sendJson(res, 502, { ok: false, error: 'server_unreachable', message: 'Could not generate Apple profile right now.' }, {}, req);
    }
  }

  // Self-Service Lost License Key Recovery by Email (Item 8)
  if (pathname === '/api/vpn/resend-key' && req.method === 'POST') {
    if (req.headers.cookie && !isSameOriginOrTrusted(req)) {
      return sendJson(res, 403, { ok: false, error: 'forbidden_cross_site' }, {}, req);
    }
    if (!checkRateLimit(req, 'resend_key', 10, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded', message: 'Too many requests. Please wait a minute and try again.' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const email = normalizeEmail(body?.email);
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_email', message: 'Please enter a valid email address.' }, {}, req);
    }

    let localAcc = accountsByEmail.get(email);
    if (!localAcc && STRIPE_SECRET_KEY) {
      try {
        const custList = await stripeRequest('GET', 'customers', { email, limit: 5 });
        for (const cust of custList.data || []) {
          if (cust.deleted) continue;
          const subs = await stripeRequest('GET', 'subscriptions', { customer: cust.id, status: 'all', limit: 5 });
          const activeSub = (subs.data || []).find((s) => s.status === 'active' || s.status === 'trialing' || s.status === 'past_due');
          if (activeSub) {
            localAcc = upsertLocalAccount({
              email,
              name: cust.name || '',
              stripeCustomerId: cust.id,
              subscriptionId: activeSub.id,
              plan: activeSub.metadata?.plan || 'annual',
              wifiRadarAddon: activeSub.metadata?.wifi_radar === 'true',
              status: 'active'
            });
            break;
          }
        }
      } catch {}
    }

    if (!localAcc) {
      try {
        const crmLookup = await crm.portalLookup({ email });
        if (crmLookup && crmLookup.ok && crmLookup.license_key) {
          localAcc = upsertLocalAccount({
            email,
            name: crmLookup.name || '',
            plan: crmLookup.plan || 'annual',
            status: 'active'
          });
          if (crmLookup.license_key) {
            licenses.delete(localAcc.licenseKey);
            localAcc.licenseKey = String(crmLookup.license_key).trim().toUpperCase();
            licenses.set(localAcc.licenseKey, localAcc);
          }
          scheduleSaveRuntimeStateToDisk();
        }
      } catch {}
    }

    const isSyntheticTestEmail =
      email.endsWith('.test') ||
      email.endsWith('.local') ||
      email.endsWith('.example') ||
      email.endsWith('@example.com') ||
      email === 'demo@sweeprvpn.com' ||
      email === 'test@sweeprvpn.com';
    let emailed = isSyntheticTestEmail;
    if (localAcc && localAcc.status === 'active' && !isSyntheticTestEmail) {
      if (!localAcc.licenseKey) localAcc.licenseKey = generateHighEntropyLicenseKey();
      const licenseKey = localAcc.licenseKey;
      licenses.set(licenseKey, localAcc);
      crm.syncSubscription({
        email: localAcc.email,
        name: localAcc.name || undefined,
        country: localAcc.country || 'GB',
        plan: localAcc.plan || 'annual',
        status: 'active',
        stripe_customer_id: localAcc.stripe_customer_id || undefined,
        stripe_subscription_id: localAcc.stripe_subscription_id || undefined,
        license_key: licenseKey,
        addons: localAcc.wifiRadarAddon ? ['wifi_radar'] : [],
        notes: 'Resend Key Sync'
      }).catch(() => {});
      const subject = 'Your SWEEPR VPN Pro License Key';
      const textBody = `Hi ${localAcc.name || 'there'},\n\nHere is your active SWEEPR VPN Pro subscription license key (up to 3 devices — desktop or mobile):\n\nFull Product License Key: ${licenseKey}\nRegistered Email: ${email}\n\nPaste ${licenseKey} into the license key field inside SWEEPR VPN to unlock all 8 global locations and Smart-TV shields.\n\nBest regards,\nSWEEPR VPN Support (UK Sole Trader)`;
      const htmlBody = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:520px;margin:0 auto;padding:28px 24px;color:#0f172a;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px">
  <h2 style="margin:0 0 8px;font-size:21px;font-weight:800;color:#0f172a">Your SWEEPR VPN Pro License Key</h2>
  <p style="margin:0 0 18px;font-size:14px;color:#475569">Hi ${escapeHtml(localAcc.name || 'there')}, here is your active SWEEPR VPN Pro subscription key (up to 3 devices &mdash; desktop or mobile):</p>
  <div style="background:#f0fdf4;border:2px dashed #10b981;border-radius:12px;padding:18px;text-align:center;margin:18px 0">
    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#047857;margin-bottom:6px">Full Product License Key (Paste in App)</div>
    <div style="font-family:monospace;font-size:19px;font-weight:800;color:#0f172a;letter-spacing:1px">${escapeHtml(licenseKey)}</div>
  </div>
  <p style="margin:0;font-size:13px;color:#64748b;line-height:1.5">Copy <strong>${escapeHtml(licenseKey)}</strong> and paste it into the license key box in SWEEPR VPN to unlock protection immediately.</p>
</div>`;

      // 1. Try Resend HTTPS API if configured
      const resendKey = String(process.env.RESEND_API_KEY || '').trim();
      if (resendKey) {
        try {
          const r = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
              from: process.env.EMAIL_FROM || 'SWEEPR VPN <onboarding@resend.dev>',
              to: [email],
              subject,
              text: textBody,
              html: htmlBody
            })
          });
          if (r.ok) emailed = true;
        } catch {}
      }

      // 2. Direct Zero-Dependency Gmail SMTPS (Port 465 via node:tls)
      if (!emailed) {
        const smtpUser = (process.env.SMTP_GMAIL_USER || '').trim().replace(/^["']|["']$/g, '') ||
          decryptServerVault(ENCRYPTED_SMTP_USER);
        const smtpPass = (process.env.SMTP_GMAIL_PASS || '').trim().replace(/\s+/g, '').replace(/^["']|["']$/g, '') ||
          decryptServerVault(ENCRYPTED_SMTP_PASS);
        if (smtpUser && smtpPass) {
          try {
            await new Promise((resolve, reject) => {
              const sock = tls.connect(465, 'smtp.gmail.com', { servername: 'smtp.gmail.com', timeout: 9000 });
              let step = 0;
              let buf = '';
              const boundary = '----=_Part_SWEEPR_' + Date.now().toString(36);
              const mime = [
                `From: "SWEEPR VPN" <${smtpUser}>`,
                `To: <${email}>`,
                `Subject: =?UTF-8?B?${Buffer.from(subject, 'utf8').toString('base64')}?=`,
                `Date: ${new Date().toUTCString()}`,
                'MIME-Version: 1.0',
                `Content-Type: multipart/alternative; boundary="${boundary}"`,
                '',
                `--${boundary}`,
                'Content-Type: text/plain; charset="UTF-8"',
                'Content-Transfer-Encoding: base64',
                '',
                Buffer.from(textBody, 'utf8').toString('base64').replace(/(.{76})/g, '$1\r\n'),
                '',
                `--${boundary}`,
                'Content-Type: text/html; charset="UTF-8"',
                'Content-Transfer-Encoding: base64',
                '',
                Buffer.from(htmlBody, 'utf8').toString('base64').replace(/(.{76})/g, '$1\r\n'),
                '',
                `--${boundary}--`,
                '.',
                ''
              ].join('\r\n');
              const fail = (err) => { try { sock.destroy(); } catch {} reject(err); };
              sock.on('timeout', () => fail(new Error('SMTP timeout')));
              sock.on('error', fail);
              sock.on('data', (chunk) => {
                buf += chunk.toString('utf8');
                const lines = buf.split('\r\n');
                buf = lines.pop() || '';
                for (const line of lines) {
                  if (!line || (line.length >= 4 && line[3] === '-')) continue;
                  const code = parseInt(line.slice(0, 3), 10);
                  if (code >= 400) return fail(new Error(line));
                  if (step === 0 && code === 220) { step = 1; sock.write('EHLO sweeprvpn.com\r\n'); }
                  else if (step === 1 && code === 250) { step = 2; sock.write('AUTH LOGIN\r\n'); }
                  else if (step === 2 && code === 334) { step = 3; sock.write(Buffer.from(smtpUser, 'utf8').toString('base64') + '\r\n'); }
                  else if (step === 3 && code === 334) { step = 4; sock.write(Buffer.from(smtpPass, 'utf8').toString('base64') + '\r\n'); }
                  else if (step === 4 && code === 235) { step = 5; sock.write(`MAIL FROM:<${smtpUser}>\r\n`); }
                  else if (step === 5 && code === 250) { step = 6; sock.write(`RCPT TO:<${email}>\r\n`); }
                  else if (step === 6 && code === 250) { step = 7; sock.write('DATA\r\n'); }
                  else if (step === 7 && code === 354) { step = 8; sock.write(mime + '\r\n'); }
                  else if (step === 8 && code === 250) { step = 9; sock.write('QUIT\r\n'); try { sock.end(); } catch {} resolve(true); }
                }
              });
            });
            emailed = true;
          } catch {}
        }
      }
    }

    if (!emailed) {
      try {
        const crmRes = await crm.sendOtp(email);
        if (crmRes && crmRes.otpSent) emailed = true;
      } catch {}
    }

    // Anti-enumeration defense: Return uniform confirmation regardless of account existence
    return sendJson(res, 200, {
      ok: true,
      sent: true,
      message: `If an active SWEEPR VPN Pro subscription is registered to ${email}, we have sent your activation code & license details.`
    }, {}, req);
  }

  // Wi-Fi device scanning now runs inside the desktop app (it can only see the customer's own network).
  if (pathname === '/api/vpn/scan') {
    return sendJson(res, 410, { ok: false, error: 'moved_to_app' }, {}, req);
  }

  // VPN Funnel & Telemetry Events
  if (pathname === '/api/vpn/telemetry' && req.method === 'POST') {
    if (!checkRateLimit(req, 'telemetry', 30, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readJsonBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const data = await crm.reportTelemetryEvent(body);
    return sendJson(res, 200, data, {}, req);
  }

  // First-Party Privacy-Safe Store & Installer Click Telemetry (P1-1)
  if (pathname === '/api/telemetry' && req.method === 'POST') {
    if (!checkRateLimit(req, 'web_telemetry', 60, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    let body;
    try {
      const raw = await readRawBody(req, 8192);
      const parsed = JSON.parse(raw, (key, value) => {
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
          return undefined;
        }
        return value;
      });
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return sendJson(res, 400, { ok: false, error: 'invalid_json' }, { 'Cache-Control': 'no-store' }, req);
      }
      body = parsed;
    } catch (err) {
      if (err && err.statusCode === 413) {
        return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
      }
      return sendJson(res, 400, { ok: false, error: 'invalid_json' }, { 'Cache-Control': 'no-store' }, req);
    }
    try {
      const rawEvent = (typeof body.event_name === 'string' ? body.event_name : typeof body.event === 'string' ? body.event : 'telemetry_event').replace(/[^a-zA-Z0-9_.-]/g, '_').slice(0, 64) || 'telemetry_event';
      const category = (typeof body.category === 'string' ? body.category : 'funnel').replace(/[^a-zA-Z0-9_.-]/g, '_').slice(0, 32) || 'funnel';
      const rawProps = body && typeof body.properties === 'object' && !Array.isArray(body.properties) && body.properties ? body.properties : {};
      const safeProps = {};
      for (const k of ['cta', 'platform', 'source_page', 'target', 'plan', 'button_text']) {
        if (typeof rawProps[k] === 'string' && rawProps[k] !== '') {
          safeProps[k] = rawProps[k].slice(0, 180);
        }
      }
      try {
        fs.mkdirSync(RUNTIME_STATE_DIR, { recursive: true });
        fs.appendFileSync(
          TOOL_TELEMETRY_LOG_FILE,
          JSON.stringify({ ts: Date.now(), event_name: rawEvent, category, properties: safeProps }) + '\n',
          'utf8'
        );
      } catch {}
      Promise.resolve(crm.reportTelemetryEvent({
        event_name: rawEvent,
        event_type: rawEvent,
        category,
        platform: safeProps.platform || undefined,
        properties: safeProps,
        metadata: safeProps
      })).catch(() => {});
      return sendJson(res, 200, { ok: true }, { 'Cache-Control': 'no-store' }, req);
    } catch {
      if (!res.headersSent) {
        return sendJson(res, 400, { ok: false, error: 'invalid_payload' }, { 'Cache-Control': 'no-store' }, req);
      }
      return res.end();
    }
  }

  // First-Party Privacy-Safe Uninstall Churn Diagnostic Feedback (P2-4)
  if (pathname === '/api/uninstall-feedback' && req.method === 'POST') {
    if (!checkRateLimit(req, 'uninstall_feedback', 15, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, { 'X-Robots-Tag': 'noindex, nofollow' }, req);
    }
    let body;
    try {
      const raw = await readRawBody(req, 4096);
      const parsed = JSON.parse(raw, (key, value) => {
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
          return undefined;
        }
        return value;
      });
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return sendJson(res, 400, { ok: false, error: 'invalid_json' }, { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }, req);
      }
      body = parsed;
    } catch (err) {
      if (err && err.statusCode === 413) {
        return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, { 'X-Robots-Tag': 'noindex, nofollow' }, req);
      }
      return sendJson(res, 400, { ok: false, error: 'invalid_json' }, { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }, req);
    }
    try {
      const ALLOWED_REASONS = new Set(['too_slow', 'missing_location', 'connection_drops', 'app_issue', 'price', 'no_longer_needed', 'other']);
      const rawReason = (typeof body.reason === 'string' ? body.reason : 'other').trim().toLowerCase();
      const reason = ALLOWED_REASONS.has(rawReason) ? rawReason : 'other';
      const os = (typeof body.os === 'string' ? body.os : 'unknown').replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 24) || 'unknown';
      const version = (typeof body.version === 'string' ? body.version : '').replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 24) || 'unknown';
      const note = (typeof body.note === 'string' ? body.note : '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, 400);
      const entry = { ts: Date.now(), reason, os, version, ...(note ? { note } : {}) };
      try {
        fs.mkdirSync(RUNTIME_STATE_DIR, { recursive: true });
        fs.appendFileSync(UNINSTALL_FEEDBACK_LOG_FILE, JSON.stringify(entry) + '\n', 'utf8');
      } catch {}
      Promise.resolve(crm.reportTelemetryEvent({
        event_name: 'client_uninstall_feedback',
        event_type: 'client_uninstall_feedback',
        category: 'retention',
        platform: os,
        properties: { reason, version, has_note: Boolean(note) },
        metadata: { reason, version, has_note: Boolean(note) }
      })).catch(() => {});
      return sendJson(res, 200, { ok: true }, { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }, req);
    } catch {
      if (!res.headersSent) {
        return sendJson(res, 400, { ok: false, error: 'invalid_payload' }, { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }, req);
      }
      return res.end();
    }
  }

  // Catch-all for unmatched /api/* or /v1/* requests (e.g. GET probes to POST-only API routes)
  if (pathname.startsWith('/api/') || pathname.startsWith('/v1/')) {
    return sendJson(
      res,
      405,
      { ok: false, error: 'method_not_allowed' },
      { Allow: 'GET, POST, OPTIONS', 'X-Robots-Tag': 'noindex, nofollow' },
      req
    );
  }

  const lowerPathname = pathname.toLowerCase();
  const isOrderRoute = lowerPathname === '/order' || lowerPathname === '/checkout';
  const isLoginRoute = lowerPathname === '/login' || lowerPathname === '/dashboard';
  const isNoIndexUtilityRoute =
    lowerPathname === '/welcome' ||
    lowerPathname === '/welcome.html' ||
    lowerPathname === '/uninstall' ||
    lowerPathname === '/uninstall.html';

  if (ROUTE_ALIASES[lowerPathname]) {
    pathname = '/' + ROUTE_ALIASES[lowerPathname];
  } else if (!path.extname(pathname)) {
    const candidate = path.resolve(__dirname, '.' + pathname + '.html');
    if (candidate.startsWith(SAFE_STATIC_ROOT) && fs.existsSync(candidate)) {
      pathname = pathname + '.html';
    }
  }

  // Block dotfiles (.env, .git, etc.) and internal server modules (server.mjs, sweepr-client.mjs)
  const pathSegments = pathname.split('/').filter(Boolean);
  const baseName = path.basename(pathname).toLowerCase();
  const ext = path.extname(pathname).toLowerCase();
  const filePath = path.resolve(__dirname, '.' + pathname);

  if (
    !filePath.startsWith(SAFE_STATIC_ROOT) ||
    pathSegments.some((seg) => seg.startsWith('.')) ||
    BLOCKED_STATIC_FILES.has(baseName) ||
    !ALLOWED_STATIC_EXTENSIONS.has(ext)
  ) {
    send404Html(res, pathname);
    return;
  }

  if (ext === '.exe') {
    fs.stat(filePath, (statErr, stats) => {
      if (statErr || !stats.isFile()) {
        send404Html(res, pathname);
        return;
      }
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/vnd.microsoft.portable-executable',
        'Content-Disposition': `attachment; filename="${path.basename(filePath)}"`,
        'Content-Length': stats.size,
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'X-Robots-Tag': 'noindex, nofollow',
        ...COMMON_SECURITY_HEADERS
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const exeStream = fs.createReadStream(filePath);
      req.on('close', () => exeStream.destroy());
      exeStream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
      exeStream.pipe(res);
    });
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      send404Html(res, pathname);
      return;
    }

    const isAppEmbed = ext === '.html' && !isOrderRoute && !isLoginRoute && !isNoIndexUtilityRoute && urlObj.searchParams.get('app') === '1';
    const cacheKey = `${filePath}:${stats.mtimeMs}:${stats.size}`;

    const serveBuffer = (rawBuf, cacheEntry = null) => {
      let content = rawBuf;
      let redirectLocation = cacheEntry?.redirect301 ?? null;

      if (ext === '.html' && !isOrderRoute && !isLoginRoute && !isNoIndexUtilityRoute) {
        if (!cacheEntry || isAppEmbed) {
          let htmlStr = rawBuf.toString('utf8');
          if (
            /^\/(solutions|setup|vs|guides)\//i.test(pathname) &&
            /<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(htmlStr)
          ) {
            const canonMatch = htmlStr.match(/<link\s+rel=["']canonical["']\s+href=["']https?:\/\/sweeprvpn\.com(\/[^"']*)["']/i);
            const reqClean = pathname.replace(/\.html$/i, '');
            if (canonMatch && canonMatch[1] && canonMatch[1] !== reqClean) {
              redirectLocation = canonMatch[1];
              if (cacheEntry) cacheEntry.redirect301 = redirectLocation;
            }
          }
          if (redirectLocation) {
            res.writeHead(301, {
              Location: redirectLocation,
              'Cache-Control': 'public, max-age=3600',
              ...COMMON_SECURITY_HEADERS
            });
            res.end();
            return;
          }
          if (isAppEmbed) {
            htmlStr = htmlStr
              .replace(/<link\b[^>]*googletagmanager\.com[^>]*>\s*/gi, '')
              .replace(/<script\b[^>]*googletagmanager\.com[^>]*>[\s\S]*?<\/script>\s*/gi, '')
              .replace(/<script\b[^>]*>(?:(?!<\/script>)[\s\S])*?\bgtag\s*\((?:(?!<\/script>)[\s\S])*?<\/script>\s*/gi, '');
            const appGuardCss = `<style id="sweepr-app-embed-guard">a[href*="/order"],a[href*="/pricing"],a[href*="/download"],a[href*="play.google.com"],a[href*="sweeprvpn.apk"]{display:none!important;}</style>`;
            if (/<head[^>]*>/i.test(htmlStr)) {
              htmlStr = htmlStr.replace(/<head[^>]*>/i, (m) => `${m}\n  ${appGuardCss}`);
            }
            content = Buffer.from(htmlStr, 'utf8');
          }
        } else if (redirectLocation) {
          res.writeHead(301, {
            Location: redirectLocation,
            'Cache-Control': 'public, max-age=3600',
            ...COMMON_SECURITY_HEADERS
          });
          res.end();
          return;
        }
      }

      const isNegotiableHtml =
        ext === '.html' &&
        !isOrderRoute &&
        !isLoginRoute &&
        !isNoIndexUtilityRoute &&
        !isAppEmbed &&
        !redirectLocation &&
        !/^(prototype-|sweepr-motion-review|sweepr-vpn-scorecard|popup-alternatives|ui-ux-audit-mockups)/i.test(baseName) &&
        (req.method === 'GET' || req.method === 'HEAD');
      const serveMarkdown = isNegotiableHtml && prefersMarkdown(req.headers['accept']);

      if (serveMarkdown) {
        if (cacheEntry && cacheEntry.mdRaw) {
          content = cacheEntry.mdRaw;
        } else {
          content = Buffer.from(htmlToMarkdown(rawBuf.toString('utf8')), 'utf8');
          if (cacheEntry) cacheEntry.mdRaw = content;
        }
      }

      const headers = {
        'Content-Type': serveMarkdown ? 'text/markdown; charset=utf-8' : MIME_TYPES[ext] || 'application/octet-stream',
        ...COMMON_SECURITY_HEADERS
      };
      if (isNegotiableHtml) {
        headers['Vary'] = 'Accept, Accept-Encoding';
      }
      if (isAppEmbed) {
        headers['X-Robots-Tag'] = 'noindex, nofollow';
        headers['Cache-Control'] = 'no-store, no-cache, must-revalidate';
      } else if (isOrderRoute) {
        headers['X-Robots-Tag'] = 'noindex, follow';
        headers['Cache-Control'] = 'no-store, no-cache, must-revalidate';
      } else if (isLoginRoute || isNoIndexUtilityRoute) {
        headers['X-Robots-Tag'] = 'noindex, nofollow';
        headers['Cache-Control'] = 'no-store, no-cache, must-revalidate';
      } else if (/^(prototype-|sweepr-motion-review|sweepr-vpn-scorecard|popup-alternatives|ui-ux-audit-mockups)/i.test(baseName)) {
        headers['X-Robots-Tag'] = 'noindex, nofollow';
        headers['Cache-Control'] = 'no-store, no-cache, must-revalidate';
      } else if (urlObj.searchParams.has('v') && ['.css', '.js', '.svg', '.png', '.webp', '.avif', '.ico', '.woff2', '.woff', '.ttf'].includes(ext)) {
        headers['Cache-Control'] = 'public, max-age=31536000, immutable';
      } else if (/^(favicon|logo-|padlock-favicon|icon-)/i.test(baseName) || ext === '.ico' || ext === '.js' || ext === '.css') {
        headers['Cache-Control'] = 'public, max-age=0, must-revalidate';
      } else if (['.svg', '.png', '.webp', '.avif', '.woff2', '.woff', '.ttf'].includes(ext)) {
        headers['Cache-Control'] = 'public, max-age=300, stale-while-revalidate=3600';
      } else if (ext === '.xml' || ext === '.txt') {
        headers['Cache-Control'] = 'public, max-age=3600, stale-while-revalidate=86400';
        if (baseName === 'pad.xml') headers['X-Robots-Tag'] = 'noindex, follow';
      } else if (ext === '.html') {
        headers['Cache-Control'] = 'public, max-age=300, s-maxage=1800, stale-while-revalidate=86400';
      }

      // Conditional HTTP ETag (304 Not Modified)
      const cachedEtag = serveMarkdown ? cacheEntry?.mdEtag : cacheEntry?.etag;
      const etagPrefix = serveMarkdown ? 'md-' : '';
      const etag =
        (!isAppEmbed && cachedEtag) ||
        `W/"${etagPrefix}${content.length.toString(16)}-${crypto.createHash('md5').update(content).digest('hex').slice(0, 16)}"`;
      if (!isAppEmbed && cacheEntry) {
        if (serveMarkdown && !cacheEntry.mdEtag) cacheEntry.mdEtag = etag;
        else if (!serveMarkdown && !cacheEntry.etag) cacheEntry.etag = etag;
      }
      headers['ETag'] = etag;

      const ifNoneMatch = req.headers['if-none-match'];
      if (ifNoneMatch && (ifNoneMatch === etag || ifNoneMatch === '*' || ifNoneMatch.includes(etag))) {
        res.writeHead(304, headers);
        res.end();
        return;
      }

      // Transparent Brotli & Gzip compression (cached per file version for sub-millisecond TTFB)
      const isHead = req.method === 'HEAD';
      const compressible = /^(text\/|application\/(javascript|json|xml)|image\/svg\+xml)/i.test(headers['Content-Type'] || '');
      const acceptEncoding = String(req.headers['accept-encoding'] || '');

      if (compressible && content.length > 512) {
        if (!headers['Vary']) headers['Vary'] = 'Accept-Encoding';
        if (/\bbr\b/i.test(acceptEncoding)) {
          try {
            let compressed = !isAppEmbed ? (serveMarkdown ? cacheEntry?.mdBr : cacheEntry?.br) : null;
            if (!compressed) {
              compressed = zlib.brotliCompressSync(content, {
                params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 }
              });
              if (!isAppEmbed && cacheEntry) {
                if (serveMarkdown) cacheEntry.mdBr = compressed;
                else cacheEntry.br = compressed;
              }
            }
            headers['Content-Encoding'] = 'br';
            headers['Content-Length'] = compressed.length;
            res.writeHead(200, headers);
            res.end(isHead ? undefined : compressed);
            return;
          } catch {}
        } else if (/\bgzip\b/i.test(acceptEncoding)) {
          try {
            let compressed = !isAppEmbed ? (serveMarkdown ? cacheEntry?.mdGz : cacheEntry?.gz) : null;
            if (!compressed) {
              compressed = zlib.gzipSync(content, { level: 6 });
              if (!isAppEmbed && cacheEntry) {
                if (serveMarkdown) cacheEntry.mdGz = compressed;
                else cacheEntry.gz = compressed;
              }
            }
            headers['Content-Encoding'] = 'gzip';
            headers['Content-Length'] = compressed.length;
            res.writeHead(200, headers);
            res.end(isHead ? undefined : compressed);
            return;
          } catch {}
        }
      }

      headers['Content-Length'] = content.length;
      res.writeHead(200, headers);
      res.end(isHead ? undefined : content);
    };

    const existingEntry = STATIC_COMPRESSED_CACHE.get(cacheKey);
    if (existingEntry) {
      return serveBuffer(existingEntry.raw, existingEntry);
    }

    fs.readFile(filePath, (err, rawContent) => {
      if (err) {
        send404Html(res, pathname);
        return;
      }
      const entry = { raw: rawContent, etag: '', br: null, gz: null, mdRaw: null, mdEtag: '', mdBr: null, mdGz: null, redirect301: null };
      if (
        ext === '.html' &&
        !isOrderRoute &&
        !isLoginRoute &&
        /^\/(solutions|setup|vs|guides)\//i.test(pathname) &&
        /<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(rawContent.toString('utf8'))
      ) {
        const canonMatch = rawContent.toString('utf8').match(/<link\s+rel=["']canonical["']\s+href=["']https?:\/\/sweeprvpn\.com(\/[^"']*)["']/i);
        const reqClean = pathname.replace(/\.html$/i, '');
        if (canonMatch && canonMatch[1] && canonMatch[1] !== reqClean) {
          entry.redirect301 = canonMatch[1];
        }
      }
      setBoundedMap(STATIC_COMPRESSED_CACHE, cacheKey, entry, MAX_STATIC_COMPRESSED_CACHE);
      serveBuffer(rawContent, entry);
    });
  });
});

server.headersTimeout = 15000;
server.requestTimeout = 30000;
server.keepAliveTimeout = 5000;
server.maxRequestsPerSocket = 100;

const IS_MAIN_MODULE = Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (IS_MAIN_MODULE) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`SWEEPR VPN server running at http://0.0.0.0:${PORT} (Live Stripe: ${IS_LIVE_STRIPE})`);
    const bootSweepTimer = setTimeout(() => {
      runLifecycleAutomationSweeps({ dryRun: false }).catch(() => {});
    }, 60 * 1000);
    if (typeof bootSweepTimer.unref === 'function') bootSweepTimer.unref();
    const periodicSweepInterval = setInterval(() => {
      runLifecycleAutomationSweeps({ dryRun: false }).catch(() => {});
    }, 6 * 3600 * 1000);
    if (typeof periodicSweepInterval.unref === 'function') periodicSweepInterval.unref();
  });
}
