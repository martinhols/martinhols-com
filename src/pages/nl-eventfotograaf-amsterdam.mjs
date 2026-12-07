import { landing } from '../landing.mjs';
import { AMS_HERO } from './amsterdam.mjs';

// Nederlandse versie van /event-photographer-amsterdam. Zoekwoorden: "eventfotograaf amsterdam" (40/mnd), "event fotograaf amsterdam" (30/mnd), Semrush NL, dec 2026.
// catName blijft 'Corporate': daarmee staat in het formulier het juiste type aangevinkt (de waarde in de mail blijft Engels, het label is Nederlands).
export const page = landing({
  lang: 'nl', key: 'nl-amsterdam', path: '/nl/eventfotograaf-amsterdam', crumb: 'Eventfotograaf Amsterdam',
  title: 'Eventfotograaf Amsterdam | Martin Hols',
  description: 'Eventfotograaf in Amsterdam voor congressen, bedrijfsevents en merkactivaties. Belangrijkste beelden direct na afloop, vaste prijzen, beeldrechten inbegrepen.',
  cat: 'corporate', catName: 'Corporate',
  hero: { file: 'portfolio/corporate-event-circular-auditorium.jpg', pos: '50% 45%', alt: 'Zakelijk event in een rond auditorium onder een plafond van trussen' },
  heroPhotoIds: AMS_HERO,
  eyebrow: 'Amsterdam', eyebrow2: 'Zakelijke eventfotografie',
  h1: 'Eventfotograaf in Amsterdam.',
  lead: 'Congressen, bedrijfsevents en merkactivaties. De belangrijkste beelden direct na het event, de rest binnen 1 à 2 dagen.',
  sliderLabel: 'Geselecteerde foto’s van zakelijke events', viewLabel: 'Bekijk foto’s van zakelijke events', allFramesLabel: 'Alle zakelijke foto’s',
  galleryEyebrow: 'Zakelijk portfolio', galleryTitle: 'Zakelijke events, in beeld.',
  faqTitle: 'Eventfotografie in Amsterdam, veelgestelde vragen.',
  faq: [
    ['Wat kost een eventfotograaf in Amsterdam?', 'Zakelijke events: €650 voor 4 uur, €900 voor 6 uur, €1.150 voor 8 uur en €1.350 voor een hele dag tot 12 uur. Bewerking en beeldrechten zijn inbegrepen. Btw en reiskosten komen erbij.', '/nl/blog/wat-kost-een-eventfotograaf', 'Lees wat een eventfotograaf kost.'],
    ['Werk je in Amsterdam?', 'Ja. Ik woon in Hilversum, zo’n 30 minuten van Amsterdam, dus ik ben snel op locatie. Ik werk ook in de rest van Nederland en in het buitenland.'],
    ['Hoe snel krijg ik de foto’s?', 'Direct na het event krijg je de belangrijkste beelden, klaar voor je socialteam. De rest van de set volgt binnen 1 à 2 dagen, afhankelijk van hoe snel je ze nodig hebt.'],
    ['Welke events fotografeer je?', 'Congressen, bedrijfsfeesten, productlanceringen en merkactivaties, en daarnaast festivals, sportevenementen, concerten en shows.'],
    ['Zijn de beeldrechten inbegrepen?', 'Ja. Alle beeldrechten zitten in de prijs, dus je kunt de foto’s gebruiken op social media, je website, in de pers en in campagnes.'],
    ['Wat zijn de reiskosten voor een event in Amsterdam?', 'Reiskosten reken ik tegen €0,35 per kilometer vanaf Hilversum. Omdat Amsterdam dichtbij ligt, blijft dat een klein deel van het totaal.'],
    ['Hoe boek ik je?', 'Stuur me de datum, de locatie, het type event en de uren die je nodig hebt. Je krijgt een duidelijke offerte, meestal binnen één werkdag.'],
  ],
  aboutTitle: '2.132 events in ruim tien jaar.',
  aboutText: 'Ik weet hoe een event loopt. Zo komt je merk op het podium én daarbuiten het best in beeld. Merken als Albert Heijn en de Formule 1 boeken me steeds opnieuw, omdat het goed gaat.',
  priceTitle: 'Tarieven voor zakelijke events.',
  priceIntro: 'Duidelijke tarieven, zodat je je budget kunt plannen. Alles is inbegrepen behalve btw en reiskosten.',
  priceIncl: ['Belangrijkste beelden direct na het event', 'Complete set binnen 1 à 2 dagen', 'Alle beeldrechten'],
  priceNotes: [['Btw', 'Komt bovenop de prijs'], ['Reiskosten', '€0,35 per km vanaf Hilversum'], ['Langer dan 12 uur', '€125 per extra uur'], ['Beeldrechten', 'Inbegrepen: social, web, pers en campagnes']],
  prices: [['4 uur', '€650', 'Een keynote, receptie of kort event.'], ['6 uur', '€900', 'Een congres van een halve dag of een bedrijfsmiddag.'], ['8 uur', '€1.150', 'Een volledig congresprogramma.'], ['Hele dag', '€1.350', 'Tot 12 uur, van opbouw tot de laatste borrel.']],
  serviceName: 'Zakelijke eventfotografie in Amsterdam', serviceType: 'Zakelijke eventfotografie', priceRange: '€650 - €1.350',
  areaServed: [{ '@type': 'City', name: 'Amsterdam' }, { '@type': 'Country', name: 'Nederland' }],
  formLocation: 'Amsterdam',
});
