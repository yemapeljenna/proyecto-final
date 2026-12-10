import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Rutas en inglés que buscan agentes y auditorías (/about, /contact,
  // /privacy): la web solo está en español, así que llevan a su página
  // equivalente con un 308 permanente. No van en el sitemap.
  async redirects() {
    return [
      { source: "/about", destination: "/sobre", permanent: true },
      { source: "/contact", destination: "/contacto", permanent: true },
      { source: "/privacy", destination: "/privacidad", permanent: true },
    ]
  },
  // /_next/static ya sale con "immutable" de serie (y Next no deja cambiarlo).
  // El favicon se enlaza con un hash en la URL (?icon.<hash>.svg), así que
  // también puede cachearse un año.
  async headers() {
    return [
      {
        source: "/icon.svg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ]
  },
  turbopack: {
    ignoreIssue: [
      {
        // boopface@0.9.2 reintenta descargar un skin fallido con
        // import(new URL(`${path}?retry=n`, import.meta.url)), que Turbopack no
        // puede resolver. Solo afecta a ese reintento; la carga normal usa
        // import() estáticos que sí se empaquetan.
        path: /node_modules[\\/]boopface[\\/]src[\\/]boopface-skins\.js/,
        title: /Module not found/,
      },
    ],
  },
}

export default nextConfig
