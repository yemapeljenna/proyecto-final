# Nombre provisional

Landing de una app de escritorio para Windows que te acompaña mientras estudias: una mascota que se queda en una esquina, te pilla cuando te distraes y te devuelve a tu tarea con humor, sin bloquear el ordenador.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router) y React 19
- Tailwind CSS 4 y componentes de [shadcn/ui](https://ui.shadcn.com/) (Base UI)
- [BoopFace](https://github.com/CX-ArtLab/BoopFace) para la mascota animada (3D, skin 203)
- `next-themes` para el modo claro/oscuro

## Puesta en marcha

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
```

Otros scripts:

```bash
npm run build      # build de producción
npm run start      # sirve la build
npm run lint
npm run typecheck
npm run format     # Prettier
```

## Estructura

```
app/            layout, página principal y estilos globales (tokens de color y animaciones)
components/     secciones de la landing (hero, cómo funciona, mascota, FAQ, CTA, footer)
components/ui/  componentes de shadcn/ui
lib/            nombre de la app, estilos compartidos y utilidades
public/         recursos estáticos
```

## Notas

- Modo claro y oscuro con paleta propia; contraste AA en los textos.
- Las animaciones son de CSS y respetan `prefers-reduced-motion`.
- Las mascotas 3D solo se montan mientras están en pantalla.
- `next.config.ts` silencia un aviso de Turbopack sobre un `import()` dinámico de BoopFace que solo se usa para reintentar la descarga de un skin.

## Organization JSON-LD

No se publica un schema `Organization`: el proyecto es académico y no hay una entidad empresarial detrás. Para añadirlo con datos verificables, primero hace falta confirmar el nombre oficial de la organización, un correo público de contacto y una dirección postal completa (calle, localidad, región, código postal y país). No reutilizar el correo privado de una cuenta ni completar campos con datos supuestos.
