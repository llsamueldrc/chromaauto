import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth-constants";

const HOSTS_LOCALES = ["localhost", "127.0.0.1", "::1"];

function esHostLocal(host: string) {
  const nombre = host.split(":")[0].toLowerCase();
  return (
    HOSTS_LOCALES.includes(nombre) ||
    nombre.endsWith(".localhost") ||
    nombre.endsWith(".local")
  );
}

export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const esLocal = esHostLocal(host);

  if (process.env.NODE_ENV === "production" && !esLocal) {
    const proto = request.headers
      .get("x-forwarded-proto")
      ?.split(",")[0]
      ?.trim();
    if (proto === "http") {
      const url = request.nextUrl.clone();
      url.protocol = "https:";
      url.port = "";
      return NextResponse.redirect(url, 308);
    }
  }

  const { pathname } = request.nextUrl;

  // Verificación optimista: evita renderizar el panel sin cookie de sesión.
  // La validación real (token, expiración, rol) ocurre en las páginas y
  // acciones del panel mediante getSessionUser/requireUser.
  if (
    pathname.startsWith("/admin") &&
    pathname !== "/admin/login" &&
    !request.cookies.get(SESSION_COOKIE)?.value
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
