package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/go-chi/chi/v5"

	"github.com/sekaishopml/SekaiDev/backend/internal/services"
	"github.com/sekaishopml/SekaiDev/backend/pkg/apperror"
	"github.com/sekaishopml/SekaiDev/backend/pkg/models"
)

type TicketHandler struct {
	service *services.TicketService
}

func NewTicketHandler(service *services.TicketService) *TicketHandler {
	return &TicketHandler{service: service}
}

func (h *TicketHandler) Routes() chi.Router {
	r := chi.NewRouter()
	r.Get("/", h.List)
	r.Post("/", h.Create)
	r.Get("/{id}", h.Get)
	r.Patch("/{id}", h.Update)
	r.Delete("/{id}", h.Delete)
	return r
}

func (h *TicketHandler) List(w http.ResponseWriter, r *http.Request) {
	status := r.URL.Query().Get("status")
	search := r.URL.Query().Get("search")
	tickets, count, err := h.service.List(r.Context(), status, search)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusOK, map[string]interface{}{
		"tickets": tickets,
		"count":   count,
	})
}

func (h *TicketHandler) Create(w http.ResponseWriter, r *http.Request) {
	var req models.Ticket
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid JSON"))
		return
	}
	ticket, err := h.service.Create(r.Context(), req)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusCreated, ticket)
}

func (h *TicketHandler) Get(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(chi.URLParam(r, "id"))
	if err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid id"))
		return
	}
	ticket, err := h.service.GetByID(r.Context(), id)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusOK, ticket)
}

func (h *TicketHandler) Update(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(chi.URLParam(r, "id"))
	if err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid id"))
		return
	}
	var req models.TicketUpdate
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid JSON"))
		return
	}
	ticket, err := h.service.Update(r.Context(), id, req)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusOK, ticket)
}

func (h *TicketHandler) Delete(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(chi.URLParam(r, "id"))
	if err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid id"))
		return
	}
	if err := h.service.Delete(r.Context(), id); err != nil {
		apperror.RespondError(w, err)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}
