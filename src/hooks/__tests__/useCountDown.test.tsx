// @vitest-environment jsdom
import { act, createElement, useEffect } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useCountDown } from '../useCountDown'

let countdown: ReturnType<typeof useCountDown>
let container: HTMLDivElement
let root: Root

function HookHarness() {
  const result = useCountDown(3)
  useEffect(() => {
    countdown = result
  }, [result])
  return null
}

function renderHook() {
  root = createRoot(container)
  act(() => root.render(createElement(HookHarness)))
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-12-13T00:00:00.000Z'))
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  container = document.createElement('div')
  renderHook()
})

afterEach(() => {
  act(() => root.unmount())
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('useCountDown', () => {
  it('starts, counts down to zero, and stops', () => {
    expect(countdown.countdown).toBe(3)
    expect(countdown.isCounting).toBe(false)

    act(() => countdown.start())
    expect(countdown.isCounting).toBe(true)

    act(() => vi.advanceTimersByTime(1000))
    expect(countdown.countdown).toBe(2)

    act(() => vi.advanceTimersByTime(2000))
    expect(countdown.countdown).toBe(0)
    expect(countdown.isCounting).toBe(false)

    act(() => vi.advanceTimersByTime(1000))
    expect(countdown.countdown).toBe(0)
  })

  it('does not schedule a timer when started with zero seconds', () => {
    act(() => countdown.start(0))

    expect(countdown.countdown).toBe(0)
    expect(countdown.isCounting).toBe(false)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('remains at one second until the deadline and cannot resume after expiration', () => {
    act(() => countdown.start(1))

    act(() => vi.advanceTimersByTime(999))
    expect(countdown.countdown).toBe(1)
    expect(countdown.isCounting).toBe(true)
    expect(vi.getTimerCount()).toBe(1)

    act(() => vi.advanceTimersByTime(1))
    expect(countdown.countdown).toBe(0)
    expect(countdown.isCounting).toBe(false)
    expect(vi.getTimerCount()).toBe(0)

    act(() => countdown.resume())
    expect(countdown.isCounting).toBe(false)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('expires directly when the scheduled callback runs after the deadline', () => {
    act(() => countdown.start(1))
    expect(vi.getTimerCount()).toBe(1)

    vi.setSystemTime(new Date('2026-12-13T00:00:02.000Z'))
    act(() => vi.advanceTimersByTime(1000))

    expect(countdown.countdown).toBe(0)
    expect(countdown.isCounting).toBe(false)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('pauses without counting elapsed wall time and resumes with the preserved remainder', () => {
    act(() => countdown.start())
    act(() => vi.advanceTimersByTime(750))
    act(() => {
      countdown.pause()
      countdown.pause()
    })

    expect(countdown.countdown).toBe(3)
    expect(countdown.isCounting).toBe(false)

    act(() => vi.advanceTimersByTime(5000))
    expect(countdown.countdown).toBe(3)

    act(() => {
      countdown.resume()
      countdown.resume()
    })
    expect(countdown.isCounting).toBe(true)
    expect(vi.getTimerCount()).toBe(1)
    act(() => vi.advanceTimersByTime(249))
    expect(countdown.countdown).toBe(3)
    act(() => vi.advanceTimersByTime(1))
    expect(countdown.countdown).toBe(2)

    act(() => vi.advanceTimersByTime(2000))
    expect(countdown.countdown).toBe(0)
    expect(countdown.isCounting).toBe(false)
  })

  it('stop resets the countdown and repeated controls do not create extra timers', () => {
    act(() => countdown.start())
    act(() => vi.advanceTimersByTime(1000))
    expect(countdown.countdown).toBe(2)

    act(() => countdown.start())
    act(() => vi.advanceTimersByTime(1000))
    expect(countdown.countdown).toBe(2)

    act(() => {
      countdown.stop()
      countdown.stop()
    })
    expect(countdown.countdown).toBe(3)
    expect(countdown.isCounting).toBe(false)

    act(() => vi.advanceTimersByTime(3000))
    expect(countdown.countdown).toBe(3)
  })

  it('reset stops the timer and restores the initial countdown', () => {
    act(() => countdown.start())
    act(() => vi.advanceTimersByTime(1000))

    act(() => countdown.reset())
    expect(countdown.countdown).toBe(3)
    expect(countdown.isCounting).toBe(false)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('accepts a custom countdown when starting and resetting', () => {
    act(() => countdown.start(2))
    expect(countdown.countdown).toBe(2)

    act(() => vi.advanceTimersByTime(1000))
    expect(countdown.countdown).toBe(1)

    act(() => countdown.reset(5))
    expect(countdown.countdown).toBe(5)
    expect(countdown.isCounting).toBe(false)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('clears the timer when the hook unmounts', () => {
    act(() => countdown.start())
    expect(vi.getTimerCount()).toBe(1)

    act(() => root.unmount())
    expect(vi.getTimerCount()).toBe(0)

    root = createRoot(container)
    act(() => root.render(createElement(HookHarness)))
  })
})
