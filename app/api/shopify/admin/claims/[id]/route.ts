import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    claim: {
      id,
      order_id: null,
      type: "replace",
      payment_status: "not_refunded",
      fulfillment_status: "not_fulfilled",
      claim_items: [],
      additional_items: [],
      shipping_methods: [],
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
    claim: {
      id,
      ...body,
      updated_at: new Date().toISOString(),
    },
  })
}
