# dsh-reader-obsidian-vaults

把「笔记阅读器」和「Obsidian 库切换 / 文件夹浏览」合并为一个可独立安装的 DeepSeek Harness（DSH）插件。

## 功能

- 在阅读器侧栏切换当前 Obsidian 库，并直接浏览库内文件夹与笔记。
- 在插件管理器中配置 Obsidian 库路径、桌面 CLI 工具、工作区限制和排除目录。
- 保留上游 `dsh-document-reader` 的阅读、编辑、翻译和工具能力，以及 `dsh-obsidian` 的搜索/读写工具。
- 独立 bundle：自带修改后的阅读器客户端与宿主入口，不依赖手工改 profile 里的原插件文件。

## 环境要求

- 已在 DSH `0.4.0-rc.1`（macOS）实测。
- Node.js `>=22.12.0`。
- 运行依赖：`dsh-document-reader@2.5.0`、`dsh-obsidian@1.0.0`。通过 tgz 或 npm 包安装时，DSH 的插件管理器会自动安装这些依赖。

## 安装

推荐使用打包好的 `.tgz` 文件：

1. 打开 DSH 的「插件」页面。
2. 点击「添加插件」，选择安装本地 bundle / 插件包。
3. 选择 `dsh-reader-obsidian-vaults-<版本>.tgz`。
4. 安装完成后按提示刷新/重载界面。

也可以发布到 npm 后，在插件管理器中直接填写包名 `dsh-reader-obsidian-vaults` 安装。

> 不要直接把源码目录作为安装目标：DSH 会用 pnpm 以链接方式引用本地目录，不会为该目录单独安装运行依赖，可能报 `Cannot find package 'dsh-document-reader'`。如果必须从源码目录安装，请先在包目录执行 `npm install`（或 `pnpm install`），再安装该目录。

## 与原有插件的关系

本包的 `cordis.patch.yml` 会禁用原来的 `dsh-doc-reader` 与 `obsidian` 插件行，改由本包的 `reader-obsidian-vaults` 行统一接管，避免出现重复的阅读器界面和重复的 Obsidian 工具。

原插件可以继续保留在 profile 中，但不要让原插件行与本插件行同时启用。禁用或卸载本插件后，本包的 patch 不再生效，原插件行会按自身配置恢复。

## 配置迁移

首次加载时，本插件会读取原 `obsidian` 插件行的配置作为默认值；如果原配置不存在，则使用空路径并自动探测 Obsidian 库。之后在插件管理器中保存的设置会写入本插件行。

## 开发与打包

```bash
# 在插件包目录执行
npm pack --cache /tmp/dsh-npm-cache --pack-destination ..
```

生成的 tgz 可直接用于 DSH 插件管理器安装。若要发布到 npm：

```bash
npm publish
```

## 已知限制

- 客户端基于 `dsh-document-reader@2.5.0` 修改，宿主依赖 `dsh-obsidian@1.0.0`；上游升级后需要同步更新并重新验证。
- 目前只在 DSH `0.4.0-rc.1` 和 macOS 上验证过。

## 许可与声明

本插件为非官方社区插件，与 Obsidian、DeepSeek Harness 官方团队无隶属或背书关系。

本包自身及其组合/修改部分采用 MIT 许可，见 `LICENSE`。本包基于上游
`dsh-document-reader`（MIT，© 2026 wangjianghu）与 `dsh-obsidian`
（MIT，© 2026 MingZeng）修改组合而成，并打包/调用了若干第三方开源库
（markdown-it、JSZip、docx-preview、pdfjs-dist、KaTeX 等）。完整第三方
许可说明见 `THIRD-PARTY-NOTICES.md`，许可证全文见 `licenses/`。
