# Proceso de Vibe Coding — PokeTCG Explorer

## Objetivo inicial

Crear una aplicación Next.js actual con temática Pokémon TCG que cumpla la
actividad evaluada: App Router, TypeScript, cuatro o más rutas, consumo de API,
componentes de servidor y cliente, hooks, estados de carga y error, diseño
adaptable, guía de instalación, archivo de entorno de ejemplo y registro del
proceso de desarrollo.

## Prompts principales

Los siguientes prompts son formulaciones representativas del trabajo realizado;
no son transcripciones literales de una conversación exportada.

1. **Concepción y requisitos:** “Ayúdame a realizar esta actividad [...] me
   gustaría que la temática de la app/página sea Pokémon TCG. Esta actividad se
   llamará PokeTCG Explorer.” Se proporcionó la rúbrica completa con requisitos
   técnicos, funcionales y entregables.
2. **Estructura:** “Construir PokeTCG Explorer como una aplicación Next.js 16 o
   superior, con TypeScript y App Router. Incluir inicio, catálogo, favoritos,
   detalles de carta y acerca del proyecto; combinar Server Components y
   Client Components.”
3. **Datos e interacción:** “Consumir una API pública de cartas Pokémon desde Route Handlers
   internos, agregar búsqueda por nombre y tipo, paginación, carga y errores
   visibles, y guardar favoritos localmente.”
4. **Calidad y entrega:** “Crear una interfaz responsive en español y dejar
   README, `.env.example` y este documento con instrucciones y decisiones del
   proceso.”

## Iteraciones realizadas

1. **Inspección y base del proyecto**
   - Revisé el espacio de trabajo para evitar mezclar esta entrega con otras
     tareas existentes.
   - Generé un proyecto nuevo con `create-next-app` 16, TypeScript, Tailwind,
     App Router y ESLint.
2. **Primera implementación**
   - Sustituí la pantalla inicial y añadí una identidad visual, navegación y
     componentes para las cartas.
   - Incorporé la API externa a través de `/api/cards` y `/api/cards/[id]`,
     validando parámetros y respuestas.
3. **Iteración funcional**
   - Añadí catálogo filtrable, paginación, detalle de carta, favoritos con
     `localStorage`, estados de carga y mensajes de error con reintento.
   - Completé las rutas de inicio, catálogo, favoritos, detalle y acerca de.
4. **Iteración de entrega**
   - Añadí instrucciones de instalación, variables de entorno, comandos de
     verificación y pasos de publicación en Vercel.
   - Ejecuté typecheck, lint y build, registrando abajo los resultados
     comprobados.
5. **Publicación**
   - Un primer envío de archivos a Vercel se quedó incompleto. Empaqueté el
     proyecto como ZIP y repetí la carga con Drop to Deploy.
   - Vercel ya tenía reservado el nombre inicial; usé
     `poketcg-explorer-kodigo` para crear el proyecto de producción sin
     reemplazar otro proyecto.
   - Creé el repositorio público de GitHub, subí los commits locales y
     verifiqué la página de inicio y el catálogo en la URL publicada.

## Decisiones técnicas

- **Next.js App Router:** organiza las páginas y los Route Handlers con la
  convención estándar del framework.
- **TypeScript:** define la estructura de las cartas y valida las respuestas
  externas antes de renderizarlas.
- **Route Handlers como proxy:** la interfaz solo llama a `/api/cards`; el
  acceso al proveedor y su configuración se mantienen en el servidor.
- **API pública:** TCGdex ofrece los datos y las imágenes de las cartas;
  `POKEMON_TCG_API_URL` permite cambiar el endpoint sin modificar la interfaz.
  No se requiere clave para empezar.
- **Server y Client Components:** el layout y las páginas mantienen metadatos y
  estructura de servidor; la búsqueda, filtros, carga de cartas y favoritos
  usan componentes cliente.
- **Persistencia de favoritos:** se usa `localStorage` para evitar configurar
  una base de datos en esta actividad. La colección queda guardada por
  navegador, no sincronizada entre dispositivos.
- **Estilos:** CSS propio sobre Tailwind, con tipografía de sistema para no
  depender de una descarga de fuentes durante la compilación.

## Desafíos y cómo se abordaron

- **Disponibilidad de la API:** el primer proveedor probado respondió con un
  error 5xx desde este entorno. Verifiqué TCGdex, probé su búsqueda, filtro por
  tipo, paginación, consulta por varios IDs e imágenes y lo usé como proveedor
  para que la app pudiera mostrar datos reales sin credenciales.
- **API externa y límites de datos:** el Route Handler valida nombre, tipo,
  página e identificadores; traduce errores del proveedor a mensajes
  entendibles y distingue fallos de entrada.
- **Datos remotos no confiables:** la respuesta se comprueba antes de tratarla
  como una carta, y la interfaz comunica las fallas en lugar de representar
  datos incompletos como resultados válidos.
- **Favoritos en cliente y renderizado de servidor:** el hook espera a que el
  navegador lea `localStorage` antes de mostrar la colección para evitar
  diferencias de hidratación.
- **Experiencia de uso:** skeletons para la carga, mensajes de error con
  reintento, estado vacío, controles accesibles y distribución adaptable a
  móvil y escritorio.
- **Publicación:** el flujo de carga directa de Vercel se atascó al enviar
  archivos individualmente; empaquetar el contenido en ZIP resolvió la carga.
  Vercel solicitó una verificación de identidad, completada directamente en su
  interfaz. El proyecto quedó publicado en
  [poketcg-explorer-kodigo.vercel.app](https://poketcg-explorer-kodigo.vercel.app).
  El repositorio público es
  [Epanameno/poketcg-explorer](https://github.com/Epanameno/poketcg-explorer).
  El despliegue actual se hizo con Drop to Deploy y todavía no está conectado
  al repositorio para despliegues automáticos.

## Validación

Verificación realizada el 30 de noviembre de 2026 desde la carpeta del
proyecto:

```text
npm run typecheck — correcto
npm run lint      — correcto
npm run build     — correcto (Next.js 16.4.6)
```

Después de publicar, comprobé la carga de la página de inicio y del catálogo;
el catálogo mostró cartas reales servidas por los Route Handlers.

## Siguientes pasos del estudiante

1. Si se desean despliegues automáticos, conectar el proyecto de Vercel con el
   repositorio público desde **Project Settings > Git**.
2. Continuar iterando sobre la app y desplegar los cambios desde GitHub una vez
   conectada la integración.
