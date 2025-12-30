import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    return NextResponse.json({ order: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to preview order" }, { status: 500 })
  }
}


export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    return NextResponse.json({ order: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to preview order" }, { status: 500 })
  }
}
