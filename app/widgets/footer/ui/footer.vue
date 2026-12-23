<script setup lang="ts">
import UiIcon from "~/shared/ui/UiIcon.vue";
import UiTypography from "~/shared/ui/UiTypography.vue";
import type { DashboardTab } from "~/widgets/help-dashboard/ui/types";

const tab = defineModel<DashboardTab>({ required: true });
</script>

<template>
    <footer>
        <div>
        <a href="#home" class="brand" @click.prevent="tab = 'people'"
            ><UiIcon class="brand-icon">✳</UiIcon
            ><UiTypography
            >рядом<UiTypography class="brand-dot">.</UiTypography></UiTypography
            ></a
        >
        <UiTypography block>Забота начинается с простого.</UiTypography>
        </div>
        <UiTypography>Сделано с заботой ♡</UiTypography>
    </footer>
</template>
