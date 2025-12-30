import { NextRequest, NextResponse } from "next/server"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    return NextResponse.json({ line_item: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to add line item" }, { status: 500 })
  }
}
