# Backend CodewithRony

## Requisitos
- Node.js 20+
- Docker Desktop o Docker Engine
- PostgreSQL disponible

## Variables de entorno
Crea un archivo .env en la carpeta backend o usa las variables del compose:

```env
DATABASE_URL=postgresql://rony_user:change_me@localhost:5432/codewithrony_db?schema=public
PORT=3000
NODE_ENV=development
```

## Comandos
```bash
npm install
npx prisma migrate dev --name init
npm run dev
```

## Endpoints básicos
- GET /health
- GET /api/courses
- GET /api/users
- POST /api/users
