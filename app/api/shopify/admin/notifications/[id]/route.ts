import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    notification: {
      id,
      event_name: "notification",
      resource_type: "order",
      resource_id: null,
      to: null,
      data: {},
      created_at: new Date().toISOString(),
    },
  })
}
