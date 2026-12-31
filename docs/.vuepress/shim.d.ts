declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent;
  export default component;
}

interface ImportMeta {
  glob<T>(patterns: string[], options: { eager: true; import: "default" }): Record<string, T>;
}
