'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { schoolInfo } from '@/data/school';

export default function MissionVisionSection() {
  return (
    <section className="section-pad bg-white" id="mission">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who We Are"
          title="Purpose-Driven Education Since 1998"
          description="Every decision we make at Horizon EBHS School flows from a clear sense of purpose — to provide an extraordinary education to every student who walks through our doors."
          centered
        />

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: 'LightBulbIcon',
              label: 'Our Mission',
              text: schoolInfo.mission,
              color: 'bg-amber-50 text-amber-600 border-amber-100',
            },
            {
              icon: 'EyeIcon',
              label: 'Our Vision',
              text: schoolInfo.vision,
              color: 'bg-blue-50 text-blue-600 border-blue-100',
            },
            {
              icon: 'HeartIcon',
              label: 'Our Promise',
              text: 'Every child who enrolls at Horizon EBHS School will be seen, heard, supported, and challenged to become the best version of themselves — academically, socially, and ethically.',
              color: 'bg-rose-50 text-rose-600 border-rose-100',
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-border bg-card card-hover"
            >
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${item.color}`}>
                <Icon name={item.icon as Parameters<typeof Icon>[0]['name']} size={22} />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg mb-3">{item.label}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Core Values */}
        <div className="bg-muted rounded-3xl p-8 lg:p-12">
          <h3 className="font-display font-bold text-xl text-foreground mb-8 text-center">Our Core Values</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {schoolInfo.values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-3">
                  <span className="text-lg font-display font-bold text-primary">{value.title[0]}</span>
                </div>
                <div className="font-display font-bold text-foreground mb-1">{value.title}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}