import { create } from 'zustand'
import { formValidate } from '@/lib/validator/formValidate'
import { withDevtoolsBridge } from 'zustand-devtools-bridge'
import type {
  FormErrorsType,
  FormRules,
  FormValidatingData,
} from '@/lib/validator/formValidateTypes.ts'

export type FormStore<TData, TForm extends FormValidatingData> = {
  data: TData
  error: FormErrorsType<TForm>
  setData: (data: Partial<TData>) => void
  setError: (error: Partial<FormErrorsType<TForm>>) => void
  clearError: (key?: keyof TForm) => void
  revalidateFormItems: <T extends TForm>(
    formData: Partial<T>,
    formRules: FormRules<T>,
    lastError?: FormErrorsType<T>
  ) => void
}

export function createFormStore<TData, TForm extends FormValidatingData>(options: {
  genInitData: () => TData
  genInitError: () => FormErrorsType<TForm>
  mode: 'create' | 'edit'
}) {
  return create<FormStore<TData, TForm>>()(
    withDevtoolsBridge(
      (set, get) => ({
        data: options.genInitData(),
        error: options.genInitError(),
        setData: (data: Partial<TData>) => {
          set((state) => ({
            ...state,
            data: { ...state.data, ...data },
          }))
        },
        setError: (error: Partial<FormErrorsType<TForm>>) => {
          set((state) => ({
            ...state,
            error: { ...state.error, ...error },
          }))
        },
        clearError: (key?: keyof TForm) => {
          set((state) => ({
            ...state,
            error: key ? { ...state.error, [key]: [] } : options.genInitError(),
          }))
        },
        revalidateFormItems: <T extends TForm>(
          formData: Partial<T>,
          formRules: FormRules<T>,
          lastError?: FormErrorsType<T>
        ) => {
          get().clearError()
          const keys = Object.keys(formData ?? {})
          const validatingRules = formRules.filter((rule) => keys.includes(String(rule.key)))
          const formError = formValidate(formData, validatingRules)
          get().setError({ ...lastError, ...formError } as Partial<FormErrorsType<TForm>>)
        },
      }),
      options.mode
        ? {
            name: `tag-${options.mode}-form`,
            enabled: import.meta.env.DEV,
          }
        : { enabled: false }
    )
  )
}
