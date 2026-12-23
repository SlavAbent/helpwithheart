import type { Meta, StoryObj } from "@storybook-vue/nuxt";
import UiButton from "./UiButton.vue";

const meta = {
  title: "Shared/UiButton",
  component: UiButton,
  args: { default: "Нажать" },
  render: (args) => ({
    components: { UiButton },
    setup: () => ({ args }),
    template:
      '<UiButton class="button primary" v-bind="args">{{ args.default }}</UiButton>',
  }),
} satisfies Meta<typeof UiButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Primary: Story = {};
export const Disabled: Story = { args: { disabled: true } };
