#!/bin/sh
# Bouwt de site en zet hem live op https://yorkestrijbos.github.io/xpsr-studio-react/ (branch gh-pages).
# Gebruik: npm run deploy
set -e
GITHUB_PAGES=1 npm run build
# Prerenderen: elke pagina als statische HTML (tekst zichtbaar zonder JavaScript), plus sitemap.xml.
# Het script bewaart de SPA-shell als 404.html, zodat niet-geprerenderde routes ook werken.
GITHUB_PAGES=1 node scripts/prerender.mjs
touch dist/.nojekyll
cd dist
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(git -C .. rev-parse --short HEAD)"
git push -q -f "$(git -C .. remote get-url origin)" gh-pages
rm -rf .git
