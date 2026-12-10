import { LogoMark } from "@/components/logo-mark"
import { APP_NAME } from "@/lib/site"
import { container, focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

const linkClass = cn(
  "rounded-md px-1 text-ink-muted decoration-brand-accent decoration-2 underline-offset-4 hover:text-ink hover:underline",
  focusRing
)

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div
        className={cn(
          container,
          "flex flex-col items-center gap-6 py-10 text-sm md:flex-row md:justify-between"
        )}
      >
        <div className="flex items-center gap-2.5 text-ink">
          <LogoMark className="size-7" />
          <span className="font-heading font-semibold">{APP_NAME}</span>
        </div>

        <nav aria-label="Pie de página">
          <ul className="flex gap-6">
            <li>
              <a href="#" className={linkClass}>
                Privacidad
              </a>
            </li>
            <li>
              <a href="#" className={linkClass}>
                Contacto
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-ink-muted">© 2026 {APP_NAME}</p>
      </div>
    </footer>
  )
}
