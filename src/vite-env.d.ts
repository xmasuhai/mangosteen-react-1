/// <reference types="vite/client" />
/// <reference types="@10coding/vite-plugin-jsx-scoped/client" />

// vite-env.d.ts
declare const __IS_DEV__: boolean

declare module 'svgstore' {
  export interface SvgStoreOptions {
    cleanDefs?: boolean | string[]
    cleanSymbols?: boolean | string[]
    inline?: boolean
    svgAttrs?: boolean | Record<string, string | number | boolean>
    symbolAttrs?: boolean | Record<string, string | number | boolean>
    copyAttrs?: boolean | string[]
    renameDefs?: boolean
    [key: string]: unknown
  }

  export interface SvgStoreInstance {
    element: unknown
    add(id: string, file: string, options?: SvgStoreOptions): SvgStoreInstance
    toString(options?: { inline?: boolean; [key: string]: unknown }): string
  }

  function svgstore(options?: SvgStoreOptions): SvgStoreInstance

  export default svgstore
}

declare module 'virtual:svgsprites' {
  export * from '@svgoStore'
  const defaultExport: readonly [
    'add',
    'back-arrow',
    'backspace',
    'chart',
    'clock',
    'cloud',
    'date',
    'decimal_point',
    'export',
    'mangosteen',
    'menu',
    'notes',
    'notify',
    'pig',
    'radix_point',
    'tech_stack',
  ]
  export default defaultExport
}

interface ViteTypeOptions {
  // 添加这行代码，你就可以将 ImportMetaEnv 的类型设为严格模式，
  // 这样就不允许有未知的键值了。
  strictImportMetaEnv: unknown
}

// 在此添加新的变量前缀，确保识别 import.meta.env.Xxx 类型
interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly NODE_ENV: string
  readonly VITE_PROXY_TARGET: string
  readonly VITE_API_PROXY_TARGET: string
  readonly VITE_API_BASE_URL: string
  readonly VITE_DEMO_VALIDATION_CODE: string
  // 更多环境变量...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// 不用导出，直接使用，已在 tsconfig.json 中配置
// export { ImportMeta, ImportMetaEnv, ViteTypeOptions }
