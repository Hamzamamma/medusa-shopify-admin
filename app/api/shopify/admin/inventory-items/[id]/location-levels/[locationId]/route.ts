import { NextRequest, NextResponse } from "next/server"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string; locationId: string } }
) {
  try {
    const body = await request.json()
    return NextResponse.json({ location_level: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update location level" }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; locationId: string } }
) {
  try {
    return NextResponse.json({ id: params.locationId, object: "location_level", deleted: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete location level" }, { status: 500 })
  }
}
