import type { JSONValue } from '@/global'
import type {
  ExactValidatorRuleType,
  FormErrorsType,
  FormRule,
  FormRules,
  FormValidatingData,
} from '@/lib/validator/formValidateTypes.ts'
import { formValidatorMap } from '@/lib/validator/formValidatorMap.ts'

/**
 * @Description: 根据验证规则生成错误提示数组
 * @param rule 验证规则
 * @param value 表单值
 * @param formData 表单数据
 * @return: messages: string[] 错误提示数组
 * @Author: xmasuhai <xmasuhai@163.com>
 * */
const genErrorMessageArrByValidateRule = <
  T extends FormValidatingData,
  K extends FormRule<T>['type'],
>(
  rule: ExactValidatorRuleType<T, K>,
  value: JSONValue,
  formData: Partial<T>
): string[] => {
  if (!Object.hasOwn(formValidatorMap, rule.type)) {
    return []
  }
  // rule as never 防止报参数类型不兼容，对应关系由代码结构保证
  return formValidatorMap[rule.type](rule as never, value, formData)
}

/**
 * @Description: 验证表单
 * @return: 结构化错误提示 { [key: string]: string[]}，与后端返回数据结构一致
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-10-18 22:02:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-08 17:34:12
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
