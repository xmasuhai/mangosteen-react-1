import React from 'react'
import { router } from '@/route/router.tsx'
import { RouterProvider } from 'react-router-dom'
import { usePopup } from '@/hooks/usePopup.tsx'
import { InLoading } from '@/components/InLoading.tsx'
import { cn } from 'cn'
import { LoadingContext } from '@/components/context/LoadingContext.ts'

interface Props {
  className?: string
}

/**
 * @Description: 根组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-14 22:43:41
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 16:59:49
 * @FilePath: src/App.tsx
 */
export const App: React.FC<Props> = () => {
  const { popup, showPopup, hidePopup } = usePopup({
    children: <InLoading className={cn('size-[2em]')} />,
    position: 'center',
  })
  return (
    <LoadingContext.Provider value={{ showPopup, hidePopup }}>
      <RouterProvider router={router} />
      {popup}
    </LoadingContext.Provider>
  )
}
