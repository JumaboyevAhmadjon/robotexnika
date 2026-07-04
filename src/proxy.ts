import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE = "session";
const TEACHER_SESSION_COOKIE = "teacher_session";

// Optimistik tekshiruv: faqat cookie borligini ko'radi, imzoni tekshirmaydi.
// Haqiqiy (authoritative) tekshiruv har bir himoyalangan Server Component/Action
// ichidagi src/lib/dal.ts -> verifySession() (admin) yoki
// src/lib/teacher-dal.ts -> requireTeacherSession() (o'qituvchi) orqali bajariladi.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSessionCookie = Boolean(request.cookies.get(SESSION_COOKIE)?.value);
  const isLoginRoute = pathname === "/admin/login";

  if (pathname.startsWith("/admin") && !isLoginRoute && !hasSessionCookie) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (isLoginRoute && hasSessionCookie) {
    return NextResponse.redirect(new URL("/admin/packages", request.url));
  }

  const hasTeacherSessionCookie = Boolean(
    request.cookies.get(TEACHER_SESSION_COOKIE)?.value
  );

  if (pathname.startsWith("/orders") && !hasTeacherSessionCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/orders/:path*"],
};
