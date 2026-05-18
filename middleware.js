import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/panel") && !pathname.startsWith("/panel/login") && !pathname.startsWith("/panel/register")) {
    const token = request.cookies.get("panel_session")?.value;

    if (!token) {
      return NextResponse.redirect(new URL("/panel/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/panel/:path*"]
};
