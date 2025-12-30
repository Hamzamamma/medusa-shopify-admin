import * as React from "react"
import { cn } from "@/lib/utils"

type HeadingProps = React.ComponentProps<"h1"> & {
  level?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
}

const headingVariants = {
  h1: "text-4xl font-bold tracking-tight",
  h2: "text-3xl font-semibold tracking-tight",
  h3: "text-2xl font-semibold tracking-tight",
  h4: "text-xl font-semibold tracking-tight",
  h5: "text-lg font-semibold tracking-tight",
  h6: "text-base font-semibold tracking-tight",
}

function Heading({ 
  className, 
  level = "h1",
  ...props 
}: HeadingProps) {
  const Component = level
  return (
    <Component
      className={cn(headingVariants[level], className)}
      {...props}
    />
  )
}

export { Heading }
