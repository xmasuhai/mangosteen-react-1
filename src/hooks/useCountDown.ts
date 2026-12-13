import { useEffect, useRef, useState } from 'react'

/**
 * 基于秒数的倒计时钩子。倒计时运行时通过截止时间计算剩余时长，避免定时器延迟累积造成明显漂移。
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
  const timer = useRef<number | undefined>(undefined)
  const isActive = useRef(false)
  const deadline = useRef<number | undefined>(undefined)
  const remainingMs = useRef(initialCountdown * 1000)

  /** 清除当前待执行的定时器；没有待执行定时器时不做处理。 */
  const clearTimer = () => {
    if (timer.current === undefined) {
      return
    }
    window.clearTimeout(timer.current)
    timer.current = undefined
  }

  /**
   * 根据截止时间安排下一次更新，并尽量对齐到剩余秒数变化的边界。
   * 每次回调都重新读取截止时间，避免依赖定时器实际触发间隔累计误差。
   */
  const scheduleTick = () => {
    if (!isActive.current || deadline.current === undefined) {
      return
    }

    const timeRemaining = Math.max(deadline.current - Date.now(), 0)
    const delay = timeRemaining % 1000 || 1000
    timer.current = window.setTimeout(
      () => {
        timer.current = undefined
        if (!isActive.current || deadline.current === undefined) {
          return
        }

        const nextRemainingMs = Math.max(deadline.current - Date.now(), 0)
        remainingMs.current = nextRemainingMs
        setCountdown(nextRemainingMs > 0 ? Math.ceil(nextRemainingMs / 1000) : 0)

        if (nextRemainingMs === 0) {
          isActive.current = false
          deadline.current = undefined
          setIsCounting(false)
          return
        }

        scheduleTick()
      },
      Math.min(delay, timeRemaining)
    )
  }

  /** 将倒计时复位到指定秒数，并清除运行状态；不传参时复位到初始值。 */
  const reset = (nextCountdown = initialCountdown) => {
    clearTimer()
    isActive.current = false
    deadline.current = undefined
    remainingMs.current = Math.max(nextCountdown, 0) * 1000
    setCountdown(nextCountdown)
    setIsCounting(false)
  }

  /** 停止倒计时并复位到初始值；与 `pause()` 不同，停止后不会保留剩余时长。 */
  const stop = () => {
    reset()
  }

  /** 暂停正在运行的倒计时并保留剩余时长；倒计时未运行时不做处理。 */
  const pause = () => {
    if (!isActive.current || deadline.current === undefined) {
      return
    }

    remainingMs.current = Math.max(deadline.current - Date.now(), 0)
    clearTimer()
    isActive.current = false
    deadline.current = undefined
    setCountdown(remainingMs.current > 0 ? Math.ceil(remainingMs.current / 1000) : 0)
    setIsCounting(false)
  }

  /** 从暂停时保留的剩余时长继续倒计时；已在运行或时长耗尽时不做处理。 */
  const resume = () => {
    if (isActive.current || remainingMs.current <= 0) {
      return
    }

    isActive.current = true
    deadline.current = Date.now() + remainingMs.current
    setCountdown(Math.ceil(remainingMs.current / 1000))
    setIsCounting(true)
    scheduleTick()
  }

  /** 将倒计时复位到指定秒数后立即开始；不传参时使用初始值。 */
  const start = (nextCountdown = initialCountdown) => {
    reset(nextCountdown)
    resume()
  }

  useEffect(
    () => () => {
      if (timer.current !== undefined) {
        window.clearTimeout(timer.current)
        timer.current = undefined
      }
      isActive.current = false
      deadline.current = undefined
    },
    []
  )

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
