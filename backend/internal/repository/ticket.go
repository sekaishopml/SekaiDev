package repository

import (
	"context"
	"fmt"
	"strings"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/sekaishopml/SekaiDev/backend/pkg/apperror"
	"github.com/sekaishopml/SekaiDev/backend/pkg/models"
)

type TicketRepository struct {
	pool *pgxpool.Pool
}

func NewTicketRepository(pool *pgxpool.Pool) *TicketRepository {
	return &TicketRepository{pool: pool}
}

func (r *TicketRepository) List(ctx context.Context, status, search string) ([]models.Ticket, int, error) {
	where := []string{"1=1"}
	args := []interface{}{}
	argCount := 1

	if status != "" {
		where = append(where, fmt.Sprintf("status = $%d", argCount))
		args = append(args, status)
		argCount++
	}
	if search != "" {
		where = append(where, fmt.Sprintf("(title ILIKE $%d OR description ILIKE $%d)", argCount, argCount))
		args = append(args, "%"+search+"%")
		argCount++
	}

	query := "SELECT id, title, description, status, priority, created_at, updated_at FROM tickets WHERE " + strings.Join(where, " AND ") + " ORDER BY created_at DESC"
	rows, err := r.pool.Query(ctx, query, args...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	tickets := []models.Ticket{}
	for rows.Next() {
		var t models.Ticket
		if err := rows.Scan(&t.ID, &t.Title, &t.Description, &t.Status, &t.Priority, &t.CreatedAt, &t.UpdatedAt); err != nil {
			return nil, 0, err
		}
		tickets = append(tickets, t)
	}
	if err := rows.Err(); err != nil {
		return nil, 0, err
	}
	return tickets, len(tickets), nil
}

func (r *TicketRepository) Create(ctx context.Context, t models.Ticket) (models.Ticket, error) {
	err := r.pool.QueryRow(ctx,
		"INSERT INTO tickets (title, description, status, priority) VALUES ($1, $2, $3, $4) RETURNING id, created_at, updated_at",
		t.Title, t.Description, t.Status, t.Priority,
	).Scan(&t.ID, &t.CreatedAt, &t.UpdatedAt)
	return t, err
}

func (r *TicketRepository) GetByID(ctx context.Context, id int) (models.Ticket, error) {
	var t models.Ticket
	err := r.pool.QueryRow(ctx,
		"SELECT id, title, description, status, priority, created_at, updated_at FROM tickets WHERE id = $1", id,
	).Scan(&t.ID, &t.Title, &t.Description, &t.Status, &t.Priority, &t.CreatedAt, &t.UpdatedAt)
	if err == pgx.ErrNoRows {
		return t, apperror.ErrNotFound
	}
	return t, err
}

func (r *TicketRepository) Update(ctx context.Context, id int, u models.TicketUpdate) (models.Ticket, error) {
	var current models.Ticket
	err := r.pool.QueryRow(ctx,
		"SELECT id, title, description, status, priority, created_at, updated_at FROM tickets WHERE id = $1 FOR UPDATE", id,
	).Scan(&current.ID, &current.Title, &current.Description, &current.Status, &current.Priority, &current.CreatedAt, &current.UpdatedAt)
	if err == pgx.ErrNoRows {
		return current, apperror.ErrNotFound
	}
	if err != nil {
		return current, err
	}

	if u.Title != nil {
		current.Title = *u.Title
	}
	if u.Description != nil {
		current.Description = *u.Description
	}
	if u.Status != nil {
		current.Status = *u.Status
	}
	if u.Priority != nil {
		current.Priority = *u.Priority
	}

	err = r.pool.QueryRow(ctx,
		"UPDATE tickets SET title = $1, description = $2, status = $3, priority = $4, updated_at = now() WHERE id = $5 RETURNING updated_at",
		current.Title, current.Description, current.Status, current.Priority, id,
	).Scan(&current.UpdatedAt)
	return current, err
}

func (r *TicketRepository) Delete(ctx context.Context, id int) error {
	tag, err := r.pool.Exec(ctx, "DELETE FROM tickets WHERE id = $1", id)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return apperror.ErrNotFound
	}
	return nil
}

func (r *TicketRepository) AddHistory(ctx context.Context, ticketID int, oldStatus, newStatus string) error {
	_, err := r.pool.Exec(ctx,
		"INSERT INTO ticket_history (ticket_id, old_status, new_status) VALUES ($1, $2, $3)",
		ticketID, oldStatus, newStatus,
	)
	return err
}

func (r *TicketRepository) GetHistory(ctx context.Context, ticketID int) ([]models.TicketHistory, error) {
	rows, err := r.pool.Query(ctx,
		"SELECT id, ticket_id, old_status, new_status, changed_at FROM ticket_history WHERE ticket_id = $1 ORDER BY changed_at DESC",
		ticketID,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var history []models.TicketHistory
	for rows.Next() {
		var h models.TicketHistory
		if err := rows.Scan(&h.ID, &h.TicketID, &h.OldStatus, &h.NewStatus, &h.ChangedAt); err != nil {
			return nil, err
		}
		history = append(history, h)
	}
	return history, rows.Err()
}
