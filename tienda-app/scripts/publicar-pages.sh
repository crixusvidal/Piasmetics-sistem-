#!/usr/bin/env bash
# Genera la versión web para GitHub Pages en ../docs (https://<usuario>.github.io/Piasmetics-sistem-/).
set -euo pipefail
cd "$(dirname "$0")/.."
export EXPO_PUBLIC_BASE_URL=/Piasmetics-sistem-
npx expo export -p web
node scripts/hacer-instalable.cjs dist
cd ..
rm -rf docs
cp -r tienda-app/dist docs
cp docs/index.html docs/404.html   # para que recargar en cualquier pantalla funcione
touch docs/.nojekyll               # GitHub Pages ignoraría la carpeta _expo sin esto
echo "Listo: docs/"
