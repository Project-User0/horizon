'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';

const eligibilityItems = [
  {
    grade: 'Pre-Kindergarten',
    ageReq: 'Age 3–4 by September 1, 2026',
    academic: 'No prior academic requirement',
    other: 'Basic social readiness assessment',
    icon: 'FaceSmileIcon',
  },
  {
    grade: 'Kindergarten – Grade 5',
    ageReq: 'Age-appropriate for grade level',
    academic: 'Previous school report cards',
    other: 'Reading & math readiness evaluation',
    icon: 'BookOpenIcon',
  },
  {
    grade: 'Grades 6–8',
    ageReq: 'Age-appropriate for grade level',
    academic: 'Last 2 years of report cards (B average or above)',
    other: 'Written assessment + counselor interview',
    icon: 'AcademicCapIcon',
  },
  {
    grade: 'Grades 9–12',
    ageReq: 'Age-appropriate for grade level',
    academic: 'Minimum 3.0 GPA from previous school',
    other: 'Subject assessments + principal interview',
    icon: 'TrophyIcon',
  },
];

export default function EligibilitySection() {
  return (
    <section className="section-pad bg-white" id="eligibility">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Eligibility"
          title="Who Can Apply to Horizon EBHS School?"
          description="We welcome students from all backgrounds who are eager to learn and grow. Here are the general eligibility requirements by grade group."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {eligibilityItems.map((item, i) => (
            <motion.div
              key={item.grade}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-border bg-card card-hover"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon name={item.icon as Parameters<typeof Icon>[0]['name']} size={20} className="text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground">{item.grade}</h3>
              </div>
              <ul className="space-y-2">
                {[
                  { icon: 'CalendarIcon', label: item.ageReq },
                  { icon: 'DocumentTextIcon', label: item.academic },
                  { icon: 'ClipboardDocumentCheckIcon', label: item.other },
                ].map((req) => (
                  <li key={req.label} className="flex items-start gap-2.5">
                    <Icon name={req.icon as Parameters<typeof Icon>[0]['name']} size={14} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{req.label}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 p-5 rounded-2xl bg-blue-50 border border-blue-100 flex gap-4"
        >
          <Icon name="InformationCircleIcon" size={20} className="text-blue-600 shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800 leading-relaxed">
            <strong>Transfer students</strong> are welcome at all grade levels. Students with special learning needs are encouraged to apply — our Student Support Services team will work with your family to ensure a smooth transition. Contact our admissions office for a confidential consultation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}