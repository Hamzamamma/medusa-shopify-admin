import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ returns: [], count: 0 })
  } catch (error) {
    return NextResponse.json({ returns: [], count: 0 }, { status: 200 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    return NextResponse.json({ return: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to initiate return" }, { status: 500 })
  }
}
