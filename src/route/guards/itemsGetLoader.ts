import { genSignInRedirectPathWithFromSearchField } from '@/lib/helpers/genSignInRedirectPathWithFromSearchField.ts'
import type { AxiosError } from 'axios'
import { handleApiError } from '@/lib/request/errorHandlers.ts'
import { preload } from 'swr'
import { axiosInstance } from '@/lib/request/axiosInstances.ts'
import type { Item, Resources } from '@/global'
import { commonGetMockApiSearchParams } from '@/lib/const/commonGetMockApiSearchParams.ts'
import { ErrorEmptyData } from '@/lib/request/RequestErrors.ts'

/**
 * @Description: 获取 '/items' 数据路由守卫
 * @Description: 检查是账目列表是否有数据
 * @Author: xmasuhai
 * @Date: 2026-12-18 16:57:03
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 17:05:48
 * @FilePath: src/route/guards/itemsGetLoader.ts
 */
export const itemsGetLoader = async () => {
  // 避免来回跳转到 sign_in 页面，防止用户手动输入
  const signInRedirectPathWithFromSearchField = genSignInRedirectPathWithFromSearchField(
    document.location
  )
  const onError = (error: AxiosError) =>
    handleApiError({ error, redirect: signInRedirectPathWithFromSearchField })
  // 预请求 '/items' 数据；根据响应结果，抛出错误，使用 errorElement 接受错误进一步处理
  return preload('/items', async (path) => {
    const response = await axiosInstance
      .get<Resources<Item>>(path, {
        params: { _from_loader: true, ...commonGetMockApiSearchParams },
      })
      .catch(onError)
    // 如果有数据，就渲染 element，如果没有数据，抛出错误 ErrorEmptyData
    if (response.data.resources.length > 0) {
      // 返回任意代表成功处理promise
      return response.data
    } else {
      throw new ErrorEmptyData('无数据')
    }
  })
}
