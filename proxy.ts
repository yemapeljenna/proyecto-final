import { NextResponse, type NextRequest } from "next/server"

import { HOME_MARKDOWN, NOT_FOUND_MARKDOWN } from "@/lib/site"

const knownPaths = new Set([
  "/",
  "/sobre",
  "/privacidad",
  "/contacto",
  "/sitemap.xml",
  "/robots.txt",
  "/llms.txt",
  "/icon.svg",
  "/opengraph-image",
  "/favicon.ico",
])

function acceptsMarkdown(accept: string | null) {
  return (
    accept?.split(",").some((mediaType) => {
      const [type, ...parameters] = mediaType.trim().split(";")
      const quality = parameters
        .map((parameter) => parameter.trim())
        .find((parameter) => parameter.startsWith("q="))
      return (
        type === "text/markdown" && (!quality || Number(quality.slice(2)) > 0)
      )
    }) ?? false
  )
}

function addVaryAccept(response: NextResponse) {
  const vary = response.headers.get("Vary")
  if (!vary) {
    response.headers.set("Vary", "Accept")
    return response
  }

  const values = vary.split(",").map((value) => value.trim().toLowerCase())
  if (!values.includes("*") && !values.includes("accept")) {
    response.headers.set("Vary", `${vary}, Accept`)
  }
  return response
}

export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next()
  }

  const path = request.nextUrl.pathname.replace(/\/$/, "") || "/"
  const markdownRequested = acceptsMarkdown(request.headers.get("Accept"))

  if (path.startsWith("/_next/")) return NextResponse.next()

  if (path === "/" && markdownRequested) {
    return new NextResponse(HOME_MARKDOWN, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        "X-Content-Type-Options": "nosniff",
      },
    })
  }

  if (!knownPaths.has(path) && markdownRequested) {
    return new NextResponse(NOT_FOUND_MARKDOWN, {
      status: 404,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        "X-Content-Type-Options": "nosniff",
      },
    })
  }

  const response = NextResponse.next()
  return path === "/" ? addVaryAccept(response) : response
}

export const config = {
  matcher: ["/:path*"],
}
