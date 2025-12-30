import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; zoneId: string }> }
) {
  const { id, zoneId } = await params

  return NextResponse.json({
    service_zone: {
      id: zoneId,
      name: "Service Zone",
      fulfillment_set_id: id,
      geo_zones: [],
      shipping_options: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; zoneId: string }> }
) {
  const { id, zoneId } = await params
  const body = await request.json()

  return NextResponse.json({
    service_zone: {
      id: zoneId,
      fulfillment_set_id: id,
      ...body,
      updated_at: new Date().toISOString(),
    },
  })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; zoneId: string }> }
) {
  const { zoneId } = await params

  return NextResponse.json({
    id: zoneId,
    object: "service_zone",
    deleted: true,
  })
}
