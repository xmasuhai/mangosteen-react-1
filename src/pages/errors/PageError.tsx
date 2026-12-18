import React from 'react'
import { Navigate, useLocation, useRouteError } from 'react-router-dom'
import { genSignInRedirectPathWithFromSearchField } from '@/lib/helpers/genSignInRedirectPathWithFromSearchField.ts'
import { ErrorEmptyData, ErrorUnauthorized } from '@/lib/request/RequestErrors.ts'

interface Props {
  className?: string
}

/**
 * @Description: 通用错误页面
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-18 15:46:22
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 16:04:03
 * @FilePath: src/pages/errors/PageError.tsx
 */
export const PageError: React.FC<Props> = ({ className }) => {
  const error = useRouteError() as Error
  const locationObj = useLocation()
  // 带 from 查询字段的登录重定向路径
  const signInRedirectPathWithFromSearchField =
    genSignInRedirectPathWithFromSearchField(locationObj)
  if (error instanceof ErrorUnauthorized) {
    return <Navigate to={signInRedirectPathWithFromSearchField} />
  } else if (error instanceof ErrorEmptyData) {
    return <Navigate replace to="/home" />
  }

  return <div className={className}>未知错误</div>
}
