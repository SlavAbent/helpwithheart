<script setup lang="ts">
defineOptions({ inheritAttrs: false });
defineEmits(["close"]);
</script>
<template>
  <div class="overlay" @click.self="$emit('close')">
    <section v-bind="$attrs" class="modal" role="dialog" aria-modal="true">
      <slot />
    </section>
  </div>
</template>
