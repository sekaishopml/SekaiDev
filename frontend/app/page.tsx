'use client';

import { Hero } from '@/app/sections/Hero';
import { Services } from '@/app/sections/Services';
import { MiniDemos } from '@/app/sections/MiniDemos';
import { Portfolio } from '@/app/sections/Portfolio';
import { Contact } from '@/app/sections/Contact';

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Services />
      <MiniDemos />
      <Portfolio />
      <Contact />
    </main>
  );
}
