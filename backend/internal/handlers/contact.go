package handlers

import (
	"encoding/json"
	"net/http"

	"github.com/go-chi/chi/v5"

	"github.com/sekaishopml/SekaiDev/backend/internal/services"
	"github.com/sekaishopml/SekaiDev/backend/pkg/apperror"
	"github.com/sekaishopml/SekaiDev/backend/pkg/models"
)

type ContactHandler struct {
	service *services.ContactService
}

func NewContactHandler(service *services.ContactService) *ContactHandler {
	return &ContactHandler{service: service}
}

func (h *ContactHandler) Routes() chi.Router {
	r := chi.NewRouter()
	r.Post("/", h.Create)
	return r
}

func (h *ContactHandler) Create(w http.ResponseWriter, r *http.Request) {
	var req models.Contact
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid JSON"))
		return
	}
	contact, err := h.service.Create(r.Context(), req)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusCreated, map[string]interface{}{
		"id":         contact.ID,
		"created_at": contact.CreatedAt,
	})
}
