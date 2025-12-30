import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    return NextResponse.json({ variants: [], count: 0 })
  } catch (error) {
    return NextResponse.json({ variants: [], count: 0 }, { status: 200 })
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    return NextResponse.json({ variant: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create variant" }, { status: 500 })
  }
}
