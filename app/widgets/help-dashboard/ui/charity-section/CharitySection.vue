<script setup lang="ts">
import UiTypography from "~/shared/ui/UiTypography.vue";
import UiButton from "~/shared/ui/UiButton.vue";
const emit = defineEmits<{ findPeople: [] }>();
</script>

<template>
  <section class="inner-page charity">
    <UiTypography class="section-kicker">ДОБРО МОЖЕТ БОЛЬШЕ</UiTypography>
    <!-- prettier-ignore -->
    <UiTypography as="h1">Помощь от сердца<UiTypography class="brand-dot">.</UiTypography></UiTypography>
    <UiTypography block class="lead">
      Поддерживать других можно не только личным участием. Вместе мы можем
      сделать заботу доступнее.
    </UiTypography>
    <div class="charity-cards">
      <article class="surface">
        <UiTypography block class="charity-icon">♡</UiTypography>
        <UiTypography as="h2">Поддержать фонд</UiTypography>
        <UiTypography block>
          Помогите благотворительным организациям заботиться о тех, кому это
          необходимо.
        </UiTypography>
        <UiTypography class="badge">Скоро появится</UiTypography>
      </article>
      <article class="surface">
        <UiTypography block class="charity-icon">✳</UiTypography>
        <UiTypography as="h2">Подарить своё время</UiTypography>
        <UiTypography block>
          Даже одна прогулка или разговор могут сделать чей-то день теплее.
        </UiTypography>
        <UiButton class="text-link" @click="emit('findPeople')">
          Выбрать человека ↗
        </UiButton>
      </article>
    </div>
    <UiTypography block class="muted">
      Денежные переводы пока не подключены.
    </UiTypography>
  </section>
</template>
