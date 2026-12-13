# Mi Tienda en celular y tablet (Android e iPhone/iPad)

La forma más simple: publicar la versión web una vez y luego «instalarla» en cada equipo. Se ve como una app, con su ícono, a pantalla completa y funciona sin internet después de abrirla un par de veces.

## 1. Publicar (una sola vez, gratis)

1. En el PC, descomprime `capturas/mi-tienda-web.zip` en una carpeta.
2. Entra a https://app.netlify.com/drop (crea una cuenta gratis si te la pide).
3. Arrastra esa carpeta a la página. Te da una dirección `https://algo.netlify.app`. Anótala (puedes cambiarle el nombre en *Site settings*).

Sirve igual Vercel o Cloudflare Pages. Debe ser `https` para que la cámara y la instalación funcionen.

## 2. Instalar en cada equipo

- **Android / tablet Android (Chrome):** abre la dirección → menú ⋮ → **Instalar app** (o *Agregar a la pantalla de inicio*).
- **iPhone / iPad (Safari):** abre la dirección → botón compartir ⬆︎ → **Agregar a inicio**. Tiene que ser Safari.

## Cosas que debes saber

- Los datos quedan **en ese equipo** (no se comparten entre celular, tablet y PC). Usa **Ajustes → Respaldo** para pasarlos de uno a otro.
- Si desinstalas la app o borras los datos del navegador, se pierden: descarga un respaldo cada cierto tiempo.
- Cuando publiques una versión nueva, abre la app dos veces con internet para que se actualice.
- La app web no tiene el escáner de bordes nativo: se toma la foto con la cámara y se lee el texto en el equipo (la primera vez necesita internet).
- Para una app nativa (Play Store, App Store, escáner de bordes) ver README.md y GUIA-IPHONE.md.
