import { useEffect, useRef, useState } from 'react'

interface TimerRuntime {
  timerId: number | undefined
  deadline: number | undefined
  remainingMs: number
}

type PublishCountdown = (countdown: number, isCounting: boolean) => void

const clearTimerRuntime = (runtime: TimerRuntime) => {
  if (runtime.timerId !== undefined) {
    window.clearTimeout(runtime.timerId)
  }
  runtime.timerId = undefined
  runtime.deadline = undefined
}

/** 根据截止时间安排下一次秒边界更新，不直接修改 React 状态。 */
function scheduleTick(runtime: TimerRuntime, publishState: PublishCountdown) {
  if (runtime.deadline === undefined) {
    return
  }

  const timeRemaining = Math.max(runtime.deadline - Date.now(), 0)
  const delay = timeRemaining % 1000 || 1000
  runtime.timerId = window.setTimeout(
    () => tick(runtime, publishState),
    Math.min(delay, timeRemaining)
  )
}

/** 清除已触发句柄并重新取样；到期时结束，否则发布秒数并安排下一次更新。 */
function tick(runtime: TimerRuntime, publishState: PublishCountdown) {
  runtime.timerId = undefined
  if (runtime.deadline === undefined) {
    return
  }

  const remainingMs = Math.max(runtime.deadline - Date.now(), 0)
  runtime.remainingMs = remainingMs
  if (remainingMs === 0) {
    clearTimerRuntime(runtime)
    publishState(0, false)
    return
  }

  publishState(Math.ceil(remainingMs / 1000), true)
  scheduleTick(runtime, publishState)
}

/**
 * 基于秒数的倒计时钩子。倒计时运行时通过截止时间deadline计算剩余时长，避免定时器延迟累积造成明显漂移。
 *
 * @param initialCountdown 初始倒计时秒数，默认为 10；也是 `start()` 和 `reset()` 未传入时使用的时长。
 * @returns 当前倒计时状态，以及开始、复位、停止、暂停和继续倒计时的方法。
 * @Author: xmasuhai
 * @Date: 2026-12-13 15:51:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-13 16:54:14
 * @FilePath: src/hooks/useCountDown.ts
 */
export const useCountDown = (initialCountdown = 10) => {
  const [countdown, setCountdown] = useState<number>(initialCountdown)
  const [isCounting, setIsCounting] = useState(false)
  const runtime = useRef<TimerRuntime>({
    timerId: undefined,
    deadline: undefined,
    remainingMs: initialCountdown * 1000,
  })
  const publishState: PublishCountdown = (nextCountdown, nextIsCounting) => {
    setCountdown(nextCountdown)
    setIsCounting(nextIsCounting)
  }

  /** 将倒计时复位到指定秒数，并清除运行状态；不传参时复位到初始值。 */
  const reset = (nextCountdown = initialCountdown) => {
    clearTimerRuntime(runtime.current)
    runtime.current.remainingMs = Math.max(nextCountdown, 0) * 1000
    publishState(nextCountdown, false)
  }

  /** 停止倒计时并复位到初始值；与 `pause()` 不同，停止后不会保留剩余时长。 */
  const stop = () => {
    reset()
  }

  /** 暂停正在运行的倒计时并保留剩余时长；倒计时未运行时不做处理。 */
  const pause = () => {
    if (runtime.current.deadline === undefined) {
      return
    }

    runtime.current.remainingMs = Math.max(runtime.current.deadline - Date.now(), 0)
    clearTimerRuntime(runtime.current)
    publishState(
      runtime.current.remainingMs > 0 ? Math.ceil(runtime.current.remainingMs / 1000) : 0,
      false
    )
  }

  /** 从暂停时保留的剩余时长继续倒计时；已在运行或时长耗尽时不做处理。 */
  const resume = () => {
    if (runtime.current.deadline !== undefined || runtime.current.remainingMs <= 0) {
      return
    }

    runtime.current.deadline = Date.now() + runtime.current.remainingMs
    publishState(Math.ceil(runtime.current.remainingMs / 1000), true)
    scheduleTick(runtime.current, publishState)
  }

  /** 将倒计时复位到指定秒数后立即开始；不传参时使用初始值。 */
  const start = (nextCountdown = initialCountdown) => {
    reset(nextCountdown)
    resume()
  }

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
