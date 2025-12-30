import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string; ruleType: string } }
) {
  try {
    const client = getShopifyClient()
    const { id, ruleType } = params
    const searchParams = request.nextUrl.searchParams

    // Shopify doesn't have a direct promotions API, so we'll return a mock response
    return NextResponse.json({
      rules: [],
      count: 0,
      offset: 0,
      limit: 20,
    })
  } catch (error) {
    console.error("Promotion rules API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string; ruleType: string } }
) {
  try {
    const client = getShopifyClient()
    const { id, ruleType } = params
    const body = await request.json()

    // Shopify doesn't have a direct promotions API, so we'll return a mock response
    return NextResponse.json({
      rules: body.rules || [],
    })
  } catch (error) {
    console.error("Promotion rules API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; ruleType: string } }
) {
  try {
    const client = getShopifyClient()
    const { id, ruleType } = params
    const body = await request.json()

    // Shopify doesn't have a direct promotions API, so we'll return a mock response
    return NextResponse.json({
      rules: [],
    })
  } catch (error) {
    console.error("Promotion rules API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}


