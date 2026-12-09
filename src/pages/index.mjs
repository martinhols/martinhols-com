import { SITE } from '../site.mjs';
import { PROJECTS, CATS } from './projects.mjs';
import { bestPhoto, heroPhotos } from '../data.mjs';
import { img, header, contactSection, footer, ARROW, ARROW16, ICONS } from '../layout.mjs';
import { dbPhotos } from '../data.mjs';
import { tr, lk } from '../i18n.mjs';

// Vaste hero-selectie als er in de admin niets gekozen is. alt = Engels, nl = Nederlands.
const slides0 = [
  { file: 'tomorrowland-mainstage-fireworks.jpg', name: 'Tomorrowland', pos: '50% 38%', alt: 'Festival mainstage with fireworks fanning out above a packed crowd at night', nl: 'Festivalmainstage met vuurwerk dat uitwaaiert boven een volle menigte in de nacht' },
  { file: 'tomorrowland-stage-night.jpg', name: 'Tomorrowland', pos: '50% 50%', alt: 'Tomorrowland stage at night with the crowd in front', nl: 'Podium van Tomorrowland in de nacht met het publiek ervoor' },
  { file: 'defqon1-main-stage.jpg', name: 'Defqon.1', pos: '50% 50%', alt: 'Defqon.1 main stage in daylight', nl: 'Mainstage van Defqon.1 bij daglicht' },
  { file: 'mysteryland-festival-stage.jpg', name: 'Mysteryland', pos: '50% 50%', alt: 'Mysteryland festival stage and crowd', nl: 'Festivalpodium en publiek op Mysteryland' },
  { file: 'f1-las-vegas-grand-prix.jpg', name: 'F1 Las Vegas Grand Prix', pos: '50% 50%', alt: 'Formula 1 Las Vegas Grand Prix', nl: 'Formule 1 Las Vegas Grand Prix' },
  { file: 'defqon1-pyro-show.jpg', name: 'Defqon.1', pos: '50% 50%', alt: 'Pyro show on the Defqon.1 stage', nl: 'Pyroshow op het podium van Defqon.1' },
];
const altNl = Object.fromEntries(dbPhotos.filter((x) => x.alt_nl).map((x) => [x.url, x.alt_nl]));

const chosen = heroPhotos();
const slidesFor = (lang) => (chosen.length ? chosen.map((s) => ({ ...s, alt: (lang === 'nl' && altNl[s.file]) || s.alt })) : slides0.map((s) => ({ ...s, alt: lang === 'nl' ? s.nl : s.alt })));

const projectsFor = (lang) => PROJECTS.slice(0, 3).map((p) => ({ cat: tr(lang).cats[p.cat] || CATS[p.cat], title: p.title, file: p.file, pos: p.pos, alt: (lang === 'nl' && p.altNl) || p.alt, href: lk(lang, p.href) }));

const cats0 = [
  { n: '01', slug: 'festivals', file: 'tomorrowland-mainstage-fireworks.jpg', pos: '50% 40%', alt: 'Festivals', nl: 'Festivals' },
  { n: '02', slug: 'corporate', file: 'corporate-event-auditorium.jpg', pos: '50% 45%', alt: 'Corporate event in a circular auditorium', nl: 'Zakelijk event in een rond auditorium' },
  { n: '03', slug: 'sport', file: 'handball-match-arena.jpg', pos: '54% 55%', alt: 'Handball match in a packed arena', nl: 'Handbalwedstrijd in een volle arena' },
  { n: '04', slug: 'shows-music', file: 'singer-blue-light-show.jpg', pos: '64% 40%', alt: 'Singer on stage under blue light', nl: 'Zanger op het podium onder blauw licht' },
];
const catsFor = (lang) => cats0.map((c) => { const b = bestPhoto(c.slug); const base = { ...c, name: tr(lang).cats[c.slug], alt: lang === 'nl' ? c.nl : c.alt }; return b ? { ...base, file: b.file, pos: b.pos, alt: (lang === 'nl' && altNl[b.file]) || b.alt } : base; });

