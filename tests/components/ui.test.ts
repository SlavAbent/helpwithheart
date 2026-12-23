import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import UiModal from "../../app/shared/ui/UiModal.vue";
import UiTypography from "../../app/shared/ui/UiTypography.vue";

afterEach(() => {
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

describe("UiTypography", () => {
  it.each(["h1", "h2", "h3", "h4", "h5", "h6"] as const)(
    "renders %s with heading semantics and without inline text styling",
    (tag) => {
      const wrapper = mount(UiTypography, {
        props: { as: tag },
        slots: { default: "Заголовок" },
      });
      expect(wrapper.element.tagName.toLowerCase()).toBe(tag);
      expect(wrapper.classes()).not.toContain("ui-inline");
    },
  );
});

describe("UiModal", () => {
  it("moves focus inside, traps Tab, closes on Escape and restores focus", async () => {
    vi.spyOn(HTMLElement.prototype, "getClientRects").mockReturnValue([
      {},
    ] as unknown as DOMRectList);
    const opener = document.createElement("button");
    document.body.append(opener);
    opener.focus();
    const wrapper = mount(UiModal, {
      attachTo: document.body,
      slots: { default: "<button>Первый</button><button>Последний</button>" },
    });
    const buttons = wrapper.findAll("button");
    expect(document.activeElement).toBe(buttons[0]!.element);
    buttons[0]!.element.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Tab",
        shiftKey: true,
        bubbles: true,
      }),
    );
    expect(document.activeElement).toBe(buttons[1]!.element);
    buttons[1]!.element.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Tab", bubbles: true }),
    );
    expect(document.activeElement).toBe(buttons[0]!.element);
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(wrapper.emitted("close")).toHaveLength(1);
    wrapper.unmount();
    expect(document.activeElement).toBe(opener);
  });
});
