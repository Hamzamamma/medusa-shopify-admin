import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    shipping_option_types: [
      {
        id: "sot_standard",
        name: "Standard Shipping",
        code: "standard",
        description: "Standard delivery 3-5 business days",
      },
      {
        id: "sot_express",
        name: "Express Shipping",
        code: "express",
        description: "Express delivery 1-2 business days",
      },
    ],
    count: 2,
    offset,
    limit,
  })
}
