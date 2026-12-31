<template>
  <div class="proj-card-dev">
    <div class="proj-card-bg">
      <div class="proj-card-extra">
        <i
          class="iconfont icon-github"
          v-if="project.repo"
          @click="openLink(project.repo)"
          :title="project.repo"
        />
        <i
          class="iconfont icon-link"
          v-if="project.site"
          @click="openLink(project.site)"
          :title="project.site"
        />
      </div>
      <img
        v-if="project.bg && !previewFailed"
        :src="project.bg"
        alt=""
        @error="previewFailed = true"
      />
      <div v-else class="proj-card-placeholder" aria-hidden="true">
        <img :src="project.icon" alt="" />
        {{ project.title }}
      </div>
    </div>
    <div class="proj-card-content">
      <div class="proj-card-main">
        <img :src="project.icon" alt="icon" />
        <div class="proj-card-info">
          <div
            class="proj-card-title"
            :title="project.title"
            @click="openLink(project.site || project.repo)"
          >
            {{ project.title }}
          </div>
          <div class="proj-card-desc" :title="project.desc">{{ project.desc }}</div>
        </div>
      </div>
      <template v-for="{ title, versions } in rows" :key="title">
        <div v-if="versions.length" class="proj-card-badge-box">
          <div v-if="title" class="proj-card-badge-title">{{ title }}</div>
          <div class="proj-card-badges">
            <ProjCardBadge v-for="version in versions" :key="version.label" :version="version" />
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { computed, ref, watch } from "vue";
import { usePageLang } from "vuepress/client";
import ProjCardBadge from "./ProjCardBadge.vue";
import type { Project } from "./projects";

const { project } = defineProps<{ project: Project }>();
const previewFailed = ref(false);
watch(
  () => project.bg,
  () => {
    previewFailed.value = false;
  },
);
const lang = usePageLang();
const rows = computed(() => [
  { title: lang.value === "zh-CN" ? "导入支持：" : "Supported Import:", versions: project.imports },
  { title: lang.value === "zh-CN" ? "导出支持：" : "Supported Export:", versions: project.exports },
  { title: "", versions: project.unspecified },
]);

function openLink(url?: string) {
  if (url) window.open(url, "_blank", "noopener,noreferrer");
}
</script>
<style lang="css" scoped>
.proj-card-dev {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 0 8px #d9d9d9;
  display: flex;
  flex-direction: column;
  background: #fff;
  margin-bottom: 1.2em;
}

[data-theme="dark"] .proj-card-dev {
  background: #333;
  box-shadow: 0 0 8px rgba(255, 223, 0, 0.48);
}

.proj-card-bg {
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 1;
  overflow: hidden;

  > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s linear;
  }

  > img:hover {
    cursor: pointer;
    transform: scale(1.1);
    transition: transform 0.3s linear;
  }
}

.proj-card-placeholder {
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
  gap: 0.6em;
  background: var(--vp-c-bg-alt);
  font-size: 1.5em;
  font-weight: bold;
  overflow-wrap: anywhere;

  img {
    width: 2.5em;
    height: 2.5em;
    object-fit: contain;
  }
}

.proj-card-extra {
  position: absolute;
  bottom: 0;
  right: 0;
  display: flex;
  padding: 5px;
  column-gap: 5px;
  z-index: 1;

  i {
    background: white;
    padding: 5px;
    border-radius: 50%;
    cursor: pointer;
    color: black;
    box-shadow: 0 0 5px #000000;
  }

  i:hover {
    color: var(--vp-c-accent);
  }
}

.proj-card-content {
  padding: 1em;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  row-gap: 1em;
}

.proj-card-main {
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  column-gap: 12px;

  img {
    width: 4em;
    height: 4em;
    flex-shrink: 0;
    object-fit: contain;
    border-radius: 8px;
    cursor: initial !important;
    pointer-events: none;
  }
}

.proj-card-info {
  min-width: 0;
  overflow-wrap: anywhere;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 0.5em;
}

.proj-card-title {
  font-size: 1.5em;
  font-weight: bold;
  cursor: pointer;
}

.proj-card-badge-box {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 0.5em;
}

.proj-card-badge-title {
  font-size: 1.2em;
  font-weight: bold;
}

.proj-card-badges {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
