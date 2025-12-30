import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    claims: [],
    count: 0,
    offset,
    limit,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const claim = {
    id: `claim_${Date.now()}`,
    order_id: body.order_id,
    type: body.type || "replace",
    payment_status: "not_refunded",
    fulfillment_status: "not_fulfilled",
    claim_items: [],
    additional_items: [],
    shipping_methods: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json({ claim })
}
