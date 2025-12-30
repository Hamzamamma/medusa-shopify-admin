import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    shipping_options: [],
    count: 0,
    offset,
    limit,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const shippingOption = {
    id: `so_${Date.now()}`,
    name: body.name || "Shipping Option",
    price_type: body.price_type || "flat_rate",
    amount: body.amount || 0,
    is_return: body.is_return || false,
    provider_id: body.provider_id || "manual",
    data: body.data || {},
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json({ shipping_option: shippingOption })
}
