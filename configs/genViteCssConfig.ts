import { pathToFileURL, URL } from 'node:url'
import { CSSOptions } from 'vite'

/**
 * @Description: 样式预编译器配置
 * @Description: 仅负责编译解析，跳转还需要IDE或插件智能支持
 * @Author: xmasuhai
 * @Date: 2026-12-07 16:05:18
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-07 16:27:06
 * @FilePath: configs/genViteCssConfig.ts
 */
export const genViteCssConfig: () => CSSOptions = () => ({
  preprocessorOptions: {
    scss: {
      // 自定义 importers 解析 @/ 别名
      importers: [
        {
          findFileUrl(url) {
            if (!url.startsWith('@/')) return null
            return new URL(url.substring(2), pathToFileURL('../src'))
          },
        },
      ],
    },
  },
})
