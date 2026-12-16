import { throttledFn } from '@/lib/helpers/throttledFn'
import { createNanoEvents } from 'nanoevents'
import type { SweetAlertIcon, SweetAlertOptions, SweetAlertPosition } from 'sweetalert2'

export type HintParams = {
  type: SweetAlertIcon
  message: string
  position: SweetAlertPosition
} & SweetAlertOptions

export type HintPayload = undefined | string | Partial<HintParams>

export interface GlobalHintsEvents {
  hint: (payload?: HintPayload) => void
  error_hint: (payload?: HintPayload) => void
  error_jwt_hint: (payload?: HintPayload) => void
  sign_in_hint: (payload?: HintPayload) => void
  validation_code_hint: (payload?: HintPayload) => void
  // noPayloadEventName: () => void
}

export const emitter = createNanoEvents<GlobalHintsEvents>()

/**
 * 创建总线单例
 * 导出两个接口，可直接解构获取 const { on, emit } = useGlobalHintsBus()
 * 1. on: 监听总线事件，返回一个取消监听函数 Unsubscribe
 * 2. emit: 触发总线事件
 * 配合使用 sweetalert2 提示框，payload 传参类型参考 SweetAlertOptions
 */
export const useGlobalHintsBus = () => ({
  ...(emitter ? emitter : createNanoEvents<GlobalHintsEvents>()),
  on: emitter.on.bind(emitter),
  emit: emitter.emit.bind(emitter),
  throttledEmit: throttledFn(emitter.emit.bind(emitter), 1800),
})
