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
    // host: true,
    proxy: {
      '^/api/v1': {
        // target: env.VITE_API_PROXY_TARGET,
        // 宿主机本地测试
        target: 'http://localhost:3001',
        // target: 'http://127.0.0.1:3001',
        // 容器内部本地生测试
        // target: 'http://host.docker.internal:3001',
        // 云服务器（已在`/etc/hosts`中映射地址 server1）
        // target: 'http://server1:3000',
        // target: 'http://182.92.225.245:3000',
        // changeOrigin: true,
        // rewrite: path => path,
      },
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
