import type { JSONValue } from '@/global'
import { axiosInstance } from '@/lib/request/axiosInstances'
import { type AxiosRequestConfig } from 'axios'

export const request = {
  get: <T extends unknown>(path: string, config?: AxiosRequestConfig<any, any>) => {
    return axiosInstance.get<T>(path, config)
  },
  post: <T extends unknown>(path: string, data?: JSONValue) => {
    return axiosInstance.post<T>(path, data)
  },
  patch: () => {},
  delete: () => {},
}
