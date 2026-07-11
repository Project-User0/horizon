'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({ eyebrow, title, description, centered = false, light = false }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`${centered ? 'text-center' : ''} mb-12 lg:mb-16`}
    >
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${
          light
            ? 'bg-white/15 text-white border border-white/20' :'bg-primary/10 text-primary border border-primary/20'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${light ? 'bg-white' : 'bg-primary'}`} />
          {eyebrow}
        </div>
      )}
      <h2 className={`text-section-heading font-display font-bold tracking-tight ${light ? 'text-white' : 'text-foreground'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed max-w-2xl ${centered ? 'mx-auto' : ''} ${
          light ? 'text-white/70' : 'text-muted-foreground'
        }`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}