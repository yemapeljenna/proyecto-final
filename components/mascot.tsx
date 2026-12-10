"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import type {
  BoopFace,
  BoopFaceAction,
  BoopFaceMotion,
  BoopFaceSkin,
  BoopFaceWakeOn,
} from "boopface"

import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------
   Tipado JSX de <boop-face>.
   OJO: React 19 asigna las props como *propiedades* si el elemento ya
   está definido y tiene esa clave (`view` es solo getter → excepción que
   desmonta la página). Por eso en este componente solo se pasan `ref` y
   `className`, y la configuración va con setAttribute (ver useLayoutEffect).
   ------------------------------------------------------------------ */
type BoopFaceAttributes = React.DetailedHTMLProps<
  React.HTMLAttributes<BoopFace>,
  BoopFace
> & {
  size?: string
  view?: "2d" | "3d"
  skin?: BoopFaceSkin
  color?: string
  "eye-color"?: string
  "eye-style"?: "sharp"
  "auto-sleep"?: string
  "wake-on"?: BoopFaceWakeOn
  motion?: BoopFaceMotion
  "idle-gaze"?: "true" | "false"
  petting?: "true" | "false"
  "press-squeeze"?: "true" | "false"
  antenna?: "true" | "false"
  "antenna-drag"?: "true" | "false"
}

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "boop-face": BoopFaceAttributes
    }
  }
}

const SKIN: BoopFaceSkin = "203"
const LOVE_COOLDOWN_MS = 2500
const THINK_MS = 1800
/** Se monta un poco antes de entrar en pantalla y se desmonta al alejarse. */
const PRELOAD_MARGIN = "200px"

/**
 * Cuándo cargar BoopFace (~115 KB y ~1 s de CPU en un móvil lento): con la
 * primera interacción (ratón, toque, rueda, scroll o teclado) o, si no hay
 * ninguna, a los LOAD_FALLBACK_MS de terminar la carga. Así su inicialización
 * no bloquea el hilo principal mientras la página se está mostrando.
 * Mientras tanto se ve el marcador rosa del hueco (mismo tamaño: sin CLS).
 */
const LOAD_FALLBACK_MS = 6000
const INTERACTION_EVENTS = [
  "pointermove",
  "pointerdown",
  "touchstart",
  "wheel",
  "scroll",
  "keydown",
] as const

function whenReadyToLoad() {
  return new Promise<void>((resolve) => {
    let started = false
    let fallback = 0
    const start = () => {
      if (started) return
      started = true
      clearTimeout(fallback)
      for (const type of INTERACTION_EVENTS)
        window.removeEventListener(type, start)
      // Safari no tiene requestIdleCallback: allí basta un pequeño retraso.
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => resolve(), { timeout: 1000 })
      } else {
        setTimeout(resolve, 50)
      }
    }
    for (const type of INTERACTION_EVENTS) {
      window.addEventListener(type, start, { passive: true })
    }
    const armFallback = () => {
      fallback = window.setTimeout(start, LOAD_FALLBACK_MS)
    }
    if (document.readyState === "complete") armFallback()
    else window.addEventListener("load", armFallback, { once: true })
  })
}

// Un solo import para todas las instancias (build Full: skins y 3D incluidos).
let boopFaceReady: Promise<unknown> | undefined
function loadBoopFace() {
  boopFaceReady ??= whenReadyToLoad()
    .then(() => import("boopface"))
    .then(() => customElements.whenDefined("boop-face"))
  return boopFaceReady
}

type Step = BoopFaceAction | [BoopFaceAction, number]

/**
 * Poses que BoopFace puede mantener fijas. `play()` siempre termina volviendo
 * a `idle`; `setState()` fija una pose hasta la siguiente acción. Es un método
 * del elemento que no está en sus tipos (boopface@0.9.2, versión fijada).
 */
export type MascotPose = "sleepy" | "surprise" | "happy"
type PoseCapable = {
  setState(name: string, opts?: { duration?: number }): void
}
/** Tras volver a idle, espera un poco antes de recuperar la pose (evita tirones). */
const POSE_RESTORE_MS = 350

