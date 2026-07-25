# SekaiDev — TASKS

## Setup & scaffold
- [x] Crear estructura de carpetas en `/home/SekaiDev`
- [x] Escribir `docker-compose.yml` con servicios aislados
- [x] Escribir `.env.example` y `.env` locales (sin commitear)
- [x] Escribir `.gitignore`
- [x] Configurar Nginx contenedor

## Backend
- [ ] Implementar API REST modular Go (handlers/services/repository)
- [ ] Crear middleware (logging, CORS, rate-limit, recover)
- [ ] Definir migraciones PostgreSQL
- [ ] Dockerfile del backend
- [ ] Verificar `/api/health` y CRUDs

## Frontend
- [ ] Bootstrap Next.js + Tailwind + tipografías
- [ ] Implementar tema oscuro, grain/dither shader global
- [ ] Hero 3D con figura abstracta + dither
- [ ] Componente `FrameCard` con micro-interacciones
- [ ] Secciones Home, Servicios, Mini-Demos, Portafolio, Contacto
- [ ] Mini-demo Tickets (CRUD + filtros + historial)
- [ ] Mini-demo Reservas (calendario + disponibilidad + confirmación)
- [ ] Dockerfile del frontend
- [ ] Verificar lazy-loading y TTI

## Infra host
- [ ] Crear `/etc/nginx/sites-available/sekaidevec.com.conf` sin tocar sekaishopec
- [ ] Activar vhost con symlink y recargar Nginx
- [ ] Verificar `sekaidevec.com` responde y `sekaishopec.com` intacto

## Git
- [ ] Inicializar repo
- [ ] Commits atómicos por funcionalidad
- [ ] Push a `https://github.com/sekaishopml/SekaiDev.git` (token por variable de entorno)
