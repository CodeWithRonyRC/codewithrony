# Resumen de cambios realizados

## Objetivo
Se adaptó la estructura de Docker y Compose del proyecto para que soporte correctamente un stack con:
- Frontend en React
- Backend en Express
- Base de datos PostgreSQL
- Prisma como ORM

## Cambios principales

### 1. Configuración de Docker Compose para desarrollo
Se actualizó [docker-compose.dev.yml](docker-compose.dev.yml) para levantar tres servicios principales:
- `codewithrony_db`: contenedor de PostgreSQL con nombre `codewithrony_db`
- `backend`: servicio de Express conectado a la base de datos
- `frontend`: servicio de React/Vite para desarrollo

Esto permite trabajar de forma local con un entorno más cercano al despliegue real del proyecto.

### 2. Configuración de Docker Compose para producción
Se creó una versión más seria en [docker-compose.prod.yml](docker-compose.prod.yml) para preparar el proyecto para un entorno de despliegue.

Incluye:
- un contenedor para PostgreSQL
- un servicio de backend con configuración de producción
- un servicio de frontend servido con Nginx
- reinicio automático del contenedor en caso de fallos

### 3. Ajuste de los Dockerfiles
Se actualizaron los Dockerfiles para que sean coherentes con el tipo de aplicación que se quiere montar:

- [backend/Dockerfile](backend/Dockerfile): preparado para instalar dependencias de Express y Prisma, generar el cliente de Prisma y arrancar el backend en desarrollo o producción.
- [frontend/Dockerfile](frontend/Dockerfile): preparado para desarrollo con Vite y para producción con Nginx.

Esto mejora la escalabilidad y evita depender de configuraciones improvisadas.

### 4. Preparación de la base del backend
Se añadió una estructura mínima de backend en [backend/src/app.js](backend/src/app.js) y un esquema inicial de Prisma en [backend/prisma/schema.prisma](backend/prisma/schema.prisma).

Esto deja el proyecto listo para:
- exponer endpoints del backend
- conectar con PostgreSQL mediante Prisma
- extender el modelo con usuarios, cursos, materiales y permisos más adelante

### 5. Configuración de Nginx para frontend en producción
Se añadió [frontend/nginx.conf](frontend/nginx.conf) para servir correctamente la aplicación React compilada y redirigir peticiones de la API al backend.

### 6. Documentación añadida
Se creó documentación adicional para explicar la arquitectura y el uso de Docker:
- [ARCHITECTURE.md](ARCHITECTURE.md)
- [DOCKER_SETUP.md](DOCKER_SETUP.md)

## Justificación
Estos cambios se hicieron porque el proyecto necesitaba pasar de una configuración básica o incompleta a una estructura más realista y preparada para desarrollo profesional.

La decisión de usar:
- React para el frontend
- Express para el backend
- PostgreSQL para la base de datos
- Prisma como ORM

responde a la visión del proyecto como una landing page oficial con posibilidad de crecer hacia una plataforma con acceso a cursos, materiales y descargas según el tipo de usuario.

## Resultado esperado
Con esta configuración, el proyecto puede:
- ejecutarse localmente con Docker
- escalar más fácilmente en producción
- separar claramente frontend, backend y base de datos
- facilitar futuras integraciones de autenticación, roles y contenido privado
