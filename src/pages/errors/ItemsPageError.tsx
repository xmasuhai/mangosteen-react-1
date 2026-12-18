import React from 'react'
import { Navigate, useLocation, useRouteError } from 'react-router-dom'
import type { AxiosError } from 'axios'
import { ErrorEmptyData, ErrorUnauthorized } from '@/lib/request/RequestErrors.ts'
import { genSignInRedirectPathWithFromSearchField } from '@/lib/helpers/genSignInRedirectPathWithFromSearchField.ts'

interface Props {
  className?: string
}

/**
 * @Description: 账目列表路由错误中转页组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-16 22:54:45
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 15:31:14
 * @FilePath: src/pages/errors/ItemsPageError.tsx
 */
export const ItemsPageError: React.FC<Props> = ({ className }) => {
  const error = useRouteError() as AxiosError
  const locationObj = useLocation()
  // 带 from 查询字段的登录重定向路径
  const signInRedirectPathWithFromSearchField =
    genSignInRedirectPathWithFromSearchField(locationObj)

  if (error instanceof ErrorUnauthorized) {
    return <Navigate to={signInRedirectPathWithFromSearchField} />
  } else if (error instanceof ErrorEmptyData) {
    return <Navigate replace to="/home" />
  }

  return <div className={className}>出错了</div>
}
