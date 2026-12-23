<script setup lang="ts">
import UiButton from "~/shared/ui/UiButton.vue";
import UiIcon from "~/shared/ui/UiIcon.vue";
import UiTypography from "~/shared/ui/UiTypography.vue";
const emit = defineEmits<{ openCharity: [] }>();
</script>

<template>
  <section class="bottom-banner">
    <UiIcon class="banner-star">✳</UiIcon>
    <div>
      <UiTypography class="section-kicker">
        КАЖДЫЙ ЖЕСТ ИМЕЕТ ЗНАЧЕНИЕ
      </UiTypography>
      <UiTypography as="h2">Забота объединяет</UiTypography>
      <UiTypography block>
        Провести время вместе, помочь с делами или поддержать инициативу —
        каждый способ быть рядом важен.
      </UiTypography>
    </div>
    <UiButton class="button light" @click="emit('openCharity')">
      О благотворительности ↗
    </UiButton>
  </section>
</template>
