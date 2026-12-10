// Anillo de foco compartido: brand-accent (#C2668F / #F2A7C6) ≥ 3:1 sobre el fondo.
export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"

// Contenedor horizontal común (mismo ancho y aire que el hero).
export const container = "mx-auto max-w-7xl px-6 md:px-10"

// Tarjeta base.
export const card =
  "rounded-3xl border border-silver/70 bg-surface shadow-[0_16px_40px_-24px_var(--shadow-ink)]"

// Elevación al hover para tarjetas. El giro (motion-safe:hover:rotate-1 /
// -rotate-1) lo añade cada tarjeta. translate/rotate son propiedades
// independientes de transform, así que no chocan con la entrada .reveal.
export const cardHover =
  "transition-[translate,rotate,box-shadow] duration-300 ease-out motion-safe:hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_var(--glow)]"

// Manitas de la mascota que se asoma (CTA y paso 2 de "Cómo funciona").
export const mascotHand =
  "rounded-full border border-silver/70 bg-linear-to-b from-[#F9DCE8] to-[#E8A0BF] shadow-[0_2px_6px_-2px_var(--shadow-ink)]"
