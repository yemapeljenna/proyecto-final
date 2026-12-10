"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { buttonVariants } from "@/components/ui/button-variants"
import { cn } from "@/lib/utils"

// Los dos iconos se renderizan siempre y el CSS (clase .dark que next-themes
// pone en <html> antes del primer pintado) decide cuál se ve: así el servidor
// y el cliente generan el mismo HTML y no hay parpadeo ni salto de layout.
export function ThemeToggle({
  withLabel = false,
  className,
}: {
  withLabel?: boolean
  className?: string
}) {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label={withLabel ? undefined : "Cambiar tema"}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        buttonVariants({
          variant: "ghost",
          size: withLabel ? "lg" : "icon-lg",
        }),
        "text-ink hover:bg-pink-soft hover:text-ink focus-visible:border-brand-accent focus-visible:ring-brand-accent/50",
        withLabel && "h-11 w-full justify-start gap-3 px-3 text-base",
        className
      )}
    >
      <SunIcon aria-hidden="true" className="size-5 dark:hidden" />
      <MoonIcon aria-hidden="true" className="hidden size-5 dark:block" />
      {withLabel && "Cambiar tema"}
    </button>
  )
}
