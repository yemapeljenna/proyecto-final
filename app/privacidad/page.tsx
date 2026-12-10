import type { Metadata } from "next"

import { InfoPage, InfoSection } from "@/components/info-page"
import { pageMetadata } from "@/lib/seo"

const description =
  "Qué datos trata esta web de proyecto académico: sin formularios, sin analítica y sin cookies de seguimiento."

export const metadata: Metadata = pageMetadata({
  title: "Privacidad",
  description,
  path: "/privacidad",
})

export default function PrivacidadPage() {
  return (
    <InfoPage
      title="Privacidad"
      highlight="Privacidad"
      intro="Qué hace esta web con tus datos, contado tal cual. Es la web de un proyecto académico, no un servicio comercial."
    >
      <InfoSection title="Esta web">
        <p>
          Esta landing no tiene formularios, no pide registrarse y no recoge
          datos personales. Tampoco usa herramientas de analítica, publicidad ni
          cookies de seguimiento. Las fuentes tipográficas y la mascota animada
          se sirven desde la propia web, sin llamar a servicios de terceros
          mientras navegas.
        </p>
      </InfoSection>

      <InfoSection title="Lo que se guarda en tu navegador">
        <p>
          Si cambias entre el modo claro y el oscuro, tu elección se guarda en
          el almacenamiento local de tu navegador (localStorage) para recordarla
          la próxima vez que entres. Ese dato no se envía a ningún sitio y
          puedes borrarlo cuando quieras desde la configuración de tu navegador.
        </p>
      </InfoSection>

      <InfoSection title="Alojamiento">
        <p>
          La web está alojada en Vercel. Como cualquier servicio de alojamiento,
          puede registrar datos técnicos de las visitas, como la dirección IP o
          el tipo de navegador, para funcionar y protegerse de abusos. Esos
          registros los gestiona Vercel según su propia política de privacidad.
        </p>
      </InfoSection>

      <InfoSection title="La aplicación">
        <p>
          La aplicación de escritorio está en desarrollo. Según su diseño, para
          saber si te has distraído solo consulta el nombre del programa y el
          título de la ventana que tienes abierta; no lee lo que escribes.
          Cuando haya una versión para descargar, esta página se actualizará con
          lo que haga exactamente.
        </p>
      </InfoSection>

      <InfoSection title="Una aclaración">
        <p>
          Este texto describe cómo funciona de verdad la web. No es un documento
          legal redactado por profesionales.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