// Teksten per taal. Levering: direct na het event de belangrijkste beelden, de rest binnen 1 à 2 dagen (besluit Martin, 2026-11-18).
const TX = {
  en: {
    title: 'Event & festival photographer in the Netherlands | Martin Hols',
    description: 'Martin Hols is an event and festival photographer based in the Netherlands, working worldwide. 2,132 events in 10+ years, winner of the European Event Photography Award. The key images right after the event, the rest within 1–2 days.',
    bizDesc: 'Event and festival photography in the Netherlands and worldwide.',
    knows: ['Event photography', 'Festival photography', 'Corporate event photography', 'Sports photography', 'Concert photography'],
    job: 'Event photographer', where: 'Netherlands',
    eyebrow: 'Event &amp; festival photography', eyebrow2: 'Netherlands · Worldwide',
    h1: 'Where unforgettable moments become content that lives forever.',
    slider: 'Selected festival photos', viewFest: 'View festival photos',
    pfH: 'Every kind of event, covered.', pfAll: 'View all portfolio', latest: 'Latest projects',
    aboutEyebrow: 'About', aboutH: '2,132 events in more than ten years.', aboutLead: 'I know how an event runs, so your brand looks its best on the stage and off it.',
  },
  nl: {
    title: 'Evenementenfotograaf en festivalfotograaf | Martin Hols',
    description: 'Martin Hols is event- en festivalfotograaf in Nederland en daarbuiten. 2.132 events in 10+ jaar, winnaar European Event Photography Award. Vraag een offerte.',
    bizDesc: 'Event- en festivalfotografie in Nederland en wereldwijd.',
    knows: ['Eventfotografie', 'Festivalfotografie', 'Zakelijke eventfotografie', 'Sportfotografie', 'Concertfotografie'],
    job: 'Eventfotograaf', where: 'Nederland',
    eyebrow: 'Event- &amp; festivalfotografie', eyebrow2: 'Nederland · Wereldwijd',
    h1: 'Waar onvergetelijke momenten content worden die voor altijd blijft.',
    slider: 'Geselecteerde festivalfoto’s', viewFest: 'Bekijk festivalfoto’s',
    pfH: 'Elk soort event, in beeld.', pfAll: 'Bekijk het hele portfolio', latest: 'Laatste projecten',
    aboutEyebrow: 'Over mij', aboutH: '2.132 events in ruim tien jaar.', aboutLead: 'Ik weet hoe een event loopt. Zo komt je merk op het podium én daarbuiten het best in beeld.',
  },
};

const logos = [
  ['logo-albert-heijn.png', 'Albert Heijn', 'width:159px;height:64px'],
  ['logo-tomorrowland.png', 'Tomorrowland', 'width:120px;height:64px'],
  ['logo-mojo.png', 'MOJO', 'width:190px;height:46px'],
  ['logo-gall-and-gall.png', 'Gall & Gall', 'width:188px;height:64px'],
  ['logo-formula-1.png', 'Formula 1', 'width:147px;height:64px'],
];

const projCard = (p, aria = false) => `<a class="pj" href="${p.href}"${aria ? ' aria-hidden="true" tabindex="-1"' : ''}>${img(p.file, aria ? '' : p.alt, { style: `object-position:${p.pos}`, sizes: '(min-width:1100px) 34vw, 85vw' })}<p class="t-eyebrow acc k">${p.cat}</p><p class="tt">${p.title}</p></a>`;

