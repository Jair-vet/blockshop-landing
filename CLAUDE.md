# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
npm run dev      # Dev server (localhost:5173)
npm run build    # Build de producción (dist/)
npm run preview  # Preview del build
npm run lint     # ESLint
```

## Stack

- **Vite + React 19 + TypeScript** (strict mode)
- **Three.js** — escena 3D con piezas cúbicas flotantes (estilo Lego)
- **GSAP + ScrollTrigger** — animaciones parallax y transiciones on-scroll
- **DOMPurify** — sanitización de HTML dinámico
- **CSS Modules** — estilos por componente (`*.module.css`)

## Arquitectura

```
src/
├── components/     # Componentes React con su propio .module.css
├── hooks/          # Custom hooks: useScrollPosition, useParallax, useFormValidation
├── scenes/         # Three.js: AssemblyScene (clase con init/animate/destroy)
├── animations/     # gsapTimelines.ts — funciones de animación GSAP por sección
├── utils/          # sanitize.ts (DOMPurify wrapper)
└── types/          # Tipos TypeScript globales
```

## Patrones clave

- **Three.js** vive en `scenes/AssemblyScene.ts` como clase. Siempre llamar `destroy()` en el cleanup del `useEffect`.
- **GSAP ScrollTrigger** se inicializa en `animations/gsapTimelines.ts`. Usar `gsap.context()` para cleanup automático. Llamar `cleanupScrollTriggers()` al desmontar `App`.
- **`useParallax`** recibe un `RefObject<HTMLElement>` y `{ speed, direction }`. Internamente usa GSAP ScrollTrigger con `scrub: true`.
- **`useFormValidation`** maneja estado `{ values, errors }`. Solo muestra errores tras el primer intento de submit (`submitted` flag).
- Todo string dinámico renderizado como HTML **debe** pasar por `sanitizeHTML()` de `utils/sanitize.ts`.

## Seguridad

- CSP definida en `index.html` via `<meta http-equiv="Content-Security-Policy">`.
- `'unsafe-inline'` en `script-src` es requerido por Three.js/GSAP en dev. En producción evaluar mover CSP a headers del servidor con nonces.
- No usar `dangerouslySetInnerHTML` sin pasar el contenido por `sanitizeHTML()`.
- Inputs de formulario sanitizados en `sanitizeEmail()` antes de procesar.
