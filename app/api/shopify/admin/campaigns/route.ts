import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    campaigns: [],
    count: 0,
    offset,
    limit,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const campaign = {
    id: `camp_${Date.now()}`,
    name: body.name || "New Campaign",
    description: body.description || "",
    currency: body.currency || "EUR",
    campaign_identifier: body.campaign_identifier || "",
    starts_at: body.starts_at || null,
    ends_at: body.ends_at || null,
    budget: body.budget || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  return NextResponse.json({ campaign })
}
