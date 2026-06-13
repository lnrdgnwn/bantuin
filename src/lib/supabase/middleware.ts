import { NextResponse, type NextRequest } from "next/server";
import { createServerClient as createSupabaseClient } from "@supabase/ssr";

// Route yang hanya bisa diakses jika BELUM login
const PUBLIC_ONLY_ROUTES = ["/sign-in", "/sign-up", "/verify-otp"];

// Route yang butuh login
const PROTECTED_ROUTES = ["/dashboard", "/tasks", "/profile", "/wallet"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  // Init Supabase client di middleware (cookie-based)
  const supabase = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            request.cookies.set(name, value),
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isPublicOnlyRoute = PUBLIC_ONLY_ROUTES.some((r) =>
    pathname.startsWith(r),
  );
  const isProtectedRoute = PROTECTED_ROUTES.some((r) => pathname.startsWith(r));

  // Sudah login → jangan bisa akses halaman auth
  if (user && isPublicOnlyRoute) {
    return NextResponse.redirect(new URL("/task", request.url));
  }

  // Belum login → redirect ke sign-in
  if (!user && isProtectedRoute) {
    const redirectUrl = new URL("/sign-in", request.url);
    redirectUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/webhooks).*)"],
};
