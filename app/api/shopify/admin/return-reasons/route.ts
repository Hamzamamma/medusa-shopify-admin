import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    return_reasons: [
      {
        id: "rr_wrong_item",
        value: "wrong_item",
        label: "Wrong Item",
        description: "Received the wrong item",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: "rr_damaged",
        value: "damaged",
        label: "Damaged",
        description: "Item arrived damaged",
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

  const returnReason = {
    id: `rr_${Date.now()}`,
    value: body.value || "custom",
    label: body.label || "Custom Reason",
    description: body.description || "",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json({ return_reason: returnReason })
}
