import { Faq } from "@/components/faq"
import { FinalCta } from "@/components/final-cta"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { SoftwareApplicationJsonLd } from "@/components/json-ld"
import { MascotSection } from "@/components/mascot-section"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { container } from "@/lib/styles"

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="text-ink">
        <Hero />
        <HowItWorks />
        <MascotSection />
        <section
          aria-labelledby="producto-title"
          className="border-y border-line bg-pink-soft/25 py-16 md:py-20"
        >
          <div className={`${container} max-w-4xl`}>
            <h2
              id="producto-title"
              className="font-heading text-3xl font-bold text-ink md:text-4xl"
            >
              Una app para estudiar en Windows con una mascota virtual
            </h2>
            <div className="mt-6 grid gap-5 leading-relaxed text-ink-muted md:grid-cols-2">
              <p>
                Nombre provisional es una idea de aplicación de escritorio para
                acompañar tus sesiones de estudio. Antes de empezar, apuntas la
                tarea y eliges cuánto tiempo quieres dedicarle. La mascota vive
                en una esquina de la pantalla y te anima a volver al trabajo si
                detecta que te has distraído.
              </p>
              <p>
                La app está pensada para ayudarte sin quitarte el control:
                puedes pausar o silenciar a la mascota, ocultarla y activar un
                modo neutral. También puedes indicar cuándo una web forma parte
                de tu tarea. Al terminar, la propuesta es revisar el tiempo de
                estudio y las distracciones de esa sesión.
              </p>
              <p>
                El proyecto sigue en desarrollo y todavía no ofrece una versión
                pública para descargar. La landing explica la idea y el estado
                actual; el nombre, las funciones y los detalles pueden cambiar
                mientras se completa como proyecto académico de Desarrollo de
                Aplicaciones Web.
              </p>
              <p>
                La mascota no bloquea el ordenador. Su objetivo es dar compañía
                y recordatorios con humor, no sustituir tus herramientas de
                estudio ni decidir por ti. Consulta las preguntas frecuentes
                para saber qué información contempla la aplicación y cómo puedes
                controlar sus avisos.
              </p>
            </div>
          </div>
        </section>
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <SoftwareApplicationJsonLd />
    </>
  )
}
