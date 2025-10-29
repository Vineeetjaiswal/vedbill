import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getLocale } from "./lib/utils/localeUtils"

// Define allowed paths for CORS
const allowedPaths = ["/api"]

export function middleware(request: NextRequest) {
  const { pathname, origin, search } = request.nextUrl

  if (pathname.startsWith("/admin") && process.env.NODE_ENV !== "development") {
    return NextResponse.rewrite(new URL("/404", request.url))
  }

    const response = NextResponse.next()
    response.headers.set("Access-Control-Allow-Origin", "*")
    response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS")
    response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization")
    response.headers.set("Access-Control-Allow-Credentials", "true")
    
  // Set locale cookie if not present
  const locale = getLocale(request)
  console.log("m", locale)
  if (!response.cookies.has("NEXT_LOCALE")) {
    response.cookies.set("NEXT_LOCALE", locale)
  }

  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)"],
}
