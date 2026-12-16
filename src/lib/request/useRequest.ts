import type { JSONValue } from '@/global'
import { axiosInstance } from '@/lib/request/axiosInstances'
import { type AxiosError, type AxiosRequestConfig } from 'axios'
import { useLoadingStore } from '@/stores/useLoadingStore.ts'
import { useNanoEvent } from '@/hooks/useNanoEvent.tsx'
import { errorResponseListener } from '@/lib/request/errorResponseListener.ts'
import { useNavigate } from 'react-router-dom'
import { useApiErrorHandler } from '@/lib/request/errorHandlers.ts'

type RequestOptions = {
  ifShowLoading?: boolean
  ifHandleError?: boolean
}

/**
 * @Description: 请求钩子
 * @Description: 自带加载状态选项参数
 * @Author: xmasuhai
 * @Date: 2026-11-16 17:32:19
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-16 21:37:40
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
  const onError = useApiErrorHandler({
    navigate: useNavigate(),
    redirect: '/sign_in',
    ifHandleError,
  })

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
