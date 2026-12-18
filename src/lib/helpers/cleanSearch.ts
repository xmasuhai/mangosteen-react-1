/**
 * @Description: 清理查询字符串
 * @Description: 去除查询字符串中的指定字段，默认去除 from 字段，但保留其他查询参数
 * @Description: 去重查询字符串，默认保留第一个
 * @Author: xmasuhai
 * @Date: 2026-12-18 13:02:25
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 13:56:05
 * @FilePath: src/lib/helpers/cleanSearch.ts
 */
export const cleanSearch = (searchStr = '', eliminateFields = ['from'], ifKeepFirst = false) => {
  const params = new URLSearchParams(searchStr)
  const cleanParams = new URLSearchParams()
  eliminateFields.forEach((field) => {
    params.delete(field)
  })

  // 遍历所有参数，set() 会自动覆盖同名 key，最终只保留最后一个
  for (const [key, value] of params.entries()) {
    // 保留第一个重复字段
    if (ifKeepFirst && !cleanParams.has(key)) {
      cleanParams.set(key, value)
      return
    }
    cleanParams.set(key, value)
  }
  const result = cleanParams.toString()
  return result ? `?${result}` : ''
}
