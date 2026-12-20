<script setup lang="ts">
import { computed, ref } from "vue";
import { mergeProjects, type Project, type Support } from "./homeProjects";

const props = defineProps<{
  zh: boolean;
  gacha: Project[];
  achievements: Project[];
  legacy: Project[];
}>();
const category = ref(0);
const groups = computed(() => [
  {
    name: props.zh ? "全部" : "All",
    items: mergeProjects([...props.gacha, ...props.achievements, ...props.legacy]),
  },
  { name: props.zh ? "抽卡记录" : "Gacha history", items: props.gacha },
  { name: props.zh ? "原神成就" : "Achievements", items: props.achievements },
  { name: props.zh ? "旧版标准" : "Legacy", items: props.legacy },
]);
const visible = computed(() =>
  groups.value[category.value].items.map((project) => ({
    ...project,
    ...summary(project),
  })),
);
const names = computed<Record<string, string>>(() =>
  props.zh
    ? { ys: "原神", sr: "星穹铁道", zzz: "绝区零", qx: "千星奇域" }
    : {
        ys: "Genshin Impact",
        sr: "Honkai: Star Rail",
        zzz: "Zenless Zone Zero",
        qx: "Miliastra Wonderland",
      },
);

function games(ids: string[]) {
  return ids.map((id) => names.value[id] || id).join(props.zh ? "、" : ", ");
}

function summary(project: Project) {
  const versions = [...project.imports, ...project.exports, ...project.unspecified];
  const latest = new Map<string, string>();
  for (const { label } of versions) {
    const [standard] = label.split(" ");
    const previous = latest.get(standard);
    if (!previous || label.localeCompare(previous, "en", { numeric: true }) > 0)
      latest.set(standard, label);
  }
  // Show current standards first. Older formats remain in the expanded details.
  const labels = [...latest.values()].filter(
    (label) =>
      project.legacy ||
      label.startsWith("UIAF") ||
      Number.parseInt(label.replace("UIGF v", ""), 10) >= 4,
  );
  const shown = (item: Support) => labels.includes(item.label);
  const ids = versions.filter(shown).flatMap((v) => v.games);
  const imports = project.imports.some(shown);
  const exports = project.exports.some(shown);
  let direction = "";
  if (imports && exports) direction = props.zh ? "导入和导出" : "Import & export";
  else if (exports) direction = props.zh ? "仅导出" : "Export only";
  else if (imports) direction = props.zh ? "仅导入" : "Import only";
  const status = project.legacy ? (props.zh ? "旧版标准" : "Legacy") : "";
  return {
    labels,
    subtitle: [status, games([...new Set(ids)]), direction].filter(Boolean).join(" · "),
  };
}

function directions(project: Project) {
  const rows = [];
  if (JSON.stringify(project.imports) === JSON.stringify(project.exports)) {
    if (project.imports.length)
      rows.push({ name: props.zh ? "导入和导出" : "Import & export", list: project.imports });
  } else {
    rows.push(
      { name: props.zh ? "导入" : "Import", list: project.imports },
      { name: props.zh ? "导出" : "Export", list: project.exports },
    );
  }
  if (project.unspecified.length)
    rows.push({
      name: props.zh ? "方向未注明" : "Direction unspecified",
      list: project.unspecified,
    });
  return rows;
}

function versionName(label: string) {
  return props.zh ? label.replace(" Unknown", " 版本未知") : label;
}

function checkIcon(el: unknown) {
  if (el instanceof HTMLImageElement && el.complete && !el.naturalWidth) el.hidden = true;
}

function groupVersions(list: Support[]) {
  const result = new Map<string, string[]>();
  for (const { label, games: ids } of list) {
    const key = games(ids);
    if (!result.has(key)) result.set(key, []);
    result.get(key)!.push(label);
  }
  return result;
}
</script>

<template>
  <section id="projects" aria-labelledby="project-title">
    <div class="heading">
      <h2 id="project-title">{{ zh ? "合作项目" : "Partner apps" }}</h2>
      <RouterLink :to="zh ? '/zh/partnership.html' : '/en/partnership.html'">
        {{ zh ? "项目详情页" : "Project directory" }} <span aria-hidden="true">→</span>
      </RouterLink>
    </div>
    <div class="categories" role="group" :aria-label="zh ? '记录类型' : 'Record type'">
      <button
        v-for="(group, i) in groups"
        :key="i"
        type="button"
        :aria-pressed="category === i"
        @click="category = i"
      >
        {{ group.name }} <span>{{ group.items.length }}</span>
      </button>
    </div>
    <div :key="category" class="rows">
      <details v-for="project in visible" :key="project.repo || project.site || project.title">
        <summary>
          <span class="icon" aria-hidden="true"
            >{{ project.title.slice(0, 1) }}
            <img
              v-if="project.icon"
              :ref="checkIcon"
              :src="project.icon"
              alt=""
              loading="lazy"
              @error="($event.target as HTMLImageElement).hidden = true"
            />
          </span>
          <span class="name">{{ project.title }}</span>
          <small>{{ project.subtitle }}</small>
          <span class="version">
            <span v-for="label in project.labels" :key="label">{{ versionName(label) }}</span>
          </span>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M10 4v12" /></svg>
        </summary>
        <div class="more">
          <dl>
            <template v-for="{ name, list } in directions(project)" :key="name">
              <dt>{{ name }}</dt>
              <dd>
                <span v-if="!list.length">{{ zh ? "未列出" : "Not listed" }}</span>
                <div v-for="[game, labels] in groupVersions(list)" :key="game">
                  <b>{{ game }}</b>
                  <span v-for="label in labels" :key="label" class="format">{{
                    versionName(label)
                  }}</span>
                </div>
              </dd>
            </template>
          </dl>
          <a v-if="project.site" :href="project.site" target="_blank" rel="noopener noreferrer">{{
            zh ? "访问项目" : "Visit project"
          }}</a>
          <a v-if="project.repo" :href="project.repo" target="_blank" rel="noopener noreferrer"
            >GitHub</a
          >
        </div>
      </details>
    </div>
  </section>
