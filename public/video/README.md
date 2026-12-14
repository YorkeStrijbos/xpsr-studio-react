# Clips voor de lichte homepage (/licht/)

Principe: video vertelt het verhaal. Elke clip staat hooguit één keer op de pagina; alleen vrijgegeven beelden.
Formaat: `.mp4` (H.264) én `.webm` met dezelfde naam, plus een poster (`-poster.webp`, eerste frame).
Hero: 1920x1080, hooguit 4 MB, plus een staande versie 1080x1920 voor mobiel. Loops: 1280x720, hooguit 2 MB.
Zet loops in `src/assets/media/` (dan pakt `getMotion()` ze op) en koppel ze in `src/config/branche-clips.js`
(hero per branche) of `src/content/home-licht.js` (cases).

## Al aanwezig
| Clip | Formaat | Plek |
| --- | --- | --- |
| `public/media/hero-reel.mp4` (mix van eigen werk) | 1280x720, 3,2 MB, geen webm | Hero bij branches zonder eigen clip, anders de showreel |
| `loop-reym-juri` | 380x214 (te klein) | Hero Industrie, anders werk: REYM |
| `loop-boterlap-tafel` | 480x268 (te klein) | Hero Horeca, anders werk: Boterlap |
| `reel-boterlap-tafel` | 640x358 (te klein) | Showreel of werk: Boterlap, als de rest bezet is |

## TODO XPSR: nog aanleveren
| Bestand | Waar |
| --- | --- |
| `showreel-2026.mp4` / `.webm` (16:9, met geluid voor de volledige versie) | Showreel-preview en de reel met geluid |
| `hero-industrie` (REYM of WIKO), staand + liggend | Hero bij Industrie |
| `hero-horeca` (Boterlap of De Zwarte Boer), staand + liggend | Hero bij Horeca |
| `hero-retail` (STËLZ) | Hero bij Retail |
| `hero-recreatie` (RvB Groep, vakantiepark) | Hero bij Recreatie |
| `hero-zorg` (In de Luwte of De Bagijnhof) | Hero bij Zorg |
| `hero-events` (Veluwe Fair) | Hero bij Events |
| `hero-bouw`, `hero-logistiek`, `hero-techniek`, `hero-sport-en-wellness`, `hero-vastgoed`, `hero-zakelijke-dienstverlening` | Hero bij die branches |
| `case-de-zwarte-boer`, `case-stelz`, `case-bij-rosa` | Werk-tegels (nu foto's) |
| `loop-reym-juri`, `loop-boterlap-tafel`, `reel-boterlap-tafel` opnieuw op 1280x720 | Scherper op volle breedte |
| `public/media/hero-reel.webm` | Webm naast de mp4 |

Daarnaast: het echte XPSR-logo als SVG (`public/logo/xpsr.svg`) voor de footer, en de echte monochrome klantlogo's in
`public/logos/` (REYM, WIKO, E-tronic, Lichtbedrijf, Bij RoSa, YOUNG Group; de huidige bestanden zijn tijdelijke
woordmerken).
