import { NextRequest, NextResponse } from "next/server"

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    return NextResponse.json({ claim: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create claim" }, { status: 500 })
  }
}


export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    return NextResponse.json({ claim: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create claim" }, { status: 500 })
  }
}
