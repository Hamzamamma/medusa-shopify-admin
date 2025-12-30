import { HttpTypes } from "@medusajs/types"
import { Separator } from "@/components/ui/separator"
import { useTranslation } from "react-i18next"

export const ImportSummary = ({
  summary,
}: {
  summary: HttpTypes.AdminImportProductResponse["summary"]
}) => {
  const { t } = useTranslation()

  return (
    <div className="shadow-elevation-card-rest bg-ui-bg-component transition-fg flex flex-row rounded-md px-3 py-2">
      <Stat
        title={summary.toCreate.toLocaleString()}
        description={t("products.import.upload.productsToCreate")}
      />
      <Separator orientation="vertical" className="h-10" />
      <Stat
        title={summary.toUpdate.toLocaleString()}
        description={t("products.import.upload.productsToUpdate")}
      />
    </div>
  )
}

const Stat = ({
  title,
  description,
}: {
  title: string
  description: string
}) => {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <p className="text-lg font-medium">
        {title}
      </p>

      <p className="text-xs font-medium text-ui-fg-subtle">
        {description}
      </p>
    </div>
  )
}