export type MascotProps = {
  /** Clases del hueco. Debe fijar el tamaño (p. ej. `size-32`): la mascota lo llena. */
  className?: string
  id?: string
  /** Saluda (`wink`) al aparecer. */
  greet?: boolean
  /**
   * Pose que mantiene en reposo (se recupera tras cualquier acción o
   * interacción: arrastrar, apretar, antena…).
   */
  pose?: MascotPose
  /** Acción al pasar el ratón por `hoverClosest`; luego vuelve a su `pose`. */
  hoverAction?: BoopFaceAction
  /** Selector del ancestro cuyo hover dispara `hoverAction` (por defecto, el hueco). */
  hoverClosest?: string
  /** `love` al pasar por un botón de descarga (`[data-cta="download"]`). */
  ctaLove?: boolean
  /** `think` → `affirm` al abrir una pregunta del FAQ. */
  faqReactions?: boolean
  /** Duerme tras este tiempo sin actividad (el scroll cuenta como actividad). */
  sleepAfterMs?: number
}

/**
 * Mascota BoopFace (3D, skin 203). Mirada, aplastar y antena: activos por defecto.
 * `motion="auto"`: BoopFace sigue prefers-reduced-motion (cabeza quieta).
 *
 * Carga diferida: el <boop-face> solo está montado mientras el hueco está en
 * pantalla (con un margen), y se desmonta al salir. Al importarse, BoopFace
 * actualiza TODOS los <boop-face> del DOM, así que montarlos solo cuando se ven
 * es lo que evita que las de fuera de pantalla sigan animando.
 * Un hueco oculto (display:none) nunca la monta. El paquete se descarga una vez.
 */
