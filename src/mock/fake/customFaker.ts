import { base, zh_CN, en, Faker } from '@faker-js/faker'

/**
 * @Description: 自定义faker
 * @Author: xmasuhai
 * @Date: 2026-11-03 14:28:40
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-18 20:08:07
 * @FilePath: src/mock/fake/customFaker.ts
 */
export const customFaker = new Faker({
  locale: [zh_CN, en, base],
})
