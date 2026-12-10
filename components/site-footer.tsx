import Link from "next/link"

import { LogoMark } from "@/components/logo-mark"
import { APP_NAME } from "@/lib/site"
import { container, focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

const linkClass = cn(
  "inline-flex min-h-11 items-center rounded-md px-1 text-ink-muted decoration-brand-accent decoration-2 underline-offset-4 hover:text-ink hover:underline md:min-h-0",
  focusRing
)

const FOOTER_LINKS = [
  { href: "/sobre", label: "Sobre el proyecto" },
  { href: "/privacidad", label: "Privacidad" },
  { href: "/contacto", label: "Contacto" },
  { href: "/about", label: "About (EN)" },
  { href: "/contact", label: "Contact (EN)" },
  { href: "/privacy", label: "Privacy (EN)" },
] as const

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div
        className={cn(
          container,
          "flex flex-col items-center gap-6 py-10 text-sm md:flex-row md:justify-between"
        )}
      >
        <Link
          href="/"
          prefetch={false}
          className={cn(
            "flex min-h-11 items-center gap-2.5 rounded-md text-ink",
            focusRing
          )}
        >
          <LogoMark className="size-7" />
          <span className="font-heading font-semibold">{APP_NAME}</span>
        </Link>

        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-ink-muted">© 2026 {APP_NAME}</p>
      </div>
    </footer>
  )
}
