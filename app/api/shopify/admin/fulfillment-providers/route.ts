import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    fulfillment_providers: [
      {
        id: "manual",
        is_installed: true,
      },
    ],
    count: 1,
    offset,
    limit,
  })
}
