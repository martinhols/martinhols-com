import { readFileSync } from 'node:fs';
import { SITE } from '../site.mjs';
import { dbPhotos, localMap, siteUrl, bestPhoto } from '../data.mjs';
import { PROJECTS } from './projects.mjs';
import { esc, img, header, contactSection, footer, ARROW, ARROW16 } from '../layout.mjs';
import { tr, lk } from '../i18n.mjs';

const STATIC = JSON.parse(readFileSync(new URL('../portfolio.json', import.meta.url))).map((p) => ({ ...p, cats: [p.cat], full: `/img/portfolio/${p.slug}.jpg`, file: `portfolio/${p.slug}-s.jpg`, thumbOpt: false, altNl: p.alt_nl }));
// Foto's uit de database (portfolio aan, alt-tekst aanwezig): Top eerst, daarna de vaste selectie, daarna de rest op datum.
const dateOf = (x) => String(x.taken_on || x.created_at || '');
const sizeOf = (x) => { const r = (x.width || 3) / (x.height || 2); return r < 0.9 ? 't' : r > 1.7 ? 'w' : 's'; };
const CATS = Object.fromEntries(SITE.categories.map((c) => [c.slug, c.name]));
// Ontbreekt de alt-tekst nog, dan maken we een nette terugval uit event, plaats en jaar. Nederlands: alt_nl, anders dezelfde terugval in het Nederlands.
const base = (x) => [x.event || x.caption, x.city, x.year].filter(Boolean).join(', ');
const altFor = (x) => (x.alt || '').trim() || base(x) + (x.event || x.caption ? ' · ' : '') + tr('en').catPhoto[(x.categories || [])[0] || ''];
const altNlFor = (x) => (x.alt_nl || '').trim() || base(x).replace(/The Netherlands|the Netherlands/g, 'Nederland') + (x.event || x.caption ? ' · ' : '') + tr('nl').catPhoto[(x.categories || [])[0] || ''];
const fromDb = (x, cat) => ({ slug: x.id, cat: cat || x.categories[0], cats: x.categories, size: sizeOf(x), pos: x.crop || '50% 50%', name: x.event || x.caption || 'Event photography', alt: altFor(x), altNl: altNlFor(x), top: x.top, date: dateOf(x), full: siteUrl(x.url), file: x.url, thumbOpt: true, db: x });
const DB = dbPhotos.filter((x) => x.portfolio && localMap[x.url] && (x.categories || []).length).map((x) => fromDb(x));
DB.sort((a, b) => b.date.localeCompare(a.date));
// Eén grote selectie (portfolio aan). Top-foto's eerst, dan de rest. Hoofdpagina max. 120, elke categoriepagina max. 40.
const MAX_ALL = 120, MAX_CAT = 40;
const rank = (arr) => arr.map((p, i) => ({ ...p, rank: `No. ${String(i + 1).padStart(2, '0')}` }));
// De keuze in de admin gaat voor: Top, dan de rest van de selectie (nieuwste eerst). De 29 vaste foto's uit portfolio.json vullen alleen aan als de selectie te klein is.
const ORDERED = [...DB.filter((x) => x.top), ...DB.filter((x) => !x.top), ...STATIC];
// Een beetje door elkaar: foto's blijven ongeveer op hun plek (Top vooral bovenaan), maar dezelfde gebeurtenis staat niet naast elkaar
// en er staan niet te veel staande foto's in een rij. Vaste "random": zelfde keuze geeft bij elke build dezelfde volgorde.
const seeded = (seed) => { let a = [...String(seed)].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7); return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const GENERIC = new Set(['Event photography', 'Live show', 'Festival grounds']);
const mix = (arr, seed) => {
  const r = seeded(seed);
  const rest = arr.map((p, i) => ({ p, k: i + (r() - 0.5) * 16 })).sort((x, y) => x.k - y.k).map((x) => x.p);
  const out = [];
  const fits = (p) => {
    const last3 = out.slice(-3), last4 = out.slice(-4);
    if (p.name && !GENERIC.has(p.name) && last3.some((q) => q.name === p.name)) return false;
    if (p.size === 't' && last4.filter((q) => q.size === 't').length >= 2) return false;
    return true;
  };
  while (rest.length) { let i = rest.findIndex((p, j) => j < 12 && fits(p)); if (i < 0) i = 0; out.push(rest.splice(i, 1)[0]); }
  return out;
};
const PHOTOS = rank(mix(ORDERED.slice(0, MAX_ALL), 'all'));
export const CAT_LIST = Object.fromEntries(SITE.categories.map((k) => [k.slug, rank(mix(ORDERED.filter((p) => p.cats.includes(k.slug)).slice(0, MAX_CAT), k.slug))]));
// Handmatige keuze per landingspagina: foto's (photos.id) in de opgegeven volgorde; ontbrekende id's worden overgeslagen.
export const pickGallery = (ids, slug) => ids.map((id) => dbPhotos.find((x) => x.id === id && !x.archived && localMap[x.url])).filter(Boolean).map((x) => fromDb(x, slug));
// Voor landingspagina's: eerst de portfolio-selectie van de categorie, daarna aangevuld met andere foto's uit die categorie (ook uit projecten).
export const catGallery = (slug, max) => {
  const base = CAT_LIST[slug] || [];
  if (base.length >= max) return base.slice(0, max);
  const used = new Set(base.map((p) => p.slug));
  const extra = dbPhotos.filter((x) => !x.portfolio && !x.archived && localMap[x.url] && (x.categories || []).includes(slug) && !used.has(x.id))
    .map((x) => fromDb(x, slug))
    .sort((a, b) => b.date.localeCompare(a.date));
  return rank([...base, ...extra].slice(0, max));
};

