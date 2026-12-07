import { landing } from '../landing.mjs';
import { AMS_HERO } from './amsterdam.mjs';

// Engelse congrespagina. Hoofdvraag: "conference photographer" (Amsterdam-pagina staat nu op 8). Bewijs: Sendcloud Unboxed, Albert Heijn Conference, Baker Tilly Generations, Etos Managerdagen.
// Foto-volgorde: alleen congresbeelden uit AMS_HERO (index 0, 1, 4, 5).
export const CONF_HERO = [AMS_HERO[0], AMS_HERO[1], AMS_HERO[4], AMS_HERO[5]];

export const page = landing({
  lang: 'en', key: 'conference', path: '/conference-photographer', crumb: 'Conference photographer',
  title: 'Conference Photographer | Martin Hols, Netherlands',
  description: 'Conference photographer in the Netherlands: speakers, audience and networking in one consistent set. Key images right after the event, usage rights included, fixed prices.',
  cat: 'corporate', catName: 'Corporate',
  galleryMax: 32, // aantal foto's in de galerij
  galleryPhotoIds: [], // eigen keuze uit het portfolio (photos.id, in volgorde); leeg = corporate-selectie
  hero: { file: 'portfolio/corporate-event-circular-auditorium.jpg', pos: '50% 45%', alt: 'Conference in a circular auditorium under a truss ceiling' },
  heroPhotoIds: CONF_HERO,
  eyebrow: 'Conferences', eyebrow2: 'Netherlands and abroad',
  h1: 'Conference photographer.',
  lead: 'Speakers, audience and networking, in one consistent set. The key images right after the event, the rest within 1–2 days.',
  sliderLabel: 'Selected conference photos', viewLabel: 'View corporate photos', allFramesLabel: 'All corporate frames',
  galleryEyebrow: 'Corporate portfolio', galleryTitle: 'Conferences, in frames.',
  sectionsLabel: 'About my work as a conference photographer',
  sections: [
    { eyebrow: 'On the day', title: 'What I capture at a conference', html: `
      <ul>
        <li><b>Speakers:</b> on stage, with the slide and the audience in the frame where it helps the story.</li>
        <li><b>Audience:</b> the room, the reactions and the questions.</li>
        <li><b>Networking:</b> coffee, lunch and the drinks afterwards.</li>
        <li><b>Brand and venue:</b> sponsor walls, signage, set design and the building itself.</li>
      </ul>
      <p>I work unobtrusively, so speakers and guests can focus on the programme.</p>` },
    { eyebrow: 'Recent conferences', title: 'Conferences I photographed', html: `
      <ul>
        <li><a href="/projects/sendcloud"><b>Sendcloud Unboxed</b></a> in Capital C, Amsterdam</li>
        <li><a href="/projects/albert-heijn-conference"><b>Albert Heijn Conference</b></a> at the NBC in Nieuwegein</li>
        <li><a href="/projects/baker-tilly-generations"><b>Baker Tilly Generations</b></a> in Studio 21, Hilversum: speakers, audience and entertainment, delivered within 24 hours</li>
        <li><a href="/projects/etos-managerdagen"><b>Etos Managerdagen</b></a>, for a client I work for regularly</li>
      </ul>` },
    { eyebrow: 'Delivery', title: 'Fast delivery, so your team can post the same day', html: `
      <p>Right after the event you get the key images, ready for your social and communications team. The rest of the set follows within 1–2 days, depending on how soon you need it. All usage rights are included.</p>` },
    { eyebrow: 'Preparation', title: 'What helps me prepare', html: `
      <ol>
        <li>The programme with times and speakers.</li>
        <li>The moments you cannot miss, such as the keynote, an award or a launch.</li>
        <li>Where the venue allows me to stand, and who I can ask on the day.</li>
        <li>Which people or partners must be in the set.</li>
      </ol>
      <p>More on this in <a href="/blog/how-to-brief-a-festival-photographer">how to brief an event photographer</a>.</p>` },
  ],
  faqTitle: 'Conference photography, answered.',
  faq: [
    ['How much does a conference photographer cost?', 'Corporate events: €650 for 4 hours, €900 for 6 hours, €1,150 for 8 hours and €1,350 for a full day of up to 12 hours. Editing and usage rights are included. VAT and travel costs are extra.', '/blog/what-does-an-event-photographer-cost', 'Read what an event photographer costs.'],
    ['How fast do I get the photos?', 'Right after the event you get the key images. The rest of the set follows within 1–2 days, depending on how soon you need it.'],
    ['Do you photograph speakers on stage with difficult lighting?', 'Yes. Conference stages often have changing light, screens and a dark room. I have photographed 2,132 events, so I know how to keep the speaker sharp and the image clean.'],
    ['Can you cover a multi-day conference?', 'Yes. Send me the programme and I quote per day. A day is up to 12 hours, longer is €125 for every extra hour.'],
    ['Can a second photographer join?', 'For larger conferences with several rooms at the same time, I can add a second photographer. Mention it in your request and I include it in the quote.'],
    ['Where do you work?', 'I am based in Hilversum and work across the Netherlands and abroad. Travel is charged at €0.35 per kilometre from Hilversum.'],
    ['Are usage rights included?', 'Yes. All usage rights are included in the price, so you can use the photos on social media, your website, in press and in campaigns.'],
    ['How do I book you?', 'Send me the date, the location, the programme and the hours you need. You get a clear quote, usually within one working day.'],
  ],
  aboutTitle: '2,132 events in more than ten years.',
  aboutText: 'Brands like Albert Heijn book me again and again, because a conference with me runs without fuss and the photos arrive when you need them.',
  priceTitle: 'Conference rates.',
  priceIntro: 'Clear rates, so you can plan your budget. Everything is included except VAT and travel.',
  priceIncl: ['Key images right after the event', 'Full set within 1–2 days', 'All usage rights'],
  priceNotes: [['VAT', 'Charged on top of the price'], ['Travel', '€0.35 per km from Hilversum'], ['Longer than 12 hours', '€125 for every extra hour'], ['Usage rights', 'Included: social, web, press and campaigns']],
  prices: [['4 hours', '€650', 'A keynote, a workshop or a short conference.'], ['6 hours', '€900', 'A half-day conference.'], ['8 hours', '€1,150', 'A full conference programme.'], ['Full day', '€1,350', 'Up to 12 hours, from set-up to the last drink.']],
  serviceName: 'Conference photography', serviceType: 'Conference photography', priceRange: '€650 - €1,350',
  areaServed: [{ '@type': 'Country', name: 'Netherlands' }],
});
