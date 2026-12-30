/**
 * @Description: 金额格式化
 * @Author: xmasuhai
 * @Date: 2026-12-30 16:37:26
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-30 16:38:02
 * @FilePath: src/shared/format/padZero.ts
 */
export const padZero = (amount: number) => {
  const amountStr = amount.toString()
  const dotIndex = amountStr.indexOf('.')
  if (dotIndex < 0) {
    return amount.toString() + '.00'
  } else if (amountStr.substring(dotIndex).length === 2) {
    return amountStr + '0'
  } else {
    return amountStr
  }
}
