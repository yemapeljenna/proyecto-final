import Link from "next/link"

import { buttonVariants } from "@/components/ui/button-variants"
import { cn } from "@/lib/utils"

// Botón rosa #E8A0BF con texto on-pink: #2B2B2B (≈ 6.9:1) en claro,
// #1A1418 (≈ 8.8:1) en oscuro. brand-accent solo en borde/anillo.
const downloadButtonClass =
  "border-brand-accent/40 bg-pink text-on-pink hover:bg-pink-hover hover:border-brand-accent hover:shadow-[0_10px_24px_-10px_var(--glow)] motion-safe:hover:-translate-y-0.5 focus-visible:border-brand-accent focus-visible:ring-brand-accent/50"

function WindowsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M3 5.1 10.4 4v7.2H3V5.1Zm0 13.8 7.4 1.1v-7.1H3v6Zm8.3 1.2L21 21.5v-8.6h-9.7v7.2Zm0-16.2v7.3H21V2.5l-9.7 1.4Z" />
    </svg>
  )
}

export function DownloadButton({
  className,
  size = "lg",
}: {
  className?: string
  size?: "lg" | "xl"
}) {
  return (
    <Link
      href="/#descargar"
      prefetch={false}
      // data-cta: la mascota (components/mascot.tsx) reacciona con "love" al hover/foco.
      data-cta="download"
      className={cn(
        buttonVariants({ size: "lg" }),
        downloadButtonClass,
        size === "xl" && "h-12 gap-2 px-6 text-base [&_svg]:size-5",
        className
      )}
    >
      <WindowsIcon />
      Descargar para Windows
    </Link>
  )
}
