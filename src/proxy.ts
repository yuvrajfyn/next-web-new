import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { NEXT_PUBLIC_API_BASE_URL } from "./config/environment";
import { CookiesType } from "./services/types";

const proxy = (request: NextRequest) => {
  const hostname = request.headers.get("host") || "";
  const subDomain = hostname.split(".")[0];

  const redirectUrl = new URL(request.url); // preserves path + query

  const path = redirectUrl.pathname;
  // Always create ONE response object
  let response = NextResponse.next();

  // Skip auth for these paths / file types
  const staticExtensions =
    /\.(js|css|map|ico|png|jpg|jpeg|svg|woff|woff2|ttf|eot|gif|webp|mp4|pdf)$/i;

  if (
    path.startsWith("/_next") || // Next.js internals
    path.startsWith("/favicon.ico") || // favicon
    path.startsWith("/.well-known") || // system files
    path.startsWith("/robots.txt") || // optional
    staticExtensions.test(path) // static assets
  ) {
    return response;
  }

  // Set tenant cookie
  if (subDomain !== "www" || subDomain !== NEXT_PUBLIC_API_BASE_URL) {
    response.cookies.set("tenant", subDomain, {
      path: "/",
    });
  }

  if (path.startsWith("/api")) {
    return response;
  }

  // Don't redirect auth routes
  const publicPaths = ["/auth/login", "/auth/callback", "/auth/error"];
  if (publicPaths.some((p) => path.startsWith(p))) {
    return response;
  }

  // Check if user is authenticated
  const authCookies = request.cookies
    .getAll()
    .filter(
      (c) => c.name.startsWith("auth0.") && c.name.endsWith(".is.authenticated")
    );

  const isAuthenticatedAuth0 = authCookies.some((c) => c.value === "true");

  const isAuthenticated = request.cookies.get(
    CookiesType.isAuthenticated
  )?.value;

  if (
    !isAuthenticatedAuth0 &&
    (isAuthenticated == "false" || !isAuthenticated)
  ) {
    // Not authenticated → redirect to login
    return NextResponse.redirect(new URL("/auth/login", request.url), {
      headers: response.headers,
    });
  }

  // if (path === "/") {
  //   return NextResponse.redirect(new URL("/auth/callback", request.url), {
  //     headers: response.headers, // attach cookies
  //   });
  // }

  return response;
};

export default proxy;
