import type { Meta, StoryObj } from "@storybook-vue/nuxt";
import UiInput from "./UiInput.vue";

const meta = {
  title: "Shared/UiInput",
  component: UiInput,
  render: (args) => ({
    components: { UiInput },
    setup: () => ({ args }),
    template: '<UiInput v-bind="args"></UiInput>',
  }),
} satisfies Meta<typeof UiInput>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
