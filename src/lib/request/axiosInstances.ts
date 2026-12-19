import axios, { type AxiosError } from 'axios'
import { responseErrorHandler } from '@/lib/request/responseErrorHandler.ts'
import { type HintPayload, useGlobalHintsBus } from '@/hooks/useGlobalHintsBus.ts'

const { throttledEmit } = useGlobalHintsBus()

// 静态配置项直接用 defaults 配置
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL
axios.defaults.headers.post['Content-Type'] = 'application/json'
axios.defaults.timeout = 2500
// 不可写到默认配置中 axios.defaults.headers.common.Authorization = AUTH_TOKEN

export const axiosInstance = axios.create({
  // headers: { 'X-Custom-Header': 'fooBar' },
})

axiosInstance.interceptors.request.use(
  (config) => {
    const jwt = window.localStorage.getItem('jwt') ?? ''
    config.headers = config.headers ?? {}
    if (jwt) {
      config.headers.Authorization = `Bearer ${jwt}`
    }
    return config
  },
  // throw err
  (err: AxiosError) => Promise.reject(err)
)

axiosInstance.interceptors.response.use(
  (response) => {
    console.log('interceptors.response_______________________')
    console.log(response)
    console.log('_______________________interceptors.response')
    return response
  },
  async (error) => {
    if (!error.response) {
      throw error
    }
    const axiosError = error as AxiosError<unknown>
    const errorHandler = (hint?: HintPayload) => throttledEmit('error_hint', hint)
    await responseErrorHandler({ error: axiosError, errorHandler })
    return Promise.reject(error)
  }
)
