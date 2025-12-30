import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Return a mock price preference
    const pricePreference = {
      id,
      attribute: "currency_code",
      value: "EUR",
      is_tax_inclusive: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    return NextResponse.json({ price_preference: pricePreference })
  } catch (error) {
    console.error("Error fetching price preference:", error)
    return NextResponse.json(
      { error: "Price preference not found" },
      { status: 404 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    // Update mock price preference
    const pricePreference = {
      id,
      attribute: body.attribute || "currency_code",
      value: body.value || "EUR",
      is_tax_inclusive: body.is_tax_inclusive ?? false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    return NextResponse.json({ price_preference: pricePreference })
  } catch (error) {
    console.error("Error updating price preference:", error)
    return NextResponse.json(
      { error: "Failed to update price preference" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    return NextResponse.json({
      id,
      object: "price_preference",
      deleted: true,
    })
  } catch (error) {
    console.error("Error deleting price preference:", error)
    return NextResponse.json(
      { error: "Failed to delete price preference" },
      { status: 500 }
    )
  }
}
