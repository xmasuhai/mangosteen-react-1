import type { ErrorResponseReason, Item, Resources } from '@/global.d.ts'
import { customFaker } from '@/mock/fake/customFaker'
import type { ResponseParams } from '@/mock/mockType'
import { defineMock } from 'vite-plugin-mock-dev-server'
import { withApiPrefix } from '@/mock/withApiPrefix.ts'

let id = 0
const createId = () => {
  id += 1
  return id
}

const createMockItem = (attrs?: Partial<Item>): Item => ({
  id: createId(),
  user_id: 1,
  note: customFaker.helpers.arrayElement([
    customFaker.food.dish(),
    customFaker.book.series(),
    customFaker.commerce.department(),
  ]),
  amount: customFaker.number.int({ min: 99, max: 1_0000_00 }),
  kind: 'incomes',
  tag_ids: [1, 2],
  happened_at: customFaker.date.past().toISOString(),
  created_at: customFaker.date.past().toISOString(),
  updated_at: customFaker.date.past().toISOString(),
  ...attrs,
})

const createMockItemList = (n: number, attrs?: Partial<Item>): Item[] =>
  Array.from({ length: n }).map(() => createMockItem(attrs))

export const createItemsMockResponse = (
  { perPage = 10, page = 1, count = 10 },
  attrs?: Partial<Item>
) => {
  const sentCount = (page - 1) * perPage
  const rest = count - sentCount
  return {
    mock: true,
    resources: rest > 0 ? createMockItemList(Math.min(rest, perPage), attrs) : [],
    pager: {
      page,
      per_page: perPage,
      count,
    },
  }
}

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
