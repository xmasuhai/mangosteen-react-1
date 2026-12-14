import React from 'react'
import { router } from '@/route/router.tsx'
import { RouterProvider } from 'react-router-dom'

interface Props {
  className?: string
}

/**
 * @Description: 根组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-14 22:43:41
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-14 22:46:53
 * @FilePath: src/App.tsx
 */
export const App: React.FC<Props> = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}
