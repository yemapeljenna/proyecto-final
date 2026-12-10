import type { Metadata } from "next"
import Link from "next/link"

import { container } from "@/lib/styles"

export const metadata: Metadata = {
  title: "Página no encontrada",
  description: "La dirección solicitada no existe en este sitio.",
}

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center py-24">
      <div className={container}>
        <p className="font-heading text-sm font-semibold text-ink-muted">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-ink">
          Esta página no existe
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-ink-muted">
          No hemos encontrado la dirección que buscas. Revisa el enlace o vuelve
          a la página principal para conocer la app para estudiar en Windows.
        </p>
        <nav
          className="mt-6 flex flex-wrap gap-5"
          aria-label="Enlaces de ayuda"
        >
          <Link className="underline underline-offset-4" href="/">
            Ir al inicio
          </Link>
          <Link className="underline underline-offset-4" href="/sitemap.xml">
            Consultar el mapa del sitio
          </Link>
        </nav>
      </div>
    </main>
  )
}
