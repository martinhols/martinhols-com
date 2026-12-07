import { landing } from '../landing.mjs';
import { CONF_HERO } from './conference-photographer.mjs';

// Nederlandse congrespagina. Zoekvraag: congres fotograaf (30/mnd), congresfotografie (40/mnd), Semrush NL, dec 2026.
export const page = landing({
  lang: 'nl', key: 'nl-congres', path: '/nl/congresfotograaf', crumb: 'Congresfotograaf',
  title: 'Congresfotograaf | Martin Hols, congresfotografie',
  description: 'Congresfotograaf in Nederland: sprekers, publiek en netwerken in één consistente set. Belangrijkste beelden direct na afloop, beeldrechten inbegrepen, vaste prijzen.',
  cat: 'corporate', catName: 'Corporate',
  galleryMax: 32, // aantal foto's in de galerij
  galleryPhotoIds: [], // eigen keuze uit het portfolio (photos.id, in volgorde); leeg = corporate-selectie
  hero: { file: 'portfolio/corporate-event-circular-auditorium.jpg', pos: '50% 45%', alt: 'Congres in een rond auditorium onder een plafond van trussen' },
  heroPhotoIds: CONF_HERO,
  eyebrow: 'Congressen', eyebrow2: 'Nederland en buitenland',
  h1: 'Congresfotograaf.',
  lead: 'Sprekers, publiek en netwerken, in één consistente set. De belangrijkste beelden direct na het event, de rest binnen 1 à 2 dagen.',
  sliderLabel: 'Geselecteerde congresfoto’s', viewLabel: 'Bekijk foto’s van zakelijke events', allFramesLabel: 'Alle zakelijke foto’s',
  galleryEyebrow: 'Zakelijk portfolio', galleryTitle: 'Congressen, in beeld.',
  sectionsLabel: 'Over mijn werk als congresfotograaf',
  sections: [
    { eyebrow: 'Op de dag zelf', title: 'Wat ik vastleg op een congres', html: `
      <ul>
        <li><b>Sprekers:</b> op het podium, waar het helpt met de slide en het publiek in beeld.</li>
        <li><b>Publiek:</b> de zaal, de reacties en de vragen.</li>
        <li><b>Netwerken:</b> koffie, lunch en de borrel erna.</li>
        <li><b>Merk en locatie:</b> sponsorwanden, signing, decor en het gebouw zelf.</li>
      </ul>
      <p>Ik werk onopvallend, zodat sprekers en gasten zich op het programma kunnen richten.</p>` },
    { eyebrow: 'Recente congressen', title: 'Congressen die ik fotografeerde', html: `
      <ul>
        <li><a href="/nl/projecten/sendcloud"><b>Sendcloud Unboxed</b></a> in Capital C, Amsterdam</li>
        <li><a href="/nl/projecten/albert-heijn-conference"><b>Albert Heijn Conference</b></a> in het NBC in Nieuwegein</li>
        <li><a href="/nl/projecten/baker-tilly-generations"><b>Baker Tilly Generations</b></a> in Studio 21 in Hilversum: sprekers, publiek en entertainment, binnen 24 uur geleverd</li>
        <li><a href="/nl/projecten/etos-managerdagen"><b>Etos Managerdagen</b></a>, voor een opdrachtgever waar ik regelmatig voor werk</li>
      </ul>` },
    { eyebrow: 'Levering', title: 'Snel leveren, zodat je team dezelfde dag kan posten', html: `
      <p>Direct na het event krijg je de belangrijkste beelden, klaar voor je social- en communicatieteam. De rest van de set volgt binnen 1 à 2 dagen, afhankelijk van hoe snel je ze nodig hebt. Alle beeldrechten zijn inbegrepen.</p>` },
    { eyebrow: 'Voorbereiding', title: 'Wat me helpt bij de voorbereiding', html: `
      <ol>
        <li>Het programma met tijden en sprekers.</li>
        <li>De momenten die je niet mag missen, zoals de keynote, een award of een lancering.</li>
        <li>Waar ik in de zaal mag staan, en wie ik op de dag kan aanspreken.</li>
        <li>Welke mensen of partners in de set moeten zitten.</li>
      </ol>
      <p>Meer hierover in <a href="/nl/blog/briefing-eventfotograaf">hoe je een eventfotograaf briefet</a>.</p>` },
  ],
  faqTitle: 'Congresfotografie, veelgestelde vragen.',
  faq: [
    ['Wat kost een congresfotograaf?', 'Zakelijke events: €650 voor 4 uur, €900 voor 6 uur, €1.150 voor 8 uur en €1.350 voor een hele dag tot 12 uur. Bewerking en beeldrechten zijn inbegrepen. Btw en reiskosten komen erbij.', '/nl/blog/wat-kost-een-eventfotograaf', 'Lees wat een eventfotograaf kost.'],
    ['Hoe snel krijg ik de foto’s?', 'Direct na het event krijg je de belangrijkste beelden. De rest van de set volgt binnen 1 à 2 dagen, afhankelijk van hoe snel je ze nodig hebt.'],
    ['Fotografeer je sprekers op een podium met lastig licht?', 'Ja. Congrespodia hebben vaak wisselend licht, schermen en een donkere zaal. Ik heb 2.132 events gefotografeerd, dus ik weet hoe ik de spreker scherp en het beeld schoon houd.'],
    ['Kun je een meerdaags congres fotograferen?', 'Ja. Stuur me het programma en ik offreer per dag. Een dag is tot 12 uur, langer is €125 per extra uur.'],
    ['Kan er een tweede fotograaf bij?', 'Bij grotere congressen met meerdere zalen tegelijk kan ik een tweede fotograaf toevoegen. Geef het aan in je aanvraag, dan neem ik het mee in de offerte.'],
    ['Waar werk je?', 'Ik woon in Hilversum en werk in heel Nederland en in het buitenland. Reiskosten reken ik tegen €0,35 per kilometer vanaf Hilversum.'],
    ['Zijn de beeldrechten inbegrepen?', 'Ja. Alle beeldrechten zitten in de prijs, dus je kunt de foto’s gebruiken op social media, je website, in de pers en in campagnes.'],
    ['Hoe boek ik je?', 'Stuur me de datum, de locatie, het programma en de uren die je nodig hebt. Je krijgt een duidelijke offerte, meestal binnen één werkdag.'],
  ],
  aboutTitle: '2.132 events in ruim tien jaar.',
  aboutText: 'Merken als Albert Heijn boeken me steeds opnieuw, omdat een congres met mij zonder gedoe verloopt en de foto’s er zijn wanneer je ze nodig hebt.',
  priceTitle: 'Tarieven voor congressen.',
  priceIntro: 'Duidelijke tarieven, zodat je je budget kunt plannen. Alles is inbegrepen behalve btw en reiskosten.',
  priceIncl: ['Belangrijkste beelden direct na het event', 'Complete set binnen 1 à 2 dagen', 'Alle beeldrechten'],
  priceNotes: [['Btw', 'Komt bovenop de prijs'], ['Reiskosten', '€0,35 per km vanaf Hilversum'], ['Langer dan 12 uur', '€125 per extra uur'], ['Beeldrechten', 'Inbegrepen: social, web, pers en campagnes']],
  prices: [['4 uur', '€650', 'Een keynote, workshop of kort congres.'], ['6 uur', '€900', 'Een congres van een halve dag.'], ['8 uur', '€1.150', 'Een volledig congresprogramma.'], ['Hele dag', '€1.350', 'Tot 12 uur, van opbouw tot de laatste borrel.']],
  serviceName: 'Congresfotografie', serviceType: 'Congresfotografie', priceRange: '€650 - €1.350',
  areaServed: [{ '@type': 'Country', name: 'Nederland' }],
});
