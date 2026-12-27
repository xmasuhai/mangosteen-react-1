# 🚀 山竹记账-前端 React 版 项目启动与开发规范

> 网页预览：http://xmasuhai.github.io/mangosteen-react-1-publish/index.html

- 为了确保团队环境的一致性，本项目通过 `.nvmrc` 和 `.node-version` 指定 Node.js 开发版本
- 通过 **Corepack** 使用 `package.json` 中锁定的 `pnpm` 版本。请在开发前按照以下步骤配置你的本地环境。

## 🛠️ 环境准备

### 1. 检查 Node.js 版本

请确保你的本地 Node.js 版本符合项目要求：

- **要求版本**：`>=26.15.1`
- **开发版本**：`26.15.1`（与 `.nvmrc` 和 `.node-version` 一致）
- **检查命令**：`node -v`

### 2. 开启官方 Corepack

本项目利用 Corepack 管理 pnpm 版本，无需全局手动安装 pnpm。请在终端执行以下命令安装并启用 Corepack：

```bash
npm install -g corepack@latest &&
corepack enable &&
corepack prepare pnpm@12.31.0 --activate
# 在项目路径下执行
corepack use pnpm@12.31.0
```

### 3. 包管理器 `pnpm` 后续升级

- 以升级到 `pnpm@12.31.0` 为例
- 在项目内运行以下命令

```bash
corepack use pnpm@12.31.0
```

## 📦 技术栈

本项目的主要依赖与开发工具如下：

### 运行时依赖

