# Arquitectura propuesta para CodewithRony

## Objetivo del proyecto
CodewithRony será una plataforma orientada a una landing page oficial y a un portal de acceso para cursos, materiales y descargas. La experiencia debe diferenciar entre usuarios invitados, estudiantes y administradores.

## Componentes principales
- Frontend: React + Vite para la interfaz de la landing page y el portal.
- Backend: Express.js para exponer APIs, autenticación y reglas de acceso.
- Base de datos: PostgreSQL para persistir usuarios, cursos, materiales y permisos.
- ORM: Prisma para modelar entidades y facilitar migraciones.

## Flujo de negocio sugerido
1. El usuario entra a la landing page.
2. Si es visitante, puede ver contenido público y solicitar acceso.
3. Si es estudiante o usuario registrado, puede entrar al área privada, descargar materiales y acceder a cursos.
4. El backend valida el rol del usuario y restringe recursos según el estado.

## Recomendaciones de implementación
- Mantener la lógica de roles y permisos en el backend.
- Servir la landing page desde React y separar los módulos privados en rutas protegidas.
- Centralizar la conexión a PostgreSQL a través de Prisma.
- Utilizar variables de entorno para credenciales y URLs.

## Estructura recomendada
- frontend/: interfaz web de React.
- backend/: API de Express y esquema Prisma.
- docker-compose.dev.yml: entorno local de desarrollo.
- docker-compose.prod.yml: entorno de producción.
