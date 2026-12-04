/**
 * Sweepr VPN Navigation & GA4 Funnel Telemetry Engine (modeled on sweeprcleaner.com/nav.js & analytics.js)
 * Handles desktop dropdown flyout menus, mobile hamburger drawer navigation,
 * click-outside / Escape dismissal, mobile direct-install feedback, and GA4 funnel/bot/internal telemetry across all pages.
 */
(function initSweeprVpnTelemetry() {
  if (window.__SWEEPR_GA4_TELEMETRY_READY__) return;
  window.__SWEEPR_GA4_TELEMETRY_READY__ = true;

  const GA_ID = 'G-7D28EEMNXX';
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };

  // 1. Headless Bot, Cloud Crawler & First-Party Opt-Out Suppression
  try {
    const ua = navigator.userAgent || '';
    const isOptedOut = localStorage.getItem('sweepr_ga4_optout') === '1';
    const isHeadlessBot =
      navigator.webdriver === true ||
      /HeadlessChrome|PhantomJS|Playwright|Puppeteer|Selenium|Googlebot|bingbot|AhrefsBot|SemrushBot/i.test(ua) ||
      (window.outerWidth === 800 && window.outerHeight === 600 && /Linux/i.test(navigator.platform || ''));
    if (isHeadlessBot || isOptedOut) {
      window['ga-disable-' + GA_ID] = true;
      window.sweeprTrack = function () {};
      if (isHeadlessBot) return;
    }
  } catch (e) {}

  // 2. Internal / Developer Traffic Tagging (traffic_type = 'internal')
  try {
    const sp = new URLSearchParams(window.location.search || '');
    if (sp.get('internal') === '1' || sp.get('traffic_type') === 'internal') {
      localStorage.setItem('sweepr_internal_dev', '1');
    } else if (sp.get('internal') === '0') {
      localStorage.removeItem('sweepr_internal_dev');
    }
    const isInternalDev =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      localStorage.getItem('sweepr_internal_dev') === '1';
    if (isInternalDev) {
      window.gtag('set', 'user_properties', { traffic_type: 'internal' });
      window.gtag('config', GA_ID, { traffic_type: 'internal', send_page_view: false });
    }
  } catch (e) {}

  // 3. Persist first-touch / session UTM & cross-promo attribution
  function getAttributionParams() {
    try {
      const sp = new URLSearchParams(window.location.search || '');
      const utmSource = sp.get('utm_source');
      const utmMedium = sp.get('utm_medium');
      const utmCampaign = sp.get('utm_campaign');
      const ref = sp.get('ref');
      if (utmSource || utmMedium || utmCampaign || ref) {
        const stored = {
          utm_source: utmSource || '',
          utm_medium: utmMedium || '',
          utm_campaign: utmCampaign || '',
          ref: ref || ''
        };
        sessionStorage.setItem('sweepr_vpn_attribution', JSON.stringify(stored));
        return stored;
      }
      const raw = sessionStorage.getItem('sweepr_vpn_attribution');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {};
  }

  function detectClientPlatform(href) {
    const h = String(href || '').toLowerCase();
    if (h.includes('platform=macos') || h.includes('.dmg')) return 'macos';
    if (h.includes('platform=android') || h.includes('.apk') || h.includes('play.google.com')) return 'android';
    if (h.includes('platform=ios') || h.includes('.mobileconfig') || h.includes('/ios-app')) return 'ios';
    if (h.includes('platform=linux')) return 'linux';
    if (h.includes('platform=windows') || h.includes('.exe')) return 'windows';
    const ua = (navigator.userAgent || '').toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) return 'ios';
    if (ua.includes('android')) return 'android';
    if (ua.includes('mac os') || ua.includes('macintosh')) return 'macos';
    if (ua.includes('linux')) return 'linux';
    return 'windows';
  }

  window.sweeprTrack = function (eventName, params) {
    try {
      if (window['ga-disable-' + GA_ID]) return;
      const attr = getAttributionParams();
      const payload = Object.assign(
        {
          page_path: window.location.pathname,
          page_title: document.title
        },
        attr.utm_source ? { campaign_source: attr.utm_source } : {},
        attr.utm_medium ? { campaign_medium: attr.utm_medium } : {},
        attr.utm_campaign ? { campaign_name: attr.utm_campaign } : {},
        params || {}
      );
      window.gtag('event', eventName, payload);
    } catch (e) {}
  };

  window.sweeprSpringCopy = async function (btn, textToCopy, copiedLabel) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(String(textToCopy || ''));
      } else {
        const ta = document.createElement('textarea');
        ta.value = String(textToCopy || '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch (e) {}
    if (!btn) return;
    if (btn.__copyTimer) clearTimeout(btn.__copyTimer);
    const labelEl = btn.querySelector('.copy-btn-label');
    if (labelEl && !btn.dataset.origLabel) {
      btn.dataset.origLabel = labelEl.textContent;
    }
    btn.classList.add('is-copied');
    if (labelEl && copiedLabel) labelEl.textContent = copiedLabel;
    btn.__copyTimer = setTimeout(() => {
      btn.classList.remove('is-copied');
      if (labelEl && btn.dataset.origLabel) {
        labelEl.textContent = btn.dataset.origLabel;
      }
    }, 1800);
  };

  document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    if (path === '/pricing') {
      window.sweeprTrack('view_pricing', { source_page: document.referrer || 'direct' });
    }

    // Progressive Mockup 1 Craft Enhancements:
    // 1) Horizontal Edge-Scroll Fade Masks on wide comparison/telemetry tables
    try {
      const updateEdgeMask = (wrap) => {
        const hasOverflow = wrap.scrollWidth > wrap.clientWidth + 2;
        wrap.classList.toggle('has-overflow', hasOverflow);
        const atEnd = wrap.scrollLeft + wrap.clientWidth >= wrap.scrollWidth - 4;
        wrap.classList.toggle('is-scrolled-end', !hasOverflow || atEnd);
      };
      document.querySelectorAll('table').forEach((tbl) => {
        let wrap = tbl.closest('.edge-scroll-mask');
        if (!wrap && tbl.parentElement && tbl.parentElement.classList.contains('overflow-x-auto')) {
          wrap = tbl.parentElement;
          wrap.classList.add('edge-scroll-mask');
        } else if (!wrap && tbl.parentElement && !tbl.closest('[data-no-scroll-mask]')) {
          wrap = document.createElement('div');
          wrap.className = 'edge-scroll-mask';
          tbl.parentElement.insertBefore(wrap, tbl);
          wrap.appendChild(tbl);
        }
        if (wrap && !wrap.dataset.edgeMaskBound) {
          wrap.dataset.edgeMaskBound = '1';
          updateEdgeMask(wrap);
          wrap.addEventListener('scroll', () => updateEdgeMask(wrap), { passive: true });
          window.addEventListener('resize', () => updateEdgeMask(wrap), { passive: true });
        }
      });
    } catch (e) {}

    // 1b) Inject scoped runtime CSS for inline-dark pages missing style.css / tailwind.min.css
    try {
      if (!document.getElementById('sweepr-nav-runtime-css') && document.head) {
        const runtimeStyle = document.createElement('style');
        runtimeStyle.id = 'sweepr-nav-runtime-css';
        runtimeStyle.textContent = [
          '.sweepr-pre-wrap{position:relative}',
          '.sweepr-pre-wrap .sweepr-pre-copy{position:absolute;top:8px;right:8px;z-index:2;min-width:48px;min-height:48px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:6px 10px;border-radius:8px;border:1px solid rgba(148,163,184,.35);background:rgba(15,23,42,.92);color:#e2e8f0;font-size:11px;font-weight:600;cursor:pointer}',
          '.sweepr-pre-wrap .sweepr-pre-copy.is-copied{background:rgba(6,78,59,.95);color:#6ee7b7;border-color:rgba(16,185,129,.5)}',
          '.sweepr-pre-copy .copy-icon-stack{display:inline-grid;place-items:center;width:14px;height:14px}',
          '.sweepr-pre-copy .icon-copy,.sweepr-pre-copy .icon-check{grid-area:1/1;width:14px;height:14px}',
          '.sweepr-pre-copy .icon-copy{opacity:1}',
          '.sweepr-pre-copy .icon-check{opacity:0}',
          '.sweepr-pre-copy.is-copied .icon-copy{opacity:0}',
          '.sweepr-pre-copy.is-copied .icon-check{opacity:1}',
          '#mobileInstallHelperSheet{position:fixed;left:0;right:0;bottom:0;z-index:10001;background:#ffffff;color:#0f172a;border-top:1px solid #e2e8f0;border-radius:16px 16px 0 0;padding:16px;box-shadow:0 -12px 32px rgba(15,23,42,.22)}',
          '#mobileInstallHelperSheet.hidden{display:none!important}'
        ].join('\n');
        document.head.appendChild(runtimeStyle);
      }
    } catch (e) {}

    // 2) Spring-Swap Copy Buttons on technical WireGuard .conf / CLI <pre> code blocks
    try {
      document.querySelectorAll('pre').forEach((pre) => {
        if (pre.closest('[data-no-auto-copy]') || pre.parentElement?.classList.contains('sweepr-pre-wrap')) return;
        const txt = (pre.innerText || pre.textContent || '').trim();
        if (txt.length < 24 || (!txt.includes('\n') && txt.length < 48)) return;
        const wrap = document.createElement('div');
        wrap.className = 'sweepr-pre-wrap';
        pre.parentElement.insertBefore(wrap, pre);
        wrap.appendChild(pre);
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'copy-spring-btn sweepr-pre-copy';
        copyBtn.setAttribute('aria-label', 'Copy snippet to clipboard');
        copyBtn.innerHTML = `
          <span class="copy-icon-stack">
            <svg class="icon-copy" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            <svg class="icon-check" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
          </span>
          <span class="copy-btn-label">Copy</span>
        `;
        copyBtn.addEventListener('click', () => {
          window.sweeprSpringCopy(copyBtn, txt, 'Copied');
        });
        wrap.appendChild(copyBtn);
      });
    } catch (e) {}

    // Delegated Funnel Click Listener (Downloads, Checkout CTAs, Pricing Navigation)
    document.addEventListener(
      'click',
      (e) => {
        const target = e.target && e.target.closest ? e.target.closest('a, button') : null;
        if (!target) return;
        const href = target.getAttribute('href') || '';
        const text = (target.innerText || target.textContent || '').trim().slice(0, 60);

        // A. Installer / Download / Store CTA Clicks -> GA4 `file_download` + `installer_download` + first-party `/api/telemetry`
        const storeCtaAttr = target.getAttribute('data-store-cta') || '';
        const isPlayStore = href.includes('play.google.com/store/apps/details');
        const isMicrosoftStore = href.includes('apps.microsoft.com');
        const isDownloadOrStoreMatch =
          Boolean(storeCtaAttr) ||
          isPlayStore ||
          isMicrosoftStore ||
          target.hasAttribute('download') ||
          href === '/download' ||
          href.startsWith('/download?') ||
          href.startsWith('/download/') ||
          href.includes('SWEEPRVPN.exe') ||
          href.includes('SWEEPRVPN.dmg') ||
          href.includes('SWEEPRVPN.apk') ||
          href.includes('SWEEPRVPN.mobileconfig') ||
          target.id === 'downloadBtn';

        if (isDownloadOrStoreMatch) {
          const storeCta = storeCtaAttr || (isMicrosoftStore ? 'microsoft_store' : isPlayStore ? 'google_play' : '');
          const platform = isMicrosoftStore ? 'windows' : isPlayStore ? 'android' : detectClientPlatform(href);
          const extMap = { windows: 'exe', macos: 'dmg', android: 'apk', ios: 'mobileconfig', linux: 'conf' };
          const fileMap = {
            windows: 'SWEEPRVPN.exe',
            macos: 'SWEEPRVPN.dmg',
            android: 'SWEEPRVPN.apk',
            ios: 'SWEEPRVPN.mobileconfig',
            linux: 'sweepr-wg0.conf'
          };
          window.sweeprTrack('file_download', {
            file_name: isMicrosoftStore ? 'microsoft-store-XPFPBXXLLG7604' : isPlayStore ? 'google-play-com.sweepr.vpn' : (fileMap[platform] || 'SWEEPRVPN.exe'),
            file_extension: isMicrosoftStore ? 'microsoft_store' : isPlayStore ? 'play_store' : (extMap[platform] || 'exe'),
            link_url: href || '/download',
            link_text: text,
            platform: platform,
            source_page: window.location.pathname
          });
          window.sweeprTrack('installer_download', {
            platform: platform,
            cta: storeCta || 'direct_installer',
            button_text: text,
            link_url: href || '/download',
            source_page: window.location.pathname
          });

          const isBeaconTarget =
            target.matches('a[data-store-cta], a[href*="play.google.com"], a[href*="apps.microsoft.com"], a[download]') ||
            href.startsWith('/download/');
          if (isBeaconTarget && !window['ga-disable-' + GA_ID]) {
            try {
              const telemetryPayload = JSON.stringify({
                event_name: storeCta ? 'store_cta_click' : 'installer_download',
                category: 'funnel',
                properties: {
                  cta: storeCta || 'direct_installer',
                  platform: platform,
                  source_page: window.location.pathname,
                  target: href.slice(0, 180)
                }
              });
              let beaconSent = false;
              if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
                beaconSent = navigator.sendBeacon('/api/telemetry', new Blob([telemetryPayload], { type: 'application/json' }));
              }
              if (!beaconSent && typeof fetch === 'function') {
                fetch('/api/telemetry', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: telemetryPayload,
                  keepalive: true
                }).catch(() => {});
              }
            } catch {}
          }
        }
        // B. Order / Checkout CTA Clicks
        else if (href.startsWith('/order') || href.startsWith('/checkout')) {
          let plan = 'annual';
          if (href.includes('offer=intro') || href.includes('plan=intro') || href.includes('trial=1')) plan = 'monthly_intro';
          else if (href.includes('plan=monthly')) plan = 'monthly';
          else if (href.includes('plan=six_month') || href.includes('plan=6month')) plan = 'six_month';
          try {
            sessionStorage.setItem(
              'sweepr_diagnostic_context',
              JSON.stringify({
                sourcePath: window.location.pathname,
                h1: (document.querySelector('h1')?.textContent || '').trim().slice(0, 110),
                title: (document.title || '').trim().slice(0, 110),
                href: href,
                ts: Date.now()
              })
            );
          } catch {}
          window.sweeprTrack('checkout_cta_click', {
            plan: plan,
            button_text: text,
            link_url: href,
            source_page: window.location.pathname
          });
        }
        // C. Pricing Navigation Clicks
        else if (href === '/pricing' || href.startsWith('/pricing?')) {
          window.sweeprTrack('view_pricing_click', {
            button_text: text,
            source_page: window.location.pathname
          });
        }
      },
      { capture: true }
    );
  });
})();

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('navDropdownBtn');
  const menu = document.getElementById('navDropdownMenu');
  const chevron = document.getElementById('navDropdownChevron');

  if (btn && menu) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = menu.classList.contains('hidden');
      if (isHidden) {
        menu.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
        btn.classList.add('bg-emerald-50/80', 'text-emerald-700');
        if (chevron) chevron.classList.add('rotate-180');
      } else {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('bg-emerald-50/80', 'text-emerald-700');
        if (chevron) chevron.classList.remove('rotate-180');
      }
    });

    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('bg-emerald-50/80', 'text-emerald-700');
        if (chevron) chevron.classList.remove('rotate-180');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('bg-emerald-50/80', 'text-emerald-700');
        if (chevron) chevron.classList.remove('rotate-180');
      }
    });
  }

  // Mobile Hamburger Menu & Slide-Down Drawer Binding (Static HTML primary + dynamic fallback)
  const nav = document.querySelector('nav.glass-nav') || document.querySelector('nav.nav');
  if (nav) {
    const isDarkNav = nav.classList.contains('nav') && !nav.classList.contains('glass-nav');
    const brandLink = nav.querySelector('a[href="/"], a[href="/?home=1"]');
    if (brandLink) {
      brandLink.style.whiteSpace = 'nowrap';
      brandLink.style.flexShrink = '0';
    }

    if (isDarkNav && !document.getElementById('sweepr-dark-nav-drawer-css')) {
      const styleEl = document.createElement('style');
      styleEl.id = 'sweepr-dark-nav-drawer-css';
      styleEl.textContent = `
        @media (min-width: 768px) {
          #mobileNavBtn, #mobileNavBackdrop, #mobileNavDrawer, #mobileMenu { display: none !important; }
        }
        @media (max-width: 767px) {
          nav.nav .nav-links { display: none !important; }
          #mobileNavBtn { display: inline-flex !important; align-items: center; justify-content: center; min-width: 48px; min-height: 48px; width: 48px; height: 48px; border-radius: 10px; border: 1px solid #262b33; background: #181b1f; color: #f3f4f6; cursor: pointer; flex-shrink: 0; }
          #mobileNavBackdrop { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.55); z-index: 9998; }
          #mobileNavDrawer, #mobileMenu { position: fixed; left: 0; right: 0; top: 64px; background: #ffffff; color: #0f172a; border-bottom: 1px solid #e2e8f0; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.25); padding: 16px; max-height: calc(100vh - 64px); overflow-y: auto; z-index: 9999; }
          #mobileNavDrawer.hidden, #mobileNavBackdrop.hidden, #mobileMenu.hidden { display: none !important; }
          #mobileNavDrawer a, #mobileMenu a, #mobileNavDrawer .mobile-nav-link { color: #0f172a; text-decoration: none; min-height: 48px; min-width: 48px; display: flex; align-items: center; }
          #mobileNavIconClose.hidden, #mobileNavIconOpen.hidden { display: none !important; }
        }
      `;
      document.head.appendChild(styleEl);
    }

    let mobileBtn = document.getElementById('mobileNavBtn');
    if (!mobileBtn) {
      const btnParent = isDarkNav ? nav : (nav.children[nav.children.length - 1] || nav);
      mobileBtn = document.createElement('button');
      mobileBtn.type = 'button';
      mobileBtn.id = 'mobileNavBtn';
      mobileBtn.setAttribute('aria-label', 'Toggle navigation menu');
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.className = isDarkNav
        ? 'md:hidden inline-flex items-center justify-center'
        : 'md:hidden inline-flex items-center justify-center min-w-[48px] min-h-[48px] w-12 h-12 rounded-xl border border-gray-200 bg-white text-gray-800 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-colors cursor-pointer shrink-0 shadow-2xs';
      mobileBtn.innerHTML =
        '<svg id="mobileNavIconOpen" width="20" height="20" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M4 6h16M4 12h16M4 18h16"/></svg>' +
        '<svg id="mobileNavIconClose" width="20" height="20" class="w-5 h-5 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M6 18L18 6M6 6l12 12"/></svg>';
      btnParent.appendChild(mobileBtn);
    }

    let backdrop = document.getElementById('mobileNavBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'mobileNavBackdrop';
      backdrop.className = 'hidden md:hidden fixed inset-0 bg-slate-900/45 backdrop-blur-xs';
      backdrop.style.zIndex = '9998';
      backdrop.style.display = 'none';
      document.body.appendChild(backdrop);
    }

    let drawer = document.getElementById('mobileNavDrawer') || document.getElementById('mobileMenu');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'mobileNavDrawer';
      drawer.className =
        'hidden md:hidden fixed left-0 right-0 top-[72px] bg-white border-b border-gray-200 shadow-2xl px-4 py-4 max-h-[calc(100vh-72px)] overflow-y-auto';
      drawer.style.backgroundColor = '#ffffff';
      drawer.style.zIndex = '9999';
      drawer.style.display = 'none';
      drawer.innerHTML = `
        <div class="max-w-lg mx-auto space-y-3 text-left" style="background: var(--surface, #ffffff);">
          <div class="grid grid-cols-2 gap-2" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:12px;">
            <a href="/#features" class="mobile-nav-link min-h-[48px] flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-200 text-gray-900 font-bold text-sm no-underline" style="display:flex;align-items:center;min-height:48px;gap:8px;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;font-size:14px;">
              <svg class="w-4 h-4 text-emerald-700 shrink-0" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              <span>Features</span>
            </a>
            <a href="/pricing" class="mobile-nav-link min-h-[48px] flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-200 text-gray-900 font-bold text-sm no-underline" style="display:flex;align-items:center;min-height:48px;gap:8px;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-weight:700;font-size:14px;">
              <svg class="w-4 h-4 text-emerald-700 shrink-0" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h10l3 5-8 8-8-8 3-5z"/></svg>
              <span>Pricing</span>
            </a>
          </div>

          <div class="pt-1" style="margin-bottom:12px;">
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-gray-600 px-1 mb-1.5" style="font-size:11px;font-weight:800;text-transform:uppercase;color:#4b5563;margin-bottom:6px;">Free Privacy &amp; Speed Tools</div>
            <div class="space-y-1.5" style="display:flex;flex-direction:column;gap:6px;">
              <a href="/tools/leak-test" class="mobile-nav-link min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-white hover:bg-emerald-50 border border-gray-200 text-gray-900 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:10px 12px;border-radius:10px;border:1px solid #e2e8f0;">
                <div>
                  <div class="text-sm font-bold" style="font-size:14px;font-weight:700;">Free IP, DNS &amp; WebRTC Leak Test</div>
                  <div class="text-xs text-gray-600" style="font-size:12px;color:#4b5563;">Check if your real IP is visible in 5 seconds</div>
                </div>
                <span class="text-[10px] font-extrabold uppercase text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0" style="font-size:10px;font-weight:800;color:#047857;background:#ecfdf5;border:1px solid #a7f3d0;padding:2px 8px;border-radius:999px;">Free</span>
              </a>
              <a href="/tools/isp-throttling-test" class="mobile-nav-link min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-white hover:bg-emerald-50 border border-gray-200 text-gray-900 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:10px 12px;border-radius:10px;border:1px solid #e2e8f0;">
                <div>
                  <div class="text-sm font-bold" style="font-size:14px;font-weight:700;">Free ISP Speed Slowdown Checker</div>
                  <div class="text-xs text-gray-600" style="font-size:12px;color:#4b5563;">Test if your provider throttles 4K streaming</div>
                </div>
                <span class="text-[10px] font-extrabold uppercase text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0" style="font-size:10px;font-weight:800;color:#047857;background:#ecfdf5;border:1px solid #a7f3d0;padding:2px 8px;border-radius:999px;">Free</span>
              </a>
              <a href="/tools/smart-tv-tracking-check" class="mobile-nav-link min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-white hover:bg-emerald-50 border border-gray-200 text-gray-900 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:10px 12px;border-radius:10px;border:1px solid #e2e8f0;">
                <div>
                  <div class="text-sm font-bold" style="font-size:14px;font-weight:700;">Smart-TV ACR Tracker Check</div>
                  <div class="text-xs text-gray-600" style="font-size:12px;color:#4b5563;">Audit Samsung, LG, Roku &amp; Fire TV telemetry</div>
                </div>
                <span class="text-[10px] font-extrabold uppercase text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0" style="font-size:10px;font-weight:800;color:#047857;background:#ecfdf5;border:1px solid #a7f3d0;padding:2px 8px;border-radius:999px;">Free</span>
              </a>
              <a href="/tools/whats-on-my-wifi" class="mobile-nav-link min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-white hover:bg-emerald-50 border border-gray-200 text-gray-900 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:10px 12px;border-radius:10px;border:1px solid #e2e8f0;">
                <div>
                  <div class="text-sm font-bold" style="font-size:14px;font-weight:700;">What's on My Wi-Fi? Translator</div>
                  <div class="text-xs text-gray-600" style="font-size:12px;color:#4b5563;">Identify unknown devices &amp; hidden cameras</div>
                </div>
                <span class="text-[10px] font-extrabold uppercase text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0" style="font-size:10px;font-weight:800;color:#047857;background:#ecfdf5;border:1px solid #a7f3d0;padding:2px 8px;border-radius:999px;">Free</span>
              </a>
              <a href="/tools/vpn-renewal-price-checker" class="mobile-nav-link min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-white hover:bg-emerald-50 border border-gray-200 text-gray-900 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:10px 12px;border-radius:10px;border:1px solid #e2e8f0;">
                <div>
                  <div class="text-sm font-bold" style="font-size:14px;font-weight:700;">VPN Renewal Price Calculator</div>
                  <div class="text-xs text-gray-600" style="font-size:12px;color:#4b5563;">Compare Year-2 renewal price hikes</div>
                </div>
                <span class="text-[10px] font-extrabold uppercase text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0" style="font-size:10px;font-weight:800;color:#047857;background:#ecfdf5;border:1px solid #a7f3d0;padding:2px 8px;border-radius:999px;">Free</span>
              </a>
            </div>
          </div>

          <div class="pt-1" style="margin-bottom:12px;">
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-gray-600 px-1 mb-1.5" style="font-size:11px;font-weight:800;text-transform:uppercase;color:#4b5563;margin-bottom:6px;">Comparisons &amp; Guides</div>
            <div class="grid grid-cols-1 gap-1.5" style="display:flex;flex-direction:column;gap:6px;">
              <a href="/alternatives/totalvpn" class="mobile-nav-link min-h-[48px] flex items-center justify-between px-3 py-2.5 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-200 text-xs font-bold text-gray-800 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:10px 12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:13px;font-weight:700;">
                <span>Best Total VPN Alternatives (2026 Guide)</span>
                <span class="text-emerald-700">&rarr;</span>
              </a>
              <div class="grid grid-cols-2 gap-1.5" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
                <a href="/solutions" class="mobile-nav-link min-h-[48px] flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-200 text-xs font-bold text-gray-800 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:8px 10px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12px;font-weight:700;">
                  <span>ISP Solutions</span><span class="text-emerald-700">&rarr;</span>
                </a>
                <a href="/setup" class="mobile-nav-link min-h-[48px] flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-200 text-xs font-bold text-gray-800 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:8px 10px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12px;font-weight:700;">
                  <span>Router Setups</span><span class="text-emerald-700">&rarr;</span>
                </a>
                <a href="/guides" class="mobile-nav-link min-h-[48px] flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-200 text-xs font-bold text-gray-800 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:8px 10px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12px;font-weight:700;">
                  <span>Privacy Guides</span><span class="text-emerald-700">&rarr;</span>
                </a>
                <a href="/vs" class="mobile-nav-link min-h-[48px] flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-200 text-xs font-bold text-gray-800 no-underline" style="display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:8px 10px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12px;font-weight:700;">
                  <span>Comparisons</span><span class="text-emerald-700">&rarr;</span>
                </a>
              </div>
            </div>
          </div>

          <div class="pt-2 border-t border-gray-100 flex flex-col gap-2" style="display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid #e2e8f0;">
            <a href="/download" class="mobile-nav-link min-h-[48px] btn btn-go w-full justify-center py-3 text-sm font-extrabold" style="display:flex;align-items:center;justify-content:center;min-height:48px;padding:12px;border-radius:10px;background:#10b981;color:#042f2e;font-weight:800;font-size:14px;">
              <span>Install Now</span>
            </a>
            <a href="/order?plan=annual" class="mobile-nav-link min-h-[48px] flex items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 w-full py-2.5 px-4 text-xs font-extrabold no-underline transition-colors" style="display:flex;align-items:center;justify-content:center;min-height:48px;padding:10px;border-radius:10px;background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;font-weight:800;font-size:12px;">
              <span>Get SWEEPR VPN Pro &mdash; Save 50%</span>
            </a>
            <div class="grid grid-cols-2 gap-2" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
              <a href="/login" class="mobile-nav-link min-h-[48px] flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-800 w-full text-xs font-bold py-2.5 px-3 no-underline transition-colors" style="display:flex;align-items:center;justify-content:center;min-height:48px;padding:10px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12px;font-weight:700;">Customer Login</a>
              <a href="/support" class="mobile-nav-link min-h-[48px] flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-800 w-full text-xs font-bold py-2.5 px-3 no-underline transition-colors" style="display:flex;align-items:center;justify-content:center;min-height:48px;padding:10px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12px;font-weight:700;">Help &amp; Support</a>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(drawer);
    }

    if (mobileBtn && drawer && !mobileBtn.dataset.sweeprDrawerBound) {
      mobileBtn.dataset.sweeprDrawerBound = '1';

      const setDrawerOpen = (isOpen) => {
        drawer.classList.toggle('hidden', !isOpen);
        drawer.style.display = isOpen ? 'block' : 'none';
        if (backdrop) {
          backdrop.classList.toggle('hidden', !isOpen);
          backdrop.style.display = isOpen ? 'block' : 'none';
        }
        nav.classList.toggle('mobile-menu-open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
        mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const openIcon = document.getElementById('mobileNavIconOpen');
        const closeIcon = document.getElementById('mobileNavIconClose');
        if (openIcon) {
          openIcon.classList.toggle('hidden', isOpen);
          openIcon.style.display = isOpen ? 'none' : '';
        }
        if (closeIcon) {
          closeIcon.classList.toggle('hidden', !isOpen);
          closeIcon.style.display = isOpen ? '' : 'none';
        }
      };

      const syncDrawerPosition = () => {
        const navRect = nav.getBoundingClientRect();
        const navHeight = Math.max(56, Math.round(navRect.bottom > 0 ? navRect.bottom : navRect.height || 72));
        drawer.style.top = navHeight + 'px';
        drawer.style.maxHeight = `calc(100vh - ${navHeight}px)`;
      };

      const closeMobileDrawer = () => setDrawerOpen(false);

      if (drawer.classList.contains('hidden')) {
        drawer.style.display = 'none';
      }
      if (backdrop && backdrop.classList.contains('hidden')) {
        backdrop.style.display = 'none';
      }

      mobileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isClosed = drawer.classList.contains('hidden') || drawer.style.display === 'none';
        if (isClosed) {
          syncDrawerPosition();
          setDrawerOpen(true);
        } else {
          closeMobileDrawer();
        }
      });

      if (backdrop) {
        backdrop.addEventListener('click', () => closeMobileDrawer());
      }

      drawer.querySelectorAll('.mobile-nav-link, a').forEach((link) => {
        link.addEventListener('click', () => closeMobileDrawer());
      });

      document.addEventListener('click', (e) => {
        if (!drawer.contains(e.target) && !mobileBtn.contains(e.target)) {
          closeMobileDrawer();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileDrawer();
      });

      const desktopMq = window.matchMedia ? window.matchMedia('(min-width: 768px)') : null;
      const syncDesktopResize = (ev) => {
        if ((ev && ev.matches) || (!ev && window.innerWidth >= 768)) {
          closeMobileDrawer();
        }
      };
      if (desktopMq && typeof desktopMq.addEventListener === 'function') {
        desktopMq.addEventListener('change', syncDesktopResize);
      } else {
        window.addEventListener('resize', () => syncDesktopResize(null), { passive: true });
      }
    }
  }

  // Automatic OS & Device Detection for All /download Links (Direct Platform-Specific Binary Download)
  try {
    const ua = (navigator.userAgent || '').toLowerCase();
    const isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    const isIos = /iphone|ipad|ipod/.test(ua) || isIpadOs;
    const isAndroid = ua.includes('android') || (ua.includes('linux') && navigator.maxTouchPoints > 0);
    const isOtherMobile = /mobile|iemobile|opera mini/.test(ua);
    const isMacDesktop = !isIos && (ua.includes('mac os') || ua.includes('macintosh'));
    const isLinuxDesktop = !isAndroid && !isOtherMobile && ua.includes('linux');
    const detectedPlatform = isIos ? 'ios' : (isAndroid || isOtherMobile) ? 'android' : isMacDesktop ? 'mac' : isLinuxDesktop ? 'linux' : 'win';

    const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.sweepr.vpn&utm_source=sweeprvpn.com&utm_medium=web_nav&utm_campaign=storefront_cta';
    const platformDirectMap = {
      win: { href: '/download/SWEEPRVPN.exe', filename: 'SWEEPRVPN.exe' },
      windows: { href: '/download/SWEEPRVPN.exe', filename: 'SWEEPRVPN.exe' },
      mac: { href: '/download/SWEEPRVPN.dmg', filename: 'SWEEPRVPN.dmg' },
      macos: { href: '/download/SWEEPRVPN.dmg', filename: 'SWEEPRVPN.dmg' },
      android: { href: PLAY_STORE_URL, filename: '', external: true },
      apk: { href: '/download/SWEEPRVPN.apk', filename: 'SWEEPRVPN.apk' },
      ios: { href: '/download/SWEEPRVPN.mobileconfig', filename: '' },
      linux: { href: '/setup/linux-cli-wireguard', filename: '' }
    };

    document.querySelectorAll('a[href="/download"], a[href^="/download?"]').forEach((a) => {
      const rawHref = a.getAttribute('href') || '/download';
      try {
        const u = new URL(rawHref, window.location.origin);
        const explicitPlat = (u.searchParams.get('platform') || '').toLowerCase();
        if (explicitPlat === 'picker' || explicitPlat === 'qr' || u.searchParams.get('picker') === '1') {
          return;
        }
        const resolved = platformDirectMap[explicitPlat] || platformDirectMap[detectedPlatform] || platformDirectMap.win;
        a.setAttribute('href', resolved.href);
        if (resolved.external) {
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener');
          a.setAttribute('data-store-cta', 'google_play');
          a.removeAttribute('download');
        } else if (resolved.filename) {
          a.setAttribute('download', resolved.filename);
        }
        if (!explicitPlat || explicitPlat === 'android' || explicitPlat === 'ios') {
          a.dataset.sweeprMobileTarget = resolved.href;
        }
      } catch {}
    });

    if (isIos || isAndroid || isOtherMobile) {
      const targetHref = isIos ? '/download/SWEEPRVPN.mobileconfig' : PLAY_STORE_URL;

      const showMobileInstallSheet = () => {
        let sheet = document.getElementById('mobileInstallHelperSheet');
        if (!sheet) {
          sheet = document.createElement('div');
          sheet.id = 'mobileInstallHelperSheet';
          sheet.className = 'fixed inset-x-0 bottom-0 p-4 bg-white border-t border-gray-200 shadow-2xl rounded-t-2xl';
          sheet.style.backgroundColor = '#ffffff';
          sheet.style.zIndex = '10001';
          sheet.innerHTML = isIos
            ? `
              <div class="max-w-md mx-auto text-left space-y-2.5">
                <div class="flex items-center justify-between">
                  <div class="inline-flex items-center gap-2 font-bold text-sm text-gray-900">
                    <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>iPhone &amp; iPad Setup (.mobileconfig + WireGuard)</span>
                  </div>
                  <button type="button" id="closeMobileInstallSheet" class="text-xs font-bold text-gray-600 hover:text-gray-900 min-w-[48px] min-h-[48px] inline-flex items-center justify-center px-2 py-1 cursor-pointer">&#10005;</button>
                </div>
                <p class="text-xs text-gray-600 leading-relaxed">
                  Our native iOS App Store app is <strong>pre-launch (not yet live)</strong>.<br>
                  <strong>1.</strong> Tap <strong>Allow</strong> to save the Safari Web App + Encrypted DNS <code>.mobileconfig</code> profile, then open <strong>Settings &rarr; Profile Downloaded &rarr; Install</strong>.<br>
                  <strong>2.</strong> Or grab an official WireGuard iOS <code>.conf</code> from your Customer Portal:
                </p>
                <div class="grid grid-cols-1 gap-2 pt-1">
                  <a href="/dashboard" class="btn btn-go w-full justify-center py-2.5 text-xs font-bold">Get Official WireGuard iOS .conf</a>
                  <a href="/download/SWEEPRVPN.mobileconfig" data-store-cta="ios_mobileconfig" class="flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-800 w-full py-2 text-xs font-semibold no-underline">Re-download Safari Web App + DNS Profile</a>
                </div>
              </div>`
            : `
              <div class="max-w-md mx-auto text-left space-y-2.5">
                <div class="flex items-center justify-between">
                  <div class="inline-flex items-center gap-2 font-bold text-sm text-gray-900">
                    <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>Install SWEEPR VPN on Android</span>
                  </div>
                  <button type="button" id="closeMobileInstallSheet" class="text-xs font-bold text-gray-600 hover:text-gray-900 min-w-[48px] min-h-[48px] inline-flex items-center justify-center px-2 py-1 cursor-pointer">&#10005;</button>
                </div>
                <p class="text-xs text-gray-600 leading-relaxed">
                  Install from the official Google Play Store for automatic updates, or sideload the verified direct APK below:
                </p>
                <div class="grid grid-cols-1 gap-2 pt-1">
                  <a href="${PLAY_STORE_URL}" target="_blank" rel="noopener" data-store-cta="google_play" class="btn btn-go w-full justify-center py-2.5 text-xs font-bold">Get it on Google Play &rarr;</a>
                  <a href="/download/SWEEPRVPN.apk" download="SWEEPRVPN.apk" class="flex items-center justify-center rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 w-full py-2 text-xs font-bold no-underline">Direct APK Fallback (SWEEPRVPN.apk)</a>
                </div>
              </div>`;
          document.body.appendChild(sheet);
          const closeBtn = document.getElementById('closeMobileInstallSheet');
          if (closeBtn) {
            closeBtn.addEventListener('click', () => sheet.classList.add('hidden'));
          }
        } else {
          sheet.classList.remove('hidden');
        }
      };

      const attachSheetTrigger = (el) => {
        if (!el || el.dataset.sweeprSheetBound) return;
        el.dataset.sweeprSheetBound = '1';
        el.addEventListener('click', () => {
          setTimeout(showMobileInstallSheet, 150);
        });
      };

      if (isIos) {
        document.querySelectorAll('a[data-sweepr-mobile-target], a[href="/download"]').forEach((a) => {
          const curHref = a.getAttribute('href') || '';
          if (curHref.includes('picker') || /SWEEPRVPN\.(exe|dmg|apk)/i.test(curHref)) return;
          a.setAttribute('href', targetHref);
          a.setAttribute('data-store-cta', 'ios_mobileconfig');
          a.removeAttribute('download');
          attachSheetTrigger(a);
        });
      } else {
        document
          .querySelectorAll(
            'a[data-sweepr-mobile-target], a[href="/download"], a[href^="/download?platform=android"], a[href^="https://play.google.com/store/apps/details?id=com.sweepr.vpn"]'
          )
          .forEach((a) => {
            const curHref = a.getAttribute('href') || '';
            if (curHref.includes('picker') || /SWEEPRVPN\.(exe|dmg|apk|mobileconfig)/i.test(curHref)) return;
            a.setAttribute('href', PLAY_STORE_URL);
            a.setAttribute('target', '_blank');
            a.setAttribute('rel', 'noopener');
            a.setAttribute('data-store-cta', 'google_play');
            a.removeAttribute('download');
            attachSheetTrigger(a);
          });
      }

      const osBtnLbl = document.getElementById('osDownloadText');
      if (osBtnLbl) {
        if (isIos) {
          osBtnLbl.textContent = 'Install Now';
        } else {
          const pageLang = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
          const playLabelMap = {
            de: 'Jetzt bei Google Play',
            fr: 'Disponible sur Google Play',
            es: 'Disponible en Google Play'
          };
          osBtnLbl.textContent = playLabelMap[pageLang] || 'Get it on Google Play';
        }
      }
    }
  } catch {}

  // CMO Automation 3: Live Social & Technical Proof Telemetry Hydrator (/api/proof/live-stats)
  try {
    const path = window.location.pathname || '/';
    const shouldHydrateLiveProof =
      path === '/' ||
      path === '/pricing' ||
      path === '/order' ||
      path.startsWith('/tools/') ||
      path.includes('/tools/') ||
      document.querySelector('[data-live-proof]');
    if (shouldHydrateLiveProof) {
      fetch('/api/proof/live-stats', { headers: { Accept: 'application/json' } })
        .then((r) => (r.ok ? r.json() : null))
        .then((stats) => {
          if (!stats || !stats.ok) return;
          window.__SWEEPR_LIVE_PROOF__ = stats;
          document.querySelectorAll('[data-live-proof]').forEach((el) => {
            const key = el.getAttribute('data-live-proof');
            if (key === 'london-latency' || key === 'london-rtt') {
              el.textContent = typeof stats.londonLatencyMs === 'number' ? `${stats.londonLatencyMs} ms` : 'Live check';
            } else if (key === 'acr-domains') {
              el.textContent = typeof stats.acrDomainsBlockedCount === 'number' ? `${stats.acrDomainsBlockedCount}` : '0';
            } else if (key === 'scans-7d') {
              const n = stats.diagnosticScans7d ?? null;
              el.textContent = typeof n === 'number' && n > 0 ? `${n}` : 'Live';
            } else if (key === 'online-pops' || key === 'online-nodes') {
              const on = stats.onlinePopsCount ?? 0;
              const tot = stats.totalPops ?? 0;
              if (tot > 0) el.textContent = `${on}/${tot}`;
            } else if (key === 'connected-devices') {
              const d = stats.totalConnectedDevices ?? null;
              if (typeof d === 'number') {
                el.textContent = `${d}`;
              } else {
                const row = el.closest('[data-live-proof-row]');
                if (row) {
                  row.hidden = true;
                  row.setAttribute('hidden', 'hidden');
                } else {
                  el.hidden = true;
                  el.setAttribute('hidden', 'hidden');
                  el.style.display = 'none';
                }
              }
            } else if (key === 'summary-ticker') {
              const on = stats.onlinePopsCount ?? 0;
              const tot = stats.totalPops ?? 0;
              if (tot > 0) {
                el.textContent = `${on}/${tot} Global VPN Locations Online • Instant 1-Click Setup • 14-Day Money-Back Guarantee`;
              }
            }
          });
        })
        .catch(() => {});
    }

    // CMO Automation 7: Shareable Diagnostic Report & Custom Fix Runbook Export Bar on /tools/*
    if (path.startsWith('/tools/') || path.includes('/tools/')) {
      const mainEl = document.querySelector('main') || document.body;
      if (mainEl && !document.getElementById('sweeprDiagnosticExportBar')) {
        const exportSection = document.createElement('section');
        exportSection.id = 'sweeprDiagnosticExportBar';
        exportSection.className = 'max-w-4xl mx-auto my-8 px-4';
        exportSection.innerHTML = `
          <div class="rounded-2xl p-5 sm:p-6 border border-[#2a3242] bg-[#141820] text-[#f1f5f9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div class="space-y-1">
              <div class="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Diagnostic Report &amp; Remediation Runbook</span>
              </div>
              <h3 class="text-base sm:text-lg font-bold text-white">Save or Share Your Network Audit Snapshot</h3>
              <p class="text-xs text-slate-300 max-w-xl">
                Copy a clean Markdown summary for technical forums or download a custom WireGuard + DNS remediation runbook (\`.txt\`).
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 shrink-0">
              <button type="button" id="copyDiagMarkdownBtn" class="copy-spring-btn min-h-[48px] inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 border-emerald-700 text-white font-semibold text-xs cursor-pointer">
                <span class="copy-icon-stack">
                  <svg class="icon-copy" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                  <svg class="icon-check" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                </span>
                <span class="copy-btn-label">Copy Markdown Report</span>
              </button>
              <button type="button" id="downloadDiagRunbookBtn" class="min-h-[48px] inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl bg-[#1e2533] hover:bg-[#273042] border border-[#323d52] text-white font-semibold text-xs cursor-pointer transition-colors">
                Download Runbook (.txt)
              </button>
            </div>
          </div>
        `;
        mainEl.appendChild(exportSection);

        const buildDiagnosticSnapshot = () => {
          const toolTitle = (document.querySelector('h1')?.textContent || document.title || 'SWEEPR Diagnostic Tool').trim();
          const proof = window.__SWEEPR_LIVE_PROOF__ || {};
          const nowIso = new Date().toISOString();
          const londonLatencyVal = typeof proof.londonLatencyMs === 'number' ? proof.londonLatencyMs : null;
          const londonLatencyText = londonLatencyVal !== null ? `${londonLatencyVal} ms` : 'Live check';
          const acrDomainsCount = typeof proof.acrDomainsBlockedCount === 'number' ? proof.acrDomainsBlockedCount : 65;
          return {
            toolTitle,
            url: window.location.href,
            nowIso,
            londonLatencyMs: londonLatencyVal,
            acrDomains: acrDomainsCount,
            markdown: [
              `### ${toolTitle} — Audit Snapshot`,
              `- **Tool URL**: ${window.location.origin}${window.location.pathname}`,
              `- **Timestamp (UTC)**: \`${nowIso}\``,
              `- **Reference WireGuard Baseline**: UK-LON-01 \`${londonLatencyText}\` IXP RTT (ChaCha20-Poly1305, 1380 MTU)`,
              `- **Smart-TV ACR Telemetry Sinkhole**: \`${acrDomainsCount}\` ACR & ad-tracking domains blocked`,
              `- **Recommended Fix**: Route traffic via a volatile tmpfs WireGuard tunnel with a strict kernel kill-switch or verify free at https://sweeprvpn.com${window.location.pathname}`
            ].join('\n'),
            runbookTxt: [
              `====================================================================`,
              `SWEEPR VPN — CUSTOM NETWORK DIAGNOSTIC & REMEDIATION RUNBOOK`,
              `====================================================================`,
              `Tool Executed : ${toolTitle}`,
              `Source URL    : ${window.location.origin}${window.location.pathname}`,
              `Generated At  : ${nowIso}`,
              ``,
              `1. BASELINE TELEMETRY VERIFICATION`,
              `   - Nearest 10Gbps Bare-Metal POP : UK-LON-01 (${londonLatencyText} IXP RTT)`,
              `   - Recommended Tunnel MTU        : 1380 bytes (prevents PPPoE/mobile packet fragmentation)`,
              `   - Smart-TV ACR Domains Blocked  : ${acrDomainsCount} domains sinkholed at DNS resolver`,
              ``,
              `2. STEP-BY-STEP REMEDIATION CHECKLIST`,
              `   [Step A] Prevent IPv6 & WebRTC STUN Leaks:`,
              `            Bind traffic to the WireGuard interface and disable unencrypted UDP STUN discovery.`,
              `   [Step B] Prevent ISP Deep Packet Inspection (DPI) & Port Throttling:`,
              `            Switch from ISP default DNS to encrypted in-tunnel DNS (10.64.0.1) over WireGuard UDP.`,
              `   [Step C] Verify Fix:`,
              `            Re-run the live audit at https://sweeprvpn.com/tools/leak-test`,
              ``,
              `3. INSTANT 1-CLICK PROTECTION (3 DEVICES)`,
              `   - Windows / macOS / Linux / Android (plus Apple .mobileconfig / WireGuard .conf for iOS): https://sweeprvpn.com/download`,
              `   - Pro Annual Plan (Save 50% — £6.25/mo):   https://sweeprvpn.com/order?plan=annual`,
              `====================================================================`
            ].join('\n')
          };
        };

        document.getElementById('copyDiagMarkdownBtn')?.addEventListener('click', (ev) => {
          const snap = buildDiagnosticSnapshot();
          const btn = ev.currentTarget;
          if (window.sweeprSpringCopy) {
            window.sweeprSpringCopy(btn, snap.markdown, 'Copied Markdown');
          } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(snap.markdown).catch(() => {});
          }
          window.sweeprTrack('diagnostic_badge_copied', {
            format: 'markdown',
            source_page: window.location.pathname
          });
        });

        document.getElementById('downloadDiagRunbookBtn')?.addEventListener('click', () => {
          const snap = buildDiagnosticSnapshot();
          const blob = new Blob([snap.runbookTxt], { type: 'text/plain;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          const slug = window.location.pathname.replace(/[^a-z0-9-]+/gi, '-').replace(/^-|-$/g, '') || 'diagnostic';
          a.href = url;
          a.download = `sweepr-${slug}-runbook.txt`;
          document.body.appendChild(a);
          a.click();
          setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          }, 250);
          window.sweeprTrack('diagnostic_badge_copied', {
            format: 'runbook_txt',
            source_page: window.location.pathname
          });
        });
      }
    }
  } catch {}

  // AI Search Text-Fragment Arrival Attribution (#:~:text= from Google AI Overviews / Perplexity / ChatGPT)
  try {
    const rawHash = String(window.location.hash || '');
    const navEntry = typeof performance !== 'undefined' && performance.getEntriesByType
      ? performance.getEntriesByType('navigation')[0]
      : null;
    const navUrl = navEntry && typeof navEntry.name === 'string' ? navEntry.name : '';
    const rawFragment = rawHash.includes(':~:text=')
      ? rawHash.split(':~:text=')[1]
      : (navUrl.includes(':~:text=') ? navUrl.split(':~:text=')[1] : '');
    if (rawFragment && typeof window.sweeprTrack === 'function') {
      window.sweeprTrack('ai_text_fragment_arrival', {
        fragment_text: decodeURIComponent(rawFragment.split('&')[0]).slice(0, 120),
        referrer_host: document.referrer ? new URL(document.referrer).hostname : ''
      });
    }
  } catch {}
});
