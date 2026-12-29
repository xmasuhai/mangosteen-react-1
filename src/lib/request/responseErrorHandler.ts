import type { AxiosError } from 'axios'
import type { FormErrorsType, FormValidatingData } from '@/lib/validator/formValidateTypes.ts'
import type { GenNotifier } from '@/lib/helpers/genNotifier.ts'
// import { useGlobalHintsBus } from '@/hooks/useGlobalHintsBus.ts'

type ErrorHandlerOptions = {
  error: AxiosError
  setError?: (errors: FormErrorsType<FormValidatingData>) => void
  errorHandler?: ((errors?: AxiosError<FormValidatingData>) => void) | GenNotifier
}

// const { throttledEmit } = useGlobalHintsBus()

/**
 * @Description: 统一响应处理，交由表单错误合并回调处理
 * @Description: 422，交由表单错误合并回调处理
 * @Description: 429, 401, 402，后端返回提示文字，字段暂定为 reason
 * @Author: xmasuhai
 * @Date: 2026-12-09 22:17:00
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-29 15:53:40
 * @FilePath: src/lib/request/responseErrorHandler.ts
 */
export const responseErrorHandler = async <T extends FormValidatingData>({
  error,
  setError,
  errorHandler,
}: ErrorHandlerOptions) => {
  if (error?.response) {
    const axiosError = error as AxiosError<T>
    const errors = axiosError?.response?.data?.errors as Partial<FormErrorsType<T>>
    // 表单传参错误
    if (error?.response?.status === 422 && errors) {
      setError?.(errors)
      void errorHandler?.(axiosError)
    }
    // 直接使用后端返回提示文字，发布提示事件
    if ([429, 401, 402, 422].includes(axiosError.response?.status as number)) {
      const errorText = axiosError?.response?.data?.reason as string
      await (errorHandler as GenNotifier)?.({ type: 'error', message: errorText })
    }
  }

  // console.log('responseErrorHandler AxiosError_______________________')
  // console.log(error)
  // console.log(error.response)
  // console.log('_______________________responseErrorHandler AxiosError')

  // throw error
  return Promise.reject(error)
}
