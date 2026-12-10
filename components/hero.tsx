import { DownloadButton } from "@/components/download-button"
import { Mascot } from "@/components/mascot"
import { Scribble } from "@/components/scribble"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Cada blob: el wrapper hace parallax y el SVG interior la deriva continua,
// así las dos animaciones de transform no se pisan.
const blobs = [
  {
    // Arriba a la izquierda, el más grande.
    wrapper: "-top-24 -left-32 w-[28rem] [--parallax-shift:6rem]",
    svg: "text-pink-soft dark:text-[#F2A7C6]/10 [--drift-duration:26s] [--drift-x:2.5rem] [--drift-y:1.5rem]",
    path: "M421 290c-20 86-110 151-205 147S36 361 25 271 76 92 164 59s183-14 232 50 45 95 25 181Z",
  },
  {
    // Abajo a la derecha, tras la mascota.
    wrapper: "-right-24 bottom-0 w-[26rem] [--parallax-shift:-4rem]",
    svg: "text-pink/35 dark:text-[#E8A0BF]/15 [--drift-duration:22s] [--drift-x:-2rem] [--drift-y:-2rem]",
    path: "M402 247c-6 92-92 170-185 162S38 327 41 230 108 40 210 40s198 115 192 207Z",
  },
  {
    // Pequeño, plata, centrado arriba.
    wrapper: "top-1/3 left-1/2 w-40 [--parallax-shift:9rem]",
    svg: "text-silver/30 dark:text-silver/20 [--drift-duration:30s] [--drift-x:3rem] [--drift-y:-1rem]",
    path: "M380 230c0 90-70 170-170 170S30 330 50 230 120 40 220 50s160 90 160 180Z",
  },
]

const secondaryButtonClass =
  "h-12 border-silver bg-surface/70 px-6 text-base text-ink hover:border-brand-accent hover:bg-pink-soft hover:text-ink hover:shadow-[0_10px_24px_-10px_var(--glow)] motion-safe:hover:-translate-y-0.5 focus-visible:border-brand-accent focus-visible:ring-brand-accent/50 dark:bg-surface/70 dark:hover:bg-pink-soft"

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      // pt-16 deja sitio a la navbar fija; el degradado sigue por debajo de su blur.
      className="relative isolate overflow-hidden bg-linear-to-b from-pink-soft/60 via-pink-soft/25 to-background pt-16 dark:from-[#3B2232] dark:via-[#241A20] dark:to-background"
    >
      {blobs.map((blob, i) => (
        <div
          key={i}
          aria-hidden="true"
          className={cn(
            "hero-parallax pointer-events-none absolute -z-10",
            blob.wrapper
          )}
        >
          <svg
            viewBox="0 0 450 450"
            focusable="false"
            className={cn("hero-drift h-auto w-full", blob.svg)}
          >
            <path d={blob.path} fill="currentColor" />
          </svg>
        </div>
      ))}

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.15fr_1fr] md:px-10 md:py-24 lg:gap-20">
        {/* Texto */}
        <div className="text-center md:text-left">
          <div className="space-y-6">
            <h1
              id="hero-title"
              className="hero-enter font-heading text-4xl leading-tight font-bold text-balance text-ink [--enter-delay:100ms] md:text-5xl lg:text-6xl"
            >
              Tu mascota <Scribble draw="load">te pilla</Scribble> cuando te
              distraes
            </h1>
            <p className="hero-enter mx-auto max-w-xl text-lg leading-relaxed text-pretty text-ink-muted [--enter-delay:250ms] md:mx-0">
              Una app para Windows que te acompaña mientras estudias y te
              devuelve a tu tarea con humor, sin bloquearte el ordenador.
            </p>
          </div>
          <div className="hero-enter mt-8 flex flex-col gap-3 [--enter-delay:400ms] sm:flex-row sm:justify-center md:justify-start">
            <DownloadButton size="xl" />
            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<a href="#como-funciona" />}
              className={secondaryButtonClass}
            >
              Ver cómo funciona
            </Button>
          </div>
        </div>

        {/* Mascota + bocadillo + tarjeta. El padding da aire a los elementos
            flotantes sin que invadan la columna de texto. */}
        <div className="hero-enter order-first flex justify-center [--enter-delay:0ms] md:order-last md:[--enter-delay:500ms]">
          <div
            role="img"
            aria-label="Ilustración: la mascota pregunta «¿Esto es estudiar?» junto a la barra de la app, con la tarea «Hacer ejercicios de JS» y 24:59 restantes."
            className="relative px-10 pt-14 pb-12 sm:px-14 sm:pt-16 sm:pb-14"
          >
            {/* Mascota protagonista: hueco de tamaño fijo por breakpoint (sin CLS).
                Saluda al cargar, sigue el ratón y duerme si no haces nada. */}
            <div className="hero-float relative">
              <span
                aria-hidden="true"
                className="absolute inset-[10%] -z-10 rounded-full bg-pink/45 blur-3xl dark:bg-[#F2A7C6]/25"
              />
              <Mascot
                id="mascota-hero"
                greet
                ctaLove
                sleepAfterMs={30000}
                className="size-64 sm:size-80 lg:size-96"
              />
            </div>

            {/* Bocadillo */}
            <div className="hero-bubble absolute top-0 right-0 origin-bottom-left sm:top-2">
              <div className="relative rounded-2xl border border-silver bg-surface px-4 py-2 font-heading text-sm font-semibold whitespace-nowrap text-ink shadow-[0_10px_30px_-12px_var(--shadow-ink)]">
                ¿Esto es estudiar?
                <span className="absolute -bottom-[7px] left-6 size-3 rotate-45 border-r border-b border-silver bg-surface" />
              </div>
            </div>

            {/* Tarjeta que imita la barra de la app */}
            <div className="hero-float absolute bottom-0 left-0 [--float-delay:-1.3s]">
              <div className="flex w-52 items-center gap-3 rounded-xl border border-silver bg-surface px-3 py-2.5 text-left shadow-[0_12px_30px_-12px_var(--shadow-ink)]">
                <span className="size-2.5 shrink-0 rounded-full bg-brand-accent" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">
                    Hacer ejercicios de JS
                  </span>
                  <span className="block text-xs text-ink-muted tabular-nums">
                    Quedan 24:59
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
