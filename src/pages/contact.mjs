import { SITE } from '../site.mjs';
import { arrowsLink, esc, header, footer, turnstile, ARROW, ARROW16 } from '../layout.mjs';
import { tr, lk } from '../i18n.mjs';

const real = (v) => (v && !String(v).startsWith('[') ? v : '');
const co = { kvk: real(SITE.company.kvk), vat: real(SITE.company.vat), address: real(SITE.company.address) };
const details = (lang) => [lang === 'nl' ? 'MartinHols.com is onderdeel van The Arrows' : 'MartinHols.com is part of The Arrows', co.kvk && `KVK: ${co.kvk}`, co.vat && `${lang === 'nl' ? 'Btw' : 'VAT'}: ${co.vat}`, co.address].filter(Boolean).map(arrowsLink).join('<br>');
// value blijft Engels (zo komt het in de mail), het label volgt de taal.
const types = [['fest', 'Festivals', 'festivals'], ['corp', 'Corporate', 'corporate'], ['sport', 'Sport', 'sport'], ['music', 'Shows / Music', 'shows-music']];
const TX = {
  en: { title: 'Contact & request a quote | Martin Hols, event photographer', desc: 'Planning an event? Tell Martin Hols the date, the place and what you need. Email martin@thearrows.nl, call +31 6 4114 84 79 or send a quote request. Replies usually the same day.', name: 'Contact Martin Hols', h1: 'Let’s talk.', sub: 'Planning an event? Tell me the date, the place and what you need.', company: 'Company details', aria: 'Contact options and quote request' },
  nl: { title: 'Eventfotograaf boeken? Contact en offerte | Martin Hols', desc: 'Een event gepland? Vertel Martin Hols de datum, de plek en wat je nodig hebt. Mail martin@thearrows.nl, bel +31 6 4114 84 79 of vraag direct een offerte aan.', name: 'Contact met Martin Hols', h1: 'Laten we praten.', sub: 'Een event gepland? Vertel me de datum, de plek en wat je nodig hebt.', company: 'Bedrijfsgegevens', aria: 'Contactmogelijkheden en offerteaanvraag' },
};

const make = (lang) => {
  const X = TX[lang], t = tr(lang), F = t.lp, path = lk(lang, '/contact');
  return {
  path, lang,
  title: X.title,
  description: X.desc,
  ogImage: 'martin-hols-event-photographer.jpg',
  jsonld: [{
    '@context': 'https://schema.org', '@type': 'ContactPage', url: `${SITE.url}${path}`, name: X.name, inLanguage: lang,
    about: { '@id': `${SITE.url}/#business` },
    mainEntity: { '@type': 'ProfessionalService', '@id': `${SITE.url}/#business`, name: SITE.name, email: SITE.email, telephone: SITE.phone, address: SITE.schemaAddress, areaServed: ['Netherlands', 'Europe', 'Worldwide'] },
  }],
  body: `
  <header class="panel subhero" id="main">
    ${header('/contact', lang)}
    <div><p class="t-eyebrow acc">Contact</p><h1>${X.h1}</h1></div>
    <p class="sub">${X.sub}</p>
  </header>

  <section class="contact-grid" aria-label="${X.aria}">
    <div class="cream contact-side" data-theme="cream">
      <div>
        <p class="t-eyebrow acc">${F.getInTouch}</p>
        <h2>${F.preferCall}</h2>
        <div class="ct-list">
          <a class="ct" href="mailto:${SITE.email}"><span><span class="t-eyebrow dim" style="display:block">${t.email}</span><span class="v">${SITE.email}</span></span><span class="rb">${ARROW}</span></a>
          <a class="ct" href="tel:${SITE.phone}"><span><span class="t-eyebrow dim" style="display:block">${t.phone}</span><span class="v">${SITE.phoneText}</span></span><span class="rb">${ARROW}</span></a>
          <a class="ct" href="${SITE.instagram}" target="_blank" rel="noopener"><span><span class="t-eyebrow dim" style="display:block">Instagram</span><span class="v">@martin.hols</span></span><span class="rb">${ARROW}</span></a>
        </div>
        <div class="next"><p class="t-eyebrow dim">${F.next}</p><ol>
          <li><span>01</span><p>${F.n1}</p></li>
          <li><span>02</span><p>${F.n2}</p></li>
          <li><span>03</span><p>${F.n3}</p></li>
        </ol></div>
        <div class="company"><p class="t-eyebrow dim">${X.company}</p><p class="d">${details(lang)}</p></div>
      </div>
    </div>

    <form class="quote" id="quote-form" action="/api/contact" method="post" novalidate data-ok="${esc(F.ok)}" data-err="${esc(F.err)}" data-bad="${esc(F.bad)}">
      <div><p class="t-eyebrow acc">${t.quote}</p><h2>${F.tell}</h2></div>
      <div class="frow">
        <label class="fld"><span>${F.name}</span><input type="text" name="name" placeholder="${F.yourName}" autocomplete="name" required></label>
        <label class="fld"><span>${F.mail}</span><input type="email" name="email" placeholder="${F.mailPh}" autocomplete="email" required></label>
      </div>
      <label class="fld"><span>${F.company}</span><input type="text" name="company" placeholder="${F.companyPh}" autocomplete="organization" required></label>
      <div class="frow">
        <label class="fld"><span>${F.date}</span><input type="text" name="date" placeholder="${F.datePh}" inputmode="numeric"></label>
        <label class="fld"><span>${F.location}</span><input type="text" name="location" placeholder="${F.locationPh}"></label>
      </div>
      <div class="fld"><span class="flb" id="type-l">${F.type}</span><div class="ty" role="radiogroup" aria-labelledby="type-l">${types.map(([id, l, slug], i) => `<input type="radio" name="type" value="${l}" id="t-${id}"${i === 0 ? ' checked' : ''}><label for="t-${id}">${t.cats[slug]}</label>`).join('')}</div></div>
      <label class="fld"><span>${F.message}</span><textarea name="message" placeholder="${F.messagePh}" required></textarea></label>
      <input type="hidden" name="ts" value="">
      ${turnstile()}
      <div class="hp" aria-hidden="true"><label>${F.leaveEmpty} <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
      <p class="status" id="form-status" role="status" aria-live="polite" hidden></p>
      <div class="send">
        <button type="submit" class="btn btn-p d-btn">${F.send} <span class="ic">${ARROW16}</span></button>
        <p>${F.orMail} <a href="mailto:${SITE.email}">${SITE.email}</a>${F.directly === '.' ? '.' : ' ' + F.directly}</p>
      </div>
    </form>
  </section>
  ${footer(lang)}`,
  };
};

export const pages = [make('en'), make('nl')];
