import type { ReactNode } from "react"

import { SectionHeader } from "@/components/section-header"
import { card, cardHover, container } from "@/lib/styles"
import { cn } from "@/lib/utils"

/* Mini ilustraciones (decorativas, aria-hidden en el contenedor). */

function SessionSetup() {
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <div className="flex items-center gap-1 rounded-lg border border-silver bg-surface px-3 py-2 text-sm text-ink shadow-sm">
        <span className="truncate">Hacer ejercicios de JS</span>
        <span className="caret h-4 w-px shrink-0 bg-ink" />
      </div>
      <span className="self-start rounded-full bg-pink px-3 py-1 font-heading text-sm font-semibold text-on-pink tabular-nums">
        25:00
      </span>
    </div>
  )
}

function PeekingWindow() {
  return (
    <div className="relative h-full overflow-hidden rounded-lg border border-silver bg-surface">
      <div className="flex gap-1 border-b border-line px-2 py-1.5">
        <span className="size-1.5 rounded-full bg-silver" />
        <span className="size-1.5 rounded-full bg-silver" />
        <span className="size-1.5 rounded-full bg-silver" />
      </div>
      <div className="space-y-2 p-3">
        <div className="h-1.5 w-3/4 rounded-full bg-silver/50" />
        <div className="h-1.5 w-1/2 rounded-full bg-silver/50" />
        <div className="h-1.5 w-2/3 rounded-full bg-silver/50" />
      </div>
      {/* Aviso de la mascota cuando te distraes */}
      <div className="hero-float absolute right-3 bottom-3">
        <span className="relative block rounded-xl rounded-br-sm border border-brand-accent/40 bg-pink px-2.5 py-1 font-heading text-sm font-bold text-on-pink shadow-[0_6px_16px_-8px_var(--glow)]">
          ¡Eh!
        </span>
      </div>
    </div>
  )
}

function StatBars() {
  return (
    <div className="flex h-full items-end justify-center gap-4 border-b-2 border-silver/60 px-4">
      <span className="grow-on-view h-[45%] w-8 rounded-t-lg bg-silver" />
      <span className="grow-on-view h-[70%] w-8 rounded-t-lg bg-pink [--grow-from:40%] [--grow-to:45%]" />
      <span className="grow-on-view h-[95%] w-8 rounded-t-lg bg-brand-accent [--grow-from:50%] [--grow-to:50%]" />
    </div>
  )
}

/**
 * Conector discontinuo del número de esta tarjeta al de la siguiente
 * (solo desktop). Empieza en el borde del círculo (56px + 24px + 4px) y acaba
 * en el borde izquierdo del círculo siguiente (ancho + gap + 32px - 4px).
 * Baja 40px hacia la tarjeta 2 (escalón) y sube 40px hacia la 3.
 */
function StepConnector({ down }: { down: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "steps-link pointer-events-none absolute left-[84px] hidden h-11 w-[calc(100%+var(--gap)-56px)] overflow-hidden md:block",
        down ? "top-[54px]" : "top-[12px]"
      )}
    >
      <div className="steps-link-inner size-full">
        <svg
          viewBox="0 0 100 44"
          preserveAspectRatio="none"
          focusable="false"
          className="size-full overflow-visible text-brand-accent"
        >
          <path
            d={down ? "M0 2 C55 2 45 42 100 42" : "M0 42 C55 42 45 2 100 2"}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray="1 9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  )
}

const steps: {
  title: string
  text: string
  art: ReactNode
  className: string
}[] = [
  {
    title: "Prepara tu sesión",
    text: "Escribe la tarea, elige el tiempo y qué webs necesitas.",
    art: <SessionSetup />,
    className: "z-30 [--reveal-delay:0%] motion-safe:hover:rotate-1",
  },
  {
    title: "Estudia con tu mascota",
    text: "Se queda tranquila en una esquina y te pilla si te distraes.",
    art: <PeekingWindow />,
    // Escalón: un poco más baja en desktop.
    className: "z-20 [--reveal-delay:10%] md:mt-10 motion-safe:hover:-rotate-1",
  },
  {
    title: "Mira cómo te ha ido",
    text: "Tiempo en tu tarea, distracciones y si la mascota te ha ayudado.",
    art: <StatBars />,
    className: "z-10 [--reveal-delay:20%] motion-safe:hover:rotate-1",
  },
]

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="bg-dots relative isolate scroll-mt-16 pt-16 pb-16 md:pt-8 md:pb-24"
    >
      <div className={container}>
        <SectionHeader
          id="como-funciona-title"
          title="Cómo funciona"
          highlight="funciona"
          intro="Tres pasos, sin complicaciones."
        />

        <div className="steps relative mt-14">
          <ol className="relative grid gap-(--gap) [--gap:1.5rem] md:grid-cols-3 lg:[--gap:2rem]">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className={cn(
                  "reveal relative p-8",
                  card,
                  cardHover,
                  step.className
                )}
              >
                {i < steps.length - 1 && <StepConnector down={i === 0} />}
                <span
                  aria-hidden="true"
                  className="relative flex size-12 items-center justify-center rounded-full bg-pink font-heading text-xl font-bold text-on-pink ring-4 ring-surface"
                >
                  {i + 1}
                </span>
                <div
                  aria-hidden="true"
                  className="mt-6 h-32 rounded-2xl border border-line bg-pink-soft/50 p-4"
                >
                  {step.art}
                </div>
                <h3 className="mt-6 font-heading text-xl font-semibold text-ink">
                  <span className="sr-only">Paso {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
