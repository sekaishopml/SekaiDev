# SekaiDev

Portafolio corporativo full-stack para SekaiDev — compañía freelance de desarrollo de software.

## Stack
- **Frontend:** Next.js 14 (App Router) + Tailwind CSS + Framer Motion + React Three Fiber
- **Backend:** Go 1.23 (Chi, pgx, migrate)
- **Base de datos:** PostgreSQL 16
- **Infra:** Docker Compose + Nginx

## Arranque local
```bash
cp .env.example .env   # si no existe
docker compose up --build -d
```

- Nginx contenedor (interno): `http://127.0.0.1:8090`
- Backend debug: `http://127.0.0.1:8092`
- Acceso público: `https://sekaidevec.com` (Nginx host vhost + Let's Encrypt)

## SSL
Let's Encrypt configurado automáticamente para `sekaidevec.com` vía Certbot.
El archivo de configuración de Nginx es `/etc/nginx/sites-available/sekaidevec.com.conf`
(symlink en `sites-enabled`) y no modifica `wildcard.sekaishopec.com.conf`.

## Variables
Ver `.env.example`.

## Commits
Actualizar `TASKS.md` tras cada commit significativo.
