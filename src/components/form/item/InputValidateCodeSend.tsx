import { cn } from 'cn'
import React, { useEffect, useState } from 'react'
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
  countDown = 5,
}) => {
  const inputType = 'text'
  const labelForId = `form-item-${inputType}-sms-code`
  const { throttledEmit } = useGlobalHintsBus()
  const [isCounting, setIsCounting] = useState<boolean>(false)
  const [countdown, setCountdown] = useState<number>(countDown ?? 60)

  const onClickSendValidationCode = async () => {
    onClickSendCode?.()
    if (!requestValidationCode) return

    await (requestValidationCode as () => Promise<AxiosResponse<unknown>>)()
      // 请求失败
      .catch(() => {})
    // 开始倒计时
    setIsCounting(true)
    throttledEmit('validation_code_hint')
  }
  useEffect(() => {
    if (!isCounting) {
      return
    }
    let timer: number | undefined
    timer = window.setTimeout(() => {
      setCountdown((prev) => {
        if (prev < 1) {
          setIsCounting(false)
          setCountdown(countDown ?? 60)
          return countDown
        }
        return prev - 1
      })
    }, 1000)
    return () => {
      clearTimeout(timer)
      timer = undefined
    }
  }, [isCounting, countdown, countDown])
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
        <button
          type="button"
          onClick={onClickSendValidationCode}
          disabled={isCounting}
          className={cn(
            'form-btn-sc grow-1',
            isCounting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
          )}>
          {isCounting ? `倒计时 ${countdown} 秒后可重新发送` : '发送验证码'}
        </button>
      </div>
      {<span className="form-item-error-sc buzz w-fit">{errorHint ?? <>&nbsp;</>}</span>}
    </section>
  )
}
