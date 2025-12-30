import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: { entity: string } }
) {
  try {
    return NextResponse.json({ columns: [] })
  } catch (error) {
    return NextResponse.json({ columns: [] }, { status: 200 })
  }
}
