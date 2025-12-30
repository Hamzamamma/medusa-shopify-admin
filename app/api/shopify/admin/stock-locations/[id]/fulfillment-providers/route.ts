import { NextRequest, NextResponse } from "next/server"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    return NextResponse.json({ stock_location: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update fulfillment providers" }, { status: 500 })
  }
}
