import { defineClientConfig } from "vuepress/client";
import RelativeProjectPanel from "./components/RelativeProjectPanel.vue";
import UigfHome from "./components/UigfHome.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("RelativeProjectPanel", RelativeProjectPanel);
    app.component("UigfHome", UigfHome);
  },
});