export function Mascot({
  className,
  id,
  greet = false,
  pose,
  hoverAction,
  hoverClosest,
  ctaLove = false,
  faqReactions = false,
  sleepAfterMs = 0,
}: MascotProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const faceRef = useRef<BoopFace>(null)
  const [visible, setVisible] = useState(false)
  // 0 = hueco oculto (display:none) o aún sin medir.
  const [size, setSize] = useState(0)
  const [ready, setReady] = useState(false)
  const active = visible && size > 0
  // El saludo solo la primera vez, no cada vez que vuelve a montarse.
  const greetedRef = useRef(false)

  // 1) Montar solo mientras el hueco está en pantalla (± margen) y tiene tamaño.
  //    Al salir se desmonta: deja de animar y libera memoria; al volver se monta otra vez.
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const io = new IntersectionObserver(
      (entries) => setVisible(entries[entries.length - 1].isIntersecting),
      { rootMargin: PRELOAD_MARGIN }
    )
    const ro = new ResizeObserver(() => setSize(Math.round(wrap.clientWidth)))
    io.observe(wrap)
    ro.observe(wrap)
    return () => {
      io.disconnect()
      ro.disconnect()
    }
  }, [])

  // Configuración como atributos, antes de pintar. BoopFace vigila estos
  // atributos, así que vale igual antes o después de que el elemento se defina.
  useLayoutEffect(() => {
    const face = faceRef.current
    if (!active || !face) return
    const attrs: Record<string, string> = {
      size: String(size),
      view: "3d",
      skin: SKIN,
      motion: "auto",
      "auto-sleep": String(sleepAfterMs),
      "wake-on": "activity",
    }
    for (const [name, value] of Object.entries(attrs)) {
      if (face.getAttribute(name) !== value) face.setAttribute(name, value)
    }
  }, [active, size, sleepAfterMs])

  // 2) Con el <boop-face> montado: cargar el paquete y conectar las reacciones.
  useEffect(() => {
    if (!active) return
    let cancelled = false
    const cleanups: (() => void)[] = []

    void loadBoopFace().then(() => {
      const face = faceRef.current
      const wrap = wrapRef.current
      if (cancelled || !face || !wrap) return
      setReady(true)

      // Cada reacción nueva invalida la secuencia anterior (p. ej. think → affirm).
      // [acción, ms]: duración máxima; al pasar, empieza el paso siguiente.
      let seq = 0
      const play = async (...steps: Step[]) => {
        const mine = ++seq
        face.noteActivity() // despierta si estaba dormida
        for (const step of steps) {
          if (mine !== seq) return
          const [action, maxMs] = Array.isArray(step) ? step : [step, 0]
          try {
            const done = Promise.resolve(face.play(action))
            await (maxMs
              ? Promise.race([done, new Promise((r) => setTimeout(r, maxMs))])
              : done)
          } catch {
            return
          }
        }
      }
      cleanups.push(() => seq++)

      if (greet && !greetedRef.current) {
        greetedRef.current = true
        void play("wink")
      }

      // Pose fija: se aplica al montar y se recupera cada vez que BoopFace
      // vuelve a `idle` (al acabar una acción o una interacción).
      if (pose) {
        const hold = (duration = 320) =>
          (face as unknown as PoseCapable).setState(pose, { duration })
        let restore = 0
        const onFaceState = (event: Event) => {
          const state = (event as CustomEvent<{ state: string }>).detail?.state
          if (state !== "idle") return
          clearTimeout(restore)
          restore = window.setTimeout(() => hold(), POSE_RESTORE_MS)
        }
        face.addEventListener("face-state", onFaceState)
        if (!greet) hold(0)
        cleanups.push(() => {
          clearTimeout(restore)
          face.removeEventListener("face-state", onFaceState)
        })
      }

      if (hoverAction) {
        const hoverTarget = (hoverClosest && wrap.closest(hoverClosest)) || wrap
        const onEnter = () => void play(hoverAction)
        hoverTarget.addEventListener("pointerenter", onEnter)
        cleanups.push(() =>
          hoverTarget.removeEventListener("pointerenter", onEnter)
        )
      }

      // Hover o foco de teclado en cualquier botón de descarga → amor.
      if (ctaLove) {
        let lastLove = 0
        const onCta = (event: Event) => {
          const target = event.target as Element | null
          if (!target?.closest?.('[data-cta="download"]')) return
          const now = performance.now()
          if (now - lastLove < LOVE_COOLDOWN_MS) return
          lastLove = now
          void play("love")
        }
        document.addEventListener("pointerover", onCta)
        document.addEventListener("focusin", onCta)
        cleanups.push(() => {
          document.removeEventListener("pointerover", onCta)
          document.removeEventListener("focusin", onCta)
        })
      }

      // <details> no propaga "toggle": se escucha en fase de captura.
      if (faqReactions) {
        const onToggle = (event: Event) => {
          const details = event.target
          if (
            details instanceof HTMLDetailsElement &&
            details.open &&
            details.closest("#preguntas")
          ) {
            // `think` dura ~5 s por sí sola: la cortamos para asentir pronto.
            void play(["think", THINK_MS], "affirm")
          }
        }
        document.addEventListener("toggle", onToggle, true)
        cleanups.push(() =>
          document.removeEventListener("toggle", onToggle, true)
        )
      }

      // BoopFace ya cuenta puntero y teclado como actividad; el scroll no.
      if (sleepAfterMs) {
        let frame = 0
        const onScroll = () => {
          if (frame) return
          frame = requestAnimationFrame(() => {
            frame = 0
            face.noteActivity()
          })
        }
        window.addEventListener("scroll", onScroll, { passive: true })
        cleanups.push(() => {
          cancelAnimationFrame(frame)
          window.removeEventListener("scroll", onScroll)
        })
      }
    })

    return () => {
      cancelled = true
      cleanups.forEach((fn) => fn())
      setReady(false)
    }
  }, [
    active,
    greet,
    pose,
    hoverAction,
    hoverClosest,
    ctaLove,
    faqReactions,
    sleepAfterMs,
  ])

  return (
    // Hueco de tamaño fijo (lo da className) desde el primer render: sin CLS.
    // Decorativa: oculta a lectores de pantalla (su SVG trae "Robot avatar").
    <div
      ref={wrapRef}
      id={id}
      aria-hidden="true"
      className={cn("relative shrink-0", className)}
    >
      {/* Marcador suave mientras carga; se desvanece al aparecer la mascota. */}
      <span
        className={cn(
          "absolute inset-[12%] rounded-[38%] bg-pink-soft transition-opacity duration-500",
          ready && "opacity-0"
        )}
      />
      {active && (
        <boop-face
          ref={faceRef}
          className={cn(
            "absolute inset-0 transition-opacity duration-500",
            ready ? "opacity-100" : "opacity-0"
          )}
        />
      )}
    </div>
  )
}
