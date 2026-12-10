import { withScribble } from "@/components/scribble"
import { cn } from "@/lib/utils"

export function SectionHeader({
  id,
  title,
  highlight,
  decor,
  intro,
  align = "center",
  className,
}: {
  id: string
  title: string
  /** Palabra del título que lleva el subrayado rosa. */
  highlight?: string
  /** Detallitos junto a la palabra subrayada. */
  decor?: "stars" | "hearts"
  intro?: string
  align?: "center" | "left"
  className?: string
}) {
  return (
    <div
      className={cn(
        "reveal max-w-2xl space-y-4",
        align === "center" ? "mx-auto text-center" : "text-center md:text-left",
        className
      )}
    >
      <h2
        id={id}
        className="font-heading text-3xl leading-tight font-bold text-balance text-ink md:text-4xl"
      >
        {withScribble(title, highlight, decor)}
      </h2>
      {intro && (
        <p className="text-lg leading-relaxed text-pretty text-ink-muted">
          {intro}
        </p>
      )}
    </div>
  )
}
