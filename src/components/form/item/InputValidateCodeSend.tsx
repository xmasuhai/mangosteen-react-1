import { cn } from 'cn'
import React, { useEffect, useEffectEvent, useRef, useState } from 'react'
import { useGlobalHintsBus } from '@/hooks/useGlobalHintsBus.ts'
import type { AxiosResponse } from 'axios'
import { BarButton } from '@/components/ui/BarButton.tsx'
import { InputText } from '@/components/form/item/InputText.tsx'
import { useCountDown } from '@/hooks/useCountDown.ts'
import { start } from 'node:repl'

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
  initialCountdown?: number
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
  initialCountdown = 10,
}) => {
  const { throttledEmit } = useGlobalHintsBus()
  const { countdown, isCounting, start: startCountdown } = useCountDown(initialCountdown)

  const onClickSendValidationCode = async () => {
    onClickSendCode?.()
    if (!requestValidationCode) return
    await (requestValidationCode as () => Promise<AxiosResponse<unknown>>)()
      // 请求失败
      .catch((error) => {
        throw error
      })
    startCountdown()
    throttledEmit('validation_code_hint')
  }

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
  )
}
