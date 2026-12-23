export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: ["@pinia/nuxt", "@nuxtjs/storybook"],
  css: ["~/shared/styles/main.scss"],
  app: {
    head: {
      htmlAttrs: { lang: "ru" },
      title: "Рядом — помощь, которая сближает",
      meta: [
        {
          name: "description",
          content:
            "Платформа взаимопомощи пожилым людям и людям с инвалидностью",
        },
      ],
    },
  },
});
