// / <reference types="vite/client" />

// Note: This file is for Vite compatibility, but we're using Next.js
// These declarations are kept for backward compatibility but are not used in Next.js
// Next.js uses next-env.d.ts instead

interface ImportMetaEnv {
  readonly VITE_SHOPIFY_STORE_URL: string
  readonly VITE_SHOPIFY_STOREFRONT_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
  readonly hot: {
    accept: () => void
  }
}

// Shopify-only declarations (for Vite compatibility, not used in Next.js)
declare const __BASE__: string
declare const __SHOPIFY_STOREFRONT_URL__: string | undefined
