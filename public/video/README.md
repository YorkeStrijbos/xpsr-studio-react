# Clips voor de lichte homepage (/licht/)

Elke clip staat hooguit één keer op de pagina. Formaat per clip: 720p, hooguit 3 MB, muted loop, `.mp4` (H.264) én
`.webm` met dezelfde naam, plus een poster (`-poster.webp`, eerste frame). Zet ze in `src/assets/media/` zodra ze er
zijn (dan pakt `getMotion()` ze op), of hier in `public/video/` voor de herovideo per branche.

## Al aanwezig (en waar ze staan)
| Clip | Plek |
| --- | --- |
| `public/media/hero-reel.mp4` | Hero (algemeen, zolang er geen branche-clip is) |
| `reel-boterlap-tafel` | Showreel-preview (klik = fullscreen met geluid) |
| `loop-reym-juri` | Werk: REYM (groot) |
| `loop-boterlap-tafel` | Werk: Boterlap |

## TODO XPSR: nog aanleveren
| Bestand | Waar | Lengte |
| --- | --- | --- |
| `hero-recreatie.mp4` / `.webm` (vakantiepark) | Hero bij Recreatie | 8 tot 15 s |
| `hero-<branche>.mp4` voor de andere elf branches | Hero per branche | 8 tot 15 s |
| `manifest-likes.mp4` | Stelling "Likes betalen geen rekeningen." | 4 tot 6 s |
| `manifest-stock.mp4` | Stelling "Stockbeelden zijn leugens met een licentie." | 4 tot 6 s |
| `manifest-saai.mp4` | Stelling "Saai is het duurste wat je kunt posten." | 4 tot 6 s |
| `branche-<slug>.mp4` (12x: industrie, bouw, logistiek, techniek, horeca, events, sport-en-wellness, recreatie, zorg, retail, vastgoed, zakelijke-dienstverlening) | Branche-tegels, speelt bij hover | 3 tot 5 s |
| `case-de-zwarte-boer.mp4` | Werk: De Zwarte Boer | 4 tot 8 s |
| `case-stelz.mp4` | Werk: STËLZ | 4 tot 8 s |
| `doel-<id>.mp4` (klanten, merk, sollicitaties, lancering, event, product) | Doel-kaart | 4 tot 8 s |

Daarnaast: het echte XPSR-logo als SVG (`public/logo/xpsr.svg`) voor de footer, en monochrome klantlogo's als SVG
(`public/logos/<klant>.svg`) voor een logobalk.
