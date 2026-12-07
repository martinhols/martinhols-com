import { localMap } from './data.mjs';
import { SITE } from './site.mjs';
import { tr, lk } from './i18n.mjs';
import fs from 'node:fs';
import crypto from 'node:crypto';

// /assets/* krijgt een jaar cache (immutable, zie vercel.json). Daarom hangt het script een korte hash van zijn inhoud aan de URL:
// verandert site.js, dan verandert de URL en haalt iedereen meteen de nieuwe versie op.
const JS_V = crypto.createHash('sha1').update(fs.readFileSync(new URL('./js/site.js', import.meta.url))).digest('hex').slice(0, 10);

// Kritieke CSS inline: geen render-blokkerend verzoek meer (kleine minify: commentaar en witruimte eruit).
const cssDir = new URL('./css/', import.meta.url);
const CSS = (fs.readFileSync(new URL('tokens.css', cssDir), 'utf8') + '\n' + fs.readFileSync(new URL('site.css', cssDir), 'utf8'))
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}');
import { fileURLToPath } from 'node:url';

const webpBases = new Set(fs.readdirSync(new URL('./img', import.meta.url), { recursive: true }).filter((f) => /-\d+\.webp$/.test(f)).map((f) => f.replace(/-\d+\.webp$/, '')));
const sizes = JSON.parse(fs.readFileSync(new URL('./img/sizes.json', import.meta.url)));
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Maakt van elke "The Arrows" in een (al ge-escapete) tekst een link naar thearrows.nl. */
export const arrowsLink = (html) => String(html).replace(/The Arrows/g, `<a class="arl" href="${SITE.arrows}" target="_blank" rel="noopener">The Arrows</a>`);
export const turnstile = () => (SITE.turnstile ? `<div class="cf-turnstile" data-sitekey="${SITE.turnstile}" data-theme="dark" data-appearance="interaction-only"></div>` : '');
export const ARROW = '<svg class="arrow" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"></path></svg>';
export const ARROW16 = ARROW.replace(/width="20" height="20"/, 'width="16" height="16"');
const MAIL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>';
const IG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"></circle></svg>';
const igA = (extra = '') => `<a class="rb acc-b" href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram @martin.hols" title="Instagram"${extra}>${IG}</a>`;
const PHONE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"></path></svg>';
const MENU = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path></svg>';
const CLOSE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>';
const STAR = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"></path></svg>';
export const ICONS = { ARROW, MAIL, PHONE, MENU, CLOSE, STAR };

/** <img> met afmetingen uit sizes.json. opts: lazy (standaard true), cls, style, sizes, priority */
export function img(file, alt, opts = {}) {
  const remote = /^https?:/.test(file), L = remote && localMap[file];
  const [w, h] = (L ? [L.w, L.h] : !remote && sizes[file]) || [];
  const a = [`src="${L ? (opts.thumb ? L.thumb : L.src) : remote ? file : '/img/' + file}"`, `alt="${esc(alt)}"`];
  if (w) a.push(`width="${w}"`, `height="${h}"`);
  if (!remote) { const b = file.replace(/(-s)?\.jpg$/, ''); if (webpBases.has(b)) { const set = [640, 1280, 2400].filter((w) => fs.existsSync(new URL(`./img/${b}-${w}.webp`, import.meta.url))); if (set.length) { a.push(`srcset="${set.map((w) => `/img/${b}-${w}.webp ${w}w`).join(', ')}"`, `sizes="${opts.sizes || (opts.priority ? '100vw' : /-s\.jpg$/.test(file) || opts.thumb ? '(min-width:1100px) 25vw, 50vw' : '(min-width:1100px) 50vw, 100vw')}"`); } } }
  if (L && L.srcset) a.push(`srcset="${L.srcset}"`, `sizes="${opts.sizes || (opts.priority ? '100vw' : opts.thumb ? '(min-width:1100px) 25vw, 50vw' : '(min-width:1100px) 50vw, 100vw')}"`);
  if (opts.cls) a.push(`class="${opts.cls}"`);
  if (opts.style) a.push(`style="${opts.style}"`);
  if (opts.priority) a.push('fetchpriority="high"');
  else a.push('loading="lazy"');
  a.push('decoding="async"');
  return `<img ${a.join(' ')}>`;
}

