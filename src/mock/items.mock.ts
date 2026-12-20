import type { ErrorResponseReason, Item, Resources } from '@/global.d.ts'
import type { ResponseParams } from '@/mock/mockType'
import { defineMock } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from '@/mock/withApiPrefix.ts'
import { createItemsMockResponse } from '@/mock/fake/itemFaker.ts'

export default defineMock([
  {
    url: withApiPrefix('/items'),
    method: 'get',
    status: 500,
    delay: 800,
    // 模拟错误添加查询参数 `/api/v1/items?page=${pageIndex + 1}&error=true`
    validator: (request) => request.query.error === 'true' /* || request.query.page === '2' */,
    body: { mock: true },
  },
  // 模拟无权限未登录
  {
    url: withApiPrefix('/items'),
    method: 'get',
    status: 401,
    delay: 800,
    validator: (request) => request.query.unauthorized === 'true',
    body(): Partial<ErrorResponseReason & ResponseParams> {
      return { mock: true, reason: 'Token Invalid' }
    },
  },
  // 模拟无数据
  {
    url: withApiPrefix('/items'),
    method: 'get',
    status: 200,
    delay: 800,
    validator: (request) => request.query.no_data === 'true',
    body({ query }: ResponseParams): Partial<Resources<Item>> {
      return createItemsMockResponse({
        count: 0,
        perPage: 10,
        page: Number.parseInt(query.page ?? '1', 10) || 1,
      })
    },
  },
  {
    url: withApiPrefix('/items'),
    method: 'get',
    status: 200,
    delay: 1800,
    body({ query }: ResponseParams): Partial<Resources<Item>> {
      return createItemsMockResponse({
        count: 24,
        perPage: 10,
        page: Number.parseInt(query.page ?? '1', 10) || 1,
      })
    },
  },
])
