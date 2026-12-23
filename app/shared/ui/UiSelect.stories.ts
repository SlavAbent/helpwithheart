import type { Meta, StoryObj } from "@storybook-vue/nuxt";
import UiSelect from "./UiSelect.vue";

const meta = {
  title: "Shared/UiSelect",
  component: UiSelect,
  render: (args) => ({
    components: { UiSelect },
    setup: () => ({ args }),
    template:
      '<UiSelect v-bind="args"><option>Первый вариант</option><option>Второй вариант</option></UiSelect>',
  }),
} satisfies Meta<typeof UiSelect>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
