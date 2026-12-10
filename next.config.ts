import type { NextConfig } from "next"

const nextConfig: NextConfig = {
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