export function header(active = '', lang = 'en') {
  const t = tr(lang), L = (h) => lk(lang, h);
  const nav = SITE.nav.map((n) => {
    const a = `<a href="${L(n.href)}"${active === n.href ? ' aria-current="page"' : ''}>${t.nav[n.href] || n.label}</a>`;
    if (n.href !== '/portfolio') return a;
    return `<div class="dd">${a.replace('</a>', '<svg class="chev" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg></a>')}<div class="ddm"><a href="${L('/portfolio')}">${t.hof}</a>${SITE.categories.map((c) => `<a href="${L('/portfolio/' + c.slug)}">${t.cats[c.slug] || c.name}</a>`).join('')}</div></div>`;
  }).join('');
  // <!--LANG--> wordt in layout() vervangen door de taalknop (die kent de tegenhanger van de pagina).
  return `
    <a class="site-logo" href="${L('/')}" aria-label="${SITE.name} ${t.home}">${img('martin-hols-avatar.jpg', '', { priority: true })}<span>${SITE.name}</span></a>
    <nav class="site-nav" aria-label="${t.mainNav}">${nav}</nav>
    <div class="notch n-tr">
      <div class="nt-desk">
        <!--LANG-->
        <a class="rb acc-b" href="mailto:${SITE.email}" aria-label="${t.email} ${SITE.email}" title="${SITE.email}">${MAIL}</a>
        <a class="rb acc-b" href="tel:${SITE.phone}" aria-label="${t.call} ${SITE.phoneText}" title="${SITE.phoneText}">${PHONE}</a>
        ${igA(' style="margin-right:8px"')}
        <a class="btn btn-p" href="${L('/contact')}">${t.quote} <span class="ic">${ARROW16}</span></a>
      </div>
      <div class="nt-mob">
        <!--LANG-->
        <a class="rb acc-b" href="tel:${SITE.phone}" aria-label="${t.call} ${SITE.phoneText}">${PHONE}</a>
        <button type="button" class="rb menu-btn" aria-label="${t.menuOpen}" aria-expanded="false" aria-controls="mmenu" data-menu-open>${MENU}</button>
      </div>
    </div>`;
}

/** Taalknop: rond knopje met de code van de andere taal (NL op Engelse pagina's, EN op Nederlandse). */
export function langSwitch(lang, href, cls = 'rb lang') {
  const s = tr(lang).switchTo;
  return `<a class="${cls}" href="${href}" hreflang="${s.lang}" lang="${s.lang}" aria-label="${s.label}" title="${s.name}" data-lang-switch>${s.code}</a>`;
}