const make = (lang) => {
  const X = TX[lang], t = tr(lang), L = (h) => lk(lang, h), nl = lang === 'nl';
  const slides = slidesFor(lang), projects = projectsFor(lang), cats = catsFor(lang);
  return {
  path: L('/'), lang,
  title: X.title,
  description: X.description,
  ogImage: 'tomorrowland-mainstage-fireworks.jpg',
  jsonld: [
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url + '/', name: SITE.name, inLanguage: ['en', 'nl'],
          publisher: { '@id': `${SITE.url}/#business` },
        },
        {
          '@type': 'ProfessionalService', '@id': `${SITE.url}/#business`, name: SITE.name, url: SITE.url + '/',
          sameAs: [SITE.instagram],
          description: X.bizDesc,
          image: `${SITE.url}/img/tomorrowland-mainstage-fireworks.jpg`,
          email: SITE.email, telephone: SITE.phone, address: SITE.schemaAddress,
          areaServed: ['Netherlands', 'Europe', 'Worldwide'],
          knowsAbout: X.knows,
          founder: { '@id': `${SITE.url}/#martin` },
          parentOrganization: { '@type': 'Organization', name: 'The Arrows', url: SITE.arrows },
        },
        {
          '@type': 'Person', '@id': `${SITE.url}/#martin`, name: SITE.person, jobTitle: X.job,
          url: SITE.url + '/', image: `${SITE.url}/img/martin-hols-event-photographer.jpg`, email: SITE.email, telephone: SITE.phone,
          award: SITE.award, workLocation: { '@type': 'Place', name: X.where },
          worksFor: { '@id': `${SITE.url}/#business` },
          knowsAbout: X.knows.slice(0, 2),
        },
        ...(nl ? [{ '@type': 'WebPage', '@id': `${SITE.url}/nl#page`, url: `${SITE.url}/nl`, name: X.title, inLanguage: 'nl', isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': `${SITE.url}/#business` } }] : []),
      ],
    },
  ],
  body: `
  <header class="panel hero" id="main">
    ${header('', lang)}
    <div class="hero-main">
      <div class="eyebrows"><p class="t-eyebrow acc">${X.eyebrow}</p><i></i><p class="t-eyebrow dim">${X.eyebrow2}</p></div>
      <h1>${X.h1}</h1>

      <div class="slider" data-slider role="group" aria-roledescription="carousel" aria-label="${X.slider}">
        <div class="track">
          ${slides.map((s, i) => `<div class="slide${i === 0 ? ' on' : ''}" data-name="${s.name}" role="group" aria-roledescription="slide" aria-label="${i + 1} ${t.lp.of} ${slides.length}">${img(s.file, s.alt, { style: `object-position:${s.pos}`, priority: i === 0, sizes: '(min-width:1100px) 72vw, 100vw' })}</div>`).join('')}
        </div>
        <a class="s-cap glass" href="${L('/portfolio/festivals')}" data-cap>${slides[0].name}</a>
        <div class="s-count glass" aria-hidden="true"><span data-num>01</span><span class="bar"><i></i></span><span class="of">${String(slides.length).padStart(2, '0')}</span></div>
        <a class="rb s-go" href="${L('/portfolio/festivals')}" aria-label="${X.viewFest}">${ARROW}</a>
      </div>
    </div>

    <div class="portrait-d">
      ${img('martin-hols-event-photographer.jpg', t.lp.portraitAlt, { priority: true })}
      <div class="award"><div class="ai">${ICONS.STAR}</div><div><p class="t-eyebrow">${t.lp.awardWinner}</p><p class="t-caption">European Event<br>Photography Award</p></div></div>
      <div class="namecard"><p class="t-eyebrow acc" style="font-size:12px;line-height:16px;letter-spacing:.22em">${t.lp.eventPhotographer}</p><p class="nm">Martin Hols</p></div>
    </div>

    <div class="portrait-m">
      ${img('martin-hols-avatar.jpg', t.lp.avatarAlt)}
      <div><p class="nm">Martin Hols</p><p class="t-eyebrow">${t.lp.eventPhotographer}</p></div>
    </div>
    <a class="m-btn p btn-q" href="${L('/contact')}">${t.quote} <span class="ic">${ARROW16}</span></a>
  </header>

  <section class="cream trusted" data-theme="cream" aria-labelledby="trusted-h">
    <p class="t-eyebrow dim" id="trusted-h">${t.lp.trusted}</p>
    <div class="logos">
      ${logos.map(([f, a, s]) => `<div>${img(f, a, { style: s })}</div>`).join('')}
    </div>
  </section>

  <section aria-labelledby="portfolio-h">
    <div class="cream sec-head" data-theme="cream">
      <div><p class="t-eyebrow acc">Portfolio</p><h2 id="portfolio-h">${X.pfH}</h2></div>
      <a class="btn btn-o plain d-only" href="${L('/portfolio')}" style="color:var(--ink);border-color:var(--line-strong)">${X.pfAll}</a>
      <a class="m-btn o" href="${L('/portfolio')}" style="color:var(--ink)">${X.pfAll} <span class="ic">${ARROW16}</span></a>
    </div>
    <div class="cats" style="margin-top:24px">
      ${cats.map((c) => `<a class="cat" href="${L('/portfolio/' + c.slug)}">${img(c.file, c.alt, { style: `object-position:${c.pos}` })}<span class="fade"></span><span class="num">${c.n}</span><span class="nm">${c.name}</span><span class="notch n-br"><span class="rb">${ARROW}</span></span></a>`).join('')}
    </div>
  </section>

  <section class="panel projects" aria-labelledby="projects-h">
    <div class="hd">
      <div><p class="t-eyebrow acc">${t.lp.projects}</p><h2 id="projects-h">${X.latest}</h2></div>
      <a class="btn btn-p" href="${L('/projects')}">${t.lp.allProjects} <span class="ic">${ARROW16}</span></a>
    </div>
    <div class="pgrid">
      ${projects.map((p) => `<a class="pc" href="${p.href}">${img(p.file, p.alt, { style: `object-position:${p.pos}` })}<p class="t-eyebrow acc k">${p.cat}</p><p class="tt">${p.title}</p></a>`).join('')}
    </div>
    <div class="car"><div class="cartrack">${projects.map((p) => projCard(p)).join('')}${projects.map((p) => projCard(p, true)).join('')}</div></div>
    <a class="m-btn p btn-m" href="${L('/projects')}" style="margin-top:20px">${t.lp.allProjects} <span class="ic">${ARROW16}</span></a>
  </section>

  <section class="about" aria-labelledby="about-h">
    <div class="ph">
      ${img('martin-hols-event-photographer.jpg', t.lp.portraitShort)}
      <div class="award"><div class="ai">${ICONS.STAR}</div><div><p class="t-eyebrow">${t.lp.awardWinner}</p><p class="t-caption">European Event<br>Photography Award</p></div></div>
      <div class="award-m"><div class="ai">${ICONS.STAR}</div><div><p class="t-eyebrow">${t.lp.awardWinner}</p><p class="w">European Event Photography Award</p></div></div>
    </div>
    <div class="cream tx" data-theme="cream">
      <p class="t-eyebrow acc">${X.aboutEyebrow}</p>
      <h2 id="about-h">${X.aboutH}</h2>
      <p class="lead">${X.aboutLead}</p>
      <div class="stats">
        <div><p class="stat">${t.events}</p><p class="l">${t.lp.eventsShot}</p></div>
        <div><p class="stat">${SITE.years}</p><p class="l">${t.lp.yearsField}</p></div>
      </div>
      <a class="btn btn-p" href="${L('/about')}">${t.lp.meet} <span class="ic">${ARROW16}</span></a>
    </div>
  </section>

  ${contactSection(undefined, lang)}
  ${footer(lang)}`,
  };
};

export const pages = [make('en'), make('nl')];
