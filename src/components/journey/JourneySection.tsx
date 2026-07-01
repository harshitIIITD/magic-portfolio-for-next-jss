'use client';

import React from 'react';
import { CloudEffect } from './CloudEffect';

interface JourneySectionProps {
  id: string;
  number: string;
  subtitle: string;
  title: string;
  description: string;
  gradient: string;
  textColor: string;
  align?: 'left' | 'right';
  children?: React.ReactNode;
}

export function JourneySection({
  id,
  number,
  subtitle,
  title,
  description,
  gradient,
  textColor,
  align = 'left',
  children,
}: JourneySectionProps) {
  const alignClass = align === 'right' ? 'justify-end' : 'justify-start';

  return (
    <section
      id={id}
      className={`relative min-h-screen flex items-center overflow-hidden px-[7vw] py-[8vh] ${alignClass}`}
      style={{
        background: gradient,
        color: textColor,
      }}
    >
      <CloudEffect width="210px" height="75px" top="20%" left="65%" />

      <div className="relative z-30 max-w-[640px] p-12 rounded-sm backdrop-blur-md bg-white/10 border border-white/20">
        <div className="text-xs uppercase tracking-widest opacity-75 mb-4">
          {number}
        </div>

        <h2 className="text-4xl font-semibold italic mb-6 leading-tight">
          {title}
        </h2>

        <div className="w-14 h-px bg-current opacity-50 my-4" />

        <p className="text-lg leading-relaxed max-w-prose opacity-90">
          {description}
        </p>

        {children}
      </div>
    </section>
  );
}
