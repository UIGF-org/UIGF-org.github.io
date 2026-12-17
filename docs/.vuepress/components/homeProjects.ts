import type { Slot, Slots } from "vue";

export interface Support {
  label: string;
  games: string[];
}

export interface Project {
  title: string;
  icon: string;
  repo?: string;
  site?: string;
  imports: Support[];
  exports: Support[];
  unspecified: Support[];
  legacy: boolean;
}

// Read the same Pcd / Pcb slots as the full directory during render, without
// mounting all the project screenshots and compatibility badges on the homepage.
function support(slot?: Slot): Support[] {
  return (slot?.() ?? []).flatMap(({ props }) =>
    props?.label && Array.isArray(props.games)
      ? [{ label: props.label, games: props.games.filter((id: string) => !id.endsWith("_")) }]
      : [],
  );
}

export function readProjects(slot?: Slot, legacy = false): Project[] {
  return (slot?.() ?? []).flatMap((node) => {
    if (!node.props?.title) return [];
    const { title, icon, repo, site } = node.props;
    const badges = node.children as Slots | null;
    return [
      {
        title,
        icon,
        repo,
        site,
        imports: "import" in node.props ? support(badges?.import) : [],
        exports: "export" in node.props ? support(badges?.export) : [],
        // Some legacy cards list versions without declaring either direction.
        unspecified:
          "import" in node.props || "export" in node.props
            ? []
            : [...support(badges?.default), ...support(badges?.import), ...support(badges?.export)],
        legacy,
      },
    ];
  });
}

export function mergeProjects(entries: Project[]): Project[] {
  const projects = new Map<string, Project>();
  for (const entry of entries) {
    const key = entry.repo || entry.site || entry.title;
    const previous = projects.get(key);
    if (!previous) {
      projects.set(key, entry);
      continue;
    }
    projects.set(key, {
      ...previous,
      legacy: previous.legacy && entry.legacy,
      imports: previous.imports.concat(entry.imports),
      exports: previous.exports.concat(entry.exports),
      unspecified: previous.unspecified.concat(entry.unspecified),
    });
  }
  return [...projects.values()];
}
