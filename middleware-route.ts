import { NextRequest, NextResponse } from "next/server";

// Route protection:
//  /superadmin/** → SUPERADMIN only
//  /dashboard/**  → Company roles
//  /auth/**       → Public
//  /              → Public (landing)

const SUPERADMIN_ROUTES = ["/superadmin"];
const COMPANY_ROUTES = ["/dashboard", "/orders", "/new-order", "/pickup", "/customers", "/payments", "/reports", "/staff"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/" ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/auth") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const sessionCookie = request.cookies.get("laundry-session");
  const session = sessionCookie
    ? JSON.parse(decodeURIComponent(sessionCookie.value))
    : null;

  if (!session) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const { role } = session;

  if (SUPERADMIN_ROUTES.some((r) => pathname.startsWith(r))) {
    if (role !== "SUPERADMIN") {
      return NextResponse.redirect(new URL("/auth/login?error=unauthorized", request.url));
    }
  }

  if (COMPANY_ROUTES.some((r) => pathname.startsWith(r))) {
    if (role === "SUPERADMIN") {
      return NextResponse.redirect(new URL("/superadmin", request.url));
    }
    if (!["COMPANY_ADMIN", "SUPERVISOR", "RECEPTIONIST", "WORKER"].includes(role)) {
      return NextResponse.redirect(new URL("/auth/login?error=unauthorized", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
