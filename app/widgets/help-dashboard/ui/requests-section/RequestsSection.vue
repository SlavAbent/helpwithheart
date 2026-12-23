<script setup lang="ts">
import type { HelpRequest } from "~/entities/help";
import UiButton from "~/shared/ui/UiButton.vue";
import UiTypography from "~/shared/ui/UiTypography.vue";
defineProps<{ requests: HelpRequest[] }>();
const emit = defineEmits<{ findPeople: [] }>();
</script>

<template>
  <section class="inner-page">
    <UiTypography class="section-kicker">ВАШИ ДОБРЫЕ ДЕЛА</UiTypography>
    <UiTypography as="h1">
      Мои заявки
      <UiTypography class="brand-dot">.</UiTypography>
    </UiTypography>
    <UiTypography block class="lead">
      Здесь будут встречи, которые вы запланировали.
    </UiTypography>
    <div v-if="!requests.length" class="empty-panel">
      <UiTypography block class="empty-icon">♡</UiTypography>
      <UiTypography as="h2">Здесь пока тихо</UiTypography>
      <UiTypography block>
        Выберите человека и предложите свою помощь.
      </UiTypography>
      <UiButton class="button primary" @click="emit('findPeople')">
        Найти, кому помочь ↗
      </UiButton>
    </div>
    <div v-else class="list">
      <article v-for="request in requests" :key="request.id" class="list-card">
        <div>
          <UiTypography class="badge">Демонстрационная заявка</UiTypography>
          <UiTypography as="h3">{{ request.person }}</UiTypography>
          <UiTypography block>
            {{ request.service }} · {{ request.kind }}
          </UiTypography>
          <strong>{{ request.date }} в {{ request.time }}</strong>
        </div>
      </article>
    </div>
  </section>
</template>
