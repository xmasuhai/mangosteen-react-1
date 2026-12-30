# 模块实现分析文档：12 Hooks工具层

## 元信息
- 生成日期：2026-12-30
- 代码版本：0.0.2（package.json）
- HEAD 提交：24f68a7
- 分析范围：src/hooks/useCountDown.ts、src/hooks/useChartCarousel.ts、src/hooks/useChartLifeCycle.ts、src/hooks/usePopup.tsx、src/hooks/useVibrate.ts、src/hooks/useNanoEvent.tsx、src/hooks/useGlobalHintsBus.ts、src/hooks/useTitle.ts、src/hooks/useSwipe.ts、src/lib/helpers/genNotifier.ts

## 1. 功能概述

### Hooks工具层为全应用提供可复用的逻辑 Hook 与辅助工具：
- `useCountDown.ts`：基于截止时间（deadline）的倒计时 Hook，通过 `Date.now()` 对齐秒边界，消除定时器延迟累积误差；提供 `start` / `reset` / `stop` / `pause` / `resume` 五个引用稳定的方法；组件卸载自动清理定时器。
- `useChartCarousel.ts`：ECharts tooltip 自动轮播 Hook，支持定时轮播、鼠标悬停/触摸暂停、页面后台时暂停、可见时恢复，首次延迟展示。
- `useChartLifeCycle.ts`：ECharts 实例生命周期 Hook，挂载初始化（`getInstanceByDom` 避免重复初始化）、窗口 `resize`、卸载 `dispose`。
- `usePopup.tsx`：弹出层 Hook，管理 `visible`、`togglePopup`、`hidePopup`、`portalPopup`，支持 `position`（center/bottom）。
- `useVibrate.ts`：触感反馈 Hook，封装 `navigator.vibrate`，支持单次/循环震动，卸载自动停止，提供 `triggerMap` 将原始函数映射为带震动的触发器。
- `useNanoEvent.tsx`：nanoevents 总线订阅 Hook，挂载时 `on(event, handler)`，卸载自动取消订阅。
- `useGlobalHintsBus.ts`：全局提示总线，基于 nanoevents 单例 `emitter`，定义 `hint` / `error_hint` / `error_jwt_hint` / `sign_in_hint` / `validation_code_hint` 等事件，提供 `on` / `emit` / `throttledEmit`（1800ms 节流）。
- `useTitle.ts`：页面标题设置 Hook（未完整读取，推测为 `document.title` 封装）。
- `useSwipe.ts`：滑动手势 Hook（未完整读取，推测用于引导页/日期选择滑动）。
- `genNotifier.ts`：基于 SweetAlert2 的提示工厂，生成 `GenNotifier`（`{ type, message, ...SweetAlertOptions }`），供 `errorResponseListener`、`signInListener`、`numberLimitListener` 等消费。

### 涉及文件
| 文件 | 职责 |
|---|---|
| `src/hooks/useCountDown.ts` | 截止时间对齐倒计时 |
| `src/hooks/useChartCarousel.ts` | ECharts tooltip 轮播 |
| `src/hooks/useChartLifeCycle.ts` | ECharts 生命周期 |
| `src/hooks/usePopup.tsx` | 弹出层 Hook |
| `src/hooks/useVibrate.ts` | 触感反馈 |
| `src/hooks/useNanoEvent.tsx` | 总线订阅 |
| `src/hooks/useGlobalHintsBus.ts` | 全局提示总线 |
| `src/hooks/useTitle.ts` | 页面标题设置 |
| `src/hooks/useSwipe.ts` | 滑动手势 |
| `src/lib/helpers/genNotifier.ts` | SweetAlert2 提示工厂 |

## 2. 当前实现方式评估

### 优点
1. **倒计时精度高**：`useCountDown` 基于 `deadline` 而非累加 `setInterval`，通过 `timeRemaining % 1000` 对齐秒边界，消除定时器延迟累积误差（`src/hooks/useCountDown.ts:31-46`）。
2. **方法引用稳定**：`start` / `reset` / `stop` / `pause` / `resume` 均使用 `useCallback` 配合 `initialRef`，引用在组件生命周期内恒定，可安全放入 `useEffect` 依赖数组。
3. **ECharts 生命周期规范**：`useChartLifeCycle` 使用 `getInstanceByDom` 避免重复初始化，卸载 `dispose` 并移除 `resize` 监听，防止内存泄漏。
4. **tooltip 轮播交互完善**：`useChartCarousel` 支持 PC 鼠标悬停、移动端触摸、页面可见性三种方式暂停/恢复轮播，移动端性能友好。
5. **总线节流保护**：`throttledEmit` 以 1800ms 节流，避免频繁触发 SweetAlert2 提示（如 10 位超限、网络错误）。

