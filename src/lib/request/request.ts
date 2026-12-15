import type { JSONValue } from '@/global'
import { axiosInstance } from '@/lib/request/axiosInstances'
import { type AxiosRequestConfig } from 'axios'
import { useContext } from 'react'
import { LoadingContext } from '@/components/context/LoadingContext.ts'

export const request = {
  get: <T extends unknown>(path: string, config?: AxiosRequestConfig<any, any>) => {
    return axiosInstance.get<T>(path, config).finally()
  },
  post: <T extends unknown>(path: string, data?: JSONValue) => {
    return axiosInstance.post<T>(path, data)
  },
  patch: () => {},
  delete: () => {},
}

type RequestOptions = {
  ifShowLoading?: boolean
}

/**
 * @Description: 请求钩子
 * @Description: 自带加载状态选项参数
 * @Author: xmasuhai
 * @Date: 2026-11-16 17:32:19
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 17:45:28
 * @FilePath: src/lib/request/request.ts
 */
export const useRequest = ({ ifShowLoading = false }: RequestOptions) => {
  const { showPopup, hidePopup } = useContext(LoadingContext)
  return {
    get: <T extends unknown>(path: string, config?: AxiosRequestConfig<any, any>) => {
      ifShowLoading && showPopup()
      return axiosInstance.get<T>(path, config).finally(() => ifShowLoading && hidePopup())
    },
    post: <T extends unknown>(path: string, data?: JSONValue) => {
      ifShowLoading && showPopup()
      return axiosInstance.post<T>(path, data).finally(() => ifShowLoading && hidePopup())
    },
    patch: () => {},
    delete: () => {},
  }
}
