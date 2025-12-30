import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"
import { shopifyOrderToMedusa } from "@/lib/adapters/shopify-to-medusa"
import { ShopifyOrder } from "@/types/shopify"

export async function GET(request: NextRequest) {
  try {
    const client = getShopifyClient()
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get("limit") || "50"
    const page = searchParams.get("page") || "1"
    const status = searchParams.get("status") || "any"

    const params: Record<string, string | number> = {
      limit: parseInt(limit),
      page: parseInt(page),
      status: status,
    }

    const response = await client.get<{ orders: ShopifyOrder[] }>("/orders.json", params)

    const medusaOrders = response.orders.map(shopifyOrderToMedusa)

    return NextResponse.json({
      orders: medusaOrders,
      count: medusaOrders.length,
      offset: (parseInt(page) - 1) * parseInt(limit),
      limit: parseInt(limit),
    })
  } catch (error: any) {
    console.error("Error fetching orders:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch orders" },
      { status: 500 }
    )
  }
}


