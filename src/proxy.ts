import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";

// Optimistic redirect on cookie presence only; the tasks layout does the real session check.
export function proxy(request: NextRequest) {
  const hasCookie = Boolean(getSessionCookie(request));
  if (request.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL(hasCookie ? "/tasks" : "/sign-in", request.url));
  }
  if (!hasCookie) return NextResponse.redirect(new URL("/sign-in", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/", "/tasks/:path*"] };
