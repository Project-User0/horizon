'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AnimatedCounter from '@/components/AnimatedCounter';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { schoolInfo } from '@/data/school';

const iconMap = ['AcademicCapIcon', 'UserGroupIcon', 'BookOpenIcon', 'TrophyIcon', 'StarIcon'];
const bgColors = ['bg-blue-50', 'bg-green-50', 'bg-purple-50', 'bg-amber-50', 'bg-rose-50'];
const textColors = ['text-blue-600', 'text-green-600', 'text-purple-600', 'text-amber-600', 'text-rose-600'];

export default function AboutAchievements() {
  return (
    <section className="section-pad bg-white" id="achievements">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="By the Numbers"
          title="A Track Record That Speaks for Itself"
          description="26 years of consistent excellence, measurable outcomes, and a growing community of proud alumni shaping the world."
          centered
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {schoolInfo.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-card card-hover"
            >
              <div className={`w-14 h-14 rounded-2xl ${bgColors[i]} flex items-center justify-center mb-4`}>
                <Icon name={iconMap[i] as Parameters<typeof Icon>[0]['name']} size={24} className={textColors[i]} />
              </div>
              <div className="text-3xl font-display font-bold text-foreground mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Accreditations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 p-8 rounded-3xl bg-primary/5 border border-primary/15"
        >
          <div className="text-center mb-6">
            <h3 className="font-display font-bold text-lg text-foreground">Accreditations & Recognitions</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'WASC Accredited (with Commendation)',
              'IB World School',
              'AP Capstone School',
              'Google Reference School',
              'National Blue Ribbon School',
              'California Distinguished School',
            ].map((acc) => (
              <div key={acc} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border text-sm font-medium text-foreground shadow-sm">
                <Icon name="CheckBadgeIcon" size={16} className="text-primary" />
                {acc}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}