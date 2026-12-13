import { cn } from 'cn'
import React, { useEffect, useEffectEvent, useRef, useState } from 'react'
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
  const [started, setStarted] = useState<Date | undefined>(undefined)
  const [countdown, setCountdown] = useState<number>(initialCountdown)
  const timer = useRef<number | undefined>(undefined)
  const isCounting = Boolean(started)

  const onClickSendValidationCode = async () => {
    onClickSendCode?.()
    if (!requestValidationCode) return

    await (requestValidationCode as () => Promise<AxiosResponse<unknown>>)()
      // 请求失败
      .catch((error) => {
        throw error
      })
    // 开始倒计时，触发状态变化，触发 Effect 执行回调
    setStarted(new Date())
    throttledEmit('validation_code_hint')
  }

  const clearTimer = () => {
    if (!timer.current) {
      return
    }
    window.clearInterval(timer.current)
    timer.current = undefined
  }
  const updateCounter = useEffectEvent(() => {
    if (!isCounting) {
      return clearTimer()
    }
    const elapsedSeconds = Math.round((new Date().getTime() - started!.getTime()) / 1000)
    const remainingSeconds = initialCountdown - elapsedSeconds
    if (remainingSeconds < 0) {
      setStarted(undefined)
      setCountdown(initialCountdown)
      return
    }
    setCountdown(remainingSeconds)
  })

  useEffect(() => {
    if (!isCounting) {
      return clearTimer()
    }
    timer.current = window.setInterval(() => {
      updateCounter()
    }, 1000)
    return clearTimer
  }, [isCounting])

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
