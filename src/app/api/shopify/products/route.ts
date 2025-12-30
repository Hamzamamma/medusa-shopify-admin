import { NextRequest, NextResponse } from "next/server"
import { getShopifyClient } from "@/lib/shopify-client"
import { shopifyProductToMedusa } from "@/lib/adapters/shopify-to-medusa"
import { ShopifyProduct } from "@/types/shopify"

export async function GET(request: NextRequest) {
  try {
    const client = getShopifyClient()
    const searchParams = request.nextUrl.searchParams
    const limit = searchParams.get("limit") || "50"
    const page = searchParams.get("page") || "1"
    const search = searchParams.get("search") || ""

    const params: Record<string, string | number> = {
      limit: parseInt(limit),
      page: parseInt(page),
    }

    if (search) {
      params.title = search
    }

    const response = await client.get<{ products: ShopifyProduct[] }>("/products.json", params)

    const medusaProducts = response.products.map(shopifyProductToMedusa)

    return NextResponse.json({
      products: medusaProducts,
      count: medusaProducts.length,
      offset: (parseInt(page) - 1) * parseInt(limit),
      limit: parseInt(limit),
    })
  } catch (error: any) {
    console.error("Error fetching products:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch products" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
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
        price: String(v.prices?.[0]?.amount / 100 || 0),
        sku: v.sku || "",
        inventory_quantity: v.inventory_quantity || 0,
        inventory_management: v.manage_inventory ? "shopify" : null,
      })) || [
        {
          price: String(body.price || 0),
          sku: body.sku || "",
        },
      ],
    }

    const response = await client.post<{ product: ShopifyProduct }>("/products.json", {
      product: shopifyProduct,
    })

    const medusaProduct = shopifyProductToMedusa(response.product)

    return NextResponse.json({ product: medusaProduct })
  } catch (error: any) {
    console.error("Error creating product:", error)
    return NextResponse.json(
      { error: error.message || "Failed to create product" },
      { status: 500 }
    )
  }
}


