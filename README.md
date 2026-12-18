# Calendario de Adviento con Astro y React

Felicitación navideña en forma de calendario de Adviento. Tiene 24 casillas y cada una esconde una sorpresa (mensaje, deseo o meme). Solo se pueden abrir los días que ya han llegado: los demás aparecen con un candado. Se adapta a móvil y a ordenador.

Proyecto hecho por Ignacio Nieto Zarza (DAW, Campus FP Getafe).

## Componentes

### Astro

| Componente | Para qué sirve | Props |
|---|---|---|
| `Cabecera.astro` | Título y subtítulo de la página | `titulo`, `subtitulo` |
| `Mensaje.astro` | Tarjeta con el mensaje de felicitación | `titulo`, `remitente` (y un `<slot />` para el texto) |
| `Pie.astro` | Pie de página | `remitente` |
| `Layout.astro` | Estructura HTML común y nieve decorativa con CSS | `titulo` |

### React

| Componente | Para qué sirve | Props |
|---|---|---|
| `Calendario.jsx` | Calendario con la lógica: qué día es hoy, qué casillas están abiertas y la ventana de la sorpresa. Usa `useState` | `sorpresas` |
| `Casilla.jsx` | Una casilla del calendario | `numero`, `icono`, `abierta`, `bloqueada`, `onAbrir` |

`Calendario.jsx` se activa en `index.astro` con `client:only="react"`, porque depende de la fecha del navegador.

Las 24 sorpresas están en `src/data/sorpresas.js`.

## Estructura

```
src/
├── components/
│   ├── Cabecera.astro
│   ├── Calendario.css
│   ├── Calendario.jsx
│   ├── Casilla.jsx
│   ├── Mensaje.astro
│   └── Pie.astro
├── data/
│   └── sorpresas.js
├── layouts/
│   └── Layout.astro
├── pages/
│   └── index.astro
└── styles/
    └── global.css
```

## Cómo ejecutarlo

Hace falta tener Node.js instalado.

```bash
npm install
npm run dev
```

Después se abre http://localhost:4321 en el navegador.
