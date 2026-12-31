# UIGF-Org Website

[[简体中文]](./README.md) [English]

This is the repository of UIGF-org website. You can always view its live version at [https://uigf.org](https://uigf.org)

## How to Test Locally


### First Time Installation

- Install [Node.js 24](https://nodejs.org/en/download/) and [pnpm](https://pnpm.io/installation). Use the pnpm version specified in the `packageManager` field of `package.json`.
- Clone the repository with `git clone --recurse-submodules`. For an existing checkout, run `git submodule update --init` from the project root to fetch the miHoYo API collection.
- Run `pnpm install --frozen-lockfile` from the project root.

### Local Test

- Run `pnpm docs:dev` from the project root. The default address is `http://localhost:8080`.
- Run `pnpm docs:build` to build the static site in `dist/`.

## How to Add a Partner App

The homepage and project directory automatically load app data from [`partnerships/`](./partnerships). Keep both languages, all standards and all supported versions in one file per app.

1. Create a file named after your app, such as `partnerships/SampleApp.json`. Copy the example below or [TeyvatGuide.json](./partnerships/TeyvatGuide.json). Keep `$schema` for completions and validation in editors that support JSON Schema.
2. Start the file with a unique, stable `id`. The filename without `.json` is a good default. Put the icon and optional preview in `docs/.vuepress/public/partnerships/<id>/`, matching the capitalization of the `id`.
3. Fill in the JSON and run `pnpm docs:dev` to check both languages on the homepage and in the project directory. Include only your JSON and images in the PR.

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

- Provide a `name` and `desc` under both `info.zh` and `info.en`. Include at least one of `repo` and `website`.
- Use filenames or full HTTPS URLs for `icon` and `preview`. You can localize `website` and `preview`, for example `"preview": { "zh": "zh.webp", "en": "en.webp" }`.
- Group `support` by standard, version and game. Keep the decimal point and omit the `v` prefix. Game codes are `genshin` (Genshin Impact), `miliastra` (Miliastra Wonderland, from UIGF 4.2), `sr` (Honkai: Star Rail) and `zzz` (Zenless Zone Zero).
- Use `both` for import and export, `import` for import only and `export` for export only. Omit unsupported games. Use `unknown` only for missing versions or directions in historical records.
- The site assigns categories automatically. For apps supporting UIGF 4.0 or later, older UIGF and SRGF versions appear on the same gacha card. UIAF gets a separate card. The optional `color` sets the badge color and defaults to blue.

When you open the repository root in VS Code, new files automatically use the [project schema](./partnerships/schema/project.json). The [order schema](./partnerships/schema/order.json) flags duplicate IDs within each category. Run `pnpm docs:build` to also check that project IDs are unique across files and every ID in the order file exists.

New apps appear at the end of their categories without changes to [`order.json`](./partnerships/order.json). To reorder apps, move their IDs within the `gacha`, `achievement` or `legacy` array. Each category has its own order.

Before requesting certification, verify that your app can import valid files containing only required fields and export valid files. Attach a redacted sample export to your PR comment. You can check it with [UIGF-SchemaVerify](https://schema.uigf.org).
