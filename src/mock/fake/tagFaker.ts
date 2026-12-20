import { customFaker } from '@/mock/fake/customFaker.ts'
import type { PickedTag, TabKind } from '@/global'

let id: number = 0

const createId = () => {
  id += 1
  return id
}

const createFakeTag = (kind: TabKind = 'incomes', attrs?: Partial<PickedTag>): PickedTag => ({
  id: createId(),
  name: customFaker.helpers.arrayElement([
    customFaker.food.dish(),
    customFaker.food.fruit(),
    customFaker.book.series(),
    customFaker.commerce.department(),
  ]),
  sign: customFaker.internet.emoji({ types: ['food', 'nature', 'travel', 'activity'] }),
  sign_id: createId(),
  user_id: 1,
  kind,
  ...attrs,
})

/**
 * @Description: 生成标签假数据
 * @Author: xmasuhai
 * @Date: 2026-12-19 23:57:34
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-20 14:38:38
 * @FilePath: src/mock/fake/tagFaker.ts
 */
export const createFakeTagList = ({
  n,
  kind,
  attrs,
}: {
  n: number
  kind: TabKind
  attrs?: PickedTag
}) => Array.from({ length: n }, () => createFakeTag(kind, attrs))
