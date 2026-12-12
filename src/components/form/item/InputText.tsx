import type { InputType } from '@/components/form/item/FormItemType'
import { cn } from 'cn'
import React from 'react'

interface Props {
  // 仅用作区分 FormItemType 类型
  type?: 'input'
  className?: string
  inputClassName?: string
  ifUseLabelTag?: boolean
  // for 属性，用于内部 input 标签 id 属性联动
  labelFor?: string
  label?: string
  hasLabelColon?: boolean
  errorHint?: string
  hasErrorPlaceholder?: boolean
  placeholder?: string
  inputType?: InputType
  value?: string
  onChange?: (value: string) => void
  onBlur?: () => void
  onFocus?: () => void
  sideChildren?: React.ReactNode
}

export const InputText: React.FC<Props> = ({
  className,
  inputClassName,
  label,
  labelFor,
  hasLabelColon = true,
  ifUseLabelTag,
  errorHint,
  hasErrorPlaceholder = true,
  placeholder,
  inputType = 'text',
  value,
  onChange,
  onBlur,
  onFocus,
  sideChildren,
}) => {
  const labelForId = labelFor && `form-item-${inputType}-${labelFor}`
  const labelChildren = (
    <>
      {label}
      {hasLabelColon ? '：' : ''}
    </>
  )
  const labelTag = ifUseLabelTag ? (
    <label {...(labelForId ? { htmlFor: labelForId } : {})} className="form-label-sc">
      {labelChildren}
    </label>
  ) : (
    <div className="form-label-sc">{labelChildren}</div>
  )

  return (
    <section className={cn('form-item-sc', className)}>
      {label && labelTag}
      <div className="form-item-content-sc">
        <input
          id={labelForId}
          type={inputType}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onBlur={onBlur}
          onFocus={onFocus}
          placeholder={placeholder}
          className={cn(
            'form-input-text-sc',
            errorHint ? 'b-[var(--error-color)]' : 'b-[var(--input-border-color)]',
            inputClassName
          )}
        />
        {sideChildren}
      </div>
      {(errorHint || hasErrorPlaceholder) && (
        <span className={cn(errorHint ? 'form-item-error-sc buzz w-fit' : '')}>
          {errorHint ?? <>&nbsp;</>}
        </span>
      )}
    </section>
  )
}
