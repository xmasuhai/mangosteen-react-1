import { type SignInFormData, useSignInStore } from '@/stores/useSignInStore.ts'
import type { FormErrorsType, FormRules } from '@/lib/validator/formValidateTypes.ts'
import { hasError } from '@/lib/validator/formValidateTools.ts'
import { request } from '@/lib/request/request.ts'
import type { AxiosError } from 'axios'
import { responseErrorHandler } from '@/lib/request/responseErrorHandler.ts'
import { useNavigate } from 'react-router-dom'
import type { SubmitEventHandler } from 'react'
import { useGlobalHintsBus } from '@/hooks/useGlobalHintsBus.ts'
import { useNanoEvent } from '@/hooks/useNanoEvent.tsx'
import { signInListener } from '@/modules/sign_in/signInListener.ts'
import { usePopup } from '@/hooks/usePopup.tsx'
import { InLoading } from '@/components/InLoading.tsx'
import { cn } from 'cn'

type SignInOperators = {
  signInRules: FormRules<SignInFormData>
}

/**
 * @Description: 登录页操作
 * @Author: xmasuhai
 * @Date: 2026-12-11 22:10:45
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 16:04:49
 * @FilePath: src/modules/sign_in/useSignInOperators.tsx
 */
export const useSignInOperators = ({ signInRules }: SignInOperators) => {
  const {
    data: lastData,
    error: lastError,
    setData,
    setError,
    clearError,
    revalidateFormItems,
  } = useSignInStore()

  const onChangeEmail = (value: string) => {
    setData({
      ...lastData,
      email: value,
    })
  }
  const onBlurEmail = () => {
    revalidateFormItems<SignInFormData>({ email: lastData.email }, signInRules, lastError)
  }
  const onFocusEmail = () => {
    clearError('email')
  }

  const onChangeCode = (value: string) => {
    setData({
      ...lastData,
      code: value,
    })
  }
  const onBlurCode = () => {
    revalidateFormItems<SignInFormData>({ code: lastData.code }, signInRules, lastError)
  }
  const onFocusCode = () => {
    clearError('code')
  }

  const { popup, showPopup, hidePopup } = usePopup({
    children: <InLoading className={cn('size-[2em]')} />,
    position: 'center',
  })
  const requestValidationCode = () => {
    /* 验证邮箱格式是否正确 */
    revalidateFormItems<SignInFormData>({ email: lastData.email }, signInRules, lastError)
    if (hasError(lastError)) {
      // promise 错误必须抛出；否则 return undefined 会被认为是成功
      throw new Error('表单出错')
    }
    showPopup()
    return request
      .post('/validation_codes', {
        email: lastData.email,
      })
      .finally(() => {
        hidePopup()
      })
  }

  const onSubmitError = async (error: AxiosError<{ errors: FormErrorsType<typeof lastData> }>) => {
    if (error.response) {
      await responseErrorHandler({ error, setError })
    }
    throw error
  }

  useNanoEvent('validation_code_hint', () =>
    signInListener({ type: 'success', message: '成功发送验证码，请查收' })
  )
  useNanoEvent('sign_in_hint', () => signInListener({ type: 'success', message: '登录成功' }))
  useNanoEvent('error_jwt_hint', () => signInListener({ type: 'error', message: '无效登录凭证' }))
  const { throttledEmit } = useGlobalHintsBus()

  const nav = useNavigate()
  const onSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault()
    revalidateFormItems<SignInFormData>(lastData, signInRules, lastError)
    // 注意过期的闭包 lastData、lastError 都是闭包，不能直接使用，需要用 useSignInStore.getState() 获取最新状态
    const freshError = useSignInStore.getState().error
    const freshData = useSignInStore.getState().data
    if (!hasError(freshError)) {
      const response = await request
        .post<{ jwt: string }>('/session', freshData)
        .catch(onSubmitError)
      if (!response.data.jwt) {
        throttledEmit('error_jwt_hint')
        return
      }
      window.localStorage.setItem('jwt', response.data.jwt)
      throttledEmit('sign_in_hint')
      // await nav('/home')
    }
  }

  return {
    popup,
    onChangeEmail,
    onBlurEmail,
    onFocusEmail,
    onChangeCode,
    onBlurCode,
    onFocusCode,
    requestValidationCode,
    onSubmit,
    lastData,
    lastError,
  }
}
