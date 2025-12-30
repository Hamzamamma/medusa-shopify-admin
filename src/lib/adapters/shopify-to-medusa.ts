/**
 * Adapters to convert Shopify data format to UI-compatible format
 * This allows the UI components to work with Shopify backend
 * Note: No Medusa backend connection - Shopify only
 */

import {
  ShopifyProduct,
  ShopifyVariant,
  ShopifyOrder,
  ShopifyCustomer,
  ShopifyLineItem,
  ShopifyCollection,
} from "@/types/shopify"

// Medusa-compatible Product type
export interface MedusaProduct {
  id: string
  title: string
  subtitle: string | null
  description: string | null
  handle: string
  is_giftcard: boolean
  status: "draft" | "published"
  images: Array<{
    id: string
    url: string
    created_at: string
    updated_at: string
  }>
  thumbnail: string | null
  options: Array<{
    id: string
    title: string
    values: Array<{ id: string; value: string }>
  }>
  variants: MedusaProductVariant[]
  tags: Array<{ id: string; value: string }>
  collection_id: string | null
  collection: MedusaCollection | null
  type_id: string | null
  type: any
  created_at: string
  updated_at: string
  metadata: Record<string, any> | null
}

export interface MedusaProductVariant {
  id: string
  product_id: string
  title: string
  sku: string | null
  barcode: string | null
  ean: string | null
  upc: string | null
  inventory_quantity: number
  allow_backorder: boolean
  manage_inventory: boolean
  weight: number | null
  length: number | null
  height: number | null
  width: number | null
  origin_country: string | null
  mid_code: string | null
  material: string | null
  created_at: string
  updated_at: string
  metadata: Record<string, any> | null
  prices: Array<{
    id: string
    currency_code: string
    amount: number
    min_quantity: number | null
    max_quantity: number | null
  }>
  options: Record<string, string>
  product: MedusaProduct | null
}

export interface MedusaOrder {
  id: string
  status: "pending" | "completed" | "archived" | "canceled" | "requires_action"
  fulfillment_status: "not_fulfilled" | "partially_fulfilled" | "fulfilled" | "partially_shipped" | "shipped" | "partially_returned" | "returned" | "canceled" | "requires_action"
  payment_status: "not_paid" | "awaiting" | "captured" | "partially_refunded" | "refunded" | "canceled" | "requires_action"
  display_id: number
  cart_id: string | null
  customer_id: string | null
  email: string
  region_id: string
  region: any
  currency_code: string
  tax_rate: number | null
  discounts: Array<{
    id: string
    code: string
    is_dynamic: boolean
    is_disabled: boolean
    rule_id: string | null
  }>
  gift_cards: any[]
  shipping_methods: Array<{
    id: string
    name: string
    amount: number
    data: any
    tax_lines: any[]
  }>
  payments: Array<{
    id: string
    amount: number
    currency_code: string
  }>
  items: MedusaOrderItem[]
  shipping_address: MedusaAddress | null
  billing_address: MedusaAddress | null
  created_at: string
  updated_at: string
  canceled_at: string | null
  metadata: Record<string, any> | null
  no_notification: boolean
  idempotency_key: string | null
  subtotal: number
  tax_total: number
  shipping_total: number
  discount_total: number
  gift_card_total: number
  total: number
}

export interface MedusaOrderItem {
  id: string
  title: string
  description: string | null
  thumbnail: string | null
  is_giftcard: boolean
  should_merge: boolean
  allow_discounts: boolean
  has_shipping: boolean
  unit_price: number
  variant_id: string | null
  variant: MedusaProductVariant | null
  quantity: number
  fulfilled_quantity: number | null
  returned_quantity: number | null
  shipped_quantity: number | null
  refundable: number | null
  raw_discount_total: number
  raw_total: number
  tax_total: number
  total: number
  metadata: Record<string, any> | null
}

export interface MedusaAddress {
  id: string
  first_name: string
  last_name: string
  phone: string | null
  company: string | null
  address_1: string
  address_2: string | null
  city: string
  country_code: string
  province: string | null
  postal_code: string
  metadata: Record<string, any> | null
}

export interface MedusaCustomer {
  id: string
  email: string
  first_name: string | null
  last_name: string | null
  billing_address_id: string | null
  phone: string | null
  has_account: boolean
  metadata: Record<string, any> | null
  created_at: string
  updated_at: string
  deleted_at: string | null
  billing_address: MedusaAddress | null
  shipping_addresses: MedusaAddress[]
}

export interface MedusaCollection {
  id: string
  title: string
  handle: string
  created_at: string
  updated_at: string
}

/**
 * Convert Shopify Product to Medusa Product format
 */
