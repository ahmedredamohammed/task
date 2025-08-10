// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/google-fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@pinia/nuxt",
    "@nuxtjs/i18n",
  ],
  googleFonts: {
    families: {
      Montserrat: true,
    },
  },
  image: {
    domains: ["https://dummyjson.com"],
  },
  i18n: {
    defaultLocale: "en",
    defaultDirection: "ltr",
    langDir: "locales",
    strategy: "prefix_except_default", // URL strategy
    locales: [
      {
        code: "en",
        name: "EN",
        dir: "ltr",
        file: { path: "en.json", cache: false },
        language: "en",
      },
      {
        code: "ar",
        name: "AR",
        dir: "rtl",
        file: { path: "ar.json", cache: false },
        language: "ar",
      },
    ],
  },
});
