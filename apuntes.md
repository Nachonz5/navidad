# Apuntes: calendario de Adviento (Astro + React)

## 1. Crear el proyecto

1. Abre la terminal en `C:\Users\CampusFP\Desktop\Astro`.
2. Crea el proyecto:
   ```bash
   npm create astro@latest navidad
   ```
   Elige la plantilla **Empty**, di que sí a instalar dependencias y que **no** a git.
3. Entra en la carpeta y añade React (responde `y` a todo):
   ```bash
   cd navidad
   npx astro add react
   ```

## 2. Meter los archivos

Dentro de `navidad` borra la carpeta `src` y pega la `src` de este proyecto. Copia también `README.md` a la raíz (junto a `package.json`).

Debe quedar así:

```
navidad/
├── src/
│   ├── components/   (Cabecera, Mensaje, Pie, Calendario, Casilla)
│   ├── data/         (sorpresas.js)
│   ├── layouts/      (Layout.astro)
│   ├── pages/        (index.astro)
│   └── styles/       (global.css)
├── README.md
├── package.json
└── astro.config.mjs
```

## 3. Ejecutarlo

```bash
npm run dev
```

Abre http://localhost:4321. Para parar el servidor: `Ctrl + C`.

Si sale un error de `Could not import`, mira que dentro de `src` estén las cinco carpetas y que no haya una `src` dentro de otra `src`.

## 4. Cómo funciona (para la exposición)

- `index.astro` importa los componentes y les pasa **props**: `titulo`, `subtitulo`, `remitente` y la lista `sorpresas`.
- `Cabecera`, `Mensaje` y `Pie` son componentes de Astro: solo pintan HTML.
- `Calendario.jsx` es el componente de React. Con `useState` guarda qué casillas se han abierto y cuál se está viendo.
- `diaDeHoy()` mira la fecha del navegador. Las casillas con un número mayor que hoy se bloquean (`disabled`).
- `Casilla.jsx` recibe props (`numero`, `abierta`, `bloqueada`...) y llama a `onAbrir` al hacer clic.
- `client:only="react"` carga el componente solo en el navegador, que es donde se conoce la fecha.

## 5. Subirlo a GitHub

1. Instala Git si no lo tienes y configúralo una vez:
   ```bash
   git config --global user.name "Tu nombre"
   git config --global user.email "tu@correo.com"
   ```
2. En https://github.com/new crea un repositorio llamado `navidad`, **público** y **sin** marcar "Add a README".
3. En la terminal, dentro de la carpeta `navidad`:
   ```bash
   git init
   git add .
   git commit -m "Calendario de Adviento con Astro y React"
   git branch -M main
   git remote add origin https://github.com/nachonietozarza/navidad.git
   git push -u origin main
   ```
4. Entra en https://github.com/nachonietozarza/navidad y comprueba que están `src`, `README.md` y `package.json`. No debe aparecer `node_modules`.
5. Ese enlace es el que entregas.

Si más adelante cambias algo:

```bash
git add .
git commit -m "Describe el cambio"
git push
```