export function shopifyProductToMedusa(shopifyProduct: ShopifyProduct): MedusaProduct {
  const variants: MedusaProductVariant[] = shopifyProduct.variants.map((variant, index) => ({
    id: String(variant.id),
    product_id: String(shopifyProduct.id),
    title: variant.title === "Default Title" ? shopifyProduct.title : variant.title,
    sku: variant.sku || null,
    barcode: variant.barcode || null,
    ean: null,
    upc: null,
    inventory_quantity: variant.inventory_quantity || 0,
    allow_backorder: variant.inventory_policy === "continue",
    manage_inventory: variant.inventory_management !== null,
    weight: variant.weight || null,
    length: null,
    height: null,
    width: null,
    origin_country: null,
    mid_code: null,
    material: null,
    created_at: variant.created_at,
    updated_at: variant.updated_at,
    metadata: null,
    prices: [
      {
        id: `price-${variant.id}`,
        currency_code: "USD", // Default, should be fetched from store
        amount: Math.round(parseFloat(variant.price) * 100), // Convert to cents
        min_quantity: null,
        max_quantity: null,
      },
    ],
    options: {
      ...(variant.option1 && { option1: variant.option1 }),
      ...(variant.option2 && { option2: variant.option2 }),
      ...(variant.option3 && { option3: variant.option3 }),
    },
    product: null,
  }))

  const options = shopifyProduct.options.map((opt, index) => ({
    id: String(opt.id),
    title: opt.name,
    values: opt.values.map((val, valIndex) => ({
      id: `opt-${opt.id}-${valIndex}`,
      value: val,
    })),
  }))

  const tags = shopifyProduct.tags
    ? shopifyProduct.tags.split(",").map((tag, index) => ({
        id: `tag-${index}`,
        value: tag.trim(),
      }))
    : []

  return {
    id: String(shopifyProduct.id),
    title: shopifyProduct.title,
    subtitle: null,
    description: shopifyProduct.body_html || null,
    handle: shopifyProduct.handle,
    is_giftcard: false,
    status: shopifyProduct.status === "active" ? "published" : "draft",
    images: shopifyProduct.images.map((img) => ({
      id: String(img.id),
      url: img.src,
      created_at: img.created_at,
      updated_at: img.updated_at,
    })),
    thumbnail: shopifyProduct.image?.src || shopifyProduct.images[0]?.src || null,
    options,
    variants,
    tags,
    collection_id: null, // Will be set if product is in a collection
    collection: null,
    type_id: null,
    type: null,
    created_at: shopifyProduct.created_at,
    updated_at: shopifyProduct.updated_at,
    metadata: null,
  }
}

/**
 * Convert Shopify Order to Medusa Order format
 */
