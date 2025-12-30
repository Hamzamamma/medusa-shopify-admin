import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    order_edit: {
      id,
      order_id: null,
      status: "created",
      changes: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  return NextResponse.json({
    order_edit: {
      id,
      ...body,
      updated_at: new Date().toISOString(),
    },
  })
}
