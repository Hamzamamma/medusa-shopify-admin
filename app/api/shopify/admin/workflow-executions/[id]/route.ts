import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    return NextResponse.json({ workflow_execution: {} })
  } catch (error) {
    return NextResponse.json({ error: "Workflow execution not found" }, { status: 404 })
  }
}