export function shopifyOrderToMedusa(shopifyOrder: ShopifyOrder): MedusaOrder {
  const items: MedusaOrderItem[] = shopifyOrder.line_items.map((item) => ({
    id: String(item.id),
    title: item.title,
    description: item.variant_title || null,
    thumbnail: null, // Would need to fetch product image
    is_giftcard: item.gift_card,
    should_merge: false,
    allow_discounts: true,
    has_shipping: item.requires_shipping,
    unit_price: Math.round(parseFloat(item.price) * 100), // Convert to cents
    variant_id: item.variant_id ? String(item.variant_id) : null,
    variant: null,
    quantity: item.quantity,
    fulfilled_quantity: item.fulfillable_quantity || null,
    returned_quantity: null,
    shipped_quantity: null,
    refundable: null,
    raw_discount_total: Math.round(parseFloat(item.total_discount) * 100),
    raw_total: Math.round(parseFloat(item.price) * parseFloat(String(item.quantity)) * 100),
    tax_total: item.tax_lines.reduce((sum, tax) => sum + Math.round(parseFloat(tax.price) * 100), 0),
    total: Math.round(parseFloat(item.price) * parseFloat(String(item.quantity)) * 100),
    metadata: null,
  }))

  const shippingAddress: MedusaAddress | null = shopifyOrder.shipping_address
    ? {
        id: `addr-${shopifyOrder.id}-shipping`,
        first_name: shopifyOrder.shipping_address.first_name,
        last_name: shopifyOrder.shipping_address.last_name,
        phone: shopifyOrder.shipping_address.phone || null,
        company: shopifyOrder.shipping_address.company || null,
        address_1: shopifyOrder.shipping_address.address1,
        address_2: shopifyOrder.shipping_address.address2 || null,
        city: shopifyOrder.shipping_address.city,
        country_code: shopifyOrder.shipping_address.country_code,
        province: shopifyOrder.shipping_address.province || null,
        postal_code: shopifyOrder.shipping_address.zip,
        metadata: null,
      }
    : null

  const billingAddress: MedusaAddress | null = shopifyOrder.billing_address
    ? {
        id: `addr-${shopifyOrder.id}-billing`,
        first_name: shopifyOrder.billing_address.first_name,
        last_name: shopifyOrder.billing_address.last_name,
        phone: shopifyOrder.billing_address.phone || null,
        company: shopifyOrder.billing_address.company || null,
        address_1: shopifyOrder.billing_address.address1,
        address_2: shopifyOrder.billing_address.address2 || null,
        city: shopifyOrder.billing_address.city,
        country_code: shopifyOrder.billing_address.country_code,
        province: shopifyOrder.billing_address.province || null,
        postal_code: shopifyOrder.billing_address.zip,
        metadata: null,
      }
    : null

  // Map fulfillment status
  let fulfillmentStatus: MedusaOrder["fulfillment_status"] = "not_fulfilled"
  if (shopifyOrder.fulfillment_status === "fulfilled") {
    fulfillmentStatus = "fulfilled"
  } else if (shopifyOrder.fulfillment_status === "partial") {
    fulfillmentStatus = "partially_fulfilled"
  }

  // Map financial status to payment status
  let paymentStatus: MedusaOrder["payment_status"] = "not_paid"
  if (shopifyOrder.financial_status === "paid") {
    paymentStatus = "captured"
  } else if (shopifyOrder.financial_status === "pending") {
    paymentStatus = "awaiting"
  } else if (shopifyOrder.financial_status === "refunded") {
    paymentStatus = "refunded"
  } else if (shopifyOrder.financial_status === "partially_refunded") {
    paymentStatus = "partially_refunded"
  }

  // Map order status
  let status: MedusaOrder["status"] = "pending"
  if (shopifyOrder.cancelled_at) {
    status = "canceled"
  } else if (shopifyOrder.closed_at) {
    status = "completed"
  }

  return {
    id: String(shopifyOrder.id),
    status,
    fulfillment_status: fulfillmentStatus,
    payment_status: paymentStatus,
    display_id: shopifyOrder.number,
    cart_id: null,
    customer_id: shopifyOrder.customer ? String(shopifyOrder.customer.id) : null,
    email: shopifyOrder.email,
    region_id: "reg_shopify", // Placeholder
    region: null,
    currency_code: shopifyOrder.currency,
    tax_rate: null,
    discounts: shopifyOrder.discount_codes.map((discount, index) => ({
      id: `discount-${index}`,
      code: discount.code,
      is_dynamic: false,
      is_disabled: false,
      rule_id: null,
    })),
    gift_cards: [],
    shipping_methods: shopifyOrder.shipping_lines.map((shipping) => ({
      id: String(shipping.id),
      name: shipping.title,
      amount: Math.round(parseFloat(shipping.price) * 100),
      data: null,
      tax_lines: shipping.tax_lines.map((tax) => ({
        rate: tax.rate,
        name: tax.title,
        code: null,
        metadata: null,
      })),
    })),
    payments: [],
    items,
    shipping_address: shippingAddress,
    billing_address: billingAddress,
    created_at: shopifyOrder.created_at,
    updated_at: shopifyOrder.updated_at,
    canceled_at: shopifyOrder.cancelled_at || null,
    metadata: null,
    no_notification: false,
    idempotency_key: null,
    subtotal: Math.round(parseFloat(shopifyOrder.subtotal_price) * 100),
    tax_total: Math.round(parseFloat(shopifyOrder.total_tax) * 100),
    shipping_total: shopifyOrder.shipping_lines.reduce(
      (sum, line) => sum + Math.round(parseFloat(line.price) * 100),
      0
    ),
    discount_total: Math.round(parseFloat(shopifyOrder.total_discounts) * 100),
    gift_card_total: 0,
    total: Math.round(parseFloat(shopifyOrder.total_price) * 100),
  }
}

/**
 * Convert Shopify Customer to Medusa Customer format
 */
export function shopifyCustomerToMedusa(shopifyCustomer: ShopifyCustomer): MedusaCustomer {
  const addresses: MedusaAddress[] = shopifyCustomer.default_address
    ? [
        {
          id: `addr-${shopifyCustomer.id}`,
          first_name: shopifyCustomer.default_address.first_name,
          last_name: shopifyCustomer.default_address.last_name,
          phone: shopifyCustomer.default_address.phone || null,
          company: shopifyCustomer.default_address.company || null,
          address_1: shopifyCustomer.default_address.address1,
          address_2: shopifyCustomer.default_address.address2 || null,
          city: shopifyCustomer.default_address.city,
          country_code: shopifyCustomer.default_address.country_code,
          province: shopifyCustomer.default_address.province || null,
          postal_code: shopifyCustomer.default_address.zip,
          metadata: null,
        },
      ]
    : []

  return {
    id: String(shopifyCustomer.id),
    email: shopifyCustomer.email,
    first_name: shopifyCustomer.first_name || null,
    last_name: shopifyCustomer.last_name || null,
    billing_address_id: shopifyCustomer.default_address ? `addr-${shopifyCustomer.id}` : null,
    phone: shopifyCustomer.phone || null,
    has_account: shopifyCustomer.verified_email,
    metadata: null,
    created_at: shopifyCustomer.created_at,
    updated_at: shopifyCustomer.updated_at,
    deleted_at: null,
    billing_address: shopifyCustomer.default_address
      ? addresses[0]
      : null,
    shipping_addresses: addresses,
  }
}

/**
 * Convert Shopify Collection to Medusa Collection format
 */
export function shopifyCollectionToMedusa(shopifyCollection: ShopifyCollection): MedusaCollection {
  return {
    id: String(shopifyCollection.id),
    title: shopifyCollection.title,
    handle: shopifyCollection.handle,
    created_at: shopifyCollection.updated_at, // Shopify doesn't have created_at for collections
    updated_at: shopifyCollection.updated_at,
  }
}

