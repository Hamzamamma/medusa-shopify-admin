import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    campaign: {
      id,
      name: "Campaign",
      description: "",
      currency: "EUR",
      campaign_identifier: "",
      starts_at: null,
      ends_at: null,
      budget: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  return NextResponse.json({
    campaign: {
      id,
      ...body,
      updated_at: new Date().toISOString(),
    },
  })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    id,
    object: "campaign",
    deleted: true,
  })
}
