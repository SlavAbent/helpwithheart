<script setup lang="ts">
import type { PropType } from "vue";
import UiButton from "~/shared/ui/UiButton.vue";
import UiIcon from "~/shared/ui/UiIcon.vue";
import UiTypography from "~/shared/ui/UiTypography.vue";
import type { Person } from "../model/types";
defineProps({ person: { type: Object as PropType<Person>, required: true } });
const emit = defineEmits({ open: (_person: Person) => true });
</script>

<template>
  <article class="person-card">
    <div class="card-top">
      <div class="avatar" :class="person.color">
        <UiTypography>{{ person.initials }}</UiTypography>
        <UiIcon>✿</UiIcon>
      </div>
      <UiIcon class="card-arrow">↗</UiIcon>
    </div>
    <div class="card-body">
      <UiTypography block class="location">
        ⌁ {{ person.location }}
      </UiTypography>
      <UiTypography as="h3">{{ person.name }}</UiTypography>
      <UiTypography class="age">{{ person.age }} лет</UiTypography>
      <UiTypography block>{{ person.about }}</UiTypography>
      <div class="tags">
        <UiTypography v-for="need in person.needs.slice(0, 2)" :key="need">
          {{ need }}
        </UiTypography>
        <UiTypography v-if="person.needs.length > 2">
          +{{ person.needs.length - 2 }}
        </UiTypography>
      </div>
      <UiButton class="card-button" @click="emit('open', person)">
        Посмотреть карточку
        <UiIcon>↗</UiIcon>
      </UiButton>
    </div>
  </article>
</template>
