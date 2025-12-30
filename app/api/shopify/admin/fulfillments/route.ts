import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    fulfillments: [],
    count: 0,
    offset,
    limit,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const fulfillment = {
    id: `ful_${Date.now()}`,
    location_id: body.location_id,
    order_id: body.order_id,
    provider_id: body.provider_id || "manual",
    items: body.items || [],
    tracking_links: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json({ fulfillment })
}
