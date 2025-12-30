import React from "react"
import { HttpTypes } from "@medusajs/types"
import { t } from "i18next"
import { Outlet, RouteObject, UIMatch } from "react-router-dom"
import { ProtectedRoute } from "../../components/authentication/protected-route"
import { MainLayout } from "../../components/layout/main-layout"
import { PublicLayout } from "../../components/layout/public-layout"
import { SettingsLayout } from "../../components/layout/settings-layout"
import { ErrorBoundary } from "../../components/utilities/error-boundary"

// Import route components directly (no lazy loading for Next.js compatibility)
import { Component as Home } from "../../routes/home"
import { Component as ProductList } from "../../routes/products/product-list"
import { Component as ProductDetail } from "../../routes/products/product-detail"
import { Component as ProductCreate } from "../../routes/products/product-create"
import { Component as OrderList } from "../../routes/orders/order-list"
import { Component as OrderDetail } from "../../routes/orders/order-detail"
import { Component as CustomerList } from "../../routes/customers/customer-list"
import { Component as CustomerDetail } from "../../routes/customers/customer-detail"
import { Component as CollectionList } from "../../routes/collections/collection-list"
import { Component as CollectionDetail } from "../../routes/collections/collection-detail"
import { Component as PromotionList } from "../../routes/promotions/promotion-list"
import { Component as PromotionDetail } from "../../routes/promotions/promotion-detail"
import { Component as PromotionCreate } from "../../routes/promotions/promotion-create"
import { Component as InventoryList } from "../../routes/inventory/inventory-list"
import { Component as InventoryDetail, loader as inventoryItemLoader } from "../../routes/inventory/inventory-detail"
import { Component as InventoryCreate } from "../../routes/inventory/inventory-create"
import { Component as PriceListList } from "../../routes/price-lists/price-list-list"
import { Component as PriceListDetails, loader as priceListDetailLoader } from "../../routes/price-lists/price-list-detail"
import { Component as PriceListCreate } from "../../routes/price-lists/price-list-create"
import { Component as CategoryList } from "../../routes/categories/category-list"
import { Component as CategoryDetail, loader as categoryDetailLoader } from "../../routes/categories/category-detail"
import { Component as CategoryCreate } from "../../routes/categories/category-create"
import { Component as CampaignList } from "../../routes/campaigns/campaign-list"
import { Component as CampaignDetail, loader as campaignDetailLoader } from "../../routes/campaigns/campaign-detail"
import { Component as CampaignCreate } from "../../routes/campaigns/campaign-create"
import { Component as CustomerGroupList } from "../../routes/customer-groups/customer-group-list"
import { Component as CustomerGroupDetail, loader as customerGroupDetailLoader } from "../../routes/customer-groups/customer-group-detail"
import { Component as CustomerGroupCreate } from "../../routes/customer-groups/customer-group-create"
import { Component as LocationList } from "../../routes/locations/location-list"
import { Component as LocationDetail, loader as locationDetailLoader } from "../../routes/locations/location-detail"
import { Component as LocationCreate } from "../../routes/locations/location-create"
import { Component as RegionList } from "../../routes/regions/region-list"
import { Component as RegionDetail, loader as regionDetailLoader } from "../../routes/regions/region-detail"
import { Component as RegionCreate } from "../../routes/regions/region-create"
import { Component as SalesChannelList } from "../../routes/sales-channels/sales-channel-list"
import { Component as SalesChannelDetail, loader as salesChannelDetailLoader } from "../../routes/sales-channels/sales-channel-detail"
import { Component as SalesChannelCreate } from "../../routes/sales-channels/sales-channel-create"
import { Component as ShippingProfileList } from "../../routes/shipping-profiles/shipping-profiles-list"
import { Component as ShippingProfileDetail, loader as shippingProfileDetailLoader } from "../../routes/shipping-profiles/shipping-profile-detail"
import { Component as ShippingProfileCreate } from "../../routes/shipping-profiles/shipping-profile-create"
import { Component as StoreDetail, loader as storeDetailLoader } from "../../routes/store/store-detail"
import { Component as TaxRegionList } from "../../routes/tax-regions/tax-region-list"
import { Component as TaxRegionDetail, loader as taxRegionDetailLoader } from "../../routes/tax-regions/tax-region-detail"
import { Component as TaxRegionCreate } from "../../routes/tax-regions/tax-region-create"
import { Component as UserList } from "../../routes/users/user-list"
import { Component as UserDetail, loader as userDetailLoader } from "../../routes/users/user-detail"
import { Component as ReservationList } from "../../routes/reservations/reservation-list"
import { Component as ReservationDetail, loader as reservationDetailLoader } from "../../routes/reservations/reservation-detail"
import { Component as ReservationCreate } from "../../routes/reservations/reservation-create"
import { Component as ReturnReasonList, loader as returnReasonListLoader } from "../../routes/return-reasons/return-reason-list"
import { Component as RefundReasonList, loader as refundReasonListLoader } from "../../routes/refund-reasons/refund-reason-list"
import { Component as WorkflowExecutionList } from "../../routes/workflow-executions/workflow-execution-list"
import { Component as ExecutionDetail, loader as workflowExecutionDetailLoader } from "../../routes/workflow-executions/workflow-execution-detail"
import { Component as ProductTagList, loader as productTagListLoader } from "../../routes/product-tags/product-tag-list"
import { Component as ProductTagDetail, loader as productTagDetailLoader } from "../../routes/product-tags/product-tag-detail"
import { Component as ProductTagCreate } from "../../routes/product-tags/product-tag-create"
import { Component as ProductTypeList } from "../../routes/product-types/product-type-list"
import { Component as ProductTypeDetail, loader as productTypeDetailLoader } from "../../routes/product-types/product-type-detail"
import { Component as ProductTypeCreate } from "../../routes/product-types/product-type-create"
import { Component as Settings } from "../../routes/settings"
import { Component as ProfileSettings } from "../../routes/settings/profile"
import { Component as CurrenciesSettings } from "../../routes/settings/currencies"
import { Component as ShippingSettings } from "../../routes/settings/shipping"
import { Component as TaxesSettings } from "../../routes/settings/taxes"
import { Component as ApiKeyManagementList } from "../../routes/api-key-management/api-key-management-list"
import { UserInvite } from "../../routes/users/user-invite/user-invite"

