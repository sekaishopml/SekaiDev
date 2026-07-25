'use client';

import { motion } from 'framer-motion';
import { FrameCard } from '@/app/components/FrameCard';

const demos = [
  {
    title: 'Sistema de tickets',
    description:
      'Crea, asigna estados y consulta el historial de cambios en tiempo real.',
    tags: ['CRUD', 'historial', 'filtros'],
    details: 'Prueba esta función en vivo',
    href: '/demos/tickets',
  },
  {
    title: 'Sistema de reservas',
    description:
      'Selecciona fecha, revisa disponibilidad por franja y confirma mesas.',
    tags: ['calendario', 'disponibilidad', 'confirmación'],
    details: 'Prueba esta función en vivo',
    href: '/demos/reservations',
  },
];

export function MiniDemos() {
  return (
    <section id="demos" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-2 font-mono text-sm uppercase tracking-widest text-accent">Demos</p>
          <h2 className="text-3xl font-bold md:text-5xl">Prueba en vivo</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {demos.map((demo, i) => (
            <motion.div
              key={demo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <FrameCard {...demo}>
                <span className="inline-block bg-accent/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-accent">
                  Prueba esta función en vivo
                </span>
              </FrameCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