// Teksten per taal. Per categorie: hero, teksten, FAQ (GEO).
// Levering (besluit Martin, 2026-11-18): direct na het event de belangrijkste beelden, de rest binnen 1 à 2 dagen. Geen "tijdens het event bewerkt".
const TX = {
  en: {
    hero: { file: 'portfolio/mysteryland-sunset-stone-hand-stage.jpg', alt: 'Mysteryland main stage at sunset, a giant stone hand holding the DJ booth, red smoke and light beams over the crowd' },
    allTitle: 'Portfolio: event & festival photography | Martin Hols',
    allDesc: 'The best frames from 2,132 events by event and festival photographer Martin Hols: festivals, corporate, sport and shows. Tomorrowland, Defqon.1, Mysteryland, Formula 1.',
    catTitle: (slug, name) => `${({ festivals: 'Festival', corporate: 'Corporate event', sport: 'Sports', 'shows-music': 'Show and concert' })[slug] || name} photography portfolio | Martin Hols`,
    allNames: 'Tomorrowland · Defqon.1 · Mysteryland · Formula 1',
    hofH1: 'Hall of fame.', hofLead: 'The best frames from 2,132 events. Pick a category and the strongest shots rise to the top.',
    workWith: 'Work with me', contactAria: 'Contact Martin Hols', filter: 'Filter by category', all: 'All', allFrames: 'All frames',
    galName: 'Portfolio of Martin Hols', catGalName: (n) => `${n} portfolio of Martin Hols`,
    specs: 'Specialties', specsR: 'What I do best',
    faqH: { festivals: 'Festival photography, answered.', corporate: 'Corporate event photography, answered.', sport: 'Sports photography, answered.', 'shows-music': 'Show and concert photography, answered.' },
    latestCat: { festivals: 'Latest festival projects', corporate: 'Latest corporate projects', sport: 'Latest sport projects', 'shows-music': 'Latest shows / music projects' },
    CAT: {
      festivals: {
        hero: 'portfolio/defqon1-main-stage-daylight.jpg', pos: '50% 40%', alt: 'Defqon.1 main stage in daylight',
        names: 'Tomorrowland · Mysteryland · Festival grounds · Defqon.1',
        lead: 'Main stages, crowds and the moments in between.',
        seo: 'Festival photography by Martin Hols: main stages, crowds, pyro and fireworks at Tomorrowland, Defqon.1 and Mysteryland. The key images right after the event, the rest within 1–2 days.',
        faq: [
          ['How fast do you deliver festival photos?', 'Right after the event you get the key images, ready to share. The rest of the set follows within 1–2 days, depending on how soon you need it.'],
          ['Do you photograph pyro, SFX and fireworks?', 'Yes, it is one of my specialties. With the show cues in the briefing I am in position before the flames or fireworks go off.'],
          ['Do you work outside the Netherlands?', 'Yes. I am based in Hilversum and work wherever the event is, in the Netherlands and abroad.'],
          ['Which festivals have you photographed?', 'Tomorrowland, Defqon.1, Mysteryland, Pinkpop and Zwarte Cross, among others.'],
          ['How do I brief you?', 'Send a written callsheet with the programme, must-have moments, access and contacts. I plan positions, like overview spots and pyro cues, together with you and your partners.'],
        ],
      },
      corporate: {
        hero: 'portfolio/corporate-event-circular-auditorium.jpg', pos: '50% 45%', alt: 'Corporate event in a circular auditorium under a truss ceiling',
        names: 'Congresses · Company events · Brand activations',
        lead: 'Congresses, company days and brand events, shown at their best.',
        seo: 'Corporate event photography by Martin Hols: congresses, company days and brand activations. The key images right after the event, the rest within 1–2 days.',
        faq: [
          ['How fast do you deliver corporate event photos?', 'Right after the event you get the key images, ready to share. The rest of the set follows within 1–2 days, depending on how soon you need it.'],
          ['What kinds of corporate events do you photograph?', 'Congresses, company days, brand activations and award shows, from a single room to a full venue.'],
          ['Do you work outside the Netherlands?', 'Yes. I am based in Hilversum and work wherever the event is, in the Netherlands and abroad.'],
          ['How do I brief you?', 'Send a written callsheet with the programme, must-have moments, access and one contact person on site.'],
        ],
      },
      sport: {
        hero: 'portfolio/f1-las-vegas-fireworks-straight.jpg', pos: '50% 50%', alt: 'Fireworks above the main straight and grandstands at the Las Vegas Grand Prix',
        names: 'Formula 1 · Handball · Arenas',
        lead: 'Speed, crowds and the decisive moments, from the grandstand to the podium.',
        seo: 'Sports event photography by Martin Hols: Formula 1 Las Vegas Grand Prix, handball and more. The key images right after the event, the rest within 1–2 days.',
        faq: [
          ['How fast do you deliver sports photos?', 'Right after the event you get the key images, ready to share. The rest of the set follows within 1–2 days, depending on how soon you need it.'],
          ['Which sports events have you photographed?', 'The Formula 1 Dutch Grand Prix in Zandvoort and the Las Vegas Grand Prix, and the 2025 handball World Championship, among others.'],
          ['Do you photograph the atmosphere as well as the action?', 'Yes. I cover the sport, the crowd, the venue and the brand moments around it, so you get the whole story of the event.'],
          ['Do you work outside the Netherlands?', 'Yes. I am based in Hilversum and work wherever the event is, in the Netherlands and abroad.'],
        ],
      },
      'shows-music': {
        hero: 'portfolio/live-show-flame-jets-video-screen.jpg', pos: '50% 50%', alt: 'Flame jets in front of a giant video screen during a live show',
        names: 'Live shows · DJs · Artists',
        lead: 'Artists, light and sound, from club stages to arena shows.',
        seo: 'Show and concert photography by Martin Hols: DJs, artists, pyro and light shows. The key images right after the event, the rest within 1–2 days.',
        faq: [
          ['How fast do you deliver show photos?', 'Right after the event you get the key images, ready to share. The rest of the set follows within 1–2 days, depending on how soon you need it.'],
          ['Do you photograph pyro and light shows?', 'Yes, it is one of my specialties. I learn the cues, take my spot early and wait for the moment it all goes off.'],
          ['Can you photograph artists and DJs on stage?', 'Yes, from the front row, from above and from the crowd, so you get both the artist and the show around them.'],
          ['Do you work outside the Netherlands?', 'Yes. I am based in Hilversum and work wherever the event is, in the Netherlands and abroad.'],
        ],
      },
    },
    // Eigen specialiteiten per categorie (beeld blijft gelijk aan de standaardset).
    SPEC_TEXT: {
      festivals: [['Main stage overviews', 'The whole stage, the crowd and the build, shown the way it was designed.'], ['Pyro, fireworks and lasers', 'Caught at the exact moment they peak. I learn the cues and take my spot early.'], ['Crowd and atmosphere', 'The people, the energy and the moments between the shows.']],
      corporate: [['Speakers and stage', 'Clear, confident portraits of speakers and a stage that looks as good as it is.'], ['Networking and atmosphere', 'Real conversations and the mood of the day, not stiff group photos.'], ['Brand and sponsor moments', 'Every partner and activation, delivered in a set your marketing team can use.']],
      sport: [['Action and podium', 'The decisive moments, from the start line to the podium.'], ['Crowd and venue', 'Grandstands, arenas and the people who make the atmosphere.'], ['Brand activations', 'Sponsor moments around the sport, shot as carefully as the sport itself.']],
      'shows-music': [['Artists on stage', 'Front row, from above and from the crowd, so you get the artist and the show around them.'], ['Light shows and pyro', 'Lasers, flames and fireworks, caught at the exact moment they peak.'], ['Crowd and backstage', 'The energy in the room and the moments the audience never sees.']],
    },
    SPECS: [
      ['Overview photography', 'The full picture: stages, crowds and venues, shown the way the event was designed.', 'Pinkpop main stage and festival sign at sunset, seen from above the crowd'],
      ['SFX and pyro', 'Fire, fireworks, lasers and confetti, caught at the exact moment they peak.', 'Pyro fountains and fireworks behind an ornate arena stage in front of a packed crowd'],
      ['Superfast delivery', 'The key images right after the event, the rest of the set within 1–2 days.', 'Formula 1 car taking a corner at the Dutch Grand Prix in Zandvoort'],
    ],
  },
  nl: {
    hero: { file: 'portfolio/mysteryland-sunset-stone-hand-stage.jpg', alt: 'Mainstage van Mysteryland bij zonsondergang, een gigantische stenen hand houdt de dj-booth vast, rode rook en lichtbundels boven het publiek' },
    allTitle: 'Portfolio eventfotografie | Martin Hols',
    allDesc: 'De beste beelden uit 2.132 events van eventfotograaf Martin Hols: festivals, zakelijke events, sport en shows. Tomorrowland, Defqon.1, Pinkpop, Formule 1.',
    catTitle: (slug) => ({ festivals: 'Festivalfotograaf voor mainstages en pyro | Martin Hols', corporate: 'Zakelijke eventfotograaf voor congressen | Martin Hols', sport: 'Sportfotograaf voor evenementen | Martin Hols', 'shows-music': 'Concertfotograaf en showfotografie | Martin Hols' })[slug],
    allNames: 'Tomorrowland · Defqon.1 · Mysteryland · Formule 1',
    hofH1: 'Hall of fame.', hofLead: 'De beste beelden uit 2.132 events. Kies een categorie en de sterkste foto’s komen bovenaan.',
    workWith: 'Werk met mij', contactAria: 'Contact met Martin Hols', filter: 'Filter op categorie', all: 'Alle', allFrames: 'Alle foto’s',
    galName: 'Portfolio van Martin Hols', catGalName: (n) => `Portfolio ${n.toLowerCase()} van Martin Hols`,
    specs: 'Specialismen', specsR: 'Waar ik het best in ben',
    faqH: { festivals: 'Festivalfotografie, veelgestelde vragen.', corporate: 'Zakelijke eventfotografie, veelgestelde vragen.', sport: 'Sportfotografie, veelgestelde vragen.', 'shows-music': 'Concert- en showfotografie, veelgestelde vragen.' },
    latestCat: { festivals: 'Laatste festivalprojecten', corporate: 'Laatste zakelijke projecten', sport: 'Laatste sportprojecten', 'shows-music': 'Laatste show- en muziekprojecten' },
    CAT: {
      festivals: {
        hero: 'portfolio/defqon1-main-stage-daylight.jpg', pos: '50% 40%', alt: 'Mainstage van Defqon.1 bij daglicht',
        names: 'Tomorrowland · Mysteryland · Festivalterreinen · Defqon.1',
        lead: 'Mainstages, publiek en de momenten daartussen.',
        seo: 'Festivalfotograaf Martin Hols fotografeert mainstages, publiek, pyro en vuurwerk op Tomorrowland, Defqon.1 en Mysteryland. Beelden direct na afloop.',
        faq: [
          ['Hoe snel lever je festivalfoto’s?', 'Direct na het event krijg je de belangrijkste beelden, klaar om te delen. De rest van de set volgt binnen 1 à 2 dagen, afhankelijk van hoe snel je ze nodig hebt.'],
          ['Fotografeer je pyro, SFX en vuurwerk?', 'Ja, dat is een van mijn specialismen. Met de showcues in de briefing sta ik op mijn plek voordat de vlammen of het vuurwerk afgaan.'],
          ['Werk je ook buiten Nederland?', 'Ja. Ik woon in Hilversum en werk waar het event is, in Nederland en in het buitenland.'],
          ['Welke festivals heb je gefotografeerd?', 'Onder meer Tomorrowland, Defqon.1, Mysteryland, Pinkpop en Zwarte Cross.'],
          ['Hoe brief ik je?', 'Stuur een schriftelijke callsheet met het programma, de momenten die er echt in moeten, de toegang en de contactpersonen. Samen met jou en je partners plan ik de posities, zoals overzichtsplekken en pyro-cues.'],
        ],
      },
      corporate: {
        hero: 'portfolio/corporate-event-circular-auditorium.jpg', pos: '50% 45%', alt: 'Zakelijk event in een rond auditorium onder een plafond van trussen',
        names: 'Congressen · Bedrijfsevents · Merkactivaties',
        lead: 'Congressen, bedrijfsdagen en merkevents, op hun best in beeld.',
        seo: 'Zakelijke eventfotografie: congressen, bedrijfsdagen, awardshows en merkactivaties. De belangrijkste beelden direct na afloop, de rest binnen 1 à 2 dagen.',
        faq: [
          ['Hoe snel lever je foto’s van een zakelijk event?', 'Direct na het event krijg je de belangrijkste beelden, klaar om te delen. De rest van de set volgt binnen 1 à 2 dagen, afhankelijk van hoe snel je ze nodig hebt.'],
          ['Wat voor zakelijke events fotografeer je?', 'Congressen, bedrijfsdagen, merkactivaties en awardshows, van één zaal tot een complete locatie.'],
          ['Werk je ook buiten Nederland?', 'Ja. Ik woon in Hilversum en werk waar het event is, in Nederland en in het buitenland.'],
          ['Hoe brief ik je?', 'Stuur een schriftelijke callsheet met het programma, de momenten die er echt in moeten, de toegang en één contactpersoon op locatie.'],
        ],
      },
      sport: {
        hero: 'portfolio/f1-las-vegas-fireworks-straight.jpg', pos: '50% 50%', alt: 'Vuurwerk boven het rechte stuk en de tribunes bij de Las Vegas Grand Prix',
        names: 'Formule 1 · Handbal · Arena’s',
        lead: 'Snelheid, publiek en de beslissende momenten, van de tribune tot het podium.',
        seo: 'Sportfotograaf voor evenementen: de Formule 1 in Zandvoort en Las Vegas, het WK Handbal en meer. De belangrijkste beelden direct na afloop.',
        faq: [
          ['Hoe snel lever je sportfoto’s?', 'Direct na het event krijg je de belangrijkste beelden, klaar om te delen. De rest van de set volgt binnen 1 à 2 dagen, afhankelijk van hoe snel je ze nodig hebt.'],
          ['Welke sportevenementen heb je gefotografeerd?', 'Onder meer de Formule 1 Dutch Grand Prix in Zandvoort, de Las Vegas Grand Prix en het WK Handbal 2025.'],
          ['Fotografeer je naast de actie ook de sfeer?', 'Ja. Ik fotografeer de sport, het publiek, de locatie en de merkmomenten eromheen, zodat je het hele verhaal van het event krijgt.'],
          ['Werk je ook buiten Nederland?', 'Ja. Ik woon in Hilversum en werk waar het event is, in Nederland en in het buitenland.'],
        ],
      },
      'shows-music': {
        hero: 'portfolio/live-show-flame-jets-video-screen.jpg', pos: '50% 50%', alt: 'Vlammenwerpers voor een gigantisch videoscherm tijdens een liveshow',
        names: 'Liveshows · Dj’s · Artiesten',
        lead: 'Artiesten, licht en geluid, van clubpodium tot arenashow.',
        seo: 'Concertfotograaf Martin Hols fotografeert dj’s, artiesten, pyro en lichtshows. De belangrijkste beelden direct na afloop, de rest binnen 1 à 2 dagen.',
        faq: [
          ['Hoe snel lever je foto’s van een show?', 'Direct na het event krijg je de belangrijkste beelden, klaar om te delen. De rest van de set volgt binnen 1 à 2 dagen, afhankelijk van hoe snel je ze nodig hebt.'],
          ['Fotografeer je pyro en lichtshows?', 'Ja, dat is een van mijn specialismen. Ik leer de cues, sta vroeg op mijn plek en wacht op het moment dat alles afgaat.'],
          ['Kun je artiesten en dj’s op het podium fotograferen?', 'Ja, vanaf de eerste rij, van bovenaf en vanuit het publiek, zodat je zowel de artiest als de show eromheen krijgt.'],
          ['Werk je ook buiten Nederland?', 'Ja. Ik woon in Hilversum en werk waar het event is, in Nederland en in het buitenland.'],
        ],
      },
    },
    SPEC_TEXT: {
      festivals: [['Overzichten van de mainstage', 'Het hele podium, het publiek en de opbouw, in beeld zoals het bedacht is.'], ['Pyro, vuurwerk en lasers', 'Vastgelegd op het exacte moment dat ze pieken. Ik leer de cues en sta vroeg op mijn plek.'], ['Publiek en sfeer', 'De mensen, de energie en de momenten tussen de shows.']],
      corporate: [['Sprekers en podium', 'Heldere, zelfverzekerde portretten van sprekers en een podium dat er net zo goed uitziet als het is.'], ['Netwerken en sfeer', 'Echte gesprekken en de sfeer van de dag, geen stijve groepsfoto’s.'], ['Merk- en sponsormomenten', 'Elke partner en activatie, geleverd in een set waar je marketingteam mee verder kan.']],
      sport: [['Actie en podium', 'De beslissende momenten, van de startlijn tot het podium.'], ['Publiek en locatie', 'Tribunes, arena’s en de mensen die de sfeer maken.'], ['Merkactivaties', 'Sponsormomenten rond de sport, net zo zorgvuldig gefotografeerd als de sport zelf.']],
      'shows-music': [['Artiesten op het podium', 'Vanaf de eerste rij, van bovenaf en vanuit het publiek, zodat je de artiest én de show eromheen krijgt.'], ['Lichtshows en pyro', 'Lasers, vlammen en vuurwerk, vastgelegd op het exacte moment dat ze pieken.'], ['Publiek en backstage', 'De energie in de zaal en de momenten die het publiek nooit ziet.']],
    },
    SPECS: [
      ['Overzichtsfotografie', 'Het complete plaatje: podia, publiek en locaties, in beeld zoals het event bedacht is.', 'Mainstage en festivalbord van Pinkpop bij zonsondergang, van boven het publiek gezien'],
      ['SFX en pyro', 'Vuur, vuurwerk, lasers en confetti, vastgelegd op het exacte moment dat ze pieken.', 'Pyrofonteinen en vuurwerk achter een sierlijk arenapodium voor een volle zaal'],
      ['Supersnelle levering', 'De belangrijkste beelden direct na het event, de rest van de set binnen 1 à 2 dagen.', 'Formule 1-auto neemt een bocht tijdens de Dutch Grand Prix in Zandvoort'],
    ],
  },
};
const SPEC_IMG = [['pinkpop-overview-stage-sunset.jpg', '50% 45%'], ['arena-stage-pyro-fireworks-crowd.jpg', '50% 50%'], ['f1-zandvoort-race-car-corner.jpg', '55% 55%']];

