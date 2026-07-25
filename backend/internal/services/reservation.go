package services

import (
	"context"
	"strings"
	"time"

	"github.com/sekaishopml/SekaiDev/backend/internal/repository"
	"github.com/sekaishopml/SekaiDev/backend/pkg/apperror"
	"github.com/sekaishopml/SekaiDev/backend/pkg/models"
)

type ReservationService struct {
	repo *repository.ReservationRepository
}

func NewReservationService(repo *repository.ReservationRepository) *ReservationService {
	return &ReservationService{repo: repo}
}

var validReservationStatuses = map[string]bool{
	"pending": true, "confirmed": true, "cancelled": true,
}

var defaultSlots = []string{"09:00", "11:00", "13:00", "15:00", "17:00", "19:00"}

const slotCapacity = 10

func (s *ReservationService) List(ctx context.Context, date, status string) ([]models.Reservation, int, error) {
	return s.repo.List(ctx, date, status)
}

func (s *ReservationService) Create(ctx context.Context, res models.Reservation) (models.Reservation, error) {
	res.Name = strings.TrimSpace(res.Name)
	res.Email = strings.TrimSpace(res.Email)
	if res.Name == "" || res.Email == "" {
		return res, apperror.BadRequest("name and email are required")
	}
	if res.Date == "" || res.TimeSlot == "" {
		return res, apperror.BadRequest("date and time_slot are required")
	}
	if _, err := time.Parse("2006-01-02", res.Date); err != nil {
		return res, apperror.BadRequest("invalid date format")
	}
	if res.PartySize <= 0 {
		return res, apperror.BadRequest("party_size must be greater than 0")
	}
	if res.Status == "" {
		res.Status = "pending"
	}
	if !validReservationStatuses[res.Status] {
		return res, apperror.BadRequest("invalid status")
	}
	if res.Status != "cancelled" {
		if err := s.checkCapacity(ctx, res.Date, res.TimeSlot, res.PartySize, nil); err != nil {
			return res, err
		}
	}
	return s.repo.Create(ctx, res)
}

func (s *ReservationService) GetByID(ctx context.Context, id int) (models.Reservation, error) {
	return s.repo.GetByID(ctx, id)
}

func (s *ReservationService) Update(ctx context.Context, id int, u models.ReservationUpdate) (models.Reservation, error) {
	current, err := s.repo.GetByID(ctx, id)
	if err != nil {
		return current, err
	}
	if u.Status != nil && !validReservationStatuses[*u.Status] {
		return current, apperror.BadRequest("invalid status")
	}

	date := current.Date
	timeSlot := current.TimeSlot
	partySize := current.PartySize
	status := current.Status
	if u.Date != nil {
		if _, err := time.Parse("2006-01-02", *u.Date); err != nil {
			return current, apperror.BadRequest("invalid date format")
		}
		date = *u.Date
	}
	if u.TimeSlot != nil {
		timeSlot = *u.TimeSlot
	}
	if u.PartySize != nil {
		if *u.PartySize <= 0 {
			return current, apperror.BadRequest("party_size must be greater than 0")
		}
		partySize = *u.PartySize
	}
	if u.Status != nil {
		status = *u.Status
	}

	if status != "cancelled" {
		if err := s.checkCapacity(ctx, date, timeSlot, partySize, &id); err != nil {
			return current, err
		}
	}
	return s.repo.Update(ctx, id, u)
}

func (s *ReservationService) Delete(ctx context.Context, id int) error {
	return s.repo.Delete(ctx, id)
}

func (s *ReservationService) Availability(ctx context.Context, date string) (models.AvailabilityResponse, error) {
	if date == "" {
		return models.AvailabilityResponse{}, apperror.BadRequest("date is required")
	}
	if _, err := time.Parse("2006-01-02", date); err != nil {
		return models.AvailabilityResponse{}, apperror.BadRequest("invalid date format")
	}

	slots := make([]models.SlotAvailability, 0, len(defaultSlots))
	for _, slot := range defaultSlots {
		used, err := s.repo.CountBySlot(ctx, date, slot, nil)
		if err != nil {
			return models.AvailabilityResponse{}, err
		}
		slots = append(slots, models.SlotAvailability{
			TimeSlot:  slot,
			Available: max(0, slotCapacity-used),
			Total:     slotCapacity,
		})
	}
	return models.AvailabilityResponse{Date: date, Slots: slots}, nil
}

func (s *ReservationService) checkCapacity(ctx context.Context, date, timeSlot string, partySize int, excludeID *int) error {
	used, err := s.repo.CountBySlot(ctx, date, timeSlot, excludeID)
	if err != nil {
		return err
	}
	if used+partySize > slotCapacity {
		return apperror.BadRequest("time slot capacity exceeded")
	}
	return nil
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}
