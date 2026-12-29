import { NextResponse, type NextRequest } from "next/server";
import { TRAILS_PATH } from "@/lib/naturetrails/config";

/**
 * Keeps one address per Nature Trails page. The campaign address has capitals, and people
 * type it any way they like, so other spellings go to the real page.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();
  const isMain = [TRAILS_PATH.toLowerCase(), "/naturetrails", "/naturetrail"].includes(lower);
  const target = isMain ? TRAILS_PATH : lower.startsWith("/naturetrails/") ? lower : pathname;
  if (target === pathname) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = target;
  return NextResponse.redirect(url, 308);
}

// Any path that starts with "naturetrail", in any mix of capitals.
export const config = { matcher: ["/([nN][aA][tT][uU][rR][eE][tT][rR][aA][iI][lL].*)"] };
