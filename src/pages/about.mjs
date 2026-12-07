import fs from 'node:fs';
import { SITE } from '../site.mjs';
import { arrowsLink, img, header, contactSection, footer, ARROW16, ICONS } from '../layout.mjs';
import { tr, lk } from '../i18n.mjs';

const logos = [
  ['logo-albert-heijn.png', 'Albert Heijn', 'width:159px;height:64px'],
  ['logo-tomorrowland.png', 'Tomorrowland', 'width:120px;height:64px'],
  ['logo-mojo.png', 'MOJO', 'width:190px;height:46px'],
  ['logo-gall-and-gall.png', 'Gall & Gall', 'width:188px;height:64px'],
  ['logo-formula-1.png', 'Formula 1', 'width:147px;height:64px'],
  ['logo-q-dance.png', 'Q-dance', ''],
  ['logo-klm.png', 'KLM Royal Dutch Airlines', ''],
  ['logo-etos.png', 'Etos', ''],
  ['logo-hema.png', 'HEMA', ''],
  ['logo-bynder.png', 'Bynder', ''],
  ['logo-as-watson.png', 'AS Watson', ''],
  ['logo-pinkpop.png', 'Pinkpop', ''],
  ['logo-down-the-rabbit-hole.png', 'Down The Rabbit Hole', ''],
  ['logo-zwarte-cross.png', 'Zwarte Cross', ''],
  ['logo-concert-at-sea.png', 'Concert at SEA', ''],
  ['logo-agents-after-all.png', 'Agents After All', ''],
  ['logo-7th-sunday-festival.png', '7th Sunday Festival', ''],
  ['logo-sendcloud.png', 'Sendcloud', ''],
  ['logo-google.png', 'Google', ''],
  ['logo-bakertilly.png', 'Baker Tilly', ''],
  ['logo-sport-vibes.png', 'Sport Vibes', ''],
  ['logo-la-fuente.png', 'La Fuente', ''],
  ['logo-538.png', 'Radio 538', ''],
  ['logo-slam.png', 'SLAM!', ''],
];

