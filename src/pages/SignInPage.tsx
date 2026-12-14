import { FormItem } from '@/components/form/item/FormItem'
import { GradientBanner } from '@/components/GradientBanner'
import { SvgIcon } from '@/components/SvgIcon'
import { TopNav } from '@/components/TopNav'
import { FormContainer } from '@/components/form/FormContainer'
import { type SignInFormData } from '@/stores/useSignInStore'
import { cn } from 'cn'
import React from 'react'
import type { FormRules } from '@/lib/validator/formValidateTypes.ts'
import { useNanoEvent } from '@/hooks/useNanoEvent.tsx'
import { signInListener } from '@/modules/sign_in/signInListener.ts'
import { useSignInOperators } from '@/modules/sign_in/useSignInOperators.ts'

interface Props {
  className?: string
}

const signInRules: FormRules<SignInFormData> = [
  { key: 'email', type: 'required', required: true, message: '邮箱地址不能为空' },
  {
    key: 'email',
    type: 'pattern',
    regexp: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    message: '邮箱地址格式不正确',
  },
  { key: 'code', type: 'required', required: true, message: '验证码不能为空' },
  { key: 'code', type: 'length', min: 6, max: 6, message: '请输入六位证码' },
] as const

/**
 * 登录页面
 */
export const SignInPage: React.FC<Props> = ({ className }) => {
  const Icon = <SvgIcon name="back-arrow" className="size-[24px]" />

  useNanoEvent('validation_code_hint', () =>
    signInListener({ type: 'success', message: '成功发送验证码，请查收' })
  )
  useNanoEvent('sign_in_hint', () => signInListener({ type: 'success', message: '登录成功' }))

  const {
    onChangeEmail,
    onBlurEmail,
    onFocusEmail,
    onChangeCode,
    onBlurCode,
    onFocusCode,
    requestValidationCode,
    onSubmit,
    lastData,
    lastError,
  } = useSignInOperators({ signInRules })

  return (
    <div className={cn('relative container h-screen w-screen', className)}>
      <GradientBanner>
        <TopNav title="登录" icon={Icon} />
      </GradientBanner>

      {/* logo */}
      <section className="pt-[40px] pb-[1em] text-center">
        <SvgIcon name="mangosteen" className="inline h-[68px] w-[64px]" />
        <h1 className="color-[var(--app-name-text)] text-[2em] font-bold">山竹记账</h1>
      </section>

      {/* 表单 */}
      <FormContainer onSubmit={onSubmit}>
        {/* 邮箱 */}
        <FormItem
          formItemType="input"
          formItemTypeProps={{
            inputType: 'email',
            label: '邮箱地址',
            labelFor: 'email-address',
            placeholder: '请输入邮箱，然后点击发送验证码',
            ifUseLabelTag: true,
            errorHint: lastError.email && lastError.email.join('，'),
            value: lastData.email,
            onChange: onChangeEmail,
            onBlur: onBlurEmail,
            onFocus: onFocusEmail,
          }}
        />

        {/* 验证码 */}
        <FormItem
          formItemType="validateCodeSend"
          formItemTypeProps={{
            value: lastData.code,
            errorHint: lastError.code && lastError.code.join('，'),
            onChange: onChangeCode,
            onBlur: onBlurCode,
            onFocus: onFocusCode,
            requestValidationCode,
          }}
        />

        {/* 登录 */}
        <section className="form-item-sc mt-[100px]">
          <button type="submit" className="form-btn-sc">
            登录
          </button>
        </section>
      </FormContainer>
    </div>
  )
}
