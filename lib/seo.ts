import type { Metadata } from "next"

import { APP_NAME, APP_TAGLINE } from "@/lib/site"

/** Imagen generada por app/opengraph-image.tsx (metadataBase la hace absoluta). */
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${APP_NAME}: ${APP_TAGLINE}`,
}

/**
 * Metadata de una subpágina. En Next, el `openGraph` de una página sustituye
 * entero al del layout, así que aquí se repiten los campos comunes (tipo,
 * idioma, nombre del sitio e imagen) para no perderlos.
 */
export function pageMetadata({
  title,
  description,
  path,
  locale = "es_ES",
}: {
  title: string
  description: string
  path: string
  locale?: "en_US" | "es_ES"
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale,
      siteName: APP_NAME,
      url: path,
      title: `${title} | ${APP_NAME}`,
      description,
      images: [OG_IMAGE],
    },
  }
}
