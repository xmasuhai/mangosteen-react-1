import type { JSONValue } from '@/global'
import { axiosInstance } from '@/lib/request/axiosInstances'
import { type AxiosError, type AxiosRequestConfig } from 'axios'
import { useLoadingStore } from '@/stores/useLoadingStore.ts'
import { useNanoEvent } from '@/hooks/useNanoEvent.tsx'
import { errorResponseListener } from '@/lib/request/errorResponseListener.ts'
import { useNavigate } from 'react-router-dom'
import { useGlobalHintsBus } from '@/hooks/useGlobalHintsBus.ts'

type RequestOptions = {
  ifShowLoading?: boolean
  ifHandleError?: boolean
}

const { throttledEmit } = useGlobalHintsBus()

/**
 * @Description: 请求钩子
 * @Description: 自带加载状态选项参数
 * @Author: xmasuhai
 * @Date: 2026-11-16 17:32:19
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-16 18:11:00
 * @FilePath: src/lib/request/useRequest.ts
 */
export const useRequest = (requestOptions?: RequestOptions) => {
  const { ifShowLoading, ifHandleError } = requestOptions ?? {
    ifShowLoading: false,
    ifHandleError: false,
  }
  const { setVisible } = useLoadingStore()
  // 注册监听响应错误处理提示事件
  useNanoEvent('error_hint', errorResponseListener)
  const nav = useNavigate()
  const onError = (error: AxiosError) => {
    if (!error?.response || !ifHandleError) {
      throw error
    }
    const { status } = error.response
    const handlerMap: Record<number | string, void | (() => void)> = {
      // 统一处理未登录跳转登录页面逻辑
      401: () => void nav('/sign_in'),
      402: () => throttledEmit('error_hint', { text: '请付费' }),
      403: () => void 0,
      429: () => void 0,
      unknown: () => throttledEmit('error_hint'),
    }
    ;(handlerMap[status] ?? handlerMap['unknown'])?.()
    throw error
  }

  return {
    get: <T extends unknown>(path: string, config?: AxiosRequestConfig<any, any>) => {
      ifShowLoading && setVisible(true)
      return axiosInstance
        .get<T>(path, config)
        .catch(onError)
        .finally(() => ifShowLoading && setVisible(false))
    },
    post: <T extends unknown>(path: string, data?: JSONValue) => {
      ifShowLoading && setVisible(true)
      return axiosInstance
        .post<T>(path, data)
        .catch(onError)
        .finally(() => ifShowLoading && setVisible(false))
    },
    // patch: () => {},
    // delete: () => {},
  }
}
