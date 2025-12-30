import { CustomFieldModel } from "@medusajs/admin-shared"

// Mock linkModule since virtual:medusa/links is not available outside Medusa
const linkModule = { links: {} as Record<string, (string | string[])[]> }

function appendLinkableFields(
  fields: string = "",
  linkable: (string | string[])[] = []
) {
  const linkableFields = linkable.flatMap((link) => {
    return typeof link === "string"
      ? [`+${link}.*`]
      : link.map((l) => `+${l}.*`)
  })

  return [fields, ...linkableFields].join(",")
}

export function getLinkedFields(model: CustomFieldModel, fields: string = "") {
  const links = linkModule.links[model] || []
  return appendLinkableFields(fields, links)
}
