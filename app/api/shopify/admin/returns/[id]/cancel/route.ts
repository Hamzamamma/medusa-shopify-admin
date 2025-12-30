import { NextRequest, NextResponse } from "next/server"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    return NextResponse.json({ return: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to cancel return" }, { status: 500 })
  }
}
