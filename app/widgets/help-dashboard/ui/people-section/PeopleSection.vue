<script setup lang="ts">
import { PersonCard, type HelpFilter, type Person } from "~/entities/help";
import UiTypography from "~/shared/ui/UiTypography.vue";
import UiButton from "~/shared/ui/UiButton.vue";
import UiInput from "~/shared/ui/UiInput.vue";

defineProps<{ people: Person[] }>();
const search = defineModel<string>("search", { required: true });
const filter = defineModel<HelpFilter>("filter", { required: true });
const filters: HelpFilter[] = ["Все", "Волонтёрство", "Платная помощь"];
const emit = defineEmits<{ open: [person: Person] }>();
</script>

<template>
  <section id="people" class="people-section">
    <div class="section-heading">
      <div>
        <UiTypography class="section-kicker">ЛЮДИ РЯДОМ С ВАМИ</UiTypography>
        <UiTypography as="h2">Поддержка начинается с вас</UiTypography>
        <UiTypography block>
          Здесь можно познакомиться с историями и выбрать, чем помочь.
        </UiTypography>
      </div>
      <UiTypography class="people-total">
        {{ people.length }} анкет
        <UiTypography>↗</UiTypography>
      </UiTypography>
    </div>
    <div class="filters">
      <label class="search">
        <UiTypography>⌕</UiTypography>
        <UiInput
          v-model="search"
          placeholder="Поиск по имени, району или помощи"
          aria-label="Поиск по имени, району или помощи"
        />
      </label>
      <div class="filter-buttons" aria-label="Вид помощи">
        <UiButton
          v-for="item in filters"
          :key="item"
          :class="{ selected: filter === item }"
          @click="filter = item"
        >
          {{ item }}
        </UiButton>
      </div>
    </div>
    <div class="cards">
      <PersonCard
        v-for="person in people"
        :key="person.id"
        :person="person"
        @open="emit('open', $event)"
      />
    </div>
    <UiTypography v-if="!people.length" block class="empty">
      Никого не нашли. Попробуйте изменить поиск или фильтр.
    </UiTypography>
  </section>
</template>
