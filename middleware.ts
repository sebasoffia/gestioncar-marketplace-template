import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Admin credentials - change these in production
const ADMIN_USER = "gestioncar";
const ADMIN_PASS = "marketplace2024";

export function middleware(request: NextRequest) {
  // Skip auth for robots.txt and static files
  if (
    request.nextUrl.pathname === "/robots.txt" ||
    request.nextUrl.pathname.startsWith("/_next") ||
    request.nextUrl.pathname.startsWith("/api")
  ) {
    return NextResponse.next();
  }

  const authHeader = request.headers.get("authorization");

  if (authHeader) {
    const authValue = authHeader.split(" ")[1];
    const [user, pwd] = atob(authValue).split(":");

    if (user === ADMIN_USER && pwd === ADMIN_PASS) {
      return NextResponse.next();
    }
  }

  return new NextResponse("Acceso restringido", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="GestionCar Marketplace Preview"',
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
