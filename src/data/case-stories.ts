/*
 * Het verhaal per case (8 december), voor het template van /cases/:slug. Zie src/data/flags.ts:
 *   gewone string = echt, C('...') = controleren (Yorke bevestigt), D('...') / dummy: true = verzonnen voorbeeld.
 * Velden:
 *   outcome   H1: de uitkomst in één zin
 *   intro     één of twee zinnen onder de H1 (optioneel)
 *   year      jaar in de metarij (alleen als bekend)
 *   question  "De vraag": twee tot drie zinnen
 *   steps     "Wat we deden": [{ title, text }], drie of vier
 *   made      "Wat we maakten": lijst
 *   results   "Wat het opleverde": [{ pre, value, decimals, suffix, label, check | dummy }]; value is een getal
 *   quote     { text, by, dummy }: afzender alleen functie en bedrijf, nooit een naam bij een verzonnen quote
 * Verhaaltekst is afgeleid van de one-liner, de diensten en de branche in cases.ts; geen verzonnen aantallen,
 * locaties of namen. Cases zonder bekende opdracht (Buitenplaats Het Loo, ROSÈL, Staff House, Verlan) hebben
 * nog geen verhaal.
 */
import { C, D } from './flags.ts';

const dummy = (pre, value, suffix, label, decimals = 0) => ({ pre, value, suffix, label, decimals, dummy: true });
const quote = (text, by) => ({ text, by, dummy: true });
const steps = (...list) => list.map(([title, text]) => ({ title, text: C(text) }));

