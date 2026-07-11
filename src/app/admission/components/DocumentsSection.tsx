'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { documentsRequired } from '@/data/school';

export default function DocumentsSection() {
  return (
    <section className="section-pad bg-white" id="documents">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Documents Required"
          title="What to Bring to Your Application"
          description="Please have these documents ready before beginning your application. All documents can be uploaded digitally through our admissions portal."
          centered
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {documentsRequired?.map((doc, i) => (
            <motion.div
              key={doc}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-muted transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Icon name="DocumentTextIcon" size={16} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">{doc}</span>
              <Icon name="CheckCircleIcon" size={16} className="text-green-500 ml-auto shrink-0" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-6 p-5 rounded-2xl bg-amber-50 border border-amber-100 flex gap-3"
        >
          <Icon name="ExclamationTriangleIcon" size={18} className="text-amber-600 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800">
            <strong>Accepted formats:</strong> PDF, JPEG, or PNG. Maximum 5MB per file. Original documents may be requested for verification at the time of enrollment. Incomplete applications will not be processed.
          </p>
        </motion.div>
      </div>
    </section>
  );
}