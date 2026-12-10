"use client"

import type { RefObject } from "react"

import { DownloadButton } from "@/components/download-button"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { NAV_LINKS, navLinkClass } from "@/lib/nav"
import { APP_NAME } from "@/lib/site"
import { cn } from "@/lib/utils"

/** Panel del menú móvil. Se carga bajo demanda desde MobileMenu. */
export default function MobileMenuSheet({
  open,
  onOpenChange,
  triggerRef,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  triggerRef: RefObject<HTMLButtonElement | null>
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        finalFocus={triggerRef}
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
                onClick={() => onOpenChange(false)}
                className={cn(
                  navLinkClass,
                  "flex min-h-11 items-center text-base"
                )}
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
          <DownloadButton className="h-11 w-full" />
          <p className="text-center text-sm text-ink-muted">
            La app es para ordenador con Windows
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