export function mobileMenu(lang = 'en', switchHref = '') {
  const t = tr(lang), L = (h) => lk(lang, h);
  const items = SITE.nav.map((n, i) => {
    const sub = n.href === '/portfolio'
      ? `<div class="sub">${SITE.categories.map((c, j) => `<a href="${L('/portfolio/' + c.slug)}"><small>0${i + 1} ${String.fromCharCode(65 + j)}</small>${t.cats[c.slug] || c.name}</a>`).join('')}</div>` : '';
    return `<li><a href="${L(n.href)}"><small>0${i + 1}</small>${t.nav[n.href] || n.label}${ARROW}</a>${sub}</li>`;
  }).join('');
  const sw = switchHref ? `<a class="l mlang" href="${switchHref}" hreflang="${t.switchTo.lang}" lang="${t.switchTo.lang}" aria-label="${t.switchTo.label}"><b>${t.switchTo.code}</b> ${t.switchTo.name}</a>` : '';
  return `
<div class="mmenu" id="mmenu" role="dialog" aria-modal="true" aria-label="Menu">
  <div class="in">
    <div class="top">
      <a class="logo" href="${L('/')}">${img('martin-hols-avatar.jpg', '')}${SITE.name}</a>
      <div style="display:flex;gap:8px"><a class="rb acc-b" href="tel:${SITE.phone}" aria-label="${t.call} ${SITE.phoneText}" style="background:var(--accent);color:var(--on-accent)">${PHONE}</a>${igA(' style="background:var(--accent);color:var(--on-accent)"')}<button type="button" class="rb menu-btn" aria-label="${t.menuClose}" data-menu-close>${CLOSE}</button></div>
    </div>
    <ol>${items}</ol>
    <div class="bot">
      ${sw}
      <a class="l" href="mailto:${SITE.email}">${SITE.email}</a>
      <a class="l" href="tel:${SITE.phone}">${SITE.phoneText}</a>
      <a class="l" href="${SITE.instagram}" target="_blank" rel="noopener">Instagram @martin.hols</a>
      <a class="m-btn p" href="${L('/contact')}">${t.quote} <span class="ic">${ARROW16}</span></a>
      <p class="t-caption dim" style="margin:8px 0 0">${t.partOf} ${arrowsLink('The Arrows')}</p>
    </div>
  </div>
</div>`;
}

export function contactSection(photo = 'tomorrowland-mainstage-fireworks.jpg', lang = 'en') {
  const t = tr(lang), C = t.contact;
  return `
  <section class="panel contact" aria-labelledby="contact-h">
    ${img(photo, '')}
    <div class="tx">
      <p class="t-eyebrow acc">${C.eyebrow}</p>
      <h2 id="contact-h">${C.h}</h2>
      <p class="lead">${C.lead}</p>
    </div>
    <div class="cbox glass">
      <a class="cr" href="mailto:${SITE.email}"><span><span class="t-eyebrow dim" style="display:block">${t.email}</span><span class="v">${SITE.email}</span></span><span class="rb">${ARROW}</span></a>
      <a class="cr" href="tel:${SITE.phone}"><span><span class="t-eyebrow dim" style="display:block">${t.phone}</span><span class="v">${SITE.phoneText}</span></span><span class="rb">${ARROW}</span></a>
      <a class="cr" href="${SITE.instagram}" target="_blank" rel="noopener"><span><span class="t-eyebrow dim" style="display:block">Instagram</span><span class="v">@martin.hols</span></span><span class="rb">${ARROW}</span></a>
    </div>
  </section>`;
}

export function footer(lang = 'en') {
  const t = tr(lang), F = t.footer, L = (h) => lk(lang, h);
  const cats = SITE.categories.map((c) => `<a href="${L('/portfolio/' + c.slug)}">${t.cats[c.slug] || c.name}</a>`).join('');
  return `
  <footer class="cream foot" data-theme="cream">
    <div class="row">
      <a class="brand" href="${L('/')}" aria-label="${SITE.name} ${t.home}">${img('martin-hols-avatar.jpg', '')}<span>${SITE.name}</span></a>
      <div class="cols">
        <div><p class="t-eyebrow dim">${F.portfolio}</p><div class="fl">${cats}</div></div>
        <div><p class="t-eyebrow dim">${F.pages}</p><div class="fl"><a href="${L('/projects')}">${F.projects}</a><a href="${L('/about')}">${F.about}</a><a href="${L('/blog')}">${F.blog}</a>${lang === 'nl' ? '<a href="/nl/eventfotograaf">Eventfotograaf</a><a href="/nl/eventfotograaf-amsterdam">Eventfotograaf Amsterdam</a><a href="/nl/congresfotograaf">Congresfotograaf</a>' : '<a href="/event-photographer-netherlands">Event photographer Netherlands</a><a href="/event-photographer-amsterdam">Event photographer Amsterdam</a><a href="/conference-photographer">Conference photographer</a>'}</div></div>
        <div><p class="t-eyebrow dim">${F.contact}</p><div class="fl"><a href="mailto:${SITE.email}">${SITE.email}</a><a href="tel:${SITE.phone}">${SITE.phoneText}</a><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></div></div>
        <div><p class="t-eyebrow dim">${F.legal}</p><div class="fl"><a href="${L('/privacy')}">${F.privacy}</a><a href="${L('/terms')}">${F.terms.replace('&', '&amp;')}</a><button type="button" class="linkbtn" data-cookie-settings>${F.cookies}</button></div></div>
      </div>
    </div>
    <p class="t-caption copy">© 2026 ${SITE.name} · ${t.partOf} <b>${arrowsLink('The Arrows')}</b><!--FLANG--></p>
  </footer>`;
}

