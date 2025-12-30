import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: { entity: string } }
) {
  try {
    return NextResponse.json({ configuration: {} })
  } catch (error) {
    return NextResponse.json({ configuration: {} }, { status: 200 })
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { entity: string } }
) {
  try {
    const body = await request.json()
    return NextResponse.json({ configuration: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to set active configuration" }, { status: 500 })
  }
}
