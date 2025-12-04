# Portfolio Profesional

Portfolio profesional full-stack (Node.js nativo + React) para presentar skills, proyectos y un formulario de contacto que persiste mensajes en MySQL.

## Estructura
- `/backEnd`: API REST en Node.js nativo (sin Express) con CQRS + DDD.
- `/frontEnd`: SPA en React + Vite + TailwindCSS.
- `/database/schema.sql`: script MySQL con tablas y datos de ejemplo.

## Requisitos
- Node.js 18+
- MySQL 8+

## Configuración del entorno
1. Duplica `.env.example` a `.env` y completa credenciales.
2. Importa el esquema de la base de datos:
   ```sql
   SOURCE database/schema.sql;
   ```

### Backend
1. Instala dependencias:
   ```bash
   cd backEnd
   npm install
   ```
2. Inicia el servidor:
   ```bash
   npm start
   ```
   La API quedará en `http://localhost:${PORT}` (por defecto `3001`).

3. Ejecuta pruebas de validación y seguridad de payload:
   ```bash
   npm test
   ```

Endpoints disponibles:
- `GET /api/health`
- `GET /api/skills`
- `GET /api/projects`
- `GET /api/projects/:slug`
- `POST /api/contact` (body: `{ name, email, message }`)

Arquitectura:
- Dominio con entidades y validadores.
- Aplicación con comandos (escrituras) y queries (lecturas).
- Infraestructura con repositorios MySQL y router HTTP nativo.

### Frontend
1. Instala dependencias:
   ```bash
   cd frontEnd
   npm install
   ```
2. Ejecuta en desarrollo:
   ```bash
   npm run dev
   ```
   Vite servirá la SPA en `http://localhost:5173`.

## Notas de diseño
- UI moderna con modo claro/oscuro y animaciones suaves.
- Router con `react-router-dom` para navegación entre secciones.
- TailwindCSS para estilos consistentes.

## Deploy
- Backend: puede correr en cualquier entorno Node configurando variables de entorno y la conexión MySQL.
- Frontend: `npm run build` genera artefactos estáticos listos para CDN o servidor web.
