import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ stock_locations: [], count: 0 })
  } catch (error) {
    return NextResponse.json({ stock_locations: [], count: 0 }, { status: 200 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    return NextResponse.json({ stock_location: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create stock location" }, { status: 500 })
  }
}
