import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ workflow_executions: [], count: 0 })
  } catch (error) {
    return NextResponse.json({ workflow_executions: [], count: 0 }, { status: 200 })
  }
}
