import pig from '@/assets/icons/pig.svg'
import useSWR from 'swr'
import { useRequest } from '@/lib/request/useRequest.ts'
import type { Item, Resource, Resources, User } from '@/global'
import { Navigate, useNavigate } from 'react-router-dom'
import { useTitle } from '@/hooks/useTitle'
import { InLoading } from '@/components/InLoading'
import { AddItemFloatButton } from '@/components/AddItemFloatButton'
import React from 'react'
import type { AxiosError } from 'axios'
import { BarButton } from '@/components/ui/BarButton.tsx'

interface Props {
  title?: string
}

/**
 * @Description: 首页
 * @Description: 会预检是否已有账目，则跳转到账目列表页
 * @Author: xmasuhai
 * @Date: 2026-11-11 16:38:25
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-15 22:34:50
 * @FilePath: src/pages/Home.tsx
 */
export const Home: React.FC<Props> = ({ title }) => {
  useTitle(title ?? '记账首页')

  const { get } = useRequest()
  const nav = useNavigate()

  const onHttpError = async (error: AxiosError) => {
    if (error.response && error.response.status === 401) {
      await nav('/sign_in')
    }
    throw error
  }

  const { data: meData, /* error: meError, */ isLoading: isLoadingMe } = useSWR(
    '/me',
    async (path) => {
      const response = await get<Resource<User>>(
        path /* { params: { unauthorized: true } } */
      ).catch(onHttpError)
      return response?.data?.resource
    }
  )

  // 为两个页面的请求设置不同的 Key 查询参数&scene=verify-不与跳转后页面相同请求互相干扰
  const getItemKey = (meData: unknown) => (meData ? '/items?page=1&scene=verify' : null)
  const itemFetch = async (path: string) => (await get<Resources<Item>>(path))?.data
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
