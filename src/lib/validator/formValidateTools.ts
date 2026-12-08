import type { JSONValue } from '@/global'

export function isEmpty(value: JSONValue) {
  if (typeof value === 'object' && value !== null) {
    return false
  }
  return [null, undefined, ''].includes((value as string | number)?.toString())
}

export function hasError(errors: Record<string, string[]>) {
  // return Object.values(errors)
  // .reduce((result, value) => result + value.length, 0) > 0
  if (!errors || Object.keys(errors).length === 0) {
    return false
  }
  let result = false
  for (const key in errors) {
    if (errors[key] && errors[key].length > 0) {
      result = true
      break
    }
  }
  return result
}
