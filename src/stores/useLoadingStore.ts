import { create } from 'zustand'
import { withDevtoolsBridge } from 'zustand-devtools-bridge'

interface StateProps {
  visible: boolean
}
interface ActionProps {
  setVisible: (visible: boolean) => void
  // effectData: () => void
}

/**
 * @Description: 全局加载状态
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-15 18:13:31
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 18:19:11
 * @FilePath: src/stores/useLoadingStore.ts
 */
export const useLoadingStore = create<StateProps & ActionProps>()(
  withDevtoolsBridge((set, _get) => ({
    visible: false,
    setVisible: (visible: boolean) => {
      set((state) => ({
        ...state,
        visible,
      }))
    },
  }))
)
