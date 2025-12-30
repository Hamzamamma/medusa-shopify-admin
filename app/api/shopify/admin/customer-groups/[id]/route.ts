import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    customer_group: {
      id,
      name: "Customer Group",
      metadata: null,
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
    customer_group: {
      id,
      ...body,
      updated_at: new Date().toISOString(),
    },
  })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    id,
    object: "customer_group",
    deleted: true,
  })
}
