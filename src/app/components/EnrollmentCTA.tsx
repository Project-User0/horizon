'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { motion } from 'framer-motion';

export default function EnrollmentCTA() {
  return (
    <section className="py-20 relative overflow-hidden" id="enroll">
      {/* Background */}
      <div className="absolute inset-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_138e21c2f-1783566669072.png"
          alt="SchoolVista graduation ceremony with students in caps and gowns celebrating academic achievement in bright auditorium"
          fill
          className="object-cover"
          sizes="100vw" />
        
        {/* Dark scrim for white text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/75 to-foreground/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}>
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold tracking-wider uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              2026–27 Admissions Now Open
            </div>
            <h2 className="text-section-heading font-display font-bold text-white mb-6">
              Give Your Child the Education They Deserve
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              Limited seats available for the upcoming academic year. Join over 3,200 students already experiencing the SchoolVista difference.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/admission"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-foreground font-bold rounded-xl hover:bg-white/90 transition-all shadow-xl hover:scale-105">
                
                Apply Today
                <Icon name="ArrowRightIcon" size={16} />
              </Link>
              <Link
                href="/admission"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/15 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/25 transition-all backdrop-blur-sm">
                
                Contact Admissions
                <Icon name="PhoneIcon" size={16} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4">
            
            {[
            { icon: 'CalendarIcon', title: 'Application Deadline', value: 'August 15, 2026' },
            { icon: 'AcademicCapIcon', title: 'Grades Accepting', value: 'Pre-K to Grade 11' },
            { icon: 'BanknotesIcon', title: 'Scholarships', value: '$1.2M Available' },
            { icon: 'ClockIcon', title: 'Decision Timeline', value: '5–7 Business Days' }].
            map((item) =>
            <div key={item.title} className="glass-card-dark rounded-2xl p-4">
                <Icon name={item.icon as Parameters<typeof Icon>[0]['name']} size={20} className="text-primary mb-2" />
                <div className="text-xs text-white/60 mb-1">{item.title}</div>
                <div className="font-display font-bold text-white text-sm">{item.value}</div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>);

}