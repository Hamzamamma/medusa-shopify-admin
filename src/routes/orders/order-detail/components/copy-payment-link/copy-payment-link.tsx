import { CheckCircleSolid, SquareTwoStack } from "@medusajs/icons"
import { AdminOrder, AdminPaymentCollection } from "@medusajs/types"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import copy from "copy-to-clipboard"
import React, { useState } from "react"
import { useTranslation } from "react-i18next"
import { getStylizedAmount } from "../../../../../lib/money-amount-helpers"
import { SHOPIFY_STOREFRONT_URL } from "../../../../../lib/storefront"

type CopyPaymentLinkProps = {
  paymentCollection: AdminPaymentCollection
  order: AdminOrder
}

/**
 * This component copies Shopify checkout link for the order
 * Shopify doesn't have payment collections like Medusa, so we use checkout links
 */
const CopyPaymentLink = React.forwardRef<any, CopyPaymentLinkProps>(
  ({ paymentCollection, order }: CopyPaymentLinkProps, ref) => {
    const [done, setDone] = useState(false)
    const [open, setOpen] = useState(false)
    const [text, setText] = useState("CopyPaymentLink")
    const { t } = useTranslation()

    const copyToClipboard = async (
      e:
        | React.MouseEvent<HTMLElement, MouseEvent>
        | React.MouseEvent<HTMLButtonElement, MouseEvent>
    ) => {
      e.stopPropagation()

      setDone(true)
      // Shopify checkout link format: /checkout/{order_id} or use order.checkout_url if available
      // For now, we'll use a generic checkout link format
      const checkoutLink = (order as any).checkout_url || 
        `${SHOPIFY_STOREFRONT_URL}/checkout/${order.id}`
      copy(checkoutLink)

      setTimeout(() => {
        setDone(false)
      }, 2000)
    }

    React.useEffect(() => {
      if (done) {
        setText(t("actions.copied"))
        return
      }

      setTimeout(() => {
        setText(t("actions.copy"))
      }, 500)
    }, [done])

    return (
      <Tooltip open={done || open} onOpenChange={setOpen}>
        <TooltipTrigger asChild>
          <Button
            ref={ref}
            variant="secondary"
            size="sm"
            aria-label="CopyPaymentLink code snippet"
            onClick={copyToClipboard}
          >
            {done ? (
              <CheckCircleSolid className="inline" />
            ) : (
              <SquareTwoStack className="inline" />
            )}
            {t("orders.payment.paymentLink", {
              amount: getStylizedAmount(
                paymentCollection.amount as number,
                order?.currency_code
              ),
            })}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{text}</p>
        </TooltipContent>
      </Tooltip>
    )
  }
)
CopyPaymentLink.displayName = "CopyPaymentLink"

export { CopyPaymentLink }
