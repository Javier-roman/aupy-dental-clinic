# Aupy

Proyecto completo con backend Node.js y frontend SPA listo para usar.

## Requisitos

- Docker
- Docker Compose
- Base de datos MySQL importada manualmente (si no se usa `mysql_data`)

## Clonar el proyecto

```bash
git clone <url-del-repo>
cd Aupy
Levantar los servicios
bash
Copiar código
docker compose up -d
Esto levantará:

Backend Node.js

Frontend SPA

n8n con PostgreSQL

N8N import

Detener los servicios
bash
Copiar código
docker compose down
Carpetas importantes
backend/ → Código Node.js, uploads y public

backend/public/ → Frontend SPA y recursos (CSS, JS, HTML, imágenes)

backend/uploads/ → Archivos subidos