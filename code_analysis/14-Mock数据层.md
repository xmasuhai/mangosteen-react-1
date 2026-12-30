# 模块实现分析文档：14 Mock数据层

## 元信息
- 生成日期：2026-12-30
- 代码版本：0.0.2（package.json）
- HEAD 提交：24f68a7
- 分析范围：src/mock/me.mock.ts、src/mock/items.mock.ts、src/mock/session.mock.ts、src/mock/withApiPrefix.ts、src/mock/mockType.d.ts、src/mock/commonGetMockApiSearchParams.ts、src/mock/fake/accountItems.ts、src/mock/fake/customFaker.ts、src/mock/fake/itemFaker.ts、src/mock/fake/tagFaker.ts

## 1. 功能概述

### 职责与功能定位
Mock数据层基于 `vite-plugin-mock-dev-server` 提供前后端分离开发时的接口模拟：
- `me.mock.ts`：`/me` 接口 Mock，包含 401（`unauthorized === 'true'`，返回 `reason: 'Token Invalid'`）与 200（延迟 1800ms，返回用户 `frank`）两条规则，模拟 Token 失效与正常登录。
- `items.mock.ts`：`/items` 接口 Mock，包含 500（`error === 'true'`）、401（`unauthorized === 'true'`）、200 无数据（`no_data === 'true'`）、200 正常数据（24 条，分页）四条规则，模拟服务器错误、未登录、空数据与正常分页。
- `session.mock.ts`：`/session` 接口 Mock（未完整读取，推测用于登录会话模拟）。
- `withApiPrefix.ts`：为 Mock URL 加上 API 前缀（`/api/v1` 等），使 Mock 与真实请求路径一致。
- `mockType.d.ts`：Mock 请求参数类型定义（`ResponseParams` 等）。
- `commonGetMockApiSearchParams.ts`：公共 Mock 查询参数（`scene` 等），用于区分 `/home` 与 `/items` 请求，防止缓存干扰。
- `fake/*`：基于 `@faker-js/faker` 生成假账目、标签、自定义数据的工厂（`itemFaker.ts`、`tagFaker.ts`、`accountItems.ts`、`customFaker.ts`）。

### 涉及文件
| 文件 | 职责 |
|---|---|
| `src/mock/me.mock.ts` | `/me` 接口 Mock（401/200） |
| `src/mock/items.mock.ts` | `/items` 接口 Mock（500/401/无数据/正常） |
| `src/mock/session.mock.ts` | `/session` 接口 Mock |
| `src/mock/withApiPrefix.ts` | Mock URL 加 API 前缀 |
| `src/mock/mockType.d.ts` | Mock 请求参数类型 |
| `src/mock/commonGetMockApiSearchParams.ts` | 公共 Mock 查询参数 |
| `src/mock/fake/itemFaker.ts` | 假账目数据工厂 |
| `src/mock/fake/tagFaker.ts` | 假标签数据工厂 |
| `src/mock/fake/accountItems.ts` | 假账目条目 |
| `src/mock/fake/customFaker.ts` | 自定义 faker 工具 |

## 2. 当前实现方式评估

### 优点
1. **按查询参数分流模拟多种场景**：`items.mock.ts` 通过 `error` / `unauthorized` / `no_data` 查询参数分别模拟 500、401、无数据、正常分页，前端可在不修改代码的情况下测试各异常路径。
2. **响应延迟模拟真实网络**：`delay` 字段（800ms/1800ms）模拟真实接口响应时间，便于前端开发 loading 状态。
3. **faker 生成假数据**：`itemFaker` / `tagFaker` 基于 `@faker-js/faker` 生成大量假账目与标签，支持分页测试（`count: 24`, `perPage: 10`）。
4. **Mock 与真实路径对齐**：`withApiPrefix` 使 Mock URL 与 axios `baseURL` 下的实际请求路径一致，前后端切换平滑。
5. **公共查询参数防缓存干扰**：`commonGetMockApiSearchParams` 为 `/home` 与 `/items` 设置不同 `scene`，避免 SWR 缓存导致两个页面请求互相干扰。

### 问题与不足
1. `session.mock.ts` 未在前文完整读取，具体 Mock 规则未确认。
2. Mock 数据为纯前端模拟，未与后端真实接口契约自动化校验，若后端字段变更 Mock 不会同步更新，可能导致前端与后端不一致。
3. `items.mock.ts` 中正常数据固定返回 24 条，无法模拟超过一页后的“无更多数据”边界（除非手动切换 `page` 参数，Mock 未按 `page` 分段返回不同数据）。
4. `me.mock.ts` 401 与 200 两条规则均匹配 `/me`，依赖 `unauthorized` 查询参数分流，前端调用时需显式传参，易遗漏。

