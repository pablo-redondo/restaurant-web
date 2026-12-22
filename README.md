# Marqués — Restaurant Web

[![CI](https://github.com/pablo-redondo/restaurant-web/actions/workflows/ci.yml/badge.svg)](https://github.com/pablo-redondo/restaurant-web/actions/workflows/ci.yml)

Frontend del sistema de reservas de **Restaurante Marqués**, una web de alta cocina con reserva de mesa online, carta digital, gestión de reseñas y panel de administración.

Este repositorio **no es un ejercicio aislado**: es la mitad cliente de un sistema full-stack completo. Consume íntegramente la API REST de [**restaurant-api**](https://github.com/pablo-redondo/restaurant-api) — autenticación JWT, disponibilidad de mesas, ciclo de vida de reservas y reseñas — y no tiene lógica de negocio propia ni base de datos local. Ambos repos se despliegan de forma independiente y se comunican en producción vía HTTPS.

```
┌─────────────────────┐        HTTPS / REST + JWT        ┌──────────────────────┐
│   restaurant-web      │ ───────────────────────────────▶ │   restaurant-api       │
│   Next.js 16 (App)    │ ◀─────────────────────────────── │   Express + PostgreSQL │
│   Cloudflare Workers   │           JSON                    │   Fly.io                │
└─────────────────────┘                                    └──────────────────────┘
```

## 🔗 Demo en vivo

| | |
|---|---|
| **Web** | [marques.pablo-redondo.dev](https://marques.pablo-redondo.dev) |
| **API** | [restaurant-api-yibc4a.fly.dev](https://restaurant-api-yibc4a.fly.dev) |
| **Docs de la API (Swagger)** | [restaurant-api-yibc4a.fly.dev/api-docs](https://restaurant-api-yibc4a.fly.dev/api-docs) |
| **Repo del backend** | [github.com/pablo-redondo/restaurant-api](https://github.com/pablo-redondo/restaurant-api) |

> La API corre en Fly.io y puede "dormir" tras un rato de inactividad: la primera petición tras un periodo sin uso puede tardar unos segundos (cold start) mientras la máquina arranca.

## 📸 Capturas

| Home | Carta |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Carta](docs/screenshots/carta.png) |

| Reservar mesa | Panel de administración |
|---|---|
| ![Reservar mesa](docs/screenshots/reservations.png) | ![Admin](docs/screenshots/admin.png) |

## ✨ Features

**Público**
- Home, Carta, Nosotros y Contacto con fotografía de la sala a sangre y animaciones discretas al hacer scroll.
- Flujo de reserva en 3 pasos (fecha/hora → mesa disponible → confirmación), con comprobación de disponibilidad en tiempo real contra la API.
- Registro / inicio de sesión con JWT persistido en `localStorage`.
- "Mis reservas": listado, filtro por estado, detalle, cancelación.
- Reseñas verificadas: solo puede reseñar quien tuvo una reserva confirmada; una reseña por reserva (reforzado también en la API).
- Diseño responsive (móvil, tablet, escritorio) con menú de navegación adaptado a cada tamaño.

**Panel de administración** (`/admin`, protegido por rol)
- Dashboard con ocupación, reservas del día y pendientes de confirmar.
- Gestión de reservas (filtros, cambio de estado).
- Gestión de mesas (alta, activar/desactivar por zona).
- Moderación de reseñas.

## 🛠 Stack

- **[Next.js 16](https://nextjs.org/)** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** para estilos, con un sistema visual propio (ver [Diseño](#diseño))
- **JWT** guardado en `localStorage`, adjuntado como `Authorization: Bearer` en cada petición a la API
- Consumo de API vía `fetch` con un cliente propio (`src/lib/api.ts`), sin librerías de data-fetching de terceros
- **Jest** y **Testing Library** para el inicio de sesión, el flujo de reserva, el horario y la dirección de la API
- Desplegado en **Cloudflare Workers**; la API en **Fly.io**

El backend (**[restaurant-api](https://github.com/pablo-redondo/restaurant-api)**) está construido con Node.js, Express, TypeScript, PostgreSQL, autenticación JWT, validación con `express-validator`, rate limiting y documentación Swagger — con su propia suite de tests.

## 🚀 Empezar en local

### Requisitos

- Node.js 20.9 o superior
- La [API](https://github.com/pablo-redondo/restaurant-api) corriendo en local (o apuntar a la de producción, ver siguiente sección)

### Instalación

```bash
git clone https://github.com/pablo-redondo/restaurant-web.git
cd restaurant-web
npm install
cp .env.example .env.local
npm run dev
```

La web queda disponible en [http://localhost:3000](http://localhost:3000).

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con hot reload |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | Linter (ESLint + reglas de Next.js) |
| `npm test` | Tests con Jest y Testing Library |

## 🔌 Cómo se conecta con la API

Toda la comunicación con el backend pasa por una única variable de entorno:

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000   # API en local
# NEXT_PUBLIC_API_URL=https://restaurant-api-yibc4a.fly.dev   # API en producción
```

Al ser una variable `NEXT_PUBLIC_*`, se incluye en el bundle del cliente — el navegador llama directamente a la API, no hay proxy ni API routes intermedias en este repo. Si no se define, decide `src/lib/apiUrl.ts`: en local usa `http://localhost:3000` y, publicada, la API de Fly.io.

Para desarrollar contra la API local:
1. Clona y arranca [restaurant-api](https://github.com/pablo-redondo/restaurant-api) (por defecto en `http://localhost:3000`).
2. Deja `NEXT_PUBLIC_API_URL` sin definir, o apúntala explícitamente a esa URL.
3. Arranca este proyecto con `npm run dev`.

Para probar contra la API real desplegada en Fly.io, usa la URL de producción de arriba — es la misma API que usa la demo en vivo.

## 📁 Estructura del proyecto

```
src/
├── app/                  # Rutas (App Router): páginas públicas, auth, reservas, /admin
├── components/           # Componentes UI reutilizables
├── context/              # AuthContext (sesión, login/registro/logout)
├── lib/api.ts            # Cliente HTTP hacia restaurant-api (fetch + JWT)
└── types/                # Tipos compartidos (User, Reservation, Table, Review...)
```

## Diseño

Verde bosque, lima y crema, los colores de la sala: el terciopelo de los bancos, las manzanas de cada mesa y los manteles.

- **Color** (`tailwind.config.ts`): `forest`, `lime`, `crema`, `salvia` y `noche`. La lima se reserva para la acción principal y los acentos. En la carta cada sección tiene su tono: huerta, mar, tierra y dulce.
- **Tipografía**: Syne en titulares, Plus Jakarta Sans en texto.
- **Piezas comunes** (`src/app/globals.css`): titulares, botones, campos y tarjetas se definen una vez (`.titulo`, `.btn`, `.campo`, `.tarjeta`) y se usan en la web y en el panel.
- **Mesas**: `MesaPlano` dibuja una mesa en planta con sus sillas; se usa al elegir mesa y en el panel.
- **Movimiento**: todo respeta `prefers-reduced-motion`.
- La carta (`src/lib/carta.ts`) y el horario (`src/lib/horario.ts`) son datos con una única fuente.

## ☁️ Despliegue

- **Frontend**: Cloudflare Workers, despliegue automático desde `main` (`npm run build` + `npx wrangler deploy`, que adapta Next con OpenNext). `NEXT_PUBLIC_API_URL` es opcional: fuera de localhost, `src/lib/apiUrl.ts` usa la API de Fly.io.
- **Backend**: Fly.io, despliegue desde [restaurant-api](https://github.com/pablo-redondo/restaurant-api). Un workflow de GitHub Actions (`.github/workflows/keepalive.yml`) hace ping periódico a `/health` para mitigar el cold start de la máquina.

## 📄 Licencia

Proyecto personal con fines de portfolio.
