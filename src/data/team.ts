/*
 * Het team (Over ons, contactformulier, slot-CTA). Iemand erbij: een regel in TEAM. De portretten zijn tijdelijk (donkere duotone met een silhouet, geen echte persoon):
 * vervang alleen het bestand in public/team/ (4:5, 1200x1500) en zet check op false.
 */
const BASE = import.meta.env?.BASE_URL ?? '/';

export const TEAM = [
  {
    slug: 'yorke',
    name: 'Yorke',
    role: 'Strategie, klanten en fotografie',
    src: `${BASE}team/yorke.jpg`,
    alt: 'Yorke, strategie, klanten en fotografie bij XPSR',
    check: true,
    call: { label: 'Bel Yorke', href: 'tel:+31655188054' },
    about: 'Strategie, klanten en fotografie. Je belt met Yorke, en op de draaidag staat hij zelf achter de camera.',
  },
  {
    slug: 'liam',
    name: 'Liam',
    role: 'Film, productie en techniek',
    src: `${BASE}team/liam.jpg`,
    alt: 'Liam, film, productie en techniek bij XPSR',
    check: true,
    call: null,
    about: 'Film, productie en techniek. Van draaiplan tot de laatste montage.',
  },
];
