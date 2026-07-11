'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { motion } from 'framer-motion';

export default function AdmissionCTABanner() {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-white -translate-x-1/3 translate-y-1/3" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-semibold tracking-wider uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Limited Seats Available
          </div>

          <h2 className="text-section-heading font-display font-bold text-white mb-6">
            Ready to Give Your Child<br />an Extraordinary Education?
          </h2>

          <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
            Join the Horizon EBHS School family today. Our admissions team is here to guide you every step of the way — from your first inquiry to your child's first day of class.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#apply-form"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-foreground font-bold rounded-xl hover:bg-white/90 transition-all shadow-xl hover:scale-105"
            >
              Apply Now
              <Icon name="ArrowRightIcon" size={16} />
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/15 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/25 transition-all backdrop-blur-sm"
            >
              Schedule a Campus Tour
              <Icon name="MapPinIcon" size={16} />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-8 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <Icon name="PhoneIcon" size={16} className="text-white/60" />
              +977 076550110
            </div>
            <div className="flex items-center gap-2">
              <Icon name="EnvelopeIcon" size={16} className="text-white/60" />
              admissions@horizonebhss.edu
            </div>
            <div className="flex items-center gap-2">
              <Icon name="ClockIcon" size={16} className="text-white/60" />
              Sun–Fri, 10 AM – 4 PM
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}