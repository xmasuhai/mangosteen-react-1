import SwAl, { type SweetAlertOptions } from 'sweetalert2'
import type { HintPayload } from '@/hooks/useGlobalHintsBus.ts'
import withReactContent from 'sweetalert2-react-content'

const Notify = withReactContent(SwAl)

export type GenNotifier = (hint?: HintPayload) => Promise<void>

/**
 * @Description: 生成统一通知提示处理器
 * @Author: xmasuhai
 * @Date: 2026-12-15 22:48:43
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 22:54:48
 * @FilePath: src/lib/helpers/genNotifier.ts
 */
export const genNotifier =
  (notifyOptions: SweetAlertOptions): GenNotifier =>
  async (hint?: HintPayload) => {
    if (typeof hint === 'string') {
      await Notify.fire({ ...notifyOptions, text: hint })
    } else if (hint && typeof hint === 'object') {
      await Notify.fire({ ...notifyOptions, ...hint, icon: hint.type, text: hint.message })
    } else {
      await Notify.fire({ ...notifyOptions })
    }
  }
