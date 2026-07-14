'use client';

import React from 'react';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { historyTimeline } from '@/data/school';

export default function SchoolHistory() {
  return (
    <section className="section-pad bg-muted overflow-hidden" id="history">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Journey"
          title="26 Years of Building Excellence"
          description="From a small school with 120 students to California's premier K-12 institution — our history is one of continuous growth and unwavering commitment."
          centered
        />

        {/* Alternating timeline — NOT a numbered vertical list */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/50 to-primary/20 -translate-x-px" />

          <div className="space-y-10">
            {historyTimeline?.map((item, i) => (
              <motion.div
                key={item?.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`flex flex-col md:flex-row gap-6 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content card */}
                <div className="flex-1 max-w-sm">
                  <div className={`bg-card border border-border rounded-2xl p-6 shadow-card ${i % 2 === 1 ? 'md:text-right' : ''}`}>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-3">
                      {item?.year}
                    </div>
                    <h3 className="font-display font-bold text-foreground mb-2">{item?.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item?.description}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-5 h-5 rounded-full bg-primary border-4 border-white shadow-lg shrink-0 z-10" />

                {/* Spacer */}
                <div className="flex-1 max-w-sm hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}