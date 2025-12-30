import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    payment_collections: [],
    count: 0,
    offset,
    limit,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const paymentCollection = {
    id: `paycol_${Date.now()}`,
    region_id: body.region_id,
    currency_code: body.currency_code || "EUR",
    amount: body.amount || 0,
    authorized_amount: 0,
    status: "not_paid",
    payment_sessions: [],
    payments: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json({ payment_collection: paymentCollection })
}
