import { preload } from 'swr'
import { axiosInstance } from '@/lib/request/axiosInstances.ts'
import type { Resource, User } from '@/global'
import { commonGetMockApiSearchParams } from '@/lib/const/commonGetMockApiSearchParams.ts'
import { genSignInRedirectPathWithFromSearchField } from '@/lib/helpers/genSignInRedirectPathWithFromSearchField.ts'
import { handleApiError } from '@/lib/request/errorHandlers.ts'

/**
 * @Description: 获取 '/me' 数据路由守卫
 * @Description: 检查当前用户
 * @Author: xmasuhai
 * @Date: 2026-12-18 16:59:20
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 17:05:48
 * @FilePath: src/route/guards/meGetLoader.ts
 */
export const meGetLoader = () =>
  preload('/me', (path) =>
    axiosInstance.get<Resource<User>>(path, {
      params: { _from_loader: true, ...commonGetMockApiSearchParams },
    })
  ).then(
    (r) => r.data,
    (error) => {
      const signInRedirectPathWithFromSearchField = genSignInRedirectPathWithFromSearchField(
        document.location
      )
      // 在内部 // throw new ErrorUnauthorized('未登录')
      handleApiError({ error, redirect: signInRedirectPathWithFromSearchField })
    }
  )
