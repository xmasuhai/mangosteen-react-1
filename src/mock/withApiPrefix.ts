/**
 * @Description: 添加api前缀
 * @Author: xmasuhai
 * @Date: 2026-12-15 21:23:50
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-16 12:51:57
 * @FilePath: src/mock/withApiPrefix.ts
 */
export const withApiPrefix = (apiPath: string) => `${import.meta.env.VITE_API_PRIFIX}${apiPath}`
