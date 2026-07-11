'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { managementTeam } from '@/data/school';

export default function ManagementTeamSection() {
  return (
    <section className="section-pad bg-muted" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Leadership"
          title="The Team Behind Horizon EBHS School's Success"
          description="Our experienced leadership team brings decades of expertise in education, administration, and student development."
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {managementTeam?.map((member, i) => (
            <motion.div
              key={member?.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-3xl overflow-hidden card-hover text-center"
            >
              <div className="relative h-56 overflow-hidden">
                <AppImage
                  src={member?.image}
                  alt={`Professional portrait of ${member?.name}, ${member?.role} at Horizon EBHS School`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-foreground mb-1">{member?.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member?.role}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{member?.bio}</p>
                <div className="flex justify-center mt-4">
                  <a href="#" className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors" aria-label={`${member?.name} LinkedIn profile`}>
                    <Icon name="GlobeAltIcon" size={14} className="text-muted-foreground" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}