# SekaiDev Backend

Go REST API for SekaiDev.

## Run

```bash
cp .env.example .env  # optional
export DATABASE_URL=postgres://sekai:sekai_dev_pass@db:5432/sekai_dev?sslmode=disable
go run ./cmd/api
```

Server listens on `:8001` by default.

## Routes

- `GET /api/health`
- `/api/v1/tickets`
- `/api/v1/reservations`
- `/api/v1/contact`