const nameOf = (p, lang) => tr(lang).generic[p.name] || p.name;
const altOf = (p, lang) => (lang === 'nl' && p.altNl) || p.alt;

/** Portfoliotegel. Gebruik tileFor(lang) als map-functie. */
export const tileFor = (lang = 'en') => (p) => { const t = tr(lang), alt = altOf(p, lang), nm = nameOf(p, lang); return `<a class="tile ${p.size}" href="${p.full}" data-cat="${p.cats.join(' ')}" data-name="${esc(nm)}" data-rank="${esc(p.rank)}" data-catname="${esc(t.cats[p.cat] || CATS[p.cat])}" data-alt="${esc(alt)}" aria-label="${t.lb.open}: ${esc(alt)}">${img(p.file, alt, { style: `object-position:${p.pos}`, thumb: p.thumbOpt })}<span class="fade"></span><span class="cap"><span class="nm">${esc(nm)}</span></span><span class="rb">${ARROW}</span></a>`; };
export const tile = tileFor('en');

export const lightboxFor = (lang = 'en') => { const B = tr(lang).lb; return `
  <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="${B.viewer}" hidden>
    <button type="button" class="bd" data-lb-close aria-label="${B.close}"></button>
    <figure><img alt="" data-lb-img><figcaption><span class="ce" data-lb-rank></span><span class="nm" data-lb-name></span><span class="ce" data-lb-count></span></figcaption></figure>
    <button type="button" class="ctl x" data-lb-close aria-label="${B.close}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <button type="button" class="ctl pv" data-lb-prev aria-label="${B.prev}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    <button type="button" class="ctl nx" data-lb-next aria-label="${B.next}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
  </div>`; };
