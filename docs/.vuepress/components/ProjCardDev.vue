<template>
  <div class="proj-card-dev">
    <div class="proj-card-bg">
      <div class="proj-card-extra">
        <i class="iconfont icon-github" v-if="props.repo" @click="toRepo" :title="props.repo" />
        <i class="iconfont icon-link" v-if="props.site" @click="toSite" :title="props.site" />
      </div>
      <img v-if="props.bg && !previewFailed" :src="props.bg" alt="" @error="previewFailed = true" />
      <div v-else class="proj-card-placeholder" aria-hidden="true">
        <img :src="props.icon" alt="" />
        {{ props.title }}
      </div>
    </div>
    <div class="proj-card-content">
      <div class="proj-card-main">
        <img :src="props.icon" alt="icon" />
        <div class="proj-card-info">
          <div class="proj-card-title" :title="props.title" @click="toProj()">
            {{ props.title }}
          </div>
          <div class="proj-card-desc" :title="props.desc">{{ props.desc }}</div>
        </div>
      </div>
      <div v-if="props.import" class="proj-card-badge-box">
        <div class="proj-card-badge-title">{{ getImportTitle() }}</div>
        <div class="proj-card-badges">
          <slot name="import"></slot>
        </div>
      </div>
      <div v-if="props.export" class="proj-card-badge-box">
        <div class="proj-card-badge-title">{{ getExportTitle() }}</div>
        <div class="proj-card-badges">
          <slot name="export"></slot>
        </div>
      </div>
      <div class="proj-card-badges" v-if="!props.export && !props.import">
        <slot></slot>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";
import { usePageLang } from "vuepress/client";

interface ProjCardDevProps {
  bg?: string;
  icon: string;
  title: string;
  desc: string;
  repo?: string;
  site?: string;
  import?: true;
  export?: true;
}

const props = defineProps<ProjCardDevProps>();
const previewFailed = ref(false);
const lang = usePageLang();

function getImportTitle() {
  return lang.value === "zh-CN" ? "导入支持：" : "Supported Import:";
}

function getExportTitle() {
  return lang.value === "zh-CN" ? "导出支持：" : "Supported Export:";
}

function toRepo() {
  window.open(props.repo, "_blank");
}

function toSite() {
  window.open(props.site, "_blank");
}

function toProj() {
  window.open(props.site || props.repo, "_blank");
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
