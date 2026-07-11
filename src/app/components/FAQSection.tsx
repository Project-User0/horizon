'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion, AnimatePresence } from 'framer-motion';
import { faqs } from '@/data/faq';

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section-pad bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about Horizon EBHS School — programs, admissions, facilities, and more."
          centered
        />

        <div className="space-y-3">
          {faqs?.map((faq, i) => (
            <motion.div
              key={faq?.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="border border-border rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === faq?.id ? null : faq?.id)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-muted transition-colors"
                aria-expanded={open === faq?.id}
              >
                <span className="font-display font-semibold text-foreground">{faq?.question}</span>
                <motion.div
                  animate={{ rotate: open === faq?.id ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0"
                >
                  <Icon name="PlusIcon" size={18} className="text-muted-foreground" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {open === faq?.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-border">
                      <p className="text-muted-foreground leading-relaxed pt-4">{faq?.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}