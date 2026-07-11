'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { schoolInfo } from '@/data/school';

export default function ContactSection() {
  return (
    <section className="section-pad bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Find Us"
          title="Visit Horizon EBHS School"
          description="We'd love to show you around our campus. Schedule a visit or reach out to our team."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {[
            {
              icon: 'MapPinIcon',
              title: 'Campus Address',
              lines: [schoolInfo.address, 'Nepal'],
            },
            {
              icon: 'PhoneIcon',
              title: 'Phone & Email',
              lines: [schoolInfo.phone, schoolInfo.email],
            },
            {
              icon: 'ClockIcon',
              title: 'Office Hours',
              lines: [schoolInfo.officeHours, 'Closed on Public Holidays'],
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-4 p-6 rounded-2xl border border-border bg-card"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Icon name={card.icon as Parameters<typeof Icon>[0]['name']} size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-2">{card.title}</h3>
                {card.lines.map((line) => (
                  <p key={line} className="text-sm text-muted-foreground">{line}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full h-72 rounded-3xl overflow-hidden border border-border bg-muted flex items-center justify-center relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100" />
          <div className="relative z-10 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Icon name="MapPinIcon" size={28} className="text-primary" />
            </div>
            <p className="font-display font-semibold text-foreground mb-1">1200 Academic Boulevard</p>
            <p className="text-sm text-muted-foreground mb-4">Westfield, California 94103</p>
            <a
              href={schoolInfo.mapEmbedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-accent transition-colors"
            >
              Open in Google Maps
              <Icon name="ArrowTopRightOnSquareIcon" size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}