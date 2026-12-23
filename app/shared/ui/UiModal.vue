<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

defineOptions({ inheritAttrs: false });
const emit = defineEmits<{ close: [] }>();
const dialog = ref<HTMLElement | null>(null);
let previousFocus: HTMLElement | null = null;

function focusableElements() {
  return Array.from(
    dialog.value?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ) ?? [],
  ).filter((element) => element.getClientRects().length > 0);
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    event.preventDefault();
    emit("close");
    return;
  }
  if (event.key !== "Tab") return;

  const elements = focusableElements();
  const first = elements[0];
  const last = elements[elements.length - 1];
  if (!first || !last) {
    event.preventDefault();
    dialog.value?.focus();
  } else if (
    event.shiftKey &&
    (document.activeElement === first ||
      !dialog.value?.contains(document.activeElement))
  ) {
    event.preventDefault();
    last.focus();
  } else if (
    !event.shiftKey &&
    (document.activeElement === last ||
      !dialog.value?.contains(document.activeElement))
  ) {
    event.preventDefault();
    first.focus();
  }
}

onMounted(() => {
  previousFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  document.addEventListener("keydown", handleKeydown);
  (focusableElements()[0] ?? dialog.value)?.focus();
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", handleKeydown);
  if (previousFocus?.isConnected) previousFocus.focus();
});
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <section
      ref="dialog"
      v-bind="$attrs"
      class="modal"
      role="dialog"
      aria-modal="true"
      tabindex="-1"
    >
      <slot />
    </section>
  </div>
</template>
