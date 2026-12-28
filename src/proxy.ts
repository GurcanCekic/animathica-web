
import {
  NextResponse,
  type NextRequest,
} from "next/server";

import {
  validateCurriculumPathname,
} from "@/data/education/curriculumRouteGuard";

import {
  validateMindWorkshopPathname,
} from "@/data/education/mindWorkshopRouteGuard";


export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const curriculumStatus =
    validateCurriculumPathname(pathname);

  const mindWorkshopStatus =
    validateMindWorkshopPathname(pathname);

  if (
    curriculumStatus === "invalid" ||
    mindWorkshopStatus === "invalid"
  ) {
    const notFoundUrl = request.nextUrl.clone();

    notFoundUrl.pathname = "/404";
    notFoundUrl.search = "";

    return NextResponse.rewrite(
      notFoundUrl,
      {
        status: 404,
      },
    );
  }

  return NextResponse.next();
}


export const config = {
  matcher: [
    "/tr/dersler/:path*",
    "/tr/zihin-atolyesi/:path*",
  ],
};