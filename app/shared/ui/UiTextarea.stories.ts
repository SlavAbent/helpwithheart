import type { Meta, StoryObj } from "@storybook-vue/nuxt";
import UiTextarea from "./UiTextarea.vue";

const meta = {
  title: "Shared/UiTextarea",
  component: UiTextarea,
  render: (args) => ({
    components: { UiTextarea },
    setup: () => ({ args }),
    template: '<UiTextarea v-bind="args"></UiTextarea>',
  }),
} satisfies Meta<typeof UiTextarea>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
