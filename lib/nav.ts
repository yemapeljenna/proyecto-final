import { focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** "/#…" funciona desde cualquier página; en la home el navegador solo hace scroll. */
export const NAV_LINKS = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#mascota", label: "La mascota" },
  { href: "/#preguntas", label: "Preguntas" },
] as const

// Texto siempre ink; brand-accent solo en subrayado y foco.
export const navLinkClass = cn(
  "rounded-lg px-3 py-2 text-sm font-medium text-ink decoration-brand-accent decoration-2 underline-offset-4 transition-colors hover:bg-pink-soft hover:underline",
  focusRing
)
