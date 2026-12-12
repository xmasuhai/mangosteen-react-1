import type { FormItemType, FormItemTypeProps } from '@/components/form/item/FormItemType.ts'
import { InputEmoji } from '@/components/form/item/InputEmoji'
import { InputText } from '@/components/form/item/InputText'
import { InputValidateCodeSend } from '@/components/form/item/InputValidateCodeSend'
import { OptionSelector } from '@/components/form/item/OptionSelector'

interface Props<T extends FormItemType, U extends string | number = string> {
  className?: string
  formItemType: T
  formItemTypeProps: FormItemTypeProps<T, U>
}

/**
 * @Description: 表单项组件
 * @Description: 泛型组件 export function Xxx<T>(props: Props<T>) {}
 * @Description: 仅渲染各个类型的表单项，提供表单项类型、属性；
 * @Description: 仅传参，不提供各表单项内部逻辑；方便任意扩展表单项类型
 * @Author: xmasuhai
 * @Date: 2026-11-18 11:20:27
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-12 15:40:01
 * @FilePath: src/components/form/item/FormItem.tsx
 */
export function FormItem<T extends FormItemType, U extends string | number = string>(
  props: Props<T, U>
) {
  const { className, formItemType, formItemTypeProps } = props
  const renderContent = () => {
    // TS 在 switch (formItemType) 中不会把泛型 T 缩窄为字面量
    // 因此 formItemTypeProps 仍为联合类型
    // 展开到各具体组件时 value 等属性类型不兼容
    // 在各分支断言为对应字面量类型的 props
    switch (formItemType) {
      case 'input':
        return (
          <InputText
            type={formItemType}
            {...(formItemTypeProps as FormItemTypeProps<'input'>)}
            className={className}
          />
        )
      case 'emoji':
        return (
          <InputEmoji
            type={formItemType}
            {...(formItemTypeProps as FormItemTypeProps<'emoji'>)}
            className={className}
          />
        )
      case 'validateCodeSend':
        return (
          <InputValidateCodeSend
            type={formItemType}
            {...(formItemTypeProps as FormItemTypeProps<'validateCodeSend'>)}
            className={className}
          />
        )
      case 'optionSelector':
        return (
          <OptionSelector<U>
            type={formItemType}
            {...(formItemTypeProps as FormItemTypeProps<'optionSelector', U>)}
            className={className}
          />
        )
      default:
        return null
    }
  }
  return <>{renderContent()}</>
}
