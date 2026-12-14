import { fileURLToPath, URL } from 'node:url'
import { AliasOptions, ResolveOptions } from 'vite'
type AllResolveOptions = ResolveOptions & {
  alias?: AliasOptions
}

/**
 * @Description: 解析别名配置
 * @Author: xmasuhai
 * @Date: 2026-12-07 16:15:44
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-14 11:26:45
 * @FilePath: configs/genViteResolveConfig.ts
 */
export const genViteResolveConfig: () => AllResolveOptions = () => ({
  // 开启 Vite 8 的原生 tsconfig 路径解析支持
  tsconfigPaths: true,
  alias: {
    'react/compiler-runtime': 'react-compiler-runtime',
    '@': fileURLToPath(new URL('../src', import.meta.url)),
    '@src': fileURLToPath(new URL('../src', import.meta.url)),
  },
})
