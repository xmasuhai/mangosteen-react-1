import { cn } from 'cn'
import React from 'react'
import { useGlobalHintsBus } from '@/hooks/useGlobalHintsBus.ts'
import type { AxiosResponse } from 'axios'

interface Props {
  // 仅用作区分 FormItemType 类型
  type?: 'validateCodeSend'
  className?: string
  value?: string
  errorHint?: string
  onChange?: (code: string) => void
  onBlur?: () => void
  onFocus?: () => void
  onClickSendCode?: () => void
  requestValidationCode?: () => Promise<AxiosResponse<unknown>> | undefined
  isSending?: boolean
  countDown?: number
}

export const InputValidateCodeSend: React.FC<Props> = ({
  className,
  value,
  errorHint,
  onChange,
  onBlur,
  onFocus,
  requestValidationCode,
  onClickSendCode,
}) => {
  const inputType = 'text'
  const labelForId = `form-item-${inputType}-sms-code`
  const { throttledEmit } = useGlobalHintsBus()

  const onClickSendValidationCode = () => {
    onClickSendCode?.()
    if (!requestValidationCode) {
      return
    }
    requestValidationCode?.().then(
      // 开始倒计时
      () => {
        throttledEmit('validation_code_hint')
      },
      // 请求失败
      () => {}
    )
    // 开始倒计时
  }
  return (
    <section className={cn('form-item-sc', className)}>
      <label htmlFor={labelForId} className="form-label-sc">
        验证码：
      </label>
      <div className="form-item-content-sc">
        <input
          type={inputType}
          id={labelForId}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onBlur={onBlur}
          onFocus={onFocus}
          placeholder="六位数字"
          className={cn(
            'form-input-text-sc w-[9em]',
            errorHint ? 'b-[var(--error-color)]' : 'b-[var(--input-border-color)]'
          )}
        />
        <button type="button" onClick={onClickSendValidationCode} className="grow-1 form-btn-sc">
          发送验证码
        </button>
      </div>
      {<span className="form-item-error-sc w-fit buzz">{errorHint ?? <>&nbsp;</>}</span>}
    </section>
  )
}
