"use client"

import { useQuery } from "@tanstack/react-query"

export default function HomePage() {
  const { data, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: async () => {
      const res = await fetch("/api/shopify/analytics?days=30")
      if (!res.ok) throw new Error("Failed to fetch analytics")
      return res.json()
    },
  })

  if (isLoading) {
    return <div>Loading...</div>
  }

  const { overview } = data || {}

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-gray-500">Overview of your store</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border bg-card p-6">
          <div className="text-sm font-medium text-muted-foreground">
            Total Revenue
          </div>
          <div className="mt-2 text-2xl font-bold">
            {overview?.currency || "$"}
            {overview?.totalRevenue?.toFixed(2) || "0.00"}
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <div className="text-sm font-medium text-muted-foreground">
            Total Orders
          </div>
          <div className="mt-2 text-2xl font-bold">
            {overview?.totalOrders || 0}
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <div className="text-sm font-medium text-muted-foreground">
            Average Order Value
          </div>
          <div className="mt-2 text-2xl font-bold">
            {overview?.currency || "$"}
            {overview?.averageOrderValue?.toFixed(2) || "0.00"}
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <div className="text-sm font-medium text-muted-foreground">
            Fulfillment Rate
          </div>
          <div className="mt-2 text-2xl font-bold">
            {overview?.fulfillmentRate?.toFixed(1) || "0"}%
          </div>
        </div>
      </div>
    </div>
  )
}


