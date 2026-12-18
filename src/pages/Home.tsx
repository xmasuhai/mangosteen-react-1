import pig from '@/assets/icons/pig.svg'
import useSWR from 'swr'
import { useRequest } from '@/lib/request/useRequest.ts'
import type { Item, Resource, Resources, User } from '@/global'
import { Navigate, useNavigate } from 'react-router-dom'
import { useTitle } from '@/hooks/useTitle'
import { InLoading } from '@/components/InLoading'
import { AddItemFloatButton } from '@/components/AddItemFloatButton'
import React from 'react'
import { BarButton } from '@/components/ui/BarButton.tsx'
import { commonGetMockApiSearchParams } from '@/lib/const/commonGetMockApiSearchParams.ts'

interface Props {
  title?: string
}

/**
 * @Description: 首页
 * @Description: 会发请求 '/me' 预检是否已登录；请求 '/items' 预检是否已有账目，有则跳转到账目列表页
 * @Author: xmasuhai
 * @Date: 2026-11-11 16:38:25
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 17:05:48
 * @FilePath: src/pages/Home.tsx
 */
export const Home: React.FC<Props> = ({ title }) => {
  useTitle(title ?? '记账首页')

  const { get } = useRequest({ ifShowLoading: false, ifHandleError: true })
  const nav = useNavigate()

  // 请求验证用户信息，证明用户最新登录状态
  const { data: meData, /* error: meError, */ isLoading: isLoadingMe } = useSWR(
    '/me',
    async (path) => {
      const response = await get<Resource<User>>(path /* , { params: { unauthorized: true } } */)
      return response?.data?.resource
    }
  )

  // 串行请求：获取账目列表数据，验证是否需要跳转到账目列表页面
  const getItemKey = (meData: unknown) => (meData ? '/items' : null)
  const itemFetch = async (path: string) =>
    (
      await get<Resources<Item>>(path, {
        // 为 '/home' 和 '/items' 两个页面的请求设置不同的 key 查询参数 scene：防止请求缓存与跳转后页面相同请求互相干扰
        params: { ...commonGetMockApiSearchParams },
      })
    )?.data
  const {
    /* error: itemsError, */
    data: itemsData,
    isLoading: isLoadingItems,
  } = useSWR(getItemKey(meData), itemFetch)

  if (isLoadingMe || isLoadingItems) {
    return (
      <main h-screen flex flex-col justify-center items-center>
        <InLoading className="size-[5em] h-screen" message="正在加载，请稍等..." />
      </main>
    )
  }

  // 数据不为空，则跳转到 账目列表页面
  if (itemsData?.resources?.[0]) {
    return <Navigate to="/items" />
  }

  const startAccount = () => {
    void nav('/items/create')
  }

  return (
    <main flex flex-col justify-center items-center>
      <div flex justify-center items-center>
        <img src={pig} alt="pig" w-128px h-130px mt-20vh mb-20vh block />
      </div>

      <div px-16px self-stretch>
        <BarButton text="开始记账" onClick={startAccount} />
      </div>

      <AddItemFloatButton />
    </main>
  )
}
