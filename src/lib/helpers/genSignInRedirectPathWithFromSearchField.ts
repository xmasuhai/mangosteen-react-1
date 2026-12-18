import { cleanSearch } from '@/lib/helpers/cleanSearch.ts'
import { type Location } from 'react-router-dom'

/**
 * @Description: 生成带 from 查询字段的登录重定向路径
 * @Description: 避免来回跳转到 sign_in 页面，防止用户手动输入
 * @Description: 同时适用于 React 和非 React 环境
 * @Description: 可传参 genSignInRedirectPathWithFromSearchField(useLocation())
 * @Author: xmasuhai
 * @Date: 2026-12-18 15:10:06
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 15:29:06
 * @FilePath: src/lib/helpers/genSignInRedirectPathWithFromSearchField.ts
 */
export const genSignInRedirectPathWithFromSearchField = (locationObj: Partial<Location>) => {
  if (!locationObj) {
    locationObj = window.location as unknown as Location
  }
  const pathname = locationObj.pathname === '/sign_in' ? '/items' : document.location.pathname
  // 清除旧的 from 查询字段
  const searchParamsStr = cleanSearch(locationObj.search, ['from'])
  const encodedFrom = encodeURIComponent(`${pathname}${searchParamsStr}`)
  return `/sign_in?from=${encodedFrom}`
}
