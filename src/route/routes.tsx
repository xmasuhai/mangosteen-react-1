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
import { ItemsPageError } from '@/pages/errors/ItemsPageError.tsx'
import { PageError } from '@/pages/errors/PageError.tsx'
import { itemsGetLoader } from '@/route/guards/itemsGetLoader.ts'
import { meGetLoader } from '@/route/guards/meGetLoader.ts'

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
    loader: meGetLoader,
    children: [
      {
        path: '/items',
        element: <ItemsPage />,
        errorElement: <ItemsPageError />,
        loader: itemsGetLoader,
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
