import type { MetadataRoute } from "next"

import { SITE_URL } from "@/lib/site"

// Páginas estáticas: lastModified es la fecha de la build que las generó.
const PAGES = [
  { path: "/", priority: 1 },
  { path: "/sobre", priority: 0.6 },
  { path: "/privacidad", priority: 0.3 },
  { path: "/contacto", priority: 0.3 },
  { path: "/about", priority: 0.5 },
  { path: "/contact", priority: 0.3 },
  { path: "/privacy", priority: 0.3 },
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return PAGES.map(({ path, priority }) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority,
  }))
}
