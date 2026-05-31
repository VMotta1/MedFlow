import { auth } from "@/auth"

export default auth((req) => {
  const { pathname } = req.nextUrl

  if (pathname.startsWith("/login")) {
    return
  }

  if (!req.auth) {
    const loginUrl = new URL("/login", req.nextUrl.origin)
    return Response.redirect(loginUrl)
  }
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
