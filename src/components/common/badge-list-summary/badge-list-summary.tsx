import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { useTranslation } from "react-i18next"

type BadgeListSummaryProps = {
  /**
   * Number of initial items to display
   * @default 2
   */
  n?: number
  /**
   * List of strings to display as abbreviated list
   */
  list: string[]
  /**
   * Is the summary displayed inline.
   * Determines whether the center text is truncated if there is no space in the container
   */
  inline?: boolean
  /**
   * Whether the badges should be rounded
   */
  rounded?: boolean
  className?: string
}

export const BadgeListSummary = ({
  list,
  className,
  inline,
  rounded = false,
  n = 2,
}: BadgeListSummaryProps) => {
  const { t } = useTranslation()

  const title = t("general.plusCount", {
    count: list.length - n,
  })

  return (
    <div
      className={cn(
        "text-ui-fg-subtle txt-compact-small gap-x-2 overflow-hidden",
        {
          "inline-flex": inline,
          flex: !inline,
        },
        className
      )}
    >
      {list.slice(0, n).map((item) => {
        return (
          <Badge key={item} className={rounded ? "rounded-full" : ""}>
            {item}
          </Badge>
        )
      })}

      {list.length > n && (
        <div className="whitespace-nowrap">
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge
                className={cn(
                  rounded ? "rounded-full" : "",
                  "cursor-default whitespace-nowrap"
                )}
              >
                {title}
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <ul>
                {list.slice(n).map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </TooltipContent>
          </Tooltip>
        </div>
      )}
    </div>
  )
}
