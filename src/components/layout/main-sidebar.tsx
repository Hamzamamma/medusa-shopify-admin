"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import {
  ShoppingCart,
  Tag,
  Users,
  Building2,
  Package,
  Receipt,
  BarChart3,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { UserMenu } from "./user-menu"

const navigation = [
  {
    name: "Orders",
    href: "/dashboard/orders",
    icon: ShoppingCart,
  },
  {
    name: "Products",
    href: "/dashboard/products",
    icon: Tag,
  },
  {
    name: "Customers",
    href: "/dashboard/customers",
    icon: Users,
  },
  {
    name: "Collections",
    href: "/dashboard/collections",
    icon: Package,
  },
  {
    name: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
]

export function MainSidebar() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <aside className="flex w-64 flex-1 flex-col justify-between overflow-y-auto border-r bg-gray-50 dark:bg-gray-900">
      <div className="flex flex-1 flex-col">
        <div className="sticky top-0 bg-gray-50 dark:bg-gray-900 p-3">
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6" />
            <span className="font-semibold">Shopify Admin</span>
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-between">
          <nav className="flex flex-1 flex-col space-y-1 px-3">
            {navigation.map((item) => {
              const isActive = mounted && pathname?.startsWith(item.href)
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-x-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-white text-gray-900 shadow-sm dark:bg-gray-800 dark:text-gray-100"
                      : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
        <div className="sticky bottom-0 border-t bg-gray-50 dark:bg-gray-900 p-3">
          <UserMenu />
        </div>
      </div>
    </aside>
  )
}

