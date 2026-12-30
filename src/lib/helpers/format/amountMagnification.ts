/**
 * @Description: 金额放大
 * @Author: xmasuhai
 * @Date: 2026-12-30 16:39:47
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-30 16:43:39
 * @FilePath: src/shared/format/amountMagnification.ts
 */
export const amountMagnification = (amount: number, baseMagnification = 100) =>
  amount / baseMagnification
