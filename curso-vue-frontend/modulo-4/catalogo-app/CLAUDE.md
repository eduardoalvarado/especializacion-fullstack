# CLAUDE.md

**Vitrina**: tienda de ejemplo del curso de Vue (módulo 4). Se construye en clase, sesión a sesión, en este repo.
Los productos no vienen de un backend: se generan en el cliente (`src/datos/generar.ts`).

## Comandos

```bash
npm run dev              # servidor de desarrollo (modo development)
npm run build            # type-check (vue-tsc) + vite build, en paralelo
npm run type-check       # solo vue-tsc --build
npm test                 # Vitest (modo watch); una sola corrida: npx vitest run
npm run preview          # sirve dist/
npm run preview:staging  # build en modo staging + preview
npm run format           # Prettier sobre src/
```

- Node `^22.18.0 || >=24.12.0`.
- El build abre `stats.html` (rollup-plugin-visualizer, `open: true`); está en `.gitignore`.
- **Nunca ejecutes `npm run clase:reiniciar`**: hace `git reset --hard s3-inicio && git clean -fd`. El tag ya no existe en este repo, y el `reset`/`clean` afectaría a **todo** el repo `especializacion-fullstack`, no solo a esta carpeta.

## Stack

- Vue `3.6.0-rc.15` (fijada, con `overrides`) — permite **Vapor Mode**. No la actualices ni la cambies a un rango.
- Vite 8 (Rolldown), TypeScript ~6, `vue-tsc`, Vitest 5.
- Pinia 4 (stores con sintaxis _setup_), Vue Router 5, Tailwind CSS 4 (plugin `@tailwindcss/vite`, sin `tailwind.config`).
- ECharts 6 (importación modular desde `echarts/core`), `@tanstack/vue-virtual`, `web-vitals`.

## Estructura

```
src/
  main.ts          # createApp + Pinia + router + vaporInteropPlugin; carga el catálogo antes de montar
  types.ts         # tipos del dominio: Producto, Categoria, Criterios, Resena…
  datos/           # generador de productos con semilla fija (2026)
  lib/             # funciones puras (formato, filtrar) y sus pruebas *.test.ts
  medicion/        # Web Vitals (LCP, INP, CLS) y medir() para tiempos internos
  stores/          # catalogo, carrito
  router/          # rutas; Estadisticas y Laboratorio se cargan con import() dinámico
  components/      # componentes en PascalCase
  views/           # páginas: <Nombre>View.vue
```

## Reglas de código

### Formato (Prettier, `.prettierrc.json`)

- Sin punto y coma, comillas simples, ancho de línea 100.
- `prettier-plugin-tailwindcss` ordena las clases de Tailwind: no las reordenes a mano, corre `npm run format`.
- Comas finales en literales multilínea (default de Prettier 3).

### TypeScript

- Configuración estricta de `@vue/tsconfig` + `noUncheckedIndexedAccess`: el acceso por índice devuelve `T | undefined`; resuélvelo explícitamente (`!` solo cuando es seguro, como en `generar.ts` o `EstadisticasView.vue`).
- Importa tipos con `import type`.
- Usa el alias `@/` para importar desde `src/` (rutas relativas solo dentro de la misma carpeta, p. ej. en `lib/`).
- Las variables de entorno nuevas se declaran en `env.d.ts` (`ImportMetaEnv`).

### Vue

- Siempre `<script setup lang="ts">`, API de composición; props y emits tipados con `defineProps<…>()` / `defineEmits<…>()`.
- Refs de plantilla con `useTemplateRef`.
- Componentes Vapor: `<script setup lang="ts" vapor>` (ver `ListaLab.vue`, `FilaLab.vue`). Se pueden mezclar con componentes normales gracias a `vaporInteropPlugin`.
- Estilos solo con clases de Tailwind en la plantilla; CSS global mínimo en `src/assets/main.css`. Paleta: `violet` como color de marca, `slate` para texto/fondos, `amber`/`rose`/`emerald` para estados.