export const lightbox = lightboxFor('en');

export const gallerySchema = (list, url, name, lang) => ({
  '@context': 'https://schema.org',
  '@type': 'ImageGallery', '@id': url + '#gallery', url, name, inLanguage: lang,
  author: { '@id': `${SITE.url}/#martin` }, creator: { '@id': `${SITE.url}/#martin` },
  image: list.map((p) => ({ '@type': 'ImageObject', contentUrl: SITE.url + p.full, thumbnailUrl: SITE.url + (p.db ? (localMap[p.file] || {}).thumb || p.full : `/img/portfolio/${p.slug}-s.jpg`), caption: altOf(p, lang), name: `${nameOf(p, lang)}, ${tr(lang).cats[p.cat] || CATS[p.cat]}`, creator: { '@id': `${SITE.url}/#martin` }, creditText: 'Martin Hols', copyrightNotice: '© Martin Hols' })),
});

const specs = (slug, lang) => { const X = TX[lang], T = slug && X.SPEC_TEXT[slug]; const L = X.SPECS.map((x, i) => [T ? T[i][0] : x[0], T ? T[i][1] : x[1], SPEC_IMG[i][0], SPEC_IMG[i][1], x[2]]); return `
  <section class="cream specs" data-theme="cream" aria-labelledby="sp-h">
    <div class="hh"><p class="t-eyebrow acc" id="sp-h">${X.specs}</p><p class="t-eyebrow dim hh-r">${X.specsR}</p></div>
    <div class="spg">${L.map(([t, d, f, pos, alt], i) => `<div class="sp"><span class="im">${img(f, alt, { style: `object-position:${pos}` })}</span><span class="tx"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${t}</span><span class="d">${d}</span></span></div>`).join('')}</div>
  </section>`; };

