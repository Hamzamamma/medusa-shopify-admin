# UI Component Replacements Guide

## Common Replacements

### Imports
```typescript
// OLD
import { Button, Container, Heading, Text, clx } from "@medusajs/ui"

// NEW
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
// Use <h1>, <h2>, <p> instead of Heading, Text
```

### Components
- `Container` → `<Card>` or `<div>` with appropriate classes
- `Heading` → `<h1>`, `<h2>`, `<h3>` with Tailwind classes
- `Text` → `<p>`, `<span>` with Tailwind classes
- `clx()` → `cn()` from "@/lib/utils"
- `IconButton` → `Button` with `size="icon"` and `variant="ghost"`
- `DropdownMenu` → Use Shadcn DropdownMenu components
- `Dialog` (Radix) → Use Shadcn Dialog components
- `Tooltip` → Use Shadcn Tooltip components
- `Badge` → Use Shadcn Badge component
- `Skeleton` → Use Shadcn Skeleton component

### Button Sizes
- `size="small"` → `size="sm"`
- `size="large"` → `size="lg"`

### Button Variants
- `variant="transparent"` → `variant="ghost"`
- `variant="secondary"` → `variant="secondary"` (same)
