# Tata Pizza — Guía de instalación local (VS Code)

## Estructura del proyecto

```
tata-pizza/                          ← Carpeta raíz (abrir en VS Code)
│
├── artifacts/
│   ├── api-server/                  ← BACKEND (Express + TypeScript)
│   │   ├── src/
│   │   │   ├── routes/              ← Rutas de la API
│   │   │   │   ├── menu/            ← GET /api/menu
│   │   │   │   ├── orders/          ← POST/GET /api/orders
│   │   │   │   ├── customers/       ← /api/customers
│   │   │   │   └── payments/        ← /api/payments
│   │   │   ├── lib/
│   │   │   │   ├── seed.ts          ← Datos iniciales del menú
│   │   │   │   └── logger.ts
│   │   │   ├── middlewares/
│   │   │   ├── app.ts               ← Configuración Express + CORS + Clerk
│   │   │   └── index.ts             ← Punto de entrada (puerto)
│   │   ├── .env                     ← ⚠️ Crear desde .env.example
│   │   └── package.json
│   │
│   ├── customer/                    ← FRONTEND CLIENTE (React + Vite)
│   │   ├── src/
│   │   │   ├── pages/               ← Home, Menu, Sign-in, Sign-up, Cart
│   │   │   ├── components/          ← Navbar, ProductCard, etc.
│   │   │   ├── hooks/               ← useCart, etc.
│   │   │   └── App.tsx              ← Router + Clerk Provider
│   │   ├── .env                     ← ⚠️ Crear desde .env.example
│   │   └── package.json
│   │
│   └── admin/                       ← FRONTEND ADMIN (React + Vite)
│       ├── src/
│       │   ├── pages/               ← Dashboard, Pedidos, Menú, Clientes
│       │   ├── components/          ← Sidebar, KPI Cards, Tablero cocina
│       │   └── App.tsx
│       ├── .env                     ← ⚠️ Crear desde .env.example
│       └── package.json
│
├── lib/
│   ├── db/                          ← ESQUEMA DE BASE DE DATOS (Drizzle ORM)
│   │   └── src/schema/              ← customers, orders, menu_items, etc.
│   ├── api-spec/                    ← Contrato OpenAPI (openapi.yaml)
│   ├── api-zod/                     ← Validaciones Zod compartidas
│   └── api-client-react/            ← Hooks React Query para el frontend
│
├── pnpm-workspace.yaml              ← Configuración del monorepo
└── package.json                     ← Raíz del monorepo
```

---

## Requisitos previos

Instalar antes de comenzar:

| Herramienta | Versión | Descargar |
|-------------|---------|-----------|
| Node.js     | 20 o superior | https://nodejs.org |
| pnpm        | 9 o superior  | `npm install -g pnpm` |

---

## Paso 1 — Base de datos (PostgreSQL gratis en la nube)

El proyecto usa PostgreSQL. La forma más fácil es usar **Neon.tech** (gratis, sin instalar nada):

1. Ir a https://neon.tech y crear cuenta gratuita
2. Crear un nuevo proyecto llamado `tata-pizza`
3. Copiar la **Connection String** que tienen este formato:
   ```
   postgresql://usuario:contrasena@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require
   ```
4. Guardar ese string — lo vas a necesitar en el Paso 3

---

## Paso 2 — Clave secreta de Clerk (autenticación)

La clave secreta de Clerk está en Replit:

1. Abrir el proyecto en Replit
2. Ir a **Secrets** (candado en el panel izquierdo)
3. Copiar el valor de `CLERK_SECRET_KEY` (empieza con `sk_test_...`)

---

## Paso 3 — Crear los archivos .env

### Backend (`artifacts/api-server/.env`)
Copiar `.env.example` → `.env` y rellenar:
```env
PORT=8080
DATABASE_URL=postgresql://...  ← pegar la URL de Neon del Paso 1
CLERK_PUBLISHABLE_KEY=pk_test_ZmFzdC1xdWFpbC0xNC5jbGVyay5hY2NvdW50cy5kZXYk
CLERK_SECRET_KEY=sk_test_...   ← pegar la clave del Paso 2
```

### Frontend cliente (`artifacts/customer/.env`)
Copiar `.env.example` → `.env` (sin cambios necesarios):
```env
PORT=5173
BASE_PATH=/
VITE_CLERK_PUBLISHABLE_KEY=pk_test_ZmFzdC1xdWFpbC0xNC5jbGVyay5hY2NvdW50cy5kZXYk
```

### Frontend admin (`artifacts/admin/.env`)
Copiar `.env.example` → `.env` (sin cambios necesarios):
```env
PORT=5174
BASE_PATH=/
```

---

## Paso 4 — Instalar dependencias

Abrir una terminal en la carpeta raíz del proyecto:

```bash
pnpm install
```

Esto instala todas las dependencias del backend, frontend cliente y frontend admin en un solo comando.

---

## Paso 5 — Crear tablas en la base de datos

Primero crear un archivo `.env` en `lib/db/` con la URL de la base de datos:
```env
DATABASE_URL=postgresql://...   ← la misma URL de Neon del Paso 3
```

Luego ejecutar desde la raíz:
```bash
cd lib/db
pnpm run push
```

Esto crea las tablas `customers`, `orders`, `menu_items`, `order_items`, `addresses` y `ratings` en tu base de datos de Neon.

---

## Paso 6 — Levantar los servicios (3 terminales)

Abrir **3 terminales separadas** en VS Code (`Ctrl+Shift+~`):

### Terminal 1 — Backend
```bash
cd artifacts/api-server
pnpm run dev
```
→ API corriendo en http://localhost:8080
→ Se pueden ver los endpoints: http://localhost:8080/api/menu

### Terminal 2 — Portal cliente
```bash
cd artifacts/customer
pnpm run dev
```
→ Portal corriendo en http://localhost:5173

### Terminal 3 — Panel admin
```bash
cd artifacts/admin
pnpm run dev
```
→ Admin corriendo en http://localhost:5174

---

## URLs locales

| Módulo | URL |
|--------|-----|
| Portal cliente | http://localhost:5173 |
| Panel admin | http://localhost:5174 |
| API REST | http://localhost:8080/api/menu |

---

## Extensiones de VS Code recomendadas

Instalar en VS Code (`Ctrl+Shift+X`):

- **ESLint** — errores de código en tiempo real
- **Prettier** — formateo automático
- **Tailwind CSS IntelliSense** — autocompletado de clases CSS
- **TypeScript Vue Plugin (Volar)** — mejor soporte TypeScript
- **REST Client** — probar la API directamente desde VS Code

---

## Funcionalidades del Sprint 1

| HU | Funcionalidad | URL |
|----|---------------|-----|
| HU-01 | Registro de usuario | http://localhost:5173/sign-up |
| HU-02 | Login con JWT | http://localhost:5173/sign-in |
| HU-03 | Recuperación contraseña | Flujo en sign-in → "Forgot password" |
| HU-04 | Menú de pizzas | http://localhost:5173/menu |
| HU-06 | Carrito de compras | http://localhost:5173/cart (requiere login) |

---

## Problemas comunes

**Error: PORT is required**
→ Asegurarse que el archivo `.env` está creado en la carpeta correcta

**Error: DATABASE_URL**
→ Verificar que la URL de Neon es correcta y tiene `?sslmode=require` al final

**Error: Invalid publishable key**
→ Verificar el valor de `VITE_CLERK_PUBLISHABLE_KEY` en el `.env` del frontend

**La API no responde desde el frontend**
→ Verificar que el backend está corriendo en el puerto 8080