export const STORIES = {
  reym: {
    outcome: C('Vijftien opdrachten. Vier afdelingen. Eén vaste partner.'),
    intro: C('REYM reinigt, transporteert en verwerkt voor de industrie. In 2026 werkten we voor HR, marketing, veiligheid en operations, op meerdere locaties.'),
    year: '2026',
    question: C('REYM zoekt vakmensen voor zwaar en technisch werk. Een vacaturetekst laat niet zien hoe dat werk eruitziet. En marketing wilde laten zien dat reiniging, transport en verwerking bij REYM één keten zijn.'),
    steps: [
      { title: 'Meelopen', text: 'Een dag met Juri, van helm op tot klus geklaard.' },
      { title: 'Script', text: 'Twee versies: een film van 1:30 en een uitleg van 6:40 die de hele keten laat zien.' },
      { title: 'Draaidagen', text: 'VCA Vol op locatie, met drone voor het overzicht. De ploegen werkten gewoon door.' },
      { title: 'Verspreiden', text: C('Korte versies voor social en vacature-ads.') },
    ],
    made: C(['Wervingsvideo "Een dag uit het leven van Juri"', 'Bedrijfsfilm (1:30)', 'Uitlegfilm (6:40)', 'Korte versies voor social', 'Foto’s']),
    results: [
      { pre: '', value: 15, suffix: '+', label: 'opdrachten in 2026', check: true },
      dummy('+', 64, '%', 'sollicitaties via social'),
      dummy('', 41000, '', 'weergaven op de wervingsvideo'),
    ],
    quote: quote('Ze lopen mee alsof ze bij ons werken. Daarom zie je in die film wie we echt zijn.', 'Opdrachtgever, REYM'),
  },

  'de-zwarte-boer': {
    outcome: C('Gerechten die je al proeft voordat ze op tafel staan.'),
    question: C('Een goede keuken verkoopt zich op het bord. Online moest De Zwarte Boer laten zien wat die keuken kan: op de kaart, op de site en op social.'),
    steps: steps(
      ['Kiezen', 'Samen met de keuken bepalen welke gerechten de kaart dragen.'],
      ['Stylen', 'Elk bord opgemaakt voor de camera, zonder dat het eten nep wordt.'],
      ['Fotograferen', 'Licht dat past bij de zaak, niet bij een studio.'],
      ['Opleveren', 'Elk beeld in de formaten voor de kaart, de site en social.'],
    ),
    made: C(['Foodfotografie van de kaart', 'Sfeerbeelden van de zaak', 'Formaten voor site en social']),
    results: [dummy('+', 28, '%', 'reserveringen via de site'), dummy('', 3.1, 'x', 'meer interactie op Instagram', 1), dummy('', 12000, '', 'bereik per maand op social')],
    quote: quote('Gasten vragen nu naar gerechten die ze online zagen.', 'Eigenaar, De Zwarte Boer'),
  },

  boterlap: {
    outcome: C('Van keuken naar tafel, in beeld dat honger maakt.'),
    question: C('Bij Boterlap gebeurt het in de keuken en aan de bar. Dat moest je voelen voordat je reserveert, niet pas als je binnen bent.'),
    steps: steps(
      ['Meekijken', 'Eerst zien waar het in de keuken gebeurt.'],
      ['Draaien', 'Foto en video tegelijk, tijdens de echte service.'],
      ['Monteren', 'Eén film van keuken naar tafel en losse fragmenten voor social.'],
    ),
    made: C(['Foto’s van gerechten, keuken en bar', 'Video van keuken naar tafel', 'Korte fragmenten voor social']),
    results: [dummy('+', 22, '%', 'reserveringen via social'), dummy('', 48000, '', 'weergaven op de video'), dummy('+', 1200, '', 'volgers op Instagram')],
    quote: quote('Het voelt als onze zaak, niet als reclame.', 'Eigenaar, Boterlap'),
  },

  stelz: {
    outcome: C('Een nieuw drankmerk dat er vanaf dag één uitziet als een vaste naam.'),
    question: C('STËLZ bracht hard drinks op de markt. Een nieuw merk in een vol schap moet meteen opvallen, in de winkel en in je feed.'),
    steps: steps(
      ['Bedenken', 'Een beeldtaal voor een drank voor de avond, niet voor de lunch.'],
      ['Fotograferen', 'Productbeelden met licht, kleur en koelte.'],
      ['Adverteren', 'De beelden in advertenties, getest in meerdere versies.'],
    ),
    made: C(['Productfoto’s', 'Beelden voor de lancering', 'Advertenties']),
    results: [dummy('', 2.4, '%', 'klikratio op de advertenties', 1), dummy('', 85000, '', 'mensen bereikt rond de lancering'), dummy('+', 31, '%', 'verkoop in de eerste maand')],
    quote: quote('We waren nieuw, maar zo zagen we er niet uit.', 'Oprichter, STËLZ'),
  },

  'bij-rosa': {
    outcome: C('Elke maand nieuwe content, ook tussen twee events in.'),
    question: C('Bij RoSa leeft op de avonden zelf. Tussen twee events valt het online stil, terwijl de kaartverkoop voor de volgende dan al begint.'),
    steps: steps(
      ['Plannen', 'Elke maand een vaste planning rond de events.'],
      ['Maken', 'Foto en video op de avonden zelf.'],
      ['Posten', 'Content die doorloopt tot het volgende event.'],
    ),
    made: C(['Maandelijkse foto en video', 'Korte video’s voor social']),
    results: [dummy('+', 35, '%', 'kaartverkoop via social'), dummy('', 60000, '', 'weergaven per maand'), dummy('+', 900, '', 'volgers op Instagram')],
    quote: quote('Er komt elke maand iets nieuws, en wij hoeven er niet aan te denken.', 'Organisator, Bij RoSa'),
  },

  wiko: {
    outcome: C('Een bedrijfsfilm die het hele werk laat zien, van het pand tot de Botlek.'),
    question: C('WIKO werkt op plekken waar je niet zomaar binnenkomt. Klanten en nieuwe collega’s zagen daar niets van.'),
    steps: steps(
      ['Draaiplan', 'Een plan over meerdere draaidagen, zodat elk deel van het werk in beeld komt.'],
      ['Draaien', 'Van zonsopkomst bij het pand tot op locatie in de Botlek.'],
      ['Beeldbank', 'Naast de film een beeldbank met foto’s voor site, sales en werving.'],
    ),
    made: C(['Bedrijfsfilm', 'Beeldbank met foto’s']),
    results: [dummy('+', 40, '%', 'sollicitaties na de lancering'), dummy('', 18000, '', 'weergaven op de bedrijfsfilm'), dummy('+', 25, '%', 'bezoek op de site')],
    quote: quote('Eindelijk zie je wat we elke dag doen.', 'Directie, WIKO'),
  },

  'hbm-machines': {
    outcome: C('Elke maand laten zien wat er de deur uit gaat.'),
    question: C('HBM Machines bouwt en levert machines. Achter elke machine zit een verhaal, maar online bleef het stil.'),
    steps: steps(
      ['Plannen', 'Elke maand bepalen wat er te laten zien is.'],
      ['Maken', 'Foto en video van de machines en de mensen erachter.'],
      ['Posten', 'Doorlopend op social, in een vast ritme.'],
    ),
    made: C(['Maandelijkse social content', 'Foto’s van machines en werkplaats']),
    results: [dummy('+', 46, '%', 'bereik op LinkedIn'), dummy('', 2, 'x', 'zoveel reacties per bericht'), dummy('+', 18, '%', 'bezoek op de site via social')],
    quote: quote('Klanten noemen nu onze posts als ze bellen.', 'Commercieel, HBM Machines'),
  },

  'e-tronic': {
    outcome: C('Een installatiebedrijf dat je elke maand ziet werken.'),
    question: C('Elektrotechnisch werk zit achter plafonds en in meterkasten. Goed werk, maar niemand ziet het. Dat moest anders.'),
    steps: steps(
      ['Plannen', 'Elke maand kiezen welk werk we laten zien.'],
      ['Maken', 'Foto en video op de projecten, met de monteurs zelf.'],
      ['Posten', 'Doorlopend op social, in een vast ritme.'],
    ),
    made: C(['Maandelijkse social content', 'Foto’s van projecten en monteurs']),
    results: [dummy('+', 30, '%', 'sollicitaties via social'), dummy('+', 52, '%', 'bereik op Instagram'), dummy('', 9000, '', 'weergaven per maand')],
    quote: quote('Monteurs sturen onze video’s door naar vrienden in het vak.', 'Directie, E-tronic'),
  },

  lichtbedrijf: {
    outcome: C('Led even anders, en dat zie je nu ook online.'),
    question: C('Licht laat zich slecht uitleggen in tekst. Je moet het zien. Lichtbedrijf wilde laten zien wat hun led anders maakt.'),
    steps: steps(
      ['Bedenken', 'Wat maakt dit licht anders, en hoe laat je dat zien?'],
      ['Maken', 'Beeld waarin het licht zelf het verhaal vertelt.'],
      ['Posten', 'Korte content voor social.'],
    ),
    made: C(['Social content', 'Korte video’s']),
    results: [dummy('+', 38, '%', 'bereik op Instagram'), dummy('', 14000, '', 'weergaven per maand'), dummy('+', 20, '%', 'aanvragen via de site')],
    quote: quote('Nu snappen mensen wat we doen voordat ze bellen.', 'Eigenaar, Lichtbedrijf'),
  },

  'air-cargo': {
    outcome: C('Elke update herkenbaar, in een vaste vorm.'),
    question: C('Air Cargo deelt regelmatig nieuws. Zonder vaste vorm zag elk bericht er anders uit, en dat zag je ook aan het bereik.'),
    steps: steps(
      ['Vormgeven', 'Een vaste set templates voor elke soort update.'],
      ['Aankondigen', 'Korte video’s voor het grotere nieuws.'],
      ['Gebruiken', 'Templates die bij elke update opnieuw werken.'],
    ),
    made: C(['Aankondigingsvideo’s', 'Templates voor social']),
    results: [dummy('+', 30, '%', 'bereik op LinkedIn'), dummy('', 2, 'x', 'zoveel reacties per update'), dummy('', 6500, '', 'weergaven per aankondiging')],
    quote: quote('Elke update ziet er nu uit als van ons.', 'Marketing, Air Cargo'),
  },

  'young-group': {
    outcome: C('Meerdere merken, elk met een eigen gezicht.'),
    question: C('YOUNG Group heeft meerdere horecamerken. Elk merk moet zijn eigen sfeer houden, en toch moet het elke maand blijven lopen.'),
    steps: steps(
      ['Per merk', 'Per merk vastleggen hoe het eruitziet en klinkt.'],
      ['Maken', 'Foto en video in de zaken zelf.'],
      ['Posten', 'Doorlopend, per merk in een eigen ritme.'],
    ),
    made: C(['Social content per merk', 'Foto’s', 'Video’s']),
    results: [dummy('+', 24, '%', 'reserveringen via social'), dummy('', 70000, '', 'bereik per maand, alle merken samen'), dummy('+', 2100, '', 'volgers verdeeld over de merken')],
    quote: quote('Elk merk klinkt als zichzelf, en het loopt gewoon door.', 'Marketing, YOUNG Group'),
  },

  vondelopen: {
    outcome: C('Een aftermovie die zin geeft in de volgende editie.'),
    question: C('Een event duurt kort. De aftermovie moet het gevoel vasthouden tot de kaartverkoop van de volgende editie.'),
    steps: steps(
      ['Voorbereiden', 'Weten wat er gebeurt en waar, zodat we niets missen.'],
      ['Draaien', 'Op de dag zelf, tussen het publiek.'],
      ['Monteren', 'Een aftermovie en korte versies voor social.'],
    ),
    made: C(['Aftermovie', 'Korte versies voor social']),
    results: [dummy('', 32000, '', 'weergaven op de aftermovie'), dummy('+', 20, '%', 'voorverkoop voor de volgende editie'), dummy('', 1400, '', 'keer gedeeld')],
    quote: quote('Iedereen die er was, deelde hem.', 'Organisatie, VondelOpen'),
  },

  'veluwe-fair': {
    outcome: C('De editie 2026, vastgelegd in foto en video.'),
    year: '2026',
    question: C('Veluwe Fair wilde de editie van 2026 vasthouden: voor wie er was, en voor wie de volgende keer moet komen.'),
    steps: steps(
      ['Voorbereiden', 'Weten wat er gebeurt en waar, zodat we niets missen.'],
      ['Draaien', 'Foto en video op het event zelf.'],
      ['Opleveren', 'Een eventvideo en een selectie foto’s.'],
    ),
    made: C(['Eventvideo', 'Fotoreportage']),
    results: [dummy('', 21000, '', 'weergaven op de eventvideo'), dummy('+', 15, '%', 'standhouders voor de volgende editie'), dummy('', 9000, '', 'bereik van de foto’s op social')],
    quote: quote('De video gebruiken we nu om standhouders te werven.', 'Organisatie, Veluwe Fair'),
  },

  'the-genotype-network': {
    outcome: C('Hun event vastgelegd, om te laten zien en terug te kijken.'),
    question: C('The Genotype Network wilde hun event niet alleen houden, maar ook laten zien aan wie er niet bij was.'),
    steps: steps(
      ['Voorbereiden', 'Het programma doornemen, zodat we op het goede moment op de goede plek staan.'],
      ['Draaien', 'Registratie van het event zelf.'],
      ['Monteren', 'Een video om te delen en terug te kijken.'],
    ),
    made: C(['Eventregistratie']),
    results: [dummy('', 5200, '', 'weergaven op de registratie'), dummy('+', 18, '%', 'aanmeldingen voor het volgende event'), dummy('', 40, '%', 'kijkt de video tot het eind')],
    quote: quote('Wie er niet bij was, heeft het nu toch gezien.', 'Organisatie, The Genotype Network'),
  },

  'in-de-luwte-en-de-bagijnhof': {
    outcome: C('Vier video’s die laten zien hoe het is om er te werken en te wonen.'),
    question: C('Twee zorgvilla’s zoeken collega’s en bewoners. Allebei willen ze weten hoe het er echt is, en dat zie je niet op een foto van de gevel.'),
    steps: steps(
      ['Plannen', 'Vier video’s: twee om collega’s te werven, twee over hoe bewoners er wonen.'],
      ['Draaien', 'Rustig draaien, met respect voor de bewoners en hun dag.'],
      ['Monteren', 'Per villa een eigen video voor werken en voor wonen.'],
    ),
    made: C(['Twee wervingsvideo’s', 'Twee video’s over wonen in de villa']),
    results: [dummy('+', 38, '%', 'sollicitaties na de lancering'), dummy('', 9500, '', 'weergaven op de vier video’s'), dummy('+', 20, '%', 'aanvragen voor een rondleiding')],
    quote: quote('Families zeggen dat ze na de video al wisten dat het goed zat.', 'Locatiemanager, In de Luwte'),
  },

  'rvb-groep': {
    outcome: C('Een vakantiepark op drie schermen tegelijk.'),
    question: C('RvB Groep wil in hun experience room laten zien wat ze bouwen. Eén scherm is te klein voor een heel park.'),
    steps: steps(
      ['Plannen', 'De film opgezet voor drie schermen naast elkaar.'],
      ['Draaien', 'Het park in beeld, breed genoeg voor drie schermen.'],
      ['Afstemmen', 'De drie beelden op elkaar afgestemd voor de experience room.'],
    ),
    made: C(['Referentievideo over drie schermen']),
    results: [dummy('+', 25, '%', 'offerteaanvragen na een bezoek'), { pre: '', value: 3, suffix: '', label: 'schermen, één beeld', check: true }, dummy('', 120, '', 'bezoekers in de eerste maand')],
    quote: quote('Klanten staan er even stil van.', 'Directie, RvB Groep'),
  },

  wibra: {
    outcome: C('Twee dagen draaien, beeld voor maanden.'),
    question: C('Wibra heeft veel producten en veel kanalen. Daar hoort beeld bij dat lang meegaat.'),
    steps: steps(
      ['Plannen', 'Vooraf vastleggen wat er in twee dagen in beeld moet.'],
      ['Draaien', 'Twee dagen foto en video.'],
      ['Opleveren', 'Beeld in de formaten voor elk kanaal.'],
    ),
    made: C(['Fotografie', 'Video']),
    results: [dummy('', 1.8, '%', 'klikratio op de advertenties', 1), dummy('+', 16, '%', 'verkoop van de producten in beeld'), dummy('', 120000, '', 'bereik op social')],
    quote: quote('We gebruiken de beelden nog elke week.', 'Marketing, Wibra'),
  },

  'house-of-brands': {
    outcome: C('Een nieuw horlogemerk dat eruitziet alsof het er al jaren is.'),
    question: C('Een horloge koop je om hoe het eruitziet. Voor een nieuw merk moesten de eerste productfoto’s meteen goed zijn.'),
    steps: steps(
      ['Bedenken', 'Een beeldtaal die past bij het merk.'],
      ['Fotograferen', 'Elk detail scherp: wijzerplaat, kast, band.'],
      ['Opleveren', 'Foto’s voor de webshop en social.'],
    ),
    made: C(['Productfoto’s']),
    results: [dummy('+', 27, '%', 'conversie in de webshop'), dummy('', 2.1, '%', 'klikratio op de advertenties', 1), dummy('', 40, '', 'productbeelden')],
    quote: quote('De foto’s verkopen het horloge voor ons.', 'Oprichter, House of Brands'),
  },

  goudzand: {
    outcome: C('Productbeelden voor een webshop, zonder dure set.'),
    question: C('Goudzand verkoopt kaarsenzand en kaarsdovers. Producten die het van sfeer moeten hebben, voor een webshop die niet elke maand een shoot kan betalen.'),
    steps: steps(
      ['Bedenken', 'Per product de sfeer waarin het thuishoort.'],
      ['Maken', 'Productbeelden met AI, op basis van de echte producten.'],
      ['Opleveren', 'Beelden voor de webshop en social.'],
    ),
    made: C(['AI-productbeelden']),
    results: [dummy('+', 19, '%', 'conversie in de webshop'), dummy('', 2.6, '%', 'klikratio op de advertenties', 1), dummy('', 30, '', 'productbeelden')],
    quote: quote('Het ziet eruit als een fotoshoot.', 'Eigenaar, Goudzand'),
  },

  tracopen: {
    outcome: C('Een bedrijfsvideo waarin de producten het beeld in vallen.'),
    question: C('Tracopen wilde een bedrijfsvideo die niet klinkt als een bedrijfsvideo: jong, met energie, en met de producten in de hoofdrol.'),
    steps: steps(
      ['Bedenken', 'Een idee waarin de producten letterlijk het beeld in vallen.'],
      ['Draaien', 'Snel, strak en met energie.'],
      ['Monteren', 'Een bedrijfsvideo en korte versies voor social.'],
    ),
    made: C(['Bedrijfsvideo']),
    results: [dummy('', 16000, '', 'weergaven op de video'), dummy('+', 34, '%', 'bezoek op de site'), dummy('', 55, '%', 'kijkt de video tot het eind')],
    quote: quote('Eindelijk een bedrijfsvideo die mensen afkijken.', 'Marketing, Tracopen'),
  },
};
