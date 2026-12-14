import { defineConfig, UserConfigExport, ConfigEnv, loadEnv } from 'vite'
import { genVitePlugins } from './configs/genVitePlugins.ts'
import { envDebugConsolelog } from './configs/envDebugConsolelog.ts'
import { genViteResolveConfig } from './configs/genViteResolveConfig.ts'
import { genViteCssConfig } from './configs/genViteCssConfig.ts'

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
    resolve: genViteResolveConfig(),
    css: genViteCssConfig(),
  }
}) satisfies UserConfigExport
