import { NextRequest, NextResponse } from "next/server"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string; optionId: string } }
) {
  try {
    const body = await request.json()
    return NextResponse.json({ product_option: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update option" }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; optionId: string } }
) {
  try {
    return NextResponse.json({ id: params.optionId, object: "product_option", deleted: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete option" }, { status: 500 })
  }
}
