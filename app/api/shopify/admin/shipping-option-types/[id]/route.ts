import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  return NextResponse.json({
    shipping_option_type: {
      id,
      name: "Shipping Option Type",
      code: "custom",
      description: "",
    },
  })
}
