"use client"

import { useState } from "react"
import Link from "next/link"
import { MenuIcon } from "lucide-react"

import { DownloadButton } from "@/components/download-button"
import { LogoMark } from "@/components/logo-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { APP_NAME } from "@/lib/site"
import { container, focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#mascota", label: "La mascota" },
  { href: "/#preguntas", label: "Preguntas" },
] as const

// Colores vía tokens de globals.css (cambian solos con .dark).
// El texto siempre es ink; brand-accent solo en subrayado y foco.

const linkClass = cn(
  "rounded-lg px-3 py-2 text-sm font-medium text-ink decoration-brand-accent decoration-2 underline-offset-4 transition-colors hover:bg-pink-soft hover:underline",
  focusRing
)

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-background/75 backdrop-blur-md supports-backdrop-filter:bg-background/65">
      <nav
        aria-label="Principal"
        className={cn(
          container,
          "flex h-16 items-center justify-between gap-4"
        )}
      >
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-1 py-1 text-ink",
            focusRing
          )}
        >
          <LogoMark className="size-9" />
          <span className="font-heading text-lg font-semibold">{APP_NAME}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <DownloadButton />
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Abrir menú"
                className={cn(
                  "text-ink hover:bg-pink-soft hover:text-ink md:hidden",
                  focusRing
                )}
              />
            }
          >
            <MenuIcon className="size-5" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="border-line bg-surface text-ink"
          >
            <SheetHeader>
              <SheetTitle className="text-ink">{APP_NAME}</SheetTitle>
              <SheetDescription className="text-ink-muted">
                Menú de navegación
              </SheetDescription>
            </SheetHeader>
            <ul className="flex flex-col gap-1 px-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(linkClass, "block text-base")}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-line pt-2">
                <ThemeToggle withLabel />
              </li>
            </ul>
            <SheetFooter className="border-t border-line">
              <DownloadButton className="w-full" />
              <p className="text-center text-sm text-ink-muted">
                La app es para ordenador con Windows
              </p>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
