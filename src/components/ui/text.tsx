import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const textVariants = cva("", {
  variants: {
    size: {
      xsmall: "text-xs",
      small: "text-sm",
      base: "text-base",
      large: "text-lg",
      xlarge: "text-xl",
    },
    weight: {
      regular: "font-normal",
      plus: "font-medium",
      bold: "font-bold",
    },
    leading: {
      normal: "leading-normal",
      compact: "leading-tight",
    },
  },
  defaultVariants: {
    size: "base",
    weight: "regular",
    leading: "normal",
  },
})

type TextElement = "p" | "span" | "div" | "label"

export interface TextProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof textVariants> {
  as?: TextElement
}

const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ className, size, weight, leading, as: Component = "p", ...props }, ref) => {
    return React.createElement(Component, {
      className: cn(textVariants({ size, weight, leading, className })),
      ref,
      ...props,
    })
  }
)
Text.displayName = "Text"

export { Text, textVariants }
