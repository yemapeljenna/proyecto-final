import Link from "next/link"
import type { ReactNode } from "react"

import { Navbar } from "@/components/navbar"
import { withScribble } from "@/components/scribble"
import { SiteFooter } from "@/components/site-footer"
import { card, container, focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

/**
 * Plantilla de las páginas de texto (/sobre, /privacidad, /contacto):
 * misma navbar, footer, paleta y tipografía que la landing.
 */
export function InfoPage({
  title,
  highlight,
  intro,
  lang = "es",
  eyebrow = "Proyecto académico",
  backLabel = "← Volver a la página principal",
  children,
}: {
  title: string
  /** Palabra del título con el subrayado rosa. */
  highlight?: string
  intro: string
  lang?: "en" | "es"
  eyebrow?: string
  backLabel?: string
  children: ReactNode
}) {
  return (
    <>
      <Navbar />
      <main lang={lang} className="text-ink">
        <section className="bg-dots relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
          {/* Mismo degradado suave que el hero, sin las animaciones. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 -z-10 h-80 bg-linear-to-b from-pink-soft/60 to-transparent dark:from-[#3B2232]"
          />
          <div className={cn(container, "max-w-3xl")}>
            <p className="text-sm font-semibold tracking-wide text-ink-muted uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-heading text-4xl leading-tight font-bold text-balance text-ink md:text-5xl">
              {withScribble(title, highlight)}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-pretty text-ink-muted">
              {intro}
            </p>

            <div
              className={cn(
                card,
                "mt-10 space-y-8 p-6 leading-relaxed text-ink-muted md:p-10",
                "[&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink",
                "[&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:decoration-brand-accent [&_a]:decoration-2 [&_a]:underline-offset-4 [&_h2+p]:mt-2"
              )}
            >
              {children}
            </div>

            <Link
              href="/"
              className={cn(
                "mt-10 inline-flex min-h-11 items-center rounded-md px-1 font-medium text-ink underline decoration-brand-accent decoration-2 underline-offset-4",
                focusRing
              )}
            >
              {backLabel}
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

/** Bloque de sección dentro de una InfoPage. */
export function InfoSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}
