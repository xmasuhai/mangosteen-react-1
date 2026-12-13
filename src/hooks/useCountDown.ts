import { useEffect, useEffectEvent, useRef, useState } from 'react'

/**
 * @Description: 倒计时
 * @Author: xmasuhai
 * @Date: 2026-12-13 15:51:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-13 16:54:14
 * @FilePath: src/hooks/useCountDown.ts
 */
export const useCountDown = (initialCountdown = 10) => {
  const [started, setStarted] = useState<Date | undefined>(undefined)
  const [countdown, setCountdown] = useState<number>(initialCountdown)
  const timer = useRef<number | undefined>(undefined)
  const isCounting = Boolean(started)

  const clearTimer = () => {
    if (!timer.current) {
      return
    }
    window.clearInterval(timer.current)
    timer.current = undefined
  }

  const reset = () => {
    setStarted(undefined)
    setCountdown(initialCountdown)
  }

  const updateCounter = useEffectEvent(() => {
    if (!isCounting) {
      return clearTimer()
    }
    const elapsedSeconds = Math.round((new Date().getTime() - started!.getTime()) / 1000)
    const remainingSeconds = initialCountdown - elapsedSeconds
    if (remainingSeconds < 0) {
      reset()
      return
    }
    setCountdown(remainingSeconds)
  })

  useEffect(() => {
    if (!isCounting) {
      return clearTimer()
    }
    timer.current = window.setInterval(() => {
      updateCounter()
    }, 1000)
    return clearTimer
  }, [isCounting])

  const start = () => {
    setStarted(new Date())
  }

  return {
    countdown,
    isCounting,
    start,
    reset,
  }
}
