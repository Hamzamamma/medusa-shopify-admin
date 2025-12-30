import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    return NextResponse.json({ created: [], updated: [], deleted: [] })
  } catch (error) {
    return NextResponse.json({ error: "Failed to batch update translations" }, { status: 500 })
  }
}
