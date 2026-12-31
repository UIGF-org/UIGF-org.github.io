import { hopeTheme } from "vuepress-theme-hope";
import { enNavbar, zhNavbar } from "./navbar/index.js";
import { enSidebar, zhSidebar } from "./sidebar/index.js";
import { apiCollectionRedirects } from "./apiCollectionRedirects.js";

export default hopeTheme({
  hostname: "https://uigf.org",

  author: {
    name: "UIGF-org",
    url: "https://github.com/UIGF-org",
  },

  logo: "/uigf-logo128.png",

  repo: "UIGF-org",

  repoDisplay: true,

  docsRepo: "UIGF-org/UIGF-org.github.io",

  docsDir: "docs",

  pageInfo: ["Author", "Original", "Date", "Category", "Tag", "ReadingTime"],

  locales: {
    "/en/": {
      // navbar
      navbar: enNavbar,

      // sidebar
      sidebar: enSidebar,

      footer: "Uniformed Interchangeable GenshinData Format",

      displayFooter: true,

      metaLocales: {
        editLink: "Edit this page on GitHub",
      },
    },

    /**
     * Chinese locale config
     */
    "/zh/": {
      // navbar
      navbar: zhNavbar,

      // sidebar
      sidebar: zhSidebar,

      footer: "统一可交换原神数据标准",

      displayFooter: true,

      // page meta
      metaLocales: {
        editLink: "在 GitHub 上编辑此页",
      },
    },
  },

  markdown: {
    include: true,
    imgLazyload: true,
    tabs: true,
  },

  plugins: {
    icon: {
      assets: "https://at.alicdn.com/t/c/font_2410206_5vb9zlyghj.css",
      prefix: "iconfont icon-",
    },

    components: {
      components: ["SiteInfo", "Badge"],
    },

    docsearch: {
      appId: "8RHTTFZDBN",
      apiKey: "3ff93fd55e3600cff166ca199d6e05cd",
      indices: ["uigf"],
      locales: {
        "/en/": {
          placeholder: "Search documents",
          translations: {
            button: {
              buttonText: "Search documents",
            },
          },
        },
      },
    },

    redirect: {
      defaultLocale: "/en/",
      defaultBehavior: "defaultLocale",
      autoLocale: true,
      // The API collection is a read-only submodule. Keep its legacy and
      // malformed links reachable until the upstream markdown is corrected.
      config: apiCollectionRedirects,
      localeConfig: {
        "/en/": ["en-US", "en-GB", "en"],
        "/zh/": ["zh-CN", "zh-TW", "zh"],
      },
      switchLocale: "modal",
    },
  },
});
