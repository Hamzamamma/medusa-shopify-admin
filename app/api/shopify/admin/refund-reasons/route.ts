import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    refund_reasons: [
      {
        id: "refr_customer_request",
        value: "customer_request",
        label: "Customer Request",
        description: "Customer requested a refund",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: "refr_defective",
        value: "defective",
        label: "Defective Product",
        description: "Product was defective",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ],
    count: 2,
    offset,
    limit,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const refundReason = {
    id: `refr_${Date.now()}`,
    value: body.value || "custom",
    label: body.label || "Custom Reason",
    description: body.description || "",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json({ refund_reason: refundReason })
}
