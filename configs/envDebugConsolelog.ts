type envParams = {
  enable?: boolean
  command: 'build' | 'serve'
  mode: string
  env: Partial<ImportMetaEnv>
}

/**
 * @Description: 环境调试
 * @Author: xmasuhai
 * @Date: 2026-12-14 10:56:29
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 20:26:23
 * @FilePath: configs/envDebugConsolelog.ts
 */
export const envDebugConsolelog = ({ enable = false, command, mode, env }: envParams) => {
  if (!enable) {
    return
  }
  console.log('defineConfig_______________________')
  console.log('%c 4 --> command: ', 'color:#f00;', command)
  console.log('%c 4 --> mode: ', 'color:#f00;', mode)
  console.log('%c 4 --> env.VITE_API_BASE_URL: ', 'color:#f00;', env.VITE_API_BASE_URL)
  console.log('%c 4 --> env.VITE_API_PROXY_TARGET: ', 'color:#f00;', env.VITE_API_PROXY_TARGET)
  console.log('%c 4 --> env.NODE_ENV: ', 'color:#f00;', env.NODE_ENV)
  console.log('%c 4 --> process.env.NODE_ENV: ', 'color:#f00;', process.env.NODE_ENV)
  console.log('_______________________defineConfig')
}
