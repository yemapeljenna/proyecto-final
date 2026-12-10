import { APP_DESCRIPTION, APP_NAME, PRODUCT_TERMS, SITE_URL } from "@/lib/site"

/**
 * Datos estructurados de la home (schema.org/SoftwareApplication).
 * Sin `offers` ni precio: es un proyecto académico, no hay datos que dar.
 */
const data = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: APP_NAME,
  description: APP_DESCRIPTION,
  url: SITE_URL,
  operatingSystem: "Windows",
  applicationCategory: "EducationalApplication",
  inLanguage: "es",
  keywords: PRODUCT_TERMS.join(", "),
}

export function SoftwareApplicationJsonLd() {
  return (
    <script
      type="application/ld+json"
      // Escapar "<" evita cerrar el <script> desde el contenido.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
