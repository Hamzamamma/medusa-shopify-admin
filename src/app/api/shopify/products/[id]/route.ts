import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"
import { shopifyProductToMedusa } from "@/lib/adapters/shopify-to-medusa"
import { ShopifyProduct } from "@/types/shopify"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const client = getShopifyClient()
    const response = await client.get<{ product: ShopifyProduct }>(
      `/products/${params.id}.json`
    )

    const medusaProduct = shopifyProductToMedusa(response.product)

    return NextResponse.json({ product: medusaProduct })
  } catch (error: any) {
    console.error("Error fetching product:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch product" },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const client = getShopifyClient()
    const body = await request.json()

    // Convert Medusa format to Shopify format
    const shopifyProduct = {
      title: body.title,
      body_html: body.description || "",
      vendor: body.vendor || "",
      product_type: body.type || "",
      status: body.status === "published" ? "active" : "draft",
      variants: body.variants?.map((v: any) => ({
        id: v.id,
        price: String(v.prices?.[0]?.amount / 100 || 0),
        sku: v.sku || "",
        inventory_quantity: v.inventory_quantity || 0,
        inventory_management: v.manage_inventory ? "shopify" : null,
      })) || [],
    }

    const response = await client.put<{ product: ShopifyProduct }>(
      `/products/${params.id}.json`,
      { product: shopifyProduct }
    )

    const medusaProduct = shopifyProductToMedusa(response.product)

    return NextResponse.json({ product: medusaProduct })
  } catch (error: any) {
    console.error("Error updating product:", error)
    return NextResponse.json(
      { error: error.message || "Failed to update product" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const client = getShopifyClient()
    await client.delete(`/products/${params.id}.json`)

    return NextResponse.json({ id: params.id, deleted: true })
  } catch (error: any) {
    console.error("Error deleting product:", error)
    return NextResponse.json(
      { error: error.message || "Failed to delete product" },
      { status: 500 }
    )
  }
}


