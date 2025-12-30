import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ promotions: [], count: 0 })
  } catch (error) {
    return NextResponse.json({ promotions: [], count: 0 }, { status: 200 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    return NextResponse.json({ promotion: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create promotion" }, { status: 500 })
  }
}
