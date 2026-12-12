import { cn } from 'cn'
import React, { useEffect, useState } from 'react'
import { useGlobalHintsBus } from '@/hooks/useGlobalHintsBus.ts'
import type { AxiosResponse } from 'axios'
import { BarButton } from '@/components/ui/BarButton.tsx'
import { InputText } from '@/components/form/item/InputText.tsx'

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
  countDown = 10,
}) => {
  const { throttledEmit } = useGlobalHintsBus()
  const [isCounting, setIsCounting] = useState<boolean>(false)
  const [countdown, setCountdown] = useState<number>(countDown ?? 60)

  /*
  const inputType = 'text'
  const labelForId = `form-item-${inputType}-sms-code`
  const labelFor = `sms-code`
  const errorHintBorderClass = cn(
    errorHint ? 'b-[var(--error-color)]' : 'b-[var(--input-border-color)]'
  )
  */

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

  const SideButton = (
    <BarButton
      type="button"
      text={isCounting ? `${countdown} 秒后可重新发送` : '发送验证码'}
      onClick={onClickSendValidationCode}
      disabled={isCounting}
      className={cn('form-btn-sc grow-1')}
    />
  )

  return (
    <InputText
      type="input"
      label="验证码"
      ifUseLabelTag={true}
      inputType="text"
      labelFor="sms-code"
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      onFocus={onFocus}
      placeholder="六位数字"
      sideChildren={SideButton}
      errorHint={errorHint}
      inputClassName={cn('w-[9em]')}
      className={className}
    />

    /*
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
          className={cn('form-input-text-sc w-[9em]', errorHintBorderClass)}
        />
        <BarButton
          type="button"
          text={isCounting ? `${countdown} 秒后可重新发送` : '发送验证码'}
          onClick={onClickSendValidationCode}
          disabled={isCounting}
          className={cn('form-btn-sc grow-1')}
        />
      </div>
      {<span className="form-item-error-sc buzz w-fit">{errorHint ?? <>&nbsp;</>}</span>}
    </section>
    */
  )
}
