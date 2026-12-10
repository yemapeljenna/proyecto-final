import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type Decor = "stars" | "hearts" | "none"

const STAR =
  "M12 2c.6 6.4 3.6 9.4 10 10-6.4.6-9.4 3.6-10 10-.6-6.4-3.6-9.4-10-10 6.4-.6 9.4-3.6 10-10Z"
const HEART =
  "M12 21.4 10.6 20C5.4 15.4 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.8-3.4 6.9-8.6 11.5L12 21.4Z"

/** Dos detallitos que titilan junto a la palabra (quietos con reduced-motion). */
function Sparkles({ decor }: { decor: Exclude<Decor, "none"> }) {
  const d = decor === "hearts" ? HEART : STAR
  return (
    <>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className="twinkle pointer-events-none absolute -top-5 -right-4 size-4 rotate-12 text-brand-accent"
      >
        <path d={d} fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className="twinkle pointer-events-none absolute -top-1 -right-6 size-2.5 -rotate-12 text-pink [--twinkle-delay:-1.2s]"
      >
        <path d={d} fill="currentColor" />
      </svg>
    </>
  )
}

/**
 * Subrayado rosa a mano alzada con detallitos.
 * `draw="view"`: se dibuja al entrar en pantalla (h2). `draw="load"`: al cargar (hero).
 */
export function Scribble({
  children,
  draw = "view",
  decor = "stars",
  className,
}: {
  children: ReactNode
  draw?: "view" | "load"
  decor?: Decor
  className?: string
}) {
  return (
    <span
      className={cn(
        "relative inline-block whitespace-nowrap",
        draw === "view" && "scribble",
        className
      )}
    >
      {children}
      <svg
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className={cn(
          "pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible text-brand-accent",
          draw === "load" && "hero-underline"
        )}
      >
        <path
          d="M3 8C40 3 80 11 120 6s62-3 77 1"
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={4}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {decor !== "none" && <Sparkles decor={decor} />}
    </span>
  )
}

/** Devuelve el título con `highlight` envuelto en <Scribble>. */
export function withScribble(
  title: string,
  highlight?: string,
  decor: Decor = "stars"
) {
  const i = highlight ? title.indexOf(highlight) : -1
  if (!highlight || i === -1) return title
  return (
    <>
      {title.slice(0, i)}
      <Scribble decor={decor}>{highlight}</Scribble>
      {title.slice(i + highlight.length)}
    </>
  )
}
