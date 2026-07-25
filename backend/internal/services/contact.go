package services

import (
	"context"
	"strings"

	"github.com/sekaishopml/SekaiDev/backend/internal/repository"
	"github.com/sekaishopml/SekaiDev/backend/pkg/apperror"
	"github.com/sekaishopml/SekaiDev/backend/pkg/models"
)

type ContactService struct {
	repo *repository.ContactRepository
}

func NewContactService(repo *repository.ContactRepository) *ContactService {
	return &ContactService{repo: repo}
}

func (s *ContactService) Create(ctx context.Context, c models.Contact) (models.Contact, error) {
	c.Name = strings.TrimSpace(c.Name)
	c.Email = strings.TrimSpace(c.Email)
	c.Message = strings.TrimSpace(c.Message)
	if c.Name == "" || c.Email == "" || c.Message == "" {
		return c, apperror.BadRequest("name, email and message are required")
	}
	return s.repo.Create(ctx, c)
}
