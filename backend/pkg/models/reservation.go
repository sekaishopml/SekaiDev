package models

import "time"

type Reservation struct {
	ID        int       `json:"id"`
	Name      string    `json:"name"`
	Email     string    `json:"email"`
	Date      string    `json:"date"`
	TimeSlot  string    `json:"time_slot"`
	PartySize int       `json:"party_size"`
	Status    string    `json:"status"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type ReservationUpdate struct {
	Name      *string `json:"name"`
	Email     *string `json:"email"`
	Date      *string `json:"date"`
	TimeSlot  *string `json:"time_slot"`
	PartySize *int    `json:"party_size"`
	Status    *string `json:"status"`
}

type SlotAvailability struct {
	TimeSlot  string `json:"time_slot"`
	Available int    `json:"available"`
	Total     int    `json:"total"`
}

type AvailabilityResponse struct {
	Date  string             `json:"date"`
	Slots []SlotAvailability `json:"slots"`
}
