import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"
import { shopifyOrderToMedusa } from "@/lib/adapters/shopify-to-medusa"
import { ShopifyOrder } from "@/types/shopify"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const client = getShopifyClient()
    const response = await client.get<{ order: ShopifyOrder }>(
      `/orders/${params.id}.json`
    )

    const medusaOrder = shopifyOrderToMedusa(response.order)

    return NextResponse.json({ order: medusaOrder })
  } catch (error: any) {
    console.error("Error fetching order:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch order" },
      { status: 500 }
    )
  }
}


