import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"

export async function GET(request: NextRequest) {
  try {
    const client = getShopifyClient()
    const searchParams = request.nextUrl.searchParams
    const days = parseInt(searchParams.get("days") || "30")

    // Fetch shop info
    const shopResponse = await client.get<{ shop: any }>("/shop.json")
    const shop = shopResponse.shop

    // Fetch recent orders for analytics
    const ordersResponse = await client.get<{ orders: any[] }>(
      "/orders.json",
      {
        limit: 250,
        status: "any",
        created_at_min: new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString(),
      }
    )

    const orders = ordersResponse.orders || []

    // Calculate metrics
    const totalRevenue = orders.reduce(
      (sum, order) => sum + parseFloat(order.total_price || "0"),
      0
    )

    const totalOrders = orders.length
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

    const fulfilledOrders = orders.filter(
      (o) => o.fulfillment_status === "fulfilled"
    ).length

    // Fetch products count
    const productsResponse = await client.get<{ products: any[] }>(
      "/products.json",
      { limit: 1 }
    )
    // Note: Shopify doesn't return total count in this endpoint
    // Would need to use GraphQL API for accurate count

    // Fetch customers count
    const customersResponse = await client.get<{ customers: any[] }>(
      "/customers.json",
      { limit: 1 }
    )

    return NextResponse.json({
      overview: {
        totalRevenue,
        totalOrders,
        averageOrderValue,
        fulfilledOrders,
        fulfillmentRate: totalOrders > 0 ? (fulfilledOrders / totalOrders) * 100 : 0,
        currency: shop.currency,
      },
      recentOrders: orders.slice(0, 10),
      period: {
        days,
        startDate: new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString(),
        endDate: new Date().toISOString(),
      },
    })
  } catch (error: any) {
    console.error("Error fetching analytics:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch analytics" },
      { status: 500 }
    )
  }
}


