"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

interface ChartWrapperProps {
  title: string
  description?: string
  children: React.ReactNode
  loading?: boolean
  empty?: boolean
  emptyMessage?: string
  showExport?: boolean
  onExport?: () => void
}

export function ChartWrapper({
  title,
  description,
  children,
  loading = false,
  empty = false,
  emptyMessage = "Nessun dato disponibile",
  showExport = false,
  onExport,
}: ChartWrapperProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
          {showExport && (
            <Button variant="outline" size="sm" onClick={onExport}>
              <Download className="h-4 w-4 mr-2" />
              Esporta
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-[300px] w-full" />
          </div>
        ) : empty ? (
          <div className="flex items-center justify-center h-[300px] text-muted-foreground">
            <p>{emptyMessage}</p>
          </div>
        ) : (
          <div>{children}</div>
        )}
      </CardContent>
    </Card>
  )
}
