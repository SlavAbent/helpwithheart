import type { Meta, StoryObj } from "@storybook-vue/nuxt";
import UiTypography from "./UiTypography.vue";

const meta = {
  title: "Shared/UiTypography",
  component: UiTypography,
  render: (args) => ({
    components: { UiTypography },
    setup: () => ({ args }),
    template: '<UiTypography v-bind="args">Текст компонента</UiTypography>',
  }),
} satisfies Meta<typeof UiTypography>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const Heading1: StoryObj<typeof meta> = { args: { as: "h1" } };
export const Heading2: StoryObj<typeof meta> = { args: { as: "h2" } };
export const Heading3: StoryObj<typeof meta> = { args: { as: "h3" } };
export const Heading4: StoryObj<typeof meta> = { args: { as: "h4" } };
export const Heading5: StoryObj<typeof meta> = { args: { as: "h5" } };
export const Heading6: StoryObj<typeof meta> = { args: { as: "h6" } };
