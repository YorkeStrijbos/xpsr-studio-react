/*
 * Copy van /over-ons (8 december). Kop, verhaal en de mensen letterlijk uit de brief ("op maat" in sub op verzoek
 * van XPSR); nergens het aantal mensen noemen. De zinnen bij de
 * werkstappen zijn een voorstel (check: Yorke bevestigt). Zie src/data/flags.ts.
 */
import { C } from '../data/flags.ts';

export const ABOUT_PAGE = {
  head: ['Wij passen ons aan.', 'Niet andersom.'],
  sub: 'XPSR is een content- en marketingbureau uit Harderwijk. We werken op maat en sluiten naadloos aan op hoe jij je bedrijf runt: jouw planning, jouw taal, jouw manier.',
  storyLabel: 'Ons verhaal',
  story:
    'XPSR begon in 2025, naast studie en baan. Sinds april 2026 doen we niets anders. We zagen steeds hetzelfde: bedrijven met sterke vakmensen, mooie keukens en grote projecten, en een website en socials die daar niets van lieten zien. Dat vonden we zonde. Dus maken we het zelf, en zorgen we dat het gezien wordt.',
  whoLabel: 'Wie je spreekt',
  howLabel: 'Zo werken we',
  rows: [
    {
      name: 'Maken',
      steps: [
        { title: 'Plan', line: C('Eén gesprek. Daarna weten we wat het beeld moet doen.') },
        { title: 'Script en storyboard', line: C('Elke zin en elk shot staat vast voordat de camera aangaat.') },
        { title: 'Draaidag', line: C('We draaien op jullie vloer, tussen het echte werk door.') },
        { title: 'Oplevering binnen 14 dagen', line: C('Twee weken na de draaidag heb je alles.') },
      ],
    },
    {
      name: 'Laten zien',
      steps: [
        { title: 'Posten', line: C('Op de kanalen waar jullie mensen zitten.') },
        { title: 'Adverteren', line: C('Budget waar het werkt, op Meta en LinkedIn.') },
        { title: 'Meten', line: C('Elke maand zie je wat het opleverde.') },
        { title: 'Bijsturen', line: C('Wat werkt doen we vaker, wat niet werkt stoppen we.') },
      ],
    },
  ],
};
