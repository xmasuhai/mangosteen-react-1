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
 * @Author: xmasuhai
 * @Date: 2026-12-09 22:17:00
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 23:30:45
 * @FilePath: src/lib/request/responseErrorHandler.ts
 */
export const responseErrorHandler = async ({
  error,
  setError,
  errorHandler,
}: ErrorHandlerOptions) => {
  if (error?.response) {
    const axiosError = error as AxiosError<FormValidatingData>
    const errors = axiosError?.response?.data?.errors as Partial<FormErrorsType<FormValidatingData>>
    // 表单传参错误
    if (error?.response?.status === 422 && errors) {
      setError?.(errors)
      void errorHandler?.(axiosError)
    }
    if ([429, 401].includes(axiosError.response?.status as number)) {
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
