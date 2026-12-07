import { landing } from '../landing.mjs';

// Zes beste corporate-foto's voor de hero-slider (photos.id, in volgorde). Ook gebruikt door de Nederlandse versie.
export const AMS_HERO = [
  '7f9b4ec2-1bc0-4d83-a0eb-bb5029612434', // Sendcloud Unboxed 2026: hoofdpodium (Top)
  '8643e3e2-1a91-4466-bcdc-a155c0757da7', // Albert Heijn Conference: spreker op het podium (corporate-headerfoto)
  '0d29484d-a7e6-4a22-9e98-a0d347aefff0', // Etos Managerdagen: confetti voor het podium
  'd3ac28be-5041-424f-89d4-4aacf773db2f', // Sea Ranger Ship: doop door de Koningin
  '5b7f904d-41e6-4e95-b151-ff1a7951242d', // Sendcloud Unboxed 2026: moment van de show
  '1ce67a69-6e94-4c36-be86-4b695d9f87ab', // Baker Tilly Generations: publiek voor het podium
];


export const page = landing({
  lang: 'en', key: 'amsterdam', path: '/event-photographer-amsterdam', crumb: 'Event photographer Amsterdam',
  title: 'Event Photographer Amsterdam | Martin Hols',
  description: 'Event photographer in Amsterdam for conferences, company events and brand activations. The key images right after the event, the rest within 1–2 days. Fixed prices, usage rights included.',
  cat: 'corporate', catName: 'Corporate',
  hero: { file: 'portfolio/corporate-event-circular-auditorium.jpg', pos: '50% 45%', alt: 'Corporate event in a circular auditorium under a truss ceiling' },
  heroPhotoIds: AMS_HERO,
  eyebrow: 'Amsterdam', eyebrow2: 'Corporate event photography',
  h1: 'Event photographer in Amsterdam.',
  lead: 'Conferences, company events and brand activations. The key images right after the event, the rest within 1–2 days.',
  galleryEyebrow: 'Corporate portfolio', galleryTitle: 'Corporate events, in frames.',
  faqTitle: 'Event photography in Amsterdam, answered.',
  faq: [
    ['How much does an event photographer in Amsterdam cost?', 'Corporate events: €650 for 4 hours, €900 for 6 hours, €1,150 for 8 hours and €1,350 for a full day of up to 12 hours. Editing and usage rights are included. VAT and travel costs are extra.'],
    ['Do you work in Amsterdam?', 'Yes. I am based in Hilversum, about 30 minutes from Amsterdam, so I can be on location quickly. I also work in the rest of the Netherlands and abroad.'],
    ['How fast do I get the photos?', 'Right after the event you get the key images, ready for your social team. The rest of the set follows within 1–2 days, depending on how soon you need it.'],
    ['Which events do you photograph?', 'Conferences, company parties, product launches and brand activations, plus festivals, sport events, concerts and shows.'],
    ['Are usage rights included?', 'Yes. All usage rights are included in the price, so you can use the photos on social media, your website, in press and in campaigns.'],
    ['What are the travel costs for an event in Amsterdam?', 'Travel is charged at €0.35 per kilometre from Hilversum. Because Amsterdam is close, this stays a small part of the total.'],
    ['How do I book you?', 'Send me the date, the location, the type of event and the hours you need. You get a clear quote, usually within one working day.'],
  ],
  aboutTitle: '2,132 events in more than ten years.',
  aboutText: 'I know how an event runs, so your brand looks its best on the stage and off it. Brands like Albert Heijn and Formula 1 book me again and again, because it goes right.',
  priceTitle: 'Corporate rates.',
  priceIntro: 'Clear rates, so you can plan your budget. Everything is included except VAT and travel.',
  priceIncl: ['Key images right after the event', 'Full set within 1–2 days', 'All usage rights'],
  priceNotes: [['VAT', 'Charged on top of the price'], ['Travel', '€0.35 per km from Hilversum'], ['Longer than 12 hours', '€125 for every extra hour'], ['Usage rights', 'Included: social, web, press and campaigns']],
  prices: [['4 hours', '€650', 'A keynote, reception or short event.'], ['6 hours', '€900', 'A half-day conference or company afternoon.'], ['8 hours', '€1,150', 'A full conference programme.'], ['Full day', '€1,350', 'Up to 12 hours, from set-up to the last drink.']],
  serviceName: 'Corporate event photography in Amsterdam', serviceType: 'Corporate event photography', priceRange: '€650 - €1,350',
  areaServed: [{ '@type': 'City', name: 'Amsterdam' }, { '@type': 'Country', name: 'Netherlands' }],
  formLocation: 'Amsterdam',
});
