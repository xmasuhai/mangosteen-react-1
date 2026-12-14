import { fileURLToPath, pathToFileURL, URL } from 'node:url'
import { defineConfig, UserConfigExport, ConfigEnv, loadEnv } from 'vite'
import { genVitePlugins } from './configs/genVitePlugins.ts'
import { envDebugConsolelog } from './configs/envDebugConsolelog.ts'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }: ConfigEnv) => {
  // 根据当前工作目录中的 `mode` 加载 .env 文件
  // 第三个参数设为 '' 表示加载所有环境变量，而不局限于 `VITE_` 前缀
  const env = loadEnv(mode, process.cwd(), '')
  envDebugConsolelog({ enable: false, env, mode, command })
  return {
    // base: '/mangosteen-react-1-preview/',
    define: {
      __IS_DEV__: command === 'serve',
    },
    plugins: [...genVitePlugins({ command, mode })],
    server: {
      host: true,
      proxy: {
        '^/api/v1': {
          target: env.VITE_API_PROXY_TARGET,
          changeOrigin: true,
          rewrite: (path) => path,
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
  }
}) satisfies UserConfigExport
