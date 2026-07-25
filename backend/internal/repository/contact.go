package repository

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/sekaishopml/SekaiDev/backend/pkg/models"
)

type ContactRepository struct {
	pool *pgxpool.Pool
}

func NewContactRepository(pool *pgxpool.Pool) *ContactRepository {
	return &ContactRepository{pool: pool}
}

func (r *ContactRepository) Create(ctx context.Context, c models.Contact) (models.Contact, error) {
	err := r.pool.QueryRow(ctx,
		"INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3) RETURNING id, created_at",
		c.Name, c.Email, c.Message,
	).Scan(&c.ID, &c.CreatedAt)
	return c, err
}
