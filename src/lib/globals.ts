// Define global variables that Medusa expects but aren't provided by Next.js

// Make sure we're in a browser environment
if (typeof window !== "undefined") {
  // Define __BASE__ if not already defined
  if (typeof (window as any).__BASE__ === "undefined") {
    (window as any).__BASE__ = "/"
  }
}

// Also make it available as a global for TypeScript
declare global {
  const __BASE__: string
  const __SHOPIFY_STOREFRONT_URL__: string | undefined
}

// Set the global value
(globalThis as any).__BASE__ = (globalThis as any).__BASE__ || "/"

export const BASE_PATH = (typeof (globalThis as any).__BASE__ !== "undefined" ? (globalThis as any).__BASE__ : "/") as string
