# Migrazione UI da Medusa UI a Shadcn UI - Progresso

## ✅ Fase 1: Setup Componenti Shadcn UI - COMPLETATO
- ✅ Tutti i componenti UI base copiati (table, card, select, dialog, tabs, badge, skeleton, separator, scroll-area, tooltip, popover, sheet, form, label, checkbox, radio-group, switch, textarea, accordion, collapsible, progress, command, kbd, heading)
- ✅ Componenti dashboard blocks copiati (stat-card, chart-wrapper, export-button)
- ✅ Dipendenze installate (lucide-react, @radix-ui/*, sonner)

## ✅ Fase 2: Sostituzione Layout Components - IN CORSO
- ✅ `shell.tsx` - IconButton → Button, Dialog Radix → Dialog Shadcn, clx → cn
- ✅ `action-menu.tsx` - DropdownMenu e IconButton → Shadcn
- ✅ `nav-item.tsx` - Kbd, Text, Collapsible → Shadcn
- ✅ `badge-list-summary.tsx` - Badge, Tooltip → Shadcn
- ✅ `topbar.tsx` - già usa Shadcn UI
- ⏳ `main-layout.tsx` - da fare
- ⏳ `user-menu.tsx` - da fare

## ✅ Fase 3: Sostituzione Componenti Comuni - IN CORSO
- ✅ `action-menu.tsx` - completato
- ✅ `badge-list-summary.tsx` - completato
- ⏳ `skeleton.tsx` - da verificare
- ⏳ `empty-table-content.tsx` - da fare
- ⏳ `data-table.tsx` - complesso, da fare

## ✅ Fase 4: Migrazione Pagine - IN CORSO
- ✅ `copy-payment-link.tsx` - Button, Tooltip → Shadcn
- ✅ `order-export.tsx` - Button, Heading, toast → Shadcn
- ✅ `product-stock-form.tsx` - Button, toast → Shadcn
- ✅ `edit-customer-form.tsx` - Button, Input, toast → Shadcn
- ⏳ Altri file orders/ - da fare
- ⏳ Altri file products/ - da fare
- ⏳ Altri file customers/ - da fare
- ⏳ File promotions/ - da fare
- ⏳ File price-lists/ - da fare
- ⏳ File inventory/ - da fare

## Pattern di Sostituzione Comuni

### Import
```typescript
// Da:
import { Button, Text, Heading } from "@medusajs/ui"
import { toast } from "@medusajs/ui"

// A:
import { Button } from "@/components/ui/button"
import { Heading } from "@/components/ui/heading"
import { toast } from "sonner"
// Text → <span> o <div> con classi appropriate
```

### Button
```typescript
// size="small" → size="sm"
// variant rimane uguale (default, secondary, destructive, outline, ghost, link)
```

### Toast
```typescript
// toast.info() → toast.success() o toast.info()
// toast.error() → toast.error()
```

### clx → cn
```typescript
// clx() → cn()
```
