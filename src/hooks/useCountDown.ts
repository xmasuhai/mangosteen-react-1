import { useCallback, useEffect, useRef, useState } from 'react'

interface TimerRuntime {
  timerId: number | undefined
  deadline: number | undefined
  remainingMs: number
}

type PublishCountdown = (countdown: number, isCounting: boolean) => void

/** 规范化秒数输入：过滤非法值NaN与负数，小数向上取整，确保与运行时的秒数粒度一致。 */
const normalizeSeconds = (seconds: number): number => {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return 0
  }
  return Math.ceil(seconds)
}

const clearTimerRuntime = (runtime: TimerRuntime) => {
  if (runtime.timerId !== undefined) {
    window.clearTimeout(runtime.timerId)
  }
  runtime.timerId = undefined
  runtime.deadline = undefined
}

/**
 * 根据截止时间，安排下一次秒边界更新，不直接修改 React 状态。
 * 抽离传参保证 runtime.deadline 最新，防止过期状态，规避 React 闭包陷阱
 */
function scheduleTick(runtime: TimerRuntime, publishState: PublishCountdown) {
  // 退出守卫
  if (runtime.deadline === undefined) {
    return
  }

  const timeRemaining = Math.max(runtime.deadline - Date.now(), 0)
  // 让定时器精准对齐整秒刻度，消除累计误差；把卡顿偷走的时间从下一次等待里扣出来（补齐零头）
  const delay = timeRemaining % 1000 || 1000
  runtime.timerId = window.setTimeout(
    () => tick(runtime, publishState),
    // 边界情况，剩余时间大部分处于 ( 0, 1000 ] 左开右闭情况下；
    // 极端 timeRemaining 为 0， Math.min(1000, 0) 会将其钳制为 0ms，确保不会在已到期后再等待 1 秒才结束
    Math.min(delay, timeRemaining)
  )
}

/**
 * 清除已触发句柄并重新取样；到期时结束，否则发布秒数，并安排下一次更新。
 * 抽离传参保证 runtime.deadline 最新，防止过期状态，规避 React 闭包陷阱
 */
function tick(runtime: TimerRuntime, publishState: PublishCountdown) {
  // 当前这轮预约已消费完毕
  runtime.timerId = undefined
  if (runtime.deadline === undefined) {
    return
  }
  // 采样计算真实剩余时间
  const remainingMs = Math.max(runtime.deadline - Date.now(), 0)
  runtime.remainingMs = remainingMs
  // 已到期：清理定时器；发布 (0, false) 结束状态；不再调用 scheduleTick，循环自然终止
  if (remainingMs === 0) {
    clearTimerRuntime(runtime)
    publishState(0, false)
    return
  }
  // 未到期，remainingMs > 0：向上取整算出当前秒数，并更新界面
  publishState(Math.ceil(remainingMs / 1000), true)
  // 预约下一轮，循环继续
  scheduleTick(runtime, publishState)
}

/**
 * 基于秒数的倒计时钩子。
 * @Description: 倒计时运行时通过截止时间deadline计算剩余时长，避免定时器延迟累积造成明显漂移。
 * @Description: 引用稳定性（Referential Stability）：通过 useCallback 配合 initialRef，
 * @Description: 使得 start、reset、stop、pause、resume 这五个方法在组件整个生命周期内引用恒定
 * @Description: 放入 useEffect 依赖数组中，不会触发多余的重渲染或副作用执行
 * @param initialCountdown 初始倒计时秒数，默认为 10；也是 `start()` 和 `reset()` 未传入时使用的时长。
 * @returns 当前倒计时状态，以及开始、复位、停止、暂停和继续倒计时的方法。
 * @Author: xmasuhai
 * @Date: 2026-12-13 15:51:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-13 21:49:57
 * @FilePath: src/hooks/useCountDown.ts
 */
export const useCountDown = (initialCountdown = 10) => {
  const safeInitial = normalizeSeconds(initialCountdown)
  const [countdown, setCountdown] = useState<number>(safeInitial)
  const [isCounting, setIsCounting] = useState(false)
  // 用 ref 追踪最新的初始值，避免控制方法因 initialCountdown 变化而频繁重建引用
  const initialRef = useRef(safeInitial)

  const runtime = useRef<TimerRuntime>({
    timerId: undefined,
    deadline: undefined,
    remainingMs: safeInitial * 1000,
  })

  // 更新 UI 状态 // 固定引用，确保递归传递的 publishState 始终是同一个函数实例
  const publishState: PublishCountdown = useCallback<PublishCountdown>(
    (nextCountdown, nextIsCounting) => {
      setCountdown(nextCountdown)
      setIsCounting(nextIsCounting)
    },
    []
  )

  /** 将倒计时复位到指定秒数，并清除运行状态；不传参时复位到初始值。 */
  const reset = useCallback(
    (nextCountdown?: number) => {
      const targetSeconds =
        nextCountdown === undefined ? initialRef.current : normalizeSeconds(nextCountdown)

      clearTimerRuntime(runtime.current)
      runtime.current.remainingMs = targetSeconds * 1000
      publishState(targetSeconds, false)
    },
    [publishState]
  )

  /** 停止倒计时并复位到初始值；与 `pause()` 不同，停止后不会保留剩余时长。 */
  const stop = useCallback(() => {
    reset()
  }, [reset])

  /** 暂停正在运行的倒计时并保留剩余时长；倒计时未运行时不做处理。 */
  const pause = useCallback(() => {
    if (runtime.current.deadline === undefined) {
      return
    }

    runtime.current.remainingMs = Math.max(runtime.current.deadline - Date.now(), 0)
    clearTimerRuntime(runtime.current)
    // 更新界面状态，剩余时长，向上取整
    publishState(
      runtime.current.remainingMs > 0 ? Math.ceil(runtime.current.remainingMs / 1000) : 0,
      false
    )
  }, [publishState])

  /** 从暂停时保留的剩余时长继续倒计时；已在运行或时长耗尽时不做处理。 */
  const resume = useCallback(() => {
    if (runtime.current.deadline !== undefined || runtime.current.remainingMs <= 0) {
      return
    }

    // 计算 绝对截止时间 状态
    runtime.current.deadline = Date.now() + runtime.current.remainingMs
    // 向上取整，避免倒计时显示 0.9s；调用 setState 立即更新一次初始界面状态
    publishState(Math.ceil(runtime.current.remainingMs / 1000), true)
    // 计算并预约
    scheduleTick(runtime.current, publishState)
  }, [publishState])

  /** 将倒计时复位到指定秒数后立即开始；不传参时使用初始值。 */
  const start = useCallback(
    (nextCountdown?: number) => {
      reset(nextCountdown)
      resume()
    },
    [reset, resume]
  )

  useEffect(() => () => clearTimerRuntime(runtime.current), [])

  return {
    /** 当前剩余秒数，运行中按秒向上取整。 */
    countdown,
    /** 倒计时是否正在运行；暂停、复位、停止或结束后为 `false`。 */
    isCounting,
    start,
    reset,
    stop,
    pause,
    resume,
  }
}
