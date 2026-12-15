import type { SweetAlertOptions } from 'sweetalert2'
import { genNotifier, type GenNotifier } from '@/lib/helpers/genNotifier.ts'

const notifyOptions: SweetAlertOptions = {
  icon: 'error',
  position: 'top',
  text: '请求响应出错',
  toast: true,
  timer: 2000,
  timerProgressBar: true,
  showConfirmButton: false,
}

/**
 * @Description: 请求响应出错通知处理
 * @Author: xmasuhai
 * @Date: 2026-12-15 22:57:08
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 22:58:56
 * @FilePath: src/lib/request/errorResponseListener.ts
 */
export const errorResponseListener: GenNotifier = genNotifier(notifyOptions)
