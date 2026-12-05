/*
 * Kies je doel: negen doelen. phrase: hoe het in "Ik wil [ ... ]." staat. media: clip of still uit src/assets/media,
 * of null (dan alleen het verloop met korrel). TODO XPSR: clips voor de vijf nieuwe doelen.
 * tone: het verloop over het paneel (zie clean.css, .gl__panel--...). De knop geeft ?doel=<id> door aan het formulier.
 * ORDER: volgorde per sector; doelen die er niet in staan komen daarna in de standaardvolgorde.
 */
export const GOALS = [
  {
    id: 'sollicitaties',
    phrase: 'meer sollicitaties',
    claim: 'Je volgende collega zoekt geen vacature. Die zit te scrollen.',
    text: 'We laten zien hoe het is om bij je te werken, met je eigen mensen op je eigen vloer. Daarna zetten we het met vacature-ads op Meta en LinkedIn voor de juiste mensen neer, en meten we wat het oplevert in sollicitaties.',
    inside: ['wervingsvideo', 'testimonials van medewerkers', 'vacature-ads', 'maandrapport'],
    fits: 'Werving',
    tone: 'werving',
    media: { type: 'motion', name: 'loop-reym-juri', alt: 'Juri van REYM aan het werk' },
  },
  {
    id: 'klanten',
    phrase: 'meer klanten',
    claim: 'Je klanten scrollen. Wij zorgen dat ze stoppen.',
    text: 'Elke maand content die opvalt, en advertenties die we testen tot ze werken. Jij hoeft niet achter de camera en niet achter de planning.',
    inside: ['social content', 'social media beheer', 'advertenties', 'maandrapport'],
    fits: 'Merk of Partner',
    tone: 'klanten',
    media: { type: 'motion', name: 'loop-boterlap-tafel', alt: 'Gerechten op tafel bij Boterlap' },
  },
  {
    id: 'lancering',
    phrase: 'een lancering die opvalt',
    claim: 'Een opening zonder publiek is een generale repetitie.',
    text: 'Een teaser vooraf, registratie op de dag zelf met een reel dezelfde avond, en ads om na te campagnen.',
    inside: ['teaser', 'reel op de dag zelf', 'aftermovie', 'ads'],
    fits: 'Launch Pack',
    tone: 'lancering',
    media: { type: 'still', name: 'stelz-hard-drinks-launch', alt: 'Koelkast met blikjes bij de lancering van Stëlz Hard Drinks' },
  },
  {
    id: 'merk',
    phrase: 'een merk dat blijft hangen',
    claim: 'Mensen onthouden geen slogans. Ze onthouden beelden.',
    text: 'Een bedrijfsfilm die mensen wel afkijken, foto’s die je jaren gebruikt en één herkenbare stijl op elk kanaal.',
    inside: ['bedrijfsfilm', 'fotografie', 'drone', 'contentplan'],
    fits: 'Bedrijfsvideo of Merk',
    tone: 'merk',
    media: { type: 'motion', name: 'reel-boterlap-tafel', alt: 'Een bord wordt opgediend bij Boterlap' },
  },
  {
    id: 'event',
    phrase: 'een event dat blijft hangen',
    claim: 'De beste reclame voor volgend jaar maak je dit jaar.',
    text: 'We zijn er de hele dag bij, posten reels terwijl het event nog bezig is en leveren een aftermovie waarmee je de kaartverkoop voor volgend jaar opent.',
    inside: ['foto en video op de dag', 'reels op de dag zelf', 'aftermovie', 'teaser voor de volgende editie'],
    fits: 'Event Pack',
    tone: 'event',
    media: null,
  },
  {
    id: 'product',
    phrase: 'een product dat zichzelf verkoopt',
    claim: 'Online kan niemand je product vastpakken. Beeld moet dat overnemen.',
    text: 'Productfoto’s, korte video’s en AI-productbeelden in elke setting, zonder voor elke variant een nieuwe shoot. Daarna zetten we ze in als advertenties die we testen tot ze verkopen.',
    inside: ['productfotografie', 'productvideo', 'AI-productbeelden', 'ads'],
    fits: 'Ads Pack of Merk',
    tone: 'product',
    media: null,
  },
  {
    id: 'project',
    phrase: 'een project of locatie verkopen',
    claim: 'Mensen kopen geen vierkante meters. Ze kopen hoe het voelt.',
    text: 'Drone, film en foto die laten zien hoe het wordt, nog voordat het af is. Voor bouwprojecten, locaties en parken, van de eerste paal tot de opening.',
    inside: ['drone', 'projectfilm', 'fotografie', 'beeld voor de verkoop vooraf'],
    fits: 'Bedrijfsvideo of Launch Pack',
    tone: 'project',
    media: null,
  },
  {
    id: 'kennis',
    phrase: 'kennis die blijft werken',
    claim: 'Je beste presentatie verdient meer dan één zaal.',
    text: 'We nemen je lezing, training of webinar op met meerdere camera’s en knippen er korte clips van voor LinkedIn. Eén keer vertellen, maanden zichtbaar.',
    inside: ['opname met meerdere camera’s', 'volledige versie', '5 tot 8 korte kennisclips', 'ondertiteling'],
    fits: 'Kennis Pack',
    tone: 'kennis',
    media: null,
  },
  {
    id: 'opdrachtgever',
    phrase: 'een opdrachtgever overtuigen',
    claim: 'Een offerte vergelijken ze. Een film onthouden ze.',
    text: 'Een korte film en een paar sterke beelden die laten zien hoe je werkt, voor bij offertes, aanbestedingen en op je site. Zodat je niet alleen op prijs wordt vergeleken.',
    inside: ['bedrijfsfilm', 'projectvideo', 'fotografie', 'versies voor offertes en LinkedIn'],
    fits: 'Bedrijfsvideo',
    tone: 'opdrachtgever',
    media: null,
  },
];

export const ORDER = {
  alle: ['sollicitaties', 'klanten', 'event', 'product', 'project', 'lancering', 'merk', 'kennis', 'opdrachtgever'],
  industrie: ['sollicitaties', 'opdrachtgever', 'kennis', 'project', 'merk'],
  bouw: ['sollicitaties', 'project', 'opdrachtgever', 'merk'],
  horeca: ['klanten', 'lancering', 'event', 'sollicitaties', 'merk'],
  events: ['event', 'lancering', 'klanten', 'merk'],
  zorg: ['sollicitaties', 'merk', 'kennis'],
  retail: ['product', 'klanten', 'lancering', 'merk'],
};

/** Doelen in de volgorde van een sector: eerst de sectorlijst, dan de rest in de standaardvolgorde. */
export function goalsFor(sector) {
  const first = ORDER[sector] ?? ORDER.alle;
  const ids = [...first, ...ORDER.alle.filter((id) => !first.includes(id))];
  return ids.map((id) => GOALS.find((g) => g.id === id));
}
