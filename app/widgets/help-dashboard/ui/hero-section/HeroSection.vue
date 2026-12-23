<script setup lang="ts">
import UiTypography from "~/shared/ui/UiTypography.vue";
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <UiTypography class="eyebrow">
        <span class="eyebrow-dot" aria-hidden="true"></span>
        ПОМОЩЬ СТАРШЕМУ ПОКОЛЕНИЮ
      </UiTypography>
      <UiTypography as="h1">
        Быть рядом —
        <em>это просто.</em>
      </UiTypography>
      <UiTypography block class="hero-description">
        Покупки, прогулка или разговор за чаем. Найдите способ поддержать
        пожилого человека в повседневных делах.
      </UiTypography>
      <div class="hero-actions">
        <a class="button primary" href="#people">
          Найти, кому помочь
          <span aria-hidden="true">↗</span>
        </a>
        <a class="hero-secondary" href="#how">
          Как это работает
          <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div class="hero-note">
        <span class="hero-note-icon" aria-hidden="true">✳</span>
        <span>
          <strong>Участие начинается с внимания</strong>
          <br />
          Небольшие дела, которые меняют день
        </span>
      </div>
    </div>
    <div class="hero-visual">
      <img
        class="hero-photo"
        src="/images/hero-neighbours.png"
        alt="Пожилой мужчина и волонтёр вместе гуляют в парке"
      />
      <div class="hero-photo-label">
        <span aria-hidden="true">↗</span>
        <div>
          <strong>Хорошо, когда рядом</strong>
          <br />
          Есть место заботе и общению
        </div>
      </div>
      <span class="hero-visual-index" aria-hidden="true">
        ВРЕМЯ БЫТЬ РЯДОМ ✳
      </span>
    </div>
  </section>
</template>
