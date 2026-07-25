package services

import (
	"context"
	"strings"

	"github.com/sekaishopml/SekaiDev/backend/internal/repository"
	"github.com/sekaishopml/SekaiDev/backend/pkg/apperror"
	"github.com/sekaishopml/SekaiDev/backend/pkg/models"
)

type TicketService struct {
	repo *repository.TicketRepository
}

func NewTicketService(repo *repository.TicketRepository) *TicketService {
	return &TicketService{repo: repo}
}

var validTicketStatuses = map[string]bool{
	"open": true, "in_progress": true, "resolved": true, "closed": true,
}
var validPriorities = map[string]bool{
	"low": true, "medium": true, "high": true,
}

func (s *TicketService) List(ctx context.Context, status, search string) ([]models.Ticket, int, error) {
	return s.repo.List(ctx, status, search)
}

func (s *TicketService) Create(ctx context.Context, t models.Ticket) (models.Ticket, error) {
	t.Title = strings.TrimSpace(t.Title)
	if t.Title == "" {
		return t, apperror.BadRequest("title is required")
	}
	if t.Status == "" {
		t.Status = "open"
	}
	if !validTicketStatuses[t.Status] {
		return t, apperror.BadRequest("invalid status")
	}
	if t.Priority == "" {
		t.Priority = "medium"
	}
	if !validPriorities[t.Priority] {
		return t, apperror.BadRequest("invalid priority")
	}
	return s.repo.Create(ctx, t)
}

func (s *TicketService) GetByID(ctx context.Context, id int) (models.Ticket, error) {
	t, err := s.repo.GetByID(ctx, id)
	if err != nil {
		return t, err
	}
	history, err := s.repo.GetHistory(ctx, id)
	if err != nil {
		return t, err
	}
	t.History = history
	return t, nil
}

func (s *TicketService) Update(ctx context.Context, id int, u models.TicketUpdate) (models.Ticket, error) {
	current, err := s.repo.GetByID(ctx, id)
	if err != nil {
		return current, err
	}
	if u.Status != nil && !validTicketStatuses[*u.Status] {
		return current, apperror.BadRequest("invalid status")
	}
	if u.Priority != nil && !validPriorities[*u.Priority] {
		return current, apperror.BadRequest("invalid priority")
	}

	updated, err := s.repo.Update(ctx, id, u)
	if err != nil {
		return updated, err
	}
	if u.Status != nil && *u.Status != current.Status {
		if err := s.repo.AddHistory(ctx, id, current.Status, *u.Status); err != nil {
			return updated, err
		}
	}
	return s.GetByID(ctx, id)
}

func (s *TicketService) Delete(ctx context.Context, id int) error {
	return s.repo.Delete(ctx, id)
}
