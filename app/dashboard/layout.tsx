import { Shell } from "@/components/layout/shell-custom"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <Shell>{children}</Shell>
}

