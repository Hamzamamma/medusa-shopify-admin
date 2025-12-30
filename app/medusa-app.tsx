"use client"

import { useEffect, useState } from "react"
import { DashboardApp } from "@/dashboard-app"
import { RouteModule } from "@/dashboard-app/types"
import { Component as Home } from "@/routes/home"

// Virtual modules from Vite - these won't work in Next.js, so we create defaults
// Load routes manually
const routeModule: RouteModule = {
  routes: [
    {
      path: "/",
      Component: Home,
    },
  ],
}

const displayModule = { displays: {} }
const formModule = { customFields: {} }
const i18nModule = { resources: {} }
const menuItemModule = { menuItems: [] }
const widgetModule = { widgets: [] }

const localPlugin = {
  widgetModule,
  routeModule,
  displayModule,
  formModule,
  menuItemModule,
  i18nModule,
}

// Define global variables for Next.js (Shopify-only, no Medusa)
declare global {
  var __BASE__: string
  var __SHOPIFY_STOREFRONT_URL__: string | undefined
}

if (typeof window !== "undefined") {
  globalThis.__BASE__ = process.env.NEXT_PUBLIC_BASE_PATH || "/"
  globalThis.__SHOPIFY_STOREFRONT_URL__ = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_URL || "https://gg-12121345.myshopify.com"
}

export default function MedusaApp() {
  const [app, setApp] = useState<DashboardApp | null>(null)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    // #region agent log
    try {
      fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'medusa-app.tsx:useEffect-start',message:'useEffect started',data:{step:'useEffect-start',hasLocalPlugin:!!localPlugin,routeModuleRoutesCount:localPlugin.routeModule?.routes?.length || 0},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'I'})}).catch(()=>{});
    } catch(e) {}
    // #endregion
    try {
      // #region agent log
      try {
        fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'medusa-app.tsx:before-constructor',message:'Before DashboardApp constructor',data:{step:'before-constructor'},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'I'})}).catch(()=>{});
      } catch(e) {}
      // #endregion
      const dashboardApp = new DashboardApp({
        plugins: [localPlugin],
      })
      // #region agent log
      try {
        fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'medusa-app.tsx:after-constructor',message:'DashboardApp created successfully',data:{step:'after-constructor',hasApi:!!dashboardApp.api},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'I'})}).catch(()=>{});
      } catch(e) {}
      // #endregion
      setApp(dashboardApp)
    } catch (err) {
      // #region agent log
      try {
        fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'medusa-app.tsx:constructor-error',message:'DashboardApp constructor error',data:{step:'constructor-error',errorMessage:err instanceof Error ? err.message : String(err),errorStack:err instanceof Error ? err.stack : undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'I'})}).catch(()=>{});
      } catch(e) {}
      // #endregion
      console.error("Error initializing DashboardApp:", err)
      setError(err instanceof Error ? err : new Error(String(err)))
    }
  }, [])

  if (error) {
    return (
      <div style={{ padding: "20px", color: "red" }}>
        <h1>Error loading application</h1>
        <pre>{error.message}</pre>
        <pre>{error.stack}</pre>
      </div>
    )
  }

  if (!app) {
    return <div style={{ padding: "20px" }}>Loading...</div>
  }

  try {
    // #region agent log
    try {
      fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'medusa-app.tsx:before-render',message:'Before app.render()',data:{step:'before-app-render',hasApp:!!app,hasRender:typeof app.render === 'function'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
    } catch(e) {}
    // #endregion
    const result = app.render()
    // #region agent log
    try {
      fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'medusa-app.tsx:after-render',message:'app.render() completed',data:{step:'after-app-render',hasResult:!!result,resultType:typeof result},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
    } catch(e) {}
    // #endregion
    return result
  } catch (renderErr) {
    // #region agent log
    try {
      fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'medusa-app.tsx:render-error',message:'app.render() error',data:{step:'render-error',errorMessage:renderErr instanceof Error ? renderErr.message : String(renderErr),errorStack:renderErr instanceof Error ? renderErr.stack : undefined},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
    } catch(e) {}
    // #endregion
    return (
      <div style={{ padding: "20px", color: "red" }}>
        <h1>Error rendering application</h1>
        <pre>{renderErr instanceof Error ? renderErr.message : String(renderErr)}</pre>
        <pre>{renderErr instanceof Error ? renderErr.stack : undefined}</pre>
      </div>
    )
  }
}
