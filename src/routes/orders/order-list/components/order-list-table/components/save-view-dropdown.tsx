import React from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDownMini } from "@medusajs/icons"
import { usePrompt } from "@medusajs/ui"

interface SaveViewDropdownProps {
  isDefaultView: boolean
  currentViewId?: string | null
  currentViewName?: string | null
  onSaveAsDefault: () => void
  onUpdateExisting: () => void
  onSaveAsNew: () => void
}

export const SaveViewDropdown: React.FC<SaveViewDropdownProps> = ({
  isDefaultView,
  currentViewId,
  currentViewName,
  onSaveAsDefault,
  onUpdateExisting,
  onSaveAsNew,
}) => {
  const prompt = usePrompt()

  const handleSaveAsDefault = async () => {
    const result = await prompt({
      title: "Update default view",
      description: "This will update the default view for all users. Are you sure?",
      confirmText: "Update for everyone",
      cancelText: "Cancel",
    })

    if (result) {
      onSaveAsDefault()
    }
  }

  const handleUpdateExisting = async () => {
    const result = await prompt({
      title: "Update view",
      description: `Are you sure you want to update "${currentViewName}"?`,
      confirmText: "Update",
      cancelText: "Cancel",
    })

    if (result) {
      onUpdateExisting()
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="sm">
          Save
          <ChevronDownMini />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {isDefaultView ? (
          <>
            <DropdownMenuItem onClick={handleSaveAsDefault}>
              Update default for everyone
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onSaveAsNew}>
              Save as new view
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuItem onClick={handleUpdateExisting}>
              Update "{currentViewName}"
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onSaveAsNew}>
              Save as new view
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}