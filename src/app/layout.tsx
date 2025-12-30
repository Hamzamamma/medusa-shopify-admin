import type { Metadata } from "next"
import "../globals.css"
import { Providers } from "./providers"

export const metadata: Metadata = {
  title: "Shopify Admin - Medusa UI Clone",
  description: "Shopify Admin Panel with Medusa UI",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

