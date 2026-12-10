import { cn } from "@/lib/utils"

/**
 * Logo: versión plana de la mascota (cabeza cuadrada redondeada rosa, dos ojos
 * ovalados oscuros y antena con bolita). Colores fijos de la paleta con borde
 * plata (token `--silver`), así se lee igual sobre fondo claro y oscuro.
 * Decorativo: va siempre junto al nombre de la app, que da el texto.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      {/* Antena */}
      <path
        d="M20 11V6.5"
        stroke="var(--silver)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="20"
        cy="5"
        r="3.2"
        fill="#F9DCE8"
        stroke="var(--silver)"
        strokeWidth="1.2"
      />
      {/* Cabeza */}
      <rect
        x="4"
        y="10.5"
        width="32"
        height="26"
        rx="11"
        fill="#E8A0BF"
        stroke="var(--silver)"
        strokeWidth="1.4"
      />
      {/* Brillo */}
      <path
        d="M10 17.5c1.2-2.6 3.6-3.8 6.5-3.8"
        stroke="#F9DCE8"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />
      {/* Ojos */}
      <ellipse cx="14.5" cy="23.5" rx="3.2" ry="4.3" fill="#4A2638" />
      <ellipse cx="25.5" cy="23.5" rx="3.2" ry="4.3" fill="#4A2638" />
    </svg>
  )
}
