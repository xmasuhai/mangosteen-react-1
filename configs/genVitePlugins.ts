import { ConfigEnv, PluginOption } from 'vite'
import { svgsprites } from '../src/plugins/svgsprites.ts'
import { noOptimizeIconList } from '../src/plugins/noOptimizeIconList.ts'
import UnoCSS from 'unocss/vite'
import jsxScoped from '@10coding/vite-plugin-jsx-scoped'
import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { mockDevServerPlugin } from 'vite-plugin-mock-dev-server'
import { consoleBanner } from 'vite-plugin-console-banner'

/**
 * @Description: vite 插件配置列表
 * @Description: 注意插件被导入 `vite.config.ts` 的 export default defineConfig()语句中，相对源代码根路径 `src/..`
 * @Author: xmasuhai
 * @Date: 2026-12-07 16:42:54
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-14 11:13:44
 * @FilePath: configs/genVitePlugins.ts
 */
export const genVitePlugins: ({ command, mode }: ConfigEnv) => PluginOption[] = ({
  command,
  mode,
}: {
  command: 'build' | 'serve'
  mode: string
}) => [
  svgsprites({
    noOptimizeList: noOptimizeIconList,
  }),
  UnoCSS(),
  jsxScoped({ scopedIdAttributeName: 'scopedid' }),
  react(),
  babel({
    presets: [reactCompilerPreset({ target: '18' })],
  }),

  // 仅 mock 环境有效 pnpm dev --mode mock
  mockDevServerPlugin({
    dir: './src/mock',
    enabled: command === 'serve' && mode === 'mock',
    reload: true,
    prefix: ['/api/v1'], // 只处理这些前缀的请求
    awaitInitialLoad: command === 'serve' && mode === 'mock',
    exclude: ['**/*.d.{js,ts,cjs,mjs,json,json5}', '**/node_modules/**'],
  }),

  consoleBanner({
    enable: command === 'build',
    text: 'xmasuhai.xyz',
    font: 'big', // 大小写不敏感，也可用 "Big"、"ANSI Shadow"
    color: '#476EE3',
    badges: [
      {
        label: '山竹记账-react版',
        url: 'https://xmasuhai.github.io/mangosteen-react-1-publish/index.html',
      },
      { label: '徐帅的博客', url: 'https://xmasuhai.xyz' },
      { label: '徐帅${year}简历', url: 'https://xmasuhai.xyz/my-latest-resume/' },
    ],
  }),
]
