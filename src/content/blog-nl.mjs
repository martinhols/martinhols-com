// Nederlandse versies van de drie gidsen. Zelfde opbouw als STATIC_POSTS in src/pages/blog.mjs; `en` is de slug van de Engelse tegenhanger.
// Zoekwoorden (Semrush NL, dec 2026): "fotograaf inhuren" 480, "fotograaf tarieven" 50, "kosten fotograaf" 30, "briefing fotograaf" 50.
// Levering (besluit Martin, 2026-11-18): direct na het event de belangrijkste beelden, de rest binnen 1 à 2 dagen.
import { img } from '../layout.mjs';

const CHECK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>';
const list = (items) => `<ul class="ck">${items.map((t) => `<li>${CHECK}<span>${t}</span></li>`).join('')}</ul>`;
const fig = (file, alt, cap) => `<figure class="af">${img(file, alt, { style: 'object-position:50% 50%' })}<figcaption>${cap}</figcaption></figure>`;

export const AUTHOR_NL = 'Martin Hols is eventfotograaf uit Nederland. Hij fotografeerde 2.132 events in ruim tien jaar en won de European Event Photography Award.';

export const STATIC_POSTS_NL = [
  {
    slug: 'eventfotograaf-kiezen', en: 'how-to-choose-an-event-photographer', type: 'guide', tag: 'Gids',
    title: 'Eventfotograaf kiezen: 9 vragen om te stellen voordat je boekt.',
    seoTitle: 'Eventfotograaf kiezen: 9 vragen voor je boekt | Martin Hols',
    desc: 'Zo kies je een eventfotograaf: let op stijl, echte ervaring (ook op Instagram), type event, referenties, prijs, voorwaarden, levertijd en backup. 9 vragen.',
    teaser: 'Je hoeft mij niet te boeken. Dit zijn de negen vragen waarmee je de juiste eventfotograaf voor jouw event kiest.',
    short: 'Kies de fotograaf wiens stijl past bij wat je wilt, die echte ervaring kan laten zien, met een duidelijke prijs en heldere voorwaarden, en die levert op het moment dat jij de beelden nodig hebt.',
    file: 'tomorrowland-stage-night.jpg', pos: '50% 50%', alt: 'Mainstage van Tomorrowland in de nacht, met licht en publiek', cap: 'Tomorrowland · mainstage in de nacht',
    card: 'tomorrowland-stage-night.jpg', cardAlt: 'Mainstage van Tomorrowland in de nacht',
    toc: [['style', '1. Past de stijl?'], ['experience', '2. Hoeveel echte ervaring?'], ['type', '3. Specialist in jouw type event?'], ['instagram', '4. Wat laat Instagram zien?'], ['references', '5. Komen opdrachtgevers terug?'], ['price', '6. Wat zegt de prijs?'], ['terms', '7. Wat zijn de voorwaarden?'], ['delivery', '8. Wanneer krijg je de beelden?'], ['backup', '9. Wat als er iets misgaat?']],
    body: `
      <section><h2>Kies de juiste, ook als ik dat niet ben.</h2>
        <p>De beste fotograaf is degene die bij jouw event past, niet degene met de mooiste website. Dit zijn de negen vragen die ik zelf zou stellen als ik een fotograaf moest boeken.</p>
      </section>
      <section id="style"><h2>1. Past het portfolio bij de stijl die je wilt?</h2>
        <p>Kijk naar de foto’s en vraag jezelf af: wil ik dat mijn event er zo uitziet? Een goede fotograaf heeft een herkenbare stijl, en die stijl boek je. Het is niet gebruikelijk om een fotograaf te vragen te werken op een manier die ver van zijn eigen stijl af ligt. Wil je donkere, dramatische podiumfotografie en staat het portfolio vol lichte lifestylefoto’s, zoek dan verder.</p>
        ${fig('portfolio/tomorrowland-stage-laser-beams.jpg', 'Podium van Tomorrowland met laserstralen die door de nacht snijden', 'Donkere, dramatische podiumfotografie is een stijl op zich')}
      </section>
      <section id="experience"><h2>2. Hoeveel echte ervaring heeft de fotograaf?</h2>
        <p>Achter een website met een handvol sterke beelden kan veel geluk zitten. Ervaring koop je niet: die zie je aan hoeveel events iemand heeft gefotografeerd, hoe groot die waren en hoe vaak opdrachtgevers terugkomen. Vraag welke events de fotograaf heeft gedaan die op het jouwe lijken, en hoeveel jaar al.</p>
      </section>
      <section id="type"><h2>3. Is de fotograaf specialist in jouw type event?</h2>
        <p>Niet elk event is hetzelfde werk. Een festival betekent donkere podia, bewegend licht, menigtes en weer. Bij een congres draait het om sprekers, mensen en een strakke uitstraling in een zaal. Sport draait om snelheid en anticiperen. Geen fotograaf is in elk soort fotografie even goed, dus zoek een specialist in jouw vakgebied. Vraag om voorbeelden van events die op het jouwe lijken.</p>
        ${fig('portfolio/handball-match-arena-crowd.jpg', 'Handbalwedstrijd in een volle arena met publiek', 'Sport: snelheid en anticiperen')}
        ${fig('portfolio/corporate-event-circular-auditorium.jpg', 'Zakelijk event in een rond auditorium', 'Zakelijk: mensen, sprekers en een strakke zaal')}
      </section>
      <section id="instagram"><h2>4. Wat laat het Instagram-account zien?</h2>
        <p>Fotografen staan erom bekend dat ze hun website niet bijhouden. Op Instagram staat meestal het recente werk. Scroll terug door de afgelopen maanden: zie je doorlopend werk op echte events, of alleen een paar goede posts? Een feed die actief en gevarieerd is, is een goed teken.</p>
      </section>
      <section id="references"><h2>5. Komen opdrachtgevers terug?</h2>
        <p>Een opdrachtgever die jaar na jaar dezelfde fotograaf boekt, is het beste bewijs dat er bestaat. Vraag welke opdrachtgevers terugkomen, en of je een van hen kunt spreken of hun feedback kunt lezen. Betrouwbare fotografen hebben geen moeite met die vraag.</p>
      </section>
      <section id="price"><h2>6. Wat zegt de prijs?</h2>
        <p>Fotografen krijgen vaak het advies hoge tarieven te vragen, omdat camera’s en lenzen duur zijn. Maar een dure fotograaf is niet automatisch een goede. En vraag bij een goedkope fotograaf extra goed door over wat er bij de prijs zit. Vergelijk offertes op wat je krijgt, niet alleen op het bedrag. Op mijn <a href="/nl/blog/wat-kost-een-eventfotograaf">tarievenpagina</a> zie je hoe ik verschillende soorten events prijs.</p>
        <div class="cks"><p class="t-eyebrow acc">Vraag het elke fotograaf</p>${list(['Wat zit er precies in de prijs?', 'Is de bewerking inbegrepen?', 'Komen btw, reiskosten en andere kosten erbij?', 'Hoeveel eindbeelden krijg ik?'])}</div>
      </section>
      <section id="terms"><h2>7. Wat zijn de voorwaarden en beeldrechten?</h2>
        <p>Vraag schriftelijk wat je met de beelden mag doen: social media, pers, website, campagnes. Sommige fotografen rekenen voor elk gebruik extra. Controleer ook de voorwaarden voor betaling, aanbetaling en annulering voordat je iets tekent.</p>
      </section>
      <section id="delivery"><h2>8. Wanneer krijg je de beelden?</h2>
        <p>Bij events telt snelheid. Je socialteam wil beelden tijdens of direct na het event, en sponsors en pers willen de volledige set de volgende dag. Veel fotografen leveren pas weken later. Vraag wanneer je de eerste beelden en de definitieve set krijgt, en vergelijk dat met wanneer je ze nodig hebt. Lees ook hoe je <a href="/nl/blog/briefing-eventfotograaf">een eventfotograaf brieft</a>, zodat de levering vooraf is afgesproken.</p>
        ${fig('portfolio/f1-podium-driver-waving-trophies.jpg', 'Formule 1-coureur zwaait met twee trofeeën op het podium', 'Sommige momenten moeten binnen een paar minuten online staan')}
      </section>
      <section id="backup"><h2>9. Wat als er iets misgaat?</h2>
        <p>Camera’s gaan kapot en mensen worden ziek. Vraag of de fotograaf met reservemateriaal werkt en wie invalt als het nodig is. Een professional heeft daar meteen een antwoord op.</p>
      </section>
      <section id="checklist"><div class="cks"><p class="t-eyebrow acc">Checklist · vraag het elke fotograaf</p>${list(['Past jouw stijl bij wat ik voor dit event wil?', 'Hoeveel events heb je gefotografeerd, en hoeveel jaar al?', 'Ben je specialist in mijn type event? Mag ik voorbeelden zien?', 'Mag ik je recente werk op Instagram zien?', 'Welke opdrachtgevers komen terug, en kan ik er een spreken?', 'Wat zit er precies in de prijs, en wat niet?', 'Wat zijn de voorwaarden, beeldrechten, aanbetaling en annulering?', 'Wanneer krijg ik de eerste beelden en de definitieve set?', 'Wat is je backupplan voor apparatuur en bij ziekte?'])}</div></section>`,
    faq: [
      ['Hoe kies ik een eventfotograaf?', 'Controleer of het portfolio past bij de stijl die je wilt, kijk naar echte ervaring op de website én op Instagram, vergelijk de prijs en wat erbij zit, en spreek beeldrechten en levertijd af.'],
      ['Is een goedkopere eventfotograaf een slechte keuze?', 'Niet per se, maar vraag precies wat er bij de prijs zit: bewerking, beeldrechten, aantal beelden, levertijd en extra kosten.'],
      ['Hoe snel moet een eventfotograaf leveren?', 'Dat hangt af van wat je nodig hebt. Vraag bij events om de eerste beelden binnen 24 uur, zodat je team meteen kan posten.'],
    ],
  },
  {
    slug: 'wat-kost-een-eventfotograaf', en: 'what-does-an-event-photographer-cost', type: 'guide', tag: 'Gids',
    title: 'Wat kost een eventfotograaf?',
    seoTitle: 'Wat kost een eventfotograaf? Tarieven 2026 | Martin Hols',
    desc: 'Wat een eventfotograaf kost: tarieven per type event, van €650 voor een show tot €1.350 voor een zakelijke dag. Bewerking, levering en beeldrechten inbegrepen.',
    teaser: 'Prijzen verschillen per type event. Hier zijn mijn echte tarieven voor zakelijke events, festivals, sport en shows, en wat erbij zit.',
    short: 'Mijn tarieven beginnen bij €650 (excl. btw) voor een show of een event van 4 uur, een festival- of sportdag kost €850 en een hele zakelijke dag €1.350. Bewerking, snelle levering en alle beeldrechten zijn inbegrepen.',
    file: 'portfolio/mysteryland-sunset-stone-hand-stage.jpg', pos: '50% 45%', alt: 'Mainstage van Mysteryland bij zonsondergang, een gigantische stenen hand houdt de dj-booth vast, rode rook en lichtbundels boven het publiek', cap: 'Mysteryland 2025 · mainstage bij zonsondergang',
    card: 'portfolio/mysteryland-stage-sunset-fireworks.jpg', cardAlt: 'Festivalmainstage bij zonsondergang met vuurwerk',
    toc: [['why', 'Waarom prijzen per event verschillen'], ['events', 'Zakelijke events'], ['festivals', 'Festivals en sport'], ['shows', 'Shows en muziek'], ['included', 'Wat is inbegrepen'], ['overview', 'Alle prijzen op een rij']],
    body: `
      <section id="why"><h2>Waarom prijzen per event verschillen.</h2>
        <p>Er is niet één prijs voor een eventfotograaf, omdat events heel verschillende klussen zijn. Een congres is een paar uur in één zaal met een vast programma. Een festival is een lange dag over meerdere podia, in weer en wind, met menigtes en bewegend licht. Een show is één optreden waarbij timing en licht alles bepalen.</p>
        <p>Daarom werk ik met verschillende tarieven per type event. Alle prijzen hieronder zijn exclusief btw en gelden vanaf 1 oktober 2026.</p>
      </section>
      <section id="events"><h2>Zakelijke events.</h2>
        <p>Voor congressen, bedrijfsfeesten en beurzen reken ik per urenblok. Je betaalt voor de tijd dat ik op locatie ben, en dat is vooraf duidelijk.</p>
        <div class="cks"><p class="t-eyebrow acc">Standaardtarieven</p>${list(['4 uur: €650', '6 uur: €900', '8 uur: €1.150', 'Hele dag (tot 12 uur): €1.350', 'Elk extra uur na 12 uur: €125'])}</div>
        <p>Uren rond ik naar boven af op het volgende even blok, dus een event van 5 uur wordt geprijsd als 6 uur.</p>
        ${fig('portfolio/corporate-event-circular-auditorium.jpg', 'Zakelijk event in een rond auditorium met het publiek rond het podium', 'Zakelijk event · geprijsd per urenblok')}
      </section>
      <section id="festivals"><h2>Festivals en sportevenementen.</h2>
        <p>Festivals en sportevenementen prijs ik per dag: <b>€850 per dag</b>. Deze dagen zijn lang, de ondergrond is ruw en het licht verandert elk uur, dus ik werk met een dagtarief in plaats van uren te tellen. Voor meerdaagse festivals of meerdere fotografen kun je <a href="/nl/contact">contact opnemen</a>, dan maak ik een offerte.</p>
        ${fig('portfolio/festival-pink-canopy-stage-crowd.jpg', 'Festivalpodium onder een roze overkapping met publiek ervoor', 'Festival · geprijsd per dag')}
        ${fig('portfolio/handball-match-arena-crowd.jpg', 'Handbalwedstrijd in een volle arena', 'Sport · ook geprijsd per dag')}
      </section>
      <section id="shows"><h2>Shows en muziek.</h2>
        <p>Voor een concert, een show of een muziekoptreden is de prijs vast: <b>€650 per show</b>. Je weet wat het kost voordat de deuren opengaan, hoe de avond ook loopt.</p>
        ${fig('portfolio/guitarist-live-show-blue-light.jpg', 'Gitarist op het podium in blauw licht tijdens een liveshow', 'Liveshow · één vaste prijs per show')}
      </section>
      <section id="included"><h2>Wat is inbegrepen.</h2>
        <p>Bij elke prijs zitten bewerking, levering (de belangrijkste beelden direct na het event, de complete set binnen 1 à 2 dagen) en alle beeldrechten, zodat je de beelden overal kunt gebruiken waar je ze nodig hebt. Btw, reiskosten (€0,35 per kilometer vanaf Hilversum) en eventuele andere kosten komen erbij.</p>
        <p>De goedkoopste optie is niet altijd de beste. Twijfel je nog, lees dan mijn gids over hoe je <a href="/nl/blog/briefing-eventfotograaf">een eventfotograaf brieft</a>, en stuur me de datum en het type event voor een vaste offerte.</p>
      </section>
      <section id="overview"><h2>Alle prijzen op een rij.</h2>
        <table class="pt"><thead><tr><th>Type event</th><th>Prijs, excl. btw</th></tr></thead><tbody>
          <tr><td>Zakelijk event, 4 uur</td><td>€650</td></tr>
          <tr><td>Zakelijk event, 6 uur</td><td>€900</td></tr>
          <tr><td>Zakelijk event, 8 uur</td><td>€1.150</td></tr>
          <tr><td>Zakelijk event, hele dag (tot 12 uur)</td><td>€1.350</td></tr>
          <tr><td>Zakelijk event, elk extra uur na 12 uur</td><td>€125</td></tr>
          <tr><td>Festival, per dag</td><td>€850</td></tr>
          <tr><td>Sportevenement, per dag</td><td>€850</td></tr>
          <tr><td>Show of muziekoptreden, per show</td><td>€650</td></tr>
        </tbody></table>
        <p>Bij elke prijs zitten bewerking, snelle levering en alle beeldrechten. Btw, reiskosten (€0,35 per kilometer vanaf Hilversum) en andere kosten komen erbij.</p>
      </section>
      <section id="checklist"><div class="cks"><p class="t-eyebrow acc">Checklist · stuur dit mee voor een vaste offerte</p>${list(['Type event: zakelijk, festival, sport of show', 'Datum, begin- en eindtijd, en de locatie', 'Aantal dagen, en of je meer dan één fotograaf nodig hebt', 'Waar de beelden voor zijn: social, pers, sponsors, campagne', 'Wanneer je de eerste beelden en de complete set nodig hebt', 'Of btw, reiskosten en andere kosten in de offerte zijn meegenomen'])}</div></section>`,
    faq: [
      ['Wat kost een eventfotograaf in Nederland?', 'Bij Martin Hols kost een show €650, een festival- of sportdag €850 en een zakelijk event vanaf €650 voor 4 uur tot €1.350 voor een hele dag. Alle prijzen zijn exclusief btw en reiskosten.'],
      ['Waarom verschillen de prijzen per type event?', 'Omdat het werk verschilt: een festival- of sportdag is lang en onvoorspelbaar, een show is één optreden en een congres duurt een vast aantal uren. Elk type heeft zijn eigen tarief.'],
      ['Wat is er bij de prijs inbegrepen?', 'Bewerking, levering (de belangrijkste beelden direct na het event, de complete set binnen 1 à 2 dagen) en alle beeldrechten. Btw, reiskosten (€0,35 per kilometer vanaf Hilversum) en andere kosten komen erbij.'],
    ],
  },
  {
    slug: 'briefing-eventfotograaf', en: 'how-to-brief-a-festival-photographer', type: 'guide', tag: 'Gids',
    title: 'Zo brief je een festival- of eventfotograaf.',
    seoTitle: 'Briefing voor een fotograaf: de checklist | Martin Hols',
    desc: 'Zo brief je een eventfotograaf: één schriftelijk document met het programma, speciale momenten als pyro en confetti, contactpersonen, call time en levering.',
    teaser: 'Hoe eerder de fotograaf weet wat er gaat gebeuren, hoe eerder de ervaring het overneemt. Dit zet je in de briefing.',
    short: 'Stuur één schriftelijke briefing: waar het event over gaat, het programma, de speciale momenten (pyro, SFX, confetti), contactpersonen, call time en wanneer je de foto’s nodig hebt.',
    file: 'martin-at-work-1.jpg', pos: '50% 30%', alt: 'Martin Hols lacht achter zijn camera op een event, met een oortje in en een festivalbandje om', cap: 'Op locatie · oortje in, klaar voor de eerste cue',
    card: 'martin-at-work-1.jpg', cardAlt: 'Martin Hols met zijn camera op een event',
    toc: [['event', 'Vertel waar het event over gaat'], ['schedule', 'Deel het programma en de speciale momenten'], ['calltime', 'Spreek de call time af'], ['contacts', 'Zet de belangrijkste contactpersonen erin'], ['musthave', 'Must-haves en nice-to-haves'], ['room', 'Laat ruimte voor de fotograaf'], ['look', 'Beschrijf de look and feel'], ['edit', 'Geef de fotograaf een plek om te bewerken'], ['food', 'Regel eten en drinken'], ['delivery', 'Spreek de levering af']],
    body: `
      <section><h2>Waarom de briefing ertoe doet.</h2>
        <p>Het belangrijkste is dat de fotograaf weet wat er gaat gebeuren en wat er verwacht wordt. Zodra dat duidelijk is, neemt de ervaring het over en kan het werk beginnen. Een goede briefing is één schriftelijk document dat je vooraf stuurt, als pdf of Word-bestand. Alles hieronder hoort erin. Hoe meer de fotograaf vooraf weet, hoe minder je op de dag zelf hoeft uit te leggen, als iedereen het druk heeft.</p>
      </section>
      <section id="event"><h2>Vertel waar het event over gaat.</h2>
        <p>Leg uit wat er precies gaat gebeuren en waar het event over gaat: voor wie het is, wat het doel is en wat de sfeer moet zijn. Met die informatie vormt de fotograaf zich al een beeld voor aankomst, en maakt die op de dag betere keuzes.</p>
      </section>
      <section id="schedule"><h2>Deel het programma en de speciale momenten.</h2>
        <p>Geef het volledige programma met tijden, en markeer de momenten die ertoe doen: wanneer SFX, vuurwerk of confetti afgaan, wanneer de headliner begint, wanneer de spreker of de CEO het podium op komt. Als de fotograaf de tijd weet, staat die op de juiste plek voordat het gebeurt, in plaats van erachteraan te rennen.</p>
        ${fig('portfolio/defqon1-stage-fireworks-light-beams.jpg', 'Podium van Defqon.1 met vuurwerk en lichtbundels boven het publiek', 'Defqon.1 · een pyro-cue is in een paar seconden voorbij. De tijd moet in de briefing staan.')}
      </section>
      <section id="calltime"><h2>Spreek de call time af.</h2>
        <p>Laat de fotograaf weten hoe laat die er moet zijn. Vuistregel: 30 minuten voor de start bij een zakelijk event, en ongeveer een uur van tevoren bij muziek en festivals, zodat er tijd is voor een rondje over het terrein. Reken bij sportevenementen en alles waarvoor accreditatie nodig is de tijd daarvoor mee in de planning, en meld het als je de fotograaf aanvraagt.</p>
      </section>
      <section id="contacts"><h2>Zet de belangrijkste contactpersonen erin.</h2>
        <p>Voeg de namen en telefoonnummers toe van de belangrijke partners op het event: de productieleider, de stage- of areamanager, de contactpersoon voor artiesten of sprekers, en degene die de toegang regelt. Eén contactpersoon op locatie die problemen kan oplossen, is goud waard.</p>
      </section>
      <section id="musthave"><h2>Must-haves en nice-to-haves.</h2>
        <p>Maak twee korte lijstjes. De must-haves zijn de foto’s die je niet kunt missen: de sponsoractivatie, de headliner, de spreker. De nice-to-haves zijn alles wat je er graag extra bij hebt. Zo weet de fotograaf waar de focus ligt als de tijd krap is.</p>
      </section>
      <section id="room"><h2>Laat ruimte voor de fotograaf.</h2>
        <p>Plan niet elke minuut vol. Vertel je een fotograaf precies wat er op elk moment moet gebeuren, dan verlies je de creativiteit. Ervaren fotografen gebruiken de rest van de tijd voor dingen waar de opdrachtgever vaak niet aan denkt: de details, de sfeer, de mensen, de foto die het verhaal van de dag vertelt.</p>
        <p>Bedenk ook dat een event een live situatie is, en dat niet alles volgens plan gaat. Schema’s schuiven, acts beginnen later, er gebeuren dingen die niemand had verwacht. Een ervaren fotograaf maakt er iets van. En is iets echt een must-have, geef het dan tijd en informatie: het moment, de plek en wie erbij betrokken is.</p>
      </section>
      <section id="look"><h2>Beschrijf de look and feel.</h2>
        <p>Wil je echt helpen, beschrijf dan de look and feel die je zoekt: donker en dramatisch, licht en naturel, dicht op de mensen of juist breed en groots. Een paar voorbeeldfoto’s werken nog beter dan woorden.</p>
      </section>
      <section id="edit"><h2>Geef de fotograaf een plek om te bewerken.</h2>
        <p>Bewerken gebeurt op rustige momenten, of tussen sets door, als er niets gebeurt. Daarvoor is een plek nodig: ergens om te zitten, waar de spullen veilig staan, met een stopcontact. Zonder die plek is snel leveren niet mogelijk. Een rustig hoekje backstage, een productiekantoor of een persruimte is vaak genoeg, zolang het dicht bij de actie is en de deur dicht kan. Het betekent ook dat de fotograaf niet de hele dag alles hoeft mee te sjouwen, en lichter en sneller kan werken als het volgende moment komt.</p>
      </section>
      <section id="food"><h2>Plan wanneer en waar de fotograaf kan eten en drinken.</h2>
        <p>Denk er vooraf over na: waar kan de fotograaf eten en iets drinken, en wanneer? Een eventdag is lang, vaak zonder echte pauze, en wie steeds in beweging is, slaat makkelijk een maaltijd over. Een fotograaf met een volle maag is een blije fotograaf, en eentje die de hele wereld aankan.</p>
        <p>Zet het in de briefing: de tijd van de maaltijd of pauze, de plek, en of er een cateringpas of polsbandje nodig is. Vraag naar dieetwensen, zodat de maaltijd ook echt te eten is. Een korte pauze op een rustig moment, tussen sets of voor het hoofdprogramma, kost je niets en betaalt zich aan het eind van de dag terug in de kwaliteit van de foto’s.</p>
      </section>
      <section id="delivery"><h2>Spreek de levering af.</h2>
        <p>Zeg wanneer je de foto’s wilt hebben. Bij de meeste events zijn de eerste foto’s al tijdens het event nodig, voor social media. Zet dat in de briefing, samen met wie ze ontvangt, zodat de werkwijze op locatie daarop wordt ingericht. De complete set volgt later, binnen de afgesproken tijd.</p>
      </section>
      <section id="checklist"><div class="cks"><p class="t-eyebrow acc">Checklist · wat er in de briefing hoort</p>${list(['Waar het event over gaat, voor wie het is en wat er gebeurt', 'Het volledige programma met tijden', 'Speciale momenten: SFX, pyro, vuurwerk, confetti, headliners, speeches', 'Call time en het adres, met de accreditatie geregeld', 'Namen en telefoonnummers van de belangrijkste contactpersonen op locatie', 'Must-have- en nice-to-have-foto’s', 'Look and feel, met voorbeeldfoto’s als je die hebt', 'Ruimte voor de fotograaf: plan alleen wat echt een must-have is, en geef die momenten tijd en informatie', 'Een veilige plek om te bewerken en spullen op te bergen, met een stopcontact', 'Wanneer en waar de fotograaf kan eten en drinken, en eventuele dieetwensen', 'Wanneer je de eerste foto’s en de complete set nodig hebt, en wie ze krijgt'])}</div></section>`,
    faq: [
      ['Moet ik eten en drinken regelen voor de fotograaf?', 'Ja. Plan wanneer en waar de fotograaf kan eten en drinken, en vraag naar dieetwensen. Een fotograaf die goed gegeten heeft, werkt beter tijdens een lange eventdag.'],
      ['Moet ik elke minuut plannen voor de fotograaf?', 'Nee. Plan alleen de echte must-haves, met tijd en informatie. Ervaren fotografen gebruiken de rest van de tijd voor dingen waar jij misschien niet aan denkt, en events gaan nooit precies volgens plan.'],
      ['Wat moet er in een briefing voor een eventfotograaf staan?', 'Waar het event over gaat, het programma, de speciale momenten zoals pyro, SFX en confetti, de call time, de belangrijkste contactpersonen, must-have- en nice-to-have-foto’s, de look and feel, een plek om te bewerken, en wanneer de foto’s nodig zijn.'],
      ['Hoe vroeg moet de fotograaf er zijn?', 'Ongeveer 30 minuten voor de start van een zakelijk event en ongeveer een uur voor een muziekevent of festival. Sportevenementen en events met accreditatie vragen extra tijd.'],
      ['In welk formaat stuur ik de briefing?', 'Eén schriftelijk document, als pdf of Word-bestand, ruim voor het event verstuurd.'],
    ],
  },
];
