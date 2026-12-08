import type { JSONValue } from '@/global'

interface FormValidatingData {
  [key: string]: JSONValue
}

type FormRule<T extends FormValidatingData> = {
  key: keyof T
  message: string
} & (
  | { type: 'required'; required: boolean }
  | { type: 'chinese' }
  | { type: 'pattern'; regexp: RegExp }
  | { type: 'notEqual'; value: JSONValue }
  | { type: 'equalField'; field: keyof T }
  | { type: 'length'; min?: number; max?: number }
)
type FormRules<T extends FormValidatingData> = FormRule<T>[]
type FormErrorsType<T extends FormValidatingData> = { [k in keyof T]?: string[] }

export type { FormValidatingData, FormRule, FormRules, FormErrorsType }

/**
 * @Description: 验证表单
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-18 22:02:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 13:21:52
 * @FilePath: src/lib/validator/formValidate.ts
 */
export const formValidate = <T extends FormValidatingData>(
  formData: Partial<T>,
  rules: FormRules<T>
): FormErrorsType<T> => {
  const errorHash: FormErrorsType<T> = {}

  rules.forEach((rule) => {
    const { key, message } = rule
    const pushMsgToErrorHash = () => {
      errorHash[key] ??= []
      errorHash[key].push(message)
    }
    const value = formData[key] ?? ''

    switch (rule.type) {
      case 'required':
        if (isEmpty(value)) {
          pushMsgToErrorHash()
        }
        break
      case 'pattern':
        if (!isEmpty(value) && !rule.regexp.test(value!.toString())) {
          pushMsgToErrorHash()
        }
        break
      case 'notEqual':
        if (!isEmpty(value) && value !== rule.value) {
          pushMsgToErrorHash()
        }
        break
      case 'length':
        if (isEmpty(value)) {
          break
        }
        if (rule.min !== undefined && value!.toString().length < rule.min) {
          pushMsgToErrorHash()
        }
        if (rule.max !== undefined && value!.toString().length > rule.max) {
          pushMsgToErrorHash()
        }
        break
      case 'chinese':
        if (!isEmpty(value) && !/^[\u4e00-\u9fa5]+$/.test(value!.toString())) {
          pushMsgToErrorHash()
        }
        break
      case 'equalField':
        if (!isEmpty(value) && value !== formData[rule.field]) {
          pushMsgToErrorHash()
        }
        break
      default:
        return
    }
  })
  return errorHash
}

export function isEmpty(value: JSONValue) {
  if (typeof value === 'object' && value !== null) {
    return false
  }
  return [null, undefined, ''].includes(value?.toString())
}

export function hasError(errors: Record<string, string[]>) {
  // return Object.values(errors)
  // .reduce((result, value) => result + value.length, 0) > 0
  if (!errors || Object.keys(errors).length === 0) {
    return false
  }
  let result = false
  for (const key in errors) {
    if (errors[key] && errors[key].length > 0) {
      result = true
      break
    }
  }
  return result
}
