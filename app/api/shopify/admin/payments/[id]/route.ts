import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    payment: {
      id,
      amount: 0,
      currency_code: "EUR",
      provider_id: "manual",
      data: {},
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  })
}
