import type { JSONValue } from '@/global'

interface FormValidatingData {
  [key: string]: JSONValue
}

/**
 * 表单规则对象类型
 * 后续可自定义添加更多类型
 * 通过 ExactValidatorRuleType<T, 'required' | ...> 收窄为更精确类型
 **/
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

const skipEmpty = (value: JSONValue, validate: () => string[]): string[] =>
  isEmpty(value) ? [] : validate()

/**
 * 通过 T, K 准确地收窄 FormRule 类型为某个具体的 'required' | 'pattern' | ... 表单规则
 * @example: ExactValidatorRuleType<T, 'required'> 收窄为 'required' 对应的 FormRule 类型
 **/
type ExactValidatorRuleType<T extends FormValidatingData, K extends FormRule<T>['type']> = Extract<
  FormRule<T>,
  { type: K }
>

/** 必要 */
const validateRequired = <T extends FormValidatingData>(
  rule: ExactValidatorRuleType<T, 'required'>,
  value: JSONValue
): string[] => (isEmpty(value) ? [rule.message] : [])

/** 符合正则 */
const validatePattern = <T extends FormValidatingData>(
  rule: ExactValidatorRuleType<T, 'pattern'>,
  value: JSONValue
): string[] => skipEmpty(value, () => (rule.regexp.test(value as string) ? [] : [rule.message]))

const validateNotEqual = <T extends FormValidatingData>(
  rule: Extract<FormRule<T>, { type: 'notEqual' }>,
  value: JSONValue
): string[] => skipEmpty(value, () => (value !== rule.value ? [rule.message] : []))

/** 验证数字位数、字符长度 */
const validateLength = <T extends FormValidatingData>(
  rule: Extract<FormRule<T>, { type: 'length' }>,
  value: JSONValue
): string[] =>
  skipEmpty(value, () => {
    const messages: string[] = []
    const length = (value as string | number).toString().length
    if (rule.min !== undefined && length < rule.min) {
      messages.push(rule.message)
    }
    if (rule.max !== undefined && length > rule.max) {
      messages.push(rule.message)
    }
    return messages
  })

const validateChinese = <T extends FormValidatingData>(
  rule: Extract<FormRule<T>, { type: 'chinese' }>,
  value: JSONValue
): string[] =>
  skipEmpty(value, () =>
    /^[\u4e00-\u9fa5]+$/.test((value as string)!.toString()) ? [] : [rule.message]
  )

const validateEqualField = <T extends FormValidatingData>(
  rule: Extract<FormRule<T>, { type: 'equalField' }>,
  value: JSONValue,
  formData: Partial<T>
): string[] => skipEmpty(value, () => (value !== formData[rule.field] ? [rule.message] : []))

/**
 * 验证器-方法映射
 * { ['required' | 'pattern' | ...]: () => string[]
 **/
type ValidatorMap<T extends FormValidatingData> = {
  [K in FormRule<T>['type']]: (
    rule: ExactValidatorRuleType<T, K>,
    value: JSONValue,
    formData: Partial<T>
  ) => string[]
}

const validators = {
  required: validateRequired<FormValidatingData>,
  pattern: validatePattern<FormValidatingData>,
  notEqual: validateNotEqual<FormValidatingData>,
  length: validateLength<FormValidatingData>,
  chinese: validateChinese<FormValidatingData>,
  equalField: validateEqualField<FormValidatingData>,
} satisfies ValidatorMap<FormValidatingData>

const genErrorMessageArrByValidateRule = <
  T extends FormValidatingData,
  K extends FormRule<T>['type'],
>(
  rule: ExactValidatorRuleType<T, K>,
  value: JSONValue,
  formData: Partial<T>
): string[] => {
  if (!Object.hasOwn(validators, rule.type)) {
    return []
  }
  // rule as never 防止报参数类型不兼容，对应关系由代码结构保证
  return validators[rule.type](rule as never, value, formData)
}

/**
 * @Description: 验证表单
 * @return: 结构化错误提示 { [key: string]: string[]}，与后端返回数据结构一致
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-18 22:02:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 16:11:47
 * @FilePath: src/lib/validator/formValidate.ts
 */
export const formValidate = <T extends FormValidatingData>(
  formData: Partial<T>,
  rules: FormRules<T>
): FormErrorsType<T> => {
  const errorHash: FormErrorsType<T> = {}

  rules.forEach((rule) => {
    const { key } = rule
    const value = formData[key] ?? ''
    const messages = genErrorMessageArrByValidateRule(rule, value, formData)

    if (messages.length > 0) {
      errorHash[key] ??= []
      errorHash[key].push(...messages)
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
