"use client"

import { PropsWithChildren } from "react"
import { MainSidebar } from "./main-sidebar"
import { Topbar } from "./topbar"
import { cn } from "@/lib/utils"

export const Shell = ({ children }: PropsWithChildren) => {
  return (
    <div className="relative flex h-screen flex-col items-start overflow-hidden lg:flex-row">
      <MainSidebar />
      <div className="flex h-screen w-full flex-col overflow-auto">
        <Topbar />
        <main className="flex h-full w-full flex-col items-center overflow-y-auto">
          <div className="flex w-full max-w-[1600px] flex-col gap-y-2 p-3">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

