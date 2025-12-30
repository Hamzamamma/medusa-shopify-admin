import { NextRequest, NextResponse } from "next/server"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    return NextResponse.json({ order: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to unarchive order" }, { status: 500 })
  }
}
