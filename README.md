# Ejecutar en Dev

1. Clonar el repositorio
2. Instalar dependencias `npm install`
3. Crear un archivo .env que tenga la url de tu conexión a la bd de postgres
4. levantar la base de datos `docker compose up -d`
5. Generar el prisma Client `npx prisma generate`
6. Ejecutar proyecto `npm run start:dev`
