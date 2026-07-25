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

type ReservationHandler struct {
	service *services.ReservationService
}

func NewReservationHandler(service *services.ReservationService) *ReservationHandler {
	return &ReservationHandler{service: service}
}

func (h *ReservationHandler) Routes() chi.Router {
	r := chi.NewRouter()
	r.Get("/", h.List)
	r.Post("/", h.Create)
	r.Get("/{id}", h.Get)
	r.Patch("/{id}", h.Update)
	r.Delete("/{id}", h.Delete)
	r.Get("/availability", h.Availability)
	return r
}

func (h *ReservationHandler) List(w http.ResponseWriter, r *http.Request) {
	date := r.URL.Query().Get("date")
	status := r.URL.Query().Get("status")
	reservations, count, err := h.service.List(r.Context(), date, status)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusOK, map[string]interface{}{
		"reservations": reservations,
		"count":        count,
	})
}

func (h *ReservationHandler) Create(w http.ResponseWriter, r *http.Request) {
	var req models.Reservation
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid JSON"))
		return
	}
	res, err := h.service.Create(r.Context(), req)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusCreated, res)
}

func (h *ReservationHandler) Get(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(chi.URLParam(r, "id"))
	if err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid id"))
		return
	}
	res, err := h.service.GetByID(r.Context(), id)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusOK, res)
}

func (h *ReservationHandler) Update(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(chi.URLParam(r, "id"))
	if err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid id"))
		return
	}
	var req models.ReservationUpdate
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		apperror.RespondError(w, apperror.BadRequest("invalid JSON"))
		return
	}
	res, err := h.service.Update(r.Context(), id, req)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusOK, res)
}

func (h *ReservationHandler) Delete(w http.ResponseWriter, r *http.Request) {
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

func (h *ReservationHandler) Availability(w http.ResponseWriter, r *http.Request) {
	date := r.URL.Query().Get("date")
	avail, err := h.service.Availability(r.Context(), date)
	if err != nil {
		apperror.RespondError(w, err)
		return
	}
	apperror.RespondJSON(w, http.StatusOK, avail)
}
