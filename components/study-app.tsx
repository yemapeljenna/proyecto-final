import { SectionHeader } from "@/components/section-header"
import { card, container } from "@/lib/styles"
import { cn } from "@/lib/utils"

/*
 * Descripción en texto de la app, renderizada en el servidor: es lo que leen
 * buscadores y agentes sin ejecutar JavaScript. Todo lo que dice debe coincidir
 * con las FAQ, /sobre y /privacidad (no prometer funciones que no existen).
 */
const blocks = [
  {
    title: "Para quién es",
    text: "Es una app para estudiar en Windows pensada para estudiantes que trabajan delante del ordenador y se despistan con facilidad: una pestaña nueva, un vídeo, una red social y, sin darte cuenta, ha pasado media hora. No pretende ser una herramienta estricta de productividad, sino un acompañamiento de estudio ligero que te recuerda lo que querías hacer, sobre todo cuando estudias por tu cuenta, haces deberes o preparas un examen.",
  },
  {
    title: "Qué pasa durante una sesión",
    text: "Antes de empezar escribes la tarea, eliges cuánto tiempo quieres dedicarle y marcas las webs que necesitas para estudiar. Mientras trabajas, la mascota virtual para estudiar se queda tranquila en una esquina de la pantalla. Si detecta que te has ido a otra cosa, te mira, saca un cartel y te anima con humor a volver a tu tarea. Cuando regresas, lo celebra contigo.",
  },
  {
    title: "Qué mira y qué no",
    text: "Para saber si te has distraído, la app solo consulta el nombre del programa y el título de la ventana que tienes delante. No lee lo que escribes ni el contenido de tus documentos. Si una web que parece una distracción la necesitas de verdad, como un vídeo de YouTube para clase, pulsas «Lo necesito para trabajar» y la mascota deja de avisarte por ella.",
  },
  {
    title: "Tú tienes el control",
    text: "La mascota no bloquea el ordenador ni te impide abrir nada: solo te avisa. Puedes pausarla, silenciarla u ocultarla cuando quieras, o pasarla al modo neutral si prefieres una compañía más discreta. La idea es que te ayude a volver a lo tuyo sin agobiarte y sin decidir por ti.",
  },
  {
    title: "Cómo te ha ido",
    text: "Al terminar la sesión puedes ver un resumen con el tiempo que has pasado en tu tarea, las distracciones que ha detectado la mascota y si te ha ayudado a concentrarte. Sirve para darte cuenta de qué te despista más y para ir mejorando de una sesión a otra, sin notas ni comparaciones con nadie.",
  },
  {
    title: "En qué punto está",
    text: "Es el proyecto final de un ciclo de Desarrollo de Aplicaciones Web (DAW). El nombre es provisional, la aplicación todavía está en desarrollo y de momento no hay una versión pública para descargar. Funcionará solo en Windows. No es un producto comercial ni hay una empresa detrás, así que algunas funciones pueden cambiar antes de la primera versión.",
  },
] as const

export function StudyApp() {
  return (
    <section
      id="la-app"
      aria-labelledby="la-app-title"
      className="relative isolate scroll-mt-16 py-16 md:py-24"
    >
      <div className={container}>
        <SectionHeader
          id="la-app-title"
          title="Una app para estudiar en Windows con una mascota virtual"
          highlight="mascota"
          intro="Todo lo que hace la app, contado con calma."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {blocks.map((block, i) => (
            <article
              key={block.title}
              className={cn(
                "reveal p-8",
                card,
                i % 3 === 1 && "[--reveal-delay:10%]",
                i % 3 === 2 && "[--reveal-delay:20%]"
              )}
            >
              <h3 className="font-heading text-xl font-semibold text-ink">
                {block.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-muted">
                {block.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
