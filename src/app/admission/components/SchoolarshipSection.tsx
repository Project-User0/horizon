'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { scholarships } from '@/data/school';

const scholarshipColors = [
  'bg-amber-50 border-amber-100 text-amber-600',
  'bg-blue-50 border-blue-100 text-blue-600',
  'bg-green-50 border-green-100 text-green-600',
  'bg-purple-50 border-purple-100 text-purple-600',
];
const scholarshipIcons = ['TrophyIcon', 'HeartIcon', 'BoltIcon', 'MusicalNoteIcon'];

export default function ScholarshipsSection() {
  return (
    <section className="section-pad bg-muted" id="scholarships">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Financial Aid"
          title="$1.2 Million in Annual Scholarships"
          description="At Horizon EBHS School, we believe financial barriers should never prevent a deserving student from accessing an excellent education."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {scholarships.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 card-hover"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${scholarshipColors[i]}`}>
                  <Icon name={scholarshipIcons[i] as Parameters<typeof Icon>[0]['name']} size={22} />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-foreground mb-1">{s.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{s.description}</p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted border border-border text-xs font-medium text-muted-foreground">
                    <Icon name="AcademicCapIcon" size={12} />
                    Eligibility: {s.eligibility}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/15 text-center"
        >
          <Icon name="InformationCircleIcon" size={24} className="text-primary mx-auto mb-3" />
          <h3 className="font-display font-bold text-foreground mb-2">How to Apply for Financial Aid</h3>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto mb-4">
            Financial aid applications are submitted alongside the main admission application. Our team reviews all applications confidentially. Contact our admissions office for a private consultation.
          </p>
          <a
            href="mailto:admissions@horizonebhss.edu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            admissions@horizonebhss.edu
            <Icon name="ArrowRightIcon" size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}