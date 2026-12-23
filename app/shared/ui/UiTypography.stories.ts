import type { Meta, StoryObj } from "@storybook-vue/nuxt";
import UiTypography from "./UiTypography.vue";

const meta = {
  title: "Shared/UiTypography",
  component: UiTypography,
  render: (args) => ({ components: { UiTypography }, setup: () => ({ args }), template: '<UiTypography v-bind="args">Текст компонента</UiTypography>' }),
} satisfies Meta<typeof UiTypography>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
