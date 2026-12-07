// Talen. Engels staat op de root, Nederlands onder /nl met Nederlandse slugs (zoekwoorden in de URL).
// NL_PATHS koppelt elke Engelse pagina aan zijn Nederlandse tegenhanger. De build zet daaruit hreflang, de taalknop en de sitemap.
export const NL_PATHS = {
  '/': '/nl',
  '/about': '/nl/over-mij',
  '/portfolio': '/nl/portfolio',
  '/portfolio/festivals': '/nl/portfolio/festivals',
  '/portfolio/corporate': '/nl/portfolio/zakelijk',
  '/portfolio/sport': '/nl/portfolio/sport',
  '/portfolio/shows-music': '/nl/portfolio/shows-muziek',
  '/projects': '/nl/projecten',
  '/blog': '/nl/blog',
  '/blog/how-to-choose-an-event-photographer': '/nl/blog/eventfotograaf-kiezen',
  '/blog/what-does-an-event-photographer-cost': '/nl/blog/wat-kost-een-eventfotograaf',
  '/blog/how-to-brief-a-festival-photographer': '/nl/blog/briefing-eventfotograaf',
  '/contact': '/nl/contact',
  '/privacy': '/nl/privacy',
  '/terms': '/nl/voorwaarden',
  '/event-photographer-amsterdam': '/nl/eventfotograaf-amsterdam',
  '/conference-photographer': '/nl/congresfotograaf',
  '/event-photographer-netherlands': '/nl/eventfotograaf',
};
const EN_PATHS = Object.fromEntries(Object.entries(NL_PATHS).map(([en, nl]) => [nl, en]));
/** Nederlandse tegenhanger van een Engels pad (of null). Projectpagina's: /projects/x -> /nl/projecten/x. */
export const toNl = (p) => NL_PATHS[p] || (p.startsWith('/projects/') ? '/nl/projecten/' + p.slice('/projects/'.length) : null);
/** Engelse tegenhanger van een Nederlands pad (of null). */
export const toEn = (p) => EN_PATHS[p] || (p.startsWith('/nl/projecten/') ? '/projects/' + p.slice('/nl/projecten/'.length) : null);
/** Interne link in de taal van de pagina: lk('nl', '/about') -> '/nl/over-mij'. Een #anker blijft staan. */
export const lk = (lang, href) => {
  if (lang !== 'nl' || typeof href !== 'string' || !href.startsWith('/') || href.startsWith('/nl')) return href;
  const i = href.indexOf('#'), p = i < 0 ? href : href.slice(0, i), h = i < 0 ? '' : href.slice(i);
  return (toNl(p) || p) + h;
};
/** Taal van een pad. */
export const langOf = (p) => (p === '/nl' || p.startsWith('/nl/') ? 'nl' : 'en');

