<script setup lang="ts">
import type { PropType } from "vue";
import type { TypographyTag } from "~/shared/types/typography";
defineProps({
  as: { type: String as PropType<TypographyTag>, default: "small" },
  block: { type: Boolean, default: false },
});
</script>
<template>
  <component
    :is="as"
    :class="
      /^h[1-6]$/.test(as) ? undefined : block ? 'ui-paragraph' : 'ui-inline'
    "
  >
    <slot />
  </component>
</template>
