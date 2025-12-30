import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"
import { shopifyCustomerToMedusa } from "@/lib/adapters/shopify-to-medusa"
import { ShopifyCustomer } from "@/types/shopify"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const client = getShopifyClient()
    const response = await client.get<{ customer: ShopifyCustomer }>(
      `/customers/${params.id}.json`
    )

    const medusaCustomer = shopifyCustomerToMedusa(response.customer)

    return NextResponse.json({ customer: medusaCustomer })
  } catch (error: any) {
    console.error("Error fetching customer:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch customer" },
      { status: 500 }
    )
  }
}


