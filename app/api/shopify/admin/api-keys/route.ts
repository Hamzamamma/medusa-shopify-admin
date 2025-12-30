import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get("limit") || "20")
  const offset = parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    api_keys: [],
    count: 0,
    offset,
    limit,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const apiKey = {
    id: `pk_${Date.now()}`,
    title: body.title || "API Key",
    type: body.type || "publishable",
    token: `sk_${Math.random().toString(36).substring(2, 15)}`,
    last_used_at: null,
    created_by: body.created_by || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    revoked_at: null,
  }

  return NextResponse.json({ api_key: apiKey })
}