### Rendimiento (tema central del módulo)

- El catálogo tiene 10 000 productos por defecto (hasta 50 000): usa `shallowRef` para listas grandes y no las vuelvas profundamente reactivas.
- Listas largas con virtualización (`useWindowVirtualizer`) y `v-memo` donde aplique, como en `CatalogoView.vue`.
- Mide operaciones costosas con `medir(nombre, fn)` de `@/medicion/metricas`; los tiempos se muestran en `PanelClase`.
- Imágenes críticas con `width`/`height` y `fetchpriority="high"`; reserva espacio para contenido que llega tarde (evitar CLS).
- Vistas pesadas (ECharts, laboratorio) con carga diferida en el router; ECharts se importa por módulos y se hace `dispose()` al desmontar.

### Datos y dominio

- `generarProductos` es determinista (semilla `2026`): todos los alumnos deben ver los mismos productos. No cambies la semilla ni el orden de las llamadas a `azar()`.
- Precios en soles (PEN, locale `es-PE`): formatea con `formatoPrecio` y calcula descuentos con `precioFinal` (redondeo a 2 decimales). No dupliques esa lógica.
- Reglas de negocio vigentes: envío gratis desde S/ 199 (si no, S/ 15); los precios incluyen IGV 18 %.

### Idioma y nombres

- Todo el código del dominio está en **español**: variables, funciones, tipos, stores, rutas, comentarios y textos de UI (sin tildes ni ñ en identificadores: `resenas`, `computo`).
- Stores: `use<Nombre>Store` con id en minúscula (`defineStore('catalogo', …)`).

### Pruebas

- Vitest, archivos `*.test.ts` junto al código que prueban (`src/lib/formato.test.ts`). Descripciones de `describe`/`it` en español.

### Variables de entorno

- `.env` (común), `.env.development`, `.env.production`, `.env.staging` (modo `--mode staging`).
- Solo las variables con prefijo `VITE_` llegan al cliente (`VITE_TIENDA`, `VITE_AMBIENTE`). `CLAVE_SECRETA` existe a propósito para demostrar que **no** se expone: nunca la leas desde `src/` ni le pongas prefijo `VITE_`.

## Git

- Esta carpeta **no** es un repo propio: forma parte del repo `especializacion-fullstack` (raíz: `/home/oal/Courses/especializacion-fullstack`, rama `master`, remoto en GitHub). No crees un `.git` aquí ni la conviertas en submódulo.
- Ejecuta los comandos de git desde la raíz del repo, o limita los que modifican archivos a esta carpeta (`git add curso-vue-frontend/modulo-4/catalogo-app`). Ningún comando destructivo (`reset --hard`, `clean`, `checkout .`) sin confirmar, porque abarca los demás módulos.
- Los tags y ramas del curso (`s1-inicio` … `s3-r2`, `solucion`) **no** están en este repo; viven en `/home/oal/Courses/vue-course/catalogo-app`. Las instrucciones del README para saltar entre tags no aplican aquí.
- Mensajes de commit en español, en minúsculas y descriptivos, indicando módulo y sesión (p. ej. `modulo 3, sesion 4 avance`).

## Flujo de la clase

- Código pendiente marcado a propósito para sesiones futuras: `TODO(s4)` (asistente de compras con streaming desde `vitrina-ia`, resumen de reseñas). No lo implementes salvo que se pida.
- `CarritoLateral.vue` y `stores/carrito.ts` ya se refactorizaron en la sesión 3 (tipados con `Producto`, usan `precioFinal`/`formatoPrecio`). Reglas vigentes: envío gratis desde S/ 199, S/ 15 si no, sin envío ni totales con el carrito vacío, IGV 18 % incluido.
- `PanelClase.vue` y `LaboratorioView.vue` son herramientas didácticas de medición: no los elimines.
