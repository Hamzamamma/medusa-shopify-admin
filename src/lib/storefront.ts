// Initialize Shopify storefront URL global variable if not already set
if (typeof globalThis !== "undefined" && !(globalThis as any).__SHOPIFY_STOREFRONT_URL__) {
  (globalThis as any).__SHOPIFY_STOREFRONT_URL__ = 
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_URL || 
    "https://gg-12121345.myshopify.com"
}

// Export Shopify storefront URL (replaces Medusa storefront URL)
export const SHOPIFY_STOREFRONT_URL =
  (typeof globalThis !== "undefined" && (globalThis as any).__SHOPIFY_STOREFRONT_URL__) ||
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_URL ||
  "https://gg-12121345.myshopify.com"

// Keep MEDUSA_STOREFRONT_URL for backward compatibility with existing code
// but it now points to Shopify storefront
export const MEDUSA_STOREFRONT_URL = SHOPIFY_STOREFRONT_URL
