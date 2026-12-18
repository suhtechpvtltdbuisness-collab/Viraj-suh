import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifyToken } from "./lib/session";

export async function middleware(request: NextRequest) {
  if (await verifyToken(request.cookies.get(SESSION_COOKIE)?.value)) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = { matcher: ["/((?!login|_next|favicon.ico).*)"] };
