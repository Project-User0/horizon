'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { faculty } from '@/data/faculty';

export default function FacultySection() {
  return (
    <section className="section-pad bg-white" id="faculty">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Faculty"
          title="Educators Who Inspire, Every Single Day"
          description="Our 180+ faculty members are more than teachers — they are mentors, coaches, and champions who invest deeply in every student's growth."
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculty?.map((member, i) => (
            <motion.div
              key={member?.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex gap-4 p-5 rounded-2xl border border-border bg-card card-hover"
            >
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                <AppImage
                  src={member?.image}
                  alt={`Professional portrait of ${member?.name}, ${member?.subject} teacher at Horizon EBHS School`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="64px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-foreground">{member?.name}</h3>
                <p className="text-sm text-primary font-medium mb-1">{member?.subject}</p>
                <p className="text-xs text-muted-foreground mb-2 truncate">{member?.qualification}</p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Icon name="ClockIcon" size={11} />
                    {member?.experience}
                  </span>
                  {member?.award && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 truncate max-w-[120px]" title={member?.award}>
                      🏆
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Faculty stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '180+', label: 'Total Faculty' },
            { value: '95%', label: 'Hold Advanced Degrees' },
            { value: '14 yrs', label: 'Avg. Experience' },
            { value: '12', label: 'National Award Winners' },
          ]?.map((stat) => (
            <div key={stat?.label} className="text-center p-5 rounded-2xl bg-muted border border-border">
              <div className="text-2xl font-display font-bold text-primary mb-1">{stat?.value}</div>
              <div className="text-sm text-muted-foreground">{stat?.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}