### 问题与不足
1. `useCountDown.ts` 存在多处注释（`// 更新 UI 状态 // 固定引用` 等），注释风格不一，部分可整理。
2. `useVibrate` 的 `start` 循环震动使用 `duration + 50ms` 固定缓冲，不同设备震动时长不一，可能粘连或间隔不均。
3. `useGlobalHintsBus` 的 `emitter` 为模块级单例，`useGlobalHintsBus()` 每次调用均返回同一 `emitter`，跨组件订阅需注意事件名冲突。
4. `useNanoEvent` 依赖数组包含 `on`、`event`、`handler`，若 `handler` 是内联函数会导致订阅重复建立，建议调用方使用 `useCallback` 稳定 handler。
5. `useTitle`、`useSwipe` 未在前文完整读取，具体实现与适用场景需进一步确认。

## 3. 明显代码错误与逻辑错误

| 序号 | 文件:行号 | 错误类型 | 错误描述 | 可能影响 | 建议修复方向 |
|---|---|---|---|---|---|
| 1 | `src/hooks/useCountDown.ts:101-107` | 注释冗余 | `// 更新 UI 状态 // 固定引用...` 多行注释与代码混杂，可读性一般 | 维护成本略高，非功能错误 | 整理注释 |
| 2 | `src/hooks/useNanoEvent.tsx:16` | 依赖风险 | `useEffect(() => on(event, handler), [on, event, handler])`，`handler` 若为内联函数会导致频繁重新订阅 | 总线监听器重复建立，可能触发多次回调 | 调用方应用 `useCallback` 稳定 handler，或 Hook 内使用 `useRef` 缓存最新 handler |
| 3 | `src/hooks/useVibrate.ts:57-59` | 震动缓冲固定 | 循环震动间隔 `duration + 50ms` 固定，未考虑设备实际震动时长 | 不同设备震动可能粘连或间隔不均 | 根据 `navigator.vibrate` 实际返回或设备特性调整缓冲 |

## 4. 改进建议（按优先级排序）

### P0（高优先级）
1. **整理 `useCountDown.ts` 注释**：统一注释风格，移除冗余注释，提升可读性。
2. **稳定 `useNanoEvent` handler**：建议调用方使用 `useCallback`，或 Hook 内通过 `useRef` 缓存最新 handler，避免内联函数导致重复订阅。

### P1（中优先级）
3. **完善 `useVibrate` 循环缓冲**：根据设备实际震动特性调整循环间隔，避免粘连。
4. **补充 `useTitle` / `useSwipe` 文档**：明确两者实现与适用场景，供团队复用。

### P2（低优先级）
5. **总线事件名枚举化**：`useGlobalHintsBus` 的事件名（`hint`、`error_hint` 等）已定义为接口，建议在调用方统一引用类型，避免字符串拼写错误。
6. **增加 Hook 单元测试**：对 `useCountDown` 的截止时间对齐、`pause`/`resume` 保留剩余时长等逻辑增加 vitest 用例。

## 5. 模块依赖与交互关系（简表）

| 上游依赖 | 下游调用方 | 交互说明 |
|---|---|---|
| `nanoevents` | `useGlobalHintsBus.ts`、`useNanoEvent.tsx` | 总线基础 |
| `src/hooks/useGlobalHintsBus.ts` | `useNanoEvent.tsx`、`useNumpadAmountStore.ts`、`axiosInstances.ts`、`errorHandlers.ts` | 总线事件发布/订阅 |
| `src/lib/helpers/genNotifier.ts` | `errorResponseListener.ts`、`signInListener.ts`、`numberLimitListener.ts` | SweetAlert2 提示生成 |
| `sweetalert2` | `genNotifier.ts` | 错误/信息 toast 弹窗 |
| `navigator.vibrate` | `useVibrate.ts` | 设备触感反馈 |

## 6. 主要输入输出与数据流（简表）

| 输入 | 来源 | 输出 | 目的 |
|---|---|---|---|
| 初始秒数 | `useCountDown` 调用方 | `countdown` / `isCounting` 状态 + 控制方法 | 页面倒计时显示 |
| ECharts 实例 / DOM ref | `DateAmountChart` 等 | ECharts 实例初始化与 `setOption` | 图表渲染 |
| 总线事件 + payload | 各组件 | SweetAlert2 toast 提示 | 全局错误/信息提示 |
| 震动模式 | `useNumpadButtons.tsx` | `navigator.vibrate(pattern)` | 设备触感反馈 |

## 7. 关键算法与设计模式
- 截止时间对齐倒计时：基于 `deadline - Date.now()` 计算剩余时间，`delay = timeRemaining % 1000 || 1000` 对齐秒边界，消除累积误差。
- nanoevents 总线：轻量发布/订阅，解耦请求层与 UI 提示层。
- Hook 封装：将 ECharts 初始化/销毁、弹出层显隐、触感反馈等副作用封装为可复用 Hook。

## 8. 潜在边界情况与注意事项
- `useCountDown` 在页面后台/锁屏时 `setTimeout` 可能延迟，恢复前台后基于 `deadline` 重新计算，无误差累积，但 UI 可能短暂停滞。
- `navigator.vibrate` 在部分浏览器或设备上不支持，`useVibrate` 已做 `isSupported` 判断，降级为空操作。
- 总线单例 `emitter` 跨模块共享，事件名需统一管理，避免不同模块使用相同事件名造成冲突。

---
本文档仅供团队评审与跟踪，**未修改任何代码**。