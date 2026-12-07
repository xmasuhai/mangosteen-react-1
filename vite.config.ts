import { fileURLToPath, pathToFileURL, URL } from 'node:url'
import { defineConfig, UserConfigExport, ConfigEnv } from 'vite'
import { genVitePlugins } from './configs/genVitePlugins.ts'

// https://vitejs.dev/config/
export default defineConfig(({ command }: ConfigEnv) => ({
  // base: '/mangosteen-react-1-preview/',
  define: {
    __IS_DEV__: command === 'serve',
  },
  plugins: [...genVitePlugins({ command, mode: process.env.NODE_ENV ?? 'development' })],
  server: {
    host: true,
    proxy: {
      '^/api': { target: '//192.168.0.104' },
    },
  },
  resolve: {
    // 开启 Vite 8 的原生 tsconfig 路径解析支持
    tsconfigPaths: true,
    alias: {
      'react/compiler-runtime': 'react-compiler-runtime',
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 自定义 importers 解析 @/ 别名
        importers: [
          {
            findFileUrl(url) {
              if (!url.startsWith('@/')) return null
              return new URL(url.substring(2), pathToFileURL('./src'))
            },
          },
        ],
      },
    },
  },
})) satisfies UserConfigExport
