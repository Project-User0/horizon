'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { feeStructure } from '@/data/school';

export default function FeeStructureSection() {
  return (
    <section className="section-pad bg-white" id="fees">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tuition & Fees"
          title="Transparent, All-Inclusive Pricing"
          description="Our fees cover tuition, textbooks, technology access, extracurricular activities, and standard lab fees. No hidden charges."
          centered
        />

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="overflow-x-auto rounded-2xl border border-border shadow-card"
        >
          <table className="w-full" aria-label="SchoolVista fee structure">
            <thead>
              <tr className="bg-muted border-b border-border">
                <th className="text-left px-6 py-4 text-sm font-display font-bold text-foreground">Grade Level</th>
                <th className="text-center px-6 py-4 text-sm font-display font-bold text-foreground">Annual Fee</th>
                <th className="text-center px-6 py-4 text-sm font-display font-bold text-foreground">Monthly Fee</th>
                <th className="text-center px-6 py-4 text-sm font-display font-bold text-foreground">Registration</th>
              </tr>
            </thead>
            <tbody>
              {feeStructure?.map((row, i) => (
                <tr
                  key={row?.grade}
                  className={`border-b border-border last:border-0 hover:bg-muted transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-muted/40'}`}
                >
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{row?.grade}</td>
                  <td className="px-6 py-4 text-sm text-center font-display font-bold text-primary">{row?.annual}</td>
                  <td className="px-6 py-4 text-sm text-center text-muted-foreground">{row?.monthly}</td>
                  <td className="px-6 py-4 text-sm text-center text-muted-foreground">{row?.registration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Footnotes */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 space-y-2"
        >
          {[
            'Transportation, boarding, and elective course fees are charged separately.',
            'A 5% sibling discount is available for families enrolling two or more children.',
            'Annual fees may be paid in full (5% discount) or in 10 monthly installments.',
            'Registration fee is non-refundable and secures the student\'s seat.',
          ]?.map((note, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
              <Icon name="InformationCircleIcon" size={14} className="text-primary mt-0.5 shrink-0" />
              {note}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}