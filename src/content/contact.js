/*
 * Copy van /contact (8 december): een full-screen aanvraag in drie stappen. Letterlijk uit de brief.
 * Branches komen uit src/data/sectors.ts, diensten uit src/data/services.ts.
 */
export const CONTACT_FLOW = {
  close: 'Sluiten',
  back: 'Terug',
  next: 'Volgende ↗',
  submit: 'Verstuur',
  steps: [
    { head: 'Eerst even kennismaken.' },
    { head: 'Waar kunnen we mee helpen?' },
    { head: 'Nog een paar dingen.' },
  ],
  fields: {
    name: 'Naam',
    company: 'Bedrijf',
    email: 'E-mail',
    phone: 'Telefoon (optioneel)',
    branche: 'Je branche',
    goals: 'Wat wil je bereiken?',
    need: 'Weet je al wat je nodig hebt?',
    when: 'Wanneer?',
    budget: 'Budget (mag je overslaan)',
    via: 'Hoe wil je dat we contact opnemen?',
    message: 'Wil je er nog iets bij vertellen?',
    scan: 'Ik wil de gratis contentscan van 30 minuten',
  },
  errors: {
    name: 'Vul je naam in.',
    company: 'Vul je bedrijf in.',
    email: 'Vul een geldig e-mailadres in.',
  },
  // id: wat ?doel= (uit "Kies je doel", config/goals.js) vooraf selecteert.
  goals: [
    { id: 'sollicitaties', label: 'Meer sollicitaties' },
    { id: 'klanten', label: 'Meer klanten' },
    { id: 'lancering', label: 'Een lancering' },
    { id: 'merk', label: 'Een sterker merk' },
    { id: 'event', label: 'Een event dat blijft hangen' },
    { id: 'product', label: 'Producten die online verkopen' },
    { id: 'anders', label: 'Iets anders' },
  ],
  // Packs (?pack=). TODO XPSR: bevestig de namen; ze komen uit "Samen werken" op de homepage.
  packs: [
    { id: 'ads-pack', label: 'Ads Pack' },
    { id: 'werving-pack', label: 'Werving Pack' },
    { id: 'launch-pack', label: 'Launch Pack' },
    { id: 'event-pack', label: 'Event Pack' },
    { id: 'maand-werving', label: 'Maandpartner Werving' },
    { id: 'maand-merk', label: 'Merk (maandelijks)' },
    { id: 'maand-partner', label: 'Partner (maandelijks)' },
  ],
  when: ['Zo snel mogelijk', 'Binnen drie maanden', 'Later dit jaar', 'Weet ik nog niet'],
  budget: ['Tot €2.500', '€2.500 tot €5.000', '€5.000 tot €10.000', 'Meer dan €10.000', 'Weet ik nog niet'],
  via: ['Bellen', 'Mailen', 'WhatsApp'],
  privacy: 'We gebruiken je gegevens alleen om contact met je op te nemen.',
  // TODO XPSR: privacyverklaring; zodra de pagina er is, verschijnt de link naast de zin hierboven.
  privacyLink: { label: 'Privacyverklaring', to: '[IN TE VULLEN]' },
  side: 'Eén vast aanspreekpunt, vanaf het eerste gesprek.',
  done: {
    // TODO XPSR: reactietermijn ("één werkdag"?). Zolang [IN TE VULLEN]: de korte kop.
    head: 'Staat. We nemen binnen [IN TE VULLEN] contact op.',
    headFallback: 'Staat. We nemen snel contact op.',
    label: 'Zo gaat het verder',
    steps: ['We bellen, mailen of appen je, zoals je koos.', 'Een kennismaking of de contentscan van 30 minuten.', 'Een voorstel met een vaste prijs.'],
    call: 'Liever nu? Bel Yorke',
    home: 'Terug naar de site',
  },
  error: {
    head: 'Dat ging mis. Mail of bel ons direct.',
    copy: 'Kopieer je bericht',
    copied: 'Gekopieerd',
  },
};
