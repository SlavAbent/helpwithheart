<script setup lang="ts">
import UiTypography from "~/shared/ui/UiTypography.vue";
</script>

<template>
  <section id="how" class="how">
    <div class="how-heading">
      <UiTypography class="section-kicker">
        ПРОСТЫЕ ШАГИ К ПОДДЕРЖКЕ
      </UiTypography>
      <UiTypography as="h2">Помогать может каждый</UiTypography>
      <UiTypography block>
        Небольшое доброе дело может сделать чей-то день легче.
      </UiTypography>
    </div>
    <div class="step">
      <b>01</b>
      <div>
        <strong>Найдите человека</strong>
        <UiTypography block>
          Узнайте, какая помощь нужна рядом с вами.
        </UiTypography>
      </div>
      <span aria-hidden="true">↗</span>
    </div>
    <div class="step">
      <b>02</b>
      <div>
        <strong>Выберите помощь</strong>
        <UiTypography block>
          Покупки, прогулка или просто тёплый разговор.
        </UiTypography>
      </div>
      <span aria-hidden="true">↗</span>
    </div>
    <div class="step">
      <b>03</b>
      <div>
        <strong>Договоритесь о встрече</strong>
        <UiTypography block>
          Выберите удобное время после согласования.
        </UiTypography>
      </div>
      <span aria-hidden="true">↗</span>
    </div>
  </section>
</template>
