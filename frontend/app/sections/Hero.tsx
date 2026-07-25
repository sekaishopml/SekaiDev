'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

const HeroScene = dynamic(() => import('@/app/components/HeroScene').then((m) => m.HeroScene), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-32 w-32 animate-pulse rounded-full bg-white/10" />
    </div>
  ),
});

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <HeroScene />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 max-w-4xl px-6 text-center"
      >
        <p className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-accent">
          SekaiDev
        </p>
        <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
          Desarrollo de software a la medida
        </h1>
        <p className="mb-8 text-lg text-gray-300 md:text-xl">
          Seguridad, apps móviles, software contable y POS para comercios y restaurantes.
        </p>
        <a
          href="#contacto"
          className="inline-block border-2 border-white px-8 py-3 font-mono text-sm uppercase tracking-wider text-white transition-colors hover:border-accent hover:bg-accent hover:text-white"
        >
          Hablemos de tu proyecto
        </a>
      </motion.div>
    </section>
  );
}
