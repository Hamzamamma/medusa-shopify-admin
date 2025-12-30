"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Download, FileText, FileSpreadsheet, File } from "lucide-react"

interface ExportButtonProps<T extends Record<string, any>> {
  data: T[]
  columns: Array<{ key: keyof T; label: string }>
  filename: string
  title: string
  tableElement?: HTMLElement | null
}

export function ExportButton<T extends Record<string, any>>({
  data,
  columns,
  filename,
  title,
  tableElement,
}: ExportButtonProps<T>) {
  const handleExportCSV = () => {
    // Simple CSV export
    const headers = columns.map((col) => col.label).join(",")
    const rows = data.map((row) =>
      columns.map((col) => `"${row[col.key] ?? ""}"`).join(",")
    )
    const csv = [headers, ...rows].join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${filename}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleExportExcel = () => {
    // For now, export as CSV (Excel can open CSV)
    handleExportCSV()
  }

  const handleExportPDF = () => {
    // Simple PDF export using window.print or a library
    if (tableElement) {
      const printWindow = window.open("", "_blank")
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>${title}</title>
              <style>
                table { border-collapse: collapse; width: 100%; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
              </style>
            </head>
            <body>
              <h1>${title}</h1>
              ${tableElement.outerHTML}
            </body>
          </html>
        `)
        printWindow.document.close()
        printWindow.print()
      }
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Esporta
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleExportCSV}>
          <FileText className="h-4 w-4 mr-2" />
          Esporta CSV
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportExcel}>
          <FileSpreadsheet className="h-4 w-4 mr-2" />
          Esporta Excel
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportPDF}>
          <File className="h-4 w-4 mr-2" />
          Esporta PDF
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
