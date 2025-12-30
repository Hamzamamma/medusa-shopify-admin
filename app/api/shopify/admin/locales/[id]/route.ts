import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const localeMap: Record<string, any> = {
    en: { code: "en", name: "English" },
    it: { code: "it", name: "Italian" },
    de: { code: "de", name: "German" },
    fr: { code: "fr", name: "French" },
    es: { code: "es", name: "Spanish" },
  }

  return NextResponse.json({
    locale: localeMap[id] || { code: id, name: id },
  })
}
