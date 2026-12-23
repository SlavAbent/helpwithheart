<script setup lang="ts">
import { useHelpStore } from "~/entities/help";
import { useTheme } from "~/features/theme";
import UiButton from "~/shared/ui/UiButton.vue";
import UiIcon from "~/shared/ui/UiIcon.vue";
import UiTypography from "~/shared/ui/UiTypography.vue";
import type { DashboardTab } from "../../model/types";

const tab = defineModel<DashboardTab>({ required: true });
const store = useHelpStore();
const { theme, toggleTheme } = useTheme();
</script>

<template>
  <header class="header">
    <div class="site-topline">
      <div>
        <span>ДЕМОПРОЕКТ · ЗАБОТА И ПОДДЕРЖКА</span>
        <span>ВМЕСТЕ МЫ БЛИЖЕ</span>
      </div>
    </div>
    <div class="header-inner">
      <a href="#home" class="brand" @click.prevent="tab = 'people'">
        <UiIcon class="brand-icon">✳</UiIcon>
        <!-- prettier-ignore -->
        <UiTypography>рядом<UiTypography class="brand-dot">.</UiTypography></UiTypography>
        <span class="brand-caption">
          ПОМОЩЬ СТАРШЕМУ
          <br />
          ПОКОЛЕНИЮ
        </span>
      </a>
      <nav aria-label="Главная навигация">
        <UiButton :class="{ active: tab === 'people' }" @click="tab = 'people'">
          Найти подопечного
        </UiButton>

        <UiButton
          :class="{ active: tab === 'requests' }"
          @click="tab = 'requests'"
        >
          Мои заявки
          <UiTypography v-if="store.requests.length" class="count">
            {{ store.requests.length }}
          </UiTypography>
        </UiButton>
        <UiButton :class="{ active: tab === 'social' }" @click="tab = 'social'">
          Соцслужба
        </UiButton>
        <UiButton
          :class="{ active: tab === 'charity' }"
          @click="tab = 'charity'"
        >
          Благотворительность
        </UiButton>
      </nav>
      <UiButton
        class="theme-toggle"
        :aria-label="
          theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'
        "
        @click="toggleTheme"
      >
        {{ theme === "dark" ? "☀" : "☾" }}
      </UiButton>
      <a class="header-cta" href="#people" @click="tab = 'people'">
        Помочь рядом
        <UiTypography>↗</UiTypography>
      </a>
    </div>
  </header>
</template>
