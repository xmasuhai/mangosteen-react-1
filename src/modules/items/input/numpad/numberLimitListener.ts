import type { SweetAlertOptions } from 'sweetalert2'
import { genNotifier, type GenNotifier } from '@/lib/helpers/genNotifier.ts'

const notifyOptions: SweetAlertOptions = {
  icon: 'error',
  position: 'top',
  text: '输入的数字长度不支持超过10位',
  toast: true,
  timer: 2000,
  timerProgressBar: true,
  showConfirmButton: false,
}

export const numberLimitListener: GenNotifier = genNotifier(notifyOptions)
