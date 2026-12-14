// Después de `expo export -p web`: agrega al index.html lo necesario para instalar la app (manifiesto, iconos, tema).
const fs = require("fs");
const archivo = require("path").join(process.argv[2] || "dist", "index.html");
const base = process.env.EXPO_PUBLIC_BASE_URL || "";
let html = fs.readFileSync(archivo, "utf8");
if (!html.includes('rel="manifest"')) {
  const tags = [
    `<link rel="manifest" href="${base}/manifest.json"/>`,
    '<meta name="theme-color" content="#2a78d6"/>',
    '<meta name="mobile-web-app-capable" content="yes"/>',
    '<meta name="apple-mobile-web-app-capable" content="yes"/>',
    '<meta name="apple-mobile-web-app-title" content="Mi Tienda"/>',
    `<link rel="apple-touch-icon" href="${base}/apple-touch-icon.png"/>`,
  ].join("");
  html = html.replace("</head>", tags + "</head>").replace(/content="width=device-width, initial-scale=1, shrink-to-fit=no"/, 'content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"');
  fs.writeFileSync(archivo, html);
}
console.log("index.html listo para instalar");
