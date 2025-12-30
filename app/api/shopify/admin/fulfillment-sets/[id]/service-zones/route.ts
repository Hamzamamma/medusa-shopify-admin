import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    service_zones: [],
  })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  const serviceZone = {
    id: `sz_${Date.now()}`,
    name: body.name || "Service Zone",
    fulfillment_set_id: id,
    geo_zones: body.geo_zones || [],
    shipping_options: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json({ service_zone: serviceZone })
}
