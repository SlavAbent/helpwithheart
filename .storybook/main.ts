import type { StorybookConfig } from "@nuxtjs/storybook";

const config: StorybookConfig = {
  stories: ["../app/**/*.stories.ts"],
  addons: [],
  framework: { name: "@storybook-vue/nuxt", options: {} },
};

export default config;
