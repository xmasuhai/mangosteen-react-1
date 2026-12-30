/* TODO: 使用vite plugin 自动生成类型 */

export type JSONValue =
  | string
  | number
  | boolean
  | null
  | { [key: string]: JSONValue }
  | JSONValue[]

// 请求资源
export interface Resource<T extends JSONValue> {
  resource: T
}

export interface Resources<T extends JSONValue> {
  resources: T[]
  pager: {
    page: number
    per_page: number
    count: number
    page_size?: number
    total?: number
  }
}

export type User = {
  id: number
  email: string
  name: string
  created_at: ISOString
  updated_at: ISOString
}

// 账目信息
export type Item = {
  id: number
  user_id: string | number
  kind: 'incomes' | 'expenses'
  amount: number
  note?: string
  tag_ids: number[]
  happened_at: ISOString
  created_at: ISOString
  updated_at: ISOString
  deleted_at?: ISOString
  // tags?: []
}

export type TabKind = Item['kind'] // 'incomes' | 'expenses'

export type Tag = {
  id: number
  user_id: string | number
  kind: TabKind
  name: string
  sign: string
  sign_id: string | number
  created_at: ISOString
  updated_at: ISOString
  deleted_at?: ISOString
}
type TagBasic = 'id' | 'name' | 'sign' | 'sign_id' | 'kind' | 'user_id'
export type PickedTag = Pick<Tag, TagBasic>

export interface ResponseData<T> {
  code: number
  data: T
}

export interface ErrorResponseReason {
  reason: string
}

export interface ILineChartsItem {
  x: number | string
  y: number
}

export interface IPieChartsItem {
  name: string
  value: number
}

export interface IRankChartItem {
  id: number
  tag: { sign: string; name: string; tag_id: number }
  amount: number
  percent: number
}
