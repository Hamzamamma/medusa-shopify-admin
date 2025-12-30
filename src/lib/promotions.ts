import { HttpTypes } from "@medusajs/types"
import { i18n } from "../components/utilities/i18n"

export enum PromotionStatus {
  SCHEDULED = "SCHEDULED",
  EXPIRED = "EXPIRED",
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  DRAFT = "DRAFT",
}

export type StatusColors = "grey" | "orange" | "green" | "red" | "grey"
export type StatusMap = Record<string, [StatusColors, string]>

// Helper function to safely get translation with fallback
const t = (key: string): string => {
  try {
    const result = i18n.t(key)
    return typeof result === "string" ? result : key
  } catch {
    return key
  }
}

// Lazy-evaluated getter to avoid calling i18n.t() at module load time
export const getPromotionStatusMap = (): StatusMap => ({
  [PromotionStatus.ACTIVE]: ["green", t("statuses.active")],
  [PromotionStatus.INACTIVE]: ["red", t("statuses.inactive")],
  [PromotionStatus.DRAFT]: ["grey", t("statuses.draft")],
  [PromotionStatus.SCHEDULED]: [
    "orange",
    `${t("promotions.fields.campaign")} ${t("statuses.scheduled").toLowerCase()}`,
  ],
  [PromotionStatus.EXPIRED]: [
    "red",
    `${t("promotions.fields.campaign")} ${t("statuses.expired").toLowerCase()}`,
  ],
})

// Keep backward compatibility with Proxy for lazy evaluation
export const promotionStatusMap: StatusMap = new Proxy({} as StatusMap, {
  get(_, prop: string) {
    return getPromotionStatusMap()[prop]
  },
})

export const getPromotionStatus = (promotion: HttpTypes.AdminPromotion) => {
  const date = new Date()
  const campaign = promotion.campaign

  if (!campaign) {
    return getPromotionStatusMap()[promotion.status!.toUpperCase()]
  }

  if (campaign.starts_at && new Date(campaign.starts_at!) > date) {
    return getPromotionStatusMap()[PromotionStatus.SCHEDULED]
  }

  const campaignBudget = campaign.budget
  const overBudget =
    campaignBudget &&
    campaignBudget.limit &&
    campaignBudget.used! > campaignBudget.limit!

  if ((campaign.ends_at && new Date(campaign.ends_at) < date) || overBudget) {
    return getPromotionStatusMap()[PromotionStatus.EXPIRED]
  }

  return getPromotionStatusMap()[promotion.status!.toUpperCase()]
}