// Teksten per taal. Levering (besluit Martin, 2026-11-18): direct na het event de belangrijkste beelden, de rest binnen 1 à 2 dagen.
const TX = {
  en: {
    title: 'About Martin Hols | Event and festival photographer',
    description: 'Martin Hols is an event and festival photographer from Hilversum, the Netherlands. 2,132 events in 10+ years, winner of the European Event Photography Award, trusted by Albert Heijn, Tomorrowland and Formula 1.',
    facts: [
      ['Who', 'Martin Hols, event and festival photographer'],
      ['Based in', 'Hilversum, the Netherlands'],
      ['Experience', '2,132 events in 10+ years'],
      ['Award', 'European Event Photography Award'],
      ['Clients', 'Albert Heijn, Tomorrowland, MOJO, Gall & Gall, Formula 1'],
      ['Specialties', 'Overview photography, SFX and pyro, superfast delivery'],
      ['Events', 'Festivals, corporate, sport, shows and music'],
      ['Part of', 'The Arrows'],
    ],
    story: [
      'After studying psychology, I became a web designer. Working on different projects, I slowly found my way into photography. I went to a lot of concerts, and one night I watched a photographer working right up close to the music. Something clicked: this is what I wanted to do.',
      'At home I would watch the closing shows of festivals again and again, thinking: one day I’ll work in music. One day I’ll be on the big stages of Defqon.1 and Tomorrowland. So I bought a camera, left everything else behind and went for it.',
      'I said yes to everything I could get: nightclubs, student parties, photo booths. Those nights were my first real miles. I taught myself a lot in Photoshop, and my background in web design and marketing helped me understand what clients actually needed from their images. Step by step I grew, mostly in corporate events and music, and built a group of regular clients along the way.',
      'From 2021 the chances started coming, one after another, and I took each one with both hands. That same year I started The Arrows. I was flown abroad more often, and my fast editing and my focus on overviews and special effects brought me to bigger festivals. In 2023 I chose to focus fully on events and music.',
      'The award confirmed that the way I work is right: be there, be prepared and deliver. Every time I’m on one of those stages, I still think of the guy on the couch rewatching closing shows.',
    ],
    timeline: [
      ['Start', 'Psychology, then web design'],
      ['The spark', 'Concerts, a first camera and all in'],
      ['First miles', 'Nightclubs, student parties, photo booths'],
      ['2021', 'The Arrows and the first jobs abroad'],
      ['2023', 'Full focus on events and music'],
      ['Award', 'European Event Photography Award'],
    ],
    frames: [
      ['festivals', 'Defqon.1', 'Defqon.1 main stage in daylight'],
      ['sport', 'F1 Las Vegas Grand Prix', 'Formula 1 Las Vegas Grand Prix'],
      ['shows-music', 'Defqon.1', 'Two DJs on the Defqon.1 stage in front of a packed crowd'],
      ['corporate', 'Corporate event', 'Corporate event in a circular auditorium'],
    ],
    how: [
      ['Briefing', 'You send a written callsheet with the programme, the must-have moments, access and one contact person on site.'],
      ['Preparation', 'Together with you and your partners on the event, I plan the positions, like overview spots and pyro cues, and we arrange access in advance.'],
      ['On the day', 'I photograph the show, the crowd and the brand moments, and keep the key images ready for right after the event.'],
      ['Delivery', 'The key images land in your inbox right after the event. The rest of the edited set follows within 1–2 days, depending on how soon you need it.'],
    ],
    specs: [
      ['Overview photography', 'It’s the big picture that gets me: a full main stage, thousands of hands in the air, a whole production working together. I’ll climb a tower or find a roof to show an event the way its makers designed it.', 'Pinkpop main stage and festival sign at sunset, seen from above the crowd'],
      ['SFX and pyro', 'Fire, fireworks, lasers, confetti. The moment it all goes off is the peak of the show, and it lasts a second. I learn the cues, take my spot early and wait for it. That second still gives me goosebumps.', 'Pyro fountains and fireworks behind an ornate arena stage in front of a packed crowd'],
      ['Superfast delivery', 'An event moves fast, and so does its story online. That’s why the key images are in your inbox right after the event, so your team can share them while everyone is still talking about the night. The rest follows within 1–2 days.', 'Formula 1 car taking a corner at the Dutch Grand Prix in Zandvoort'],
    ],
    portrait: 'Portrait of Martin Hols',
    workAlts: ['Martin Hols smiling behind his Canon camera while photographing an event', 'Martin Hols with a camera on a monopod at a festival crowd barrier', 'Martin Hols raising his Canon camera to photograph a crowd'],
    atWork: 'Martin Hols at work', choose: 'Choose photo', photo: 'Photo',
    logosH: 'I’ve created content and photographed for brands and events like', portfolio: 'View portfolio',
    meet: 'Meet your photographer', h1: '2,132 events. Clients who come back year after year.', lead: 'You can rely on me. That is why Albert Heijn, Tomorrowland and many festivals keep booking me.',
    about: 'About', introH: 'Based in the Netherlands, working wherever the event is.',
    intro1: 'I’m Martin Hols, an event and festival photographer. In more than ten years I’ve covered 2,132 events, from festival main stages to brand activations and Formula 1.',
    intro2: (a) => `In 2025 I won the ${a} in the category Music Events – Concerts, with the image “The Last Warrior”.`,
    kinds: 'kinds of events',
    glance: 'At a glance', glanceH: 'Martin Hols in eight facts.', glanceLead: 'The short version, for anyone who needs to know who they are hiring.',
    storyAlt: 'Martin Hols smiling up at the camera on a festival site, holding two Canon cameras', storyCap: 'Still close to the music, two cameras in hand',
    storyE: 'My story', storyH: 'It started in the front row.', road: 'The road so far',
    framesE: 'Selected frames', framesH: 'Four kinds of events.', howH: 'How I work.', howR: 'From briefing to delivery', specsH: 'What I love to shoot.', specsE: 'Specialties',
    pageName: 'About Martin Hols', job: 'Event photographer', home: 'Hilversum, the Netherlands',
    personDesc: 'Event and festival photographer from Hilversum, the Netherlands. Covered 2,132 events in more than ten years, from festival main stages to brand activations and Formula 1.',
    knows: ['Event photography', 'Festival photography', 'Overview photography', 'Pyro and special effects photography', 'Corporate event photography', 'Sports photography', 'Concert photography'],
  },
  nl: {
    title: 'Over Martin Hols | Eventfotograaf uit Hilversum',
    description: 'Martin Hols is eventfotograaf uit Hilversum. 2.132 events in 10+ jaar, winnaar European Event Photography Award, steeds opnieuw geboekt door Albert Heijn.',
    facts: [
      ['Wie', 'Martin Hols, event- en festivalfotograaf'],
      ['Gevestigd in', 'Hilversum'],
      ['Ervaring', '2.132 events in 10+ jaar'],
      ['Award', 'European Event Photography Award'],
      ['Opdrachtgevers', 'Albert Heijn, Tomorrowland, MOJO, Gall & Gall, Formule 1'],
      ['Specialismen', 'Overzichtsfoto’s, SFX en pyro, supersnelle levering'],
      ['Events', 'Festivals, zakelijk, sport, shows en muziek'],
      ['Onderdeel van', 'The Arrows'],
    ],
    story: [
      'Na mijn studie psychologie werd ik webdesigner. Via verschillende projecten rolde ik langzaam de fotografie in. Ik ging naar veel concerten, en op een avond zag ik een fotograaf vlak bij de muziek aan het werk. Er klikte iets: dit wilde ik doen.',
      'Thuis keek ik de closing shows van festivals keer op keer terug en dacht ik: ooit werk ik in de muziek. Ooit sta ik op de grote podia van Defqon.1 en Tomorrowland. Dus kocht ik een camera, liet ik al het andere achter me en ging ik ervoor.',
      'Ik zei ja tegen alles wat ik kon krijgen: nachtclubs, studentenfeesten, photobooths. Die avonden waren mijn eerste echte vlieguren. Ik leerde mezelf veel in Photoshop, en door mijn achtergrond in webdesign en marketing begreep ik wat opdrachtgevers echt nodig hadden van hun beelden. Stap voor stap groeide ik, vooral in zakelijke events en muziek, en onderweg bouwde ik een groep vaste opdrachtgevers op.',
      'Vanaf 2021 kwamen de kansen, de een na de ander, en ik greep ze allemaal met beide handen aan. Datzelfde jaar begon ik The Arrows. Ik werd vaker naar het buitenland gevlogen, en mijn snelle editing en mijn focus op overzichten en special effects brachten me bij grotere festivals. In 2023 koos ik ervoor om me volledig op events en muziek te richten.',
      'De award bevestigde dat mijn manier van werken klopt: er zijn, voorbereid zijn en leveren. Elke keer dat ik op een van die podia sta, denk ik nog aan die jongen op de bank die closing shows terugkeek.',
    ],
    timeline: [
      ['Start', 'Psychologie, daarna webdesign'],
      ['De vonk', 'Concerten, een eerste camera en all-in'],
      ['Eerste vlieguren', 'Nachtclubs, studentenfeesten, photobooths'],
      ['2021', 'The Arrows en de eerste klussen in het buitenland'],
      ['2023', 'Volledige focus op events en muziek'],
      ['Award', 'European Event Photography Award'],
    ],
    frames: [
      ['festivals', 'Defqon.1', 'Mainstage van Defqon.1 bij daglicht'],
      ['sport', 'F1 Las Vegas Grand Prix', 'Formule 1 Las Vegas Grand Prix'],
      ['shows-music', 'Defqon.1', 'Twee dj’s op het podium van Defqon.1 voor een volle menigte'],
      ['corporate', 'Zakelijk event', 'Zakelijk event in een rond auditorium'],
    ],
    how: [
      ['Briefing', 'Je stuurt een schriftelijke callsheet met het programma, de momenten die er echt in moeten, de toegang en één contactpersoon op locatie.'],
      ['Voorbereiding', 'Samen met jou en je partners op het event plan ik de posities, zoals overzichtsplekken en pyro-cues, en we regelen de toegang vooraf.'],
      ['Op de dag', 'Ik fotografeer de show, het publiek en de merkmomenten, en zet de belangrijkste beelden klaar voor direct na het event.'],
      ['Levering', 'Direct na het event krijg je de belangrijkste beelden. De rest van de bewerkte set volgt binnen 1 à 2 dagen, afhankelijk van hoe snel je ze nodig hebt.'],
    ],
    specs: [
      ['Overzichtsfotografie', 'Het grote plaatje, daar gaat het mij om: een volle mainstage, duizenden handen in de lucht, een complete productie die samenwerkt. Ik klim een toren op of zoek een dak om een event te laten zien zoals de makers het bedacht hebben.', 'Mainstage en festivalbord van Pinkpop bij zonsondergang, van boven het publiek gezien'],
      ['SFX en pyro', 'Vuur, vuurwerk, lasers, confetti. Het moment dat alles afgaat is het hoogtepunt van de show, en het duurt één seconde. Ik leer de cues, sta vroeg op mijn plek en wacht. Van die seconde krijg ik nog steeds kippenvel.', 'Pyrofonteinen en vuurwerk achter een sierlijk arenapodium voor een volle zaal'],
      ['Supersnelle levering', 'Een event gaat snel, en het verhaal online ook. Daarom krijg je direct na het event de belangrijkste beelden, zodat je team ze kan delen terwijl iedereen het nog over de avond heeft. De rest volgt binnen 1 à 2 dagen.', 'Formule 1-auto neemt een bocht tijdens de Dutch Grand Prix in Zandvoort'],
    ],
    portrait: 'Portret van Martin Hols',
    workAlts: ['Martin Hols lacht achter zijn Canon-camera terwijl hij een event fotografeert', 'Martin Hols met een camera op een monopod bij de dranghekken op een festival', 'Martin Hols heft zijn Canon-camera om het publiek te fotograferen'],
    atWork: 'Martin Hols aan het werk', choose: 'Kies een foto', photo: 'Foto',
    logosH: 'Ik maakte content en foto’s voor merken en events als', portfolio: 'Bekijk portfolio',
    meet: 'Maak kennis met je fotograaf', h1: '2.132 events. Opdrachtgevers die elk jaar terugkomen.', lead: 'Op mij kun je bouwen. Daarom boeken Albert Heijn, Tomorrowland en veel festivals me steeds opnieuw.',
    about: 'Over mij', introH: 'Gevestigd in Nederland, aan het werk waar het event is.',
    intro1: 'Ik ben Martin Hols, event- en festivalfotograaf. In ruim tien jaar fotografeerde ik 2.132 events, van mainstages op festivals tot merkactivaties en de Formule 1.',
    intro2: (a) => `In 2025 won ik de ${a} in de categorie Music Events – Concerts, met de foto “The Last Warrior”.`,
    kinds: 'soorten events',
    glance: 'In het kort', glanceH: 'Martin Hols in acht feiten.', glanceLead: 'De korte versie, voor wie wil weten wie hij inhuurt.',
    storyAlt: 'Martin Hols kijkt lachend omhoog naar de camera op een festivalterrein, met twee Canon-camera’s in de hand', storyCap: 'Nog altijd dicht bij de muziek, twee camera’s in de hand',
    storyE: 'Mijn verhaal', storyH: 'Het begon op de eerste rij.', road: 'De weg tot nu toe',
    framesE: 'Geselecteerde beelden', framesH: 'Vier soorten events.', howH: 'Zo werk ik.', howR: 'Van briefing tot levering', specsH: 'Wat ik het liefst fotografeer.', specsE: 'Specialismen',
    pageName: 'Over Martin Hols', job: 'Eventfotograaf', home: 'Hilversum, Nederland',
    personDesc: 'Event- en festivalfotograaf uit Hilversum. Fotografeerde 2.132 events in ruim tien jaar, van mainstages op festivals tot merkactivaties en de Formule 1.',
    knows: ['Eventfotografie', 'Festivalfotografie', 'Overzichtsfotografie', 'Pyro- en special-effectsfotografie', 'Zakelijke eventfotografie', 'Sportfotografie', 'Concertfotografie'],
  },
};
const FRAME_IMG = { festivals: ['defqon1-main-stage.jpg', '50% 50%'], sport: ['f1-las-vegas-grand-prix.jpg', '30% 40%'], 'shows-music': ['defqon1-pyro-show.jpg', '50% 50%'], corporate: ['corporate-event-auditorium.jpg', '50% 45%'] };
const SPEC_IMG = [['pinkpop-overview-stage-sunset.jpg', '50% 45%'], ['arena-stage-pyro-fireworks-crowd.jpg', '50% 50%'], ['f1-zandvoort-race-car-corner.jpg', '55% 55%']];

