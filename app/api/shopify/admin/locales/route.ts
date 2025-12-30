import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "50")
  const offset = parseInt(searchParams.get("offset") || "0")

  const locales = [
    { code: "en", name: "English" },
    { code: "it", name: "Italian" },
    { code: "de", name: "German" },
    { code: "fr", name: "French" },
    { code: "es", name: "Spanish" },
  ]

  return NextResponse.json({
    locales,
    count: locales.length,
    offset,
    limit,
  })
}
