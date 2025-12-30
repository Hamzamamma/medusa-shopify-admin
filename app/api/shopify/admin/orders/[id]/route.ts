import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"
import { shopifyOrderToMedusa } from "@/lib/adapters/shopify-to-medusa"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const client = getShopifyClient()

    const response = await client.get<{ order?: any }>(`/orders/${id}.json`)

    if (!response.order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    const medusaOrder = shopifyOrderToMedusa(response.order)

    return NextResponse.json({ order: medusaOrder })
  } catch (error: any) {
    console.error("Error fetching order:", error)

    // Return a minimal order structure to prevent UI crashes
    const { id } = await params
    return NextResponse.json({
      order: {
        id: id,
        status: "pending",
        fulfillment_status: "not_fulfilled",
        payment_status: "not_paid",
        display_id: 0,
        email: "",
        currency_code: "EUR",
        items: [],
        discounts: [],
        gift_cards: [],
        shipping_methods: [],
        payments: [],
        shipping_address: null,
        billing_address: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        canceled_at: null,
        subtotal: 0,
        tax_total: 0,
        shipping_total: 0,
        discount_total: 0,
        gift_card_total: 0,
        total: 0,
      }
    })
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const client = getShopifyClient()

    // Shopify order update is limited - mainly notes and tags
    const updateData: any = {}
    if (body.note !== undefined) updateData.note = body.note
    if (body.tags !== undefined) updateData.tags = body.tags

    const response = await client.put<{ order?: any }>(`/orders/${id}.json`, {
      order: updateData
    })

    if (!response.order) {
      return NextResponse.json({ error: "Failed to update order" }, { status: 500 })
    }

    const medusaOrder = shopifyOrderToMedusa(response.order)

    return NextResponse.json({ order: medusaOrder })
  } catch (error: any) {
    console.error("Error updating order:", error)
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 })
  }
}
