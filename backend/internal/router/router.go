package router

import (
	"github.com/go-chi/chi/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/sekaishopml/SekaiDev/backend/internal/config"
	"github.com/sekaishopml/SekaiDev/backend/internal/handlers"
	"github.com/sekaishopml/SekaiDev/backend/internal/middleware"
	"github.com/sekaishopml/SekaiDev/backend/internal/repository"
	"github.com/sekaishopml/SekaiDev/backend/internal/services"
)

func New(cfg config.Config, pool *pgxpool.Pool) chi.Router {
	r := chi.NewRouter()

	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(middleware.CORS(cfg.FrontendURL))

	r.Get("/api/health", handlers.NewHealthHandler().GetHealth)

	r.Route("/api/v1", func(r chi.Router) {
		r.Use(middleware.RateLimit)

		ticketRepo := repository.NewTicketRepository(pool)
		ticketService := services.NewTicketService(ticketRepo)
		ticketHandler := handlers.NewTicketHandler(ticketService)
		r.Mount("/tickets", ticketHandler.Routes())

		reservationRepo := repository.NewReservationRepository(pool)
		reservationService := services.NewReservationService(reservationRepo)
		reservationHandler := handlers.NewReservationHandler(reservationService)
		r.Mount("/reservations", reservationHandler.Routes())

		contactRepo := repository.NewContactRepository(pool)
		contactService := services.NewContactService(contactRepo)
		contactHandler := handlers.NewContactHandler(contactService)
		r.Mount("/contact", contactHandler.Routes())
	})

	return r
}
