// Shopify API Types

export interface ShopifyProduct {
  id: number
  title: string
  body_html: string
  vendor: string
  product_type: string
  created_at: string
  handle: string
  updated_at: string
  published_at: string | null
  template_suffix: string | null
  status: "active" | "archived" | "draft"
  published_scope: string
  tags: string
  admin_graphql_api_id: string
  variants: ShopifyVariant[]
  options: ShopifyProductOption[]
  images: ShopifyImage[]
  image: ShopifyImage | null
}

export interface ShopifyVariant {
  id: number
  product_id: number
  title: string
  price: string
  sku: string
  position: number
  compare_at_price: string | null
  fulfillment_service: string
  inventory_management: string | null
  inventory_policy: string
  option1: string | null
  option2: string | null
  option3: string | null
  created_at: string
  updated_at: string
  taxable: boolean
  barcode: string | null
  grams: number
  image_id: number | null
  weight: number
  weight_unit: string
  inventory_item_id: number
  inventory_quantity: number
  old_inventory_quantity: number
  requires_shipping: boolean
  admin_graphql_api_id: string
}

export interface ShopifyProductOption {
  id: number
  product_id: number
  name: string
  position: number
  values: string[]
}

export interface ShopifyImage {
  id: number
  product_id: number
  position: number
  created_at: string
  updated_at: string
  alt: string | null
  width: number
  height: number
  src: string
  variant_ids: number[]
  admin_graphql_api_id: string
}

export interface ShopifyOrder {
  id: number
  email: string
  closed_at: string | null
  created_at: string
  updated_at: string
  number: number
  note: string | null
  token: string
  gateway: string
  test: boolean
  total_price: string
  subtotal_price: string
  total_weight: number
  total_tax: string
  currency: string
  financial_status: string
  fulfillment_status: string | null
  confirmed: boolean
  total_discounts: string
  buyer_accepts_marketing: boolean
  name: string
  referring_site: string | null
  landing_site: string | null
  cancelled_at: string | null
  cancel_reason: string | null
  total_line_items_price: string
  total_duties: string | null
  billing_address: ShopifyAddress | null
  shipping_address: ShopifyAddress | null
  customer: ShopifyCustomer | null
  line_items: ShopifyLineItem[]
  shipping_lines: ShopifyShippingLine[]
  tax_lines: ShopifyTaxLine[]
  discount_codes: ShopifyDiscountCode[]
  fulfillments: ShopifyFulfillment[]
  admin_graphql_api_id: string
}

export interface ShopifyLineItem {
  id: number
  variant_id: number | null
  title: string
  quantity: number
  sku: string
  variant_title: string | null
  vendor: string | null
  fulfillment_service: string
  product_id: number | null
  requires_shipping: boolean
  taxable: boolean
  gift_card: boolean
  name: string
  variant_inventory_management: string | null
  properties: Array<{ name: string; value: string }>
  product_exists: boolean
  fulfillable_quantity: number
  grams: number
  price: string
  total_discount: string
  fulfillment_status: string | null
  discount_allocations: Array<{
    amount: string
    discount_application_index: number
  }>
  duties: any[]
  admin_graphql_api_id: string
  tax_lines: ShopifyTaxLine[]
}

export interface ShopifyAddress {
  first_name: string
  address1: string
  phone: string | null
  city: string
  zip: string
  province: string | null
  country: string
  last_name: string
  address2: string | null
  company: string | null
  latitude: number | null
  longitude: number | null
  name: string
  country_code: string
  province_code: string | null
}

export interface ShopifyCustomer {
  id: number
  email: string
  accepts_marketing: boolean
  created_at: string
  updated_at: string
  first_name: string
  last_name: string
  orders_count: number
  state: string
  total_spent: string
  last_order_id: number | null
  note: string | null
  verified_email: boolean
  multipass_identifier: string | null
  tax_exempt: boolean
  phone: string | null
  tags: string
  last_order_name: string | null
  currency: string
  accepts_marketing_updated_at: string
  marketing_opt_in_level: string | null
  tax_exemptions: any[]
  admin_graphql_api_id: string
  default_address: ShopifyAddress | null
}

export interface ShopifyShippingLine {
  id: number
  title: string
  price: string
  code: string | null
  source: string
  phone: string | null
  requested_fulfillment_service_id: string | null
  delivery_category: string | null
  carrier_identifier: string | null
  discounted_price: string
  tax_lines: ShopifyTaxLine[]
}

export interface ShopifyTaxLine {
  title: string
  price: string
  rate: number
}

export interface ShopifyDiscountCode {
  code: string
  amount: string
  type: string
}

export interface ShopifyFulfillment {
  id: number
  order_id: number
  status: string
  created_at: string
  service: string
  updated_at: string
  tracking_company: string | null
  shipment_status: string | null
  location_id: number | null
  origin_address: any
  receipt: any
  name: string
  admin_graphql_api_id: string
  tracking_numbers: string[]
  tracking_number: string | null
  tracking_urls: string[]
  tracking_url: string | null
  line_items: ShopifyLineItem[]
}

export interface ShopifyCollection {
  id: number
  handle: string
  title: string
  updated_at: string
  body_html: string | null
  published_at: string | null
  sort_order: string
  template_suffix: string | null
  disjunctive: boolean
  rules: Array<{
    column: string
    relation: string
    condition: string
  }>
  published_scope: string
  admin_graphql_api_id: string
}

export interface ShopifyInventoryItem {
  id: number
  sku: string
  created_at: string
  updated_at: string
  requires_shipping: boolean
  cost: string | null
  country_code_of_origin: string | null
  province_code_of_origin: string | null
  harmonized_system_code: string | null
  tracked: boolean
  country_harmonized_system_codes: any[]
  admin_graphql_api_id: string
}

export interface ShopifyLocation {
  id: number
  name: string
  address1: string
  address2: string | null
  city: string
  zip: string
  province: string | null
  country: string
  phone: string | null
  created_at: string
  updated_at: string
  country_code: string
  country_name: string
  province_code: string | null
  legacy: boolean
  active: boolean
  admin_graphql_api_id: string
}

export interface ShopifyInventoryLevel {
  inventory_item_id: number
  location_id: number
  available: number
  updated_at: string
  admin_graphql_api_id: string
}


