import React from 'react'
import { cn } from 'cn'

export type ButtonFeatType = 'button' | 'submit' | 'reset'
export type ButtonLevelType = 'primary' | 'success' | 'warning' | 'danger' | 'default'

interface Props {
  className?: string
  type?: ButtonFeatType
  disabled?: boolean
  // autoSelfDisabled?: boolean
  level?: ButtonLevelType
  forId?: string
  text?: string
  onClick?: (e?: MouseEvent) => void
  children?: React.ReactNode
}

/**
 * @Description: 条状按钮
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-12 21:13:39
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-12 21:20:13
 * @FilePath: src/components/ui/BarButton.tsx
 */
export const BarButton: React.FC<Props> = ({
  className,
  type = 'button',
  disabled,
  level,
  forId,
  text,
  onClick,
  children,
}) => {
  const levelHashClassHash: Record<ButtonLevelType, string> = {
    primary: cn('bg-[var(--button-bg-primary)] b-[var(--button-bg-primary)]'),
    success: cn('bg-[var(--button-bg-success)] b-[var(--button-bg-success)]'),
    warning: cn('bg-[var(--button-bg-warning)] b-[var(--button-bg-warning)]'),
    danger: cn('bg-[var(--button-bg-danger)] b-[var(--button-bg-danger)]'),
    default: cn('bg-[var(--button-bg-default)] b-[var(--button-bg-default)]'),
  }

  return (
    <button
      {...(forId ? { id: forId } : {})}
      type={type}
      disabled={disabled}
      onClick={() => onClick?.()}
      className={cn(
        `bar-button ${levelHashClassHash[level ?? 'primary']}`,
        'b-1 b-solid rounded-[var(--button-radius)]',
        'text-[var(--button-text-color)] font-size-[var(--button-text-size)]',
        'where:(w-[100%] h-[var(--button-height)] p-x-1em p-y-[0.5em])',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        className
      )}>
      {text ?? children}
    </button>
  )
}