// Vaste interface-teksten per taal voor het landingspagina-template en de gedeelde onderdelen (header, footer, cookiebanner).
// Inhoud van een pagina (titel, FAQ, teksten) staat in de config van die pagina zelf.
export const T = {
  en: {
    lang: 'en', locale: 'en_US', events: '2,132',
    skip: 'Skip to content',
    switchTo: { code: 'NL', lang: 'nl', name: 'Nederlands', label: 'Bekijk deze pagina in het Nederlands' },
    langName: 'English',
    contact: { eyebrow: 'Let’s work together', h: 'Planning an event? Let’s talk.', lead: 'Send me an email or give me a call. I reply within one working day.' },
    lb: { viewer: 'Photo viewer', close: 'Close', prev: 'Previous', next: 'Next', open: 'Open photo' },
    minRead: (n) => `${n} min read`,
    catPhoto: { festivals: 'Festival photography', corporate: 'Corporate event photography', sport: 'Sports photography', 'shows-music': 'Show and concert photography', '': 'Event photography' },
    generic: { 'Event photography': 'Event photography', 'Live show': 'Live show', 'Festival grounds': 'Festival grounds' },
    dateLocale: 'en-GB',
    nav: { '/projects': 'Projects', '/portfolio': 'Portfolio', '/about': 'About', '/blog': 'Blog', '/contact': 'Contact' },
    cats: { festivals: 'Festivals', corporate: 'Corporate', sport: 'Sport', 'shows-music': 'Shows / Music' },
    hof: 'Hall of fame', quote: 'Request a quote', call: 'Call', home: 'home', email: 'Email', phone: 'Phone',
    menuOpen: 'Open menu', menuClose: 'Close menu', mainNav: 'Main',
    partOf: 'Part of', letsWork: 'Let’s work together',
    footer: { portfolio: 'Portfolio', pages: 'Pages', contact: 'Contact', legal: 'Legal', privacy: 'Privacy policy', terms: 'Terms & conditions', cookies: 'Cookie settings', projects: 'Projects', about: 'About', blog: 'Blog' },
    cookie: { t: 'Cookies, only if you want', d: 'I use Google Analytics to see which pages are useful. It stays off until you say yes. No ads, no selling data.', more: 'Read more', no: 'Decline', yes: 'Accept analytics' },
    lp: {
      selected: 'Selected', photos: 'photos', view: 'View', of: 'of',
      trusted: 'Trusted by the brands behind the biggest events',
      allFrames: (n) => `All ${n} frames`, faq: 'FAQ', faqLead: 'The questions organisers ask most before they book.', askMore: 'Ask me something else',
      awardWinner: 'Award winner', awardL1: 'European Event', awardL2: 'Photography Award', awardM: 'European Event Photography Award',
      aboutEyebrow: 'About me', eventsShot: 'events shot', yearsField: 'years in the field', meet: 'Meet your photographer',
      prices: 'Prices', projects: 'Projects', latest: 'Latest events', allProjects: 'All projects',
      portraitAlt: 'Martin Hols, event photographer, smiling up at the camera on a festival site with two Canon cameras', avatarAlt: 'Portrait of Martin Hols', portraitShort: 'Portrait of Martin Hols',
      eventPhotographer: 'Event photographer',
      getInTouch: 'Get in touch', preferCall: 'Prefer to call or write?', next: 'What happens next',
      n1: '<b>I reply within one working day,</b> with a first answer and any questions about the event.',
      n2: '<b>You get a clear quote.</b> Date, hours, location, deliverables and price.',
      n3: '<b>Let’s get to work.</b> We confirm everything and I start planning.',
      tell: 'Tell me about your event.', name: 'Name', yourName: 'Your name', mail: 'Email', mailPh: 'you@company.com', company: 'Company or event', companyPh: 'e.g. Albert Heijn, Defqon.1',
      date: 'Event date', datePh: 'dd / mm / yyyy', location: 'Location', locationPh: 'City, venue', type: 'Type of event', message: 'Message', messagePh: 'What are you planning?',
      leaveEmpty: 'Leave this empty', send: 'Send request', orMail: 'Or email', directly: 'directly.',
      ok: 'Thank you. I received your request and reply within one working day.',
      err: 'Sorry, sending failed. Please email me directly at martin@thearrows.nl.',
      bad: 'Please fill in your name, a valid email, your company or event and a short message.',
    },
  },
  nl: {
    lang: 'nl', locale: 'nl_NL', events: '2.132',
    skip: 'Direct naar de inhoud',
    switchTo: { code: 'EN', lang: 'en', name: 'English', label: 'View this page in English' },
    langName: 'Nederlands',
    contact: { eyebrow: 'Laten we samenwerken', h: 'Een event gepland? Laten we praten.', lead: 'Stuur me een mail of bel me. Ik reageer binnen één werkdag.' },
    lb: { viewer: 'Fotoviewer', close: 'Sluiten', prev: 'Vorige', next: 'Volgende', open: 'Open foto' },
    minRead: (n) => `${n} min lezen`,
    catPhoto: { festivals: 'Festivalfotografie', corporate: 'Zakelijke eventfotografie', sport: 'Sportfotografie', 'shows-music': 'Concert- en showfotografie', '': 'Eventfotografie' },
    generic: { 'Event photography': 'Eventfotografie', 'Live show': 'Liveshow', 'Festival grounds': 'Festivalterrein' },
    dateLocale: 'nl-NL',
    nav: { '/projects': 'Projecten', '/portfolio': 'Portfolio', '/about': 'Over mij', '/blog': 'Blog', '/contact': 'Contact' },
    cats: { festivals: 'Festivals', corporate: 'Zakelijk', sport: 'Sport', 'shows-music': 'Shows / Muziek' },
    hof: 'Hall of fame', quote: 'Vraag een offerte', call: 'Bel', home: 'home', email: 'E-mail', phone: 'Telefoon',
    menuOpen: 'Menu openen', menuClose: 'Menu sluiten', mainNav: 'Hoofdmenu',
    partOf: 'Onderdeel van', letsWork: 'Laten we samenwerken',
    footer: { portfolio: 'Portfolio', pages: 'Pagina’s', contact: 'Contact', legal: 'Juridisch', privacy: 'Privacyverklaring', terms: 'Algemene voorwaarden', cookies: 'Cookie-instellingen', projects: 'Projecten', about: 'Over mij', blog: 'Blog' },
    cookie: { t: 'Cookies, alleen als je wilt', d: 'Ik gebruik Google Analytics om te zien welke pagina’s nuttig zijn. Het blijft uit tot je ja zegt. Geen advertenties, geen verkoop van data.', more: 'Lees meer', no: 'Weigeren', yes: 'Analytics accepteren' },
    lp: {
      selected: 'Geselecteerde', photos: 'foto’s', view: 'Bekijk', of: 'van',
      trusted: 'Vertrouwd door de merken achter de grootste events',
      allFrames: (n) => `Alle ${n}`, faq: 'Veelgestelde vragen', faqLead: 'De vragen die organisatoren het vaakst stellen voordat ze boeken.', askMore: 'Stel me een andere vraag',
      awardWinner: 'Winnaar', awardL1: 'European Event', awardL2: 'Photography Award', awardM: 'European Event Photography Award',
      aboutEyebrow: 'Over mij', eventsShot: 'events gefotografeerd', yearsField: 'jaar in het vak', meet: 'Maak kennis met je fotograaf',
      prices: 'Tarieven', projects: 'Projecten', latest: 'Laatste events', allProjects: 'Alle projecten',
      portraitAlt: 'Martin Hols, eventfotograaf, kijkt lachend omhoog naar de camera op een festivalterrein met twee Canon-camera’s', avatarAlt: 'Portret van Martin Hols', portraitShort: 'Portret van Martin Hols',
      eventPhotographer: 'Eventfotograaf',
      getInTouch: 'Neem contact op', preferCall: 'Liever bellen of mailen?', next: 'Wat er daarna gebeurt',
      n1: '<b>Ik reageer binnen één werkdag,</b> met een eerste antwoord en eventuele vragen over het event.',
      n2: '<b>Je krijgt een duidelijke offerte.</b> Datum, uren, locatie, oplevering en prijs.',
      n3: '<b>Aan de slag.</b> We bevestigen alles en ik begin met plannen.',
      tell: 'Vertel me over je event.', name: 'Naam', yourName: 'Je naam', mail: 'E-mail', mailPh: 'jij@bedrijf.nl', company: 'Bedrijf of event', companyPh: 'bijv. Albert Heijn, Defqon.1',
      date: 'Datum van het event', datePh: 'dd / mm / jjjj', location: 'Locatie', locationPh: 'Plaats, locatie', type: 'Type event', message: 'Bericht', messagePh: 'Wat ben je aan het organiseren?',
      leaveEmpty: 'Laat dit leeg', send: 'Verstuur aanvraag', orMail: 'Of mail direct naar', directly: '.',
      ok: 'Bedankt. Ik heb je aanvraag ontvangen en reageer binnen één werkdag.',
      err: 'Sorry, versturen is mislukt. Mail me direct via martin@thearrows.nl.',
      bad: 'Vul je naam, een geldig e-mailadres, je bedrijf of event en een kort bericht in.',
    },
  },
};
export const tr = (lang) => T[lang] || T.en;
