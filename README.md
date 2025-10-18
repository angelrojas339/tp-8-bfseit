# Tienda de Relojes — SPA con Vite + React

Esta es una **Single Page Application (SPA)** desarrollada con **Vite + React** y **React Router DOM**.  
Incluye navegación, ruteo con parámetros por URL y estilos globales simples.

---

## Objetivo

Construir una **SPA** con ruteo, navegación y parámetros por URL.  
El ejemplo se basa en una *tienda de relojes*, con un listado y una página de detalle por `:id`.

---

## Estructura base

```text
TP8/
├─ package.json
├─ index.html
├─ vite.config.js
└─ src/
   ├─ main.jsx               # BrowserRouter y render raíz
   ├─ App.jsx                # Definición de <Routes/> y layout
   ├─ index.css              # Estilos globales
   ├─ components/
   │  └─ Navbar.jsx          # Navegación con <NavLink/>
   ├─ pages/
   │  ├─ Home.jsx            # Bienvenida
   │  ├─ Productos.jsx       # Listado de relojes
   │  ├─ Detalle.jsx         # Detalle /detalle/:id con useParams()
   │  └─ NotFound.jsx        # 404
   └─ data/
      └─ products.json         # Datos mock
```

---

## Comandos para ejecutar

```bash

# Instalar Dependencias
npm install 

# Modo desarrollo
npm run dev

```

---

## Ruteo principal

- `/` → **Home** (bienvenida)
- `/productos` → **Listado de relojes**
- `/detalle/:id` → **Detalle de reloj** (usa `useParams()`)
- `*` → **NotFound** (404)

Las rutas se definen con `<Routes>` y `<Route>` en `src/App.jsx`, y la app está envuelta con `<BrowserRouter>` en `src/main.jsx`.

---

## Navegación

- `Navbar.jsx` utiliza `<NavLink>` para resaltar la **ruta activa**.
- En **Home** se muestra navegación con `useNavigate()` (botón “Ver productos”).

---

## Hooks usados

- `useParams()` en **Detalle** para leer el parámetro `:id`.
- `useNavigate()` en **Home** para redirigir al listado.

---

## Estilos

- Estilos globales en `src/index.css`

---

## Datos de ejemplo

- `src/data/products.json` contiene un arreglo con relojes (id, nombre, precio, descripción e imagen).
---

## Licencia

Uso educativo / práctica de programación. Ajustar la licencia según necesidad.
