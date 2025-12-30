import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({ product_variants: [], count: 0 })
}


