import { defineClientConfig } from "vuepress/client";
import Pcd from "./components/ProjCardDev.vue";
import Pcb from "./components/ProjCardBadge.vue";
import RelativeProjectPanel from "./components/RelativeProjectPanel.vue";
import UigfHome from "./components/UigfHome.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("Pcd", Pcd);
    app.component("Pcb", Pcb);
    app.component("RelativeProjectPanel", RelativeProjectPanel);
    app.component("UigfHome", UigfHome);
  },
});
