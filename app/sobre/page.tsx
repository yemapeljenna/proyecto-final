import type { Metadata } from "next"

import { InfoPage, InfoSection } from "@/components/info-page"
import { pageMetadata } from "@/lib/seo"
import { APP_NAME, REPO_URL } from "@/lib/site"

const description = `Qué es ${APP_NAME}: un proyecto académico del ciclo de Desarrollo de Aplicaciones Web (DAW) con una mascota que te acompaña mientras estudias.`

export const metadata: Metadata = pageMetadata({
  title: "Sobre el proyecto",
  description,
  path: "/sobre",
})

export default function SobrePage() {
  return (
    <InfoPage
      title="Sobre el proyecto"
      highlight="proyecto"
      intro="Una idea de app para estudiar con compañía, desarrollada como proyecto final del ciclo de Desarrollo de Aplicaciones Web (DAW)."
    >
      <InfoSection title="Qué es">
        <p>
          {APP_NAME} es una idea de aplicación de escritorio para Windows
          pensada para estudiar con algo de compañía. Una mascota se queda
          tranquila en una esquina de la pantalla mientras trabajas y, si te
          distraes, te avisa con humor para que vuelvas a tu tarea. No bloquea
          el ordenador ni te obliga a nada: tú decides cuándo pausarla,
          silenciarla, ocultarla o pasarla al modo neutral.
        </p>
      </InfoSection>

      <InfoSection title="Un proyecto académico">
        <p>
          Esta web forma parte del proyecto final del ciclo formativo de grado
          superior de Desarrollo de Aplicaciones Web (DAW). El nombre de la app
          es provisional y tanto la web como la propia aplicación están en
          desarrollo, así que algunos textos, botones y funciones pueden cambiar
          o no estar terminados todavía. No es un producto comercial y no hay
          ninguna empresa detrás.
        </p>
      </InfoSection>

      <InfoSection title="Con qué está hecha esta web">
        <p>
          La landing está construida con Next.js y React, con estilos de
          Tailwind CSS y componentes de shadcn/ui. La mascota animada usa
          BoopFace, un componente web de código abierto. Se ha cuidado que se
          vea bien en móvil y en escritorio, que tenga modo claro y oscuro, que
          los textos tengan buen contraste y que las animaciones respeten la
          preferencia de movimiento reducido del sistema.
        </p>
      </InfoSection>

      <InfoSection title="Código">
        <p>
          El código de la web está en GitHub:{" "}
          <a href={REPO_URL} rel="noopener noreferrer" target="_blank">
            yemapeljenna/proyecto-final
          </a>
          .
        </p>
      </InfoSection>
    </InfoPage>
  )
}
