'use client';

import { motion } from 'framer-motion';
import { FrameCard } from '@/app/components/FrameCard';

const services = [
  {
    title: 'Seguridad',
    description:
      'Auditorías, hardening, controles de acceso y monitorización para proteger tus sistemas críticos.',
    tags: ['ciberseguridad', 'hardening', 'monitoreo'],
    details: 'Cumplimiento, pentesting y arquitectura defensiva.',
  },
  {
    title: 'Apps móviles',
    description:
      'Aplicaciones nativas e híbridas con alto rendimiento, UX pulida y backends escalables.',
    tags: ['iOS', 'Android', 'React Native'],
    details: 'Desde el concepto hasta la publicación en tiendas.',
  },
  {
    title: 'Software contable',
    description:
      'Sistemas de facturación electrónica, reportes fiscales, conciliación y automatización contable.',
    tags: ['facturación', 'reportes', 'automatización'],
    details: 'Integración con entidades fiscales y bancos.',
  },
  {
    title: 'Comercios y restaurantes',
    description:
      'POS, gestión de inventario, reservas, pedidos y control de mesas adaptados a tu operación.',
    tags: ['POS', 'inventario', 'reservas'],
    details: 'Rápido, fiable y listo para alta demanda.',
  },
];

export function Services() {
  return (
    <section id="servicios" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-2 font-mono text-sm uppercase tracking-widest text-accent">Servicios</p>
          <h2 className="text-3xl font-bold md:text-5xl">Lo que construimos</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <FrameCard {...s} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
