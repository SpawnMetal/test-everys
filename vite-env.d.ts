/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_DEV_URL: string
  readonly VITE_API_PROD_URL: string
  readonly VITE_API_USERNAME: string
  readonly VITE_API_PASSWORD: string
  readonly MODE: 'development' | 'production'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
