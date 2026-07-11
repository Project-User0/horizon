'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { admissionProcess } from '@/data/school';

const stepIcons = ['ChatBubbleLeftEllipsisIcon', 'DocumentTextIcon', 'DocumentCheckIcon', 'UserGroupIcon', 'CheckBadgeIcon'];

export default function AdmissionProcessSection() {
  return (
    <section className="section-pad bg-white" id="admission-process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Admissions"
          title="Join the Horizon EBHS School Family in 5 Simple Steps"
          description="Our streamlined admissions process is designed to be transparent, welcoming, and supportive for every family."
          centered
        />

        {/* Steps — horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {admissionProcess.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center relative"
              >
                {/* Step number circle */}
                <div className="relative mb-4">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center relative z-10 group-hover:bg-primary transition-colors">
                    <Icon name={stepIcons[i] as Parameters<typeof Icon>[0]['name']} size={28} className="text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shadow-lg">
                    {step.step}
                  </div>
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/admission"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-accent transition-all shadow-lg hover:shadow-xl hover:scale-105"
          >
            Begin Your Application
            <Icon name="ArrowRightIcon" size={16} />
          </Link>
          <p className="text-sm text-muted-foreground mt-4">
            Questions? Call us at <a href="tel:+14155550192" className="text-primary font-medium">+1 (415) 555-0192</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}