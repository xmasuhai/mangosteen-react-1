import React from 'react'
import { Navigate, useRouteError } from 'react-router-dom'
import type { AxiosError } from 'axios'

interface Props {
  className?: string
}

/**
 * @Description: 账目列表错误中转页组件
 * @Author: xmasuhai <xmasuhai@163.com>
 * @Date: 2026-12-16 22:54:45
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-16 23:17:25
 * @FilePath: src/pages/errors/ItemsPageError.tsx
 */
export const ItemsPageError: React.FC<Props> = ({/* className, */}) => {
  const error = useRouteError() as AxiosError

  if (error.message === '未登录') {
    return <Navigate to="/sign_in" />
  } else if (error.message === '无数据') {
    return <Navigate to="/home" />
  }
  console.log('ItemsPageError_______________________')
  console.log('%c 1 --> error.message: ', 'color:#f0f;', error.message)
  console.log('_______________________ItemsPageError')
  return <div>出错了</div>
}
