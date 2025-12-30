import { NextRequest, NextResponse } from "next/server"

// GET - List products
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    // TODO: Connect to Shopify Admin API
    return NextResponse.json({ products: [], count: 0 })
  } catch (error) {
    return NextResponse.json({ products: [], count: 0 }, { status: 200 })
  }
}

// POST - Create product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    // TODO: Connect to Shopify Admin API
    return NextResponse.json({ product: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 })
  }
}
