// Envuelve app.json. Con EXPO_PUBLIC_BASE_URL (ej. "/Piasmetics-sistem-") la versión web funciona bajo una subcarpeta (GitHub Pages).
module.exports = ({ config }) => {
  const base = process.env.EXPO_PUBLIC_BASE_URL;
  return base ? { ...config, experiments: { ...(config.experiments ?? {}), baseUrl: base } } : config;
};
