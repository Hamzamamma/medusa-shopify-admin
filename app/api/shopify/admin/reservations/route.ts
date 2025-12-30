import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    reservations: [],
    count: 0,
    offset,
    limit,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const reservation = {
    id: `resv_${Date.now()}`,
    line_item_id: body.line_item_id,
    location_id: body.location_id,
    inventory_item_id: body.inventory_item_id,
    quantity: body.quantity || 1,
    external_id: body.external_id || null,
    description: body.description || "",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json({ reservation })
}
