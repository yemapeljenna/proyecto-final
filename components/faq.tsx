import { Mascot } from "@/components/mascot"
import { SectionHeader } from "@/components/section-header"
import { container, focusRing } from "@/lib/styles"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "¿Lee lo que escribo?",
    a: "No. Solo mira el nombre del programa y el título de la ventana.",
  },
  { q: "¿Me bloquea el ordenador?", a: "No, nunca." },
  {
    q: "¿Y si necesito YouTube para clase?",
    a: "Pulsa «Lo necesito para trabajar» y no te molestará.",
  },
  { q: "¿Funciona en Mac?", a: "De momento solo en Windows." },
  {
    q: "¿Puedo apagar la mascota?",
    a: "Sí: puedes pausarla, silenciarla, ocultarla o usar el modo neutral.",
  },
]

/** Bolita blanca con "+" que pasa a "−" al abrir (la barra vertical se pliega). */
function PlusMinus() {
  return (
    <span
      aria-hidden="true"
      className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#2B2B2B] shadow-[0_6px_16px_-6px_var(--shadow-ink),0_0_0_1px_#C0C0C866] transition-shadow group-hover:shadow-[0_8px_20px_-6px_var(--glow),0_0_0_1px_#C0C0C899] dark:text-[#1A1418]"
    >
      <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
      <span className="absolute h-3.5 w-0.5 rounded-full bg-current transition-[rotate,scale] duration-300 group-open:scale-y-0 group-open:rotate-90" />
    </span>
  )
}

const blobPath =
  "M402 247c-6 92-92 170-185 162S38 327 41 230 108 40 210 40s198 115 192 207Z"

export function Faq() {
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-title"
      // overflow-clip (no hidden) para que el sticky de la izquierda siga funcionando.
      className="bg-dots relative isolate scroll-mt-16 overflow-clip py-16 md:py-24"
    >
      {/* Blobs detrás del cristal: le dan algo que desenfocar. */}
      <svg
        viewBox="0 0 450 450"
        aria-hidden="true"
        focusable="false"
        className="hero-drift pointer-events-none absolute top-10 right-[8%] -z-10 h-auto w-[24rem] text-pink/45 [--drift-duration:25s] [--drift-x:-2.5rem] [--drift-y:2rem] dark:text-[#F2A7C6]/15"
      >
        <path d={blobPath} fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 450 450"
        aria-hidden="true"
        focusable="false"
        className="hero-drift pointer-events-none absolute right-[30%] bottom-0 -z-10 h-auto w-[18rem] text-[#C9B6E4]/40 [--drift-duration:29s] [--drift-x:2rem] [--drift-y:-1.5rem] dark:text-[#C2668F]/15"
      >
        <path d={blobPath} fill="currentColor" />
      </svg>

      <div
        className={cn(
          container,
          "grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16"
        )}
      >
        {/* Sticky solo con dos columnas (md+): header h-16 + 2rem de margen.
            self-start para que la columna mida su contenido y pueda desplazarse
            dentro de la fila del grid. Ningún ancestro usa overflow-hidden. */}
        <div className="flex flex-col items-center md:sticky md:top-24 md:items-start md:self-start">
          <SectionHeader
            id="preguntas-title"
            title="Preguntas frecuentes"
            highlight="frecuentes"
            intro="Lo que más nos preguntan."
            align="left"
          />
          {/* BoopFace (cliente). Solo md+, igual que el sticky de esta columna. */}
          <Mascot
            greet
            faqReactions
            ctaLove
            sleepAfterMs={30000}
            className="reveal mt-8 hidden size-32 [--reveal-delay:15%] md:block"
          />
        </div>

        <div className="reveal space-y-1 rounded-[1.75rem] border border-white/70 bg-surface/70 p-2 shadow-[0_40px_90px_-40px_var(--shadow-ink),0_0_0_1px_#C0C0C833] backdrop-blur-xl backdrop-saturate-150 dark:border-white/10">
          {faqs.map(({ q, a }) => (
            <details
              key={q}
              // Borde de 2px siempre (transparente cerrado) para que abrir no
              // cambie el tamaño; el degradado giratorio lo pinta .faq-item[open].
              className="faq-item group rounded-2xl border-2 border-transparent open:my-2"
            >
              <summary
                className={cn(
                  "flex cursor-pointer list-none items-center justify-between gap-4 rounded-[0.875rem] px-5 py-4 font-heading text-lg font-semibold text-ink transition-colors hover:bg-pink-soft/70 md:px-6 [&::-webkit-details-marker]:hidden",
                  focusRing,
                  "focus-visible:ring-offset-0 focus-visible:ring-inset"
                )}
              >
                {q}
                <PlusMinus />
              </summary>
              <p className="px-5 pt-1 pb-5 leading-relaxed text-ink-muted md:px-6">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
