# AITEC · Diseño Web — Home (Actividad 3)

Proyecto React (Vite) con el diseño del Home para la asignatura **Diseño Web**,
Instituto Superior Universitario Almirante Illingworth.

## Requisitos
- Node.js y npm

## Cómo ejecutar
```bash
npm install
npm run dev
```
Luego abre la URL que indique la terminal (por defecto http://localhost:5173).

## Estructura
- `src/App.jsx` — componente del Home (encabezado, banner, secciones, pie de página).
- `src/index.css` — estilos e identidad visual (colores, tipografía).

## Notas de diseño
- **Colores:** azul institucional (#1C63B7) y verde de marca (#2C9E5C) sobre fondo
  cálido claro (#F7F5EF), replicando la paleta del logo de AITEC.
- **Tipografía:** Fraunces (serif con carácter) para títulos, Inter para texto
  general, IBM Plex Mono para etiquetas/eyebrows — evita el look genérico
  sans-serif corporativo.
- **Elemento distintivo:** la sección "Ruta de aprendizaje" numera las 3 unidades
  reales del curso (HTML/CSS → JS/jQuery → React) como una progresión, no como
  decoración.
- Los enlaces del menú son anclas internas (`#seccion`) del mismo Home; no
  redirigen a otras páginas, conforme lo pide la actividad.
