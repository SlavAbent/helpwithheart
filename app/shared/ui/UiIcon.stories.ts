import type { Meta, StoryObj } from "@storybook-vue/nuxt";
import UiIcon from "./UiIcon.vue";

const meta = {
  title: "Shared/UiIcon",
  component: UiIcon,
  render: (args) => ({
    components: { UiIcon },
    setup: () => ({ args }),
    template: '<UiIcon v-bind="args">♡</UiIcon>',
  }),
} satisfies Meta<typeof UiIcon>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
