import { defineClientConfig } from "vuepress/client";
import { apiCollectionRedirects } from "./apiCollectionRedirects.js";
import RelativeProjectPanel from "./components/RelativeProjectPanel.vue";
import UigfHome from "./components/UigfHome.vue";

export default defineClientConfig({
  enhance({ app, router }) {
    app.component("RelativeProjectPanel", RelativeProjectPanel);
    app.component("UigfHome", UigfHome);

    // Static redirect files do not participate in client-side router navigation.
    router.beforeEach((to) => {
      const target = apiCollectionRedirects[to.path as keyof typeof apiCollectionRedirects];
      if (!target) return;

      return {
        path: target,
        query: to.query,
        hash: to.hash,
      };
    });
  },
});
