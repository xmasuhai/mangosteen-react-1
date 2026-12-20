import type { Item } from '@/global'
import { customFaker } from '@/mock/fake/customFaker.ts'

let id = 0
const createId = () => {
  id += 1
  return id
}

const createFakeItem = (attrs?: Partial<Item>): Item => ({
  id: createId(),
  user_id: 1,
  note: customFaker.helpers.arrayElement([
    customFaker.food.dish(),
    customFaker.food.fruit(),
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

type ItemFaker = {
  n: number
  attrs?: Partial<Item>
}

export const createFakeItemList = ({ n, attrs }: ItemFaker) =>
  Array.from({ length: n }).map(() => createFakeItem(attrs))

/**
 * @Description: 生成账目记录假数据
 * @Author: xmasuhai
 * @Date: 2026-12-20 14:22:44
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 14:40:31
 * @FilePath: src/mock/fake/itemFaker.ts
 */
export const createItemsMockResponse = (
  { perPage = 10, page = 1, count = 10 },
  attrs?: Partial<Item>
) => {
  const sentCount = (page - 1) * perPage
  const rest = count - sentCount
  return {
    mock: true,
    resources: rest > 0 ? createFakeItemList({ n: Math.min(rest, perPage), attrs }) : [],
    pager: {
      page,
      per_page: perPage,
      count,
    },
  }
}
