import { DownloadButton } from "@/components/download-button"
import { Mascot } from "@/components/mascot"
import { withScribble } from "@/components/scribble"
import { container, mascotHand } from "@/lib/styles"
import { cn } from "@/lib/utils"

// id="descargar": destino de todos los botones "Descargar para Windows"
// hasta que exista el enlace real al instalador.
export function FinalCta() {
  return (
    <section
      id="descargar"
      aria-labelledby="descargar-title"
      className="bg-dots relative isolate scroll-mt-16 pt-20 pb-16 md:pb-24"
    >
      <div className={container}>
        <div className="reveal relative">
          {/* Mascota BoopFace asomándose por detrás de la tarjeta, con las "manitas" delante */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 z-0 -translate-x-1/2 -translate-y-[62%]"
          >
            <div className="peek">
              <Mascot ctaLove className="size-28" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 gap-12"
          >
            <span className={cn("size-5", mascotHand)} />
            <span className={cn("size-5", mascotHand)} />
          </div>

          <div
            className={cn(
              "relative isolate z-10 overflow-hidden rounded-[2rem] border border-silver/70 px-6 py-16 text-center md:px-10 md:py-20",
              "bg-linear-to-br from-pink-soft via-surface to-pink-soft dark:from-[#3B2232] dark:via-surface dark:to-[#3B2232]"
            )}
          >
            <svg
              viewBox="0 0 450 450"
              aria-hidden="true"
              focusable="false"
              className="hero-drift pointer-events-none absolute -top-24 -right-20 -z-10 h-auto w-80 text-pink/35 [--drift-duration:22s] [--drift-x:-2rem] [--drift-y:2rem] dark:text-[#F2A7C6]/10"
            >
              <path
                d="M402 247c-6 92-92 170-185 162S38 327 41 230 108 40 210 40s198 115 192 207Z"
                fill="currentColor"
              />
            </svg>
            <svg
              viewBox="0 0 450 450"
              aria-hidden="true"
              focusable="false"
              className="hero-drift pointer-events-none absolute -bottom-28 -left-20 -z-10 h-auto w-72 text-silver/30 [--drift-duration:27s] [--drift-x:2.5rem] [--drift-y:-1.5rem] dark:text-silver/15"
            >
              <path
                d="M421 290c-20 86-110 151-205 147S36 361 25 271 76 92 164 59s183-14 232 50 45 95 25 181Z"
                fill="currentColor"
              />
            </svg>

            <h2
              id="descargar-title"
              className="font-heading text-3xl leading-tight font-bold text-balance text-ink md:text-5xl"
            >
              {withScribble(
                "¿Lista para concentrarte?",
                "concentrarte",
                "hearts"
              )}
            </h2>
            <div className="mt-8 flex flex-col items-center gap-4">
              <span className="relative inline-flex">
                <span
                  aria-hidden="true"
                  className="glow-pulse absolute -inset-1 -z-10 rounded-2xl bg-pink blur-md dark:bg-[#F2A7C6]/70"
                />
                <DownloadButton size="xl" />
              </span>
              <p className="text-sm text-ink-muted">
                La app es para ordenador con Windows
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
