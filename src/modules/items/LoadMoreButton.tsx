import React from 'react'
import { cn } from 'cn'
import { InLoading } from '@/components/InLoading.tsx'
import { BarButton } from '@/components/ui/BarButton.tsx'

interface Props {
  className?: string
  hasMore: boolean
  inLoadingState: boolean
  loadMore: () => void
}

/**
 * @Description: 账单列表加载更多按钮
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-14 21:28:38
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-14 21:59:10
 * @FilePath: src/modules/items/LoadMoreButton.tsx
 */
export const LoadMoreButton: React.FC<Props> = ({
  className,
  hasMore,
  inLoadingState,
  loadMore,
}) => {
  return (
    <li className={cn('px-1em pt-2em mb-2em text-center', className)}>
      <BarButton
        disabled={!hasMore || (inLoadingState && !hasMore)}
        onClick={loadMore}
        className={cn(
          'primary-btn flex items-center justify-center',
          hasMore && !inLoadingState ? '' : 'disabled'
        )}>
        <BtnContent hasMore={hasMore} inLoadingState={inLoadingState} />
      </BarButton>
    </li>
  )
}

const BtnContent: React.FC<{ hasMore: boolean; inLoadingState: boolean }> = ({
  hasMore,
  inLoadingState,
}) => (
  <>
    {!hasMore && !inLoadingState ? (
      '没有更多数据了'
    ) : inLoadingState ? (
      <InLoading
        direction="horizontal"
        hasRainbow={false}
        className="size-1em text-1em flex fill-white"
      />
    ) : (
      '加载更多'
    )}
  </>
)
