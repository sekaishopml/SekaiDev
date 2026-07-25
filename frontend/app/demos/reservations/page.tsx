'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Skeleton } from '@/app/components/Skeleton';
import { FrameCard } from '@/app/components/FrameCard';

interface Reservation {
  id: number;
  name: string;
  email: string;
  date: string;
  time_slot: string;
  party_size: number;
  status: string;
  created_at: string;
  updated_at: string;
}

interface AvailabilityResponse {
  date: string;
  slots: { time_slot: string; available: number; total: number }[];
}

const statuses = ['pending', 'confirmed', 'cancelled'];
const timeSlots = ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'];

export default function ReservationsDemoPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [date, setDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [filterStatus, setFilterStatus] = useState('');
  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    time_slot: '13:00',
    party_size: 2,
    status: 'pending',
  });

  async function load() {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (date) qs.set('date', date);
      if (filterStatus) qs.set('status', filterStatus);
      const data = await apiFetch<{ reservations: Reservation[]; count: number }>(
        `/v1/reservations?${qs.toString()}`
      );
      setReservations(data.reservations);
      const avail = await apiFetch<AvailabilityResponse>(`/v1/reservations/availability?date=${date}`);
      setAvailability(avail);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [date, filterStatus]);

  async function createReservation(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch<Reservation>('/v1/reservations', { method: 'POST', json: form });
    setForm({
      name: '',
      email: '',
      date: form.date,
      time_slot: '13:00',
      party_size: 2,
      status: 'pending',
    });
    await load();
  }

  async function updateStatus(id: number, status: string) {
    await apiFetch<Reservation>(`/v1/reservations/${id}`, { method: 'PATCH', json: { status } });
    await load();
  }

  async function deleteReservation(id: number) {
    await apiFetch<void>(`/v1/reservations/${id}`, { method: 'DELETE' });
    await load();
  }

  return (
    <main className="relative z-10 min-h-screen px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-4xl font-bold">Sistema de reservas</h1>
        <p className="mb-8 font-mono text-sm text-gray-400">
          Calendario, disponibilidad y confirmación en tiempo real.
        </p>

        <FrameCard
          title="Nueva reserva"
          description="Selecciona fecha, franja y cantidad de personas."
          className="mb-8"
        >
          <form onSubmit={createReservation} className="mt-4 grid gap-4 md:grid-cols-2">
            <input
              placeholder="Nombre"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
            />
            <input
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
            />
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
              className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
            />
            <select
              value={form.time_slot}
              onChange={(e) => setForm({ ...form, time_slot: e.target.value })}
              className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
            >
              {timeSlots.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              max={10}
              value={form.party_size}
              onChange={(e) => setForm({ ...form, party_size: Number(e.target.value) })}
              className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="border-2 border-white px-6 py-2 font-mono text-sm uppercase text-white transition-colors hover:border-accent hover:bg-accent md:col-span-2"
            >
              Crear reserva
            </button>
          </form>
        </FrameCard>

        <div className="mb-6 flex flex-col gap-4 md:flex-row">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
          >
            <option value="">Todos los estados</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {availability && (
          <div className="mb-8 grid grid-cols-3 gap-3 md:grid-cols-6">
            {availability.slots.map((slot) => (
              <div
                key={slot.time_slot}
                className={`border p-3 text-center ${
                  slot.available > 0 ? 'border-white/20' : 'border-red-900/50 opacity-50'
                }`}
              >
                <p className="font-mono text-xs text-accent">{slot.time_slot}</p>
                <p className="text-lg font-bold">{slot.available}</p>
                <p className="text-xs text-gray-500">disponibles</p>
              </div>
            ))}
          </div>
        )}

        {loading ? (
          <Skeleton rows={5} />
        ) : (
          <div className="space-y-4">
            {reservations.map((r) => (
              <div
                key={r.id}
                className="flex flex-col gap-3 border border-white/20 bg-dark-900/80 p-4 md:flex-row md:items-center"
              >
                <div className="flex-1">
                  <p className="font-bold">
                    {r.name} — {r.date} {r.time_slot}
                  </p>
                  <p className="text-sm text-gray-400">
                    {r.email} · {r.party_size} personas
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={r.status}
                    onChange={(e) => updateStatus(r.id, e.target.value)}
                    className="border border-white/20 bg-black px-2 py-1 text-sm text-white outline-none focus:border-accent"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => deleteReservation(r.id)}
                    className="text-sm text-red-400 hover:text-red-300"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
            {reservations.length === 0 && <p className="text-gray-500">Sin reservas.</p>}
          </div>
        )}
      </div>
    </main>
  );
}
