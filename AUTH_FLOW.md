# Flujo de autenticación de CodewithRony

## 1. Preparar la base de datos
Asegúrate de tener PostgreSQL corriendo y una base llamada `codewithrony_db`.

## 2. Ejecutar migraciones
Desde la carpeta backend:

```bash
npx prisma migrate dev --name init
```

## 3. Iniciar backend
```bash
npm run dev
```

## 4. Iniciar frontend
Desde la carpeta frontend:

```bash
npm run dev
```

## 5. Probar el flujo
- Abre la app en el navegador.
- Usa el formulario de acceso para registrarte.
- Luego inicia sesión con el mismo correo y contraseña.

## Endpoints disponibles
- POST /api/register
- POST /api/login
- GET /api/me
- GET /api/courses
