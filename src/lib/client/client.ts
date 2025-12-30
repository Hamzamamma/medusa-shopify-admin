import ShopifySDKWrapper from "../shopify-sdk-wrapper"

// Shopify-only: All API calls go through Next.js API routes which call Shopify Admin API
// The baseUrl is relative to the current origin (empty string for relative paths)
export const backendUrl = typeof window !== "undefined" ? "" : ""

export const sdk = new ShopifySDKWrapper({
  baseUrl: backendUrl,
})

// useful when you want to call the BE from the console and try things out quickly
if (typeof window !== "undefined") {
  ;(window as any).__sdk = sdk
}