</template>

<style scoped lang="scss">
#projects {
  margin-top: 2.4rem;
  scroll-margin-top: calc(var(--navbar-height) + 1rem);
  font-size: 0.92rem;
  text-align: left;
  overflow-wrap: anywhere;
}
.heading,
.categories {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.heading {
  justify-content: space-between;
  h2 {
    font-size: 1.5rem;
    margin: 0;
    padding: 0;
    border: 0;
  }
}
button,
summary {
  cursor: pointer;
  color: inherit;
  font: inherit;
}
button {
  padding: 0;
  min-height: 2.75rem;
  background: none;
  border: 0;
  &:hover {
    color: var(--ink);
  }
}
.categories {
  margin-top: 0.8rem;
  gap: 1.8rem;
  border-bottom: 1px solid var(--vp-c-divider);
  button {
    border-bottom: 2px solid transparent;
    color: var(--secondary);
    span {
      margin-left: 0.3em;
      font-size: 0.87em;
    }
    &[aria-pressed="true"] {
      color: var(--ink);
      border-color: currentColor;
      font-weight: 650;
    }
  }
}
details {
  border-bottom: 1px solid var(--vp-c-divider);
  &[open] svg {
    transform: rotate(45deg);
  }
}
summary {
  display: grid;
  grid-template-columns: 2.5rem 1fr auto 1.25rem;
  align-items: center;
  column-gap: 1rem;
  line-height: 1.5;
  .icon,
  .version,
  svg {
    grid-row: 1/3;
  }
  .version {
    grid-column: 3;
    display: grid;
    text-align: right;
  }
  svg {
    grid-column: 4;
  }
  small {
    grid-column: 2;
    font-size: 0.84rem;
    color: var(--secondary);
  }
  list-style: none;
  padding: 0.85rem 0.5rem;
  &::-webkit-details-marker {
    display: none;
  }
  &:hover,
  &:hover svg,
  details[open] & {
    color: var(--ink);
  }
  svg {
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    width: 1.25rem;
    height: 1.25rem;
    flex: none;
    color: var(--secondary);
    transition: transform 0.2s;
  }
}
.icon {
  flex: none;
  display: grid;
  place-items: center;
  position: relative;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.65rem;
  color: var(--ink);
  background: var(--tint);
  overflow: hidden;
  font-weight: 600;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background: var(--vp-c-bg);
    object-fit: contain;
    pointer-events: none;
  }
}
.name {
  font-weight: 600;
  font-size: 1.02rem;
}
.version,
.more {
  font-size: 0.85rem;
  color: var(--secondary);
}
.more {
  padding: 0 2rem 1rem 4rem;
  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.5rem 1.25rem;
    margin: 0 0 0.7rem;
  }
  dt,
  dd {
    margin: 0;
    padding: 0;
    line-height: 1.8;
  }
  dt,
  b {
    font-weight: 550;
    color: var(--vp-c-text);
  }
  b {
    margin-right: 0.6rem;
  }
  .format {
    display: inline-block;
    margin-right: 0.75rem;
  }
  a {
    margin-right: 1.2rem;
  }
}
@media (min-width: 900px) {
  .rows {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: clamp(1.5rem, 3vw, 3rem);
  }
  summary {
    column-gap: 0.75rem;
    padding-inline: 0.25rem;
  }
  .more {
    padding-inline: 3.5rem 0.5rem;
    dl {
      column-gap: 0.8rem;
    }
  }
}
@media (max-width: 600px) {
  #projects {
    margin-top: 1.25rem;
  }
  .categories {
    justify-content: space-between;
    gap: 0.4rem;
    font-size: 0.875rem;
  }
  summary {
    grid-template-columns: 2.25rem 1fr auto 1.1rem;
    column-gap: 0.6rem;
    padding-inline: 0;
    .version {
      grid-row: 1/3;
    }
    small {
      grid-column: 2;
    }
  }
  .icon {
    height: 2.25rem;
    width: 2.25rem;
  }
  .name {
    font-size: 0.94rem;
  }
  summary small,
  .version {
    font-size: 0.77rem;
  }
  .more {
    padding-inline: 0;
    dl {
      grid-template-columns: 1fr;
      gap: 0;
    }
    dt {
      font-weight: 650;
      margin-top: 0.4rem;
    }
  }
}
@media (max-width: 460px) {
  .categories {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    font-size: 0.82rem;
    button span {
      display: block;
      margin-left: 0;
    }
  }
  .categories:lang(en) {
    grid-template-columns: repeat(2, 1fr);
  }
  .categories:lang(en) button span {
    display: inline;
    margin-left: 0.3rem;
  }
  summary {
    .name,
    small {
      grid-column: 2/4;
    }
    .version {
      grid-row: 3;
      grid-column: 2/4;
      display: flex;
      flex-wrap: wrap;
      gap: 0.7rem;
    }
    .icon,
    svg {
      grid-row: 1/4;
    }
  }
}
</style>
