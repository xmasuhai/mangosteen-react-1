import { createFormStore } from './createFormStore'

export type SignInFormData = { email: string; code: string }

const genInitData = () => ({ email: 'xmasuhai@163.com', code: '' })
const genInitError = () => ({ email: [], code: [] })

export const useSignInStore = createFormStore<SignInFormData, SignInFormData>({
  genInitData,
  genInitError,
  mode: 'create',
})