export function getRouteMap({
  settingsRoutes,
  coreRoutes,
}: {
  settingsRoutes: RouteObject[]
  coreRoutes: RouteObject[]
}) {
  // #region agent log
  try {
    fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'get-route.map.tsx:getRouteMap-start',message:'getRouteMap called',data:{step:'getRouteMap-start',coreRoutesCount:coreRoutes.length,settingsRoutesCount:settingsRoutes.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
  } catch(e) {}
  // #endregion
  
  // Simplified version: Use only routes passed as parameters
  // This avoids lazy import issues in Next.js that occur with hardcoded routes
  // #region agent log
  try {
    fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'get-route.map.tsx:before-routes',message:'Before creating routes',data:{step:'before-routes',hasErrorBoundary:!!ErrorBoundary,hasProtectedRoute:!!ProtectedRoute,hasMainLayout:!!MainLayout},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'K'})}).catch(()=>{});
  } catch(e) {}
  // #endregion
  
  // Create ErrorBoundary element - must be JSX, not component reference
  // #region agent log
  try {
    fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'get-route.map.tsx:create-errorElement',message:'Creating ErrorBoundary element',data:{step:'create-errorElement',errorBoundaryType:typeof ErrorBoundary,isFunction:typeof ErrorBoundary === 'function'},timestamp:Date.now(),sessionId:'debug-session',runId:'run6',hypothesisId:'N'})}).catch(()=>{});
  } catch(e) {}
  // #endregion
  const errorElement = React.createElement(ErrorBoundary)
  // #region agent log
  try {
    fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'get-route.map.tsx:after-create-errorElement',message:'ErrorBoundary element created',data:{step:'after-create-errorElement',errorElementType:typeof errorElement,errorElementIsValidElement:React.isValidElement(errorElement)},timestamp:Date.now(),sessionId:'debug-session',runId:'run6',hypothesisId:'N'})}).catch(()=>{});
  } catch(e) {}
  // #endregion
  
  const routes: RouteObject[] = [
    {
      element: <ProtectedRoute />,
      errorElement: errorElement,
      children: [
        {
          element: <MainLayout />,
          children: [
            // Core routes - using direct imports instead of lazy loading
            {
              path: "/",
              errorElement: errorElement,
              Component: Home,
            },
            {
              path: "/products",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("products.domain"),
              },
              children: [
                {
                  path: "",
                  Component: ProductList,
                },
                {
                  path: "create",
                  Component: ProductCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  Component: ProductDetail,
                },
              ],
            },
            {
              path: "/orders",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("orders.domain"),
              },
              children: [
                {
                  path: "",
                  Component: OrderList,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  Component: OrderDetail,
                },
              ],
            },
            {
              path: "/customers",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("customers.domain"),
              },
              children: [
                {
                  path: "",
                  Component: CustomerList,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  Component: CustomerDetail,
                },
              ],
            },
            {
              path: "/collections",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("collections.domain"),
              },
              children: [
                {
                  path: "",
                  Component: CollectionList,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  Component: CollectionDetail,
                },
              ],
            },
            {
              path: "/promotions",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("promotions.domain"),
              },
              children: [
                {
                  path: "",
                  Component: PromotionList,
                },
                {
                  path: "create",
                  Component: PromotionCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  Component: PromotionDetail,
                },
              ],
            },
            {
              path: "/inventory",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("inventory.domain"),
              },
              children: [
                {
                  path: "",
                  Component: InventoryList,
                },
                {
                  path: "create",
                  Component: InventoryCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: inventoryItemLoader,
                  Component: InventoryDetail,
                },
              ],
            },
            {
              path: "/price-lists",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("priceLists.domain"),
              },
              children: [
                {
                  path: "",
                  Component: PriceListList,
                },
                {
                  path: "create",
                  Component: PriceListCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: priceListDetailLoader,
                  Component: PriceListDetails,
                },
              ],
            },
            {
              path: "/categories",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("categories.domain"),
              },
              children: [
                {
                  path: "",
                  Component: CategoryList,
                },
                {
                  path: "create",
                  Component: CategoryCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: categoryDetailLoader,
                  Component: CategoryDetail,
                },
              ],
            },
            {
              path: "/campaigns",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("campaigns.domain"),
              },
              children: [
                {
                  path: "",
                  Component: CampaignList,
                },
                {
                  path: "create",
                  Component: CampaignCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: campaignDetailLoader,
                  Component: CampaignDetail,
                },
              ],
            },
            {
              path: "/customer-groups",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("customerGroups.domain"),
              },
              children: [
                {
                  path: "",
                  Component: CustomerGroupList,
                },
                {
                  path: "create",
                  Component: CustomerGroupCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: customerGroupDetailLoader,
                  Component: CustomerGroupDetail,
                },
              ],
            },
            {
              path: "/locations",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("locations.domain"),
              },
              children: [
                {
                  path: "",
                  Component: LocationList,
                },
                {
                  path: "create",
                  Component: LocationCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: locationDetailLoader,
                  Component: LocationDetail,
                },
              ],
            },
            {
              path: "/regions",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("regions.domain"),
              },
              children: [
                {
                  path: "",
                  Component: RegionList,
                },
                {
                  path: "create",
                  Component: RegionCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: regionDetailLoader,
                  Component: RegionDetail,
                },
              ],
            },
            {
              path: "/sales-channels",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("salesChannels.domain"),
              },
              children: [
                {
                  path: "",
                  Component: SalesChannelList,
                },
                {
                  path: "create",
                  Component: SalesChannelCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: salesChannelDetailLoader,
                  Component: SalesChannelDetail,
                },
              ],
            },
            {
              path: "/shipping-profiles",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("shippingProfiles.domain"),
              },
              children: [
                {
                  path: "",
                  Component: ShippingProfileList,
                },
                {
                  path: "create",
                  Component: ShippingProfileCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: shippingProfileDetailLoader,
                  Component: ShippingProfileDetail,
                },
              ],
            },
            {
              path: "/store",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("store.domain"),
              },
              children: [
                {
                  path: "",
                  loader: storeDetailLoader,
                  Component: StoreDetail,
                },
              ],
            },
            {
              path: "/tax-regions",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("taxRegions.domain"),
              },
              children: [
                {
                  path: "",
                  Component: TaxRegionList,
                },
                {
                  path: "create",
                  Component: TaxRegionCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: taxRegionDetailLoader,
                  Component: TaxRegionDetail,
                },
              ],
            },
            {
              path: "/users",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("users.domain"),
              },
              children: [
                {
                  path: "",
                  Component: UserList,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: userDetailLoader,
                  Component: UserDetail,
                },
              ],
            },
            {
              path: "/reservations",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("reservations.domain"),
              },
              children: [
                {
                  path: "",
                  Component: ReservationList,
                },
                {
                  path: "create",
                  Component: ReservationCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: reservationDetailLoader,
                  Component: ReservationDetail,
                },
              ],
            },
            {
              path: "/return-reasons",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("returnReasons.domain"),
              },
              children: [
                {
                  path: "",
                  loader: returnReasonListLoader,
                  Component: ReturnReasonList,
                },
              ],
            },
            {
              path: "/refund-reasons",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("refundReasons.domain"),
              },
              children: [
                {
                  path: "",
                  loader: refundReasonListLoader,
                  Component: RefundReasonList,
                },
              ],
            },
            {
              path: "/workflow-executions",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("workflowExecutions.domain"),
              },
              children: [
                {
                  path: "",
                  Component: WorkflowExecutionList,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: workflowExecutionDetailLoader,
                  Component: ExecutionDetail,
                },
              ],
            },
            {
              path: "/product-tags",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("productTags.domain"),
              },
              children: [
                {
                  path: "",
                  loader: productTagListLoader,
                  Component: ProductTagList,
                },
                {
                  path: "create",
                  Component: ProductTagCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: productTagDetailLoader,
                  Component: ProductTagDetail,
                },
              ],
            },
            {
              path: "/product-types",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("productTypes.domain"),
              },
              children: [
                {
                  path: "",
                  Component: ProductTypeList,
                },
                {
                  path: "create",
                  Component: ProductTypeCreate,
                },
                {
                  path: ":id",
                  errorElement: errorElement,
                  loader: productTypeDetailLoader,
                  Component: ProductTypeDetail,
                },
              ],
            },
            // Use additional coreRoutes from plugins
            ...coreRoutes,
          ],
        },
        {
          element: <SettingsLayout />,
          errorElement: errorElement,
          children: [
            {
              path: "/settings",
              errorElement: errorElement,
              handle: {
                breadcrumb: () => t("app.nav.settings.header"),
              },
              children: [
                {
                  path: "",
                  Component: Settings,
                },
                {
                  path: "store",
                  errorElement: errorElement,
                  loader: storeDetailLoader,
                  Component: StoreDetail,
                },
                {
                  path: "users",
                  errorElement: errorElement,
                  Component: UserList,
                },
                {
                  path: "regions",
                  errorElement: errorElement,
                  Component: RegionList,
                },
                {
                  path: "tax-regions",
                  errorElement: errorElement,
                  Component: TaxRegionList,
                },
                {
                  path: "return-reasons",
                  errorElement: errorElement,
                  loader: returnReasonListLoader,
                  Component: ReturnReasonList,
                },
                {
                  path: "refund-reasons",
                  errorElement: errorElement,
                  loader: refundReasonListLoader,
                  Component: RefundReasonList,
                },
                {
                  path: "sales-channels",
                  errorElement: errorElement,
                  Component: SalesChannelList,
                },
                {
                  path: "product-types",
                  errorElement: errorElement,
                  Component: ProductTypeList,
                },
                {
                  path: "product-tags",
                  errorElement: errorElement,
                  loader: productTagListLoader,
                  Component: ProductTagList,
                },
                {
                  path: "locations",
                  errorElement: errorElement,
                  Component: LocationList,
                },
                {
                  path: "profile",
                  errorElement: errorElement,
                  Component: ProfileSettings,
                },
                {
                  path: "currencies",
                  errorElement: errorElement,
                  Component: CurrenciesSettings,
                },
                {
                  path: "shipping",
                  errorElement: errorElement,
                  Component: ShippingSettings,
                },
                {
                  path: "taxes",
                  errorElement: errorElement,
                  Component: TaxesSettings,
                },
                {
                  path: "api-key-management",
                  errorElement: errorElement,
                  Component: ApiKeyManagementList,
                },
                {
                  path: "users/invite",
                  errorElement: errorElement,
                  element: <UserInvite />,
                },
                {
                  path: "tax-regions/create",
                  errorElement: errorElement,
                  Component: TaxRegionCreate,
                },
                {
                  path: "sales-channels/create",
                  errorElement: errorElement,
                  Component: SalesChannelCreate,
                },
                {
                  path: "product-types/create",
                  errorElement: errorElement,
                  Component: ProductTypeCreate,
                },
                {
                  path: "product-tags/create",
                  errorElement: errorElement,
                  Component: ProductTagCreate,
                },
                {
                  path: "locations/shipping-profiles",
                  errorElement: errorElement,
                  Component: ShippingProfileList,
                },
                {
                  path: "locations/create",
                  errorElement: errorElement,
                  Component: LocationCreate,
                },
                {
                  path: "publishable-api-keys",
                  errorElement: errorElement,
                  Component: ApiKeyManagementList,
                },
                {
                  path: "secret-api-keys",
                  errorElement: errorElement,
                  Component: ApiKeyManagementList,
                },
                {
                  path: "workflows",
                  errorElement: errorElement,
                  Component: WorkflowExecutionList,
                },
                {
                  path: "regions/create",
                  errorElement: errorElement,
                  Component: RegionCreate,
                },
                {
                  path: "locations/shipping-profiles/create",
                  errorElement: errorElement,
                  Component: ShippingProfileCreate,
                },,
                // Add settings routes if they exist
                ...(settingsRoutes.length > 0 ? settingsRoutes : []),
              ],
            },
          ],
        },
      ],
    },
  ]
  
  // #region agent log
  try {
    fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'get-route.map.tsx:after-routes',message:'Routes created',data:{step:'after-routes',routesCount:routes.length,firstRouteHasErrorElement:!!routes[0]?.errorElement},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'K'})}).catch(()=>{});
  } catch(e) {}
  // #endregion
  
  // #region agent log
  try {
    fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'get-route.map.tsx:getRouteMap-end',message:'getRouteMap returning',data:{step:'getRouteMap-end',routesCount:routes.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
  } catch(e) {}
  // #endregion
  
  return routes
}
