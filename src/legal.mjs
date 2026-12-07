import fs from 'node:fs';
import { SITE } from './site.mjs';
import { arrowsLink, header, footer, ARROW, ARROW16, esc } from './layout.mjs';
import { lk } from './i18n.mjs';

// Engels in legal.json, Nederlands in legal-nl.json (zelfde opbouw).
const DATA = {
  en: JSON.parse(fs.readFileSync(new URL('./legal.json', import.meta.url), 'utf8')),
  nl: JSON.parse(fs.readFileSync(new URL('./legal-nl.json', import.meta.url), 'utf8')),
};
export const UPDATED = DATA.en.UPDATED;
const UI = {
  en: { collect: 'What I collect', why: 'Why', long: 'How long', what: 'What', updated: 'Last updated', onPage: 'On this page', inShort: 'In short', privacy: 'Privacy policy', terms: 'Terms & conditions' },
  nl: { collect: 'Wat ik verzamel', why: 'Waarom', long: 'Hoe lang', what: 'Wat', updated: 'Laatst bijgewerkt', onPage: 'Op deze pagina', inShort: 'In het kort', privacy: 'Privacyverklaring', terms: 'Algemene voorwaarden' },
};

const co = SITE.company;
// Placeholders vervangen door echte gegevens; ontbreekt een gegeven, dan valt de regel weg.
const real = (v) => v; // zelfde gedrag als voorheen: wat in SITE.company staat, wordt getoond
function fillItem(x) {
  if (x.startsWith('KVK:')) return real(co.kvk) ? `KVK: ${co.kvk}` : null;
  for (const k of ['VAT:', 'Btw:', 'Address:', 'Adres:']) if (x.startsWith(k)) { const v = real(k.startsWith('VAT') || k.startsWith('Btw') ? co.vat : co.address); return v ? `${k} ${v}` : null; }
  return x;
}

function part(p, mobile, lang = 'en') {
  const U = UI[lang];
  if (typeof p === 'string') return `<p>${arrowsLink(esc(p))}</p>`;
  if (p[0] === 'list') return `<ul>${p[1].map(fillItem).filter(Boolean).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (p[0] === 'table') {
    const row = ([w, a, b, c]) => `<div class="r"><span class="w">${esc(w)}</span><span class="v"><i class="k">${U.collect}</i>${esc(a)}</span><span class="v"><i class="k">${U.why}</i>${esc(b)}</span><span class="v"><i class="k">${U.long}</i>${esc(c)}</span></div>`;
    return `<div class="dt"><div class="r h"><span>${U.what}</span><span>${U.collect}</span><span>${U.why}</span><span>${U.long}</span></div>${p[1].map(row).join('')}</div>`;
  }
  if (p[0] === 'link') return `<a class="btn btn-o lk" href="${lk(lang, '/privacy')}" style="color:var(--ink)">${esc(p[1])} <span class="ic">${ARROW16}</span></a>`;
  return '';
}

/** key: 'PRIVACY' | 'TERMS'. path is het Engelse pad; de Nederlandse versie krijgt het pad uit NL_PATHS. */
export function legalPage(key, enPath, title, description, lang = 'en') {
  const c = DATA[lang][key], U = UI[lang], path = lk(lang, enPath);
  const other = key === 'PRIVACY' ? { href: lk(lang, '/terms'), label: U.terms } : { href: lk(lang, '/privacy'), label: U.privacy };
  const toc = c.sections.map(([t], i) => `<a href="#s${i + 1}"><span class="n">${String(i + 1).padStart(2, '0')}</span>${esc(t)}</a>`).join('');
  const secs = c.sections.map(([t, parts], i) => `<section class="sec" id="s${i + 1}"><div class="num">${String(i + 1).padStart(2, '0')}</div><div><h2>${esc(t)}</h2>${parts.map((p) => part(p, false, lang)).join('')}</div></section>`).join('');
  const short = c.short.map((t, i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><span>${esc(t)}</span></li>`).join('');
  return {
    path, lang, title, description, noindex: true, ogImage: 'martin-hols-event-photographer.jpg',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: c.title, url: SITE.url + path, inLanguage: lang, dateModified: '2026-10-26', isPartOf: { '@id': `${SITE.url}/#website` } }],
    body: `
  <header class="panel subhero" id="main">
    ${header('', lang)}
    <div><p class="t-eyebrow acc">${c.eyebrow}</p><h1>${esc(c.title)}</h1></div>
    <div class="sub"><p class="subp">${esc(c.sub)}</p><p class="t-eyebrow dim" style="margin-top:12px">${U.updated} ${DATA[lang].UPDATED}</p></div>
  </header>

  <section class="cream legal" data-theme="cream">
    <aside class="legal-aside">
      <p class="t-eyebrow acc">${U.onPage}</p>
      <nav class="toc" aria-label="${U.onPage}">${toc}</nav>
      <a class="btn btn-o" href="${other.href}" style="margin-top:24px;color:var(--ink)">${other.label} <span class="ic">${ARROW16}</span></a>
    </aside>
    <details class="tocd" data-theme="cream"><summary>${U.onPage} <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg></summary>${toc}</details>
    <div class="legal-main">
      <div class="panel inshort" data-theme="dark"><p class="t-eyebrow acc">${U.inShort}</p><ul class="sh">${short}</ul></div>
      <div class="legal-secs">${secs}</div>
    </div>
  </section>

  <section class="panel qblock">
    <div><p class="t-eyebrow acc">Contact</p><h2>${esc(c.qtitle)}</h2><p class="qt">${esc(c.qtext)}</p></div>
    <a class="btn btn-p" href="mailto:${SITE.email}">${SITE.email} <span class="ic">${ARROW16}</span></a>
  </section>
  ${footer(lang)}`,
  };
}
