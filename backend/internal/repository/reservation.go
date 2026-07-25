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

type ReservationRepository struct {
	pool *pgxpool.Pool
}

func NewReservationRepository(pool *pgxpool.Pool) *ReservationRepository {
	return &ReservationRepository{pool: pool}
}

func (r *ReservationRepository) List(ctx context.Context, date, status string) ([]models.Reservation, int, error) {
	where := []string{"1=1"}
	args := []interface{}{}
	argCount := 1

	if date != "" {
		where = append(where, fmt.Sprintf("date = $%d", argCount))
		args = append(args, date)
		argCount++
	}
	if status != "" {
		where = append(where, fmt.Sprintf("status = $%d", argCount))
		args = append(args, status)
		argCount++
	}

	query := "SELECT id, name, email, date, time_slot, party_size, status, created_at, updated_at FROM reservations WHERE " + strings.Join(where, " AND ") + " ORDER BY date, time_slot, created_at DESC"
	rows, err := r.pool.Query(ctx, query, args...)
	if err != nil {
		return nil, 0, err
	}
	defer rows.Close()

	reservations := []models.Reservation{}
	for rows.Next() {
		var res models.Reservation
		if err := rows.Scan(&res.ID, &res.Name, &res.Email, &res.Date, &res.TimeSlot, &res.PartySize, &res.Status, &res.CreatedAt, &res.UpdatedAt); err != nil {
			return nil, 0, err
		}
		reservations = append(reservations, res)
	}
	if err := rows.Err(); err != nil {
		return nil, 0, err
	}
	return reservations, len(reservations), nil
}

func (r *ReservationRepository) Create(ctx context.Context, res models.Reservation) (models.Reservation, error) {
	err := r.pool.QueryRow(ctx,
		"INSERT INTO reservations (name, email, date, time_slot, party_size, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, created_at, updated_at",
		res.Name, res.Email, res.Date, res.TimeSlot, res.PartySize, res.Status,
	).Scan(&res.ID, &res.CreatedAt, &res.UpdatedAt)
	return res, err
}

func (r *ReservationRepository) GetByID(ctx context.Context, id int) (models.Reservation, error) {
	var res models.Reservation
	err := r.pool.QueryRow(ctx,
		"SELECT id, name, email, date, time_slot, party_size, status, created_at, updated_at FROM reservations WHERE id = $1", id,
	).Scan(&res.ID, &res.Name, &res.Email, &res.Date, &res.TimeSlot, &res.PartySize, &res.Status, &res.CreatedAt, &res.UpdatedAt)
	if err == pgx.ErrNoRows {
		return res, apperror.ErrNotFound
	}
	return res, err
}

func (r *ReservationRepository) Update(ctx context.Context, id int, u models.ReservationUpdate) (models.Reservation, error) {
	var current models.Reservation
	err := r.pool.QueryRow(ctx,
		"SELECT id, name, email, date, time_slot, party_size, status, created_at, updated_at FROM reservations WHERE id = $1 FOR UPDATE", id,
	).Scan(&current.ID, &current.Name, &current.Email, &current.Date, &current.TimeSlot, &current.PartySize, &current.Status, &current.CreatedAt, &current.UpdatedAt)
	if err == pgx.ErrNoRows {
		return current, apperror.ErrNotFound
	}
	if err != nil {
		return current, err
	}

	if u.Name != nil {
		current.Name = *u.Name
	}
	if u.Email != nil {
		current.Email = *u.Email
	}
	if u.Date != nil {
		current.Date = *u.Date
	}
	if u.TimeSlot != nil {
		current.TimeSlot = *u.TimeSlot
	}
	if u.PartySize != nil {
		current.PartySize = *u.PartySize
	}
	if u.Status != nil {
		current.Status = *u.Status
	}

	err = r.pool.QueryRow(ctx,
		"UPDATE reservations SET name = $1, email = $2, date = $3, time_slot = $4, party_size = $5, status = $6, updated_at = now() WHERE id = $7 RETURNING updated_at",
		current.Name, current.Email, current.Date, current.TimeSlot, current.PartySize, current.Status, id,
	).Scan(&current.UpdatedAt)
	return current, err
}

func (r *ReservationRepository) Delete(ctx context.Context, id int) error {
	tag, err := r.pool.Exec(ctx, "DELETE FROM reservations WHERE id = $1", id)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return apperror.ErrNotFound
	}
	return nil
}

func (r *ReservationRepository) CountBySlot(ctx context.Context, date, timeSlot string, excludeID *int) (int, error) {
	args := []interface{}{date, timeSlot}
	query := "SELECT COALESCE(SUM(party_size), 0) FROM reservations WHERE date = $1 AND time_slot = $2 AND status IN ('pending', 'confirmed')"
	if excludeID != nil {
		query += " AND id <> $3"
		args = append(args, *excludeID)
	}

	var count int
	err := r.pool.QueryRow(ctx, query, args...).Scan(&count)
	return count, err
}
