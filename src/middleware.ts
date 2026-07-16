import { NextRequest, NextResponse } from "next/server";

const ADMIN_TOKEN = process.env.ADMIN_TOKEN ?? process.env.NEXT_PUBLIC_ADMIN_TOKEN ?? "";

export function middleware(req: NextRequest) {
  if (!ADMIN_TOKEN) {
    return new NextResponse("Admin token not configured", { status: 500 });
  }

  const { pathname, search } = req.nextUrl;
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Allow the login form (no token yet) to render.
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  const token = url.searchParams.get("t") ?? req.cookies.get("admin_token")?.value;

  if (token === ADMIN_TOKEN) {
    const res = NextResponse.next();
    // Set a session cookie so subsequent navigation within /admin works.
    if (!req.cookies.get("admin_token")) {
      res.cookies.set("admin_token", ADMIN_TOKEN, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 8,
      });
    }
    return res;
  }

  // Not authenticated → redirect to login.
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*"],
};
