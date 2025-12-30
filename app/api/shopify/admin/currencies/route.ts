import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "50")
  const offset = parseInt(searchParams.get("offset") || "0")

  const currencies = [
    { code: "EUR", symbol: "€", symbol_native: "€", name: "Euro" },
    { code: "USD", symbol: "$", symbol_native: "$", name: "US Dollar" },
    { code: "GBP", symbol: "£", symbol_native: "£", name: "British Pound" },
    { code: "CHF", symbol: "CHF", symbol_native: "CHF", name: "Swiss Franc" },
    { code: "JPY", symbol: "¥", symbol_native: "￥", name: "Japanese Yen" },
  ]

  return NextResponse.json({
    currencies,
    count: currencies.length,
    offset,
    limit,
  })
}
