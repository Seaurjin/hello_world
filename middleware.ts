import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { routing } from "@/i18n/routing";

const intlMiddleware = createMiddleware(routing);

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (entry.count >= maxRequests) {
    return false;
  }

  entry.count++;
  return true;
}

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip NextAuth API routes
  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  // Rate limiting for API routes
  if (pathname.startsWith("/api/")) {
    // Skip rate limiting for webhooks
    if (!pathname.startsWith("/api/webhooks")) {
      const token = await getToken({ req: request });

      // Protect API routes (except webhooks)
      if (!token) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }

      const rateLimitKey = `${token.sub || "anon"}:${pathname}`;
      const isRemoveBg = pathname.startsWith("/api/remove-bg");
      const maxRequests = isRemoveBg ? 10 : 30;

      if (!checkRateLimit(rateLimitKey, maxRequests, 60_000)) {
        return NextResponse.json(
          { error: "Too many requests. Please try again later." },
          { status: 429 }
        );
      }
    }

    return NextResponse.next();
  }

  // Check if this is a protected app route
  const localePattern = /^\/(en|es|fr|de|ja|zh|pt|ar)/;
  const pathnameWithoutLocale = pathname.replace(localePattern, "");
  const isProtectedRoute = pathnameWithoutLocale.startsWith("/app");

  if (isProtectedRoute) {
    const token = await getToken({ req: request });
    if (!token) {
      const localeMatch = pathname.match(localePattern);
      const locale = localeMatch ? localeMatch[1] : "en";
      const signInUrl = new URL(`/${locale}/auth/signin`, request.url);
      signInUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(signInUrl);
    }
  }

  // Apply i18n middleware for all non-API routes
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
