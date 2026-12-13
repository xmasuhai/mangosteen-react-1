import { cn } from 'cn'
import React, { useEffect, useEffectEvent, useState } from 'react'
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
  maxCountDown?: number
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
  maxCountDown = 60,
}) => {
  const { throttledEmit } = useGlobalHintsBus()
  const [isCounting, setIsCounting] = useState<boolean>(false)
  const [countdown, setCountdown] = useState<number>(maxCountDown ?? 60)

  const onClickSendValidationCode = async () => {
    onClickSendCode?.()
    if (!requestValidationCode) return

    await (requestValidationCode as () => Promise<AxiosResponse<unknown>>)()
      // 请求失败
      .catch((error) => {
        throw error
      })
    // 开始倒计时，触发状态变化，触发 Effect 执行回调
    setIsCounting(true)
    throttledEmit('validation_code_hint')
  }

  const updateCounter = useEffectEvent(() => {
    if (countdown < 1) {
      setIsCounting(false)
      setCountdown(maxCountDown)
      return
    }
    setCountdown(countdown - 1)
    console.log('timer_______________________')
    console.log('%c 2 --> countdown: ', 'color:#0f0;', countdown)
    console.log('_______________________timer')
  })

  useEffect(() => {
    if (!isCounting) {
      return
    }
    const timer = window.setTimeout(() => {
      updateCounter()
    }, 1000)
    return () => clearTimeout(timer)
  }, [isCounting, countdown])

  /*
  // 同样可行
  useEffect(() => {
    if (!isCounting) {
      return
    }
    const timer = window.setTimeout(() => {
      setCountdown((prev) => {
        if (prev < 1) {
          setIsCounting(false)
          setCountdown(maxCountDown ?? 60)
          return maxCountDown
        }
        return prev - 1
      })
    }, 1000)
    return () => {
      clearTimeout(timer)
    }
  }, [isCounting, countdown, maxCountDown])
  */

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
