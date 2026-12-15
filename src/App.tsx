import React, { useEffect } from 'react'
import { router } from '@/route/router.tsx'
import { RouterProvider } from 'react-router-dom'
import { usePopup } from '@/hooks/usePopup.tsx'
import { InLoading } from '@/components/InLoading.tsx'
import { cn } from 'cn'
import { useLoadingStore } from '@/stores/useLoadingStore.ts'

/**
 * @Description: 根组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-14 22:43:41
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 18:24:42
 * @FilePath: src/App.tsx
 */
export const App: React.FC = () => {
  const { visible } = useLoadingStore()
  const { popup, showPopup, hidePopup } = usePopup({
    children: <InLoading className={cn('size-[2em]')} />,
    position: 'center',
  })
  useEffect(() => {
    visible ? showPopup() : hidePopup()
  }, [visible, showPopup, hidePopup])
  return (
    <>
      <RouterProvider router={router} />
      {popup}
    </>
  )
}
