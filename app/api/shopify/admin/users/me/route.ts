import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ user: {} })
  } catch (error) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }
}
