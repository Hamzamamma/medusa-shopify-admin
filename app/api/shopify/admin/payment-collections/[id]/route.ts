import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    payment_collection: {
      id,
      region_id: null,
      currency_code: "EUR",
      amount: 0,
      authorized_amount: 0,
      status: "not_paid",
      payment_sessions: [],
      payments: [],
      created_at: new Date().toISOString(),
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
    object: "payment_collection",
    deleted: true,
  })
}
