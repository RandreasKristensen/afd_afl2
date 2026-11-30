import { NextResponse, type NextRequest } from "next/server";

// Optimistic check only: no cookie -> login page.
// The real check (valid token, correct role) happens in lib/session.ts.
export function proxy(request: NextRequest) {
  if (!request.cookies.has("token")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

// Run on everything except the login page and Next's own files.
export const config = {
  matcher: ["/((?!login|_next|favicon.ico).*)"],
};
