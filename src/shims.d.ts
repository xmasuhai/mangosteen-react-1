import { type ClassAttributes, HTMLAttributes, type SVGAttributes } from 'react'
import type { AttributifyAttributes } from '@unocss/preset-attributify'

declare module 'react' {
  interface HTMLAttributes<T> extends AriaAttributes, AttributifyAttributes, DOMAttributes<T> {
    // 允许传入 UnoCSS 属性
    bold?: boolean
    text?: string
    bordered?: boolean
    bg?: string
    flex?: string | boolean
    block?: boolean
    relative?: boolean
    absolute?: boolean
    scopedId?: string
    'focus:shadow'?: boolean
    // 或者直接使用通配符或特殊定义
    [key: string]: unknown
  }

  interface CSSProperties {
    // 允许任意以 -- 开头的 CSS 变量 --date-item-height
    [key: `--${string}`]: string | number | undefined
  }

  interface SVGProps<T> extends SVGAttributes<T>, ClassAttributes<T> {
    // 允许传入 UnoCSS 属性
    w?: string
    h?: string
    // 或者直接使用通配符或特殊定义
    [key: string]: unknown
  }
}
