import React from 'react'

/**
 * @Description: 加载状态上下文
 * @Author: xmasuhai
 * @Date: 2026-12-15 16:58:06
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 16:58:43
 * @FilePath: src/components/context/LoadingContext.ts
 */
export const LoadingContext = React.createContext<{
  showPopup: () => void
  hidePopup: () => void
}>({
  showPopup: () => {},
  hidePopup: () => {},
})
