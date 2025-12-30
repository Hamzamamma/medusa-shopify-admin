import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const currencyMap: Record<string, any> = {
    EUR: { code: "EUR", symbol: "€", symbol_native: "€", name: "Euro" },
    USD: { code: "USD", symbol: "$", symbol_native: "$", name: "US Dollar" },
    GBP: { code: "GBP", symbol: "£", symbol_native: "£", name: "British Pound" },
  }

  return NextResponse.json({
    currency: currencyMap[id] || { code: id, symbol: id, symbol_native: id, name: id },
  })
}
