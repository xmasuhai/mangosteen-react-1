import { Root } from '@/components/Root'
import { Home } from '@/pages/Home'
import { ItemCreatePage } from '@/pages/ItemCreatePage'
import { ItemsPage } from '@/pages/ItemsPage'
import { SignInPage } from '@/pages/SignInPage'
import { StatisticsPage } from '@/pages/StatisticsPage'
import { TagCreatePage } from '@/pages/TagCreatePage'
import { TagEditPage } from '@/pages/TagEditPage'
import { welcomeRouter } from '@/route/welcomeRouter'
import { type RouteObject } from 'react-router-dom'
import { axiosInstance } from '@/lib/request/axiosInstances.ts'
import type { Item, Resources } from '@/global'
import type { AxiosError } from 'axios'
import { handleApiError } from '@/lib/request/errorHandlers.ts'
import { ItemsPageError } from '@/pages/errors/ItemsPageError.tsx'
import { ErrorEmptyData } from '@/lib/request/RequestErrors.ts'
import { preload } from 'swr'

export const routes: RouteObject[] = [
  { path: '/', element: <Root /> },
  welcomeRouter,
  { path: '/home', element: <Home title="首页" /> },
  { path: '/sign_in', element: <SignInPage /> },
  {
    path: '/items',
    element: <ItemsPage />,
    errorElement: <ItemsPageError />,
    loader: async () => {
      const onError = (error: AxiosError) => handleApiError({ error, redirect: 'sign_in' })
      return preload('/items', async (path) => {
        const response = await axiosInstance
          .get<Resources<Item>>(path, {
            params: { page: 1, _from_loader: true /*, no_data: true*/ },
          })
          .catch(onError)
        // 如果有数据，就渲染 element，如果没有数据，就跳转页面到 '/home'
        if (response.data.resources.length > 0) {
          // 返回任意代表成功处理promise
          return response.data
        } else {
          throw new ErrorEmptyData('无数据')
        }
      })

      /*
      const response = await axiosInstance
        .get<Resources<Item>>('/items', {
          params: { page: 1, _from_loader: true /!*, no_data: true*!/ },
        })
        .catch(onError)
      // 如果有数据，就渲染 element，如果没有数据，就跳转页面到 '/home'
      if (response.data.resources.length > 0) {
        // 返回任意代表成功处理promise
        return response.data
      } else {
        throw new ErrorEmptyData('无数据')
      }
      */
    },
  },
  { path: '/items/create', element: <ItemCreatePage /> },
  { path: '/tags/create', element: <TagCreatePage /> },
  { path: '/tags/edit/:id', element: <TagEditPage /> },
  { path: '/statistics', element: <StatisticsPage /> },
  { path: '/export', element: <div>敬请期待</div> },
  { path: '/notify', element: <div>敬请期待</div> },
  { path: '/tech_stack', element: <div>敬请期待</div> },
]
