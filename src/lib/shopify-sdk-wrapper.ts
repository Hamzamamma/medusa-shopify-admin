type SDKRequestOptions = {
  [key: string]: any
}

interface RequestInit {
  method?: string
  body?: string
  headers?: HeadersInit
}

export default class ShopifySDKWrapper {
  private baseUrl: string

  constructor({ baseUrl }: { baseUrl: string }) {
    this.baseUrl = baseUrl || ""
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = endpoint.startsWith("http") ? endpoint : endpoint.startsWith("/") ? `${this.baseUrl}${endpoint}` : `${this.baseUrl}/${endpoint}`
    
    try {
      const response = await fetch(url, {
        method: options?.method || "GET",
        headers: {
          "Content-Type": "application/json",
          ...options?.headers,
        },
        body: options?.body,
      })

      if (!response.ok) {
        throw new Error(`API failed: ${url} - Request failed: ${response.status} ${response.statusText}`)
      }

      const contentType = response.headers.get("content-type")
      if (contentType && contentType.includes("text/html")) {
        throw new Error(`API route not found: ${url}`)
      }

      const data = await response.json()
      return data as T
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error(`API failed: ${url} - ${String(error)}`)
    }
  }

  private buildQueryString(params?: SDKRequestOptions): string {
    if (!params || Object.keys(params).length === 0) return ""
    const searchParams = new URLSearchParams()
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          if (value.length > 0) {
            searchParams.append(key, value.join(","))
          }
        } else if (typeof value === "object") {
          searchParams.append(key, JSON.stringify(value))
        } else {
          searchParams.append(key, String(value))
        }
      }
    })
    return `?${searchParams.toString()}`
  }

  admin = {
    // Store
    store: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/store${this.buildQueryString(params)}`),
      retrieve: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/store${this.buildQueryString(params)}`),
      update: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/store`, { method: "POST", body: JSON.stringify(payload) }),
    },

    // Products
    product: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${id}`, { method: "DELETE" }),
      createOption: (productId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/options`, { method: "POST", body: JSON.stringify(payload) }),
      updateOption: (productId: string, optionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/options/${optionId}`, { method: "POST", body: JSON.stringify(payload) }),
      deleteOption: (productId: string, optionId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/options/${optionId}`, { method: "DELETE" }),
      createVariant: (productId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/variants`, { method: "POST", body: JSON.stringify(payload) }),
      updateVariant: (productId: string, variantId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/variants/${variantId}`, { method: "POST", body: JSON.stringify(payload) }),
      deleteVariant: (productId: string, variantId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/variants/${variantId}`, { method: "DELETE" }),
      retrieveVariant: (productId: string, variantId: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/variants/${variantId}${this.buildQueryString(params)}`),
      listVariants: (productId: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/variants${this.buildQueryString(params)}`),
      batchVariants: (productId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/variants/batch`, { method: "POST", body: JSON.stringify(payload) }),
      batchVariantInventoryItems: (productId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/products/${productId}/variants/inventory-items/batch`, { method: "POST", body: JSON.stringify(payload) }),
    },

    // Orders
    order: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}${this.buildQueryString(params)}`),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      preview: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/preview${this.buildQueryString(params)}`),
      createClaim: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/claims`, { method: "POST", body: JSON.stringify(payload) }),
      createExchange: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/exchanges`, { method: "POST", body: JSON.stringify(payload) }),
      createShipment: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/shipments`, { method: "POST", body: JSON.stringify(payload) }),
      cancel: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/cancel`, { method: "POST" }),
      complete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/complete`, { method: "POST" }),
      archive: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/archive`, { method: "POST" }),
      unarchive: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/unarchive`, { method: "POST" }),
      addShippingMethod: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/shipping-methods`, { method: "POST", body: JSON.stringify(payload) }),
      addLineItem: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/line-items`, { method: "POST", body: JSON.stringify(payload) }),
      updateLineItem: (id: string, lineId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/line-items/${lineId}`, { method: "POST", body: JSON.stringify(payload) }),
      deleteLineItem: (id: string, lineId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/orders/${id}/line-items/${lineId}`, { method: "DELETE" }),
    },

    // Customers
    customer: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customers${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customers/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customers`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customers/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customers/${id}`, { method: "DELETE" }),
    },

    // Inventory
    inventoryItem: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/inventory-items${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/inventory-items/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/inventory-items`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/inventory-items/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/inventory-items/${id}`, { method: "DELETE" }),
      deleteLevel: (id: string, locationId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/inventory-items/${id}/location-levels/${locationId}`, { method: "DELETE" }),
      updateLocationLevel: (id: string, locationId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/inventory-items/${id}/location-levels/${locationId}`, { method: "POST", body: JSON.stringify(payload) }),
    },

    // Collections
    collection: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections/${id}`, { method: "DELETE" }),
    },

    // Promotions
    promotion: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/promotions${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/promotions/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/promotions`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/promotions/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/promotions/${id}`, { method: "DELETE" }),
    },

    // Price Lists
    priceList: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-lists${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-lists/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-lists`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-lists/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-lists/${id}`, { method: "DELETE" }),
    },

    // Product Categories
    productCategory: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-categories${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-categories/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-categories`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-categories/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-categories/${id}`, { method: "DELETE" }),
    },

    // Sales Channels
    salesChannel: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/sales-channels${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/sales-channels/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/sales-channels`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/sales-channels/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/sales-channels/${id}`, { method: "DELETE" }),
      batchProducts: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/sales-channels/${id}/products/batch`, { method: "POST", body: JSON.stringify(payload) }),
    },

    // Regions
    region: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/regions${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/regions/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/regions`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/regions/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/regions/${id}`, { method: "DELETE" }),
    },

    // Users
    user: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/users${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/users/${id}${this.buildQueryString(params)}`),
      me: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/users/me${this.buildQueryString(params)}`),
      create: (payload: any, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/users${this.buildQueryString(params)}`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/users/${id}${this.buildQueryString(params)}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/users/${id}`, { method: "DELETE" }),
    },

    // Product Types
    productType: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-types${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-types/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-types`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-types/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-types/${id}`, { method: "DELETE" }),
    },

    // Product Tags
    productTag: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-tags${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-tags/${id}${this.buildQueryString(params)}`),
      create: (payload: any, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-tags${this.buildQueryString(params)}`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-tags/${id}${this.buildQueryString(params)}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-tags/${id}`, { method: "DELETE" }),
    },

    // Shipping Profiles
    shippingProfile: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-profiles${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-profiles/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-profiles`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-profiles/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-profiles/${id}`, { method: "DELETE" }),
    },

    // Tax Regions
    taxRegion: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-regions${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-regions/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-regions`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-regions/${id}${this.buildQueryString(params)}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-regions/${id}`, { method: "DELETE" }),
    },

    // Tax Rates
    taxRate: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-rates${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-rates/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-rates`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-rates/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/tax-rates/${id}`, { method: "DELETE" }),
    },

    // Product Variants
    productVariant: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-variants${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/product-variants/${id}${this.buildQueryString(params)}`),
    },

    // Stock Locations
    stockLocation: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/stock-locations${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/stock-locations/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/stock-locations`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/stock-locations/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/stock-locations/${id}`, { method: "DELETE" }),
      updateSalesChannels: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/stock-locations/${id}/sales-channels`, { method: "POST", body: JSON.stringify(payload) }),
      createFulfillmentSet: (locationId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/stock-locations/${locationId}/fulfillment-sets`, { method: "POST", body: JSON.stringify(payload) }),
      updateFulfillmentProviders: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/stock-locations/${id}/fulfillment-providers`, { method: "POST", body: JSON.stringify(payload) }),
    },

    // Workflow Executions
    workflowExecution: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/workflow-executions${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/workflow-executions/${id}${this.buildQueryString(params)}`),
    },

    // Returns
    return: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/returns${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/returns/${id}${this.buildQueryString(params)}`),
      initiateRequest: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/returns`, { method: "POST", body: JSON.stringify(payload) }),
      cancel: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/returns/${id}/cancel`, { method: "POST" }),
    },

    // Views
    views: {
      columns: (entity: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/views/${entity}/columns`),
      listConfigurations: (entity: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/views/${entity}/configurations${this.buildQueryString(params)}`),
      retrieveActiveConfiguration: (entity: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/views/${entity}/configurations/active`),
      retrieveConfiguration: (entity: string, id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/views/${entity}/configurations/${id}${this.buildQueryString(params)}`),
      createConfiguration: (entity: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/views/${entity}/configurations`, { method: "POST", body: JSON.stringify(payload) }),
      updateConfiguration: (entity: string, id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/views/${entity}/configurations/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      deleteConfiguration: (entity: string, id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/views/${entity}/configurations/${id}`, { method: "DELETE" }),
      setActiveConfiguration: (entity: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/views/${entity}/configurations/active`, { method: "POST", body: JSON.stringify(payload) }),
    },
    // Price Preferences
    pricePreference: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-preferences${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-preferences/${id}${this.buildQueryString(params)}`),
      create: (payload: any, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-preferences${this.buildQueryString(params)}`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-preferences/${id}${this.buildQueryString(params)}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/price-preferences/${id}`, { method: "DELETE" }),
    },

    // Campaigns
    campaign: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/campaigns${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/campaigns/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/campaigns`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/campaigns/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/campaigns/${id}`, { method: "DELETE" }),
    },

    // Currencies
    currency: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/currencies${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/currencies/${id}${this.buildQueryString(params)}`),
    },

    // API Keys
    apiKey: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/api-keys${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/api-keys/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/api-keys`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/api-keys/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/api-keys/${id}`, { method: "DELETE" }),
      revoke: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/api-keys/${id}/revoke`, { method: "POST" }),
    },

    // Customer Groups
    customerGroup: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customer-groups${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customer-groups/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customer-groups`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customer-groups/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/customer-groups/${id}`, { method: "DELETE" }),
    },

    // Product Collections (alias for collection)
    productCollection: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections/${id}`, { method: "DELETE" }),
      updateProducts: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/collections/${id}/products`, { method: "POST", body: JSON.stringify(payload) }),
    },

    // Claims
    claim: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims`, { method: "POST", body: JSON.stringify(payload) }),
      updateItem: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims/${id}/items/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
      updateInboundItem: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims/${id}/inbound-items/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
      updateInboundShipping: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims/${id}/inbound-shipping/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
      deleteInboundShipping: (id: string, actionId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims/${id}/inbound-shipping/${actionId}`, { method: "DELETE" }),
      updateOutboundItem: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims/${id}/outbound-items/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
      updateOutboundShipping: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims/${id}/outbound-shipping/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
      deleteOutboundShipping: (id: string, actionId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/claims/${id}/outbound-shipping/${actionId}`, { method: "DELETE" }),
    },

    // Exchanges
    exchange: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/exchanges${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/exchanges/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/exchanges`, { method: "POST", body: JSON.stringify(payload) }),
      updateInboundItem: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/exchanges/${id}/inbound-items/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
      updateInboundShipping: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/exchanges/${id}/inbound-shipping/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
      deleteInboundShipping: (id: string, actionId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/exchanges/${id}/inbound-shipping/${actionId}`, { method: "DELETE" }),
      updateOutboundItem: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/exchanges/${id}/outbound-items/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
      updateOutboundShipping: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/exchanges/${id}/outbound-shipping/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
      deleteOutboundShipping: (id: string, actionId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/exchanges/${id}/outbound-shipping/${actionId}`, { method: "DELETE" }),
    },

    // Fulfillment Sets
    fulfillmentSet: {
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/fulfillment-sets/${id}`, { method: "DELETE" }),
      retrieveServiceZone: (fulfillmentSetId: string, serviceZoneId: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/fulfillment-sets/${fulfillmentSetId}/service-zones/${serviceZoneId}${this.buildQueryString(params)}`),
      createServiceZone: (fulfillmentSetId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/fulfillment-sets/${fulfillmentSetId}/service-zones`, { method: "POST", body: JSON.stringify(payload) }),
      updateServiceZone: (fulfillmentSetId: string, serviceZoneId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/fulfillment-sets/${fulfillmentSetId}/service-zones/${serviceZoneId}`, { method: "POST", body: JSON.stringify(payload) }),
      deleteServiceZone: (fulfillmentSetId: string, serviceZoneId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/fulfillment-sets/${fulfillmentSetId}/service-zones/${serviceZoneId}`, { method: "DELETE" }),
    },

    // Fulfillment Providers
    fulfillmentProvider: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/fulfillment-providers${this.buildQueryString(params)}`),
      listFulfillmentOptions: (providerId: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/fulfillment-providers/${providerId}/options`),
    },

    // Fulfillment
    fulfillment: {
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/fulfillments`, { method: "POST", body: JSON.stringify(payload) }),
      createShipment: (fulfillmentId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/fulfillments/${fulfillmentId}/shipments`, { method: "POST", body: JSON.stringify(payload) }),
    },

    // Invites
    invite: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/invites${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/invites/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/invites`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/invites/${id}`, { method: "DELETE" }),
      resend: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/invites/${id}/resend`, { method: "POST" }),
    },

    // Locales
    locale: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/locales${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/locales/${id}${this.buildQueryString(params)}`),
    },

    // Order Edits
    orderEdit: {
      updateOriginalItem: (id: string, itemId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/order-edits/${id}/items/${itemId}`, { method: "POST", body: JSON.stringify(payload) }),
      updateAddedItem: (id: string, actionId: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/order-edits/${id}/added-items/${actionId}`, { method: "POST", body: JSON.stringify(payload) }),
    },

    // Notifications
    notification: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/notifications${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/notifications/${id}${this.buildQueryString(params)}`),
    },

    // Payment Collections
    paymentCollection: {
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/payment-collections`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/payment-collections/${id}`, { method: "DELETE" }),
    },

    // Payments
    payment: {
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/payments/${id}${this.buildQueryString(params)}`),
      listPaymentProviders: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/payments/providers${this.buildQueryString(params)}`),
    },

    // Plugins
    plugin: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/plugins${this.buildQueryString(params)}`),
    },

    // Shipping Options
    shippingOption: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-options${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-options/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-options`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-options/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-options/${id}`, { method: "DELETE" }),
    },

    // Reservations
    reservation: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/reservations${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/reservations/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/reservations`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/reservations/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/reservations/${id}`, { method: "DELETE" }),
    },

    // Return Reasons
    returnReason: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/return-reasons${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/return-reasons/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/return-reasons`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/return-reasons/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/return-reasons/${id}`, { method: "DELETE" }),
    },

    // Shipping Option Types
    shippingOptionType: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-option-types${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/shipping-option-types/${id}${this.buildQueryString(params)}`),
    },

    // Translations
    translation: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/translations${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/translations/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/translations`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/translations/${id}`, { method: "POST", body: JSON.stringify(payload) }),
    },

    // Refund Reasons
    refundReason: {
      list: (params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/refund-reasons${this.buildQueryString(params)}`),
      retrieve: (id: string, params?: SDKRequestOptions) =>
        this.request(`${this.baseUrl}/api/shopify/admin/refund-reasons/${id}${this.buildQueryString(params)}`),
      create: (payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/refund-reasons`, { method: "POST", body: JSON.stringify(payload) }),
      update: (id: string, payload: any) =>
        this.request(`${this.baseUrl}/api/shopify/admin/refund-reasons/${id}`, { method: "POST", body: JSON.stringify(payload) }),
      delete: (id: string) =>
        this.request(`${this.baseUrl}/api/shopify/admin/refund-reasons/${id}`, { method: "DELETE" }),
    },


  }
}
