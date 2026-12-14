# Mi Tienda en celular y tablet (Android e iPhone/iPad)

La forma más simple: publicar la versión web una vez y luego «instalarla» en cada equipo. Se ve como una app, con su ícono, a pantalla completa y funciona sin internet después de abrirla un par de veces.

## 1. Publicar (una sola vez, gratis, desde el celular)

La app ya está compilada en la carpeta `docs/` del repositorio. Solo falta activar GitHub Pages:

1. En el navegador del celular entra a github.com e inicia sesión.
2. Abre el repositorio **crixusvidal/Piasmetics-sistem-** → **Settings** → **Pages** (en el celular, si no ves el menú, activa «Versión para computadora» en el navegador).
3. En **Build and deployment** → **Source**: elige **Deploy from a branch**. En **Branch**: elige **main** y la carpeta **/docs**. Toca **Save**.
4. Espera 1 a 2 minutos y recarga. Arriba aparece la dirección: **https://crixusvidal.github.io/Piasmetics-sistem-/**

Para publicar una versión nueva después: `tienda-app/scripts/publicar-pages.sh` y subir la carpeta `docs/` a `main`.

## 2. Instalar en cada equipo

- **Android / tablet Android (Chrome):** abre la dirección → menú ⋮ → **Instalar app** (o *Agregar a la pantalla de inicio*).
- **iPhone / iPad (Safari):** abre la dirección → botón compartir ⬆︎ → **Agregar a inicio**. Tiene que ser Safari.

## Cosas que debes saber

- Los datos quedan **en ese equipo** (no se comparten entre celular, tablet y PC). Usa **Ajustes → Respaldo** para pasarlos de uno a otro.
- Si desinstalas la app o borras los datos del navegador, se pierden: descarga un respaldo cada cierto tiempo.
- Cuando publiques una versión nueva, abre la app dos veces con internet para que se actualice.
- La app web no tiene el escáner de bordes nativo: se toma la foto con la cámara y se lee el texto en el equipo (la primera vez necesita internet).
- Para una app nativa (Play Store, App Store, escáner de bordes) ver README.md y GUIA-IPHONE.md.