export const projSec = (slug, name, lang = 'en') => {
  const t = tr(lang), L = (h) => lk(lang, h);
  const list = PROJECTS.filter((p) => p.cat === slug).slice(0, 3);
  if (!list.length) return '';
  const cat = (p) => t.cats[p.cat] || CATS[p.cat], alt = (p) => (lang === 'nl' && p.altNl) || p.alt;
  const card = (p, aria = false) => `<a class="pj" href="${L(p.href)}"${aria ? ' aria-hidden="true" tabindex="-1"' : ''}>${img(p.file, aria ? '' : alt(p), { style: `object-position:${p.pos}`, sizes: '(min-width:1100px) 34vw, 85vw' })}<p class="t-eyebrow acc k">${cat(p)}</p><p class="tt">${esc(p.title)}</p></a>`;
  return `
  <section class="panel projects" aria-labelledby="projects-h">
    <div class="hd">
      <div><p class="t-eyebrow acc">${t.lp.projects}</p><h2 id="projects-h">${TX[lang].latestCat[slug] || name}</h2></div>
      <a class="btn btn-p" href="${L('/projects')}">${t.lp.allProjects} <span class="ic">${ARROW16}</span></a>
    </div>
    <div class="pgrid">
      ${list.map((p) => `<a class="pc" href="${L(p.href)}">${img(p.file, alt(p), { style: `object-position:${p.pos}` })}<p class="t-eyebrow acc k">${cat(p)}</p><p class="tt">${esc(p.title)}</p></a>`).join('')}
    </div>
    <div class="car"><div class="cartrack">${list.map((p) => card(p)).join('')}${list.map((p) => card(p, true)).join('')}</div></div>
    <a class="m-btn p btn-m" href="${L('/projects')}" style="margin-top:20px">${t.lp.allProjects} <span class="ic">${ARROW16}</span></a>
  </section>`;
};

