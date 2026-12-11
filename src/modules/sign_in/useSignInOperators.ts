import { type SignInFormData, useSignInStore } from '@/stores/useSignInStore.ts'
import type { FormRules } from '@/lib/validator/formValidateTypes.ts'

type SignInOperators = {
  signInRules: FormRules<SignInFormData>
}

/**
 * @Description: 登录页操作
 * @Author: xmasuhai
 * @Date: 2026-12-11 22:10:45
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-11 22:15:01
 * @FilePath: src/modules/sign_in/useSignInOperators.ts
 */
export const useSignInOperators = ({ signInRules }: SignInOperators) => {
  const {
    data: lastData,
    error: lastError,
    setData,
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

  return {
    onChangeEmail,
    onBlurEmail,
    onFocusEmail,
    onChangeCode,
    onBlurCode,
    onFocusCode,
  }
}
