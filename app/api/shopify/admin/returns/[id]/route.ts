import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    return NextResponse.json({ return: {} })
  } catch (error) {
    return NextResponse.json({ error: "Return not found" }, { status: 404 })
  }
}
