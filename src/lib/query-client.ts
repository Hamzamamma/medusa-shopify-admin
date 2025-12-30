import { QueryClient } from "@tanstack/react-query"

// Shopify-only: No backend URL needed, all API calls go through Next.js API routes
// which internally call Shopify Admin API

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 90000,
      retry: 1,
      // Ensure errors are always Error instances
      throwOnError: false, // Let components handle errors
    },
    mutations: {
      retry: 1,
      // Ensure errors are always Error instances
      throwOnError: false, // Let components handle errors
    },
  },
})
