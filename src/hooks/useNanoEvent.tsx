import {
  type GlobalHintsEvents,
  type HintPayload,
  useGlobalHintsBus,
} from '@/hooks/useGlobalHintsBus'
import { useEffect } from 'react'

/**
 * 注册（挂载）、载全局提示事件
 */
export const useNanoEvent = <K extends keyof GlobalHintsEvents = 'hint'>(
  event: K,
  handler: (payload?: HintPayload) => void
) => {
  const { on } = useGlobalHintsBus()
  useEffect(() => on(event, handler), [on, event, handler])
  /*
  useEffect(() => {
    const unsubscribe = on(event, handler)
    return unsubscribe
  }, [])
  */
}
