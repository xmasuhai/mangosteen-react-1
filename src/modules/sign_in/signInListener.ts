import type { HintPayload } from '@/hooks/useGlobalHintsBus'
import SwAl from 'sweetalert2'
import type { SweetAlertOptions } from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

export const Notify = withReactContent(SwAl)

const notifyOptions: SweetAlertOptions = {
  icon: 'warning',
  position: 'top',
  text: '请求登录',
  toast: true,
  timer: 2000,
  timerProgressBar: true,
  showConfirmButton: false,
}

/**
 * @Description: 请求登录提示
 * @Author: xmasuhai
 * @Date: 2026-12-11 21:13:52
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-11 22:03:09
 * @FilePath: src/modules/sign_in/signInListener.ts
 */
export const signInListener = async (hint?: HintPayload) => {
  if (typeof hint === 'string') {
    await Notify.fire({ ...notifyOptions, text: hint })
  } else if (hint && typeof hint === 'object') {
    await Notify.fire({ ...notifyOptions, ...hint, icon: hint.type, text: hint.message })
  } else {
    await Notify.fire({ ...notifyOptions })
  }
}
