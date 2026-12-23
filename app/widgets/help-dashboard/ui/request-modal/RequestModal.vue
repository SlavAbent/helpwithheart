<script setup lang="ts">
import { services, type Person } from "~/entities/help";
import type { DashboardTab, RequestStage } from "../../model/types";
import UiTypography from "~/shared/ui/UiTypography.vue";
import UiButton from "~/shared/ui/UiButton.vue";
import UiModal from "~/shared/ui/UiModal.vue";
import UiInput from "~/shared/ui/UiInput.vue";
import UiSelect from "~/shared/ui/UiSelect.vue";

defineProps<{ today: string }>();
const selected = defineModel<Person | null>("selected", { required: true });
const service = defineModel<string>("service", { required: true });
const date = defineModel<string>("date", { required: true });
const time = defineModel<string>("time", { required: true });
const kind = defineModel<string>("kind", { required: true });
const stage = defineModel<RequestStage>("stage", { required: true });
const tab = defineModel<DashboardTab>("tab", { required: true });
const emit = defineEmits<{ submit: [] }>();
</script>

<template>
  <UiModal
    v-if="selected"
    :aria-label="`Карточка: ${selected.name}`"
    @close="selected = null"
  >
    <UiButton class="close" aria-label="Закрыть" @click="selected = null">
      ×
    </UiButton>
    <template v-if="stage === 'card'">
      <UiTypography class="section-kicker">КАРТОЧКА ПОДОПЕЧНОГО</UiTypography>
      <div class="modal-person">
        <div class="avatar small" :class="selected.color">
          <UiTypography>{{ selected.initials }}</UiTypography>
        </div>
        <div>
          <UiTypography as="h2">{{ selected.name }}</UiTypography>
          <UiTypography block>
            {{ selected.age }} лет · {{ selected.location }}
          </UiTypography>
        </div>
      </div>
      <UiTypography block>{{ selected.about }}</UiTypography>
      <UiTypography as="h3">Чем вы можете помочь?</UiTypography>
      <div class="service-grid">
        <UiButton
          v-for="item in services"
          :key="item.label"
          :class="{ chosen: service === item.label }"
          @click="service = item.label"
        >
          <UiTypography>{{ item.icon }}</UiTypography>
          {{ item.label }}
        </UiButton>
      </div>
      <div class="notice">
        <strong>Разрешение социальной службы</strong>
        <UiTypography v-if="selected.permission === 'approved'" block>
          В демонстрационном сценарии взаимодействие разрешено. Можно выбрать
          дату и время.
        </UiTypography>
        <UiTypography v-else-if="selected.permission === 'denied'" block>
          В демонстрационном сценарии взаимодействие не разрешено. Выберите
          другого человека.
        </UiTypography>
        <UiTypography v-else block>
          В демонстрационном сценарии решение ещё не получено. Выберите другого
          человека.
        </UiTypography>
      </div>
      <UiButton
        v-if="selected.permission === 'approved'"
        class="button primary wide"
        :disabled="!service"
        @click="stage = 'schedule'"
      >
        Выбрать дату и время ↗
      </UiButton>
      <UiButton v-else class="button primary wide" @click="selected = null">
        Выбрать другого человека ↗
      </UiButton>
      <div class="medical">
        <strong>Нужна медицинская помощь?</strong>
        <UiTypography block>
          В экстренной ситуации позвоните
          <a href="tel:112">112</a>
          или
          <a href="tel:103">103</a>
          . Для вызова врача обратитесь в свою поликлинику. Сервис не отправляет
          вызовы.
        </UiTypography>
      </div>
    </template>
    <template v-else-if="stage === 'schedule'">
      <UiButton class="back" @click="stage = 'card'">
        ← Назад к карточке
      </UiButton>
      <UiTypography class="section-kicker">ДОГОВОРИМСЯ О ВСТРЕЧЕ</UiTypography>
      <UiTypography as="h2">Выберите дату и время</UiTypography>
      <UiTypography block>{{ selected.name }} · {{ service }}</UiTypography>
      <form @submit.prevent="emit('submit')">
        <label>
          Вид помощи
          <UiSelect v-model="kind">
            <option v-if="selected.kind !== 'paid'">Волонтёрская помощь</option>
            <option v-if="selected.kind !== 'volunteer'">Платная помощь</option>
          </UiSelect>
        </label>
        <label>
          Дата
          <UiInput v-model="date" type="date" :min="today" required />
        </label>
        <label>
          Время
          <UiInput v-model="time" type="time" required />
        </label>
        <UiButton class="button primary wide" type="submit">
          Создать заявку ↗
        </UiButton>
      </form>
      <UiTypography block class="fine">
        Это демонстрация: заявка не отправляется, время не согласуется с
        получателем.
      </UiTypography>
    </template>
    <template v-else>
      <UiTypography block class="success-icon">✓</UiTypography>
      <UiTypography as="h2">Заявка создана</UiTypography>
      <UiTypography block>
        Демонстрационная заявка добавлена в раздел «Мои заявки».
      </UiTypography>
      <UiButton
        class="button primary wide"
        @click="
          selected = null;
          tab = 'requests';
        "
      >
        Посмотреть мои заявки ↗
      </UiButton>
    </template>
  </UiModal>
</template>
