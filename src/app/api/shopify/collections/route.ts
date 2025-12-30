import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"
import { shopifyCollectionToMedusa } from "@/lib/adapters/shopify-to-medusa"
import { ShopifyCollection } from "@/types/shopify"

export async function GET(request: NextRequest) {
  try {
    const client = getShopifyClient()
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get("limit") || "50"
    const page = searchParams.get("page") || "1"

    const params: Record<string, string | number> = {
      limit: parseInt(limit),
      page: parseInt(page),
    }

    const response = await client.get<{ custom_collections: ShopifyCollection[] }>(
      "/custom_collections.json",
      params
    )

    const medusaCollections = response.custom_collections.map(shopifyCollectionToMedusa)

    return NextResponse.json({
      collections: medusaCollections,
      count: medusaCollections.length,
      offset: (parseInt(page) - 1) * parseInt(limit),
      limit: parseInt(limit),
    })
  } catch (error: any) {
    console.error("Error fetching collections:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch collections" },
      { status: 500 }
    )
  }
}


