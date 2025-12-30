import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"
import { shopifyOrderToMedusa } from "@/lib/adapters/shopify-to-medusa"

export async function GET(request: NextRequest) {
  try {
    const client = getShopifyClient()
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get("limit") || "50"
    const offset = searchParams.get("offset") || "0"
    // Note: Shopify API doesn't support 'fields' parameter, so we ignore it

    const params: Record<string, string | number> = {
      limit: parseInt(limit),
      page: Math.floor(parseInt(offset) / parseInt(limit)) + 1,
      status: "any",
    }

    const response = await client.get<{ orders?: any[] }>("/orders.json", params)

    const orders = response.orders || []
    const medusaOrders = orders.map(shopifyOrderToMedusa)

    return NextResponse.json({
      orders: medusaOrders,
      count: medusaOrders.length,
      offset: parseInt(offset),
      limit: parseInt(limit),
    })
  } catch (error: any) {
    console.error("Error fetching orders:", error)
    // Return empty structure instead of error to prevent UI crashes
    return NextResponse.json({
      orders: [],
      count: 0,
      offset: parseInt(request.nextUrl.searchParams.get("offset") || "0"),
      limit: parseInt(request.nextUrl.searchParams.get("limit") || "50"),
    })
  }
}

