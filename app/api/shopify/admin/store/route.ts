import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ stores: [{ id: "default", name: "Store" }] })
  } catch (error) {
    return NextResponse.json({ stores: [] }, { status: 200 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    return NextResponse.json({ store: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update store" }, { status: 500 })
  }
}
