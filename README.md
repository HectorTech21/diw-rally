# I Rally & Concentración Histórica Classic Motor

Web oficial del I Rally & Concentración Histórica Classic Motor, organizado por la asociación Classic Motor Club. Hecha con Angular (Standalone Components) y SCSS propio, sin frameworks CSS.

Secciones:

- **Inicio**: banner del evento, vehículos destacados y mapa con el punto de encuentro.
- **Catálogo**: vehículos participantes con filtro en tiempo real (Signals) y ficha técnica de cada uno.
- **Itinerario**: programa de la jornada y mapa con las etapas de la ruta.
- **Inscripción**: formulario de participante y vehículo con validación.
- **Guía de estilo** (`/guia-estilo`): paleta, tipografía, espaciados, botones y componentes base.

## Cómo arrancarlo

Hace falta tener instalado Node.js.

```bash
npm install
ng serve
```

Después se abre `http://localhost:4200` en el navegador. Si no tienes Angular CLI instalado de forma global, usa `npm start` en lugar de `ng serve`.

Para generar la versión de producción:

```bash
npm run build
```

## Enlaces

- Repositorio: https://github.com/HectorTech21/diw-rally
- Web desplegada: https://diw-rally.vercel.app/

## Uso de herramientas de IA

He usado Claude como apoyo para generar la estructura inicial, los componentes y los estilos a partir del enunciado. He revisado el código, he probado la web en móvil, tablet y escritorio, he comprobado el filtro del catálogo y las validaciones del formulario, y he hecho cambios propios en los datos y los estilos.

## Cláusula

«El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
