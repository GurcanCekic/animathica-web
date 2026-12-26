
import {
  NextResponse,
  type NextRequest,
} from "next/server";

import {
  validateCurriculumPathname,
} from "./data/education/curriculumRouteGuard";

/**
 * Reject invalid curriculum routes before
 * Next.js starts streaming the page response.
 */
export function proxy(request: NextRequest) {
  const routeStatus = validateCurriculumPathname(
    request.nextUrl.pathname,
  );

  if (routeStatus === "invalid") {
    const notFoundUrl = request.nextUrl.clone();

    notFoundUrl.pathname = "/404";
    notFoundUrl.search = "";

    return NextResponse.rewrite(notFoundUrl, {
      status: 404,
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/tr/dersler/:path*",
};