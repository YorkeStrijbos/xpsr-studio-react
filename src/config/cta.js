/*
 * De primaire CTA: één bron voor elke primaire knop op de site (hero, menu, aanpak, samenwerken, eind-CTA, REC).
 * De secundaire knop is overal "Bekijk de reel" (outline).
 */
export const CTA_PRIMARY = {
  label: 'Plan je gratis contentscan',
  labelKort: 'Gratis contentscan',
  // Het contactformulier met het onderwerp "contentscan" voorgeselecteerd (zie pages/Contact.jsx).
  href: '/contact?onderwerp=contentscan',
  // Mono-regel direct onder de primaire knop in de hero.
  under: '30 minuten · 3 concrete verbeterpunten · geen verplichtingen',
  microcopy: '30 minuten. We bekijken jullie socials, advertenties en site. Je krijgt drie concrete verbeterpunten mee, zonder verplichtingen.',
};

export const CTA_SECONDARY = {
  label: 'Bekijk de reel',
};