const sizesJ = JSON.parse(fs.readFileSync(new URL('../img/sizes.json', import.meta.url)));
const logoCell = ([f, a]) => { const [w, h] = sizesJ[f] || [100, 40]; const k = Math.min(46 / h, 120 / w); return `<div><span class="lg" role="img" aria-label="${a.replace(/&/g, '&amp;')}" style="--u:url(/img/${f});width:${Math.round(w * k)}px;height:${Math.round(h * k)}px"></span></div>`; };
const e = (s) => s.replace(/&/g, '&amp;');
const stat = (n, l) => `<div><p class="stat">${n}</p><p class="l">${l}</p></div>`;

const make = (lang) => {
  const X = TX[lang], t = tr(lang), L = (h) => lk(lang, h), path = L('/about');
  const logoGrid = `<div class="ah-lg"><p class="ah-lgh">${X.logosH}</p><div class="ah-logos">${logos.slice(0, 24).map(logoCell).join('')}</div></div>`;
  const btns = `<a class="btn btn-p" href="${L('/contact')}">${t.quote} <span class="ic">${ARROW16}</span></a><a class="btn btn-o plain" href="${L('/portfolio')}">${X.portfolio}</a>`;
  const mbtns = `<a class="m-btn p" href="${L('/contact')}">${t.quote} <span class="ic">${ARROW16}</span></a><a class="m-btn l" href="${L('/portfolio')}">${X.portfolio} <span class="ic">${ARROW16}</span></a>`;
  const award = `<div class="award"><div class="ai">${ICONS.STAR}</div><div><p class="t-eyebrow">${t.lp.awardWinner}</p><p class="t-caption">European Event<br>Photography Award</p></div></div>`;
  const frames = X.frames.map(([slug, n, alt]) => [t.cats[slug], n, L('/portfolio/' + slug), FRAME_IMG[slug][0], FRAME_IMG[slug][1], alt]);
  const specs = X.specs.map(([tt, d, alt], i) => [tt, d, SPEC_IMG[i][0], SPEC_IMG[i][1], alt]);
  return {
  path, lang,
  title: X.title,
  description: X.description,
  ogImage: 'martin-hols-event-photographer.jpg',
  jsonld: [
    {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'AboutPage', '@id': `${SITE.url}${path}#page`, url: `${SITE.url}${path}`, name: X.pageName, inLanguage: lang, about: { '@id': `${SITE.url}/#martin` }, isPartOf: { '@id': `${SITE.url}/#website` } },
        {
          '@type': 'Person', '@id': `${SITE.url}/#martin`, name: SITE.person, jobTitle: X.job, url: `${SITE.url}/about`,
          image: `${SITE.url}/img/martin-hols-event-photographer.jpg`, email: SITE.email, telephone: SITE.phone, award: [SITE.award, 'Winner, Music Events – Concerts, European Event Photography Awards 2025'], subjectOf: { '@type': 'WebPage', url: 'https://www.eventphotographyawards.com/2025', name: 'European Event Photography Awards 2025 winners' },
          description: X.personDesc,
          homeLocation: { '@type': 'Place', name: X.home },
          worksFor: { '@type': 'Organization', name: 'The Arrows', url: SITE.arrows },
          knowsAbout: X.knows,
          hasOccupation: { '@type': 'Occupation', name: X.job },
        },
      ],
    },
  ],
  body: `
  <header class="panel hero ah" id="main">
    ${header('/about', lang)}
    <div class="hero-main">
      <p class="t-eyebrow acc">${X.meet}</p>
      <h1>${X.h1}</h1>
      <p class="lead">${X.lead}</p>
      <div class="ah-btns d-btns">${btns}</div>
      ${logoGrid}
      <div class="stats ah-stats">${stat(t.events, t.lp.eventsShot)}${stat(SITE.years, t.lp.yearsField)}</div>
      <div class="m-btns">${mbtns}</div>
    </div>
    <div class="portrait-d">
      ${img('martin-hols-event-photographer.jpg', t.lp.portraitAlt, { priority: true })}
      ${award}
      <div class="namecard"><p class="t-eyebrow acc" style="font-size:12px;line-height:16px;letter-spacing:.22em">${t.lp.eventPhotographer}</p><p class="nm">Martin Hols</p></div>
    </div>
    <div class="portrait-m ah-pm">
      ${img('martin-hols-event-photographer.jpg', X.portrait, { priority: true })}
      <div><p class="nm">Martin Hols</p><p class="t-eyebrow">${t.lp.eventPhotographer}</p></div>
    </div>
  </header>

  <section class="intro cream" data-theme="cream" aria-labelledby="intro-h">
    <div class="ph">
      <div class="pcar" data-pcar role="group" aria-roledescription="carousel" aria-label="${X.atWork}">
        ${X.workAlts.map((alt, i) => `<div class="ps${i ? '' : ' on'}" role="group" aria-roledescription="slide" aria-label="${i + 1} ${t.lp.of} 3">${img(`martin-at-work-${i + 1}.jpg`, alt, { sizes: '(min-width:1100px) 520px, 100vw' })}</div>`).join('')}
        <div class="pdots" role="tablist" aria-label="${X.choose}">${[1, 2, 3].map((n) => `<button type="button" class="${n === 1 ? 'on' : ''}" aria-label="${X.photo} ${n}" data-go="${n - 1}"></button>`).join('')}</div>
      </div>
      ${award}
    </div>
    <div class="tx">
      <div>
        <p class="t-eyebrow acc">${X.about}</p>
        <h2 id="intro-h">${X.introH}</h2>
        <p class="lead">${X.intro1}</p>
        <p class="lead">${X.intro2('<a href="https://www.eventphotographyawards.com/2025" target="_blank" rel="noopener">European Event Photography Award</a>')}</p>
      </div>
      <div class="intro-ft">
        <div class="stats">${stat(t.events, t.lp.eventsShot)}${stat(SITE.years, t.lp.yearsField)}${stat('4', X.kinds)}</div>
        <div class="ah-btns">${btns}</div>
      </div>
    </div>
  </section>

  <section class="glance cream" data-theme="cream" aria-labelledby="glance-h">
    <div class="gh">
      <p class="t-eyebrow acc">${X.glance}</p>
      <h2 id="glance-h">${X.glanceH}</h2>
      <p class="lead">${X.glanceLead}</p>
    </div>
    <dl class="gl">${X.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${arrowsLink(e(v))}</dd></div>`).join('')}</dl>
  </section>

  <section class="panel story" aria-labelledby="story-h">
    <figure>
      ${img('martin-hols-festival-two-cameras.jpg', X.storyAlt, { style: 'object-position:50% 35%' })}
      <figcaption class="glass">${X.storyCap}</figcaption>
    </figure>
    <div class="body">
      <p class="t-eyebrow acc">${X.storyE}</p>
      <h2 id="story-h">${X.storyH}</h2>
      ${X.story.map((p) => `<p>${arrowsLink(p)}</p>`).join('')}
    </div>
  </section>

  <section class="cream road" data-theme="cream" aria-labelledby="road-h">
    <p class="t-eyebrow dim" id="road-h">${X.road}</p>
    <ol class="tl">${X.timeline.map(([y, w]) => `<li><span class="y">${y}</span><span class="w">${arrowsLink(w)}</span></li>`).join('')}</ol>
  </section>

  <section class="panel frames" aria-labelledby="frames-h">
    <div class="fh">
      <div><p class="t-eyebrow acc">${X.framesE}</p><h2 id="frames-h">${X.framesH}</h2></div>
      <a class="btn btn-l d-only" href="${L('/portfolio')}">${X.portfolio} <span class="ic">${ARROW16}</span></a>
    </div>
    <div class="fg">
      ${frames.map(([c, n, href, f, pos, alt]) => `<a class="ft" href="${href}">${img(f, alt, { style: `object-position:${pos}` })}<span class="fade"></span><span class="cap"><span class="ce">${c}</span><span class="nm">${n}</span></span><span class="rb">${ICONS.ARROW}</span></a>`).join('')}
    </div>
    <a class="m-btn l" href="${L('/portfolio')}">${X.portfolio} <span class="ic">${ARROW16}</span></a>
  </section>

  <section class="cream how" data-theme="cream" aria-labelledby="how-h">
    <div class="hh"><h2 id="how-h">${X.howH}</h2><p class="t-eyebrow dim">${X.howR}</p></div>
    <ol class="hw">${X.how.map(([h, d], i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${d}</p></li>`).join('')}</ol>
  </section>

  <section class="cream specs" data-theme="cream" aria-labelledby="specs-h">
    <div class="hh"><h2 id="specs-h">${X.specsH}</h2><p class="t-eyebrow acc">${X.specsE}</p></div>
    <div class="spl">
      ${specs.map(([h, d, f, pos, alt], i) => `<article class="spx${i === 1 ? ' rev' : ''}" data-theme="dark"><div class="im">${img(f, alt, { style: `object-position:${pos}` })}</div><div class="tx"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${d}</p></div></article>`).join('')}
    </div>
  </section>

  ${contactSection('tomorrowland-stage-night.jpg', lang)}
  ${footer(lang)}`,
  };
};

export const pages = [make('en'), make('nl')];