/** Hele pagina. page: {path,title,description,ogImage,jsonld[],active,body,bodyClass} */
export function layout(page) {
  const t = tr(page.lang);
  const alt = (page.alternates || []).map(([hl, p]) => `<link rel="alternate" hreflang="${hl}" href="${SITE.url}${p === '/' ? '/' : p}">`).join('\n');
  // Taalknop: naar de tegenhanger van deze pagina (build.mjs zet page.switchHref), anders naar de homepage van de andere taal.
  const sw = page.switchHref || (t.lang === 'nl' ? '/' : '/nl');
  const body = page.body.replace(/<!--LANG-->/g, langSwitch(t.lang, sw))
    .replace('<!--FLANG-->', ` · <a class="flang" href="${sw}" hreflang="${t.switchTo.lang}" lang="${t.switchTo.lang}">${t.switchTo.name}</a>`);
  const url = SITE.url + (page.path === '/' ? '/' : page.path);
  const oi = page.ogImage || 'tomorrowland-mainstage-fireworks.jpg';
  const og = /^https?:/.test(oi) ? (localMap[oi] ? SITE.url + localMap[oi].src : oi) : SITE.url + '/img/' + oi;
  const ld = (page.jsonld || []).map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">\n' : '<meta name="robots" content="index, follow, max-image-preview:large">\n'}
<link rel="canonical" href="${url}">
${alt}
<meta name="theme-color" content="#F4EFE6">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="${t.locale}">
${page.alternates ? `<meta property="og:locale:alternate" content="${tr(t.switchTo.lang).locale}">` : ''}
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.ogDescription || page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${esc(page.ogDescription || page.description)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/img/favicon-192.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rokkitt:wght@100..900&family=Ubuntu:wght@300;400;500;700&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rokkitt:wght@100..900&family=Ubuntu:wght@300;400;500;700&display=swap"></noscript>
<style>${CSS}</style>
${ld}
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<div class="page" id="top">
${body}
</div>
${mobileMenu(page.lang, sw)}
${body.includes('cf-turnstile') ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>\n' : ''}<script src="/assets/site.js?v=${JS_V}" defer></script>
${SITE.ga4 ? `<meta name="ga4-id" content="${SITE.ga4}">` : ''}
<div class="cookie" id="cookie" role="dialog" aria-modal="false" aria-labelledby="cookie-t" hidden>
  <div class="ck-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5z"/><circle cx="9" cy="12" r="1" fill="currentColor"/><circle cx="14" cy="15" r="1" fill="currentColor"/><circle cx="8" cy="16" r=".8" fill="currentColor"/></svg></div>
  <div class="ck-b"><p class="ck-t" id="cookie-t">${t.cookie.t}</p><p class="ck-d">${t.cookie.d} <a href="${lk(t.lang, '/privacy#s6')}">${t.cookie.more}</a></p></div>
  <div class="cb-btns"><button type="button" data-cookie="no">${t.cookie.no}</button><button type="button" data-cookie="yes" class="y">${t.cookie.yes}</button></div>
</div>
</body>
</html>
`;
}
