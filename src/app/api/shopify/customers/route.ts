import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"
import { shopifyCustomerToMedusa } from "@/lib/adapters/shopify-to-medusa"
import { ShopifyCustomer } from "@/types/shopify"

export async function GET(request: NextRequest) {
  try {
    const client = getShopifyClient()
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get("limit") || "50"
    const page = searchParams.get("page") || "1"
    const search = searchParams.get("search") || ""

    const params: Record<string, string | number> = {
      limit: parseInt(limit),
      page: parseInt(page),
    }

    if (search) {
      params.query = search
    }

    const response = await client.get<{ customers: ShopifyCustomer[] }>(
      "/customers.json",
      params
    )

    const medusaCustomers = response.customers.map(shopifyCustomerToMedusa)

    return NextResponse.json({
      customers: medusaCustomers,
      count: medusaCustomers.length,
      offset: (parseInt(page) - 1) * parseInt(limit),
      limit: parseInt(limit),
    })
  } catch (error: any) {
    console.error("Error fetching customers:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch customers" },
      { status: 500 }
    )
  }
}


