# PokeTCG Explorer

Aplicación web para explorar cartas de Pokémon Trading Card Game, consultar sus
detalles y guardar favoritas en el navegador. Desarrollada con **Next.js 16+,
App Router, React, TypeScript y Tailwind CSS**.

## Requisitos

- Node.js 20.9 o posterior
- npm

## Instalación y uso local

```bash
npm install
npm run dev
```

En PowerShell, copia el archivo de ejemplo si quieres configurar el endpoint:

```powershell
Copy-Item .env.example .env.local
```

Abre [http://localhost:3000](http://localhost:3000). La app consulta
[TCGdex](https://tcgdex.dev/) desde sus Route Handlers; no requiere una clave
para comenzar. La interfaz nunca se conecta directamente al proveedor.

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Inicio y selección de cartas |
| `/cards` | Catálogo con búsqueda, filtros y paginación |
| `/cards/[id]` | Detalles de una carta y sus ataques |
| `/favorites` | Colección guardada en el almacenamiento local |
| `/about` | Información del proyecto |
| `/api/cards` | Route Handler de búsqueda de cartas |
| `/api/cards/[id]` | Route Handler de detalles de una carta |

El catálogo y los detalles usan componentes de servidor para la estructura y
metadatos, y componentes de cliente para la búsqueda, carga interactiva y
favoritos. Los errores y estados de carga tienen presentación propia.

## Variables de entorno

Copia `.env.example` a `.env.local` para usar los valores por defecto o
personalizar el endpoint del servicio. No se necesita una clave de API para la
configuración predeterminada.

## Verificación

```bash
npm run typecheck
npm run lint
npm run build
```

## Despliegue en Vercel

1. Crea un repositorio público en GitHub y sube el contenido de esta carpeta.
2. Importa el repositorio en [Vercel](https://vercel.com/new).
3. Usa el preset de Next.js y deja que Vercel detecte el comando de compilación.
4. Si personalizaste el endpoint, configura `POKEMON_TCG_API_URL` en los
   ajustes del proyecto de Vercel.
5. Despliega y agrega aquí la URL pública cuando esté disponible:
   **Pendiente de despliegue.**

Vercel puede desplegar directamente desde la raíz de este repositorio si el
repositorio contiene solo el proyecto, o desde `poketcg-explorer` si contiene
también otras tareas.

## Proceso de Vibe Coding

Consulta [VIBE_CODING.md](./VIBE_CODING.md) para ver los prompts, iteraciones,
decisiones técnicas y validaciones del proyecto.

## Créditos

Los datos e imágenes de las cartas se obtienen de
[TCGdex](https://tcgdex.dev/). Pokémon y las marcas relacionadas son propiedad
de sus respectivos titulares. Proyecto educativo, sin afiliación oficial.
