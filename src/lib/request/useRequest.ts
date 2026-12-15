import type { JSONValue } from '@/global'
import { axiosInstance } from '@/lib/request/axiosInstances'
import { type AxiosRequestConfig } from 'axios'
import { useLoadingStore } from '@/stores/useLoadingStore.ts'

type RequestOptions = {
  ifShowLoading?: boolean
}

/**
 * @Description: 请求钩子
 * @Description: 自带加载状态选项参数
 * @Author: xmasuhai
 * @Date: 2026-11-16 17:32:19
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 22:17:06
 * @FilePath: src/lib/request/useRequest.ts
 */
export const useRequest = (requestOptions?: RequestOptions) => {
  const { ifShowLoading } = requestOptions ?? { ifShowLoading: false }
  const { setVisible } = useLoadingStore()
  return {
    get: <T extends unknown>(path: string, config?: AxiosRequestConfig<any, any>) => {
      ifShowLoading && setVisible(true)
      return axiosInstance.get<T>(path, config).finally(() => ifShowLoading && setVisible(false))
    },
    post: <T extends unknown>(path: string, data?: JSONValue) => {
      ifShowLoading && setVisible(true)
      return axiosInstance.post<T>(path, data).finally(() => ifShowLoading && setVisible(false))
    },
    patch: () => {},
    delete: () => {},
  }
}
