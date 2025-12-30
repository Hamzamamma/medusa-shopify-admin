import { NextRequest, NextResponse } from "next/server"

// GET - List categories
export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ product_categories: [], count: 0 })
  } catch (error) {
    return NextResponse.json({ product_categories: [], count: 0 }, { status: 200 })
  }
}

// POST - Create category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    return NextResponse.json({ product_category: {} })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 })
  }
}
