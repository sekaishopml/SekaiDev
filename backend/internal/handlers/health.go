package handlers

import (
	"net/http"

	"github.com/sekaishopml/SekaiDev/backend/pkg/apperror"
)

type HealthHandler struct{}

func NewHealthHandler() *HealthHandler {
	return &HealthHandler{}
}

func (h *HealthHandler) GetHealth(w http.ResponseWriter, r *http.Request) {
	apperror.RespondJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}
