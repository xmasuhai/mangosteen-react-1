import type { JSONValue } from '@/global'

/**
 * @Description: 表单类型
 * @Author: xmasuhai
 * @Date: 2026-12-08 16:53:54
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 17:21:59
 * @FilePath: src/lib/validator/formValidateTypes.ts
 */

interface FormValidatingData {
  [key: string]: JSONValue
}

/**
 * 表单规则对象类型
 * 后续可自定义添加更多类型 Xxx
 * 需要同时自定义添加该类型对应的验证函数 validateXxx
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

/**
 * 通过 T, K 准确地收窄 FormRule 类型为某个具体的 'required' | 'pattern' | ... 表单规则
 * @example: ExactValidatorRuleType<T, 'required'> 收窄为 'required' 对应的 FormRule 类型
 **/
type ExactValidatorRuleType<T extends FormValidatingData, K extends FormRule<T>['type']> = Extract<
  FormRule<T>,
  { type: K }
>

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

export type {
  FormValidatingData,
  FormRule,
  FormRules,
  FormErrorsType,
  ExactValidatorRuleType,
  ValidatorMap,
}
