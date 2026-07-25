'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FrameCardProps {
  title: string;
  description: string;
  tags?: string[];
  details?: string;
  children?: ReactNode;
  href?: string;
  className?: string;
}

export function FrameCard({
  title,
  description,
  tags,
  details,
  children,
  href,
  className,
}: FrameCardProps) {
  const Wrapper = href ? motion.a : motion.div;

  return (
    <Wrapper
      href={href}
      whileHover={{ scale: 1.01 }}
      className={cn(
        'group relative overflow-hidden rounded-none border-4 border-white bg-dark-950/80 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        className
      )}
      tabIndex={href ? 0 : undefined}
      aria-label={href ? `Ir a ${title}` : undefined}
    >
      {/* Corner brackets */}
      <span className="pointer-events-none absolute -top-0.5 -left-0.5 block h-4 w-4 origin-top-left scale-0 border-l-2 border-t-2 border-accent transition-transform duration-500 group-hover:scale-100" />
      <span className="pointer-events-none absolute -top-0.5 -right-0.5 block h-4 w-4 origin-top-right scale-0 border-r-2 border-t-2 border-accent transition-transform duration-500 group-hover:scale-100" />
      <span className="pointer-events-none absolute -bottom-0.5 -left-0.5 block h-4 w-4 origin-bottom-left scale-0 border-b-2 border-l-2 border-accent transition-transform duration-500 group-hover:scale-100" />
      <span className="pointer-events-none absolute -bottom-0.5 -right-0.5 block h-4 w-4 origin-bottom-right scale-0 border-b-2 border-r-2 border-accent transition-transform duration-500 group-hover:scale-100" />

      <div className="transition-transform duration-500 group-hover:-translate-y-1">
        {tags && tags.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs uppercase tracking-wider text-accent"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h3 className="mb-2 font-sans text-2xl font-bold text-white">{title}</h3>
        <p className="mb-4 leading-relaxed text-gray-300">{description}</p>

        {children}

        {details && (
          <p className="mt-4 translate-y-2 opacity-0 text-sm text-gray-400 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            {details}
          </p>
        )}
      </div>
    </Wrapper>
  );
}
