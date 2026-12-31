# UIGF-Org Website

[简体中文] [[English]](./README-EN.md)

这是 UIGF-Org 网站的代码储存库。你可以访问 [https://uigf.org](https://uigf.org) 以查看实时版本

## 本地测试

### 第一次安装

- 安装 [Node.js 24](https://nodejs.org/en/download/) 和 [pnpm](https://pnpm.io/installation)（版本见 `package.json` 的 `packageManager`）。
- 使用 `git clone --recurse-submodules` 克隆仓库。已有本地仓库可在项目根目录运行 `git submodule update --init`，获取米哈游 API 合集。
- 在项目根目录运行 `pnpm install --frozen-lockfile`。

### 本地测试

- 在项目根目录运行 `pnpm docs:dev` 启动本地站点，默认地址为 `http://localhost:8080`。
- 运行 `pnpm docs:build` 构建静态站点，输出目录为 `dist/`。

## 如何添加合作项目

首页和合作项目页自动读取 [`partnerships/`](./partnerships) 下的项目 JSON。每个项目只需一个文件，中英文、多个标准和历史版本都写在一起。

1. 在 `partnerships/` 新建以项目名命名的文件，例如 `SampleApp.json`。复制下方示例或 [TeyvatGuide.json](./partnerships/TeyvatGuide.json)，保留 `$schema`，即可在支持 JSON Schema 的编辑器中获得字段补全和校验提示。
2. 第一项填写唯一且稳定的 `id`，建议与文件名（去掉 `.json`）相同。将图标和可选的预览图放在 `docs/.vuepress/public/partnerships/<id>/`，目录名与 `id` 大小写一致。
3. 按实际支持情况填写 JSON，运行 `pnpm docs:dev` 检查中英文首页和合作项目页。提交 PR 时只需包含项目 JSON 和相关图片。

```json
{
  "id": "SampleApp",
  "$schema": "./schema/project.json",
  "info": {
    "zh": { "name": "示例工具", "desc": "管理原神抽卡记录和成就" },
    "en": { "name": "Sample App", "desc": "Manage Genshin Impact wishes and achievements" }
  },
  "repo": "https://github.com/example/SampleApp",
  "website": "https://example.com",
  "icon": "logo.png",
  "preview": "preview.webp",
  "support": {
    "UIGF": {
      "4.2": { "genshin": "both", "miliastra": "both" },
      "4.1": { "genshin": "import" }
    },
    "UIAF": {
      "1.1": { "genshin": "both" }
    }
  }
}
```

- `info.zh` 和 `info.en` 分别填写项目名称 `name` 与简介 `desc`。仓库 `repo` 和官网 `website` 至少填一个。
- `icon` 和 `preview` 可写图片文件名或完整 HTTPS 地址。官网和预览图可按语言区分，例如 `"preview": { "zh": "zh.webp", "en": "en.webp" }`。
- `support` 按标准、版本、游戏填写。版本号保留小数点，不带 `v`。游戏代码为 `genshin`（原神）、`miliastra`（千星奇域，UIGF 4.2 起）、`sr`（崩坏：星穹铁道）、`zzz`（绝区零）。
- `both` 表示支持导入和导出，`import` 和 `export` 分别表示仅导入、仅导出。不支持的游戏直接省略。历史资料缺失时可用 `unknown` 表示未知版本或方向。
- 页面自动分类。支持 UIGF 4.0 及以上时，旧版 UIGF 和 SRGF 会合并到同一张抽卡卡片中。UIAF 单独展示。可选的 `color` 设置徽章颜色，默认为蓝色。

用 VS Code 打开仓库根目录后，新文件会自动关联[项目 Schema](./partnerships/schema/project.json)。[排序 Schema](./partnerships/schema/order.json) 会检查同一分类内的重复 ID。运行 `pnpm docs:build` 还会检查项目 ID 是否唯一、排序表中的 ID 是否存在。

新项目自动排在相应分类末尾，无需修改 [`order.json`](./partnerships/order.json)。调整展示顺序时，只需在 `gacha`（抽卡）、`achievement`（成就）或 `legacy`（旧版）数组中移动项目 `id`。同一项目可以在多个分类中独立排序。

申请认证前，请确认项目能导入只含必需字段的有效文件，并能导出符合标准的文件。请在 PR 评论中附一份脱敏后的导出 JSON 样例，可用 [UIGF-SchemaVerify](https://schema.uigf.org) 校验。
