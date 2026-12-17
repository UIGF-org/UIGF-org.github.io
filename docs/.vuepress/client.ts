import { defineClientConfig } from "vuepress/client";
import Pcd from "./components/ProjCardDev.vue";
import Pcb from "./components/ProjCardBadge.vue";
import RelativeProjectPanel from "./components/RelativeProjectPanel.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("Pcd", Pcd);
    app.component("Pcb", Pcb);
    app.component("RelativeProjectPanel", RelativeProjectPanel);
  },
});
