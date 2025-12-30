import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"

export async function GET(
  request: NextRequest,
  { params }: { params: { ruleType: string; ruleValue: string } }
) {
  try {
    const client = getShopifyClient()
    const { ruleType, ruleValue } = params
    const searchParams = request.nextUrl.searchParams

    // Shopify doesn't have a direct promotions API, so we'll return a mock response
    return NextResponse.json({
      values: [],
    })
  } catch (error) {
    console.error("Promotion rule values API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}


