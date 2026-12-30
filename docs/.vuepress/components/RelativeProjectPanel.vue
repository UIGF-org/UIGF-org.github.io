<script setup lang="ts">
import { computed } from "vue";
import { usePageLang } from "vuepress/client";
import ProjCardDev from "./ProjCardDev.vue";
import { getProjects, type Category } from "./projects";

const props = defineProps<{ category: Category }>();
const lang = usePageLang();
const projects = computed(() => getProjects(lang.value === "zh-CN" ? "zh" : "en")[props.category]);
</script>

<template>
  <div class="relative-project-panel">
    <ProjCardDev v-for="project in projects" :key="project.id" :project="project" />
  </div>
</template>

<style scoped lang="scss">
.relative-project-panel {
  columns: 16rem 2;
  gap: 1.2em;
  @media (max-width: 768px) {
    column-count: 1;
  }
}
</style>
