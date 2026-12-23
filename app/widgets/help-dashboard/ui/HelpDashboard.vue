<script setup lang="ts">
import DashboardFooter from "./footer/DashboardFooter.vue";
import DashboardHeader from "./header/DashboardHeader.vue";
import { useHelpDashboard } from "../model/useHelpDashboard";
import HeroSection from "./hero-section/HeroSection.vue";
import HowSection from "./how-section/HowSection.vue";
import PeopleSection from "./people-section/PeopleSection.vue";
import CharityBanner from "./charity-banner/CharityBanner.vue";
import RequestsSection from "./requests-section/RequestsSection.vue";
import SocialSection from "./social-section/SocialSection.vue";
import CharitySection from "./charity-section/CharitySection.vue";
import RequestModal from "./request-modal/RequestModal.vue";

const {
  theme,
  store,
  tab,
  search,
  filter,
  selected,
  service,
  date,
  time,
  kind,
  stage,
  socialPerson,
  socialType,
  socialResult,
  people,
  today,
  openPerson,
  submitRequest,
  addCheck,
} = useHelpDashboard();
</script>

<template>
  <div class="app-shell" :class="{ 'theme-dark': theme === 'dark' }">
    <main id="home">
      <DashboardHeader v-model="tab" />
      <template v-if="tab === 'people'">
        <HeroSection />
        <HowSection />
        <PeopleSection
          v-model:search="search"
          v-model:filter="filter"
          :people="people"
          @open="openPerson"
        />
        <CharityBanner @open-charity="tab = 'charity'" />
      </template>
      <RequestsSection
        v-else-if="tab === 'requests'"
        :requests="store.requests"
        @find-people="tab = 'people'"
      />
      <SocialSection
        v-else-if="tab === 'social'"
        v-model:social-person="socialPerson"
        v-model:social-type="socialType"
        v-model:social-result="socialResult"
        :people="store.people"
        :checks="store.checks"
        @submit="addCheck"
      />
      <CharitySection v-else @find-people="tab = 'people'" />
    </main>
    <DashboardFooter v-model="tab" />
    <RequestModal
      v-model:selected="selected"
      v-model:service="service"
      v-model:date="date"
      v-model:time="time"
      v-model:kind="kind"
      v-model:stage="stage"
      v-model:tab="tab"
      :today="today"
      @submit="submitRequest"
    />
  </div>
</template>
