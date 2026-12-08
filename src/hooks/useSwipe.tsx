import type { RefObject } from 'react'
import { useEffect, useRef, useState } from 'react'

interface Config {
  onTouchStart?: (e: TouchEvent) => void
  onTouchMove?: (e: TouchEvent) => void
  onTouchEnd?: (e: TouchEvent) => void
}

type SwipeDirection = '' | 'left' | 'right' | 'up' | 'down'
const SWIPE_THRESHOLD = 3

function getSwipeDirection(distanceX: number, distanceY: number): SwipeDirection {
  if (Math.abs(distanceX) > Math.abs(distanceY)) {
    if (Math.abs(distanceX) < SWIPE_THRESHOLD) { return '' }
    return distanceX > 0 ? 'right' : 'left'
  } else {
    if (Math.abs(distanceY) < SWIPE_THRESHOLD) { return '' }
    return distanceY > 0 ? 'down' : 'up'
  }
}

export const useSwipe = (
  elementRef: RefObject<HTMLElement | null>,
  config?: Config,
) => {
  const [direction, setDirection] = useState<SwipeDirection>('')
  const coordinateXRef = useRef(-1)
  const coordinateYRef = useRef(-1)

  const onTouchStart = (e: TouchEvent) => {
    config?.onTouchStart?.(e)
    const touch = e.touches[0]
    if (!touch) { return }
    coordinateXRef.current = touch.clientX
    coordinateYRef.current = touch.clientY
  }

  const onTouchMove = (e: TouchEvent) => {
    config?.onTouchMove?.(e)
    const touch = e.touches[0]
    if (!touch) { return }
    const tempX = touch.clientX
    const tempY = touch.clientY
    const distanceX = tempX - coordinateXRef.current
    const distanceY = tempY - coordinateYRef.current
    setDirection(getSwipeDirection(distanceX, distanceY))
  }

  const onTouchEnd = (e: TouchEvent) => {
    config?.onTouchEnd?.(e)
    setDirection('')
  }

  useEffect(() => {
    const el = elementRef.current
    if(!el) { return }
    const aborter = new AbortController()
    const opts = { signal: aborter.signal }
    el.addEventListener('touchstart', onTouchStart, opts)
    el.addEventListener('touchmove', onTouchMove, opts)
    el.addEventListener('touchend', onTouchEnd, opts)
    return () => { aborter.abort() }
  }, [])

  return ({
    direction,
  })
}
