import { Root } from '@/components/Root'
import { Home } from '@/pages/Home'
import { ItemCreatePage } from '@/pages/ItemCreatePage'
import { ItemsPage } from '@/pages/ItemsPage'
import { SignInPage } from '@/pages/SignInPage'
import { StatisticsPage } from '@/pages/StatisticsPage'
import { TagCreatePage } from '@/pages/TagCreatePage'
import { TagEditPage } from '@/pages/TagEditPage'
import { welcomeRouter } from '@/route/welcomeRouter'
import { Outlet, type RouteObject } from 'react-router-dom'
import { axiosInstance } from '@/lib/request/axiosInstances.ts'
import type { Item, Resource, Resources, User } from '@/global'
import type { AxiosError } from 'axios'
import { handleApiError } from '@/lib/request/errorHandlers.ts'
import { ItemsPageError } from '@/pages/errors/ItemsPageError.tsx'
import { ErrorEmptyData /*, ErrorUnauthorized*/ } from '@/lib/request/RequestErrors.ts'
import { preload } from 'swr'
import { itemsGetApiSearchParams } from '@/lib/const/itemsGetApiSearchParams.ts'
import { genSignInRedirectPathWithFromSearchField } from '@/lib/helpers/genSignInRedirectPathWithFromSearchField.ts'
import { PageError } from '@/pages/errors/PageError.tsx'

export const routes: RouteObject[] = [
  { path: '/', element: <Root /> },
  welcomeRouter,
  { path: '/home', element: <Home title="首页" /> },
  { path: '/sign_in', element: <SignInPage /> },
  // 需要登录页面，放在 children 中，统一检查用户是否登录
  {
    path: '/',
    element: <Outlet />,
    errorElement: <PageError />,
    // 检查当前用户
    loader: () =>
      preload('/me', (path) =>
        axiosInstance.get<Resource<User>>(path, {
          params: { _from_loader: true, ...itemsGetApiSearchParams },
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
      ),
    children: [
      {
        path: '/items',
        element: <ItemsPage />,
        errorElement: <ItemsPageError />,
        loader: async () => {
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
                params: { _from_loader: true, ...itemsGetApiSearchParams },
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
        },
      },
      { path: '/items/create', element: <ItemCreatePage /> },
      { path: '/tags', element: <div>标签</div> },
      { path: '/tags/create', element: <TagCreatePage /> },
      { path: '/tags/edit/:id', element: <TagEditPage /> },
      { path: '/statistics', element: <StatisticsPage /> },
      { path: '/export', element: <div>敬请期待</div> },
      { path: '/notify', element: <div>敬请期待</div> },
      { path: '/tech_stack', element: <div>敬请期待</div> },
    ],
  },
]
