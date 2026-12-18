import type { Item, Resources } from '@/global'
import { useRequest } from '@/lib/request/useRequest.ts'
import { cn } from 'cn'
import styled from 'styled-components'
import useSWRInfinite from 'swr/infinite'
import React from 'react'
import { LoadMoreButton } from '@/modules/items/LoadMoreButton.tsx'
import { commonGetMockApiSearchParams } from '@/lib/const/commonGetMockApiSearchParams.ts'

interface Props {
  startDate: string
  endDate: string
}
type ResourcesData = Resources<Item>

const Div = styled.div`
  padding: 16px;
  text-align: center;
`

// SWR key
const getKey = (pageIndex: number = 0, prev: ResourcesData) => {
  if (prev) {
    const sentCount = (prev.pager.page - 1) * prev.pager.per_page + prev.resources.length
    const count = prev.pager.count
    if (sentCount >= count) {
      return null
    }
  }
  return `/items?page=${pageIndex + 1}`
}

/**
 * @Description: 账目列表
 * @Description: 第一次请求 '/items' 第一页；点击加载更多，请求后续页数据
 * @Description: 如果第一页数据为空，会使用路由守卫 loader 跳转回首页 '/home'
 * @Author: xmasuhai
 * @Date: 2026-11-16 17:32:19
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 17:05:48
 * @FilePath: src/modules/items/ItemsList.tsx
 */
export const ItemsList: React.FC<Props> = ({ startDate, endDate }) => {
  console.log('ItemsList_______________________')
  console.log('%c 2 --> startDate: ', 'color:#0f0;', startDate)
  console.log('%c 4 --> endDate: ', 'color:#f00;', endDate)
  console.log('_______________________ItemsList')

  const { get } = useRequest()

  const fetcher = async (path: string) =>
    (
      await get<ResourcesData>(path, {
        params: { ...commonGetMockApiSearchParams },
      })
    )?.data
  const {
    data: resourcesData,
    size,
    setSize,
    error,
    isLoading,
    isValidating /* mutate, */,
  } = useSWRInfinite(getKey, (path) => fetcher(path), {
    revalidateOnMount: true, // 强迫组件挂载时，无论缓存是否存在都重新发送请求
    dedupingInterval: 0, // 将重复数据删除的时间间隔设为 0
    revalidateFirstPage: false,
  })

  const loadMore = () => {
    void setSize(size + 1)
  }
  const errorTip = error && (
    <Div className="color-[var(--error-color)]">数据加载失败，请稍后刷新页面</Div>
  )

  const inLoadingState = isLoading || isValidating

  if (!resourcesData?.[0]) {
    return (
      <div className="p-1em text-center">
        {errorTip}
        {inLoadingState && <Div>数据加载中……</Div>}
      </div>
    )
  } else {
    const lastPageData = resourcesData?.[size - 1] as ResourcesData
    const { page, per_page, count } = lastPageData?.pager ?? { page: 1, per_page: 0, count: 0 }
    const resourceCount = lastPageData?.resources?.length ?? 0
    const hasMore = (page - 1) * per_page + resourceCount < count

    return (
      <ol
        className={cn(
          'accounts',
          'scrollbar-hide children:(basis-[78px] shrink-0) flex flex-col overflow-auto',
          '[&>li]:[--sibling-idx:calc(1*sibling-index())]',
          '[&>li>div:first-child]:bg-[oklch(70%_0.15_calc(var(--sibling-idx)*70))]'
        )}>
        {resourcesData?.map(({ resources, pager: _pager }, dataIndex) => {
          return resources?.map((item: Item) => (
            <li
              key={`${dataIndex}-${item.id}`}
              className={cn(
                'account-item',
                'flex items-start justify-between px-[1em] py-[12px]',
                'b-b-[1px] b-t-[1px] b-t-[transparent] b-b-[var(--button-border-color)]'
              )}>
              <div className="sign mx-.5em my-0 flex size-[48px] shrink-0 grow-0 items-center justify-center rounded-[50%]">
                <span text-24px>😀</span>
              </div>

              <div className="mx-.25em shrink-1 grow-1">
                <div className="flex justify-between">
                  <span className="text-[var(--list-tag-text)]">{item.note}</span>
                  <span className="text-[var(--list-amount-text)]">¥&nbsp;{item.amount / 100}</span>
                </div>

                <div className="mt-.25em text-[var(--list-time-text)]">2027-01-01 12:00:00</div>
              </div>
            </li>
          ))
        })}

        {errorTip}

        <LoadMoreButton hasMore={hasMore} inLoadingState={inLoadingState} loadMore={loadMore} />
      </ol>
    )
  }
}
