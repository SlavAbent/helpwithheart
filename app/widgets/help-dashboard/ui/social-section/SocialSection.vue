<script setup lang="ts">
import type { Person, SocialCheck } from "~/entities/help";
import UiTypography from "~/shared/ui/UiTypography.vue";
import UiButton from "~/shared/ui/UiButton.vue";
import UiSelect from "~/shared/ui/UiSelect.vue";
import UiTextarea from "~/shared/ui/UiTextarea.vue";
defineProps<{ people: Person[]; checks: SocialCheck[] }>();
const socialPerson = defineModel<string>("socialPerson", { required: true });
const socialType = defineModel<string>("socialType", { required: true });
const socialResult = defineModel<string>("socialResult", { required: true });
const emit = defineEmits<{ submit: [] }>();
</script>

<template>
  <section class="inner-page">
    <UiTypography class="section-kicker">ВНИМАНИЕ И ЗАБОТА</UiTypography>
    <!-- prettier-ignore -->
    <UiTypography as="h1">Социальная служба<UiTypography class="brand-dot">.</UiTypography></UiTypography>
    <UiTypography block class="lead">
      Отмечайте результаты звонков и посещений подопечных.
    </UiTypography>
    <div class="social-grid">
      <div class="surface">
        <UiTypography as="h2">Новая проверка</UiTypography>
        <form @submit.prevent="emit('submit')">
          <label>
            Подопечный
            <UiSelect v-model="socialPerson" required>
              <option disabled value="">Выберите человека</option>
              <option v-for="person in people" :key="person.id">
                {{ person.name }}
              </option>
            </UiSelect>
          </label>
          <label>
            Способ проверки
            <UiSelect v-model="socialType">
              <option>Звонок</option>
              <option>Посещение</option>
            </UiSelect>
          </label>
          <label>
            Результат
            <UiTextarea
              v-model="socialResult"
              required
              placeholder="Как дела и какая помощь нужна?"
            ></UiTextarea>
          </label>
          <UiButton class="button primary" type="submit">
            Сохранить результат ↗
          </UiButton>
        </form>
      </div>
      <div class="surface">
        <UiTypography as="h2">История проверок</UiTypography>
        <UiTypography v-if="!checks.length" block class="muted">
          Записей пока нет.
        </UiTypography>
        <div v-for="(check, index) in checks" :key="index" class="check">
          <strong>{{ check.person }}</strong>
          <UiTypography>{{ check.type }}</UiTypography>
          <UiTypography block>{{ check.result }}</UiTypography>
        </div>
      </div>
    </div>
  </section>
</template>
