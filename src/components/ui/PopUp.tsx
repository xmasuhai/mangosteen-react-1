import { OverlayMask } from '@/components/menu/OverlayMask'
import { animated, useSpring } from '@react-spring/web'
import { cn } from 'cn'
import s from './PopUp.module.scss'
import React from 'react'

interface Props {
  className?: string
  position?: 'bottom' | 'center'
  visible: boolean
  onClickMask?: () => void
  children?: React.ReactNode
}

export const PopUp: React.FC<Props> = ({
  className,
  position = 'bottom',
  visible,
  onClickMask,
  children,
}) => {
  const isBottom = position === 'bottom'
  const transformStyleByPosition = isBottom ? (visible ? 'translateY(0%)' : 'translateY(100%)') : ''
  const popupContentWrapperStyle = useSpring({
    transform: transformStyleByPosition,
    opacity: visible ? 1 : 0,
    config: {
      tension: 200,
      friction: 20,
      duration: 180,
    },
  })
  const popupPlacementDiffClass = cn(
    isBottom
      ? 'fixed bottom-0 left-0 w-full rounded-t-[1em]'
      : `w-[160px] h-[160px] rounded-[1em] 
      fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%]
      children:(translate-y-[10%])`
  )

  return (
    <div className={cn('z-[var(--z-popup)] touch-none', className)}>
      {/* 遮罩层 */}
      <OverlayMask visible={visible} onClickMask={onClickMask} className="bg-black:50" />

      {/* 内容 */}
      <animated.div
        style={popupContentWrapperStyle}
        className={cn(
          'popup-content',
          s.popupContent,
          'bg-white z-[calc(var(--z-popup)+1)]',
          'overflow-hidden',
          'flex flex-col items-center justify-center',
          'children:(w-full)',
          popupPlacementDiffClass
        )}>
        {/* 插槽 */}
        {children}
      </animated.div>
    </div>
  )
}
