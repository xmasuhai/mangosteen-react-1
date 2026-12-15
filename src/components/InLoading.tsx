import { SvgIcon } from '@/components/SvgIcon'
import { cn } from 'cn'
import React from 'react'
// import styled from 'styled-components'

interface Props {
  className?: string
  message?: string
  direction?: 'vertical' | 'horizontal'
  hasRainbow?: boolean
}

export const InLoading: React.FC<Props> = ({
  direction = 'vertical',
  className,
  message,
  hasRainbow = true,
}) => {
  const hasRainbowClass = cn(hasRainbow ? 'animate-rainbow' : '')
  return (
    <div
      className={cn(
        'flex max-h-[10em] items-center justify-center',
        direction === 'horizontal' ? 'flex-row' : 'flex-col',
        hasRainbowClass
      )}>
      <SvgIcon
        name="loading"
        className={cn(
          'where:(size-[5em]) animate-spin',
          'fill-[var(--vp-c-brand-next)]',
          className
        )}
      />
      <p className="where:(p-[1em] color-[var(--vp-c-brand-next)]) text-lg">
        {message ?? '加载中……'}
      </p>
    </div>
  )
}

/*
// 使用 unocss animate-spin 代替
export const Spin = styled(SvgIcon)`
  animation: spin 1s linear infinite;
  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`
*/
