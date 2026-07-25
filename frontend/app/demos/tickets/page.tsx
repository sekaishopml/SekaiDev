'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Skeleton, SkeletonCard } from '@/app/components/Skeleton';
import { FrameCard } from '@/app/components/FrameCard';

interface Ticket {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  created_at: string;
  updated_at: string;
  history?: { id: number; old_status: string; new_status: string; changed_at: string }[];
}

interface TicketListResponse {
  tickets: Ticket[];
  count: number;
}

const statuses = ['open', 'in_progress', 'resolved', 'closed'];
const priorities = ['low', 'medium', 'high'];

export default function TicketsDemoPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Ticket | null>(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'open',
    priority: 'medium',
  });

  async function load() {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (filterStatus) qs.set('status', filterStatus);
      if (search) qs.set('search', search);
      const data = await apiFetch<TicketListResponse>(`/v1/tickets?${qs.toString()}`);
      setTickets(data.tickets);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [filterStatus, search]);

  async function createTicket(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch<Ticket>('/v1/tickets', { method: 'POST', json: form });
    setForm({ title: '', description: '', status: 'open', priority: 'medium' });
    await load();
  }

  async function updateStatus(id: number, status: string) {
    await apiFetch<Ticket>(`/v1/tickets/${id}`, {
      method: 'PATCH',
      json: { status },
    });
    await load();
  }

  async function deleteTicket(id: number) {
    await apiFetch<void>(`/v1/tickets/${id}`, { method: 'DELETE' });
    await load();
  }

  async function viewHistory(t: Ticket) {
    const data = await apiFetch<Ticket>(`/v1/tickets/${t.id}`);
    setSelected(data);
  }

  return (
    <main className="relative z-10 min-h-screen px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-4xl font-bold">Sistema de tickets</h1>
        <p className="mb-8 font-mono text-sm text-gray-400">CRUD completo con historial de estados.</p>

        <FrameCard
          title="Nuevo ticket"
          description="Completa los campos y presiona Crear."
          className="mb-8"
        >
          <form onSubmit={createTicket} className="mt-4 grid gap-4 md:grid-cols-2">
            <input
              placeholder="Título"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
            />
            <input
              placeholder="Descripción"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
            />
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              className="border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
            >
              {priorities.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="border-2 border-white px-6 py-2 font-mono text-sm uppercase text-white transition-colors hover:border-accent hover:bg-accent md:col-span-2"
            >
              Crear ticket
            </button>
          </form>
        </FrameCard>

        <div className="mb-6 flex flex-col gap-4 md:flex-row">
          <input
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-white/20 bg-black px-4 py-2 text-white outline-none focus:border-accent"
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

        {loading ? (
          <Skeleton rows={5} />
        ) : (
          <div className="space-y-4">
            {tickets.map((t) => (
              <div
                key={t.id}
                className="flex flex-col gap-3 border border-white/20 bg-dark-900/80 p-4 md:flex-row md:items-center"
              >
                <div className="flex-1">
                  <p className="font-bold">{t.title}</p>
                  <p className="text-sm text-gray-400">{t.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={t.status}
                    onChange={(e) => updateStatus(t.id, e.target.value)}
                    className="border border-white/20 bg-black px-2 py-1 text-sm text-white outline-none focus:border-accent"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <span className="font-mono text-xs uppercase text-accent">{t.priority}</span>
                  <button
                    onClick={() => viewHistory(t)}
                    className="text-sm underline hover:text-accent"
                  >
                    Historial
                  </button>
                  <button
                    onClick={() => deleteTicket(t.id)}
                    className="text-sm text-red-400 hover:text-red-300"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
            {tickets.length === 0 && <p className="text-gray-500">Sin tickets.</p>}
          </div>
        )}

        {selected && (
          <div className="mt-8 border border-accent/30 bg-dark-900/80 p-6">
            <h3 className="mb-4 text-xl font-bold">Historial de #{selected.id}</h3>
            {selected.history && selected.history.length > 0 ? (
              <ul className="space-y-2">
                {selected.history.map((h) => (
                  <li key={h.id} className="font-mono text-sm text-gray-300">
                    {new Date(h.changed_at).toLocaleString()}: {h.old_status || '—'} → {h.new_status}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">Sin historial.</p>
            )}
            <button
              onClick={() => setSelected(null)}
              className="mt-4 text-sm underline hover:text-accent"
            >
              Cerrar
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
