#!/bin/sh
# Bouwt de site en zet hem live op https://yorkestrijbos.github.io/xpsr-studio-react/ (branch gh-pages):
# xpsr_Dark (standaard) op de root, het lichte thema (wit, rood en zwart, geen groen) onder /licht/.
# Gebruik: npm run deploy
set -e
SITE=$(mktemp -d)
# Prerenderen: elke pagina als statische HTML (tekst zichtbaar zonder JavaScript), plus sitemap.xml.
# Het script bewaart de SPA-shell als 404.html, zodat niet-geprerenderde routes ook werken.
GITHUB_PAGES=1 npm run build
GITHUB_PAGES=1 node scripts/prerender.mjs
cp -R dist/. "$SITE"
BASE_PATH=/xpsr-studio-react/licht/ VITE_THEME=light npm run build
BASE_PATH=/xpsr-studio-react/licht/ node scripts/prerender.mjs
mkdir -p "$SITE/licht" && cp -R dist/. "$SITE/licht"
touch "$SITE/.nojekyll"
cd "$SITE"
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(git -C "$OLDPWD" rev-parse --short HEAD)"
git push -q -f "$(git -C "$OLDPWD" remote get-url origin)" gh-pages
cd "$OLDPWD" && rm -rf "$SITE"
