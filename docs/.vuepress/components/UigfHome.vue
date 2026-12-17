<script setup lang="ts">
import { computed } from "vue";
import { usePageLang } from "vuepress/client";
import HomeProjects from "./HomeProjects.vue";
import { readProjects } from "./homeProjects";

const lang = usePageLang();
const zh = computed(() => lang.value === "zh-CN");
const base = computed(() => (zh.value ? "/zh/" : "/en/"));
</script>

<template>
  <div class="uigf-home">
    <div class="intro">
      <div>
        <h1 v-if="zh">换个工具，<br /><span>记录也能带走。</span></h1>
        <h1 v-else>Switch apps.<br /><span>Keep your records.</span></h1>
        <p>
          {{
            zh
              ? "UIGF-org 制定开放的数据标准，让你在不同工具间迁移抽卡记录和成就。"
              : "UIGF-org develops open standards so you can move your gacha history and achievements between apps."
          }}
        </p>
        <div class="actions">
          <a class="primary" href="#projects"
            >{{ zh ? "查找兼容工具" : "Find apps" }}
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v14m-6-6 6 6 6-6" /></svg>
          </a>
          <RouterLink :to="base + 'standards/'">{{ zh ? "标准文档" : "Standards" }}</RouterLink>
          <RouterLink :to="base + 'api.html'">API</RouterLink>
        </div>
      </div>
      <img class="art" src="/exchange.svg" width="360" height="240" alt="" />
    </div>
    <div class="resources">
      <RouterLink class="standard" :to="base + 'standards/uigf.html'">
        <strong>UIGF <small>v4.2</small></strong>
        <span>{{ zh ? "抽卡记录" : "Gacha history" }}</span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14m-6-6 6 6-6 6" /></svg>
      </RouterLink>
      <RouterLink class="standard" :to="base + 'standards/uiaf.html'">
        <strong>UIAF <small>v1.1</small></strong>
        <span>{{ zh ? "原神成就" : "Genshin achievements" }}</span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h14m-6-6 6 6-6 6" /></svg>
      </RouterLink>
      <div class="tools">
        <a href="https://schema.uigf.org/" target="_blank" rel="noopener noreferrer">
          {{ zh ? "格式校验" : "Validate a file" }}
        </a>
        <a href="https://upgrader.uigf.org/" target="_blank" rel="noopener noreferrer">
          {{ zh ? "版本升级" : "Upgrade a file" }}
        </a>
      </div>
    </div>
    <HomeProjects
      :zh="zh"
      :gacha="readProjects($slots.gacha)"
      :achievements="readProjects($slots.achievements)"
      :legacy="readProjects($slots.legacy, true)"
    />
    <div class="hosting">
      <a href="https://www.netlify.com/" target="_blank" rel="noopener noreferrer">
        {{ zh ? "由 Netlify 提供托管服务" : "Hosted by Netlify" }}
      </a>
    </div>
  </div>
</template>

<style scoped lang="scss">
.uigf-home {
  --secondary: color-mix(in srgb, var(--vp-c-text) 74%, var(--vp-c-bg));
  --tint: color-mix(in srgb, var(--vp-c-accent) 6%, var(--vp-c-bg));
  --ink: color-mix(in srgb, var(--vp-c-accent) 85%, var(--vp-c-text));
  max-width: 66rem;
  margin: 0 auto;
  text-align: left;

  :deep(a) {
    color: var(--ink);
    text-decoration: none;
    font-weight: 550;
    background-image: none;
    &:hover {
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }
  }
  :deep(:is(a, button, summary):focus-visible) {
    outline: 2px solid var(--ink);
    outline-offset: 3px;
  }
  svg {
    width: 1.1em;
    height: 1.1em;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
}
.intro {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 3%;
  align-items: center;
  padding: 1.5rem 0 2.5rem;

  h1 {
    padding: 0;
    margin: 0;
    font: 750 clamp(2.25rem, 4.2vw, 3.5rem)/1.17 var(--vp-font-heading);
    letter-spacing: -0.04em;
    color: var(--vp-c-text);
    span {
      color: var(--ink);
    }
  }
  p {
    margin: 1rem 0 1.4rem;
    max-width: 28em;
    color: var(--secondary);
    text-align: left;
    line-height: 1.75;
    text-wrap: balance;
  }
  .art {
    width: 100%;
    max-width: 26rem;
    height: auto;
    justify-self: center;
    pointer-events: none;
  }
}
.actions,
.tools,
.standard,
.primary {
  display: flex;
  align-items: center;
}
.actions {
  flex-wrap: wrap;
  gap: 0.5rem 1.4rem;
  font-size: 0.95rem;
  a {
    padding-block: 0.7rem;
  }
  .primary {
    gap: 0.85rem;
    padding-inline: 1.15rem;
    background: #0965c8;
    color: white;
    border-radius: 0.65rem;
    transition: background-color 0.18s;
    &:hover {
      background: #0853a4;
      text-decoration: none;
    }
  }
}
.resources {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 1rem;
  align-items: stretch;
}
.standard {
  gap: 0.8rem;
  padding: 1rem 1.25rem;
  background: var(--tint);
  border-radius: 0.8rem;
  transition: background-color 0.18s;
  strong {
    font-size: 1.2rem;
    white-space: nowrap;
  }
  small {
    color: var(--secondary);
    font-size: 0.8rem;
    font-weight: 500;
  }
  span {
    font-size: 0.9rem;
    color: var(--vp-c-text);
  }
  svg {
    margin-left: auto;
    flex: none;
  }
  &:hover {
    background-color: color-mix(in srgb, var(--ink) 11%, var(--vp-c-bg));
  }
}
.tools {
  gap: 1.4rem;
  padding-inline: 1rem;
  font-size: 0.9rem;
  a {
    padding-block: 0.6rem;
  }
}
.hosting {
  text-align: center;
  margin-top: 2rem;
  font-size: 0.8rem;
  a {
    color: var(--secondary);
    font-weight: 400;
  }
}
@media (max-width: 990px) {
  .resources {
    grid-template-columns: 1fr 1fr;
    gap: 0.6rem;
  }
  .tools {
    grid-column: 1/-1;
    justify-content: center;
  }
  .standard {
    padding: 0.8rem;
  }
}
@media (max-width: 740px) {
  .intro {
    grid-template-columns: 1fr;
    padding: 1.25rem 0 1.7rem;
  }
  .intro h1 {
    font-size: clamp(1.85rem, 9vw, 2.5rem);
  }
  .intro .art {
    display: none;
  }
  .actions {
    gap: 0.25rem 1rem;
    font-size: 0.875rem;
  }
  .actions .primary {
    padding-inline: 0.9rem;
    gap: 0.5rem;
  }
}
@media (max-width: 620px) {
  .standard {
    display: grid;
    grid-template-columns: 1fr auto;
    align-content: start;
    gap: 0.25rem;
    span {
      grid-column: 1/-1;
    }
    svg {
      grid-column: 2;
      grid-row: 1;
    }
    strong {
      font-size: 1rem;
    }
  }
  .resources {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 360px) {
  .standard svg {
    display: none;
  }
  .actions {
    gap: 0.65rem;
  }
  .tools {
    padding: 0;
    gap: 0.85rem;
    font-size: 0.825rem;
  }
}
</style>
