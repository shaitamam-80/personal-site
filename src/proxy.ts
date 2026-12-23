import { NextResponse, type NextRequest } from "next/server";

/**
 * Locale routing: "/" and other unprefixed paths are Hebrew, "/en/..." is English.
 * English URLs are rewritten to the same page and the locale is passed in a header.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const headers = new Headers(request.headers);

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    headers.set("x-locale", "en");
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.rewrite(url, { request: { headers } });
  }

  headers.set("x-locale", "he");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)"],
};
