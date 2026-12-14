import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  defaultLocale,
  getPreferredLocale,
  isLocale,
  locales,
} from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (pathnameHasLocale) {
    return;
  }

  const locale = getPreferredLocale(request.headers.get("accept-language"));
  const resolved = isLocale(locale) ? locale : defaultLocale;

  request.nextUrl.pathname =
    pathname === "/" ? `/${resolved}` : `/${resolved}${pathname}`;

  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip Next internals and static files with extensions
    "/((?!_next|.*\\..*).*)",
  ],
};
