import React from 'react'
import ReactDOM from 'react-dom/client'
import '@/main.scss'
import 'virtual:uno.css'
import 'virtual:svgsprites'
import vhCheck from 'vh-check'
import { App } from '@/App.tsx'

vhCheck({
  cssVarName: 'vh-offset', // default 注入 --vh-offset
})

export const rootElement = document.getElementById('root') as HTMLElement

export const root = ReactDOM.createRoot(rootElement)

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
