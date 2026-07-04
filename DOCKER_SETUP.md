# Configuración con Docker

## Requisitos
- Docker Desktop o Docker Engine
- Docker Compose v2

## Desarrollo
```bash
docker compose -f docker-compose.dev.yml up --build
```

Servicios disponibles:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Base de datos PostgreSQL: localhost:5432

## Producción
```bash
docker compose -f docker-compose.prod.yml up --build -d
```

## Variables de entorno clave
- DATABASE_URL: conexión a PostgreSQL para Prisma
- PORT: puerto del backend
- NODE_ENV: entorno de ejecución

## Notas importantes
- La base de datos se persiste en un volumen Docker llamado postgres_data.
- El frontend usa Nginx en producción y Vite en desarrollo.
- El backend está preparado para usar Prisma con PostgreSQL y un esquema base de usuarios y cursos.
