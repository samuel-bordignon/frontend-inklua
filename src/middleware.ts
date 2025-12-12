import { NextResponse, type MiddlewareConfig, type NextRequest } from "next/server"

const PRIVADE_PATHS = new Set([
  "/clientes/rastrear",
  "/clientes/perfil",
  "/clientes/perfil/dashboard",
  "/clientes/perfil/evento",
  "/clientes/perfil/ingressos",
])      

function isProtectedPath(pathname: string) {
  if (PRIVADE_PATHS.has(pathname)) return true
  if (pathname.startsWith("/empresa")) return true
  return false
}


function resolveLoginPath(pathname: string) {
  if (pathname.startsWith("/empresa")) return "/empresa/login"
  return "/clientes/login"
}

async function refreshTokenValid(refreshToken: string) {
  try {
    const res = await fetch("http://localhost:8000/auth/refresh/", {
      method: "POST",
      headers: { Cookie: `refresh_token=${refreshToken}` },
      cache: "no-store",
    })
    console.log(res, "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")
    return res.ok
  } catch (err) {
    console.error("Erro ao validar refresh:", err)
    return false
  }
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const refreshToken = request.cookies.get("refresh_token")?.value
  const accessToken = request.cookies.get("access_token")?.value

  if (!isProtectedPath(pathname)) {
    console.log("é pública")
    return NextResponse.next()
  }

  const loginUrl = new URL(resolveLoginPath(pathname), request.url)
  loginUrl.searchParams.set("redirect", `${pathname}${search}`)

  if (!refreshToken || !accessToken) {
    const response = NextResponse.redirect(loginUrl)
    response.cookies.delete("refresh_token")
    response.cookies.delete("access_token")
    return response
  }
  const stillValid = await refreshTokenValid(refreshToken)
  if (!stillValid) {
    const response = NextResponse.redirect(loginUrl)
    response.cookies.delete("refresh_token")
    response.cookies.delete("access_token")
    return response
  }

  return NextResponse.next()
}

export const config: MiddlewareConfig = {
  matcher: [
    '/((?!api|_next|favicon.ico|eventImages|icons|store).*)',
  ],
}
