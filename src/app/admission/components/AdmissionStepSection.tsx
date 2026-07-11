'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { admissionProcess } from '@/data/school';

const stepIcons = ['ChatBubbleLeftEllipsisIcon', 'DocumentTextIcon', 'DocumentCheckIcon', 'UserGroupIcon', 'CheckBadgeIcon'];
const stepColors = ['bg-blue-50 text-blue-600 border-blue-100', 'bg-indigo-50 text-indigo-600 border-indigo-100', 'bg-purple-50 text-purple-600 border-purple-100', 'bg-amber-50 text-amber-600 border-amber-100', 'bg-green-50 text-green-600 border-green-100'];

export default function AdmissionStepsSection() {
  return (
    <section className="section-pad bg-muted" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Admission Process"
          title="Your Path to Horizon EBHS School in 5 Steps"
          description="We've designed our admission process to be straightforward, transparent, and supportive. Here's exactly what to expect."
          centered
        />

        <div className="space-y-5 max-w-3xl mx-auto">
          {admissionProcess.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5 p-6 rounded-2xl bg-card border border-border shadow-card"
            >
              {/* Step icon */}
              <div className={`w-14 h-14 rounded-2xl border flex flex-col items-center justify-center shrink-0 ${stepColors[i]}`}>
                <Icon name={stepIcons[i] as Parameters<typeof Icon>[0]['name']} size={22} />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Step {step.step}</span>
                </div>
                <h3 className="font-display font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              {/* Check for completed-style indicator */}
              <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-1">
                <span className="text-xs font-bold text-primary">{step.step}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}