import React from 'react'
import { Navigate, useLocation, useRouteError } from 'react-router-dom'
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
 * @LastEditTime: 2026-12-17 22:54:50
 * @FilePath: src/pages/errors/ItemsPageError.tsx
 */
export const ItemsPageError: React.FC<Props> = ({ className }) => {
  const error = useRouteError() as AxiosError
  const locationObj = useLocation()
  const pathname = locationObj.pathname
  const seachParamsStr = locationObj.search
  const encodedFrom = encodeURIComponent(`${pathname}${seachParamsStr}`)

  if (error instanceof ErrorUnauthorized) {
    return <Navigate to={`/sign_in?from=${encodedFrom}`} />
  } else if (error instanceof ErrorEmptyData) {
    return <Navigate replace to="/home" />
  }

  return <div className={className}>出错了</div>
}
