import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    fulfillment_options: [
      {
        id: `${id}_standard`,
        name: "Standard Shipping",
      },
      {
        id: `${id}_express`,
        name: "Express Shipping",
      },
    ],
  })
}
