import type { Metadata } from "next"

import Link from "next/link"

import { InfoPage, InfoSection } from "@/components/info-page"
import { pageMetadata } from "@/lib/seo"
import { REPO_URL } from "@/lib/site"

const description =
  "Cómo comentar algo sobre este proyecto académico: a través de las incidencias del repositorio en GitHub."

export const metadata: Metadata = pageMetadata({
  title: "Contacto",
  description,
  path: "/contacto",
})

export default function ContactoPage() {
  return (
    <InfoPage
      title="Contacto"
      highlight="Contacto"
      intro="Es un proyecto académico, así que no hay soporte ni atención comercial, pero los comentarios son bienvenidos."
    >
      <InfoSection title="Cómo escribir">
        <p>
          La forma de contacto es el repositorio del proyecto en GitHub. Si
          quieres comentar algo de la web, avisar de un error o proponer una
          idea, puedes{" "}
          <a
            href={`${REPO_URL}/issues`}
            rel="noopener noreferrer"
            target="_blank"
          >
            abrir una incidencia (issue)
          </a>
          . Para hacerlo necesitas una cuenta de GitHub, que es gratuita.
        </p>
      </InfoSection>

      <InfoSection title="Qué puedes esperar">
        <p>
          Al tratarse de un proyecto de clase, las respuestas pueden tardar y no
          hay ningún compromiso de soporte. No hay teléfono, dirección ni correo
          de atención al cliente, porque no hay una empresa detrás: solo un
          proyecto en desarrollo.
        </p>
      </InfoSection>

      <InfoSection title="Antes de escribir">
        <p>
          Puede que tu duda ya esté respondida en las{" "}
          <Link href="/#preguntas">preguntas frecuentes</Link> de la página
          principal. Y recuerda que las incidencias de GitHub son públicas: no
          incluyas datos personales en ellas.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
