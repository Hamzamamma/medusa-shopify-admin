import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ statistics: {} })
  } catch (error) {
    return NextResponse.json({ statistics: {} }, { status: 200 })
  }
}
