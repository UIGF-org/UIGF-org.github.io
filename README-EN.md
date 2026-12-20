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

## How to Add Your Project to Home Page

1. Clone the repository

2. In both `docs/en/` and `docs/zh/` folder, find `partnership-list.md`

3. Add a `Pcd` entry between the matching `#region` and `#endregion` comments. Use `gacha` for UIGF, `achievements` for UIAF and `legacy` for deprecated standards. The homepage shows all projects by default and groups entries with the same repository or website URL.

   For example, an app that imports and exports Genshin Impact records using UIGF v4.2 would use the following entry. Match the version and games to your app. A trailing underscore marks an unsupported game.

   ```html
   <Pcd title="" desc="" icon="" site="" repo="" bg="" import export>
     <template #import>
       <Pcb label="UIGF v4.2" :games="['ys', 'qx_', 'sr_', 'zzz_']" bg="blue"></Pcb>
     </template>
     <template #export>
       <Pcb label="UIGF v4.2" :games="['ys', 'qx_', 'sr_', 'zzz_']" bg="blue"></Pcb>
     </template>
   </Pcd>
   ```

   - Field explanation
     - **`title`**: Name of your project
     - **`desc`**: Introduction of your project
     - **`icon`**: URL of your project logo/icon image
     - **`site`**: Home page URL of your project
     - **`repo`**: Repository URL of your project
     - **`bg`** on `Pcd`: Screenshot or banner image URL of your project
   - You can create a folder with your project name in `docs/.vuepress/public/partnerships`, and upload your project-related image assets. If the asset you create is `docs/.vuepress/public/partnerships/sample-project/logo.png`, then its URL path can be written as `https://uigf.org/partnerships/sample-project/logo.png` or `/partnerships/sample-project/logo.png`

4. Save your change; make your Pull Request to the main breach

   - Please include one sample output Json file of your project in the PR comment area
