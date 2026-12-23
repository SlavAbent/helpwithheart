<script setup lang="ts">
const model = defineModel<string>({ default: "" });
</script>
<template>
  <select v-model="model">
    <slot />
  </select>
</template>
