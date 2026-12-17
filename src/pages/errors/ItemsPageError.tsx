import React from 'react'
import { Navigate, useRouteError } from 'react-router-dom'
import type { AxiosError } from 'axios'
import { ErrorEmptyData, ErrorUnauthorized } from '@/lib/request/RequestErrors.ts'

interface Props {
  className?: string
}

/**
 * @Description: 账目列表路由错误中转页组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-16 22:54:45
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-17 16:40:47
 * @FilePath: src/pages/errors/ItemsPageError.tsx
 */
export const ItemsPageError: React.FC<Props> = ({ className }) => {
  const error = useRouteError() as AxiosError
  if (error instanceof ErrorUnauthorized) {
    return <Navigate to="/sign_in" />
  } else if (error instanceof ErrorEmptyData) {
    return <Navigate replace to="/home" />
  }
  return <div className={className}>出错了</div>
}
