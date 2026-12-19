/**
 * @Description: 添加api前缀
 * @Author: xmasuhai
 * @Date: 2026-12-15 21:23:50
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-19 20:26:23
 * @FilePath: src/mock/withApiPrefix.ts
 */
export const withApiPrefix = (apiPath: string) => `${import.meta.env.VITE_API_BASE_URL}${apiPath}`
