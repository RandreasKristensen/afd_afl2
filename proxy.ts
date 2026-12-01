import { NextResponse, type NextRequest } from "next/server";
export function proxy(request: NextRequest) {
    if (!request.cookies.has("token")) {
        return NextResponse.redirect(new URL("/login", request.url));
    }
}
export const config = {
    matcher: ["/((?!login|_next|favicon.ico).*)"],
};
