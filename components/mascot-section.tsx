import {
  CircleDashedIcon,
  EyeOffIcon,
  PauseIcon,
  VolumeXIcon,
} from "lucide-react"

import { Mascot } from "@/components/mascot"
import { SectionHeader } from "@/components/section-header"
import { card, cardHover, container } from "@/lib/styles"
import { cn } from "@/lib/utils"

// Cada mascota mantiene su pose en reposo y reacciona al pasar el ratón.
const states = [
  {
    name: "Tranquila",
    text: "Lee mientras estudias.",
    pose: "sleepy",
    hoverAction: "affirm",
  },
  {
    name: "Te pilla",
    text: "Te mira y saca un cartel.",
    pose: "surprise",
    hoverAction: "surprise",
  },
  {
    name: "Celebra",
    text: "Cuando vuelves a tu tarea.",
    pose: "happy",
    hoverAction: "success",
  },
] as const

const controls = [
  { label: "Pausar", Icon: PauseIcon },
  { label: "Silenciar", Icon: VolumeXIcon },
  { label: "Ocultar", Icon: EyeOffIcon },
  { label: "Modo neutral", Icon: CircleDashedIcon },
]

const delays = [
  "[--reveal-delay:0%] motion-safe:hover:rotate-1",
  "[--reveal-delay:10%] motion-safe:hover:-rotate-1",
  "[--reveal-delay:20%] motion-safe:hover:rotate-1",
]

export function MascotSection() {
  return (
    <section
      id="mascota"
      aria-labelledby="mascota-title"
      className="relative isolate scroll-mt-16 overflow-hidden bg-pink-soft/40 py-16 md:py-24"
    >
      {/* Blobs de fondo con deriva lenta, como en el hero */}
      <svg
        viewBox="0 0 450 450"
        aria-hidden="true"
        focusable="false"
        className="hero-drift pointer-events-none absolute -top-20 -right-28 -z-10 h-auto w-[26rem] text-pink/30 [--drift-duration:28s] [--drift-x:-2rem] [--drift-y:1.5rem] dark:text-[#F2A7C6]/10"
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
        className="hero-drift pointer-events-none absolute -bottom-24 -left-24 -z-10 h-auto w-[22rem] text-silver/25 [--drift-duration:23s] [--drift-x:2rem] [--drift-y:-1rem] dark:text-silver/15"
      >
        <path
          d="M421 290c-20 86-110 151-205 147S36 361 25 271 76 92 164 59s183-14 232 50 45 95 25 181Z"
          fill="currentColor"
        />
      </svg>

      <div className={container}>
        <SectionHeader
          id="mascota-title"
          title="Así es tu mascota"
          highlight="mascota"
          decor="hearts"
          intro="Cambia de humor según lo que haces."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-3 lg:gap-8">
          {states.map(({ name, text, pose, hoverAction }, i) => (
            <li
              key={name}
              className={cn(
                "reveal flex flex-col items-center px-8 pt-6 pb-8 text-center",
                card,
                cardHover,
                delays[i]
              )}
            >
              {/* Alto fijo: las expresiones no mueven el layout. */}
              <div className="flex h-40 items-center justify-center">
                <Mascot
                  pose={pose}
                  hoverAction={hoverAction}
                  hoverClosest="li"
                  className="size-36"
                />
              </div>
              <h3 className="mt-4 font-heading text-xl font-semibold text-ink">
                {name}
              </h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{text}</p>
            </li>
          ))}
        </ul>

        <div className="reveal mt-14 flex flex-col items-center gap-5 text-center">
          {/* Barrita flotante tipo panel de la app */}
          <div className="hero-float [--float-delay:-0.6s]">
            <div className="flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-silver bg-surface p-1.5 shadow-[0_18px_40px_-20px_var(--shadow-ink)]">
              <span
                aria-hidden="true"
                className="mx-2 hidden size-2.5 rounded-full bg-brand-accent sm:block"
              />
              <ul
                className="flex flex-wrap justify-center gap-1"
                aria-label="Controles de la mascota"
              >
                {controls.map(({ label, Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 rounded-xl bg-pink-soft/60 px-3 py-2 text-sm font-medium text-ink"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-4 text-ink-muted"
                    />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-lg text-ink">
            <strong className="font-semibold">Tú mandas:</strong> nunca te
            bloquea el ordenador.
          </p>
        </div>
      </div>
    </section>
  )
}
