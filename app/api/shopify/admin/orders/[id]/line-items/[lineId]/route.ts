import { NextRequest, NextResponse } from "next/server"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string; lineId: string } }
) {
  try {
    const body = await request.json()
    return NextResponse.json({ line_item: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update line item" }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; lineId: string } }
) {
  try {
    return NextResponse.json({ id: params.lineId, object: "line_item", deleted: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete line item" }, { status: 500 })
  }
}
