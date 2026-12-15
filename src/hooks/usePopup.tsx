import React, { useId, useState } from 'react'
import { createPortal } from 'react-dom'
import { PopUp } from '@/components/ui/PopUp.tsx'

type PopUpOptions = {
  initVisible?: boolean
  children: React.ReactNode
  position?: 'bottom' | 'center'
}

// 提前在模块顶层 `index.html` 获取引用，和 `root` 同级（只会执行一次）
const portalElement = document.getElementById('portal-root')

/**
 * @Description: 弹出菜单
 * @Description: 使用传送门挂载
 * @Description: 默认由底部滑出显示传参组件节点内容
 * @Author: xmasuhai
 * @Date: 2026-11-11 16:38:25
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 15:19:58
 * @FilePath: src/hooks/usePopup.tsx
 */
export const usePopup = ({ initVisible = false, children, position = 'bottom' }: PopUpOptions) => {
  if (!portalElement) {
    // 容错处理：如果项目有 SSR（服务端渲染）或者由于特殊原因节点未加载
    throw new Error('未找到 portal-root 节点')
  }
  const [visible, setVisible] = useState(initVisible)
  const showPopup = () => {
    setVisible(true)
  }
  const hidePopup = () => {
    setVisible(false)
  }
  const togglePopup = () => {
    setVisible(!visible)
  }
  const popup = (
    <PopUp visible={visible} position={position} onClickMask={() => hidePopup()}>
      {children}
    </PopUp>
  )
  const portalPopup = createPortal(popup, portalElement, useId())

  return {
    visible,
    popup,
    portalPopup,
    showPopup,
    hidePopup,
    togglePopup,
  }
}
