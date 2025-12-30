"use client"

import { Spinner } from "@medusajs/icons"
import { Navigate, Outlet, useLocation } from "react-router-dom"
import { SearchProvider } from "../../../providers/search-provider"
import { SidebarProvider } from "../../../providers/sidebar-provider"

// Shopify mode: bypass Medusa authentication
const SHOPIFY_MODE = true

// Mock user for Shopify backend
const shopifyUser = {
  id: "shopify-admin",
  email: "admin@shopify.com",
  first_name: "Shopify",
  last_name: "Admin",
}

export const ProtectedRoute = () => {
  const location = useLocation()

  // In Shopify mode, always consider user authenticated
  if (SHOPIFY_MODE) {
    return (
      <SidebarProvider>
        <SearchProvider>
          <Outlet />
        </SearchProvider>
      </SidebarProvider>
    )
  }

  // Original Medusa authentication flow (disabled)
  // const { user, isLoading } = useMe()
  // if (isLoading) { ... }
  // if (!user) { return <Navigate to="/login" ... /> }

  return (
    <SidebarProvider>
      <SearchProvider>
        <Outlet />
      </SearchProvider>
    </SidebarProvider>
  )
}
