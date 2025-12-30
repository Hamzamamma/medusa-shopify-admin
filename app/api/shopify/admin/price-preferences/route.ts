import { NextRequest, NextResponse } from "next/server"

// Price preferences don't exist in Shopify - return empty/default data
// This is a Medusa-specific feature for handling currency display preferences

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get("limit") || "20")
    const offset = parseInt(searchParams.get("offset") || "0")

    // Return empty price preferences list
    return NextResponse.json({
      price_preferences: [],
      count: 0,
      offset,
      limit,
    })
  } catch (error) {
    console.error("Error fetching price preferences:", error)
    return NextResponse.json({
      price_preferences: [],
      count: 0,
      offset: 0,
      limit: 20,
    })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Create a mock price preference (stored locally or in memory)
    const pricePreference = {
      id: `pp_${Date.now()}`,
      attribute: body.attribute || "currency_code",
      value: body.value || "EUR",
      is_tax_inclusive: body.is_tax_inclusive ?? false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    return NextResponse.json({ price_preference: pricePreference })
  } catch (error) {
    console.error("Error creating price preference:", error)
    return NextResponse.json(
      { error: "Failed to create price preference" },
      { status: 500 }
    )
  }
}