const faqSec = (c, slug, lang) => { const t = tr(lang); return `
  <section class="cream faqs" data-theme="cream" aria-labelledby="faq-h">
    <div class="fq-l">
      <p class="t-eyebrow acc">${t.lp.faq}</p>
      <h2 id="faq-h">${TX[lang].faqH[slug]}</h2>
      <p class="lead">${t.lp.faqLead}</p>
      <a class="btn btn-o plain" href="${lk(lang, '/contact')}" style="color:var(--ink);border-color:var(--line-strong)">${t.lp.askMore}</a>
    </div>
    <div class="faq">${c.faq.map(([q, a]) => `<details class="qa" open><summary><h3>${esc(q)}</h3><span class="pl" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span></summary><p>${esc(a)}</p></details>`).join('')}</div>
  </section>`; };

function build(slug, lang) {
  const t = tr(lang), X = TX[lang], L = (h) => lk(lang, h);
  const isAll = !slug;
  const c = isAll ? null : X.CAT[slug];
  const name = isAll ? 'Portfolio' : t.cats[slug] || CATS[slug];
  const list = isAll ? PHOTOS : CAT_LIST[slug];
  const path = L(isAll ? '/portfolio' : `/portfolio/${slug}`);
  const url = SITE.url + path;
  const best = bestPhoto(isAll ? 'all' : slug);
  const bestAlt = best && lang === 'nl' ? (dbPhotos.find((x) => x.url === best.file) || {}).alt_nl || best.alt : best && best.alt;
  const hero = isAll ? (best ? { ...best, alt: bestAlt } : { file: X.hero.file, alt: X.hero.alt, pos: '50% 45%' }) : best ? { ...best, alt: bestAlt } : { file: c.hero, alt: c.alt, pos: c.pos };
  const pills = [['all', X.all, PHOTOS.length, L('/portfolio')]].concat(SITE.categories.map((k) => [k.slug, t.cats[k.slug] || k.name, CAT_LIST[k.slug].length, L(`/portfolio/${k.slug}`)]));
  return {
    path, lang,
    title: isAll ? X.allTitle : X.catTitle(slug, name),
    description: isAll ? X.allDesc : c.seo,
    ogImage: hero.file,
    jsonld: [
      gallerySchema(list, url, isAll ? X.galName : X.catGalName(name), lang),
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + (lang === 'nl' ? '/nl' : '/') }, { '@type': 'ListItem', position: 2, name: 'Portfolio', item: SITE.url + L('/portfolio') }].concat(isAll ? [] : [{ '@type': 'ListItem', position: 3, name, item: url }]) },
      ...(isAll ? [] : [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }]),
    ],
    body: `
  <header class="panel phero" id="main">
    ${img(hero.file, hero.alt, { priority: true, style: `object-position:${hero.pos}` })}
    <div class="shade"></div>
    ${header('/portfolio', lang)}
    <div class="ph-tx">
      <div class="eyebrows"><p class="t-eyebrow acc">Portfolio</p><i></i><p class="t-eyebrow dim">${isAll ? X.allNames : c.names}</p></div>
      <h1>${isAll ? X.hofH1 : name + '.'}</h1>
      <p class="lead">${isAll ? X.hofLead : c.lead}</p>
    </div>
    <div class="notch n-br ph-n">
      <div><p class="t-eyebrow" style="font-size:11px;line-height:14px;opacity:.7">${X.workWith}</p><p class="t-h4" style="margin-top:4px">Contact</p></div>
      <a class="rb" href="${L('/contact')}" aria-label="${X.contactAria}" style="width:56px;height:56px">${ARROW}</a>
    </div>
  </header>

  <section class="panel gal" id="gallery" aria-labelledby="gal-h">
    <div class="gh">
      <div><p class="t-eyebrow acc">${isAll ? t.hof : name}</p><h2 id="gal-h">Portfolio.</h2></div>
      ${isAll
        ? `<nav class="fp" aria-label="${X.filter}">${pills.map(([k, l, n, href]) => `<a href="${href}" data-filter="${k}"${k === 'all' ? ' class="on" aria-current="true"' : ''}>${l}<i>${n}</i></a>`).join('')}</nav>`
        : `<a class="btn btn-l" href="${L('/portfolio')}">${X.allFrames} <span class="ic">${ARROW16}</span></a>`}
    </div>
    <div class="grid" data-gallery>
      ${list.map(tileFor(lang)).join('')}
    </div>
  </section>
  ${lightboxFor(lang)}
  ${specs(isAll ? null : slug, lang)}
  ${isAll ? '' : faqSec(c, slug, lang)}
  ${isAll ? '' : projSec(slug, name, lang)}
  ${contactSection('portfolio/mysteryland-stage-sunset-fireworks.jpg', lang)}
  ${footer(lang)}`,
  };
}

export const pages = ['en', 'nl'].flatMap((lang) => [build(null, lang), ...SITE.categories.map((c) => build(c.slug, lang))]);
