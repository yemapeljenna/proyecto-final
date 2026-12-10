export const APP_NAME = "Nombre provisional"

export const SITE_URL = "https://proyecto-final-cyan-eight.vercel.app"

/** Repositorio público del proyecto (código e incidencias). */
export const REPO_URL = "https://github.com/yemapeljenna/proyecto-final"

export const APP_TAGLINE =
  "App para estudiar en Windows con una mascota virtual"

export const APP_DESCRIPTION =
  "App para Windows que te acompaña mientras estudias: una mascota que te pilla cuando te distraes y te devuelve a tu tarea con humor, sin bloquearte el ordenador."

export const PRODUCT_TERMS = [
  "app para estudiar en Windows",
  "mascota virtual para estudiar",
  "acompañamiento de estudio",
] as const

export const HOME_MARKDOWN = `# ${APP_NAME}: app para estudiar en Windows\n\n${APP_DESCRIPTION}\n\n## Cómo funciona\n\nPrepara una sesión con tu tarea y el tiempo que quieres dedicarle. La mascota te acompaña en una esquina de la pantalla y te avisa con humor si detecta que te has distraído. Cuando vuelves a tu tarea, puedes revisar cómo ha ido la sesión.\n\nLa aplicación está pensada para Windows. No bloquea el ordenador: puedes pausarla, silenciarla, ocultarla o activar el modo neutral cuando quieras. Si necesitas una web para estudiar, puedes indicarlo para que la mascota no te interrumpa.\n\n## Estado del proyecto\n\n${APP_NAME} es una idea en desarrollo creada como proyecto académico del ciclo de Desarrollo de Aplicaciones Web. El nombre es provisional y todavía no hay una versión pública para descargar ni una empresa detrás del proyecto.\n\n## Más información\n\n- [Sobre el proyecto](${SITE_URL}/sobre)\n- [Privacidad](${SITE_URL}/privacidad)\n- [Contacto](${SITE_URL}/contacto)\n- [Mapa del sitio](${SITE_URL}/sitemap.xml)\n- [Instrucciones para agentes](${SITE_URL}/llms.txt)\n`

export const NOT_FOUND_MARKDOWN = `# Página no encontrada\n\nLa dirección solicitada no existe en este sitio. Comprueba la URL o consulta el [mapa del sitio](${SITE_URL}/sitemap.xml) y las [instrucciones para agentes](${SITE_URL}/llms.txt).\n`
