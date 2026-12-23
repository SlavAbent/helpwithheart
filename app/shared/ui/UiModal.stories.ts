import type { Meta, StoryObj } from "@storybook-vue/nuxt";
import UiModal from "./UiModal.vue";

const meta = {
  title: "Shared/UiModal",
  component: UiModal,
  render: (args) => ({
    components: { UiModal },
    setup: () => ({ args }),
    template: '<UiModal v-bind="args">Содержимое диалога</UiModal>',
  }),
} satisfies Meta<typeof UiModal>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
