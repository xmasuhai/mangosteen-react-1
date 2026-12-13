import { useEffect, useRef, useState } from 'react'

/**
 * @Description: 倒计时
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

  const clearTimer = () => {
    if (timer.current === undefined) {
      return
    }
    window.clearTimeout(timer.current)
    timer.current = undefined
  }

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

  const reset = (nextCountdown = initialCountdown) => {
    clearTimer()
    isActive.current = false
    deadline.current = undefined
    remainingMs.current = Math.max(nextCountdown, 0) * 1000
    setCountdown(nextCountdown)
    setIsCounting(false)
  }

  const stop = () => {
    reset()
  }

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
    countdown,
    isCounting,
    start,
    reset,
    stop,
    pause,
    resume,
  }
}
