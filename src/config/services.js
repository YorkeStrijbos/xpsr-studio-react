/*
 * De grote zin van "Wat we doen" op de homepage: per {sleutel} in de zin de dienst uit src/data/services.ts.
 * Link en preview-media komen uit services.ts (één bron). Geen media = geen preview.
 */
import { getService, serviceHref } from '../data/services.ts';

const KEYS = {
  video: 'bedrijfsfilm',
  fotografie: 'fotografie',
  drone: 'drone',
  'social content': 'social-media-uitbesteden',
  'AI-productbeelden': 'ai-productbeelden',
  strategie: 'social-media-uitbesteden',
  'social media beheer': 'social-media-uitbesteden',
  advertenties: 'advertenties',
  vacaturecampagnes: 'vacaturecampagnes',
};

const toMedia = (m) => (m?.motion ? { type: 'motion', name: m.motion } : m?.still ? { type: 'still', name: m.still } : null);

export const SERVICE_LINKS = Object.fromEntries(
  Object.entries(KEYS).map(([key, slug]) => {
    const s = getService(slug);
    return [key, { href: serviceHref(s), media: toMedia(s.media) }];
  }),
);
