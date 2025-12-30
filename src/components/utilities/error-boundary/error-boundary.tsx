"use client"

import { ExclamationCircle } from "@medusajs/icons"
import { Text } from "@medusajs/ui"
import { useTranslation } from "react-i18next"
import { Navigate, useLocation, useRouteError } from "react-router-dom"

import { isFetchError } from "../../../lib/is-fetch-error"

export const ErrorBoundary = () => {
  // #region agent log
  try {
    fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'error-boundary.tsx:component-start',message:'ErrorBoundary component started',data:{step:'component-start'},timestamp:Date.now(),sessionId:'debug-session',runId:'run5',hypothesisId:'M'})}).catch(()=>{});
  } catch(e) {}
  // #endregion
  
  // useRouteError() must be called unconditionally when used as errorElement
  // It will throw if called outside error context, so we need to handle that
  let error: any = null
  let location: any = null
  
  try {
    error = useRouteError()
    // #region agent log
    try {
      fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'error-boundary.tsx:after-useRouteError',message:'useRouteError called',data:{step:'after-useRouteError',hasError:!!error,errorType:typeof error,errorMessage:error?.message},timestamp:Date.now(),sessionId:'debug-session',runId:'run5',hypothesisId:'M'})}).catch(()=>{});
    } catch(e) {}
    // #endregion
  } catch (routeError) {
    // #region agent log
    try {
      fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'error-boundary.tsx:useRouteError-error',message:'useRouteError threw error',data:{step:'useRouteError-error',errorMessage:routeError instanceof Error ? routeError.message : String(routeError)},timestamp:Date.now(),sessionId:'debug-session',runId:'run5',hypothesisId:'M'})}).catch(()=>{});
    } catch(e) {}
    // #endregion
    // If useRouteError throws, we're not in an error context - return null
    return null
  }
  
  try {
    location = useLocation()
  } catch (locationError) {
    // #region agent log
    try {
      fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'error-boundary.tsx:useLocation-error',message:'useLocation threw error',data:{step:'useLocation-error',errorMessage:locationError instanceof Error ? locationError.message : String(locationError)},timestamp:Date.now(),sessionId:'debug-session',runId:'run5',hypothesisId:'M'})}).catch(()=>{});
    } catch(e) {}
    // #endregion
    // Fallback if useLocation fails
    location = { pathname: typeof window !== "undefined" ? window.location.pathname : "/" }
  }
  
  const { t } = useTranslation()
  
  // #region agent log
  try {
    fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'error-boundary.tsx:before-render',message:'Before render',data:{step:'before-render',hasError:!!error,hasLocation:!!location,hasT:!!t,errorValue:error},timestamp:Date.now(),sessionId:'debug-session',runId:'run5',hypothesisId:'M'})}).catch(()=>{});
  } catch(e) {}
  // #endregion

  // If no error, return null (should not happen in errorElement context, but handle gracefully)
  if (!error) {
    // #region agent log
    try {
      fetch('http://127.0.0.1:7243/ingest/34dcd587-0678-4a92-a33b-06f36ea7257a',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'error-boundary.tsx:no-error',message:'No error provided to ErrorBoundary',data:{step:'no-error'},timestamp:Date.now(),sessionId:'debug-session',runId:'run5',hypothesisId:'M'})}).catch(()=>{});
    } catch(e) {}
    // #endregion
    return null
  }

  // Normalize error: convert non-Error objects to Error
  // This handles cases where React Query or other code throws {} or other non-Error objects
  let normalizedError: Error | typeof error = error
  if (!(error instanceof Error)) {
    // If error is an empty object or not an Error, create a proper Error
    if (error && typeof error === "object" && Object.keys(error).length === 0) {
      normalizedError = new Error("An unknown error occurred (empty error object)")
    } else if (error && typeof error === "object" && "message" in error) {
      // Try to extract message from object
      normalizedError = new Error(String(error.message || "An unknown error occurred"))
    } else {
      // Convert to Error
      normalizedError = new Error(
        error ? String(error) : "An unknown error occurred"
      )
    }
  }

  let code: number | null = null

  if (isFetchError(normalizedError)) {
    if (normalizedError.status === 401) {
      return <Navigate to="/login" state={{ from: location }} replace />
    }

    code = normalizedError.status ?? null
  }

  /**
   * Log error in development mode.
   *
   * react-router-dom will sometimes swallow the error,
   * so this ensures that we always log it.
   */
  if (process.env.NODE_ENV === "development") {
    console.error("ErrorBoundary caught:", error instanceof Error ? error.message : JSON.stringify(error))
    if (normalizedError !== error) {
      console.warn("Original error was not an Error instance:", error instanceof Error ? error.message : JSON.stringify(error))
    }
  }

  let title: string
  let message: string

  switch (code) {
    case 400:
      title = t("errorBoundary.badRequestTitle")
      message = t("errorBoundary.badRequestMessage")
      break
    case 404:
      title = t("errorBoundary.notFoundTitle")
      message = t("errorBoundary.notFoundMessage")
      break
    case 500:
      title = t("errorBoundary.internalServerErrorTitle")
      message = t("errorBoundary.internalServerErrorMessage")
      break
    default:
      title = t("errorBoundary.defaultTitle")
      message = t("errorBoundary.defaultMessage")
      break
  }

  return (
    <div className="flex size-full min-h-[calc(100vh-57px-24px)] items-center justify-center">
      <div className="flex flex-col gap-y-6">
        <div className="text-ui-fg-subtle flex flex-col items-center gap-y-3">
          <ExclamationCircle />
          <div className="flex flex-col items-center justify-center gap-y-1">
            <Text size="small" leading="compact" weight="plus">
              {title}
            </Text>
            <Text
              size="small"
              className="text-ui-fg-muted text-balance text-center"
            >
              {message}
            </Text>
          </div>
        </div>
      </div>
    </div>
  )
}
