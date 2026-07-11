'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { motion } from 'framer-motion';

export default function AdmissionHero() {
  return (
    <section className="relative min-h-[65vh] flex items-center overflow-hidden" aria-label="Admissions hero">
      {/* Background */}
      <div className="absolute inset-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_138e21c2f-1783566669072.png"
          alt="Horizon EBHS School students receiving diplomas at graduation ceremony in a bright auditorium with family and faculty present"
          fill
          priority
          className="object-cover brightness-[0.4]"
          sizes="100vw" />
        
        {/* Dark scrim for white text */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/65 to-foreground/35" />
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl">
          
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Icon name="ChevronRightIcon" size={14} />
            <span className="text-white">Admissions</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/80 text-white text-xs font-semibold tracking-wider uppercase mb-6 border border-primary/50">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            2026–27 Admissions Open
          </div>

          <h1 className="text-hero-display font-display font-bold text-white mb-6">
            Begin Your<br />Horizon EBHS School Journey
          </h1>

          <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
            We welcome applications from motivated students who are ready to thrive in a challenging, supportive, and inspiring environment. Limited seats available.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#apply-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-foreground font-bold rounded-xl hover:bg-white/90 transition-all shadow-xl hover:scale-105">
              
              Apply Now
              <Icon name="ArrowRightIcon" size={16} />
            </a>
            <a
              href="#process"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/15 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/25 transition-all">
              
              View Process
              <Icon name="ChevronDownIcon" size={16} />
            </a>
          </div>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-6 mt-10">
            {[
            { value: 'Aug 15', label: 'Application Deadline' },
            { value: '5–7 Days', label: 'Decision Timeline' },
            { value: '$1.2M', label: 'Scholarships Available' }]?.
            map((s) =>
            <div key={s?.label} className="glass-card-dark rounded-xl px-4 py-3">
                <div className="font-display font-bold text-white text-lg">{s?.value}</div>
                <div className="text-xs text-white/60">{s?.label}</div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}