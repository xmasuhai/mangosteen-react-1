import type { SweetAlertOptions } from 'sweetalert2'
import { type GenNotifier, genNotifier } from '@/lib/helpers/genNotifier.ts'

const notifyOptions: SweetAlertOptions = {
  icon: 'info',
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
 * @LastEditTime: 2026-12-15 22:55:13
 * @FilePath: src/modules/sign_in/signInListener.ts
 */
export const signInListener: GenNotifier = genNotifier(notifyOptions)
