/**
 * Shopify Admin API Client
 * Handles authentication, rate limiting, and API calls to Shopify
 */

interface ShopifyClientConfig {
  storeUrl: string
  accessToken: string
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE"
  body?: any
  headers?: Record<string, string>
  params?: Record<string, string | number | boolean>
}

class ShopifyClient {
  private storeUrl: string
  private accessToken: string
  private baseUrl: string

  constructor(config: ShopifyClientConfig) {
    this.storeUrl = config.storeUrl
    this.accessToken = config.accessToken
    this.baseUrl = `https://${this.storeUrl}/admin/api/2024-10`
  }

  private getHeaders(customHeaders?: Record<string, string>): HeadersInit {
    return {
      "X-Shopify-Access-Token": this.accessToken,
      "Content-Type": "application/json",
      ...customHeaders,
    }
  }

  private buildUrl(endpoint: string, params?: Record<string, string | number | boolean>): string {
    const url = new URL(`${this.baseUrl}${endpoint}`)

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value))
        }
      })
    }

    return url.toString()
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { method = "GET", body, headers, params } = options
    const url = this.buildUrl(endpoint, params)

    const response = await fetch(url, {
      method,
      headers: this.getHeaders(headers),
      body: body ? JSON.stringify(body) : undefined,
    })

    // Handle rate limiting
    const rateLimitRemaining = response.headers.get("X-Shopify-Shop-Api-Call-Limit")
    if (rateLimitRemaining) {
      const [used, limit] = rateLimitRemaining.split("/").map(Number)
      if (used / limit > 0.8) {
        // If we're using more than 80% of rate limit, wait a bit
        await new Promise((resolve) => setTimeout(resolve, 500))
      }
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(
        errorData.error || `Shopify API error: ${response.status} ${response.statusText}`
      )
    }

    return response.json()
  }

  // Convenience methods
  async get<T>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<T> {
    return this.request<T>(endpoint, { method: "GET", params })
  }

  async post<T>(endpoint: string, body?: any, params?: Record<string, string | number | boolean>): Promise<T> {
    return this.request<T>(endpoint, { method: "POST", body, params })
  }

  async put<T>(endpoint: string, body?: any, params?: Record<string, string | number | boolean>): Promise<T> {
    return this.request<T>(endpoint, { method: "PUT", body, params })
  }

  async delete<T>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<T> {
    return this.request<T>(endpoint, { method: "DELETE", params })
  }
}

// Singleton instance
let clientInstance: ShopifyClient | null = null

export function getShopifyClient(): ShopifyClient {
  if (!clientInstance) {
    const storeUrl = process.env.SHOPIFY_STORE_URL
    const accessToken = process.env.SHOPIFY_ADMIN_TOKEN

    if (!storeUrl || !accessToken) {
      throw new Error("Shopify credentials not configured. Please set SHOPIFY_STORE_URL and SHOPIFY_ADMIN_TOKEN")
    }

    clientInstance = new ShopifyClient({
      storeUrl,
      accessToken,
    })
  }

  return clientInstance
}

export function createShopifyClient(config: ShopifyClientConfig): ShopifyClient {
  return new ShopifyClient(config)
}

export type { ShopifyClient, ShopifyClientConfig }


