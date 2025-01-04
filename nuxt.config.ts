export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  routeRules: {
    "/": { prerender: true },
  },
  app: {
    head: {
      link: [
        { rel: "icon", type: "image/webp", href: "/logoWhite.webp" },
        {
          rel: "apple-touch-icon",
          href: "/logoWhite.webp",
        },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
  },
  modules: [
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxtjs/i18n",
    "nuxt-vitalizer",
    "@nuxtjs/html-validator",
    "@formkit/auto-animate/nuxt",
  ],
  fonts: {
    families: [
      {
        name: "Cairo",
        provider: "google",
      },
    ],
  },
  i18n: {
    langDir: "locales",
    locales: [
      { code: "ar", name: "Arabic", file: "ar.json", language: "ar-SA" },
      { code: "en", name: "English", file: "en.json", language: "es-US" },
    ],
    defaultLocale: "ar",
    strategy: "prefix",
  },
  experimental: {
    sharedPrerenderData: true,
    defaults: {
      nuxtLink: {
        prefetch: true,
        prefetchOn: { visibility: false, interaction: true },
      },
    },
  },

  htmlValidator: {
    usePrettier: true,
  },

  devServer: {
    port: 7895,
  },
});