| 依赖                                                                                  | 版本     | 用途                         |
| ------------------------------------------------------------------------------------- | -------- | ---------------------------- |
| [react](https://react.dev/)                                                           | 19.3.1   | UI 框架                      |
| [react-dom](https://react.dev/)                                                       | 19.3.1   | React DOM 渲染               |
| [react-compiler-runtime](https://react.dev/)                                          | 1.0.0    | React Compiler 运行时        |
| [react-router-dom](https://reactrouter.com/)                                          | 7.18.8   | 路由管理                     |
| [zustand](https://zustand-demo.pmnd.rs/)                                              | 5.1.1    | 轻量级全局状态管理           |
| [swr](https://swr.vercel.app/)                                                        | 2.5.1    | 数据请求与缓存               |
| [axios](https://axios-http.com/)                                                      | 1.23.0   | HTTP 客户端                  |
| [styled-components](https://styled-components.com/)                                   | 6.7.0    | CSS-in-JS 样式方案           |
| [@react-spring/web](https://www.react-spring.dev/)                                    | 10.1.2   | 物理动画                     |
| [@reactuses/core](https://github.com/childrentime/reactuse)                           | 6.7.0    | React Hooks 工具库           |
| [ahooks](https://ahooks.js.org/)                                                      | 3.11.0   | React Hooks 工具库           |
| [echarts](https://echarts.apache.org/)                                                | 6.1.0    | 图表库                       |
| [cn](https://github.com/lukeed/cn)                                                    | 0.5.2    | 类名合并工具                 |
| [nanoevents](https://github.com/ai/nanoevents)                                        | 10.0.0   | 轻量级事件总线               |
| [sweetalert2](https://sweetalert2.github.io/)                                         | 11.26.34 | 弹窗组件                     |
| [sweetalert2-react-content](https://github.com/sweetalert2/sweetalert2-react-content) | 5.1.2    | SweetAlert2 React 集成       |
| [vh-check](https://github.com/xmasuhai/vh-check)                                      | 2.0.5    | 视口单位 (vh) 检查与适配工具 |

### 开发依赖

| 依赖                                                                                               | 版本    | 用途                         |
| -------------------------------------------------------------------------------------------------- | ------- | ---------------------------- |
| [vite](https://vitejs.dev/)                                                                        | 8.4.6   | 构建工具与开发服务器         |
| [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)                                | 6.4.0   | Vite React 插件              |
| [@10coding/vite-plugin-jsx-scoped](https://github.com/10coding/vite-plugin-jsx-scoped)             | 0.6.0   | Vite JSX 作用域插件          |
| [vite-plugin-console-banner](https://github.com/xmasuhai/vite-plugin-console-banner)               | 0.1.6   | 构建控制台横幅插件           |
| [vite-plugin-mock-dev-server](https://github.com/xmasuhai/vite-plugin-mock-dev-server)             | 2.7.2   | Mock 开发服务器插件          |
| [unocss](https://unocss.dev/)                                                                      | 66.15.0 | 原子化 CSS 引擎              |
| [@unocss/vite](https://unocss.dev/)                                                                | 66.15.0 | UnoCSS Vite 插件             |
| [@unocss/preset-wind4](https://unocss.dev/)                                                        | 66.15.0 | Wind4 预设                   |
| [@unocss/preset-attributify](https://unocss.dev/)                                                  | 66.15.0 | Attributify 预设             |
| [@unocss/eslint-plugin](https://unocss.dev/)                                                       | 66.15.0 | UnoCSS ESLint 插件           |
| [@babel/core](https://babeljs.io/)                                                                 | 8.1.9   | Babel 核心                   |
| [@rolldown/plugin-babel](https://github.com/rolldown/rolldown)                                     | 0.3.2   | Rolldown Babel 插件          |
| [babel-plugin-react-compiler](https://react.dev/)                                                  | 1.0.0   | React Compiler Babel 插件    |
| [typescript](https://www.typescriptlang.org/)                                                      | 7.1.2   | 类型检查                     |
| [@tsconfig/node26](https://www.npmjs.com/package/@tsconfig/node26)                                 | 26.0.2  | Node 项目配置                |
| [@types/node](https://www.npmjs.com/package/@types/node)                                           | 26.6.12 | Node 类型定义                |
| [@types/react](https://www.typescriptlang.org/)                                                    | 19.3.4  | React TypeScript 类型定义    |
| [@types/react-dom](https://www.typescriptlang.org/)                                                | 19.3.0  | ReactDOM TypeScript 类型定义 |
| [eslint](https://eslint.org/)                                                                      | 10.17.0 | 代码检查                     |
| [@antfu/eslint-config](https://github.com/antfu/eslint-config)                                     | 10.0.0  | Antfu ESLint 配置            |
| [@eslint-react/eslint-plugin](https://github.com/eslint-react/eslint-plugin)                       | 5.30.10 | React ESLint 规则插件        |
| [@typescript-eslint/eslint-plugin](https://www.typescriptlang.org/)                                | 8.77.0  | TypeScript ESLint 规则插件   |
| [@typescript-eslint/parser](https://www.typescriptlang.org/)                                       | 8.77.0  | TypeScript ESLint 解析器     |
| [eslint-plugin-react-hooks](https://github.com/jsx-eslint/eslint-plugin-react-hooks)               | 7.1.1   | React Hooks ESLint 规则      |
| [eslint-plugin-react-refresh](https://github.com/tylingsoft/eslint-plugin-react-refresh)           | 0.5.8   | React Refresh ESLint 规则    |
| [oxlint](https://oxc.rs/docs/guide/usage/linter.html)                                              | 1.99.0  | 代码检查                     |
| [oxlint-tsgolint](https://oxc.rs/docs/guide/usage/linter)                                          | 7.1.2000| oxlint TypeScript 检查       |
| [oxfmt](https://oxc.rs/docs/guide/usage/formatter.html)                                            | 0.84.0  | 代码格式化                   |
| [sass-embedded](https://sass-lang.com/)                                                            | 2.3.0   | Sass 编译器                  |
| [stylelint](https://stylelint.io/)                                                                 | 18.3.0  | 样式代码检查                 |
| [stylelint-config-standard-scss](https://github.com/stylelint-scss/stylelint-config-standard-scss) | 18.0.0  | SCSS 样式检查配置            |
| [svgo](https://github.com/svgoco/svgo)                                                             | 4.1.0   | SVG 优化工具                 |
| [svgstore](https://github.com/w0rm/svgstore)                                                       | 3.0.1   | SVG 雪碧图合并工具           |
| [@faker-js/faker](https://fakerjs.dev/)                                                            | 10.6.0  | 模拟数据生成工具             |
| [jsdom](https://github.com/jsdom/jsdom)                                                            | 31.3.0  | 测试 DOM 环境                |
| [vitest](https://vitest.dev/)                                                                      | 5.1.2   | 测试框架                     |
| [zustand-devtools-bridge](https://github.com/pmndrs/zustand)                                       | 0.2.1   | Zustand 开发工具桥接         |

### 包管理器与运行时要求

- **包管理器**：最低要求为 `pnpm >=12.31.0`，`packageManager` 锁定为 `pnpm@12.31.0`（以 `package.json` 为准）。
- **Node.js**：最低要求为 `>=26.15.1`，开发版本为 `26.15.1`（由 `.nvmrc` 和 `.node-version` 指定）。

## 📦 依赖安装与启动

配置完成后，可以直接在项目根目录下执行以下命令：

### 安装依赖

```bash
pnpm install
```

> ⚠️ **注意**：请勿使用 `npm install` 或 `yarn install`。项目中配置了拦截脚本（`preinstall`），使用非 `pnpm` 命令将会导致安装失败。

### 本地开发

```bash
pnpm dev
pnpm dev --mode mock
pnpm dev --mode staging
```

### 代码检查

```bash
pnpm lint
```

### 自动修复代码检查问题

```bash
pnpm lint:fix
```

### 项目打包

```bash
pnpm build
```

### 预览构建产物

```bash
pnpm preview
```

### 临时部署静态页面

```bash
pnpm deploy
```

- 先将 `bin/deploy_to_github.sh` 中的 `git@github.com:xmasuhai/mangosteen-react-1-preview.git`替换为你的仓库地址，然后在 bash 中执行：

```bash
bin/deploy_to_github.sh
#或
sh bin/deploy_to_github.sh
```

---

## ❓ 常见问题排查

**Q: 运行 `pnpm install` 提示 `Command not found`？**
A: 请确保你已经成功执行了 `corepack enable`。如果依然报错，请尝试重启终端。

**Q: 运行 `npm install` 报错 `请使用 pnpm 进行安装！`？**
A: 本项目已锁定包管理器，请严格使用 `pnpm install` 提交和管理依赖。

**Q: `node -v` 显示版本低于 `26.15.1` 怎么办？**
A: 请先切换到项目指定的开发版本 `26.15.1`，再安装依赖或构建项目。


---

---