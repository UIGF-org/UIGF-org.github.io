import order from "../../../partnerships/order.json" with { type: "json" };

type Language = "zh" | "en";
type Localized = string | Record<Language, string>;
type Game = "genshin" | "miliastra" | "sr" | "zzz";
type Standard = "UIGF" | "UIAF" | "SRGF";
type Direction = "both" | "import" | "export" | "unknown";
type Versions = Record<string, Partial<Record<Game, Direction>>>;
export type Category = "gacha" | "achievement" | "legacy";

interface ProjectData {
  id: string;
  info: Record<Language, { name: string; desc: string }>;
  repo?: string;
  website?: Localized;
  icon: string;
  preview?: Localized;
  color?: string;
  support: Partial<Record<Standard, Versions>>;
}

export interface Support {
  standard: Standard;
  version: string;
  label: string;
  games: Game[];
  allGames: Game[];
  color: string;
}

export interface Project {
  id: string;
  title: string;
  desc: string;
  icon: string;
  bg?: string;
  repo?: string;
  site?: string;
  imports: Support[];
  exports: Support[];
  unspecified: Support[];
  legacy: boolean;
}

const files = import.meta.glob<ProjectData>(
  ["../../../partnerships/*.json", "!../../../partnerships/order.json"],
  { eager: true, import: "default" },
);

const ids = new Set<string>();
for (const [path, { id }] of Object.entries(files)) {
  if (typeof id !== "string" || !/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]*$/u.test(id) || ids.has(id))
    throw new Error(`${path}: missing, invalid or duplicate project id "${id}"`);
  ids.add(id);
}

function sortProjects(category: Category, projects: Project[]) {
  const positions = new Map<string, number>();
  for (const [index, id] of order[category].entries()) {
    if (!ids.has(id) || positions.has(id))
      throw new Error(`order.json: unknown or duplicate id "${id}" in ${category}`);
    positions.set(id, index);
  }
  const rank = (project: Project) => positions.get(project.id) ?? positions.size;
  projects.sort((a, b) => rank(a) - rank(b) || a.id.localeCompare(b.id, "en"));
}

function gamesFor(standard: Standard, version: string): Game[] {
  if (standard === "SRGF") return ["sr"];
  if (standard === "UIAF" || parseInt(version) < 4 || version === "unknown") return ["genshin"];
  return version === "4.0" || version === "4.1"
    ? ["genshin", "sr", "zzz"]
    : ["genshin", "miliastra", "sr", "zzz"];
}

export function compareVersions(a: string, b: string) {
  if (a === "unknown" || b === "unknown") {
    if (a === b) return 0;
    return a === "unknown" ? -1 : 1;
  }
  return a.localeCompare(b, "en", { numeric: true });
}

function addVersions(project: Project, standard: Standard, versions: Versions, color: string) {
  const newestFirst = Object.keys(versions).sort((a, b) => compareVersions(b, a));
  for (const version of newestFirst) {
    const support = versions[version];
    const allGames = gamesFor(standard, version);
    const label = standard + (version === "unknown" ? " Unknown" : " v" + version);
    if (
      !/^(?:\d+\.\d+|unknown)$/.test(version) ||
      !Object.keys(support).length ||
      Object.entries(support).some(
        ([game, direction]) =>
          !allGames.includes(game as Game) ||
          !["both", "import", "export", "unknown"].includes(direction),
      )
    )
      throw new Error(project.id + ".json: invalid support for " + label);

    const lists = {
      import: project.imports,
      export: project.exports,
      unknown: project.unspecified,
    };
    for (const direction of ["import", "export", "unknown"] as const) {
      const games = allGames.filter(
        (game) =>
          support[game] === direction || (direction !== "unknown" && support[game] === "both"),
      );
      if (!games.length) continue;
      lists[direction].push({
        standard,
        version,
        label,
        games,
        allGames,
        color: version === newestFirst[0] ? color : "white",
      });
    }
  }
}

function buildDirectory(lang: Language) {
  const groups: Record<Category, Project[]> = { gacha: [], achievement: [], legacy: [] };
  for (const data of Object.values(files)) {
    const { id } = data;
    const localize = (value?: Localized) => (typeof value === "string" ? value : value?.[lang]);
    const asset = (file: string) =>
      /^(?:https?:\/\/|\/)/.test(file) ? file : "/partnerships/" + id + "/" + file;
    const info = data.info?.[lang];
    const site = localize(data.website);
    const preview = localize(data.preview);
    if (!info?.name || !info.desc || !data.icon || !(data.repo || site) || !data.support)
      throw new Error(id + ".json: missing project details for " + lang);
    for (const link of [data.repo, site]) {
      if (link && !/^https?:\/\//i.test(link))
        throw new Error(id + ".json: invalid project URL for " + lang);
    }

    const { UIGF, UIAF, SRGF } = data.support;
    if (
      !Object.keys(data.support).length ||
      Object.entries(data.support).some(
        ([key, versions]) =>
          !["UIGF", "UIAF", "SRGF"].includes(key) || !Object.keys(versions).length,
      )
    )
      throw new Error(id + ".json: invalid support");

    const current = Object.keys(UIGF ?? {}).some((v) => parseInt(v) >= 4);
    const create = (category: Category): Project => {
      const project: Project = {
        id,
        title: info.name,
        desc: info.desc,
        icon: asset(data.icon),
        bg: preview && asset(preview),
        repo: data.repo,
        site,
        imports: [],
        exports: [],
        unspecified: [],
        legacy: category === "legacy",
      };
      groups[category].push(project);
      return project;
    };
    const color = data.color ?? "blue";
    // Old gacha versions stay on the same card when an app also supports UIGF 4+.
    if (UIGF || SRGF) {
      const project = create(current ? "gacha" : "legacy");
      if (UIGF) addVersions(project, "UIGF", UIGF, color);
      if (SRGF) addVersions(project, "SRGF", SRGF, current ? "white" : color);
    }
    if (UIAF) addVersions(create("achievement"), "UIAF", UIAF, color);
  }

  const all = new Map<string, Project>();
  for (const category of ["gacha", "achievement", "legacy"] as const) {
    const group = groups[category];
    sortProjects(category, group);
    for (const project of group) {
      const previous = all.get(project.id);
      all.set(
        project.id,
        previous
          ? {
              ...previous,
              imports: previous.imports.concat(project.imports),
              exports: previous.exports.concat(project.exports),
              unspecified: previous.unspecified.concat(project.unspecified),
            }
          : project,
      );
    }
  }
  return { ...groups, all: [...all.values()] };
}

const directories = { zh: buildDirectory("zh"), en: buildDirectory("en") };
export function getProjects(lang: Language) {
  return directories[lang];
}
