import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ settings: {} })
  } catch (error) {
    return NextResponse.json({ settings: {} }, { status: 200 })
  }
}
