"use client"

import { useRef, useState } from "react"
import dynamic from "next/dynamic"
import { MenuIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button-variants"
import { focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

// El panel (Dialog de Base UI) no se descarga hasta que alguien abre el menú.
const loadSheet = () => import("@/components/mobile-menu-sheet")
const MobileMenuSheet = dynamic(loadSheet, { ssr: false })

/** Botón del menú móvil (44 px de área táctil). */
export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Abrir menú"
        aria-haspopup="dialog"
        aria-expanded={open}
        // Empieza a descargar el panel en cuanto el dedo o el ratón se acercan.
        onPointerDown={() => void loadSheet()}
        onFocus={() => void loadSheet()}
        onClick={() => {
          setMounted(true)
          setOpen(true)
        }}
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "size-11 text-ink hover:bg-pink-soft hover:text-ink md:hidden",
          focusRing
        )}
      >
        <MenuIcon className="size-5" />
      </button>
      {mounted && (
        <MobileMenuSheet
          open={open}
          onOpenChange={setOpen}
          triggerRef={triggerRef}
        />
      )}
    </>
  )
}
