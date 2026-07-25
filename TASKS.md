# SekaiDev — TASKS

## Setup & scaffold
- [x] Crear estructura de carpetas en `/home/SekaiDev`
- [x] Escribir `docker-compose.yml` con servicios aislados
- [x] Escribir `.env.example` y `.env` locales (sin commitear)
- [x] Escribir `.gitignore`
- [x] Configurar Nginx contenedor

## Backend
- [x] Implementar API REST modular Go (handlers/services/repository)
- [x] Crear middleware (logging, CORS, rate-limit, recover)
- [x] Definir migraciones PostgreSQL
- [x] Dockerfile del backend
- [x] Verificar `/api/health` y CRUDs

## Frontend
- [x] Bootstrap Next.js + Tailwind + tipografías
- [x] Implementar tema oscuro, grain/dither shader global
- [x] Hero 3D con figura abstracta + dither
- [x] Componente `FrameCard` con micro-interacciones
- [x] Secciones Home, Servicios, Mini-Demos, Portafolio, Contacto
- [x] Mini-demo Tickets (CRUD + filtros + historial)
- [x] Mini-demo Reservas (calendario + disponibilidad + confirmación)
- [x] Dockerfile del frontend
- [x] Verificar lazy-loading y TTI

## Infra host
- [x] Crear `/etc/nginx/sites-available/sekaidevec.com.conf` sin tocar sekaishopec
- [x] Activar vhost con symlink y recargar Nginx
- [x] Verificar `sekaidevec.com` responde y `sekaishopec.com` intacto
- [x] Configurar SSL Let's Encrypt para `sekaidevec.com`

## Git
- [x] Inicializar repo
- [x] Commits atómicos por funcionalidad
- [x] Push a `https://github.com/sekaishopml/SekaiDev.git` (token por variable de entorno)
