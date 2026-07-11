'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { partnerLogos } from '@/data/school';

export default function PartnerLogos() {
  return (
    <section className="py-16 bg-muted border-y border-border" aria-label="Partner organizations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-10"
        >
          Proud Partners & Accreditations
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
          {partnerLogos?.map((logo, i) => (
            <motion.div
              key={logo?.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-card transition-all group"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">{logo?.initial}</span>
              </div>
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{logo?.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}