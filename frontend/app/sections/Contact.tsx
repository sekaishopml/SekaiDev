'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { apiFetch } from '@/lib/api';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      await apiFetch('/v1/contact', { method: 'POST', json: form });
      setStatus('ok');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Error al enviar');
    }
  }

  return (
    <section id="contacto" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-2 font-mono text-sm uppercase tracking-widest text-accent">Contacto</p>
          <h2 className="text-3xl font-bold md:text-5xl">Hablemos</h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-6 border-2 border-white/20 bg-dark-900/80 p-8"
        >
          <div>
            <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase text-gray-400">
              Nombre
            </label>
            <input
              id="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-white/20 bg-black px-4 py-3 text-white outline-none transition-colors focus:border-accent"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase text-gray-400">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-white/20 bg-black px-4 py-3 text-white outline-none transition-colors focus:border-accent"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase text-gray-400">
              Mensaje
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full border border-white/20 bg-black px-4 py-3 text-white outline-none transition-colors focus:border-accent"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full border-2 border-white bg-white px-6 py-3 font-mono text-sm uppercase tracking-wider text-black transition-colors hover:border-accent hover:bg-accent hover:text-white disabled:opacity-50"
          >
            {status === 'loading' ? 'Enviando...' : 'Enviar mensaje'}
          </button>
          {status === 'ok' && (
            <p className="font-mono text-sm text-accent">Mensaje enviado correctamente.</p>
          )}
          {status === 'error' && (
            <p className="font-mono text-sm text-red-400">{errorMsg}</p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
