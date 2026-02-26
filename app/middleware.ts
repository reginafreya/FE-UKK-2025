import { NextResponse, NextRequest } from "next/server";

export const middleware = (request: NextRequest) => {
  const token = request.cookies.get("token")?.value;
  const role = request.cookies.get("role")?.value;
  const { pathname } = request.nextUrl;

  // Kalau user sudah login → cegah akses ke /login & /register
  if ((pathname === "/login" || pathname === "/register") && token && role) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = role === "owner" ? "/owner/dashboard" : "/society/dashboard";
    return NextResponse.redirect(redirect);
  }

  // Kalau belum login → biarkan akses ke /login & /register
  if (pathname === "/login" || pathname === "/register") {
    return NextResponse.next();
  }

  // Kalau belum login → arahkan ke /login
  if (!token || !role) {
    const redirect = request.nextUrl.clone();
    redirect.pathname = "/login";
    return NextResponse.redirect(redirect);
  }

  // Owner dashboard hanya untuk owner
  if (pathname.startsWith("/owner/dashboard") && role !== "owner") {
    const redirect = request.nextUrl.clone();
    redirect.pathname = "/society/dashboard";
    return NextResponse.redirect(redirect);
  }

  // Society dashboard hanya untuk society
  if (pathname.startsWith("/society/dashboard") && role !== "society") {
    const redirect = request.nextUrl.clone();
    redirect.pathname = "/owner/dashboard";
    return NextResponse.redirect(redirect);
  }

  return NextResponse.next();
};

export const config = {
  matcher: [
    "/owner/:path*",
    "/society/:path*",
    "/login",
    "/register",
    "/",
  ],
};