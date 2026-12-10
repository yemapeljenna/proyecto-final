import { ImageResponse } from "next/og"

import { APP_NAME, APP_TAGLINE } from "@/lib/site"

// Imagen para compartir el enlace (Open Graph). Next añade og:image,
// og:image:width/height/type y og:image:alt a partir de estos exports.
export const alt = `${APP_NAME}: ${APP_TAGLINE}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const INK = "#2B2B2B"
const SILVER = "#C0C0C8"

/** Mismo dibujo que components/logo-mark.tsx, con colores fijos. */
function Logo({ px }: { px: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 40 40">
      <path
        d="M20 11V6.5"
        stroke={SILVER}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="20"
        cy="5"
        r="3.2"
        fill="#F9DCE8"
        stroke={SILVER}
        strokeWidth="1.2"
      />
      <rect
        x="4"
        y="10.5"
        width="32"
        height="26"
        rx="11"
        fill="#E8A0BF"
        stroke={SILVER}
        strokeWidth="1.4"
      />
      <path
        d="M10 17.5c1.2-2.6 3.6-3.8 6.5-3.8"
        stroke="#F9DCE8"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="14.5" cy="23.5" rx="3.2" ry="4.3" fill="#4A2638" />
      <ellipse cx="25.5" cy="23.5" rx="3.2" ry="4.3" fill="#4A2638" />
    </svg>
  )
}

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 72,
        padding: "0 96px",
        // Rosa pastel de la paleta con un toque más intenso en la esquina.
        background:
          "radial-gradient(circle at 85% 20%, #E8A0BF 0%, #F9DCE8 45%, #FDF3F7 100%)",
        color: INK,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 340,
          height: 340,
          borderRadius: 999,
          background: "rgba(255,255,255,0.6)",
          border: `4px solid ${SILVER}`,
          flexShrink: 0,
        }}
      >
        <Logo px={240} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 34, fontWeight: 600, color: "#4A4A4A" }}>
          {APP_NAME}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 620,
          }}
        >
          {APP_TAGLINE}
        </div>
        <div
          style={{
            display: "flex",
            width: 220,
            height: 8,
            borderRadius: 8,
            background: "#C2668F",
          }}
        />
      </div>
    </div>,
    size
  )
}
