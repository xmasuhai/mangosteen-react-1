import { createFormStore } from './createFormStore'

export type SignInFormData = { email: string; code: string }

const genInitData = () => ({
  email: 'xmasuhai@163.com',
  code: import.meta.env.VITE_DEMO_VALIDATION_CODE ?? '',
})
const genInitError = () => ({ email: [], code: [] })

export const useSignInStore = createFormStore<SignInFormData, SignInFormData>({
  genInitData,
  genInitError,
  mode: 'create',
})
