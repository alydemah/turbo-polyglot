export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  devServer: {
    port: 3200,
    host: '0.0.0.0',
  },
  ssr: false,
});
