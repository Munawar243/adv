import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { canAccessPage } from "@/lib/role-config"
import type { UserRole } from "@/lib/types"

const PUBLIC_PATHS = [
  "/",
  "/about",
  "/contact",
  "/services",
  "/success-stories",
  "/testimonials",
  "/schedule-audit",
  "/privacy",
  "/terms",
  "/cookies",
  "/careers",
]

const AUTH_PATHS = ["/auth/login", "/auth/signup", "/auth/forgot-password"]

/**
 * Lightweight JWT payload extraction for middleware (Edge runtime).
 * We cannot use jsonwebtoken here because it relies on Node.js crypto.
 * We only decode the payload (no verification) — full verification
 * happens server-side in getSession() and API routes.
 */
function decodeJwtPayload(token: string): { userId: string; email: string; role: UserRole } | null {
  try {
    const parts = token.split(".")
    if (parts.length !== 3) return null
    const payload = JSON.parse(atob(parts[1]))
    if (!payload.userId || !payload.role) return null
    return payload
  } catch {
    return null
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get("auth_token")?.value

  // Allow public paths
  if (PUBLIC_PATHS.some((path) => pathname === path || pathname.startsWith(path + "/"))) {
    return NextResponse.next()
  }

  // Allow API routes (they handle their own auth)
  if (pathname.startsWith("/api/")) {
    return NextResponse.next()
  }

  // Allow static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  // Redirect authenticated users away from auth pages
  if (AUTH_PATHS.some((path) => pathname.startsWith(path))) {
    if (token) {
      const payload = decodeJwtPayload(token)
      // Staff roles go to admin; regular users go to landing page
      const dest = payload && (payload.role === "ADMIN" || payload.role === "MANAGER" || payload.role === "SALES")
        ? "/admin"
        : "/"
      return NextResponse.redirect(new URL(dest, request.url))
    }
    return NextResponse.next()
  }

  // Protect admin routes
  if (pathname.startsWith("/admin")) {
    if (!token) {
      const loginUrl = new URL("/auth/login", request.url)
      loginUrl.searchParams.set("redirect", pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Decode JWT to get role and enforce page-level access
    const payload = decodeJwtPayload(token)
    if (!payload) {
      // Invalid token — clear cookie and redirect to login
      const loginUrl = new URL("/auth/login", request.url)
      const response = NextResponse.redirect(loginUrl)
      response.cookies.delete("auth_token")
      return response
    }

    if (!canAccessPage(payload.role, pathname)) {
      // User doesn't have permission for this page — redirect to dashboard
      return NextResponse.redirect(new URL("/admin", request.url))
    }

    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
}
