
import { SHOW_CORPORATE_SERVICES } from '@/lib/feature-flags';
import { NextRequest, NextResponse } from "next/server";
import { getLocaleFromPathname } from "@/lib/utils";

const LOCALES = ["en", "ar"] as const;
const DEFAULT_LOCALE = "en";

// Legacy pages redirected to the current website structure
const LEGACY_REDIRECTS: Record<string, string> = {
  "/contact": "/en/contact",
  "/our-history": "/en/about",
  "/about/our-history": "/en/about",
  "/about/who-we-are": "/en/about",
};

function detectLocale(request: NextRequest): string {
  const acceptLanguage =
    request.headers.get("accept-language") || "";

  const preferred = acceptLanguage
    .split(",")
    .map((part) => {
      const [lang, q] = part.trim().split(";q=");

      return {
        lang: lang.toLowerCase(),
        q: q ? parseFloat(q) : 1,
      };
    })
    .filter(({ q }) => Number.isFinite(q) && q > 0)
    .sort((a, b) => b.q - a.q);

  for (const { lang } of preferred) {
    const base = lang.split("-")[0];

    if (base === "ar") return "ar";
    if (base === "en") return "en";
  }

  return DEFAULT_LOCALE;
}

function applyLocaleHeaders(
  request: NextRequest,
  pathname: string
) {
  const locale =
    getLocaleFromPathname(pathname) ?? DEFAULT_LOCALE;

  const dir = locale === "ar" ? "rtl" : "ltr";

  const requestHeaders = new Headers(request.headers);

  requestHeaders.set("x-locale", locale);
  requestHeaders.set("x-dir", dir);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  response.headers.set("x-locale", locale);
  response.headers.set("x-dir", dir);

  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // TEMPORARY: Corporate Services hidden pending management approval.
  const corporateServicesHidden = !SHOW_CORPORATE_SERVICES;

  if (corporateServicesHidden) {
    const normalizedPath = pathname.replace(/\/+$/, "");

    if (/^\/(en\/|ar\/)?(?:corporate-services|packages)(?:\/|$)/i.test(normalizedPath)) {
      const locale = normalizedPath.startsWith("/ar/") ? "ar" : "en";
      const url = request.nextUrl.clone();

      url.pathname = `/${locale}/services`;
      url.search = "";

      const response = NextResponse.redirect(url, 307);
      response.headers.set("Cache-Control", "no-store");

      return response;
    }
  }

  // Preserve existing localized routes
  const hasLocale = LOCALES.some(
    (locale) =>
      pathname === `/${locale}` ||
      pathname.startsWith(`/${locale}/`)
  );

  if (hasLocale) {
    return applyLocaleHeaders(request, pathname);
  }

  // Permanently redirect unused legacy pages
  const destination = Object.hasOwn(
    LEGACY_REDIRECTS,
    pathname
  )
    ? LEGACY_REDIRECTS[pathname]
    : undefined;

  if (destination) {
    const url = request.nextUrl.clone();

    url.pathname = destination;

    return NextResponse.redirect(url, 308);
  }

  // Homepage language redirection
  if (pathname === "/") {
    const locale = detectLocale(request);
    const url = request.nextUrl.clone();

    url.pathname = `/${locale}`;

    const response = NextResponse.redirect(url, 307);

    response.headers.set("x-locale", locale);
    response.headers.set(
      "x-dir",
      locale === "ar" ? "rtl" : "ltr"
    );

    response.headers.append("Vary", "Accept-Language");

    return response;
  }

  return applyLocaleHeaders(request, pathname);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|assets|.*\\..*).*)",
  ],
};