## 3. 明显代码错误与逻辑错误

| 序号 | 文件:行号 | 错误类型 | 错误描述 | 可能影响 | 建议修复方向 |
|---|---|---|---|---|---|
| 1 | `src/mock/items.mock.ts:14` | Mock 场景覆盖不足 | 正常数据固定返回 24 条，未按 `page` 模拟“最后一页无更多数据” | 前端无法通过 Mock 测试分页到底的边界 | 根据 `page` 参数返回不同数据，模拟最后一页 |
| 2 | `src/mock/me.mock.ts:12-13` | Mock 分流依赖显式参数 | 401 与 200 均匹配 `/me`，依赖 `unauthorized === 'true'` 分流 | 前端调用若未传参默认命中 200，无法测试 401 跳转登录 | 调用方显式传参，或增加默认 401 规则 |
| 3 | `src/mock/session.mock.ts` | 文件未完整读取 | 具体 Mock 规则未确认 | 无法评估 `/session` Mock 完整性 | 补充阅读并文档化 |

## 4. 改进建议（按优先级排序）

### P0（高优先级）
1. **完善 Mock 分页边界模拟**：`items.mock.ts` 按 `page` 参数返回不同数据，模拟最后一页无更多数据，支持前端分页边界测试。
2. **Mock 与后端契约同步机制**：建立 Mock 数据与后端接口契约的同步机制（如基于 OpenAPI/Swagger 自动生成），避免字段不一致。

### P1（中优先级）
3. **补充 `/session` Mock 文档化**：确认 `session.mock.ts` 规则并记录，确保登录流程可完整模拟。
4. **`me.mock.ts` 默认行为明确**：明确 `/me` 默认返回 200 还是 401，避免前端调用时行为不确定。

### P2（低优先级）
5. **Mock 数据可配置化**：支持通过环境变量或查询参数开关 Mock，便于构建时关闭。
6. **增加 Mock 单元/集成测试**：对 Mock 响应结构进行断言测试，确保与前端类型定义一致。

## 5. 模块依赖与交互关系（简表）

| 上游依赖 | 下游调用方 | 交互说明 |
|---|---|---|
| `vite-plugin-mock-dev-server` `defineMock` | 所有 mock 文件 | Mock 服务基础 |
| `@faker-js/faker` | `fake/itemFaker.ts`、`tagFaker.ts` 等 | 生成假数据 |
| `src/mock/withApiPrefix.ts` | 所有 mock 文件 | Mock URL 加 API 前缀 |
| `src/mock/commonGetMockApiSearchParams.ts` | `Home.tsx`、`ItemsList.tsx`、`meGetLoader.ts`、`itemsGetLoader.ts` | 公共查询参数，防缓存干扰 |

## 6. 主要输入输出与数据流（简表）

| 输入 | 来源 | 输出 | 目的 |
|---|---|---|---|
| 请求 URL + 查询参数 | axios 请求 | Mock 响应（status/body/delay） | 前端请求层 |
| 查询参数 `error`/`unauthorized`/`no_data` | 前端调用 | 模拟 500/401/无数据/正常响应 | 前端异常与分页场景测试 |
| faker 随机种子 | `fake/*` 工厂 | 假账目/标签数据 | Mock 响应体 |

## 7. 关键算法与设计模式
- 查询参数分流模式：Mock 规则通过 `validator` 函数按请求查询参数分流，模拟不同业务与异常场景。
- 响应延迟模拟：`delay` 字段模拟真实网络延迟，便于前端开发 loading 状态。
- faker 数据工厂：基于 `@faker-js/faker` 生成大量假数据，支持分页与列表测试。

## 8. 潜在边界情况与注意事项
- Mock 仅在开发环境生效，构建生产包时需确保 Mock 被剔除（由 `vite-plugin-mock-dev-server` 控制）。
- Mock 数据与后端真实契约若不一致，前端开发时的异常处理逻辑可能无法在生产环境复现。
- `commonGetMockApiSearchParams` 的 `scene` 参数需与前端调用保持一致，否则 SWR 缓存可能命中错误数据。

---
本文档仅供团队评审与跟踪，**未修改任何代码**。