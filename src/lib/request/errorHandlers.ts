import { useNavigate } from 'react-router-dom'
import { useGlobalHintsBus } from '@/hooks/useGlobalHintsBus.ts'
import type { AxiosError } from 'axios'
import { ErrorUnauthorized } from '@/lib/request/RequestErrors.ts'

type Navigator = ReturnType<typeof useNavigate>
type HandleApiErrorParams = {
  error: AxiosError
  navigate?: Navigator
  redirect?: string // '/sign_in'
  ifHandleError?: boolean
}

const { throttledEmit } = useGlobalHintsBus()

/**
 * @Description: 供非 React 环境（如路由守卫 Loader）使用的纯函数版本
 * @Author: xmasuhai
 * @Date: 2026-12-16 21:04:52
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 15:54:00
 * @FilePath: src/lib/request/errorHandlers.ts
 */
export const handleApiError = ({
  error,
  navigate,
  redirect = '',
  ifHandleError = true,
}: HandleApiErrorParams) => {
  if (!error?.response || !redirect || !ifHandleError) throw error
  const { status } = error.response
  // 不可为 async 函数
  const unauthorizedHandler = () => {
    navigate ? void navigate?.(redirect, { replace: true }) : (window.location.href = redirect)
    throw new ErrorUnauthorized('未登录')
  }

  // 映射的回调函数不可为 async 函数；否则会不等映射逻辑执行完，直接执行最后的 throw error 抛出白板错误
  const errorHandlerMap: Record<number | string, void | (() => void)> = {
    401: () => unauthorizedHandler(),
    402: () => throttledEmit('error_hint', { text: '请付费' }),
    403: () => {},
    404: () => {},
    422: () => {},
    429: () => {},
    unknown: () => throttledEmit('error_hint'),
  }
  ;(errorHandlerMap[status] ?? errorHandlerMap['unknown'])?.()
  throw error
}

/**
 * @Description: React Hook 版本（useRequest 内部使用）
 * @Author: xmasuhai
 * @Date: 2026-12-16 21:04:52
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 15:54:00
 * @FilePath: src/lib/request/errorHandlers.ts
 */

export const useApiErrorHandler = ({
  navigate,
  redirect = '',
  ifHandleError = true,
}: Partial<HandleApiErrorParams>) => {
  return (error: AxiosError) => handleApiError({ error, navigate, redirect, ifHandleError })
}
