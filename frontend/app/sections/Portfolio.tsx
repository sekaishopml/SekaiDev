'use client';

import { motion } from 'framer-motion';
import { FrameCard } from '@/app/components/FrameCard';

const cases = [
  {
    title: 'Plataforma de seguridad bancaria',
    description: 'Sistema de detección de intrusiones y trazabilidad de accesos.',
    tags: ['seguridad', 'Go', 'PostgreSQL'],
    details: 'Reducción del 70% en incidentes de acceso no autorizado.',
  },
  {
    title: 'App de entregas a domicilio',
    description: 'Ruta optimizada, pagos integrados y seguimiento en tiempo real.',
    tags: ['mobile', 'Node', 'Maps'],
    details: '40% más eficiencia en repartos.',
  },
  {
    title: 'Suite contable cloud',
    description: 'Facturación, gastos, reportes y conciliación bancaria.',
    tags: ['contable', 'React', 'API'],
    details: 'Procesamiento de +10k facturas mensuales.',
  },
  {
    title: 'POS para cadena de restaurantes',
    description: 'Pedidos, mesas, cocina y reportes en 25 sucursales.',
    tags: ['POS', 'restaurante', 'local'],
    details: 'Tiempo de venta reducido a 20 segundos.',
  },
];

export function Portfolio() {
  return (
    <section id="portafolio" className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-2 font-mono text-sm uppercase tracking-widest text-accent">Portafolio</p>
          <h2 className="text-3xl font-bold md:text-5xl">Casos de uso</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <FrameCard {...c} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
